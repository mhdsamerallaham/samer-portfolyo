/**
 * Build-time SEO Metadata & Uniqueness Audit Script
 * Scans all prerendered HTML pages in dist/ and flags:
 *  - Missing or duplicate <title>
 *  - Missing or duplicate <meta name="description">
 *  - Missing <link rel="canonical">
 *  - H1 count !== 1
 *  - Unintended "mobile app development" / "mobil uygulama" leakage
 */
const fs = require('fs');
const path = require('path');

const DIST_DIR = path.resolve(__dirname, '../dist');
const SKIP_PREFIXES = ['admin/', 'seo-dashboard', 'design-preview', 'sss/'];

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, out);
    } else if (entry.name === 'index.html') {
      out.push(full);
    }
  }
  return out;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ not found. Run vite build + scripts/prerender.cjs first.');
  process.exit(1);
}

const files = walkHtml(DIST_DIR);
const titleMap = new Map();
const descMap = new Map();
const issues = [];

for (const file of files) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const route = rel === 'index.html' ? '/' : '/' + rel.replace(/\/index\.html$/, '');
  if (SKIP_PREFIXES.some((p) => route.replace(/^\//, '').startsWith(p))) continue;

  const html = fs.readFileSync(file, 'utf8');
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const h1Count = (html.match(/<h1(\s|>)/gi) || []).length;

  const title = titleMatch ? titleMatch[1].trim() : '';
  const desc = descMatch ? descMatch[1].trim() : '';
  const canon = canonMatch ? canonMatch[1].trim() : '';

  if (!title) issues.push({ route, type: 'MISSING_TITLE' });
  if (!desc) issues.push({ route, type: 'MISSING_DESC' });
  if (!canon) issues.push({ route, type: 'MISSING_CANONICAL' });
  if (h1Count !== 1) issues.push({ route, type: 'H1_COUNT', value: h1Count });
  if (/mobile app development|mobil uygulama/i.test(html)) {
    issues.push({ route, type: 'MOBILE_APP_LEAK' });
  }

  // Only check uniqueness among self-canonical pages
  const expectedOwn = route === '/' ? 'https://www.samer.life/' : `https://www.samer.life${route}`;
  const isSelfCanonical = canon.replace(/\/+$/, '') === expectedOwn.replace(/\/+$/, '');
  if (isSelfCanonical) {
    if (title) {
      if (!titleMap.has(title)) titleMap.set(title, []);
      titleMap.get(title).push(route);
    }
    if (desc) {
      if (!descMap.has(desc)) descMap.set(desc, []);
      descMap.get(desc).push(route);
    }
  }
}

const dupTitles = [...titleMap.entries()].filter(([, routes]) => routes.length > 1);
const dupDescs = [...descMap.entries()].filter(([, routes]) => routes.length > 1);

console.log(`Audited ${files.length} HTML files.`);
console.log(`Duplicate titles: ${dupTitles.length}`);
dupTitles.forEach(([t, r]) => console.log('  DUP_TITLE:', t, '->', r.join(', ')));
console.log(`Duplicate descriptions: ${dupDescs.length}`);
dupDescs.forEach(([d, r]) => console.log('  DUP_DESC:', d.slice(0, 70), '->', r.join(', ')));
console.log(`Other issues: ${issues.length}`);
issues.slice(0, 30).forEach((i) => console.log(' ', JSON.stringify(i)));

if (dupTitles.length > 0 || dupDescs.length > 0 || issues.some((i) => i.type === 'MISSING_TITLE' || i.type === 'MISSING_DESC' || i.type === 'MOBILE_APP_LEAK')) {
  process.exitCode = 1;
}
