# AX6 — Free tools for everyone

**Website:** [ax6.ir](https://ax6.ir/)  
**Repository:** [aqazjah/ax6](https://github.com/aqazjah/ax6)

AX6 is a free, non-profit collection of practical browser tools. The project aims to make everyday utilities easy to find and use without creating an account or installing software.

- 22 tools at the current baseline
- Persian and English interface
- Right-to-left and left-to-right layouts
- Dark and light themes
- Favorites, search and category filters
- No account required
- Tool calculations and processing run in the browser; tool inputs are not uploaded to an AX6 application backend in the inspected implementation

> Privacy note: browser-local processing does not mean the browser makes no external network requests. The current pages request Google Fonts, for example, so the browser contacts Google's font services and exposes ordinary request metadata. Do not enter sensitive information into any website unless you have reviewed its network behavior and trust it.

## Available tools

1. Monitor Test — display and panel checks
2. Password Generator — configurable random passwords
3. Word Counter — words, characters and reading-time estimates
4. QR Code Generator — create downloadable QR codes
5. Unit Converter — common measurement conversions
6. Color Picker — HEX, RGB and HSL color values
7. JSON Formatter — format, minify and validate JSON
8. BMI Calculator — body mass index calculation
9. Percentage Calculator — common percentage calculations
10. Age Calculator — age and date differences
11. Tip Calculator — tip and bill calculations
12. Base64 Encoder/Decoder — encode and decode Base64
13. UUID Generator — create UUID values
14. Case Converter — transform text letter case
15. URL Encoder/Decoder — encode and decode URL components
16. Timestamp Converter — convert Unix timestamps and dates
17. Image Resizer — resize images in the browser
18. Hash Generator — generate supported hash digests
19. Lorem Ipsum — generate placeholder text
20. Contrast Checker — inspect text/background contrast
21. Random Number — generate random numbers
22. Timer & Stopwatch — timing utilities

## Repository structure

The repository is organized so that the complete website is contained in `web/`. The internal layout is intentionally preserved to avoid unnecessary path changes.

```text
.
├── README.md
├── .idea/                 # Local IDE project metadata
└── web/
    ├── index.html         # Website homepage
    ├── css/               # Shared hub and tool styles
    ├── js/                # Shared localization, preferences and UI logic
    ├── monitor-test/      # Monitor testing tool and its local assets
    └── <tool-name>/       # Individual tool pages and scripts
```

The current web implementation is static HTML, CSS and vanilla JavaScript. Most tools have their own `index.html` and `js/app.js`; shared code handles the hub, localization, preferences and common tool behavior. Monitor Test is a legacy component with its own local styles, scripts, fonts and images.

## Run locally

No package installation or build step is required for the current static web version.

From the repository root, serve the `web/` directory using any static HTTP server. For example, with Python:

```bash
python -m http.server 8000 --directory web
```

Then open [http://localhost:8000](http://localhost:8000).

Some browser features behave differently when a page is opened directly as a `file://` URL; use a local HTTP server for testing.

## Development and validation

- Keep shared styles and scripts in `web/css/` and `web/js/`.
- Keep each tool's page and tool-specific code inside its own directory under `web/`.
- Preserve relative paths when adding or moving assets.
- Check both Persian/RTL and English/LTR interfaces.
- Check dark and light themes, favorites, search, responsive layouts and keyboard interaction.
- Test Monitor Test separately because it includes legacy third-party libraries and a large local asset set.
- Do not claim a tool is offline-capable until its external dependencies and browser requirements have been tested.

A lightweight PWA validation script and GitHub Actions workflow are being introduced with the PWA work. They check JavaScript syntax, manifest settings, the complete offline asset list and shared PWA bootstrap coverage across all 23 HTML pages. Browser/device smoke tests remain a separate release requirement.

## Privacy and dependencies

The inspected tools primarily process user input in the browser. The repository does not show an AX6 application backend or account system. The smart-install feature keeps only coarse session and tool-use counters in localStorage on the current device; these counters are used to decide when to show the install prompt and are not sent to AX6. However, third-party resources such as Google Fonts are requested by the browser. Each new dependency must be reviewed for privacy, availability, licensing and offline implications.

## Roadmap

- Improve the website introduction and tool descriptions.
- [In implementation branch] Add an installable Progressive Web App (PWA) with a versioned service worker and a precache list covering the current local website assets (about 1.84 MB at the verified baseline). External resources such as Google Fonts are not guaranteed offline.
- [In implementation branch] Offer installation only after both thresholds are met: at least 3 distinct sessions (a new session starts after 30 minutes of inactivity) and 5 meaningful tool uses within a rolling 7-day window. “Not now” snoozes the prompt for 30 days; iOS receives manual Add to Home Screen guidance.
- Evaluate Android and Windows packages that reuse this repository and the shared web implementation.
- Publish platform download links only when real, tested release artifacts are available.
- Add repeatable validation and release automation.

The Android and Windows packaging approach is not finalized. Candidate directions include a lightweight Windows wrapper such as Tauri and an Android Trusted Web Activity or Capacitor package, depending on requirements. The existing browser tools should not be rewritten in Go or Rust without a concrete technical reason.

## Release and deployment

The website document root for this repository layout is `web/`. Confirm the hosting provider's document-root/deployment configuration before publishing this layout. A repository reorganization alone does not update a live hosting configuration.

Production deployment, platform signing, store submissions and release publication require separate review and approval.
