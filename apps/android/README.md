# AX6 Native Android

A native Android application built with Java and XML Views. The runtime does not load the website and has no WebView, Capacitor, TWA or Jetpack Compose dependency.

## Distribution identities — first public release 1.1.6

- Full (default application, not a product flavor): `ir.ax6.app`
- Cafe Bazaar (the only product flavor): `ir.ax6.coffebazaar`
- Version name: `1.1.6`
- Initial version code: `116`
- Publisher attribution: `آغازجه - صابر گوهردهی`

Debug builds append `.debug` to the application ID and are for testing only. Release variants retain the exact store identities above.

## Build requirements
- JDK 17
- Gradle 8.13
- Android SDK Platform 36 / Build Tools 36.0.0

## Build and test

From this directory:

```bash
gradle --no-daemon :app:assembleDebug :app:assembleBazaarDebug
gradle --no-daemon :app:assembleRelease :app:assembleBazaarRelease
gradle --no-daemon :app:bundleRelease :app:bundleBazaarRelease
gradle --no-daemon :app:testDebugUnitTest :app:testBazaarDebugUnitTest
```

The GitHub Actions workflow builds both debug variants, both release APK variants, both release App Bundles and runs the unit tests. Until release signing secrets are supplied, release outputs are **unsigned candidates** and must not be installed or submitted.

## Release signing

Never commit a keystore or credentials. The Gradle release signing configuration reads these environment variables only:

- `AX6_RELEASE_STORE_FILE`
- `AX6_RELEASE_STORE_PASSWORD`
- `AX6_RELEASE_KEY_ALIAS`
- `AX6_RELEASE_KEY_PASSWORD`

The keystore file must be provisioned securely to the build runner. Do not paste passwords or private keys into chat, source files, Issues or PRs.

For Cafe Bazaar App Bundle distribution, follow Bazaar's official offline bundle-signer flow; Bazaar documents that the app bundle is signed locally and the signing key is not uploaded to Bazaar. See https://github.com/cafebazaar/bundle-signer. Do not assume a Google Play signing workflow is interchangeable with Bazaar's process.

## Launcher icon requirements

Android 8.0+ uses adaptive launcher icons, with foreground and background layers in `mipmap-anydpi-v26`. Older Android versions need legacy launcher assets in density-specific mipmap folders. Both `android:icon` and `android:roundIcon` must resolve in the merged release manifest. Validate the packaged resources and install on API 23 and API 26+ devices before accepting the icon.

## Store-readiness checklist

- [ ] Developer account verified in each intended marketplace.
- [ ] Store listing title, short/full descriptions and publisher identity reviewed.
- [ ] 512×512 store icon and required screenshots prepared from real app screens.
- [ ] Privacy policy published at a stable public URL and linked in listing.
- [ ] Data safety / privacy declarations completed accurately.
- [ ] Target SDK and marketplace technical requirements rechecked at submission time.
- [ ] Release artifacts signed with the correct private key and verified.
- [ ] Full and Bazaar package IDs verified against listing records.
- [ ] Bazaar-specific catalogue and bundle-signer requirements reviewed.
- [ ] Physical-device regression, RTL, accessibility and offline checks passed.

## Product scope

Full contains the complete 22-tool native catalogue. Bazaar is a separately packaged variant; its marketplace-specific catalogue restrictions are maintained in Bazaar source resources and policy documentation.

No marketplace submission, public release, signing-key generation, or production publication is performed by CI.
