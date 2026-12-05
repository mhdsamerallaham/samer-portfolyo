# DESIGN.md (v1) — `samer.life` UI Redesign

> **Durum:** Onaylı **v1** (sohbette paylaşılan 6 Pinterest görseline göre güncellendi; `/design-refs/` klasörü henüz boş olduğu için analiz doğrudan bu 6 görsele dayanır).
> **Branch:** `redesign/ui-v2` | **Önizleme Rotaları:** `/design-preview-c`, `/en/design-preview-c`, `/ar/design-preview-c` (`noindex, nofollow`)

---

## 1. Marka Kimliği & Sanat Yönetimi: "Damascus Brass & Bosphorus Obsidian"

### Kimlik Özeti
Samer Allaham (marka: **Softinity**) — Şam'dan İstanbul'a uzanan, perakende yönetiminden full-stack e-ticaret mühendisliğine geçmiş; Türkçe, Arapça ve İngilizce çalışan, titiz, sıcak ama ciddi, sonuç odaklı bir builder.

### Görsel Dil Felsefesi
* **Mimari Zanaat & Mühendislik:** Şam'ın geometrik oran ve sıcak metal/taş zanaatı ile İstanbul'un modern ticaret ve mühendislik keskinliğini tek bir çağdaş koyu tema sisteminde buluşturur.
* **Klişe Yasağı:** Oryantalist süsleme, kaligrafik desen taklidi, mor-mavi AI gradyanı, cam kart (glassmorphism) yığını ve rastgele yüzen 3D blob'lar **kesinlikle yasaktır**.
* **İncelikli Kültürel Gönderme:**
  * `1px` mimari ızgara çizgileri (`hairline grid`) ve köşelerde 45° mikro-pah / hizalama işaretleri (`architectural crosshairs`).
  * Sıcak bazalt/obsidiyen yüzey üzerinde `%3.5` opaklıkta ince taş/film greni.
  * Tekil imza vurgu rengi: **İşlenmiş Bakır / Şam Kehribarı (`#D4843E`)** — hem zanaat sıcaklığını hem Haliç/Boğaz gün batımını çağrıştıran, sektördeki teal/mor kalabalığından anında ayrışan vurgu.

---

## 2. Renk Sistemi (`--v2-*` CSS Değişkenleri & WCAG AA Kontrast)

Mevcut canlı sayfalardaki Tailwind v4 / v1 değişkenleriyle çakışmayı önlemek için tüm yeni tasarım sistemi tokenları `--v2-*` ad alanında tanımlanır. Tüm metin/arka plan çiftleri minimum **WCAG AA (≥ 4.5:1 normal, ≥ 3:1 büyük metin)** kontrastını sağlar.

```css
.v2-root {
  /* === ANA KOYU TEMA (Varsayılan) === */
  --v2-bg-obsidian: #0B0C0E;          /* Ana zemin — sıcak bazalt siyahı */
  --v2-bg-surface: #121417;           /* Kart ve panel yüzeyi */
  --v2-bg-elevated: #191C21;          /* Hover / modal / aktif yüzey */
  --v2-bg-subtle: #1F2329;            /* Rozet, input dolgu */

  /* Tipografi */
  --v2-ink-primary: #F4F0E8;          /* Sıcak alabaster beyazı (17.2:1 on obsidian) */
  --v2-ink-secondary: #A6A095;        /* Sıcak taş grisi (7.4:1 on obsidian) */
  --v2-ink-muted: #78736A;            /* Meta / etiketler (4.6:1 on surface) */

  /* Tekil İmza Vurgu Rengi: Burnished Copper */
  --v2-accent: #D4843E;               /* 7.1:1 on #0B0C0E | #0B0C0E metin ile 7.1:1 */
  --v2-accent-hover: #E59852;         /* Hover parlama (8.7:1 AAA) */
  --v2-accent-muted: rgba(212, 132, 62, 0.14);
  --v2-accent-border: rgba(212, 132, 62, 0.36);

  /* Mimari Çizgiler */
  --v2-border: rgba(244, 240, 232, 0.08);
  --v2-border-strong: rgba(244, 240, 232, 0.18);

  /* Semantik Durumlar */
  --v2-live: #34D399;                 /* "Projelere Açık" canlı nokta */
  --v2-error: #F87171;

  /* Proje Sahnesi Dinamik Ortam Rengi (varsayılan: imza bakır) */
  --v2-project-ambient: #D4843E;
}

/* Opsiyonel Açık Tema (Traverten / Kireçtaşı) */
.v2-root[data-theme="light"] {
  --v2-bg-obsidian: #F6F3ED;
  --v2-bg-surface: #FFFFFF;
  --v2-bg-elevated: #EFEAE0;
  --v2-ink-primary: #111214;
  --v2-ink-secondary: #524F49;
  --v2-ink-muted: #767168;
  --v2-accent: #B46522;               /* 4.8:1 on #F6F3ED */
  --v2-accent-hover: #965118;
  --v2-border: rgba(17, 18, 20, 0.09);
  --v2-border-strong: rgba(17, 18, 20, 0.18);
}
```

### Proje Bazlı Ortam Renkleri (Bölüm 10.3)
3D Projeler sahnesinde aktif proje değiştikçe yalnızca arka plan atmosfer halesi (`radial-gradient` `%18–24` opaklık) ve aktif kartın `1px` kenar ışığı aşağıdaki marka rengine yumuşakça (`600ms --v2-ease-out-expo`) geçer. Gövde metni her zaman `--v2-ink-primary` (`#F4F0E8`) ve koyu zemin üzerinde kalarak WCAG AA kontrastını korur.

| Proje | `brandBase` (Zemin) | `brandPrimary` (Vurgu / Ortam Halesi) | Durum |
|---|---|---|---|
| TAAM Club | `#002664` | `#3B74D4` *(lacivert vurgusu)* | Doğrulandı |
| AIO Coffee | `#1A080E` *(tema `#4A1525`)* | `#A63A5B` | Doğrulandı |
| AIO Toptan | `#240911` *(tema `#5E142B`)* | `#BA3C62` | Doğrulandı |
| Nourla Boutique Hotel | `#2B2D22` | `#6F7255` *(zeytin yeşili)* | Doğrulandı |
| Softinity | `#0A0E1A` *(doğrulandı)* | `#1E3A5F` *(Önerilen, doğrulanmadı)* | Tema `#0A0E1A` doğrulandı |
| Minel Aşk | `#B3B3B2` | `#8C252C` *(koyu bordo `#481013`)* | Çıkarıldı (ekran görüntüsü) |
| Shesea | `#131110` | `#8F7660` *(sıcak taş `#725E4D`)* | Çıkarıldı (ekran görüntüsü) |
| Güzide Mertcan | `#F6F2EF` | `#7C2942` *(bordo buton `#2C1C20`)* | Çıkarıldı (ekran görüntüsü) |

---

## 3. Tipografi & Boşluk Sistemi (Kesin 3 Aile Disiplini)

### Font Ailesi (Self-Hosted WOFF2 Subset, `font-display: swap`)
1. **Display (TR / EN):** **`Bricolage Grotesque`** (`600, 700, 800` — `--v2-font-display`) — güçlü mimari karakter, `latin` + `latin-ext` (tam Türkçe `ğ ş ı İ Ğ Ş ç ö ü`) subset.
2. **Gövde (TR / EN):** **`Plus Jakarta Sans`** (`400, 500, 600, 700` — `--v2-font-body`) — `latin` + `latin-ext` subset, `font-variant-numeric: tabular-nums`.
3. **Arapça (AR / RTL):** **`IBM Plex Sans Arabic`** (`400, 500, 600, 700` — `--v2-font-ar`) — `arabic` subset; `[dir="rtl"]` altında `letter-spacing: 0` zorunludur.

* **Kaldırılanlar:** `Instrument Serif` ve `JetBrains Mono` tamamen çıkarıldı.
* **Koordinat, Saat & İndeks Stili:** Footer'daki İstanbul koordinatları/canlı saat (`41.0186° N, 28.9404° E`) ve sahne/proje indeksleri (`01 / 08`) için ayrı font dosyası yüklenmez; `font-variant-numeric: tabular-nums` + `--v2-font-sys-mono` (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`) sistem yığını kullanılır.

### Akışkan Tipografi Ölçeği (`clamp`)
| Token | Değer | Line-Height | Tracking (LTR) | Kullanım |
|---|---|---|---|---|
| `--v2-text-hero` | `clamp(2.5rem, 5.6vw, 5.25rem)` | `1.03` | `-0.03em` | Ana sayfa H1 kinetik başlık |
| `--v2-text-h1` | `clamp(2.125rem, 4.2vw, 3.75rem)` | `1.08` | `-0.03em` | İç sayfa H1 |
| `--v2-text-h2` | `clamp(1.625rem, 3vw, 2.75rem)` | `1.12` | `-0.025em` | Bölüm başlıkları |
| `--v2-text-h3` | `clamp(1.25rem, 1.7vw, 1.5625rem)` | `1.25` | `-0.015em` | Kart / proje başlıkları |
| `--v2-text-body-lg` | `clamp(1.0625rem, 1.15vw, 1.25rem)` | `1.6` | `-0.005em` | Giriş paragrafları |
| `--v2-text-body` | `1rem` (`16px`) | `1.65` | `0` | Gövde metni (max `62ch`) |
| `--v2-text-label` | `0.75rem` (`12px`) | `1.2` | `0.12em` (AR: `0`) | Etiketler, indeksler |

### 8px Tabanlı Boşluk Ölçeği
`--v2-space-1: 4px`, `--v2-space-2: 8px`, `--v2-space-3: 16px`, `--v2-space-4: 24px`, `--v2-space-5: 32px`, `--v2-space-6: 48px`, `--v2-space-8: 64px`, `--v2-space-10: 96px`, `--v2-space-12: 128px`, `--v2-space-16: 160px`.
* **Container:** `max-width: 1320px`, yan boşluk `clamp(20px, 4vw, 56px)`.

---

## 4. Hareket Tasarımı & WebGL Kapısı (`src/design/motion.js`)

Tüm animasyon sabitleri ve donanım/ağ kontrolleri tek dosyada (`src/design/motion.js`) tutulur:
* **Süreler:** `instant: 120ms`, `micro: 180ms`, `ui: 280ms`, `reveal: 560ms`, `scene: 900ms`.
* **Eğriler:** `--v2-ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`, `--v2-ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1)`, `--v2-ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`.
* **Akıllı WebGL Kapısı (`evaluateWebGLCapability`):** `prefersReducedMotion`, `isWebGLAvailable`, `navigator.connection.saveData`, `effectiveType` (`2g/3g`), `deviceMemory < 4` ve `hardwareConcurrency <= 2` sinyallerine bakar. Düşük sınıfta `vendor-three` hiç indirilmez; statik poster + hafif CSS 3D tilt çalışır. Yeterli cihazlarda 3D canvas LCP sonrasında (`requestIdleCallback`) mount edilir.
* **RTL Aynalama:** `dir="rtl"` altında yatay girişler, yön okları, proje galerisi akışı ve 3D kamera ötelemeleri `-1` ile aynalanır.

---

## 5. Buton, İkon, Kart & Etkileşim Dili (6 Pinterest Referansından Türetilen v1)

| Referans | Gözlemlenen İlke | `samer.life` v1 Uygulaması |
|---|---|---|
| **Ref 1** (`PORTFOLIO` solid + outline split) | Dev display tipografinin portre arkasında dolu, portre önünde `1px` kontur (`-webkit-text-stroke`) olarak katmanlanması | Hero sahnesinde dev dekoratif arka plan metni (`SAMER` / `SOFTINITY`, **`aria-hidden="true"`**) portre arkasında dolu, portre önünden geçen katmanda `1px` kontur olarak derinlik yaratır. Gerçek semantik `<h1>` ve tüm metinler ayrı DOM katmanında kalır. |
| **Ref 2 & Ref 3** (`DANIEL LEE` / `ATELIER` dikey split-veil) | Rastgele cam kartlar yerine tekil tam boy dikey optik bölünme: portrenin yarısı keskin, diğer yarısı mat perde altında hairline metrik satırları ve alt indeks çizgisi | Metrikler & Hakkımda sahnesinde tekil mimari split-veil düzeni: sol keskin portre, sağda hairline ayırıcılı `tabular-nums` metrik satırları (`50+`, `%98`, `4.9/5.0`, `5+ Yıl`). |
| **Ref 4** (`Hello — Acree Design`) | Mat koyu zemin üzerinde chiaroscuro portre, köşe meta etiketleri ve alt ortada ince dikey kaydırma çizgisi | Samer'in gerçek ters ışıklı siyah boğazlı kazak estetiğiyle birebir örtüşür; alt ortada ince dikey bakır scroll göstergesi. |
| **Ref 5** (Koyu yüzen pill dock + akan kontur çizgisi) | Koyu pill bar üzerinde aktif sekmeyi kesintisiz saran eğrisel vurgu konturu + altında tekil parlak nokta | **4b-1 Projeler Sahnesi kategori seçicisi** (Restoran & Kahve · Konaklama · Moda · Kişisel Marka) bu bakır konturlu (`#D4843E`) koyu pill dock diliyle kurulur. |
| **Ref 6** (Dokunsal soft-recessed kontroller + sıcak turuncu/bakır vurgu) | Fiziksel donanım hissi veren ince üst ışık kenarı + gömülü gölge derinliği, aktif durumlarda tekil sıcak vurgu | Koyu temaya uyarlanmış **Dark Tactile Hardware Craft**: butonlar, `TR · EN · AR` dil seçici, filtre pill'leri ve form input'larında `1px` üst speküler kenar (`rgba(244,240,232,0.08)`) + koyu derinlik gölgesi. |

### Bileşen Kuralları
* **Primary Signature CTA (Tactile Copper Fill):** `--v2-accent` (`#D4843E`) zemin, `--v2-bg-obsidian` (`#0B0C0E`) metin, `inset 0 1px 0 rgba(255,255,255,0.28)` üst donanım kenarı; hover'da sıvı bakır dolgu + max `6px` manyetik çekim; press'te `scale(0.97)` (`120ms`); focus'ta `2px solid var(--v2-accent-hover)` (`outline-offset: 3px`).
* **Secondary Tactile Button:** Mat `--v2-bg-surface`, `1px solid var(--v2-border-strong)`, ince üst speküler ışık + alt derinlik gölgesi; hover'da `--v2-accent-border`.
* **Contour Pill Dock:** Koyu `--v2-bg-surface` pill gövde, aktif öğe üzerinde kesintisiz `--v2-accent` SVG kontur kemeri ve `4px` bakır nokta.
* **Card Primitive:** Mat `--v2-bg-surface`, `1px solid var(--v2-border)` + `inset 0 1px 0 rgba(244,240,232,0.05)`; proje kartlarında aktif projeye göre yumuşakça geçiş yapan `--v2-project-ambient` kenar ışığı.
* **İkon Dili:** `lucide-react` `1.75px` stroke ağırlığı; yönlü oklar `[dir="rtl"]` altında `-scale-x-100` ile aynalanır.

---

## 6. Referans Analizi (9 Somut İlke — Kopyalamadan Öğrenme)

| # | Kaynak / Referans | Alınan İlke | `samer.life` Uygulaması |
|---|---|---|---|
| 1 | **Linear** (Refero Styles) | Koyu zeminde `1px` hairline hiyerarşisi | Obsidiyen yüzey + `1px` mimari çizgiler; GEO tablosu ve hizmet matrisi |
| 2 | **Rauno Freiberg / Emil Kowalski** | Kesintiye uğrayabilen mikro-etkileşimler, fiziksel `scale(0.97)` basma hissi | Tüm butonlar, dil seçici ve proje dock'unda milisaniye ayarlı geçişler |
| 3 | **Stripe Press / Checkout** | 3D/WebGL sahneyi teknik yetkinliğin canlı kanıtı olarak konumlandırma | Lazy R3F canvas + Shopify/İKAS veri akışı ve proje 3D vitrini |
| 4 | **Active Theory / Lusion** (Supahero) | İlk 5 saniyede derinlik + kinetik tipografi + imleç paralaksı | Hero'da cutout portre + depth map shader paralaksı + büyük H1 |
| 5 | **Awwwards — Best Navbar** | Scroll'da daralan, tek satırda temiz hiyerarşi | Üstte sabit mimari bar (`76px → 60px`), sol monogram, orta linkler, sağ `TR/EN/AR` + tek CTA |
| 6 | **CTA Gallery** | Final CTA'yı etkileşimli bir karar anı yapma | Final sahnede bakır ışık halesi + WhatsApp / Ücretsiz Analiz ikili aksiyonu |
| 7 | **Footer Design** | Dev tipografik imza + düzenli 4 kolonlu SEO link dizini | Üstte `SAMER ALLAHAM` wordmark, ortada 4 kolonlu SEO linkleri, altta koordinat & canlı saat |
| 8 | **Studio Freight / Basement** | Lenis + GSAP ScrollTrigger uyumu | Masaüstünde ağırlıksız, kontrollü scroll ritmi |
| 9 | **Güzide Mertcan** (`g-zide-mercan.vercel.app`) | Cutout portre + scroll-sekans kişisel marka anlatısı | Bölüm geçişlerinde tutarlı kimlikli portre katmanları |

---

## 7. Navbar, İç Sayfalar & Footer Mimari Özeti

* **Navbar:** Sabit üst bar (`76px`, scroll > `36px`'te `60px`), `lg:` (1024px) altında tek satır bozulmadan mobil tam ekran çekmeceye geçer.
* **İç Sayfalar:** Hizmetler, şehir/ilçe (`/fatih-web-tasarim`, `/istanbul-web-tasarim`), `/basari-hikayeleri`, `/blog`, `/faq`, `/hakkimda`, `/iletisim` sayfaları ağır Three.js yüklemeden aynı `--v2-*` tasarım sistemi, yeni Navbar/Footer ve hafif GSAP reveal hareketiyle yenilenir; tüm SEO/URL/JSON-LD yapıları korunur.
* **Footer:** Mevcut tüm dahili SEO bağlantıları 4 düzenli kolonda korunur; altta `41.0186° N, 28.9404° E` ve canlı İstanbul saati (`ui-monospace` + `tabular-nums`).

---

## 8. Aşama 4b Uygulama Planı (3 Alt Aşama — Her Birinde Dur & Rapor Ver)

* **4b-1:** `src/data/projects.js` (bilinmeyen platform alanları boş), `tr/en/ar.json` yalnızca ekleme, 8 canlı proje için Playwright desktop/mobil ekran görüntüsü + `< 600 KB` WebM video (`public/projects/<slug>/`), Minel Aşk/Shesea/Güzide Mertcan marka renklerinin ekran görüntüsünden çıkarımı, 3D Projeler sahnesi + Contour Pill Dock kategori filtresi + marka rengi ortam geçişi + mobil snap-carousel fallback.
* **4b-2:** Kalan ana sayfa sahneleri — Geçiş 1 (Shopify & İKAS), Hizmetler, Metrikler (split-veil düzeni), GEO/Yorumlar/AI Demo, Final CTA.
* **4b-3:** İç sayfaların (`ServicesOverview`, `ServiceDetail`, `CaseStudies`, `Blog`, `FAQ`, `FAQDetail`, `About`, `Contact`) v1 tasarım sistemine, yeni Navbar/Footer'a ve hafif GSAP hareketine geçirilmesi.
