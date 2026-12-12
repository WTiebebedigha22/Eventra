# Security and release checklist

## Findings addressed in this foundation branch
- Booking documents are no longer globally readable.
- Booking creation must identify the authenticated customer and begin pending/requested.
- Client updates are limited to booking workflow fields; payment status, totals, references and ticket IDs are not client-writable.
- Chat access is restricted to users listed in the parent chat participants array.
- Notifications are scoped to their recipient.
- Ticket and payment collections are not client-writable.

## Migration caveats
The current app stores public profile data and private account/security settings in the same users/{uid} document. Public user-document reads are retained temporarily for compatibility. Before production, move private fields (2FA secrets, sessions, security logs and private preferences) into private subcollections and expose a minimal publicProfiles/{uid} projection.

The app has multiple booking shapes (userId and customerId) and vendor booking status transitions. Exercise the rules against the Firebase Emulator Suite before deployment. Do not deploy to a live Firebase project until compatibility tests pass.

## Payments
Configure PAYSTACK_SECRET_KEY, FLUTTERWAVE_SECRET_KEY and FLUTTERWAVE_WEBHOOK_HASH as Firebase Functions secrets. Never commit secret values.

Provider webhooks must verify signatures and independently verify transaction status, reference, amount and currency with the provider. Only the backend may mark a booking paid or mint a ticket.

The mobile checkout now calls the trusted createTicketCheckout callable, opens the selected provider checkout and waits for a server-confirmed booking before displaying success. It must still be tested end-to-end against sandbox credentials before any live use.

## Production blockers
- Deploy and configure both provider webhooks.
- Confirm event price, availability, status and currency contract. Paid checkout currently reads the numeric event.price field in NGN; free events receive a server-issued ticket.
- Add inventory reservation and atomic capacity enforcement.
- Add signed ticket credentials and single-use admission redemption.
- Implement refunds, disputes, reconciliation and payout ledger.
- Migrate private user fields out of public profile documents.
- Add Firestore rules emulator tests and payment integration tests.
- Enable Firebase App Check production attestation; debug providers must not be used in release.
- Add structured logs, alerting, rate limits, privacy, terms and data-retention workflows.