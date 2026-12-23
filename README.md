<div align="center">

# Eventra

**Plan better. Coordinate seamlessly. Bring events together.**

[Repository](https://github.com/WTiebebedigha22/Eventra)

![Flutter](https://img.shields.io/badge/Flutter-Dart-02569B?style=flat-square&logo=flutter)
![Firebase](https://img.shields.io/badge/Firebase-Backend%20services-FFCA28?style=flat-square&logo=firebase)
![Node.js](https://img.shields.io/badge/Node.js-API%20services-339933?style=flat-square&logo=nodedotjs)

</div>

## Overview

Eventra is a mobile event-planning and coordination project developed to improve how people discover, organise and manage events in Benin City. It brings event information and coordination workflows into one application, with room to connect attendees, organisers and service providers.

The project is built with Flutter and Dart, with a Node.js/Express API and Firebase services.

## Core technology

| Layer | Technology |
|---|---|
| Mobile application | Flutter, Dart |
| API | Node.js, Express |
| Authentication | Firebase Authentication |
| Data | Cloud Firestore |
| Media | Firebase Storage |
| Notifications | Firebase Cloud Messaging |

## Getting started

### Requirements

- Flutter SDK compatible with the project's `pubspec.yaml`
- Dart SDK bundled with Flutter
- Android Studio or VS Code with Flutter tooling
- Access to the Firebase project configuration used by the app
- Node.js and npm for the API component, where applicable

### Mobile app

```bash
git clone https://github.com/WTiebebedigha22/Eventra.git
cd Eventra
flutter pub get
flutter run
```

### API

The API source and its own setup instructions should be followed from the backend directory. Install dependencies from that directory and configure environment variables locally; never commit credentials or private keys.

## Firebase configuration

Configure Firebase for the target platform using the project's Firebase application settings. Keep platform configuration files and secrets out of public commits unless they are explicitly designed to be public. Enable only the Firebase services required by the current implementation.

## Quality checks

```bash
flutter analyze
flutter test
```

Run the checks from the Flutter application directory. Not every workflow may be available on every branch.

## Project context

Eventra was developed as a final-year project focused on mobile application-based event planning and coordination in Benin City. The repository is the source of truth for implemented features; integrations described in proposals or future plans should not be treated as shipped functionality.

## Contributing

Use focused branches, keep changes scoped, and include relevant validation results with pull requests.

## License

See the repository's license file, if present, for reuse and distribution terms.
