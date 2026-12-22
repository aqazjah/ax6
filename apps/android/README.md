# AX6 for Android

This directory contains the Android wrapper project configuration. The canonical application remains the static web application in `../../web`; Android must package and reuse that code rather than fork or rewrite the tools.

## Current approach

The first implementation uses **Capacitor 8** as an Android proof of concept.

Why Capacitor for this tranche:
- The existing PWA has a manifest, service worker and 148-entry same-origin precache list, but Android install/offline behavior has not yet been verified on a physical device.
- Capacitor packages the existing `web/` files into the app, allowing a cold offline launch without requiring a first visit to the live website.
- A Trusted Web Activity (TWA) remains a lighter alternative, but it requires a verified Digital Asset Links association at the website origin. That requires a production-host change and a signing-certificate fingerprint, neither of which is part of this implementation authorization.
- No native feature or plugin is being added in this proof of concept.

This is a provisional technical choice for the Android lane, not a public-release decision. Revisit TWA if the owner later prefers a hosted-web dependency and authorizes the required domain association.

## Requirements

- Node.js 22 or newer.
- Java 17 or newer for the Android Gradle build.
- Android SDK Platform 36 (the Capacitor 8 template baseline).
- Android minimum SDK: 24 (Android 7.0), as defined by Capacitor 8.

## Local setup

From this directory:

```sh
npm install
npm run check:web
npm run android:add
npm run android:sync
npm run android:build:debug
```

The generated native project is created at `apps/android/android/`. It is generated from the pinned Capacitor packages; commit generated native project files only after the CI template has been inspected and stabilized.

## CI

The `Android debug build` workflow:
1. Installs the pinned Capacitor 8.7.1 packages.
2. Re-runs the existing PWA and bilingual-copy validation against the shared web source.
3. Generates the Android platform project.
4. Builds a debug APK and uploads it as a short-lived Actions artifact.

The artifact is for engineering verification only. It is not signed for production, not a Play Store release, and must not be published as a user download.

## PWA readiness status

Static implementation is present and the existing PWA validation passed on main SHA `25feb3ffbbbea8aca19de7d0e5b08e1c3c63d91f`. The current checks cover 23 HTML pages and 148 precache entries.

Still outstanding:
- Android Chrome install and launch checks.
- Cold-start offline navigation and service-worker update behavior on a real device.
- Native launcher icon/splash rendering and system-bar/edge-to-edge review.
- Confirmation of external resource behavior (notably remotely loaded fonts) in offline mode.

The 512px web icon is currently declared as both `any` and `maskable`; a separately designed maskable-safe icon has not been verified.

## Boundaries

- Do not add permissions, analytics, backend services or native plugins without a demonstrated requirement.
- Do not commit signing keys, passwords, tokens or other secrets.
- No production signing, merge, deployment, public release, Play Store submission or spending is authorized by this work.
