const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey =
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Redirected / consolidated slugs — NEVER emit in sitemap.xml
const EXCLUDED_SLUGS = new Set([
  "shopify-vs-ikas-turkiye-2026",
  "eticaret-donusum-orani-cr-artirma-yollari",
  "eticaret-performansini-artiran-seo-iyilestirme-kilavuzu",
  "yapay-zeka-destekli-icerik-uretimi-urun-sayfasi-optimizasyonu",
  "otomatik-stok-ve-siparis-yonetim-sistemleri-nasil-calisir",
  "stok-entegrasyonu-ve-otomasyonla-eticaret-yonetimi-nasil-kurulur",
]);

const isNumericSuffixSlug = (slug) => /-\d{3,6}$/.test(String(slug || ""));
const wordCount = (html) =>
  String(html || "")
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
const hasRealTranslation = (title, content, trTitle) =>
  Boolean(title && content && String(title).trim() !== String(trTitle || "").trim() && wordCount(content) >= 250);

const STATIC_LASTMOD = "2026-12-13";
const toW3CDate = (v, fallback = STATIC_LASTMOD) => {
  if (!v) return fallback;
  const raw = String(v).trim();
  const isoMatch = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    const candidate = `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
    const d = new Date(`${candidate}T00:00:00Z`);
    if (!Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === candidate) {
      return candidate;
    }
  }
  const parsed = new Date(raw);
  if (!Number.isNaN(parsed.getTime()) && parsed.getUTCFullYear() >= 2020 && parsed.getUTCFullYear() <= 2035) {
    return parsed.toISOString().slice(0, 10);
  }
  return fallback;
};

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/xml; charset=utf-8");

  const domain = "https://www.samer.life";
  const today = STATIC_LASTMOD;

  const routeMap = {
    "": { tr: "", en: "en", ar: "ar" },
    "hizmetler": { tr: "hizmetler", en: "en/services", ar: "ar/services" },
    "web-tasarim": { tr: "web-tasarim", en: "en/web-design", ar: "ar/web-design" },
    "istanbul-web-tasarim": { tr: "istanbul-web-tasarim", en: "en/istanbul-web-design", ar: "ar/istanbul-web-design" },
    "fatih-web-tasarim": { tr: "fatih-web-tasarim", en: "en/fatih-web-design", ar: "ar/fatih-web-design" },
    "e-ticaret-web-tasarim": { tr: "e-ticaret-web-tasarim", en: "en/ecommerce-web-design", ar: "ar/ecommerce-web-design" },
    "eticaret-site-kurulumu": { tr: "eticaret-site-kurulumu", en: "en/ecommerce-setup", ar: "ar/shopify-setup-turkey" },
    "eticaret-optimizasyon": { tr: "eticaret-optimizasyon", en: "en/ecommerce-optimization", ar: "ar/ecommerce-optimization" },
    "urun-gorsel-ve-icerik": { tr: "urun-gorsel-ve-icerik", en: "en/product-visuals-content", ar: "ar/product-content-ai" },
    "stok-ve-depo-sistemi": { tr: "stok-ve-depo-sistemi", en: "en/inventory-stock-automation", ar: "ar/stock-inventory-system" },
    "aylik-yonetim": { tr: "aylik-yonetim", en: "en/monthly-management", ar: "ar/monthly-ecommerce-management" },
    "web-sitesi-gelistirme": { tr: "web-sitesi-gelistirme", en: "en/web-development", ar: "ar/web-development" },
    "ozel-yazilim-gelistirme": { tr: "ozel-yazilim-gelistirme", en: "en/custom-software", ar: "ar/custom-software" },
    "yapay-zeka-cozumleri": { tr: "yapay-zeka-cozumleri", en: "en/ai-solutions", ar: "ar/ai-solutions" },
    "hizmetler/geo-yapay-zeka-optimizasyonu": {
      tr: "hizmetler/geo-yapay-zeka-optimizasyonu",
      en: "en/services/generative-engine-optimization",
      ar: "ar/services/generative-engine-optimization",
    },
    "basari-hikayeleri": { tr: "basari-hikayeleri", en: "en/case-studies", ar: "ar/case-studies" },
    "blog": { tr: "blog", en: "en/blog", ar: "ar/blog" },
    "faq": { tr: "faq", en: "en/faq", ar: "ar/faq" },
    "hakkimda": { tr: "hakkimda", en: "en/about", ar: "ar/about" },
    "iletisim": { tr: "iletisim", en: "en/contact", ar: "ar/contact" },
  };

  // Only canonical, 200-OK, indexable routes (no /sss, no GEO aliases)
  const staticRoutes = [
    "", "hizmetler", "web-tasarim", "istanbul-web-tasarim", "fatih-web-tasarim",
    "e-ticaret-web-tasarim", "eticaret-site-kurulumu", "eticaret-optimizasyon",
    "urun-gorsel-ve-icerik", "stok-ve-depo-sistemi", "aylik-yonetim",
    "web-sitesi-gelistirme", "ozel-yazilim-gelistirme", "yapay-zeka-cozumleri",
    "hizmetler/geo-yapay-zeka-optimizasyonu", "basari-hikayeleri", "blog", "faq", "hakkimda", "iletisim",
    "en", "en/services", "en/web-design", "en/istanbul-web-design", "en/fatih-web-design",
    "en/ecommerce-web-design", "en/ecommerce-setup", "en/ecommerce-optimization",
    "en/product-visuals-content", "en/inventory-stock-automation", "en/monthly-management",
    "en/web-development", "en/custom-software", "en/ai-solutions",
    "en/services/generative-engine-optimization", "en/case-studies", "en/blog", "en/faq", "en/about", "en/contact",
    "ar", "ar/services", "ar/web-design", "ar/istanbul-web-design", "ar/fatih-web-design",
    "ar/ecommerce-web-design", "ar/shopify-setup-turkey", "ar/ecommerce-optimization",
    "ar/product-content-ai", "ar/stock-inventory-system", "ar/monthly-ecommerce-management",
    "ar/web-development", "ar/custom-software", "ar/ai-solutions",
    "ar/services/generative-engine-optimization", "ar/case-studies", "ar/blog", "ar/faq", "ar/about", "ar/contact",
  ];

  const defaultBlogItems = [
    "kurumsal-web-sitesi-gelistirme-react-ve-nextjs-avantajlari",
    "urun-icerik-otomasyonu-ile-seo-ve-donusumu-guclendirme",
    "shopify-mi-ikas-mi-turkiye-icin-en-dogru-secim",
    "eticaret-90-plus-core-web-vitals-hiz-performans-ipuclari",
    "pazaryeri-entegrasyonu-ile-stok-yonetimi-rehberi",
    "web-sitelerinde-yapay-zeka-entegrasyonu-avantajlari",
    "geo-nedir-yapay-zeka-arama-motorlarinda-nasil-one-cikilir",
    "eticaret-sitem-var-ama-satis-yok-sorun-nerede",
    "urunlerim-goruntuleniyor-ama-satilmiyor-ne-yapmaliyim",
    "eticarette-ilk-5-saniye-musteri-neden-terk-ediyor",
    "sepete-ekleniyor-ama-satilmiyor-sorunun-kaynagi-ne",
    "e-ticaret-web-tasarim-rehberi-2026",
    "profesyonel-web-tasarim-ve-websitesi-yaptirma-rehberi",
    "eticaret-seo-ve-yapay-zeka-ai-gorunurluk-rehberi",
    "ikastan-shopifya-gecis-rehberi",
    "e-ticaret-structured-data-schema-rehberi",
  ].map((slug) => ({ slug, enOk: true, arOk: true, lastmod: today }));

  const defaultFaqItems = [
    "shopify-donusum-orani-nasil-artirilir",
    "ikas-mi-shopify-mi-seo-icin-hangisi-daha-iyi",
    "urun-detay-sayfasi-ux-ve-otomasyon-rehberi",
    "eticarette-yapay-zeka-chatbot-entegrasyonu-nasil-yapilir",
  ].map((slug) => ({ slug, enOk: true, arOk: true, lastmod: today }));

  const blogMap = new Map(defaultBlogItems.map((b) => [b.slug, b]));
  const faqMap = new Map(defaultFaqItems.map((f) => [f.slug, f]));

  if (supabaseUrl && supabaseAnonKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseAnonKey);
      const { data: posts } = await supabase
        .from("blog_posts")
        .select("slug, title_tr, content_tr, title_en, content_en, title_ar, content_ar, updated_at, published_at");
      if (Array.isArray(posts)) {
        for (const p of posts) {
          if (!p.slug || isNumericSuffixSlug(p.slug) || EXCLUDED_SLUGS.has(p.slug)) continue;
          if (!blogMap.has(p.slug) && wordCount(p.content_tr) < 300) continue;
          blogMap.set(p.slug, {
            slug: p.slug,
            enOk: hasRealTranslation(p.title_en, p.content_en, p.title_tr),
            arOk: hasRealTranslation(p.title_ar, p.content_ar, p.title_tr),
            lastmod: toW3CDate(p.updated_at || p.published_at, STATIC_LASTMOD),
          });
        }
      }

      const { data: faqs } = await supabase
        .from("faq_posts")
        .select("slug, question_tr, content_tr, short_answer_tr, question_en, content_en, short_answer_en, question_ar, content_ar, short_answer_ar, updated_at, published_at");
      if (Array.isArray(faqs)) {
        for (const f of faqs) {
          if (!f.slug || isNumericSuffixSlug(f.slug) || EXCLUDED_SLUGS.has(f.slug)) continue;
          if (!faqMap.has(f.slug) && wordCount(`${f.short_answer_tr || ""} ${f.content_tr || ""}`) < 250) continue;
          faqMap.set(f.slug, {
            slug: f.slug,
            enOk: hasRealTranslation(f.question_en, f.content_en || f.short_answer_en, f.question_tr),
            arOk: hasRealTranslation(f.question_ar, f.content_ar || f.short_answer_ar, f.question_tr),
            lastmod: toW3CDate(f.updated_at || f.published_at, STATIC_LASTMOD),
          });
        }
      }
    } catch (e) {
      console.warn("Supabase fetch error for sitemap:", e.message);
    }
  }

  const sitemapUrls = [];

  const buildUrlXml = (loc, alternates, lastmod = today, priority = "0.7") => {
    const altXml =
      alternates.length > 1
        ? "\n" +
          alternates.map(([lang, url]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url}" />`).join("\n")
        : "";
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>${altXml}
  </url>`;
  };

  // Reverse lookup index so EN and AR slugs resolve to their full tr/en/ar routeMap group
  const reverseRouteMap = {};
  Object.values(routeMap).forEach((m) => {
    reverseRouteMap[m.tr] = m;
    reverseRouteMap[m.en] = m;
    reverseRouteMap[m.ar] = m;
  });

  // 1. Static canonical routes
  staticRoutes.forEach((route) => {
    const loc = route === "" ? `${domain}/` : `${domain}/${route}`;
    const priority = route === "" ? "1.0" : "0.85";
    const m = reverseRouteMap[route];
    const alternates = m
      ? [
          ["tr", m.tr === "" ? `${domain}/` : `${domain}/${m.tr}`],
          ["en", `${domain}/${m.en}`],
          ["ar", `${domain}/${m.ar}`],
          ["x-default", m.tr === "" ? `${domain}/` : `${domain}/${m.tr}`],
        ]
      : [];
    sitemapUrls.push(buildUrlXml(loc, alternates, STATIC_LASTMOD, priority));
  });

  // 2. Clean, indexable blog routes (only real translations get EN/AR entries & hreflang)
  for (const item of blogMap.values()) {
    const isGeo =
      item.slug === "geo-nedir-yapay-zeka-arama-motorlarinda-nasil-one-cikilir" ||
      item.slug === "what-is-geo-how-to-rank-in-ai-search-engines";
    const trUrl = `${domain}/blog/${isGeo ? "geo-nedir-yapay-zeka-arama-motorlarinda-nasil-one-cikilir" : item.slug}`;
    const enUrl = `${domain}/en/blog/${isGeo ? "what-is-geo-how-to-rank-in-ai-search-engines" : item.slug}`;
    const arUrl = `${domain}/ar/blog/${isGeo ? "what-is-geo-how-to-rank-in-ai-search-engines" : item.slug}`;

    const alts = [["tr", trUrl]];
    if (item.enOk) alts.push(["en", enUrl]);
    if (item.arOk) alts.push(["ar", arUrl]);
    if (alts.length > 1) alts.push(["x-default", trUrl]);

    sitemapUrls.push(buildUrlXml(trUrl, alts, item.lastmod, "0.7"));
    if (item.enOk) sitemapUrls.push(buildUrlXml(enUrl, alts, item.lastmod, "0.7"));
    if (item.arOk) sitemapUrls.push(buildUrlXml(arUrl, alts, item.lastmod, "0.7"));
  }

  // 3. Clean, indexable FAQ routes (no /sss/* duplicates)
  for (const item of faqMap.values()) {
    const trUrl = `${domain}/faq/${item.slug}`;
    const enUrl = `${domain}/en/faq/${item.slug}`;
    const arUrl = `${domain}/ar/faq/${item.slug}`;

    const alts = [["tr", trUrl]];
    if (item.enOk) alts.push(["en", enUrl]);
    if (item.arOk) alts.push(["ar", arUrl]);
    if (alts.length > 1) alts.push(["x-default", trUrl]);

    sitemapUrls.push(buildUrlXml(trUrl, alts, item.lastmod, "0.65"));
    if (item.enOk) sitemapUrls.push(buildUrlXml(enUrl, alts, item.lastmod, "0.65"));
    if (item.arOk) sitemapUrls.push(buildUrlXml(arUrl, alts, item.lastmod, "0.65"));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls.join("\n")}
</urlset>`;

  return res.status(200).send(xml);
};
