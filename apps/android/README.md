# AX6 Native Android — Phase 1

A genuinely native Android application built with Java and XML Views. The app does not load the website and has no WebView, Capacitor, TWA or Jetpack Compose runtime.

## Build requirements
- JDK 17
- Gradle 8.13
- Android SDK Platform 36 / Build Tools 36.0.0

## Build and test
Run from this directory:
```bash
gradle --no-daemon :app:assembleDebug
gradle --no-daemon :app:testDebugUnitTest
```
GitHub Actions installs Gradle and the Android SDK, runs both tasks and uploads a debug APK. The first slice intentionally has no committed Gradle wrapper JAR; wrapper generation can follow after the hosted build is verified.

## Included foundation
- Java + XML application shell and native navigation.
- Home, searchable 22-tool catalogue and settings placeholders.
- Persian/English Android resources; layout direction follows Android locale.
- Light/dark resource themes follow system appearance.
- Shared tool screen contract and catalogue unit tests.

## Deliberate limitations
- `ir.ax6.nativeapp.debug` is provisional and is not an approved production application ID.
- No production signing, network permission, analytics, backend or third-party runtime dependency.
- Tool cards currently show a placeholder. No HTML or JavaScript tool runtime is used.
- The owner installed the initial native shell on a physical Android phone and confirmed installation and core navigation work. The refreshed visual design is awaiting a new APK/device pass; accessibility and detailed RTL/system-bar acceptance are still pending.
