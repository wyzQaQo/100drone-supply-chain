#!/usr/bin/env node
/**
 * Pre-build / pre-deploy slug & sitemap preservation gate.
 *
 * Runs on EVERY real build entry, because it is wired as the npm `prebuild`
 * lifecycle hook. Verified: @opennextjs/cloudflare@1.20.8 pins
 * @opennextjs/aws@4.1.7, whose buildNextApp.js runs `${packager} run build`
 * with packager=npm (repo has package-lock.json, open-next.config.ts has no
 * `buildCommand`). So `npm run build` fires this `prebuild` hook on the
 * Actions path AND on any local/manual build.
 *
 * Guarantees a build/deploy can never silently drop product pages or their
 * sitemap URLs. The committed manifest (src/data/products.manifest.json) is
 * the baseline of product slugs + categories + locales that must remain.
 *
 * Checks:
 *   1. every baseline slug still present in products.json       (no product loss)
 *   2. no duplicate slugs                                       (no route conflict)
 *   3. every product series still declared in categories        (no orphan category)
 *   4. product URL count (slugs x locales) never decreases      (no sitemap URL loss)
 *   5. both sitemap route files still emit products from the same data source
 *
 * Fail policy: on any failure the build stops and no deploy happens. To
 * intentionally remove a product, update the manifest in the SAME commit
 * (user-approved deletion) — never without it.
 *
 * Encodes the 2026-12-07 unified authority workflow rule:
 *   "既有 slug / route / sitemap URL 数量不减少" and
 *   "任何修改都必须满足：不用旧的 products 文件整体覆盖包含新页面的文件".
 */
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function readJson(rel) {
  return JSON.parse(readFileSync(join(root, rel), "utf8"));
}

function fail(msg) {
  console.error(`[slug-gate] FAIL: ${msg}`);
  console.error("[slug-gate] A build/deploy was blocked to prevent silent product-page loss.");
  process.exit(1);
}

const data = readJson("src/data/products.json");
const manifest = readJson("src/data/products.manifest.json");

const products = Array.isArray(data) ? data : (data.products ?? []);
const slugs = products.map((p) => p.slug).filter(Boolean);

const baseline = manifest.products ?? [];
const categories = manifest.categories ?? [];
const locales = manifest.locales ?? [];

// 1. Every baseline slug must still exist.
const missing = baseline.filter((s) => !slugs.includes(s));
if (missing.length) {
  fail(`${missing.length} baseline product slug(s) missing from products.json: ${missing.join(", ")}`);
}

// 2. Duplicate slug check (would create conflicting routes).
const dup = slugs.filter((s, i) => slugs.indexOf(s) !== i);
if (dup.length) {
  fail(`duplicate product slugs: ${dup.join(", ")}`);
}

// 3. Categories referenced by products must still be declared.
const series = [...new Set(products.map((p) => p.series).filter(Boolean))];
const badSeries = series.filter((s) => !categories.includes(s));
if (badSeries.length) {
  fail(`product series missing from categories: ${badSeries.join(", ")}`);
}

// 4. Product URL count must never decrease.
//    localePrefix "as-needed" => English at bare path, others prefixed => 1 URL per (slug, locale).
if (!locales.length) {
  fail("manifest has no locales; cannot verify sitemap URL coverage (run manifest update with locales).");
}
const urlCount = slugs.length * locales.length;
const baselineUrlCount = baseline.length * locales.length;
if (urlCount < baselineUrlCount) {
  fail(`product URL count decreased: ${urlCount} < ${baselineUrlCount} (${baseline.length} slugs x ${locales.length} locales)`);
}

// 5. Route/sitemap protection: the sitemap files must still emit products from the same data source.
for (const rel of ["src/app/sitemap.ts", "src/app/[locale]/sitemap.ts"]) {
  const p = join(root, rel);
  if (!existsSync(p)) {
    fail(`sitemap route file missing: ${rel}`);
  }
  const src = readFileSync(p, "utf8");
  if (!src.includes("productsData.products") || !src.includes("/products/")) {
    fail(`${rel} no longer emits product URLs from productsData.products`);
  }
}

console.log(
  `[slug-gate] OK: ${slugs.length} product slug(s), ${urlCount} product URL(s) (${slugs.length} x ${locales.length} locales), ` +
    `${baseline.length} baseline slug(s) preserved, no duplicates, sitemap product emission intact.`
);
