import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { defineSecret, defineString } from "firebase-functions/params";
import { HttpsError, onCall, onRequest } from "firebase-functions/v2/https";

initializeApp();
const db = getFirestore();
const paystackSecret = defineSecret("PAYSTACK_SECRET_KEY");
const flutterwaveSecret = defineSecret("FLUTTERWAVE_SECRET_KEY");
const flutterwaveWebhookHash = defineSecret("FLUTTERWAVE_WEBHOOK_HASH");
const paymentReturnUrl = defineString("EVENTRA_PAYMENT_RETURN_URL");
type Gateway = "paystack" | "flutterwave";
function str(value: unknown): string { return typeof value === "string" ? value.trim() : ""; }
function secureHexEqual(a: string, b: string): boolean {
  if (!/^[a-f0-9]+$/i.test(a) || !/^[a-f0-9]+$/i.test(b)) return false;
  const x = Buffer.from(a, "hex"); const y = Buffer.from(b, "hex");
  return x.length === y.length && timingSafeEqual(x, y);
}
async function providerCheckout(gateway: Gateway, reference: string, amount: number, email: string, bookingId: string, title: string): Promise<string> {
  const returnUrl = paymentReturnUrl.value();
  if (!returnUrl.startsWith("https://") && !returnUrl.startsWith("eventra://")) throw new HttpsError("failed-precondition", "Configure EVENTRA_PAYMENT_RETURN_URL before enabling checkout.");
  if (gateway === "paystack") {
    const response = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST", headers: { Authorization: "Bearer " + paystackSecret.value(), "Content-Type": "application/json" },
      body: JSON.stringify({ email, amount: Math.round(amount * 100), currency: "NGN", reference, callback_url: returnUrl, metadata: { bookingId, platform: "Eventra" } }),
    });
    const body = await response.json() as { status?: boolean; message?: string; data?: { authorization_url?: string } };
    if (!response.ok || !body.status || !body.data?.authorization_url) throw new HttpsError("unavailable", body.message || "Paystack checkout initialization failed.");
    return body.data.authorization_url;
  }
  const response = await fetch("https://api.flutterwave.com/v3/payments", {
    method: "POST", headers: { Authorization: "Bearer " + flutterwaveSecret.value(), "Content-Type": "application/json" },
    body: JSON.stringify({ tx_ref: reference, amount: amount.toFixed(2), currency: "NGN", redirect_url: returnUrl, customer: { email }, meta: { bookingId, platform: "Eventra" }, customizations: { title: "Eventra Tickets", description: title } }),
  });
  const body = await response.json() as { status?: string; message?: string; data?: { link?: string } };
  if (!response.ok || body.status !== "success" || !body.data?.link) throw new HttpsError("unavailable", body.message || "Flutterwave checkout initialization failed.");
  return body.data.link;
}

// Reads event price on the server; the client cannot provide or override a payable amount.
export const createTicketCheckout = onCall({ secrets: [paystackSecret, flutterwaveSecret], cors: true }, async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Sign in to purchase tickets.");
  const eventId = str(request.data?.eventId); const quantity = request.data?.quantity; const gateway = str(request.data?.gateway) as Gateway;
  if (!eventId || typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1 || quantity > 10 || !["paystack", "flutterwave"].includes(gateway)) throw new HttpsError("invalid-argument", "Provide a valid event, quantity from 1 to 10, and gateway.");
  const email = str(request.auth.token.email);
  if (!email) throw new HttpsError("failed-precondition", "An account email is required for checkout.");
  const eventSnap = await db.collection("events").doc(eventId).get();
  if (!eventSnap.exists) throw new HttpsError("not-found", "Event not found.");
  const event = eventSnap.data()!; const rawPrice = event.price;
  const unitPrice = rawPrice == null ? 0 : (typeof rawPrice === "number" ? rawPrice : Number(rawPrice));
  if (!Number.isFinite(unitPrice) || unitPrice < 0) throw new HttpsError("failed-precondition", "This event has an invalid ticket price.");
  if (event.status === "cancelled" || event.status === "draft") throw new HttpsError("failed-precondition", "This event is not available for booking.");
  if (unitPrice === 0) {
    const bookingRef = db.collection("bookings").doc();
    const ticketId = "EVT-" + randomUUID();
    const title = str(event.title) || "Event booking";
    await db.runTransaction(async (tx) => {
      tx.create(bookingRef, { userId: request.auth!.uid, customerId: request.auth!.uid, eventId, eventTitle: title, eventDate: event.eventDate ?? event.date ?? null, venue: event.location ?? null, quantity, subtotal: 0, serviceFee: 0, total: 0, currency: "NGN", paymentProvider: "free", paymentStatus: "not_required", status: "confirmed", ticketId, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
      tx.create(db.collection("tickets").doc(ticketId), { ticketId, bookingId: bookingRef.id, eventId, userId: request.auth!.uid, eventTitle: title, quantity, total: 0, currency: "NGN", status: "valid", createdAt: FieldValue.serverTimestamp() });
    });
    return { free: true, bookingId: bookingRef.id, ticketId, amount: 0, subtotal: 0, serviceFee: 0, currency: "NGN" };
  }
  const subtotal = Math.round(unitPrice * quantity * 100) / 100;
  const serviceFee = Math.round(subtotal * 0.05 * 100) / 100;
  const total = Math.round((subtotal + serviceFee) * 100) / 100;
  const bookingRef = db.collection("bookings").doc(); const reference = "EVT-" + randomUUID();
  const title = str(event.title) || "Event booking";
  await bookingRef.create({ userId: request.auth.uid, customerId: request.auth.uid, eventId, eventTitle: title, eventDate: event.eventDate ?? event.date ?? null, venue: event.location ?? null, quantity, subtotal, serviceFee, total, currency: "NGN", paymentProvider: gateway, paymentReference: reference, paymentStatus: "pending", status: "pending", ticketId: null, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
  try {
    const checkoutUrl = await providerCheckout(gateway, reference, total, email, bookingRef.id, title);
    await bookingRef.update({ checkoutInitializedAt: FieldValue.serverTimestamp() });
    return { free: false, bookingId: bookingRef.id, reference, checkoutUrl, amount: total, subtotal, serviceFee, currency: "NGN" };
  } catch (error) {
    await bookingRef.update({ paymentStatus: "initialization_failed", updatedAt: FieldValue.serverTimestamp() });
    throw error;
  }
});

async function confirmBooking(bookingId: string, reference: string, gateway: Gateway, transactionId: string, amount: number, currency: string): Promise<void> {
  const bookingRef = db.collection("bookings").doc(bookingId);
  await db.runTransaction(async (tx) => {
    const snap = await tx.get(bookingRef); if (!snap.exists) throw new Error("Booking not found.");
    const booking = snap.data()!;
    if (booking.paymentReference !== reference || booking.paymentProvider !== gateway) throw new Error("Payment reference mismatch.");
    if (booking.currency !== currency || Math.abs(Number(booking.total) - amount) > 0.01) throw new Error("Payment amount/currency mismatch.");
    if (booking.paymentStatus === "paid") return;
    if (booking.paymentStatus !== "pending") throw new Error("Booking is not awaiting payment.");
    const ticketId = "EVT-" + randomUUID();
    tx.update(bookingRef, { status: "confirmed", paymentStatus: "paid", paymentTransactionId: transactionId, paymentVerifiedAt: FieldValue.serverTimestamp(), ticketId, updatedAt: FieldValue.serverTimestamp() });
    tx.set(db.collection("tickets").doc(ticketId), { ticketId, bookingId, eventId: booking.eventId, userId: booking.userId, eventTitle: booking.eventTitle, quantity: booking.quantity, total: booking.total, currency: booking.currency, status: "valid", createdAt: FieldValue.serverTimestamp() });
  });
}

export const paystackWebhook = onRequest({ secrets: [paystackSecret], cors: false }, async (req, res) => {
  if (req.method !== "POST") { res.status(405).send("Method not allowed"); return; }
  const signature = str(req.header("x-paystack-signature"));
  const expected = createHmac("sha512", paystackSecret.value()).update(req.rawBody).digest("hex");
  if (!secureHexEqual(signature, expected)) { res.status(401).send("Invalid signature"); return; }
  const payload = req.body as { event?: string; data?: { reference?: string } };
  if (payload.event !== "charge.success" || !payload.data?.reference) { res.status(200).send("Ignored"); return; }
  try {
    const reference = payload.data.reference;
    const matches = await db.collection("bookings").where("paymentReference", "==", reference).limit(1).get();
    if (matches.empty) throw new Error("Unknown payment reference.");
    const verifyResponse = await fetch("https://api.paystack.co/transaction/verify/" + encodeURIComponent(reference), { headers: { Authorization: "Bearer " + paystackSecret.value() } });
    const verify = await verifyResponse.json() as { status?: boolean; data?: { status?: string; reference?: string; amount?: number; currency?: string; id?: number } };
    const data = verify.data;
    if (!verifyResponse.ok || !verify.status || data?.status !== "success" || data.reference !== reference) throw new Error("Paystack transaction verification failed.");
    await confirmBooking(matches.docs[0].id, reference, "paystack", String(data.id), Number(data.amount) / 100, str(data.currency));
    res.status(200).send("OK");
  } catch (error) { console.error("Paystack webhook failed", error); res.status(400).send("Verification failed"); }
});

export const flutterwaveWebhook = onRequest({ secrets: [flutterwaveSecret, flutterwaveWebhookHash], cors: false }, async (req, res) => {
  if (req.method !== "POST") { res.status(405).send("Method not allowed"); return; }
  if (str(req.header("verif-hash")) !== flutterwaveWebhookHash.value()) { res.status(401).send("Invalid signature"); return; }
  const payload = req.body as { event?: string; data?: { id?: number; tx_ref?: string } };
  if (payload.event !== "charge.completed" || !payload.data?.id || !payload.data.tx_ref) { res.status(200).send("Ignored"); return; }
  try {
    const verifyResponse = await fetch("https://api.flutterwave.com/v3/transactions/" + payload.data.id + "/verify", { headers: { Authorization: "Bearer " + flutterwaveSecret.value() } });
    const verify = await verifyResponse.json() as { status?: string; data?: { status?: string; tx_ref?: string; amount?: number; currency?: string; id?: number } };
    const data = verify.data;
    if (!verifyResponse.ok || verify.status !== "success" || data?.status !== "successful" || data.tx_ref !== payload.data.tx_ref) throw new Error("Flutterwave verification failed.");
    const matches = await db.collection("bookings").where("paymentReference", "==", data.tx_ref).limit(1).get();
    if (matches.empty) throw new Error("Unknown payment reference.");
    await confirmBooking(matches.docs[0].id, data.tx_ref, "flutterwave", String(data.id), Number(data.amount), str(data.currency));
    res.status(200).send("OK");
  } catch (error) { console.error("Flutterwave webhook failed", error); res.status(400).send("Verification failed"); }
});