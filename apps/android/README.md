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
- Edge-to-edge system-bar handling with top, bottom, side and display-cutout insets; physical-device confirmation remains required.
- Home, searchable 22-tool catalogue and settings placeholders.
- Persian/English Android resources; layout direction follows Android locale.
- Light/dark resource themes follow system appearance.
- Shared tool screen contract, stable-ID native tool registry and catalogue unit tests.
- First implemented tool: offline Word Counter with live word, character, non-whitespace character, paragraph and estimated reading-time metrics.

## Deliberate limitations
- `ir.ax6.nativeapp.debug` is provisional and is not an approved production application ID.
- No production signing, network permission, analytics, backend or third-party runtime dependency.
- Tools not yet migrated continue to show a clear placeholder. Word Counter and Password Generator are fully native and offline; no HTML or JavaScript tool runtime is used.
- The owner installed and tested the Word Counter pilot on a physical Android phone. Password Generator physical-device acceptance is pending; accessibility, font scaling and device-matrix validation remain part of final regression.


## AX6 visual identity (native)

The native shell follows the existing web design tokens rather than introducing a separate Android palette:
- Background: `#0B0F14`
- Surface/card: `#141A22`
- Accent: `#3DD6C6`
- Main text: `#EEF2F7`
- Muted text: `#858C96`
- Hairline border: `#252D37`

The source mark is `brand/ax6-mark.svg` (a compact A/X/6 monogram). Android-native vector resources are derived from the same mark:
- Launcher: `app/src/main/res/mipmap-anydpi*/ic_launcher*.xml`
- In-app brand mark: `app/src/main/res/drawable/ic_ax6_mark.xml`
- Monochrome notification/status-bar glyph: `app/src/main/res/drawable/ic_stat_ax6.xml`

Keep the SVG as the visual source of truth. When the mark changes, update the native vector variants in the same PR. No bitmap density set or third-party icon dependency is required.


## Tool migration status

| Tool | Native status | Notes |
|---|---|---|
| Word Counter | Pilot implementation | Live metrics; Persian/English UI; pure metric unit tests |
| Password Generator | Implemented in this phase | SecureRandom; configurable character sets; clipboard copy; physical-device validation pending |
| BMI Calculator | Implemented in PR #12 | Local calculation and validation |
| Percentage Calculator | Implemented in PR #12 | Local calculation and validation |
| Age Calculator | Implemented in PR #12 | Native date picker and calendar arithmetic |
| Tip Calculator | Implemented in PR #12 | Bill/tip/split calculation |
| UUID Generator | Implemented in PR #12 | Local UUID v4 and copy |
| Lorem Ipsum | Implemented in PR #12 | 1–8 paragraphs and copy |
| Case Converter | Implemented in PR #12 | Upper/lower/title/sentence case |
| Random Number | Implemented in PR #12 | Inclusive integer range |
| Unit Converter | Implemented in PR #13 | 8 categories; metric/imperial and binary units |
| Timestamp Converter | Implemented in PR #13 | Unix seconds/milliseconds, local and ISO formats |
| Color Picker | Implemented in PR #13 | HEX/RGB/HSL, sliders, preview and copy |
| Contrast Checker | Implemented in PR #13 | WCAG AA/AAA ratios and preview |
| JSON Formatter | Implemented in PR #14 | Format, minify and validate JSON |
| Base64 | Implemented in PR #14 | UTF-8 and URL-safe encode/decode; file import |
| URL Encoder | Implemented in PR #14 | URI/component encode and decode |
| Hash Generator | Implemented in PR #14 | MD5/SHA digests; text and file input |
| Timer & Stopwatch | Implemented in PR #15 | Countdown, pause/resume, stopwatch and laps |
| Monitor Test | Implemented in PR #15 | Nine native display/pixel/color/gradient patterns |
| QR Generator | Implemented in PR #16 | Local QR generation, error correction and PNG export |
| Image Resizer | Implemented in PR #16 | Document picker, aspect ratio, JPEG/PNG/WebP export |
| Remaining catalogue | None in the 22-tool catalogue | Full regression and device acceptance remain |
