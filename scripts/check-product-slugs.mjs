#!/usr/bin/env node
/**
 * Pre-deploy slug/sitemap preservation gate.
 *
 * Guarantees that a production deploy can never silently drop product pages.
 * The committed manifest (src/data/products.manifest.json) is the baseline of
 * product slugs that must remain present in src/data/products.json.
 *
 * Fail policy: if any baseline slug is missing from products.json, the build
 * stops and no deploy happens. To intentionally remove a product, update the
 * manifest in the SAME commit (user-approved deletion) — never without it.
 *
 * This encodes the 2026-12-07 unified authority workflow rule:
 *   "既有 slug / route / sitemap URL 数量不减少" and
 *   "任何修改都必须满足：不用旧的 products 文件整体覆盖包含新页面的文件".
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function readJson(rel) {
  return JSON.parse(readFileSync(join(root, rel), "utf8"));
}

const data = readJson("src/data/products.json");
const manifest = readJson("src/data/products.manifest.json");

const products = Array.isArray(data) ? data : (data.products ?? []);
const slugs = products.map((p) => p.slug).filter(Boolean);

const baseline = manifest.products ?? [];
const categories = manifest.categories ?? [];

// Duplicate slug check (would create conflicting routes).
const dup = slugs.filter((s, i) => slugs.indexOf(s) !== i);
if (dup.length) {
  console.error(`[slug-gate] FAIL: duplicate product slugs: ${dup.join(", ")}`);
  process.exit(1);
}

// Every baseline slug must still exist.
const missing = baseline.filter((s) => !slugs.includes(s));
if (missing.length) {
  console.error(
    `[slug-gate] FAIL: ${missing.length} baseline product slug(s) missing from products.json: ${missing.join(", ")}`
  );
  console.error("[slug-gate] A deploy was blocked to prevent silent product-page loss.");
  process.exit(1);
}

// Categories referenced by products must still be declared.
const series = [...new Set(products.map((p) => p.series).filter(Boolean))];
const badSeries = series.filter((s) => !categories.includes(s));
if (badSeries.length) {
  console.error(`[slug-gate] FAIL: product series missing from categories: ${badSeries.join(", ")}`);
  process.exit(1);
}

console.log(
  `[slug-gate] OK: ${slugs.length} product slug(s) present, ${baseline.length} baseline slug(s) preserved, no duplicates.`
);
