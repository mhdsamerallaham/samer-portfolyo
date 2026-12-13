# GSC Sayfa Dizinleme Sınıflandırma Raporu (`samer.life`)

> **Rapor Tarihi:** 2026-12-13  
> **GSC Durumu (7.12.2026):** 410 dizinde · **374 dizinde değil** (152 Keşfedildi · 129 Tarandı · 82 Bulunamadı 404 · 6 Doğru standart alternatif · 4 Google farklı standart seçti · 1 Standart sayfa olmadan kopya)

---

## 0. Veri Kaynakları ve Şeffaflık Notu

- **`seo-audit/gsc-index/` klasörü:** Repoda **mevcut değil**. Bu nedenle analiz şu gerçek kaynaklara dayanır:
  1. Kullanıcının paylaştığı **82 / 82** 404 URL'sinin tamamı, **6 / 6** alternatif canonical URL'si, **4 / 4** Google'ın farklı standart seçtiği URL, ve **129** "Tarandı - dizine eklenmedi" listesindeki paylaşılan örnekler.
  2. `api/_lib/seo/gsc_cached_latest.json` (176 satırlık örneklem — **tam 3 aylık GSC Performance CSV değildir**; bu nedenle aşağıda `GSC Gösterim/Tık = 0 (kısmi önbellek tahmini)` olarak işaretlenen alanlar tam GSC export ile teyit edilmelidir).
  3. Mevcut build çıktısı `dist/sitemap.xml` (97 URL), `public/sitemap.xml` (31 URL), `api/sitemap.js`, `vercel.json` (195 301 kuralı), `scripts/prerender.cjs` ve `dist/**/index.html`.
- **Kritik Ön Soru Cevabı:**
  - **82 adet 404 URL'den kaç tanesi `gsc_cached_latest.json` içinde gösterim almış?** → **0** *(Not: elimizdeki JSON 176 satırlık kısmi önbellektir; tam 3 aylık GSC "Sayfalar" CSV'si verilirse kesin sayı çıkarılabilir).*
  - **82 adet 404 URL'den kaç tanesi şu anki `dist/sitemap.xml` (97 URL) veya `public/sitemap.xml` içinde?** → **0**. Ancak canlı `api/sitemap.js` içinde **8 adet prerender edilmemiş EN/AR ticari sayfa** (`en/fatih-web-design`, `ar/fatih-web-design`, `en/istanbul-web-design` dahil) yer almaktadır!

---

## 1. Özet Karar Tablosu (374 Dizine Eklenmemiş URL)

| GSC Sebebi | Toplam | DEĞERLİ (İyileştir & İndekslet) | BİRLEŞTİR (301 Pillar'a) | ZAYIF (Noindex / 410) | ESKİ/ÖLÜ (Temiz 404/410) | Kök Neden Özeti |
|---|---:|---:|---:|---:|---:|---|
| **Bulunamadı (404)** | **82** | **3** | **23** *(17 blog zaten 301 + 6 çift dil öneki)* | **26** *(rakamlı `/faq/*`)* | **30** *(eski `/sss/*` → şu an 301→404 zinciri!)* | Eksik prerender EN/AR ticari sayfalar (3), çift dil önekli linkler (6), eski `/sss/*` & rakamlı FAQ/blog slug'ları |
| **Tarandı - dizine eklenmedi** | **129** | **~14** *(çekirdek sayfalar + temiz TR blog)* | **~25** *(rakamlı blog/FAQ — çoğu zaten 301'li)* | **~90** *(çevrilmemiş/bozuk slug'lı Supabase EN/AR/TR yazıları)* | **0** | **1) Prerender HTML kopya hatası** (her iç sayfada Türkçe ana sayfa gövdesi basılıyor), **2) Düşük kaliteli/çevrilmemiş Supabase blog/FAQ** |
| **Keşfedildi - dizine eklenmedi** *(tahmin)* | **152** | **~15** *(tahmin)* | **~30** *(tahmin)* | **~95** *(tahmin)* | **~12** *(tahmin)* | `api/sitemap.js` tüm Supabase kayıtlarını kelime/kalite filtresi olmadan + hatalı `lastmod` (her gün `today`) ile sunuyor; tarama bütçesi şişiyor |
| **Doğru standart etiketli alternatif** | **6** | **0** *(3 query param normal)* | **2** *(1 rakamlı blog + 1 rakamlı FAQ)* | **1** *(çevrilmemiş `/en/blog/...`)* | **0** | `?service=` / `?post=` normal canonical davranışı (3); eski rakamlı/çevrilmemiş URL'ler (3) |
| **Kopya, Google farklı standart seçti** | **4** | **0** | **4** | **0** | **0** | Tamamı eski `/sss/*` ve `/faq/*` rakamlı performans duplikeleri (`-2164`, `-9616`, `-6282`, `-7373`) |
| **Standart sayfa olmadan kopya** *(tahmin)* | **1** | **0** | **1** *(tahmin: `www`/non-www veya `/sss`)* | **0** | **0** | CSV verilmediği için tahmin; Adım 4'te tüm canonical + trailing slash + www kuralları doğrulanacak |
| **TOPLAM** | **374** | **~32** | **~85** | **~212** | **~42** | *(+3 normal query-parametre URL'si aksiyon gerektirmez)* |

---

## 2. Tespit Edilen 4 Büyük Teknik Kök Neden (Kod Taramasından)

1. **Prerender Gövde & OG Kopya Hatası (KRİTİK — "Tarandı - dizine eklenmedi" ana sebebi):**
   - `dist/en/web-development/index.html` gibi tüm iç sayfalarda `<div id="root">` ve `<noscript>` içinde **ana sayfanın ~800 kelimelik Türkçe içeriği (`<h1>E-Ticaret Web Tasarım & Geliştirme Uzmanı | Samer Allaham</h1>`) aynen duruyor!**
   - `scripts/prerender.cjs` yalnızca 15 kelimelik ikinci bir `<noscript>` ekliyor; `og:url` (`https://www.samer.life/`), `og:title`, `og:locale` (`tr_TR`) ve `twitter:title` etiketlerini hiç güncellemiyor. Googlebot bu yüzden `/en/web-development`, `/aylik-yonetim`, `/basari-hikayeleri`, `/en/services`, `/ar/stock-inventory-system` sayfalarını **ana sayfanın kopyası** sanıp dizine eklemiyor.
2. **8 EN/AR Ticari Sayfa `scripts/prerender.cjs` İçinde Eksik (404 sebebi):**
   - `App.jsx` ve `api/sitemap.js` içinde tanımlı olan `en/fatih-web-design`, `ar/fatih-web-design`, `en/istanbul-web-design`, `ar/istanbul-web-design`, `en/web-design`, `ar/web-design`, `en/ecommerce-web-design`, `ar/ecommerce-web-design` rotaları `scripts/prerender.cjs`'de **yok**.
3. **`/sss/*` → `/faq/*` Redirect Zinciri (30 adet 404'ün sebebi):**
   - `vercel.json` içindeki `/sss/:slug*` → `/faq/:slug*` kuralı, silinmiş/rakamlı 30 eski `/sss/*` URL'sini var olmayan `/faq/*-1234` URL'sine yönlendirerek **301 → 404 zinciri** oluşturuyor.
4. **`api/sitemap.js` Hreflang & Kalite Filtresi Hatası ("Keşfedildi" ve "Tarandı" sebebi):**
   - `api/sitemap.js` satır 162–167'de `en/services` → `lookupKey = "services"` yapılıyor; ancak `routeMap` anahtarları Türkçe (`"hizmetler"`). Bu nedenle EN/AR statik sayfaların neredeyse tamamında sitemap içi `xhtml:link` hreflang çıkmıyor.
   - Ayrıca Supabase `blog_posts` / `faq_posts` tablosundaki bozuk/ince yazılar (ör. `stripe-tegrasyonu-ozel-software`, `push-notification-aktiflama-ucun-alacaklar`, `ulkusal-kargo-oto-kalkilama`) kelime sayısı kontrolü olmadan sitemap'e basılıyor ve tüm statik sayfalarda `lastmod` her istekte bugünün tarihi (`today`) olarak dönüyor.

---

## 3. Detaylı URL Sınıflandırması

### A) Bulunamadı (404) — 82 URL'nin Tamamı

#### A1. DEĞERLİ — Eksik Prerender EN/AR Ticari Sayfalar (3 URL → Prerender + Zengin İçerik + 200 OK)
| URL | Dil | Durum / Kelime | GSC (Önbellek) | Sitemap (`dist` / `api`) | İç Link | Önerilen Aksiyon |
|---|---|---|---|---|---|---|
| `/en/fatih-web-design` | EN | `MISSING_HTML` (0) | 0 *(tahmin)* | Hayır / **Evet** | `App.jsx` | **DEĞERLİ:** `scripts/prerender.cjs`'e tam EN içerikle ekle (200 OK, self-canonical, hreflang) |
| `/ar/fatih-web-design` | AR | `MISSING_HTML` (0) | 0 *(tahmin)* | Hayır / **Evet** | `App.jsx` | **DEĞERLİ:** `scripts/prerender.cjs`'e tam AR içerikle ekle (200 OK, self-canonical, hreflang) |
| `/en/istanbul-web-design` | EN | `MISSING_HTML` (0) | 0 *(tahmin)* | Hayır / **Evet** | `App.jsx` | **DEĞERLİ:** `scripts/prerender.cjs`'e tam EN içerikle ekle (200 OK, self-canonical, hreflang) |

*(Not: Aynı kök nedenden ötürü `ar/istanbul-web-design`, `en/web-design`, `ar/web-design`, `en/ecommerce-web-design`, `ar/ecommerce-web-design` da Adım 2'de prerender'a eklenecektir.)*

#### A2. BİRLEŞTİR — Çift Dil Önekli Hatalı URL'ler (6 URL → Tek Adım 301)
| Eski 404 URL | Dil | Hedef 301 URL (Tek Adım) | GSC (Önbellek) | Sitemap | İç Link (`src/`) | Aksiyon |
|---|---|---|---|---|---|---|
| `/ar/en/services/generative-engine-optimization` | AR | `/ar/services/generative-engine-optimization` | 0 *(tahmin)* | Hayır | Yok (eski bug) | **BİRLEŞTİR (301)** |
| `/en/en/inventory-stock-automation` | EN | `/en/inventory-stock-automation` | 0 *(tahmin)* | Hayır | Yok (eski bug) | **BİRLEŞTİR (301)** |
| `/ar/en/product-visuals-content` | AR | `/ar/product-content-ai` | 0 *(tahmin)* | Hayır | Yok (eski bug) | **BİRLEŞTİR (301)** |
| `/en/en/ecommerce-optimization` | EN | `/en/ecommerce-optimization` | 0 *(tahmin)* | Hayır | Yok (eski bug) | **BİRLEŞTİR (301)** |
| `/ar/en/case-studies` | AR | `/ar/case-studies` | 0 *(tahmin)* | Hayır | Yok (eski bug) | **BİRLEŞTİR (301)** |
| `/ar/en/ecommerce-optimization` | AR | `/ar/ecommerce-optimization` | 0 *(tahmin)* | Hayır | Yok (eski bug) | **BİRLEŞTİR (301)** |

#### A3. BİRLEŞTİR — Eski Rakamlı Blog URL'leri (17 URL → `vercel.json`'da ZATEN 301'li!)
Son tarama tarihleri Ağustos–Eylül 2026 (önceki `f8adcd4` deploy'undan önce). Şu an tamamı tek adımda kendi dilindeki pillar yazıya 301 yönleniyor (sitemap'te yok, iç link yok):
- **TR (7):** `/blog/e-ticaret-pdp-ux-tasarimi-ve-otomasyonu-9500`, `/blog/shopify-one-page-checkout-kurulum-rehberi-donusum-etkisi-4689`, `/blog/core-web-vitals-lcp-cls-optimizasyonu-rehberi-9970`, `/blog/e-ticarette-yapay-zeka-chatbot-entegrasyonu-satis-artisi-8028`, `/blog/e-ticaret-pdp-ux-tasarimi-otomasyonu-5261`, `/blog/core-web-vitals-lcp-cls-optimizasyonu-rehberi-5102`, `/blog/ikas-mi-shopify-mi-e-ticaret-karsilastirmasi-4914`, `/blog/core-web-vitals-lcp-cls-optimizasyonu-rehberi-8461`, `/blog/e-ticaret-urun-detay-sayfasi-pdp-ux-tasarimi-otomasyonu-7934` *(9 TR)*
- **EN (4):** `/en/blog/shopify-sepeti-terk-etme-orani-nasil-dusurulur-5074`, `/en/blog/shopify-one-page-checkout-kurulum-rehberi-donusum-etkisi-5413`, `/en/blog/core-web-vitals-lcp-cls-optimizasyonu-rehberi-9259`, `/en/blog/e-ticaret-pdp-ux-tasarimi-otomasyonu-5261`
- **AR (4):** `/ar/blog/core-web-vitals-lcp-cls-optimizasyonu-rehberi-9970`, `/ar/blog/shopify-one-page-checkout-kurulum-rehberi-donusum-etkisi-5413`, `/ar/blog/e-ticaret-pdp-ux-tasarimi-otomasyonu-5261`, `/ar/blog/core-web-vitals-lcp-cls-optimizasyonu-rehberi-4976`
- **Aksiyon:** Mevcut 301'leri koru ve `scripts/check-redirects.cjs` ile 200 OK hedef doğrulaması yap.

#### A4. ESKİ/ÖLÜ (veya 1-Adım 301) — Eski `/sss/*` Rakamlı FAQ URL'leri (30 URL)
Tamamı otomatik üretilmiş `-1234` uzantılı eski TR `/sss/` URL'leri. Şu an `vercel.json` bunları `/faq/:slug*` yoluna yönlendirip **301 → 404 zinciri** oluşturuyor:
- Performans / JS / Kod Temizliği / Veritabanı / CDN (22 URL): `-4966`, `-8253`, `-7926-1365`, `-6211`, `-6000`, `-3460`, `-7243`, `-3999`, `-4174`, `-1696`, `-5078`, `-3619`, `-6042`, `-1047`, `-2488`, `-3857`, `-7528`, `-7903`, `-5607`, `-9222`, `-2684`, `-3087`, `-9287`, `-4707` *(24 URL)*
- UX / Ödeme / Pazarlama / Agile (6 URL): `-3582`, `-9293`, `-8583`, `-7481`, `-9826`, `-7886`
- **GSC / Sitemap / İç Link:** GSC önbellekte 0, sitemap'te 0, iç link yok (yalnızca `App.jsx`'te eski route alias var).
- **Önerilen Aksiyon (Onay Gerekli):** `/sss/:slug*` wildcard kuralının önüne bu silinmiş rakamlı slug'lar için **tek adımda `/faq` ana sayfasına (veya performans kümesi için `/blog/eticaret-90-plus-core-web-vitals-hiz-performans-ipuclari`'na) 301** koymak YA DA bunları zincirsiz **temiz 410/404** bırakmak. *(Önerimiz: 0 değerli otomatik rakamlı `/sss/*` URL'lerinde zinciri kesip doğrudan `/faq`'a tek adım 301 veya temiz 404.)*

#### A5. ZAYIF / ESKİ-ÖLÜ — Rakamlı `/faq/*` (TR/EN/AR) URL'leri (26 URL)
Tamamı otomatik üretilmiş performans/UX/ödeme rakamlı FAQ duplikeleri (sitemap'te 0, GSC önbellekte 0):
- **TR (12):** `/faq/...-3493`, `-4909`, `-2922`, `-4990`, `-9222`, `-5607`, `-9287`, `-2684`, `-9288`, `-3087`, `-7351`, `-9512`, `-4707`, `-3387` *(14 TR)*
- **EN (7):** `/en/faq/...-2741`, `-5607`, `-4909`, `-2684`, `-4990`, `-3087`, `-2910`
- **AR (5):** `/ar/faq/...-3493`, `-4990`, `-9287`, `-2684`, `-5607`
- **Önerilen Aksiyon (Onay Gerekli):** Hiçbir dış link/gösterim yoksa **temiz 404/410** olarak bırakmak (ve SPA'nın bunlara 200 soft-404 dönmemesini sağlamak) YA DA kendi dilinin `/faq` (`/en/faq`, `/ar/faq`) ana sayfasına tek adımda 301 yönlendirmek.

---

### B) Doğru Standart Etikete Sahip Alternatif Sayfa — 6 URL'nin Tamamı

| URL | Dil | Durum | Önerilen Aksiyon |
|---|---|---|---|
| `/iletisim?service=site-kurulumu` | TR | Query param → `/iletisim` canonical | **NORMAL (Dokunma):** Google bunu doğru şekilde alternatif olarak tanımış. |
| `/iletisim?service=aylik-yonetim` | TR | Query param → `/iletisim` canonical | **NORMAL (Dokunma):** Doğru canonical davranışı. |
| `/blog?post=ai-tabanli-tavsiye-sistemi-nodejs-mikroservisler` | TR | Eski query param → `/blog` canonical | **NORMAL (Dokunma):** Eski `?post=` linki; temiz canonical çalışıyor. |
| `/en/blog/shopify-one-page-checkout-kurulum-rehberi-donusum-etkisi-9320` | EN | `vercel.json`'da zaten 301'li | **BİRLEŞTİR (Tamamlandı):** 301 doğrulaması yapılacak. |
| `/en/faq/headless-commerce-web-tasarimi-kullanici-deneyimi-ve-performans-etkisi-7243` | EN | Rakamlı eski FAQ, çevirisiz | **ZAYIF:** Sitemap/hreflang'dan tamamen çıkar; temiz 404 veya `/en/faq`'a 301. |
| `/en/blog/e-ticarette-email-marketing-otomasyonu` | EN | Türkçe slug, çevirisiz Supabase yazısı | **ZAYIF:** EN karşılığı olmadığı için EN sitemap/hreflang'dan çıkar; `noindex` veya kaldır. |

---

### C) Kopya, Google Kullanıcıdan Farklı Bir Standart Sayfa Seçti — 4 URL'nin Tamamı

| URL | Dil | Sebep | Önerilen Aksiyon |
|---|---|---|---|
| `/sss/e-ticaret-sitesinde-yuk-dengeleme-ve-teknik-performans-2164` | TR | Eski `/sss/` + rakamlı performans duplikesi | **BİRLEŞTİR:** Tek adım 301 → `/faq` (veya performans pillar'ı) |
| `/faq/e-ticaret-sitesinde-modern-performans-optimizasyonu-adimlari-9616` | TR | Rakamlı performans duplikesi | **BİRLEŞTİR:** Tek adım 301 → `/faq` |
| `/faq/responsive-web-tasarimi-nedir-neden-onemlidir-6282` | TR | Rakamlı duplike (ayrıca `/sss/` kopyası var) | **BİRLEŞTİR:** Tek adım 301 → `/faq` |
| `/sss/eticaret-sitesini-hizlandirma-7373` | TR | Eski `/sss/` + rakamlı duplike (`/faq/...-7373` ile çakışıyor) | **BİRLEŞTİR:** Tek adım 301 → `/faq` |

---

### D) Tarandı - Şu Anda Dizine Eklenmiş Değil — 129 URL (Paylaşılan Örneklerin Sınıflandırması)

#### D1. DEĞERLİ — Prerender Kopya Gövde Hatası Yüzünden Dizine Girmeyen Çekirdek Sayfalar (11+ URL)
Bu sayfaların tamamı ticari/çekirdek sayfalardır; ancak `dist/*/index.html` dosyalarında Türkçe ana sayfa gövdesi + yanlış `og:url` basıldığı için Googlebot bunları dizine eklememiştir:
- `/en/web-development`, `/en/services`, `/en/case-studies`, `/en/inventory-stock-automation`, `/en/monthly-management`
- `/ar/stock-inventory-system`, `/ar/monthly-ecommerce-management`
- `/aylik-yonetim`, `/blog`, `/basari-hikayeleri`
- **Temiz TR Pillar Bloglar:** `/blog/eticaret-sitem-var-ama-satis-yok-sorun-nerede`, `/blog/sepete-ekleniyor-ama-satilmiyor-sorunun-kaynagi-ne`, `/blog/eticaret-structured-data-schemaorg` *(Adım 3'te `/blog/e-ticaret-structured-data-schema-rehberi` ile kanibalizasyon kontrolü yapılacak)*
- **Aksiyon:** `scripts/prerender.cjs` içinde her sayfanın kendi dilinde özgün H1, H2, gövde metni, SSS, iç linkler ve doğru `og:url`/`og:title`/`og:locale` üretmesini sağla.

#### D2. ZAYIF — Düşük Kaliteli / Bozuk Slug'lı / Çevrilmemiş Supabase Blog & FAQ Yazıları (~90 URL)
Paylaşılan listede öne çıkan tipik otomatik/ince veya bozuk Türkçe slug'lı EN/AR kayıtları:
- Bozuk slug örnekleri: `stripe-tegrasyonu-ozel-software`, `push-notification-aktiflama-ucun-alacaklar`, `ulkusal-kargo-oto-kalkilama`, `shopify-gdpr-uyumsuzluk-maniketi`, `yapay-zeka-dinamik-otgun-veli`, `api-rate-limiting-evrak-mucelleri`, `videodal-urun-incelemeleri-ve-donusum`, `yerel-seo-strategileri-urun-ticaret`, `eticaret-sitesi-turkiye-kurulumu-ozel-ilkerler`, `stok-tahmin-makine-ozelligi`
- Türkçe slug ile `/en/blog/*` ve `/ar/blog/*` altında taranmış çevrilmemiş/şablon yazılar (`hybrid-cloud-eticaret-altyapisi`, `eticaret-dinamik-fiyatlandirma`, `multichannel-stok-yonetimi`, `abonelik-bazli-eticaret`, `google-merchant-center-urun-beslemesi`, `eticaret-iade-yonetimi`, `headless-eticaret-nextjs`, `eticaret-kargo-optimizasyon`, `eticaret-web-aksesibilite`, `eticaret-kpi-izleme-sistemi`, `b2b-eticaret-stratejisi`, `serverless-eticaret-api`, `kubernetes-headless-eticaret-uygulamasi`, `ab-testing-eticaret`, vb.).
- **Aksiyon (Önce Supabase yedeği + onay!):**
  1. `seo-audit/backup/` altına `blog_posts` ve `faq_posts` tablolarını tam JSON olarak yedekle.
  2. `<300` kelimelik, çevirisiz veya bozuk slug'lı yazıları sitemap'ten çıkar (`noindex` veya ilgili pillar'a 301).
  3. Gerçekten değerli olan konuları (ör. `eticaret-structured-data-schemaorg`, `abandoned-cart-email-automation`, `checkout-funnel-optimizing-cart-abandonment`) tek bir güçlü pillar altında birleştir.

#### D3. BİRLEŞTİR — Önceki Deploy'da 301 Eklenen Rakamlı URL'ler (~25 URL)
Listede görünen `-7640`, `-3472`, `-8583`, `-7926-1365`, `-1877`, `-5619`, `-4405`, `-6976`, `-7528`, `-3278`, `-7373`, `-9064`, `-3582`, `-6282`, `-9381-6720`, `-7481`, `-5709`, `-9826`, `-9293` uzantılı URL'ler. Blog olanlar `vercel.json`'da zaten 301'li; FAQ olanlar Adım 2 kararıyla netleştirilecek.

---

### E) Keşfedildi - Şu Anda Dizine Eklenmiş Değil — 152 URL *(Tahmin)*
CSV export olmadığı için kesin liste tahminidir; ancak `api/sitemap.js` incelemesi kesin kök nedeni göstermektedir:
1. `api/sitemap.js` Supabase'den gelen tüm non-numeric yazıları 3 dilde (`TR/EN/AR`) kelime/kalite eşiği olmadan sitemap'e ekliyor.
2. Tüm statik sayfalar için `lastmod` dinamik olarak bugünün tarihi (`today`) basılıyor.
3. EN/AR statik rotalarda `routeMap` anahtar uyumsuzluğu yüzünden `hreflang` alternates boş kalıyor.
- **Aksiyon (Adım 3):** `api/sitemap.js` ve `scripts/prerender.cjs` sitemap üretimini **yalnızca 200 OK, self-canonical, indexlenebilir, gerçek çevirili ve eşik üstü kelimeye sahip URL'lerle** sınırla; gerçek `lastmod` kullan; `routeMap` hreflang hatasını düzelt.

---

## 4. Adım 2'ye Geçmeden Önce Onay Gerektiren Kararlar

1. **56 adet eski rakamlı `/sss/*` (30) ve `/faq/*` (26) 404 URL'si için tercih:**
   - **Seçenek A (Önerilen):** `/sss/*` → `/faq/*` → 404 zincirini kesip, bu 56 rakamlı FAQ URL'sinin hiçbir dış/GSC değeri olmadığı için **temiz 404/410** dönmesini sağlamak (SPA soft-404'ü kapatarak), sitemap/iç linklerden tamamen arındırmak.
   - **Seçenek B:** Her birini tek adımda kendi dilinin `/faq` (`/faq`, `/en/faq`, `/ar/faq`) sayfasına 301 yönlendirmek.
2. **Supabase `blog_posts` / `faq_posts` temizliği (Adım 3):**
   - Önce `seo-audit/backup/` altına tam export alınacak; ardından `<300` kelime veya bozuk slug'lı otomatik yazılar için **sitemap'ten çıkarma + `noindex`** (kayıt silmeden, geri alınabilir) uygulanacak.
3. **Eğer elinizde varsa:** GSC'den "Keşfedildi (152)" ve "Tarandı (129)" CSV'lerini `seo-audit/gsc-index/` altına bırakırsanız tahmini kısımları %100 kesinleştiririm; yoksa mevcut bulgularla doğrudan **Adım 2**'ye geçebiliriz.
