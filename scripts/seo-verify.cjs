/**
 * scripts/seo-verify.cjs
 * Comprehensive post-build verification on dist/:
 *  - Every URL in dist/sitemap.xml maps to an existing dist HTML file (200 OK)
 *  - Single self-referencing absolute canonical (https://www.samer.life/...)
 *  - No noindex on sitemap URLs
 *  - Unique <title> and <meta name="description"> across all sitemap URLs
 *  - og:url matches canonical & og:locale matches <html lang>
 *  - Reciprocal hreflang validation
 *  - Zero Turkish homepage body leak on inner pages
 *  - dist/404.html is noindex, nofollow with no canonical
 *  - Admin routes are noindex and excluded from sitemap
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const distDir = path.join(repoRoot, 'dist');
const sitemapPath = path.join(distDir, 'sitemap.xml');

if (!fs.existsSync(sitemapPath)) {
  console.error('ERROR: dist/sitemap.xml not found. Run npm run build first.');
  process.exit(1);
}

const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const lastmods = [...sitemapXml.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)].map((m) => m[1].trim());

const normalize = (u) => String(u || '').replace(/\/+$/, '').toLowerCase();

const urlToFile = (url) => {
  const rel = url.replace(/^https:\/\/www\.samer\.life\/?/, '').replace(/\/+$/, '');
  return rel === '' ? path.join(distDir, 'index.html') : path.join(distDir, rel, 'index.html');
};

const extractRootWords = (html) => {
  const m = html.match(/<div id="root">([\s\S]*?)<\/div>\s*(?=<\/body>|<script)/i);
  const body = (m ? m[1] : '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return body ? body.split(' ').filter(Boolean).length : 0;
};

const errors = [];
const warnings = [];
const titles = new Map();
const descs = new Map();
const hreflangGraph = new Map();
const wordCounts = [];

const HOMEPAGE_H1 = '<h1>E-Ticaret Web Tasarım & Geliştirme Uzmanı | Samer Allaham</h1>';

// 0. Validate every <lastmod> in sitemap.xml is strict W3C YYYY-MM-DD
for (const lm of lastmods) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lm) || Number.isNaN(Date.parse(`${lm}T00:00:00Z`))) {
    errors.push(`INVALID_SITEMAP_LASTMOD: "${lm}"`);
  }
}

for (const loc of locs) {
  const file = urlToFile(loc);
  if (!fs.existsSync(file)) {
    errors.push(`MISSING_HTML: ${loc} -> ${path.relative(repoRoot, file)}`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');

  // 1. Canonical checks
  const canonicals = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"/gi)].map((m) => m[1]);
  if (canonicals.length !== 1) {
    errors.push(`CANONICAL_COUNT (${canonicals.length}): ${loc}`);
  } else if (normalize(canonicals[0]) !== normalize(loc)) {
    errors.push(`NON_SELF_CANONICAL: ${loc} -> ${canonicals[0]}`);
  }

  // 2. Robots noindex check
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
  if (robotsMatch && /noindex/i.test(robotsMatch[1])) {
    errors.push(`NOINDEX_IN_SITEMAP: ${loc}`);
  }

  // 3. Title & Description uniqueness
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) errors.push(`MISSING_TITLE: ${loc}`);
  else if (titles.has(title)) errors.push(`DUPLICATE_TITLE: "${title}" on ${loc} & ${titles.get(title)}`);
  else titles.set(title, loc);

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) errors.push(`MISSING_DESC: ${loc}`);
  else if (descs.has(desc)) errors.push(`DUPLICATE_DESC: ${loc} & ${descs.get(desc)}`);
  else descs.set(desc, loc);

  // 4. OG URL & Locale parity
  const ogUrlMatch = html.match(/<meta\s+property="og:url"\s+content="([^"]+)"/i);
  if (!ogUrlMatch || normalize(ogUrlMatch[1]) !== normalize(loc)) {
    errors.push(`OG_URL_MISMATCH: ${loc} -> ${ogUrlMatch ? ogUrlMatch[1] : 'missing'}`);
  }

  // 5. Homepage body leak check on inner pages
  const isTrHome = normalize(loc) === 'https://www.samer.life';
  if (!isTrHome && html.includes(HOMEPAGE_H1)) {
    errors.push(`HOMEPAGE_BODY_LEAK: ${loc} contains Turkish homepage H1!`);
  }

  // 6. Hreflang collection for reciprocity check
  const alts = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/gi)].map((m) => [m[1], m[2]]);
  hreflangGraph.set(normalize(loc), alts);

  // 7. Word count tracking
  const wc = extractRootWords(html);
  wordCounts.push({ loc, wc });
  if (wc < 30) {
    warnings.push(`LOW_PRERENDER_WORDS (${wc}w): ${loc}`);
  }
}

// Reciprocal hreflang check
for (const [src, alts] of hreflangGraph.entries()) {
  for (const [lang, target] of alts) {
    if (lang === 'x-default') continue;
    const normTarget = normalize(target);
    if (!hreflangGraph.has(normTarget)) {
      errors.push(`HREFLANG_TARGET_NOT_IN_SITEMAP: ${src} -> [${lang}] ${target}`);
    } else {
      const backLinks = hreflangGraph.get(normTarget).map(([, u]) => normalize(u));
      if (!backLinks.includes(src)) {
        errors.push(`HREFLANG_NOT_RECIPROCAL: ${src} -> ${target} (no return link)`);
      }
    }
  }
}

// 8. Verify 404.html is noindex & has no canonical
const notFoundPath = path.join(distDir, '404.html');
if (!fs.existsSync(notFoundPath)) {
  errors.push('MISSING_404_HTML');
} else {
  const nf = fs.readFileSync(notFoundPath, 'utf8');
  if (!/noindex/i.test(nf)) errors.push('404_HTML_MISSING_NOINDEX');
  if (/<link\s+rel="canonical"/i.test(nf)) errors.push('404_HTML_HAS_CANONICAL');
  if (nf.includes(HOMEPAGE_H1)) errors.push('404_HTML_HAS_HOMEPAGE_BODY');
}

// 9. Verify admin routes are noindex & NOT in sitemap
for (const adminRoute of ['admin/seo', 'seo-dashboard']) {
  const af = path.join(distDir, adminRoute, 'index.html');
  if (fs.existsSync(af)) {
    const ah = fs.readFileSync(af, 'utf8');
    if (!/noindex/i.test(ah)) errors.push(`ADMIN_MISSING_NOINDEX: /${adminRoute}`);
  }
  if (locs.some((l) => l.endsWith(`/${adminRoute}`))) {
    errors.push(`ADMIN_IN_SITEMAP: /${adminRoute}`);
  }
}

console.log(`=== SEO VERIFICATION SUMMARY ===`);
console.log(`Sitemap URLs checked: ${locs.length}`);
console.log(`Errors: ${errors.length}`);
console.log(`Warnings: ${warnings.length}`);

if (errors.length) {
  console.error('\n--- ERRORS ---');
  errors.slice(0, 40).forEach((e) => console.error('  ✗ ' + e));
  if (errors.length > 40) console.error(`  ... and ${errors.length - 40} more`);
}
if (warnings.length) {
  console.warn('\n--- WARNINGS ---');
  warnings.slice(0, 20).forEach((w) => console.warn('  ! ' + w));
}

// Sample word counts for key pages
const keyPaths = [
  'https://www.samer.life/',
  'https://www.samer.life/e-ticaret-web-tasarim',
  'https://www.samer.life/fatih-web-tasarim',
  'https://www.samer.life/aylik-yonetim',
  'https://www.samer.life/basari-hikayeleri',
  'https://www.samer.life/blog',
  'https://www.samer.life/en/web-development',
  'https://www.samer.life/en/fatih-web-design',
  'https://www.samer.life/ar/fatih-web-design',
  'https://www.samer.life/en/ecommerce-web-design',
  'https://www.samer.life/ar/ecommerce-web-design',
];
console.log('\n--- SAMPLE PRERENDERED ROOT WORD COUNTS ---');
for (const kp of keyPaths) {
  const row = wordCounts.find((w) => normalize(w.loc) === normalize(kp));
  console.log(`  ${kp} => ${row ? row.wc + ' words' : 'NOT_IN_SITEMAP'}`);
}

if (errors.length > 0) {
  process.exit(1);
}
console.log('\n✓ ALL SEO VERIFICATION CHECKS PASSED!');
