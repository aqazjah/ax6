/* AX6 offline app shell. Bump CACHE_VERSION when changing the offline cache contract or asset set. */
"use strict";

const CACHE_PREFIX = "ax6-pwa-";
const CACHE_VERSION = "v1";
const SHELL_CACHE = CACHE_PREFIX + "shell-" + CACHE_VERSION;
const RUNTIME_CACHE = CACHE_PREFIX + "runtime-" + CACHE_VERSION;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const response = await fetch("./precache-manifest.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load AX6 precache manifest");
    const manifest = await response.json();
    const urls = Array.isArray(manifest.files) ? manifest.files : [];
    await Promise.all(urls.map(async (url) => {
      try {
        const assetUrl = new URL(url, self.registration.scope).href;
        const asset = await fetch(assetUrl, { cache: "reload" });
        if (asset.ok && (asset.type === "basic" || asset.type === "default")) {
          await cache.put(assetUrl, asset);
        }
      } catch (_) {
        // A single optional asset must not prevent the app shell from installing.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) &&
      key !== SHELL_CACHE && key !== RUNTIME_CACHE).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) {
          const cache = await caches.open(RUNTIME_CACHE);
          await cache.put(request, fresh.clone());
        }
        return fresh;
      } catch (_) {
        const cached = await caches.match(request);
        if (cached) return cached;
        return (await caches.match(new URL("./index.html", self.registration.scope).href)) ||
          Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const runtime = await caches.open(RUNTIME_CACHE);
    const shell = await caches.open(SHELL_CACHE);
    const cached = await runtime.match(request) || await shell.match(request);
    const update = fetch(request).then(async (fresh) => {
      if (fresh && fresh.ok && (fresh.type === "basic" || fresh.type === "default")) {
        await runtime.put(request, fresh.clone());
      }
      return fresh;
    }).catch(() => cached);
    event.waitUntil(update.catch(() => {}));
    return cached || update;
  })());
});