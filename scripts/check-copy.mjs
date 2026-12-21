import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import vm from "node:vm";

const webRoot = resolve("web");
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(webRoot, "js/i18n.js"), "utf8"), sandbox);
const translations = sandbox.window.AX6_I18N;
assert.ok(translations && translations.en && translations.fa, "English and Persian dictionaries must load");

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const htmlFiles = walk(webRoot).filter((file) => file.endsWith(".html"));
assert.equal(htmlFiles.length, 23, "Expected homepage plus 22 tool pages");

const missing = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const keys = [...html.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)].map((match) => match[1]);
  for (const key of keys) {
    for (const language of ["en", "fa"]) {
      if (!Object.hasOwn(translations[language], key)) missing.push(`${file}: ${language}:${key}`);
    }
  }
  assert.match(html, /<meta name="description" content="[^"]+"/i, `Missing page description: ${file}`);
}
assert.deepEqual(missing, [], `Missing localized UI strings:\n${missing.join("\n")}`);

const toolIds = [
  "monitor-test", "password-generator", "word-counter", "qr-generator", "unit-converter",
  "color-picker", "json-formatter", "bmi-calculator", "percentage-calculator", "age-calculator",
  "tip-calculator", "base64", "uuid-generator", "case-converter", "url-encoder",
  "timestamp-converter", "image-resizer", "hash-generator", "lorem-ipsum",
  "contrast-checker", "random-number", "timer"
];
for (const id of toolIds) {
  for (const language of ["en", "fa"]) {
    for (const field of ["name", "desc", "sub", "tip", "body"]) {
      const key = `tool.${id}.${field}`;
      assert.ok(Object.hasOwn(translations[language], key), `Missing ${language} copy: ${key}`);
      assert.ok(String(translations[language][key]).trim().length > 0, `Empty ${language} copy: ${key}`);
    }
    assert.ok(translations[language][`tool.${id}.tip`].length <= 100,
      `Tooltip is too long for ${language}: ${id}`);
  }
}

const home = readFileSync(join(webRoot, "index.html"), "utf8");
const cardIds = [...home.matchAll(/<article class="tool-card" data-id="([^"]+)"/g)].map((match) => match[1]);
assert.equal(cardIds.length, 22, "Homepage must list all 22 tools");
assert.deepEqual([...cardIds].sort(), [...toolIds].sort(), "Homepage tool cards must match the translation catalogue");

const monitorI18n = readFileSync(join(webRoot, "monitor-test/js/i18n.js"), "utf8");
assert.doesNotMatch(monitorI18n, /metaDescription:\s*"MONITOR TEST"/, "Monitor Test must have a useful search description");
assert.match(monitorI18n, /metaDescription:\s*"[^"]{40,}"/, "Monitor Test description should be informative");

console.log(`Copy validation passed: ${htmlFiles.length} pages, ${toolIds.length} tools, EN/FA strings complete.`);
