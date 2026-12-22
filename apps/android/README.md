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
- Tools not yet migrated continue to show a clear placeholder. Word Counter is fully native and offline; no HTML or JavaScript tool runtime is used.
- The owner installed the initial native shell on a physical Android phone and confirmed installation and core navigation work. The refreshed visual design is awaiting a new APK/device pass; accessibility, gesture navigation, detailed RTL and device-specific system-bar acceptance are still pending.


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
| Password Generator | Implemented in PR #11 | SecureRandom; configurable character sets; clipboard copy; physical-device validation pending |
| BMI Calculator | Implemented in calculator tranche | Local calculation and validation; automated tests |
| Percentage Calculator | Implemented in calculator tranche | Local calculation and validation; automated tests |
| Age Calculator | Implemented in calculator tranche | Native date picker and calendar-based age calculation; automated tests |
| Tip Calculator | Implemented in calculator tranche | Bill/tip/split calculation; automated tests |
| UUID Generator | Implemented in current utility tranche | Local UUID v4 generation; copy support |
| Lorem Ipsum | Implemented in current utility tranche | 1–8 generated paragraphs; copy support |
| Case Converter | Implemented in current utility tranche | Upper/lower/title/sentence case; Persian text preserved |
| Random Number | Implemented in current utility tranche | Inclusive integer range; local generation |
| Unit Converter | Implemented in platform utilities tranche | 8 categories; 70+ unit pairs; temperature formulas; tests |
| Timestamp Converter | Implemented in platform utilities tranche | Unix seconds/milliseconds, local and ISO formats |
| Color Picker | Implemented in platform utilities tranche | HEX/RGB/HSL, palette and copy |
| Contrast Checker | Implemented in platform utilities tranche | WCAG AA/AAA ratios and sample preview |
| JSON Formatter | Implemented in text-encoding tranche | Format, minify, validate; indentation options |
| Base64 | Implemented in text-encoding tranche | UTF-8 and URL-safe encode/decode; no content encryption |
| URL Encoder | Implemented in text-encoding tranche | URI/component encoding and decoding |
| Hash Generator | Implemented in text-encoding tranche | MD5, SHA-1, SHA-256, SHA-384, SHA-512; one-way digests |
| Timer & Stopwatch | Implemented in native runtime tranche | Countdown, pause/resume, stopwatch and laps |
| Monitor Test | Implemented in native runtime tranche | Nine screen/pixel/color/gradient test patterns |
| QR Generator | Implemented in image workflow tranche | Local QR generation with error correction and PNG export |
| Image Resizer | Implemented in image workflow tranche | Native image picker, aspect ratio, JPEG/PNG/WebP export |
| Remaining catalogue | None in the 22-tool catalogue | File-import parity for Base64/Hash and full regression remain |


## Distribution builds

Two Android product flavors are built from the same native source:
- `fullDebug`: all 22 catalogue tools.
- `bazaarDebug`: currently holds four adjacent-to-cryptography tools from the Bazaar catalogue (Password Generator, Base64, URL Encoder and Hash Generator) while Bazaar's interpretation of the previous rejection is clarified. These are not content-encryption implementations: Base64/URL are encodings, Hash is one-way, and Password Generator only creates random strings. The temporary hold is a conservative distribution decision, not a claim that these features encrypt content.

Both package IDs are development placeholders. The Bazaar flavor reads `AX6_BAZAAR_APPLICATION_ID` from Gradle properties; before any update release, this must be set to the exact application ID of the previous Flutter app so existing users can update. No release signing or store submission is configured.
