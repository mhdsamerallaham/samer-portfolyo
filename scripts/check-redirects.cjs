/**
 * scripts/check-redirects.cjs
 * Validates vercel.json redirects for:
 *  1. Zero redirect chains (no destination matches another redirect source)
 *  2. Zero redirect loops (source === destination)
 *  3. Zero numeric-suffix destinations (e.g. -1234)
 *  4. Same-language integrity (TR->TR, EN->EN, AR->AR)
 *  5. Destination exists in dist/ when dist/ is present
 */
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const vercelPath = path.join(repoRoot, 'vercel.json');
const distDir = path.join(repoRoot, 'dist');

const cfg = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
const redirects = Array.isArray(cfg.redirects) ? cfg.redirects : [];

function expandLang(rule) {
  if (rule.source.includes(':lang(en|ar)')) {
    return ['en', 'ar'].map((l) => ({
      source: rule.source.replace(':lang(en|ar)', l),
      destination: rule.destination.replace(':lang', l),
      raw: rule,
    }));
  }
  return [{ source: rule.source, destination: rule.destination, raw: rule }];
}

function getLang(p) {
  if (p.startsWith('/en/') || p === '/en') return 'en';
  if (p.startsWith('/ar/') || p === '/ar') return 'ar';
  return 'tr';
}

const expanded = [];
for (const r of redirects) {
  if (r.has) continue; // skip host canonical redirect (samer.life -> www.samer.life)
  expanded.push(...expandLang(r));
}

const sourceSet = new Set(expanded.map((e) => e.source));
const errors = [];
const warnings = [];

for (const r of expanded) {
  // 1. Loop check
  if (r.source === r.destination) {
    errors.push(`LOOP: ${r.source} -> ${r.destination}`);
  }
  // 2. Chain check (exact match)
  if (sourceSet.has(r.destination)) {
    errors.push(`CHAIN: ${r.source} -> ${r.destination} (destination is also a redirect source)`);
  }
  // 3. Numeric suffix destination check
  if (/-\d{3,6}$/.test(r.destination)) {
    errors.push(`NUMERIC_DEST: ${r.source} -> ${r.destination}`);
  }
  // 4. Language integrity check (skip double-prefix fixes like /ar/en/* -> /ar/*)
  const isDoublePrefixFix = r.source.startsWith('/ar/en/') || r.source.startsWith('/en/en/');
  if (!isDoublePrefixFix && !r.source.includes(':slug(')) {
    const srcLang = getLang(r.source);
    const dstLang = getLang(r.destination);
    if (srcLang !== dstLang) {
      errors.push(`CROSS_LANG: ${r.source} (${srcLang}) -> ${r.destination} (${dstLang})`);
    }
  }
  // 5. Destination existence in dist/ (for literal paths)
  if (fs.existsSync(distDir) && !r.destination.includes(':') && !r.destination.startsWith('http')) {
    const clean = r.destination.replace(/^\/+/, '');
    const targetFile = clean === ''
      ? path.join(distDir, 'index.html')
      : path.join(distDir, clean, 'index.html');
    if (!fs.existsSync(targetFile)) {
      warnings.push(`MISSING_DIST_TARGET: ${r.source} -> ${r.destination} (no ${path.relative(repoRoot, targetFile)})`);
    }
  }
}

console.log(`Checked ${redirects.length} redirect rules (${expanded.length} expanded paths).`);
console.log(`Errors: ${errors.length}, Warnings: ${warnings.length}`);

if (errors.length) {
  console.error('\n--- ERRORS ---');
  errors.forEach((e) => console.error('  ✗ ' + e));
}
if (warnings.length) {
  console.warn('\n--- WARNINGS ---');
  warnings.slice(0, 30).forEach((w) => console.warn('  ! ' + w));
  if (warnings.length > 30) console.warn(`  ... and ${warnings.length - 30} more`);
}

if (errors.length > 0) {
  process.exit(1);
}
console.log('✓ All redirect integrity checks passed!');
