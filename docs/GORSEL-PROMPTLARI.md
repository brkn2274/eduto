# Eduto: Görsel Üretim Rehberi

Bu dosya, landing sayfasındaki **görsel alanlarının** tamamını listeler ve her biri için GPT (gpt-image) ya da Nano Banana (Gemini) içine doğrudan yapıştırabileceğiniz promptları içerir.

> Promptlar İngilizce yazıldı, çünkü görsel modeller İngilizce promptlarda daha tutarlı sonuç veriyor. Açıklamalar Türkçe.

---

## 0. Görselleri siteye nasıl eklersiniz?

1. Üretilen dosyayı **tablodaki dosya adıyla** `frontend/images-src/` klasörüne koyun (`.png`, `.jpg` veya `.webp` olabilir). Örnek: `frontend/images-src/hero-torino.png`
2. Terminalde şunu çalıştırın:
   ```bash
   npm run images
   ```
   Bu komut her görseli `frontend/public/images/` içine iki boyutta (1600px ve mobil için 800px) WebP olarak kaydeder.
3. Sayfayı yenileyin. Görseli olmayan alanlar, görsel gelene kadar yeşil-altın desenli bir yer tutucu gösterir (geliştirme modunda üzerinde dosya adı yazar).

| Dosya adı | Oran | Önerilen boyut | Kullanıldığı yer |
|---|---|---|---|
| `hero-torino` | 4:5 dikey | 1600 × 2000 | Hero, kemer (arch) çerçeve |
| `italy-library` | 5:4 yatay | 2000 × 1600 | "Neden İtalya" bölümü |
| `city-torino` | 4:5 dikey | 1600 × 2000 | Şehir kartı |
| `city-milano` | 4:5 dikey | 1600 × 2000 | Şehir kartı |
| `city-bologna` | 4:5 dikey | 1600 × 2000 | Şehir kartı |
| `city-roma` | 4:5 dikey | 1600 × 2000 | Şehir kartı |
| `city-padova` | 4:5 dikey | 1600 × 2000 | Şehir kartı |
| `city-firenze` | 4:5 dikey | 1600 × 2000 | Şehir kartı |
| `scholarship-still` | 4:5 dikey | 1600 × 2000 | "Bilgi Rehberi" bölümü |

**Model ayarları**
- **GPT (gpt-image):** dikey görseller için `1024x1536`, yatay için `1536x1024` seçin. Kalite: `high`.
- **Nano Banana:** promptun sonuna `Aspect ratio 4:5` (veya `5:4`) ekleyin.

---

## 1. Ortak sanat yönetimi (her promptun SONUNA ekleyin)

Bu blok bütün görsellerin aynı elden çıkmış gibi görünmesini sağlar. Her promptun sonuna **aynen** ekleyin:

```text
STYLE — Editorial travel photography for a premium Italian education consultancy.
Shot on a medium-format film camera (Mamiya 7, 80mm), Kodak Portra 400, natural light only.
Quiet, timeless, understated luxury; the mood of a printed magazine like Kinfolk or Cereal.
Colour grade: deep forest and bottle greens, warm cream Italian stone, muted olive and a touch of brick red; soft, slightly lifted shadows; gentle warm highlights; fine natural film grain.
Composition: calm, symmetrical or classical, generous negative space, nothing cluttered.
Realistic architecture with correct proportions and straight verticals.
AVOID: text, letters, signage, logos, watermarks, HDR, oversaturation, neon, lens flare, glow, bokeh orbs, fantasy or sci-fi elements, tilt-shift, fisheye, drone-shot look, cartoon or 3D-render look, people looking at the camera, tourists crowds, cars in the foreground.
```

**Neden bu ayarlar?** Yapay zekâ görsellerini "AI" gibi gösteren şeyler genellikle aşırı doygun renkler, parlama, HDR ve aşırı keskinlik. Film kamerası, doğal ışık ve sakin kompozisyon tarifi bunları bastırır ve sitenin orman yeşili, krem ve limon yeşili paletiyle uyumlu, "classy" bir sonuç verir.

---

## 2. Hero: `hero-torino` (4:5 dikey)

> 💡 **Öneri:** Instagram'daki ilk gönderinizde kullandığınız, ağaçların arasından görünen Mole Antonelliana fotoğrafı bu alan için mükemmel. Gerçek fotoğraf her zaman en "classy" sonuçtur. Elinizde yüksek çözünürlüklü hali varsa doğrudan `frontend/images-src/hero-torino.jpg` olarak kaydedin.

Görsel, üstü yarım daire olan bir **kemer çerçeveye** yerleşir. Bu yüzden konunun (Mole'nin kulesi) ortada olması ve üst köşelerin boş gökyüzü olması önemli.

```text
A vertical photograph of Turin, Italy at golden hour, seen from the hill of Monte dei Cappuccini across the river Po.
The Mole Antonelliana stands exactly in the centre of the frame, its slender spire rising into a soft, pale apricot-to-blue evening sky; the snow-capped Alps faint on the horizon.
Warm terracotta rooftops and baroque domes in the lower third, softly lit by the last sunlight.
Dark green leaves and thin branches frame the left and right edges in the foreground, slightly out of focus, like looking through a garden.
The top corners of the frame are empty sky (the image will be cropped into an arched window).
Serene, still, nostalgic.
```

**Kontrol listesi:** Mole'nin kulesi düz ve tek parça mı? Kubbe dört cepheli ve kare tabanlı mı? (Yapay zekâ bu binayı bozabiliyor; bozuk çıkarsa tekrar üretin veya gerçek fotoğraf kullanın.)

---

## 3. Neden İtalya: `italy-library` (5:4 yatay)

```text
Interior of a centuries-old Italian university library, inspired by the Archiginnasio of Bologna and the Biblioteca Angelica in Rome.
Tall walnut bookshelves with leather-bound books, a wooden reading table in the foreground with a single closed notebook and a brass desk lamp turned off.
Soft morning daylight falls diagonally from a tall window on the left, dust lightly visible in the air.
Frescoed vaulted ceiling partly visible at the top.
Empty of people. Hushed, scholarly, warm.
```

---

## 4. Şehirler (her biri 4:5 dikey)

Altı görselin bir set gibi durması için hepsi **aynı saatte (sabah erken ya da altın saat), aynı göz hizasından ve sakin** çekilmiş gibi tarif edildi.

### `city-torino`
```text
Vertical photograph of Turin, Italy: the long arcaded porticoes of Via Po in early morning light, receding in perfect one-point perspective towards Piazza Vittorio Veneto.
Warm ochre stone columns, polished stone floor reflecting soft light, one distant cyclist as a tiny silhouette.
Elegant, orderly, quietly aristocratic.
```

### `city-milano`
```text
Vertical photograph of Milan, Italy: the glass-and-iron vault of the Galleria Vittorio Emanuele II seen from below at the central octagon, in soft morning light before the shops open.
Ornate cream stucco, mosaic floor at the bottom edge, the dome's ribs converging towards the top.
Calm, grand, refined.
```

### `city-bologna`
```text
Vertical photograph of Bologna, Italy: a long red-and-ochre portico in the university quarter in late afternoon, warm light striking the inner arches, deep shadows in between.
At the end of the street the Two Towers (Asinelli and Garisenda) are softly visible.
A single student with a canvas tote bag walks away from the camera, small in the frame.
Warm terracotta palette.
```

### `city-roma`
```text
Vertical photograph of Rome, Italy: a quiet cobblestone street in Trastevere at dawn, ivy hanging from warm ochre walls, green wooden shutters, the dome of St. Peter's Basilica faintly visible at the end of the street in morning haze.
No people, no cars. Timeless and still.
```

### `city-padova`
```text
Vertical photograph of Padua, Italy: the historic courtyard of Palazzo Bo, the University of Padua's main building, with its two-level Renaissance loggia of white stone arches and columns, in soft late-morning light.
Symmetrical composition, stone floor in the foreground, a sliver of pale blue sky at the top.
Scholarly, serene, historic.
```

### `city-firenze`
```text
Vertical photograph of Florence, Italy: the dome of Santa Maria del Fiore (Brunelleschi's Duomo) rising above terracotta rooftops at golden hour, seen from a high terrace across the city, Tuscan hills hazy in the distance.
The dome is placed in the upper middle of the frame.
Warm, painterly Renaissance light.
```

---

## 5. Bilgi Rehberi: `scholarship-still` (4:5 dikey)

Belgeler üzerinde **okunabilir yazı olmamalı** (yapay zekâ anlamsız harfler üretir). Prompt bunu engelleyecek şekilde yazıldı.

```text
A top-down still-life photograph on a deep racing-green linen tablecloth.
A neat stack of cream-coloured official documents tied with a thin dark-green ribbon (no readable text, only blurred abstract lines), a black-and-gold fountain pen lying diagonally, a small white porcelain espresso cup on a saucer, a brass paper clip, and a vintage Italian postage-style stamp with no legible text.
Soft directional window light from the upper left casting long gentle shadows.
Meticulous, calm arrangement with generous negative space.
```

---

## 6. SVG'ler (kendiniz üretmek istediğiniz vektörler)

Şu an sitede ikon kütüphanesi **yok**. Oklar, menü çizgileri, artı/eksi ve onay işaretleri tamamen CSS ile çizildi. Bu, sayfanın "AI şablonu" gibi görünmemesinin ana nedenlerinden biri. Kendi SVG'lerinizi eklemek isterseniz aşağıdaki alanları kullanabilirsiniz.

> **Hizmet ve rehber ikonları** (12 adet) için ayrı dosya: **[`IKON-PROMPTLARI.md`](IKON-PROMPTLARI.md)**. Bu bölüm logo, favicon ve şehir çizimleri içindir.

### 6.1 Kurallar (bütün SVG'ler için)
- **Tek renk:** limon yeşili `#B2CE56`; site ikonu bulunduğu yerin yazı rengine boyar, o yüzden tek renk yeterli.
- **Çizgi (stroke) tabanlı**, dolgu yok; `stroke-width` 1–1.5, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- `viewBox` kare olsun (örn. `0 0 48 48`), `width`/`height` yazmayın; boyutu CSS versin.
- Gradient, gölge veya filtre kullanmayın.
- Dosyaları `frontend/public/brand/` içine koyun.

### 6.2 Değiştirilebilecek yerler

| SVG | Dosya adı | Şu an kullanılan | Değiştirilecek dosya |
|---|---|---|---|
| Logo işareti (sadece Mole çizimi) | `eduto-mark.svg` | `eduto-crest-192.webp` | `frontend/src/components/Header.tsx` ve `Footer.tsx` içindeki `src` |
| Favicon | `favicon.svg` | `favicon-64.png` | `frontend/index.html` → `<link rel="icon" type="image/svg+xml" href="/brand/favicon.svg">` |
| Yazı logosu (wordmark) | `eduto-wordmark.svg` | Jost fontuyla yazı | `Header.tsx` içindeki `brand__word` |

### 6.3 Logo işareti için prompt (GPT'ye "SVG kodu yaz" olarak)

```text
Write clean, hand-optimised SVG code (no raster, no embedded images) for a minimal line-art emblem.
Subject: the Mole Antonelliana in Turin, frontal view: square base with a row of small arched windows, a tall ribbed four-sided dome, a slim multi-tier spire ending in a small star. Behind it, a thin semicircle arc (like a rising sun) and two very low mountain lines on each side.
Rules: viewBox="0 0 48 48", stroke-only (fill="none"), stroke="#B2CE56", stroke-width="1.25", stroke-linecap="round", stroke-linejoin="round". Maximum 25 path elements. Perfect left-right symmetry. It must stay legible at 24×24 pixels, so simplify details. No text.
Return only the SVG code.
```

### 6.4 Görselden vektöre (alternatif yol)

Mevcut logonuzdan vektör almak için şu prompt ile önce **sade bir siyah-beyaz çizim** üretin, sonra Illustrator'da *Image Trace* veya ücretsiz olarak [vectorizer.ai](https://vectorizer.ai) ile SVG'ye çevirin:

```text
Redraw this logo as a flat, minimal monoline illustration: pure black lines on a pure white background, uniform line thickness, no shading, no texture, no gradient, no text. Keep the Mole Antonelliana, the semicircle arc and the mountain lines; remove the city skyline details. Centred, square canvas.
```

### 6.5 İsteğe bağlı: şehir çizimleri

Şehir kartlarında fotoğraf yerine logodaki tarzda çizimler kullanmak isterseniz (çok "classy" bir alternatif), her şehir için 6.3'teki promptu şu konularla tekrarlayın, `viewBox="0 0 160 200"` kullanın:

- **Torino:** Mole Antonelliana
- **Milano:** Duomo di Milano'nun ön cephesi, sivri kuleleriyle
- **Bologna:** İki Kule (Asinelli ve Garisenda) ile bir revak kemeri
- **Roma:** Kolezyum'un kemer dizileri
- **Padova:** Palazzo Bo avlusunun iki katlı kemerleri
- **Firenze:** Brunelleschi'nin kubbesi ve Giotto'nun çan kulesi

---

## 7. Hazır dosyalar

Logonuzdan otomatik üretilenler (`frontend/public/brand/`): `eduto-crest-192.webp` (menü ve footer), `favicon-64.png`, `apple-touch-icon.png`, `og-image.jpg` (WhatsApp/Instagram link önizlemesi, 1200×630; artık `npm run og` ile koddan üretiliyor, GPT'ye çizdirmeyin), `eduto-logo.webp`. Kendi SVG'lerinizi hazırladığınızda bunların yerine geçebilir.
