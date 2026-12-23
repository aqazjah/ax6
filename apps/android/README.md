# AX6 Native Android

Native Java/XML Android applications. Full and Bazaar are separate Gradle application modules sharing the same native source and core resources.

## First release 1.1.6

- Full is the ordinary `:app` module, not a product flavor: `ir.ax6.app`.
- Bazaar is a separate `:bazaar` application module (not a flavor): `ir.ax6.coffebazaar`.
- Both use versionName `1.1.6` and initial versionCode `116`.
- Both launcher labels are `AX6`. Bazaar additionally displays the header note `نسخه محدود شده کافه بازار`.
- Publisher attribution: آغازجه - صابر گوهردهی.

## Build and test

Requires JDK 17, Gradle 8.13 and Android SDK Platform 36.

```bash
gradle --no-daemon :app:assembleDebug :bazaar:assembleDebug
gradle --no-daemon :app:assembleRelease :bazaar:assembleRelease
gradle --no-daemon :app:bundleRelease :bazaar:bundleRelease
gradle --no-daemon :app:testDebugUnitTest :bazaar:testDebugUnitTest
```

Release signing is configured from environment variables only:
- `AX6_RELEASE_STORE_FILE`
- `AX6_RELEASE_STORE_PASSWORD`
- `AX6_RELEASE_KEY_ALIAS`
- `AX6_RELEASE_KEY_PASSWORD`

Never commit a keystore or credentials. With no signing values, CI produces unsigned release candidates for validation only. They are not distributable APKs/AABs. Bazaar bundle distribution must follow Cafe Bazaar's official offline bundle-signer workflow: https://github.com/cafebazaar/bundle-signer.

## Store-readiness checklist

- [ ] Verify developer account with each marketplace.
- [ ] Finalize store listing, publisher details, screenshots and 512px store artwork.
- [ ] Publish a stable privacy-policy URL and complete marketplace privacy/data declarations accurately.
- [ ] Recheck current target-SDK and marketplace requirements.
- [ ] Provision the release key securely, sign outputs and verify certificates.
- [ ] Run physical-device install and regression tests (including launcher icon, Persian RTL, theme, offline tools and accessibility).
- [ ] Confirm package IDs against marketplace listing records.

No store submission or publication is performed by CI.
