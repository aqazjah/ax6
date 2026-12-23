import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const webRoot = resolve("web");
const manifest = JSON.parse(readFileSync(join(webRoot, "manifest.webmanifest"), "utf8"));
const precache = JSON.parse(readFileSync(join(webRoot, "precache-manifest.json"), "utf8"));
const pwa = readFileSync(join(webRoot, "js/pwa.js"), "utf8");
const sw = readFileSync(join(webRoot, "sw.js"), "utf8");

assert.equal(manifest.start_url, "./", "PWA start_url must remain relative to the web root");
assert.equal(manifest.scope, "./", "PWA scope must remain relative to the web root");
assert.equal(manifest.display, "standalone", "PWA must launch as a standalone app");
assert.ok(manifest.icons.some((icon) => icon.src === "./icons/ax6-192.png" && icon.sizes === "192x192"), "Manifest must declare a 192px PNG icon");
assert.ok(manifest.icons.some((icon) => icon.src === "./icons/ax6-512.png" && icon.sizes === "512x512"), "Manifest must declare a 512px PNG icon");
assert.ok(existsSync(join(webRoot, "icons/ax6.svg")), "Vector fallback icon must exist");
const icon192 = readFileSync(join(webRoot, "icons/ax6-192.png"));
const icon512 = readFileSync(join(webRoot, "icons/ax6-512.png"));
assert.equal(icon192.readUInt32BE(16), 192, "192px icon must have the expected width");
assert.equal(icon192.readUInt32BE(20), 192, "192px icon must have the expected height");
assert.equal(icon512.readUInt32BE(16), 512, "512px icon must have the expected width");
assert.equal(icon512.readUInt32BE(20), 512, "512px icon must have the expected height");
assert.ok(manifest.icons.some((icon) => icon.purpose === "maskable"), "Manifest must include a maskable icon");

assert.ok(Array.isArray(precache.files) && precache.files.length > 0, "Precache manifest must contain files");
const missing = [];
for (const item of precache.files) {
  assert.ok(typeof item === "string" && item.startsWith("./"), `Invalid precache path: ${item}`);
  const target = resolve(webRoot, item.slice(2));
  if (!target.startsWith(webRoot + "/") && target !== webRoot) {
    throw new Error(`Precache path escapes web root: ${item}`);
  }
  if (!existsSync(target) || !statSync(target).isFile()) missing.push(item);
}
assert.deepEqual(missing, [], `Missing precache files: ${missing.join(", ")}`);

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}
const htmlFiles = walk(webRoot).filter((file) => file.endsWith(".html"));
assert.equal(htmlFiles.length, 23, "Expected homepage plus 22 tool pages");
const pagesWithoutPrefs = htmlFiles.filter((file) => !readFileSync(file, "utf8").includes("prefs.js"));
assert.deepEqual(pagesWithoutPrefs, [], "Every page must load the shared preferences/PWA bootstrap");
const pagesWithoutManifest = htmlFiles.filter((file) => !/rel="manifest"/i.test(readFileSync(file, "utf8")));
assert.deepEqual(pagesWithoutManifest, [], "Every page must link the web app manifest in its HTML");

assert.match(pwa, /state\.sessions\.length >= 3 && state\.uses\.length >= 5/,
  "Smart install prompt must require both repeated sessions and meaningful tool use");
assert.match(pwa, /7 \* 24 \* 60 \* 60 \* 1000/,
  "Usage qualification window must remain seven days");
assert.match(pwa, /30 \* 60 \* 1000/,
  "A new usage session must start after 30 minutes of inactivity");
assert.match(pwa, /currentSlug\(\) \|\| !window\.isSecureContext/,
  "Install invitation must be limited to the home page and secure contexts");
assert.match(sw, /precache-manifest\.json/, "Service worker must load the precache manifest");
assert.match(sw, /request\.method !== "GET"/, "Service worker must not intercept non-GET requests");
assert.match(sw, /url\.origin !== self\.location\.origin/, "Service worker must not cache third-party resources");

console.log(`PWA validation passed: ${htmlFiles.length} HTML pages, ${precache.files.length} precache entries.`);
