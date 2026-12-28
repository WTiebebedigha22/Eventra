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

The workflow definition is verified, but a successful run has not been established by this preparation. A workflow-run lookup for the assessment-document commit returned no run. Because that commit only changes documentation, this does not establish that application CI is broken or that earlier CI runs do not exist. Obtain the latest successful application-code run and retain its run URL, logs, Flutter/Dart versions, test count, analyzer output, and APK artifact metadata.

### Backend and Firebase evidence gaps

- The README points to a backend directory and its setup instructions, but the API source files, `package.json`, lockfile, runtime version, route inventory, deployment configuration, and current hosting status were not verified in this review.
- Firestore and Storage security rules, Firebase App Check enforcement, authentication/authorization rules, API secrets management, and access controls were not inspected.
- The Firebase project ID in generated client options is visible in the repository. Confirm control/ownership of the Firebase console project, billing, service accounts, and associated cloud resources separately.
- Do not include service-account JSON, private signing keys, production tokens, private user data, or database exports in an Aribase package.

### Facts still not established

- Exact total commit count, complete first/last commit timestamps, contributor count, and branch/tag inventory.
- Exact source-code line count and generated/vendor-code exclusions.
- Current issue totals, pull-request totals, review submissions/comments, and design-document inventory.
- Actual deployed API endpoint, backend hosting owner, current uptime, production database configuration, and whether any real users have used the service.
- Which notification provider is live (FCM, OneSignal, both, or neither).
- Full third-party code, UI asset, font, icon, copy, and template provenance.
- Current clean dependency resolution, analysis, tests, and Android build from the default branch.
- Academic/institutional ownership rules, collaborator contributions, and written licensing authority.

Do not fill these fields with estimates. Export them from GitHub, Firebase/hosting consoles, CI, project records, and rights-holder agreements, then attach dated evidence.
