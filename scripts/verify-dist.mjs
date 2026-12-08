import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const distDir = path.resolve("dist");
const basePath = "/Portfolio/";
const errors = [];

const requiredFiles = [
  "index.html",
  ".nojekyll",
  "favicon.ico",
  "manifest.json",
  "robots.txt",
  "sitemap.xml",
];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(distDir, file))) {
    errors.push(`Missing required build file: dist/${file}`);
  }
}

const indexPath = path.join(distDir, "index.html");
if (fs.existsSync(indexPath)) {
  const html = fs.readFileSync(indexPath, "utf8");
  const assetRefs = [...html.matchAll(/(?:href|src)="(\/Portfolio\/[^"?#]+)"/g)].map(
    (m) => m[1],
  );
  for (const ref of new Set(assetRefs)) {
    const rel = ref.slice(basePath.length);
    if (!rel) continue;
    const full = path.join(distDir, rel);
    if (!fs.existsSync(full)) {
      errors.push(`Broken asset reference in dist/index.html: ${ref}`);
    }
  }
}

const manifestPath = path.join(distDir, "manifest.json");
if (fs.existsSync(manifestPath)) {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    for (const icon of manifest.icons || []) {
      if (icon.src && !fs.existsSync(path.join(distDir, icon.src))) {
        errors.push(`Missing manifest icon: dist/${icon.src}`);
      }
    }
  } catch (err) {
    errors.push(`Invalid dist/manifest.json: ${err.message}`);
  }
}

const assetsDir = path.join(distDir, "assets");
let jsGzipBytes = 0;
let cssGzipBytes = 0;
const assetRows = [];

if (fs.existsSync(assetsDir)) {
  for (const name of fs.readdirSync(assetsDir).sort()) {
    const full = path.join(assetsDir, name);
    const buf = fs.readFileSync(full);
    const gz = zlib.gzipSync(buf).length;
    if (name.endsWith(".js")) jsGzipBytes += gz;
    if (name.endsWith(".css")) cssGzipBytes += gz;
    assetRows.push({ name, raw: buf.length, gz });
  }
}

const MAX_JS_GZIP_KB = 120;
const MAX_CSS_GZIP_KB = 20;
const MAX_IMAGE_KB = 250;

if (jsGzipBytes / 1024 > MAX_JS_GZIP_KB) {
  errors.push(
    `JS gzip budget exceeded: ${(jsGzipBytes / 1024).toFixed(2)} KiB > ${MAX_JS_GZIP_KB} KiB`,
  );
}
if (cssGzipBytes / 1024 > MAX_CSS_GZIP_KB) {
  errors.push(
    `CSS gzip budget exceeded: ${(cssGzipBytes / 1024).toFixed(2)} KiB > ${MAX_CSS_GZIP_KB} KiB`,
  );
}

const imagesDir = path.join(distDir, "images");
const walk = (dir) => {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else results.push(full);
  }
  return results;
};

for (const img of walk(imagesDir)) {
  const sizeKb = fs.statSync(img).size / 1024;
  if (sizeKb > MAX_IMAGE_KB) {
    errors.push(
      `Image exceeds ${MAX_IMAGE_KB} KiB budget: ${path.relative(distDir, img)} (${sizeKb.toFixed(1)} KiB)`,
    );
  }
}

const summaryLines = [
  "### Portfolio Build Summary",
  "",
  "| Asset | Raw | Gzip |",
  "| :--- | ---: | ---: |",
  ...assetRows.map(
    (r) =>
      `| \`${r.name}\` | ${(r.raw / 1024).toFixed(2)} KiB | ${(r.gz / 1024).toFixed(2)} KiB |`,
  ),
  "",
  `- **Total JS (gzip):** ${(jsGzipBytes / 1024).toFixed(2)} KiB / ${MAX_JS_GZIP_KB} KiB budget`,
  `- **Total CSS (gzip):** ${(cssGzipBytes / 1024).toFixed(2)} KiB / ${MAX_CSS_GZIP_KB} KiB budget`,
];

const summary = summaryLines.join("\n") + "\n";
console.log(summary);

if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
}

if (errors.length > 0) {
  console.error("Build verification failed:");
  for (const err of errors) console.error(` - ${err}`);
  process.exit(1);
}

console.log("Build verification passed.");
