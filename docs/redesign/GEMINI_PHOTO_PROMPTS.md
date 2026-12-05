# Fotoğraf Pipeline'ı & Gemini (Nano Banana 2.1) Poz Prompt Paketi

> **Durum (Geri Bildirim #6):** Yalnızca **`hero-main`** prompt'u kullanıma hazır hâle getirildi ve Samer'in yüklediği 8 gerçek stüdyo fotoğrafındaki imzaya (**mat siyah fitilli boğazlı kazak / ribbed turtleneck**, **çift köprülü koyu dikdörtgen gözlük**, kısa saç ve sakal) göre güncellendi. Diğer 5 poz, `hero-main` çıktısı Samer tarafından incelenip onaylandıktan sonra son hâline getirilecektir.

---

## 1. Yüklenen Gerçek Fotoğraflardan Gözlemler (8 Referans)
* **İmza Gardırop & Görünüm:** Mat siyah fitilli boğazlı kazak (*ribbed black turtleneck*), ince metalik şakak detaylı çift köprülü koyu dikdörtgen gözlük, kısa kesim saç, bakımlı kısa koyu sakal.
* **Işık İyileştirme Notu:** Mevcut stüdyo çekimleri çok güçlü arka ışık (*backlight/chiaroscuro*) kullandığı için yüz ve göz bölgesi derin gölgede kalıyor. Hero 3D sahnesinde yüzün koyu obsidiyen (`#0B0C0E`) zemin üzerinde net, sıcak ve güven verici okunabilmesi için aşağıdaki `hero-main` prompt'u aynı sinematik kontrastı koruyarak **ön-soldan dengeli bir ana ışık (key light)** ve **sağ-arkadan sıcak bakır/konyak rim light (`#D4843E`)** ekler.
* **Not (Mevcut Fotoğrafların Kullanımı):** Yüklenen 8 fotoğraf arasındaki el çenede düşünen kare ve kollar kavuşturulmuş kare, ileride diğer pozlar için doğrudan referans veya hafif ışık düzeltmesiyle yedek olarak değerlendirilebilir.

---

## 2. Kullanıma Hazır Prompt — Poz 1: `hero-main` (Hero Sahnesi — Ana 3D Depth Portre)
* **Kullanım:** Hero (Sahne 01), 3D displacement/parallax ana katman + Aşama 4a Hero prototipi.
* **Çerçeve:** Göğüs/bel üstü (medium shot), düz göz hizası, doğrudan kameraya bakış, kenar kesimi için düz nötr gri fon.

```text
Use the attached reference photos; preserve exact facial identity, skin tone, hairline, beard, dark double-bridge rectangular glasses, and proportions; do not beautify or alter features. Editorial studio portrait of the exact same man from the reference photos, medium shot from mid-torso up, standing upright with shoulders angled 12 degrees to the left while his head and eyes face directly into the camera. Expression: calm, confident, composed, subtle warm closed-mouth hint of a smile, authoritative yet approachable senior engineer and creative builder presence. Wardrobe: the exact same matte black ribbed turtleneck sweater from the reference photos, clean knit texture, no logos, no patterns. Lighting: balanced cinematic studio lighting — unlike deep silhouette backlighting, use a soft, well-controlled neutral 5000K softbox key light from front-left so his eyes, glasses (zero harsh lens glare), and facial features are clearly illuminated with natural skin texture, paired with a crisp warm burnished-copper amber rim light (3200K, #D4843E tone) grazing his right shoulder, jawline, and hair edge to cleanly separate the dark turtleneck from the backdrop. Background: completely flat, uniform solid medium-neutral studio gray backdrop (#32353B) with zero gradients, zero props, and clean edge separation for alpha cutout. Shot on 85mm prime portrait lens at f/2.8, tack-sharp focus on eyes, authentic pores and beard detail, photorealistic high-end editorial photography, 4K vertical 4:5 resolution, centered with generous headroom.
```

---

## 3. Bekleyen Pozlar (Taslak — `hero-main` Sonucu Sonrası Netleştirilecek)
Aşağıdaki 5 poz, `hero-main` çıktısındaki ışık, gözlük yansıması ve boğazlı kazak dokusu onaylandıktan sonra aynı parametrelerle son hâline getirilecektir:

| Kod | Sahne | Planlanan Duruş / İfade | Durum |
|---|---|---|---|
| `working-focus` | Sahne 02 (Shopify & İKAS) | 3/4 açı, elinde mat koyu laptop, ekrana odaklanmış | Beklemede (`hero-main` sonrası) |
| `pointing-guide` | Sahne 03 (Hizmetler) | Hafif yan dönük, doğal açık el yönlendirmesi | Beklemede (`hero-main` sonrası) |
| `thinking-strategy` | Sahne 04 (Metrikler) | Yarı profil, el çenede analitik duruş *(mevcut foto referans alınacak)* | Beklemede (`hero-main` sonrası) |
| `showcase-proud` | Sahne 05 (Projeler / Hakkımda) | Kollar rahatça kavuşturulmuş, güven veren duruş *(mevcut foto referans alınacak)* | Beklemede (`hero-main` sonrası) |
| `cta-invite` | Sahne 07 (Final CTA) | Hafif öne eğilmiş, sıcak davetkâr gülümseme | Beklemede (`hero-main` sonrası) |

---

## 4. Görsel İşleme & Dosya Pipeline'ı (Teslim Sonrası)
1. **Arka Plan Kaldırma (Alpha Matting):** Saç, gözlük çerçevesi ve siyah boğazlı kazak kenarlarında halo bırakmadan temiz alfa maskesi.
2. **Depth Map Üretimi (`hero-main` için):** `Depth Anything V2` ile 8-bit grayscale derinlik haritası + `2px` Gaussian blur (GLSL displacement shader'da kenar yırtılmasını önler).
3. **Boyut & Sıkıştırma (`sharp`):**
   * Masaüstü cutout: `1024×1280` px, alfa kanallı WebP (`quality: 84`, hedef `< 110 KB`) → `public/samer/poses/hero-main.webp`
   * Mobil cutout: `640×800` px, alfa kanallı WebP (`quality: 80`, hedef `< 55 KB`) → `public/samer/poses/hero-main-mobile.webp`
   * Depth map: `512×640` px, grayscale WebP (`quality: 80`, hedef `< 25 KB`) → `public/samer/poses/hero-main-depth.webp`
