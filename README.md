# Eventra

**Eventra is an event discovery, ticketing and event-services marketplace in development.**

The product connects attendees, organizers and event-service vendors. The current repository contains a Flutter application backed by Firebase. It is an active build, not yet a production-certified ticketing or payments platform.

## Product direction
- **Discover:** find events and connect with people attending them.
- **Organize:** publish events, manage ticket inventory and understand sales.
- **Gate:** validate tickets and manage event admission.
- **Marketplace:** discover and book event vendors and venues.
- **Growth:** support promoters, referrals and measurable campaigns.
- **Platform:** expose integrations, APIs and embeddable ticketing for partners.

## Current application
- Flutter / Dart mobile application
- Firebase Authentication, Cloud Firestore and Firebase Storage
- Firebase Cloud Messaging and OneSignal
- Event discovery, social posts, profiles, chat and vendor booking foundations
- GitHub Actions for Flutter analysis, tests and Android debug builds

## Payment and ticket integrity
The client must never mark a booking as paid or mint a valid ticket. The intended production flow is: authenticated checkout request; server-side event price lookup; pending booking creation; Paystack or Flutterwave checkout; signed webhook and provider-side transaction verification; server-side booking confirmation and ticket issuance; one-time server-side admission redemption.

Never put payment secret keys in Flutter, source control, Remote Config or a public client bundle. Configure them as server-side secrets.

## Setup
1. Install Flutter stable and the Dart SDK required by pubspec.yaml.
2. Configure Firebase for your own project using FlutterFire CLI.
3. Run flutter pub get, flutter analyze and flutter test.
4. Run flutter build apk --debug.

## Release status
Eventra is not yet ready to process live payments or operate production admission gates. Provider credentials, webhook deployment, Firebase rules testing, ticket redemption, refund handling, monitoring and end-to-end tests remain release gates. Do not advertise simulated or unverified flows as live payments.

See docs/SECURITY_AND_RELEASE.md and docs/PLATFORM_ROADMAP.md.