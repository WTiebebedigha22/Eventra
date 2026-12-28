# Eventra — Aribase Repository Assessment Pack

**Prepared:** 28 December 2026  
**Purpose:** Factual preparation for an Aribase code-repository assessment. This is not a sale listing, valuation, warranty, or grant of licence.

## Asset summary

Eventra is a Flutter/Dart mobile event-planning and coordination project developed in the context of a final-year project focused on Benin City. The current README describes a Flutter mobile application with a Node.js/Express API and Firebase services for authentication, data, media, and notifications.

The repository is evidence of a substantial evolving application codebase. Do not claim that every feature mentioned in older proposals or earlier README versions is currently implemented. The current README explicitly says the repository is the source of truth for shipped functionality.

## Repository facts

- Repository: https://github.com/WTiebebedigha22/Eventra
- Default branch: `Main` (capital M).
- Repository was public when this pack was prepared.
- No root `LICENSE` file was found during this review. This pack does not create or imply a licence.
- Git history is present from at least December 2025 through December 2026, including feature changes, bug fixes, version updates, CI work and a December 2026 README correction. Preserve all commits and metadata.
- GitHub Actions Flutter CI is configured in `.github/workflows/flutter-ci.yml`.
- The current README and workflow are recent; earlier history contains numerous development commits. A current commit-count and contributor audit should be captured from GitHub before submission.
- The repository is associated with a final-year project. Academic, collaborator, supervisor, institutional, and third-party rights must be checked before any licensing offer.

## Technical profile

- Mobile application: Flutter / Dart.
- API: Node.js / Express, as described by the README.
- Authentication: Firebase Authentication.
- Database: Cloud Firestore.
- Media: Firebase Storage.
- Notifications: Firebase Cloud Messaging; the dependency manifest also includes OneSignal.
- Additional Flutter dependencies include routing, state management, geolocation/geocoding, image/video handling, QR generation, and local notifications. See `pubspec.yaml` for the exact declared list.
- A logic test file exists at `test/logic_test.dart`; the visible suite covers booking-state transitions, review eligibility, rating validation, chat ID generation, and geohash behavior.
- CI currently runs dependency installation, Flutter analysis, the named logic test file, and an Android debug APK build.

## Evidence and limitations to disclose

- The project context is academic/final-year project work; it is not documented here as a commercial production system with verified paying users.
- The current README describes the product at a high level. Confirm the exact implemented feature set against the current source before making buyer-facing feature claims.
- The visible logic test file contains pure helper tests that mirror service logic; do not describe them as full Firebase integration tests or end-to-end tests.
- The CI workflow runs `flutter analyze --no-fatal-infos --no-fatal-warnings`, so warnings and informational findings do not fail the workflow.
- The API setup, backend deployment state, Firebase project ownership, security rules, and production user activity have not been independently verified in this preparation.
- Firebase platform configuration exists in `lib/firebase_options.dart`. Treat project identifiers and client configuration as public-client configuration, not as proof of backend security. Verify Firestore/Storage rules, API authorization, environment secrets, and project ownership separately. Never include service-account keys or private credentials in an assessment package.

## Rights and provenance — HOLD POINT

**Licensing authority is not yet established. Do not submit Eventra as solely owned/licensable until this is resolved.**

The repository owner account is not sufficient proof that all intellectual-property rights belong to one person. Because Eventra was developed as a final-year project, confirm in writing:

1. Who authored each substantial part of the code and who owns it.
2. Whether any classmates, collaborators, contractors, supervisors, or university resources contributed copyrightable material.
3. Whether the university's project rules, supervision terms, funding, or facilities create any ownership, assignment, or approval requirements.
4. Whether any code was reused from third-party repositories or copied from tutorials/templates, and the applicable licences.
5. Who owns the Firebase project, API hosting, domains, design files, logos, fonts, copy, and other assets.
6. Whether any real user records, event data, messages, images, or personal data are present in repository history or connected systems. Do not offer personal data as part of a code licence.

No root `LICENSE` file was found in this review. Do not add a blanket proprietary ownership declaration until the rights position is confirmed. A qualified legal review may be needed before signing.

## Aribase assessment answers — evidence-based

| Aribase question | Current evidence-based answer |
|---|---|
| Full commit history intact? | Git history is present from at least Dec 2025 to Dec 2026; preserve it and capture exact stats. |
| Issues, reviews or design documents included? | No GitHub issue history was surfaced in this review. Check PRs/reviews and any separate project documentation. |
| Production code that served real users? | Not established by the available repository documentation. |
| Languages / scale | Dart / Flutter, plus Node.js / Express API; obtain exact line count from Aribase scorer. |
| Ownership / rights | Unresolved academic-project and contributor rights; do not attest until verified. |

## Before requesting assessment

- [ ] Resolve the rights hold point above and document contributor/institution permissions.
- [ ] Capture exact commit count, date range, contributor count, branches, tags, PRs, reviews, and issues.
- [ ] Run current Flutter analysis/tests/build and retain CI run URLs and logs.
- [ ] Verify backend setup and whether any API is deployed or used by real users.
- [ ] Audit Firebase security rules, API authorization, environment variables, and deployment secrets.
- [ ] Inventory third-party packages, assets, fonts, templates, and licences.
- [ ] Check the entire Git history for secrets, private keys, personal data, and user-generated content.
- [ ] Confirm whether to make the repository private before issuing Aribase a narrowly scoped read-only token.

## Licence negotiation guardrails

No AI-training/evaluation rights are granted by this document. Review the written agreement for permitted uses, derivative/retention rights, sublicensing, exclusivity, duration, territory, withdrawal, security, deletion, indemnities, payment, and audit/reporting. Prefer non-exclusive terms unless a separately negotiated premium justifies exclusivity. Do not approve a licence until the exact asset scope, rights holders, and compensation are confirmed in writing.


## Expanded repository inventory — directly inspected files

The following repository files were fetched from the default branch for this preparation:

- `README.md`: describes the Benin City final-year event-planning project, Flutter/Dart mobile client, Node.js/Express API, Firebase services, local setup, API setup pointer, quality-check commands, and project/feature disclosure boundaries.
- `pubspec.yaml`: package name `ventra`, version `1.0.0+1`, Dart SDK constraint `^3.9.2`, Flutter dependencies and asset declarations.
- `lib/firebase_options.dart`: generated FlutterFire configuration for project ID `ventra-da88e`, with web, Android, iOS, macOS and Windows client configuration. These are client configuration values, not proof that the Firebase project is owned by the repository owner or that its security rules are safe. Do not copy API-key values into this pack.
- `test/logic_test.dart`: pure Dart helper tests for booking status transitions, review eligibility, 1–5 star rating validation, stable chat-ID ordering, and geohash encoding. The file comments state that the tests mirror service logic and do not require Firebase. It imports Mockito annotations, but the visible tests do not generate or use mocks.
- `.gitignore`: ignores common Flutter/Dart build output, caches, Android build outputs, and editor/system files. This is not a historical secret scan.
- `.github/workflows/flutter-ci.yml`: triggers on pushes and pull requests to `Main`, plus manual dispatch; uses Ubuntu and stable Flutter, installs dependencies, runs analysis with non-fatal warnings/information, runs `flutter test test/logic_test.dart`, and builds an Android debug APK. It grants read-only contents permission and uses concurrency cancellation.
- `docs/ARIBASE_ASSET_PROFILE.md`: this assessment pack.

### Dependency and implementation profile

The current Flutter manifest declares Firebase Auth/Core/Firestore/Messaging/Storage/App Check, OneSignal, Google Sign-In, Provider, GoRouter, shared_preferences, geolocation/geocoding, image and video handling, QR generation, HTTP, local notifications, and UI/utility packages. This is a direct-manifest inventory only; it is not proof that every declared integration is initialized or actively used. In particular, the README names Firebase Cloud Messaging, while the manifest also declares OneSignal. Establish which notification provider is actually wired into the current app and whether both are required.

The manifest declares Flutter test and flutter_lints as development dependencies. The visible test file is a logic-level suite, not Firebase emulator, API integration, or end-to-end coverage.

### CI and test evidence status

The default-branch CI run associated with commit `34249f81e09436234db4b9a022918e76174ef121` failed on 28 Dec 2026: [GitHub Actions run #14](https://github.com/WTiebebedigha22/Eventra/actions/runs/52375685658). The failure is specifically in `flutter analyze`, before the logic-test and Android debug-build steps could run. The log identifies an unresolved `CupertinoPageTransitionsBuilder` symbol in `lib/app/app_theme.dart:217-218`, producing cascading constant-map errors. A corrective import was committed as `179a180a4e43219a71076c784ad3571e9e4d4e46`. The separate Android build failure recorded on the open PR branch was also traced to Gradle 8.14 being below Flutter's 9.3.1 minimum. Both `Main` and `feat/eventra-platform-foundation` have now been updated to Gradle 9.3.1, Android Gradle Plugin 9.1.1, Kotlin Gradle Plugin 2.4.20, and `android.builtInKotlin=false` to retain the applied Kotlin plugin. The Main-branch validation run is queued as run #19; do not mark the build as fixed until it completes successfully.

### Backend and Firebase evidence gaps

- The README points to a backend directory and its setup instructions, but the API source files, `package.json`, lockfile, runtime version, route inventory, deployment configuration, and current hosting status were not verified in this review.
- Firestore and Storage security rules, Firebase App Check enforcement, authentication/authorization rules, API secrets management, and access controls were not inspected.
- The Firebase project ID in generated client options is visible in the repository. Confirm control/ownership of the Firebase console project, billing, service accounts, and associated cloud resources separately.
- Do not include service-account JSON, private signing keys, production tokens, private user data, or database exports in an Aribase package.

### Facts still not established

- Default-branch GitHub API audit on 28 Dec 2026 returned 102 commits, from 1 Dec 2025 10:37:38 UTC through 28 Dec 2026 20:08:17 UTC; all returned commits are attributed to the `WTiebebedigha22` account. Three branches were visible: `Main`, `ci/add-flutter-validation`, and `feat/eventra-platform-foundation`. Two pull requests were found: #1 closed and #2 open as a draft. No standalone GitHub issues were returned by the issue search. This is a snapshot of default-branch history and visible metadata, not a claim about every remote ref or deleted branch.
- Exact source-code line count and generated/vendor-code exclusions.
- Current issue totals, pull-request totals, review submissions/comments, and design-document inventory.
- Actual deployed API endpoint, backend hosting owner, current uptime, production database configuration, and whether any real users have used the service.
- Which notification provider is live (FCM, OneSignal, both, or neither).
- Full third-party code, UI asset, font, icon, copy, and template provenance.
- Current clean dependency resolution, analysis, tests, and Android build from the default branch.
- Collaborator contributions, third-party asset provenance, and documentary evidence supporting the owner's licensing authority.

Do not fill these fields with estimates. Export them from GitHub, Firebase/hosting consoles, CI, project records, and rights-holder agreements, then attach dated evidence.


## Verified GitHub evidence snapshot — 28 December 2026

- Default branch: `Main`; repository visibility: public; repository size reported by GitHub: 3,738 KB.
- Default-branch commit page audit: 102 commits; earliest returned commit 1 Dec 2025; latest 28 Dec 2026. All returned commit author accounts are `WTiebebedigha22`.
- Visible branches: `Main`, `ci/add-flutter-validation`, and `feat/eventra-platform-foundation`.
- Pull requests: #1 is closed; #2 is an open draft with 24 commits. PR #2 adds backend payment/security foundations and documents unresolved release blockers. It must not be represented as merged or production-ready.
- No standalone GitHub issues were returned by the repository issue search.
- CI run #14 failed at Flutter analysis before tests or Android build: https://github.com/WTiebebedigha22/Eventra/actions/runs/52375685658.
- Root cause in the failing log: `CupertinoPageTransitionsBuilder` was referenced in `lib/app/app_theme.dart` without importing `package:flutter/cupertino.dart`. The three analyzer errors at lines 217–218 are the missing symbol plus cascading const-map diagnostics. A fix has been committed as `179a180a4e43219a71076c784ad3571e9e4d4e46`; do not mark the issue closed until the new CI run passes.
- PR #2 still documents production blockers: Firestore rules require Firebase Emulator Suite validation; user documents mix public and private fields; public user reads remain a blocker; event inventory reservation is not atomic; QR tickets are not signed/single-use; refunds, disputes, reconciliation, payouts, and sandbox end-to-end payment tests remain outstanding.


### Android build-system remediation

The earlier PR validation run #11 passed Flutter analysis and the logic test suite and passed the backend TypeScript build, but its Android APK step failed because Gradle 8.14 did not meet the Flutter SDK's minimum Gradle 9.3.1 requirement. The wrapper and plugin versions have been aligned on both the default branch and the open feature branch. Compatibility reference: Android Gradle Plugin 9.1.1 requires Gradle 9.3.1, and Flutter's Android build-tool guidance specifies Java 17 or later. See [Android Gradle Plugin compatibility](https://developer.android.com/build/releases/about-agp) and [Flutter Android build-tool minimums](https://docs.flutter.dev/release/breaking-changes/android-build-tool-minimum-versions). The next CI result remains the acceptance test; no successful post-upgrade build is claimed yet.


### Owner's statement on academic ownership — 28 December 2026

The project owner has expressly stated that the university and project supervisor have no ownership or licensing rights over Eventra. This is recorded as the owner's representation, not as an independently verified legal finding. The owner should retain any relevant project brief, approval, correspondence, or agreement supporting this position. This statement does not resolve ownership of code or assets contributed by classmates, teammates, contractors, or other third parties; those contributions and their licences must be inventoried before an exclusive or unrestricted licence is offered.


### Owner declaration — 28 December 2026

The owner has confirmed that Eventra was developed as a solo project, with no code or asset contributions from classmates or other developers, and has stated that the university and project supervisor have no ownership or licensing rights in the project. This declaration is recorded as owner-provided information for licensing due diligence; it has not been independently adjudicated. The declaration does not transfer or override third-party licences for dependencies, fonts, icons, images, templates, APIs, or other externally sourced materials. Preserve supporting project records and review third-party provenance before granting any licence.
