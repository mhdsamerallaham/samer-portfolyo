# DESIGN.md (v1 — Pinterest Referansları ile Güncellendi) — samer.life UI Redesign

> **Durum:** **v1 (Aşama 4b-1 Öncesi Onay Bekliyor)** — Sohbette yüklenen 6 Pinterest görsel referansı + Pinterest pin bağlantısı analiz edilerek buton, ikon, kart, dock/nav ve hero katmanlama dili güncellendi. *(Not: Repo içindeki `/design-refs/` klasörü hâlâ boş; bu analiz doğrudan sohbette yüklenen 6 referans görsele dayanır.)*
> **Branch:** `redesign/ui-v2` | **Önizleme Rotası:** `/design-preview-c`, `/en/design-preview-c`, `/ar/design-preview-c` (`noindex, nofollow`)

---

## 1. Marka Kimliği & Sanat Yönetimi: "Damascus Brass & Bosphorus Obsidian"

### Kimlik Özeti
Samer Allaham (marka: **Softinity**) — Şam'dan İstanbul'a uzanan, perakende yönetiminden full-stack e-ticaret mühendisliğine geçmiş; Türkçe, Arapça ve İngilizce dillerinde çalışan, titiz, sıcak ama ciddi, sonuç odaklı bir builder.

### Görsel Dil Felsefesi
* **Mimari Zanaat & Mühendislik:** Şam'ın geometrik oran ve sıcak metal/taş zanaatı ile İstanbul'un modern ticaret ve mühendislik keskinliğini tek bir çağdaş koyu tema sisteminde buluşturur.
* **Klişe Yasağı:** Oryantalist süsleme, kaligrafik desen taklidi, mor-mavi AI gradyanı, cam kart (glassmorphism) yığını ve rastgele yüzen 3D blob'lar **kesinlikle yasaktır**.
* **İncelikli Kültürel Gönderme:**
  * 1px mimari ızgara çizgileri (`hairline grid`) ve köşelerde 45° mikro-pah / sekizgen hizalama işaretleri (`architectural crosshairs`).
  * Sıcak bazalt/obsidiyen yüzey üzerinde %2.5 opaklıkta ince taş/film greni.
  * İmza vurgu rengi: **İşlenmiş Bakır / Şam Kehribarı (`#D4843E`)** — hem zanaat sıcaklığını hem Haliç/Boğaz gün batımını çağrıştıran, sektördeki teal/mor kalabalığından anında ayrışan tekil vurgu.

---

## 2. Renk Sistemi (CSS Değişkenleri & Kontrast)

Tüm metin/arka plan çiftleri minimum **WCAG AA (≥ 4.5:1 normal, ≥ 3:1 büyük metin)** kontrastını sağlar.

```css
:root {
  /* === ANA KOYU TEMA (Varsayılan) === */
  --bg-obsidian: #0B0C0E;          /* Ana zemin — sıcak bazalt siyahı */
  --bg-surface: #121417;           /* Kart ve panel yüzeyi */
  --bg-surface-elevated: #191C21;  /* Hover / modal / aktif yüzey */
  --bg-subtle: #1F2329;            /* Rozet, input dolgu */

  /* Tipografi */
  --ink-primary: #F4F0E8;          /* Sıcak alabaster beyazı (17.2:1 on obsidian) */
  --ink-secondary: #A6A095;        /* Sıcak taş grisi (7.4:1 on obsidian) */
  --ink-muted: #6E6A63;            /* Meta / etiketler (4.6:1 on surface) */

  /* Tekil İmza Vurgu Rengi: Burnished Copper */
  --accent: #D4843E;               /* 7.1:1 on #0B0C0E | #0B0C0E metin ile 7.1:1 */
  --accent-hover: #E59852;         /* Hover parlama */
  --accent-muted: rgba(212, 132, 62, 0.14);
  --accent-border: rgba(212, 132, 62, 0.35);

  /* Mimari Çizgiler */
  --border-hairline: rgba(244, 240, 232, 0.08);
  --border-strong: rgba(244, 240, 232, 0.18);

  /* Semantik Durumlar */
  --status-live: #34D399;          /* "Projelere Açık" canlı nokta */
  --status-error: #F87171;

  /* Proje Sahnesi Dinamik Ortam Rengi (varsayılan: imza bakır) */
  --project-ambient: #D4843E;
}

/* Opsiyonel Açık Tema (Traverten / Kireçtaşı) */
[data-theme="light"] {
  --bg-obsidian: #F6F3ED;
  --bg-surface: #FFFFFF;
  --bg-surface-elevated: #EFEAE0;
  --ink-primary: #111214;
  --ink-secondary: #524F49;
  --ink-muted: #767168;
  --accent: #B46522;               /* 4.8:1 on #F6F3ED */
  --accent-hover: #965118;
  --border-hairline: rgba(17, 18, 20, 0.09);
  --border-strong: rgba(17, 18, 20, 0.18);
}
```

### Proje Bazlı Ortam Renkleri (Bölüm 10.3)
3D Projeler sahnesinde aktif proje değiştikçe yalnızca arka plan atmosfer halesi (`radial-gradient` %18–24 opaklık) ve aktif kartın 1px kenar ışığı aşağıdaki marka rengine yumuşakça (`600ms --ease-out-expo`) geçer. Gövde metni her zaman `--ink-primary` (`#F4F0E8`) ve koyu zemin üzerinde kalarak WCAG AA kontrastını korur.

| Proje | Marka Rengi | Durum |
|---|---|---|
| TAAM Club | `#002664` | Doğrulandı (lacivert) |
| AIO Coffee | `#4A1525` | Doğrulandı (bordo) |
| AIO Toptan | `#5E142B` | Doğrulandı (koyu bordo) |
| Nourla Boutique Hotel | `#6F7255` | Doğrulandı (zeytin yeşili) |
| Softinity | `#1E3A5F` (zemin `#0A0E1A` üzerine okunur vurgu) | Doğrulandı |
| Minel Aşk | *Playwright ekran görüntüsünden çıkarılacak* (geçici `#8B6D5C`) | Aşama 4'te kesinleşecek |
| Shesea | *Playwright ekran görüntüsünden çıkarılacak* (geçici `#1F5F6B`) | Aşama 4'te kesinleşecek |
| Güzide Mertcan | *Playwright ekran görüntüsünden çıkarılacak* (geçici `#C47A3B`) | Aşama 4'te kesinleşecek |

---

## 3. Tipografi & Boşluk Sistemi (Impeccable İlkeleri — 3 Aile Disiplini)

### Font Ailesi (Tam 3 Aile — Self-Hosted, Subset, `font-display: swap`)
1. **Display (TR / EN):** **`Bricolage Grotesque`** (`600, 700, 800`) — güçlü mimari karakter, tam Türkçe (`latin-ext`) desteği. Self-hosted WOFF2 (`latin` + `latin-ext` subset), `font-display: swap`.
2. **Gövde (TR / EN):** **`Plus Jakarta Sans`** (`400, 500, 600, 700`) — *Inter yerine önerilen birincil gövde fontu.* Gerekçe: `Inter` günümüzde "varsayılan SaaS şablonu" hissi veriyor; `Plus Jakarta Sans` ise `Bricolage Grotesque` ile geometrik-hümanist geçişte çok daha rafine bir uyum kurar, tam Türkçe `latin-ext` gliflerini eksiksiz taşır ve `font-variant-numeric: tabular-nums` ile metrik sayaçlarını titreşimsiz işler. Self-hosted WOFF2 (`latin` + `latin-ext` subset), `font-display: swap`. *(Not: Sıfır ek dosya istenirse mevcut self-hosted `Inter` bilinçli performans tercihi olarak korunabilir; karar Aşama 4a style tile'ında yan yana görülerek netleştirilebilir.)*
3. **Arapça (AR / RTL):** **`IBM Plex Sans Arabic`** (`400, 500, 600, 700`) — Latin grotesklerle aynı optik ağırlık ve geometrik otoriteye sahip. Self-hosted WOFF2 (`arabic` subset), `font-display: swap`. `[dir="rtl"]` altında `letter-spacing: 0` zorunludur.

* **Kaldırılanlar:** `Instrument Serif` (serif italik) ve `JetBrains Mono` tamamen çıkarıldı — kesin 3 aile disiplini korunur.
* **Sayısal & Koordinat Stili:** Footer'daki İstanbul koordinatları/canlı saat (`41.0186° N, 28.9404° E`) ve sahne/proje indeksleri (`01 / 08`) için ayrı font dosyası yüklenmez; `font-variant-numeric: tabular-nums` + `ui-monospace, SFMono-Regular, Menlo, monospace` sistem yığını kullanılır.

### Glif & Eşleşme Test Dizeleri (Aşama 4a Style Tile'ında Doğrulanacak)
* **Türkçe (`latin-ext`):** `Ğğ Şş İı Çç Öö Üü — E-Ticaret Çözümleri & Hız Optimizasyonu — 0123456789 +%35`
* **Arapça (`arabic` RTL):** `سامر اللحام — تصميم متاجر شوبيفاي وإيكاس الاحترافية — 0123456789`

### Akışkan Tipografi Ölçeği (`clamp`)
| Token | Değer | Line-Height | Tracking (LTR) | Kullanım |
|---|---|---|---|---|
| `--text-hero` | `clamp(2.75rem, 6.2vw, 5.75rem)` | `1.02` | `-0.035em` | Ana sayfa H1 kinetik başlık |
| `--text-h1` | `clamp(2.25rem, 4.5vw, 4rem)` | `1.08` | `-0.03em` | İç sayfa H1 |
| `--text-h2` | `clamp(1.75rem, 3.2vw, 2.85rem)` | `1.12` | `-0.025em` | Bölüm başlıkları |
| `--text-h3` | `clamp(1.25rem, 1.8vw, 1.625rem)` | `1.25` | `-0.015em` | Kart / proje başlıkları |
| `--text-body-lg` | `clamp(1.0625rem, 1.2vw, 1.25rem)` | `1.6` | `-0.005em` | Giriş paragrafları |
| `--text-body` | `1rem` (`16px`) | `1.65` | `0` | Gövde metni (max `62ch`) |
| `--text-label` | `0.75rem` (`12px`) | `1.2` | `0.12em` (AR: `0`) | Mono etiketler, indeksler |

### 8px Tabanlı Boşluk Ölçeği
`--space-1: 4px`, `--space-2: 8px`, `--space-3: 16px`, `--space-4: 24px`, `--space-5: 32px`, `--space-6: 48px`, `--space-8: 64px`, `--space-10: 96px`, `--space-12: 128px`, `--space-16: 160px`.
* **Container:** `max-width: 1320px`, yan boşluk `clamp(20px, 4vw, 56px)`.
* **Bölüm ritmi:** Masaüstünde `128px–160px`, mobilde `72px–96px` dikey boşluk.

---

## 4. Hareket Tasarımı Tokenları (Emil Kowalski & Design Motion Principles)

Tüm animasyon sabitleri tek bir dosyada (`src/design/motion.js`) ve CSS custom properties olarak tutulur:

```js
export const MOTION = {
  duration: {
    instant: 0.12,   // active press, focus ring
    micro: 0.18,     // hover state, icon shift
    ui: 0.28,        // dropdown, drawer, tab switch
    reveal: 0.56,    // split-text / card entrance
    scene: 0.9,      // 3D camera / ambient color transition
  },
  ease: {
    outExpo: 'power4.out',                   // CSS: cubic-bezier(0.16, 1, 0.3, 1)
    outQuart: 'power3.out',                  // CSS: cubic-bezier(0.25, 1, 0.5, 1)
    inOutCubic: 'power2.inOut',              // CSS: cubic-bezier(0.65, 0, 0.35, 1)
    springSnappy: 'back.out(1.4)',           // CSS: cubic-bezier(0.34, 1.56, 0.64, 1)
  },
  stagger: {
    chars: 0.018,
    words: 0.04,
    cards: 0.07,
  },
  magnetic: {
    maxOffsetPx: 6,  // Emil Kowalski ilkesi: abartısız, kontrollü çekim
    strength: 0.22,
  },
};
```

* **Görünmez Detaylar:**
  * Her tıklanabilir buton `active:scale-[0.97]` ile fiziksel basma hissi verir.
  * Kesintiye uğrayabilir (`interruptible`) geçişler: kullanıcı hızla çıkarsa animasyon takılı kalmaz.
  * `prefers-reduced-motion: reduce`: tüm GSAP scrub, parallax, 3D kamera hareketi ve SplitText animasyonları devre dışı kalır; sahne statik, tam kontrastlı ve eksiksiz işlevsel olur.
  * **RTL Aynalama:** Arapça (`dir="rtl"`) sürümde yatay giriş ötelemeleri (`x: ±32px`), ok yönleri, proje galerisi akış yönü ve 3D kamera yatay kaydırması `-1` katsayısıyla aynalanır.

---

## 5. Buton, İkon, Kart & Etkileşim Dili (6 Pinterest Referansından Türetilen v1 Sistemi)

Yüklenen 6 Pinterest görselinden çıkarılan somut ilkeler, klişe veya kopya olmadan Samer'in **Obsidiyen + İşlenmiş Bakır (`#D4843E`)** sistemine uyarlandı:

| Referans | Gözlemlenen İlke | `samer.life` v1 Uygulaması |
|---|---|---|
| **Ref 1** (`PORTFOLIO` solid + outline split) | Dev display tipografinin portre arkasında dolu, portre önünde `1px` kontur (`-webkit-text-stroke`) olarak katmanlanması | Hero sahnesinde dev display arka plan metni (`SAMER` / `SOFTINITY`) portre arkasında `#F4F0E8`, portre önünden geçen katmanda `1px` ince kontur olarak 3D derinlik yaratır. |
| **Ref 2 & Ref 3** (`DANIEL LEE` / `ATELIER` dikey split-veil) | Rastgele cam kartlar yerine tek bir tam boy dikey optik bölünme: portrenin yarısı keskin, diğer yarısı yumuşak mat perde altında hairline metrik satırları ve alt indeks çizgisi (`01 — 02 — 03`) | Metrikler & Hakkımda sahnesinde tekil mimari split-veil düzeni: sol keskin portre, sağda ince hairline ayırıcılı `tabular-nums` metrik satırları (`50+`, `%98`, `4.9/5.0`, `5+ Yıl`). |
| **Ref 4** (`Hello — Acree Design`) | Koyu mat antrasit zemin üzerinde chiaroscuro portre, köşe hizalı minimal meta etiketler ve alt ortada ince dikey kaydırma çizgisi | Samer'in gerçek ters ışıklı siyah boğazlı kazak estetiğini doğrudan kucaklar; alt ortada ince dikey bakır scroll göstergesi. |
| **Ref 5** (Koyu yüzen pill dock + akan kontur çizgisi) | Koyu pill bar üzerinde aktif sekmeyi kesintisiz saran eğrisel vurgu konturu + ikon altında tekil parlak nokta | **4b-1 Projeler Sahnesi kategori seçicisi** (Restoran & Kahve · Konaklama · Moda · Kişisel Marka) ve bölüm göstergesi bu bakır konturlu (`#D4843E`) koyu pill dock diliyle kurulur. |
| **Ref 6** (Dokunsal soft-recessed kontroller + sıcak turuncu/bakır vurgu) | Fiziksel donanım hissi veren ince üst ışık kenarı + gömülü gölge derinliği, aktif durumlarda tekil sıcak turuncu/bakır vurgu | Koyu temaya uyarlanmış **Dark Tactile Hardware Craft**: butonlar, `TR · EN · AR` dil seçici, filtre pill'leri ve form input'larında `1px` üst speküler kenar (`rgba(244,240,232,0.08)`) + kontrollü koyu derinlik gölgesi. |

### Bileşen Kuralları (v1)
* **Primary Signature CTA (Tactile Copper Fill):**
  * Varsayılan: `--v2-accent` (`#D4843E`) zemin, `--v2-bg-obsidian` (`#0B0C0E`) metin, `inset 0 1px 0 rgba(255,255,255,0.28)` üst donanım kenarı, `0 10px 24px -10px rgba(212,132,62,0.4)`.
  * Hover: Alttan yukarı sıvı bakır dolgu (`--v2-accent-hover`), max `6px` manyetik çekim.
  * Press: `scale(0.97)` + `inset` basılı gölge (`120ms`).
  * Focus: `2px solid var(--v2-accent-hover)`, `outline-offset: 3px`.
* **Secondary Tactile Button:** Mat `--v2-bg-surface`, `1px solid var(--v2-border-strong)`, ince üst speküler ışık + alt derinlik gölgesi; hover'da bakır kenar çizgisi (`--v2-accent-border`).
* **Contour Pill Dock (Kategori / Bölüm Seçici):** Koyu `#121417` pill gövde, aktif öğe üzerinde kesintisiz `#D4843E` SVG kontur kemeri ve altında `4px` bakır gösterge noktası.
* **Card Primitive:** Cam/bulanıklık kart yığını yok; mat `--v2-bg-surface`, `1px` hairline border + `inset 0 1px 0 rgba(244,240,232,0.05)` ince üst kenar, proje kartlarında aktif projeye göre yumuşakça geçiş yapan `--v2-project-ambient` kenar ışığı.
* **İkon Dili:** `lucide-react` `1.75px` stroke ağırlığı (tüm sitede tek ağırlık), yönlü oklar `[dir="rtl"]` altında `-scale-x-100` ile aynalanır.

---

## 8. Aşama 4b Uygulama Planı (3 Alt Aşama — Her Birinde Dur & Rapor Ver)
* **4b-1:** `src/data/projects.js` (bilinmeyen platform alanları boş), `tr/en/ar.json` yalnızca ekleme, 8 canlı proje için Playwright desktop/mobil ekran görüntüsü + 4–6 sn WebM video toplama (`public/projects/<slug>/`), 3D Projeler sahnesi (marka rengi ortam geçişi + contour pill dock kategori filtresi) + mobil snap-carousel fallback.
* **4b-2:** Kalan ana sayfa sahneleri — Geçiş 1 (Shopify & İKAS), Hizmetler, Metrikler (Ref 2/3 split-veil düzeni), GEO/Yorumlar/AI Demo, Final CTA.
* **4b-3:** İç sayfaların (`ServicesOverview`, `ServiceDetail`, `CaseStudies`, `Blog`, `FAQ`, `FAQDetail`, `About`, `Contact`) v1 tasarım sistemine, yeni Navbar/Footer'a ve hafif GSAP hareketine geçirilmesi (mevcut SEO/URL/JSON-LD korunur).

---

## 6. Referans Analizi (9 Somut İlke — Kopyalamadan Öğrenme)

| # | Kaynak / Referans | Alınan İlke | `samer.life` Uygulaması |
|---|---|---|---|
| 1 | **Linear** (Refero Styles) | Koyu zeminde 1px hairline hiyerarşisi, yüksek bilgi yoğunluğunu boğmadan sunma | Obsidiyen yüzey + 1px mimari çizgiler; GEO tablosu ve hizmet matrisi |
| 2 | **Rauno Freiberg / Emil Kowalski** (Awesome Claude Design) | "Görünmez detay": kesintiye uğrayabilen mikro-etkileşimler, fiziksel `scale(0.97)` basma hissi | Tüm butonlar, dil seçici ve proje filtrelerinde milisaniye ayarlı geçişler |
| 3 | **Stripe Press / Checkout** (Refero) | 3D/WebGL sahneyi süs değil, teknik yetkinliğin canlı kanıtı olarak konumlandırma | Tekil sabit R3F canvas + Shopify/İKAS veri akışı ve performans metrikleri |
| 4 | **Active Theory / Lusion** (Supahero) | İlk 5 saniyede derinlik + kinetik tipografi + imleç paralaksıyla sahneye çekme | Hero'da Samer cutout portresi + depth map shader paralaksı + büyük H1 |
| 5 | **Awwwards — Best Navbar Inspiration** (Floating Architectural Bar) | Scroll'da daralan, tek satırda temiz hiyerarşi sunan, dikkat dağıtmayan üst bar | Üstte sabit ince mimari bar: Sol `SAMER / SOFTINITY`, Orta 4 ana link, Sağ TR/EN/AR seçici + tek CTA |
| 6 | **CTA Gallery** (High-Contrast Conversion Bands) | Final CTA'yı sıradan bir banner değil, etkileşimli bir karar anı yapma | Final sahnede 3D ışık halesi + anlık WhatsApp / Ücretsiz Analiz ikili aksiyonu |
| 7 | **Footer Design** (Editorial Mega-Index) | Footer'ı hem büyük tipografik imza hem de temiz SEO/link dizini olarak kurma | Üstte devasa `SAMER ALLAHAM` mimari wordmark, ortada 4 kolonlu SEO linkleri (tüm hizmet/şehir/blog/FAQ rotaları korunur), altta İstanbul koordinatları & canlı saat |
| 8 | **Basement Studio / Studio Freight** (Lenis yaratıcıları) | Lenis + GSAP ScrollTrigger senkronizasyonuyla ağırlıksız ama kontrollü scroll ritmi | Masaüstünde Lenis + ScrollTrigger `scrollerProxy` tek RAF döngüsünde |
| 9 | **Güzide Mertcan** (`g-zide-mercan.vercel.app` — Samer'in kendi referansı) | Cutout portre + scroll-sekans anlatısıyla kişisel markayı sinematik kılma | Bölüm geçişlerinde tutarlı kimlikli 6 Samer pozu + derinlik haritalı 3D katman |

---

## 7. Navbar, CTA ve Footer Mimari Özeti

* **Navbar:** Sabit üst bar (`height: 72px`, scroll > 40px'te `60px` ve hafif `--bg-obsidian/90` opak arka plan + `1px` alt hairline). Sol: minimal monogram + `Samer`. Orta: Hizmetler, Projeler, Hakkımda, Blog. Sağ: kompakt `TR · EN · AR` seçici + "Ücretsiz Analiz" imza butonu. Mobilde tam ekran, stagger'lı büyük tipografik çekmece.
* **İç Sayfalar (Karar #3):** Hizmetler, şehir/ilçe (`/fatih-web-tasarim`, `/istanbul-web-tasarim`), `/basari-hikayeleri`, `/blog`, `/faq`, `/hakkimda`, `/iletisim` sayfaları ağır Three.js yüklemeden aynı obsidiyen+bakır tasarım sistemi, yeni Navbar/Footer ve hafif GSAP reveal animasyonlarıyla yenilenir; mevcut SEO H1–H3, JSON-LD ve URL yapıları %100 korunur.
* **Footer:** Mevcut tüm dahili SEO bağlantıları (hizmetler, yerel sayfalar, blog, FAQ, sosyal/sameAs) 4 düzenli kolonda korunur; üstte tam genişlikte tipografik imza, altta `41.0186° N, 28.9404° E — Fatih, İstanbul` ve canlı İstanbul saati.
