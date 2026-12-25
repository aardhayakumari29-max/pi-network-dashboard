import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const errors = [];
const html = readFileSync("index.html", "utf8");
const manifestText = readFileSync("manifest.webmanifest", "utf8");

for (const asset of ["styles.css", "app.js", "manifest.webmanifest", "icon.svg", "config.js"]) {
  if (!existsSync(resolve(asset))) errors.push(`Missing required asset: ${asset}`);
}
for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  const url = match[1];
  if (/^(https?:|#|mailto:|tel:|data:)/i.test(url)) continue;
  const localPath = url.split("?")[0].split("#")[0];
  if (localPath && !existsSync(resolve(localPath))) errors.push(`Broken local reference: ${url}`);
}
try {
  const manifest = JSON.parse(manifestText);
  if (!manifest.name || !manifest.start_url || !Array.isArray(manifest.icons)) {
    errors.push("Web manifest is missing required fields.");
  }
} catch {
  errors.push("manifest.webmanifest is not valid JSON.");
}
if (!/role="status"/.test(html)) errors.push("Accessible status region is missing.");
if (!/sandbox:\s*(?:true|false)/.test(readFileSync("app.js", "utf8"))) {
  errors.push("Pi SDK environment mode must be explicitly configured.");
}
if (errors.length) {
  console.error("Site checks failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log("Site checks passed: local assets, manifest, status region, and explicit Pi SDK environment configuration.");
