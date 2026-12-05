# 3D Scroll Storyboard — `samer.life` (Ana Sayfa & Önizleme `design-preview-c`)

> **Kapsam (Karar #3 & #7 & Aşama 4a/4b):** Ağır Three.js/R3F sahnesi **yalnızca Ana Sayfa'da** (ilk geliştirme `/design-preview-c`) çalışır ve `React.lazy()` + `Suspense` ile ayrı bir `vendor-three` chunk'ı olarak yüklenir; ilk açılış JS bundle'ına girmez. Tüm metinler, başlıklar, bağlantılar ve GEO/SEO içerikleri gerçek DOM'da render edilir; `<canvas>` yalnızca görsel katmandır (`aria-hidden="true"`).
>
> **Uygulama Bölünmesi:**
> * **Aşama 4a (Önce Onay):** Yalnızca `/design-preview-c` (TR/EN/AR-RTL, `noindex`) altında **Style Tile** (renk, 3 font + TR/AR glif testi, buton durumları, kart, navbar, footer) ve **Hero sahnesi prototipi**. Playwright ile `375 / 768 / 1440` ekran görüntüsü + `vendor-three` chunk boyutu ve ilk açılış JS ağırlığı raporu teslim edilir; onay olmadan 4b'ye geçilmez.
> * **Aşama 4b (Onay Sonrası):** Kalan 6 sahne, 8 proje (`src/data/projects.js` + Playwright yerel WebP/WebM varlıkları; bilinmeyen platform alanları boş bırakılır) ve iç sayfalar.
> * **Şema Güncellemesi (En Son, Ayrı Commit):** Ana tasarım bittikten sonra `ItemList` / TAAM URL güncellemesi diff'iyle sunulur; `Review` / `AggregateRating` eklenmez ve değiştirilmez.

---

## Teknik Mimari & Performans Kuralları

* **Tek Sabit Canvas:** `position: fixed; inset: 0; z-index: 0; pointer-events: none` (yalnızca etkileşimli 3D proje kartları DOM proxy/hit-test üzerinden imleç alır).
* **Tek Render Döngüsü:** Lenis + GSAP `ScrollTrigger` + R3F `frameloop="always"` (aktif sekme ve hareket varken; `prefers-reduced-motion` veya görünmez sekmede `demand`).
* **DPR & Kalite Bütçesi:** `dpr={[1, 2]}` masaüstü; mobilde `dpr={[1, 1.5]}` ve basitleştirilmiş sahne (düşük parçacık sayısı, postprocessing kapalı, projeler yatay snap-carousel).
* **LCP < 1.5s Stratejisi:** Hero H1 ve Samer'in sıkıştırılmış statik hero cutout WebP görseli (`fetchpriority="high"`) anında DOM'da boyanır; Three.js canvas lazy yüklendiğinde aynı koordinat üzerinde kusursuzca devralır (CLS = `0`).
* **WebGL & Reduced-Motion Fallback:** WebGL desteklenmiyorsa veya `prefers-reduced-motion: reduce` aktifse 3D canvas hiç mount edilmez; aynı yüksek kaliteli editorial statik yerleşim ve gerçek CSS geçişleri çalışır.
* **Arapça (RTL) Aynalama:** `dir="rtl"` olduğunda kamera yatay offsetleri (`x`), 3D proje dizilimi yönü ve GSAP yatay giriş ötelemeleri `-1` ile çarpılır.

---

## Sahne Akışı (7 Bölüm — Scroll Timeline)

| Sahne | Scroll Aralığı | DOM İçeriği (SEO/Metin) | 3D Canvas & Kamera Hareketi | Samer Pozu |
|---|---|---|---|---|
| **01. Hero** | `0% – 14%` | "Projelere Açık • İstanbul & Remote", H1 kinetik başlık, alt başlık, Signature Primary CTA ("Ücretsiz Analiz Al") + "Projeleri Gör", platform etiketleri (Shopify, İKAS, React/Next.js, API) | Samer'in **Poz 1 (Hero)** cutout + depth map'i custom GLSL displacement shader ile 2.5D/3D derinlik kazanır. İmleçle yumuşak bakış/parallax (`±4°`). Arka planda çok ince bakır (`#D4843E`) mimari ızgara çizgileri. | **Poz 1:** Özgüvenli, doğrudan kameraya bakan, hafif sıcak tebessüm |
| **02. Geçiş 1 — Sistem İnşası (Shopify & İKAS)** | `14% – 28%` | "Neden Ben?" tekil editöryal karşılaştırma matrisi (Geleneksel Ajans vs Samer) + Shopify & İKAS mühendislik yaklaşımı (eski Home'daki 3 tekrar burada tek net bloğa indirgenir) | Kamera portreden içeri dalar (`z: 5 → 1.8`); portre partikül/dilim shader'ı ile çözülür ve iki temiz 3D mimari blok/modül kümesine (Shopify & İKAS mağaza çekirdeği + akan bakır veri çizgileri) dönüşür. | **Poz 2:** Çalışan / laptop veya ekran inceleyen, odaklanmış (bölüm girişinde kısa katman) |
| **03. Hizmetler** | `28% – 44%` | 2 Amiral Hizmet (Site Kurulumu, Hız & CRO Optimizasyonu) + 6 Uzmanlık Hizmeti (Stok/Depo, Ürün Görsel/AI, Web Geliştirme, Özel Yazılım, Aylık Yönetim, Yapay Zeka) — her biri gerçek `<Link>` ile ilgili hizmet sayfasına gider | Scroll ile 3D sahnede geometrik tel kafes + bakır kenarlı mimari modüller açılır/döner; hover edilen hizmet kartı 3D sahnedeki ilgili modülü vurgular. | **Poz 3:** Ekrana / yan tarafa işaret eden, anlatan duruş |
| **04. Somut Metrikler (Tekil Kanıt Sahnesi)** | `44% – 56%` | Mevcut doğrulanmış metrikler tek sahnede toplanır: `50+` Teslim Edilen Proje, `%98` Müşteri Memnuniyeti, `4.9 / 5.0` Puan, `5+ Yıl` Deneyim, `< 1.1s` LCP, `+%35` CR (AIO Coffee). Yeni rakam UYDURULMAZ. | Sayaçlar scroll ile `tabular-nums` olarak dolar. Arka planda düşük yoğunluklu 3D parçacık alanı (masaüstü ~600, mobil ~120 nokta) scroll hızına ve metriklere tepki vererek geometrik bir veri dalgası oluşturur. | **Poz 4:** Düşünen / analiz eden ifade (yarı profil) |
| **05. Projeler — 8 Canlı Referans (Bölüm 10)** | `56% – 76%` | **4 Anlatı Grubu** ile 8 proje (gerçek `<a>` linkleri `target="_blank" rel="noopener"`, sektör, doğrulanmış platform, gözlemlenebilir özellikler):<br>• **Restoran & Kahve:** TAAM Club, AIO Coffee, AIO Toptan<br>• **Konaklama:** Nourla Boutique Hotel<br>• **Moda E-Ticaret:** Minel Aşk, Shesea<br>• **Kişisel Marka & Yazılım:** Güzide Mertcan, Softinity<br>+ `/basari-hikayeleri` sayfasına bağlantı. | Yerel `public/projects/<slug>/` WebP/WebM dokuları 3D ekran/monitör & mobil çerçeve yüzeylerinde derinlikte (Z-ekseni / yay dizilimi) konumlanır. Scroll ile kamera projeden projeye kayar. **Aktif projenin marka rengi** (`#002664`, `#4A1525`, `#5E142B`, `#6F7255`, vb.) arka plan ışık halesine yumuşakça geçer. Hover'da custom GLSL RGB-shift / sıvı dalga reveal shader'ı çalışır. **Mobilde:** dokunmatik yatay snap-carousel. | **Poz 5:** Gururlu / hafif gülümseyen, kollar rahat (proje vitrini sunumu) |
| **06. GEO Bilgi Merkezi, AI Demo & Müşteri Yorumları** | `76% – 90%` | • Doğrulanmış Müşteri Yorumları (Ahmet Y., Elif K., Omar B. — mevcut metinler korunur)<br>• Canlı AI Ürün İçeriği Demo'su (`AIDemo.jsx` yeni tasarımla)<br>• **Temel E-Ticaret ve Yazılım Tanımları & Key Takeaways** (`GeoKnowledgeCard` — DOM'da tam görünür, temiz editöryal akordeon/grid; cloaking yok)<br>• Sıkça Sorulan Sorular (`FAQ.jsx`) | 3D canvas arka planda sakinleşir (düşük kontrastlı derinlik ızgarası + yumuşak ortam parçacıkları) ki okuma ve etkileşimli AI Demo / FAQ odak kaybetmesin. | — (Okuma odaklı sakin bölüm) |
| **07. Final CTA, İletişim Formu & Footer** | `90% – 100%` | İletişim Formu (mevcut EmailJS `service_18xug9v` aynen korunur) + Doğrudan WhatsApp (`+90 539 461 1684`) + Yeni Editöryal Mega-Footer (tüm SEO linkleri korunur) | Kamera son kez Samer'in sıcak, davetkâr **Poz 6** portresine ve etrafındaki bakır ışık halesine odaklanır; CTA hover'ında 3D ışık yoğunluğu tepki verir. | **Poz 6:** Sıcak gülümseyen, açık ve davetkâr duruş ("Projeni konuşalım") |

---

## `/basari-hikayeleri` ve Hizmet Sayfaları
* `/basari-hikayeleri` (ve `/en/case-studies`, `/ar/case-studies`): 8 projenin tamamını 4 kategori filtresiyle, yerel desktop+mobil ekran görüntüleri ve kısa WebM önizlemeleriyle, marka rengi vurgulu editöryal kartlarla sunar (ağır Three.js yok, hafif GSAP + CSS geçişleri).
* Hizmet sayfaları (`ServiceDetail.jsx`): İlgili sektördeki projeleri `src/data/projects.js` üzerinden otomatik eşleştirip "İlgili Canlı Projeler" şeridinde gösterir.
