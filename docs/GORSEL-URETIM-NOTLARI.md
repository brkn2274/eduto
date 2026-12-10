# Eduto — Üretilen görseller

10 Aralık 2026 tarihinde yerleşik imagegen aracıyla dokuz görsel üretildi. Bunlar yapay zekâ üretimi editoryal görsellerdir; gerçek çekim veya mekânların belgesel kaydı değildir. Kütüphane ve Padova avlusu tarihî mimariden esinlenir.

Orijinaller: `frontend/images-src/`. Web sürümleri: `frontend/public/images/`. `npm run images` yüksek kaliteli WebP ve 800 px mobil sürümlerini oluşturur; küçük kaynakları büyütmez. Gerçek dosya genişlikleri `frontend/src/image-dimensions.ts` içine yazılır ve responsive görsel seçiminde kullanılır. WebP kalite değerleri: büyük 88, mobil 82.

## Yerleşim ve doğrulama

- `npm run typecheck` ve `npm run build` geçti.
- Chrome ile 1440, 768 ve 390 px ekran görüntüleri alındı. Bu genişliklerde yatay taşma, kırık görsel veya konsol hatası bulunmadı.
- Hero kemer kırpması, kütüphane ve şehir serisi görsel olarak incelendi. Dokuz orijinal ve on sekiz WebP sürümü projede saklandı.
- Açık zemindeki altın metin tonu `#80602d` yapıldı; önceki kontrast uyarısı son taramada görülmedi.
- Bu çalışma mevcut yerleşimi koruyan bir görsel tamamlama çalışmasıdır. Tasarım taraması tamamen geçmedi: mevcut uzun başlıklar, küçük etiketler, dekoratif çizgiler, gradient ve gölgeler için stil bulguları sürüyor. Sabit gezinme çubukları kaydırma sırasında metinlerin üzerinden geçebiliyor. Bunlar görsel yükleme hatası değildir; kapsamlı tasarım düzenlemesi için ayrıca değerlendirilebilir.
- Önce/sonra ekran görüntüleri ve ayrıntılı tarama raporları `.taste-skill/before/` ve `.taste-skill/after/` içinde; görsel seri özeti `.taste-skill/visual-series.jpg` dosyasında.

## Ortak sanat yönetimi (prompt eki)

```text
Use case: photorealistic-natural. Premium Italian education consultancy editorial photograph, medium-format film character, Portra 400 restrained colours, deep racing green, warm stone, muted ochre and antique gold. Natural light, fine grain, realistic straight architecture, photographic texture, no HDR or artificial glow. No text, signs, logos, watermarks or crowds. A single finished photograph, no collage. High detail.
```

## Nihai promptlar

Her prompta yukarıdaki ortak sanat yönetimi eklendi.

### hero-torino

```text
Portrait 4:5. Turin seen from Monte dei Cappuccini across the Po in soft golden evening light. Geographically plausible layered terracotta city rooftops, distant Alps. Mole Antonelliana exactly centred: recognisable square-based four-sided steep dome and single slender straight spire. The entire spire must fit well below the top edge (tip at 22 percent image height) for an arched crop. Open pale sky in top corners. Subtle dark green foliage along lower side edges. Quiet refined photographic composition.
```

### italy-library

```text
Landscape 5:4. Historic Italian university library inspired by Biblioteca Angelica and Bologna Archiginnasio, tall walnut bookshelves with old books, an oak reading table, one closed notebook, unlit brass lamp, partially visible fresco vaulted ceiling. Soft window light from left. Empty, scholarly, authentic aged wood. Wide architectural editorial photo.
```

### city-torino

```text
Portrait 4:5 photograph of Turin Via Po arcaded porticoes in early morning light, warm ochre columns in elegant one point perspective toward Piazza Vittorio Veneto, polished stone floor, a very distant cyclist. Realistic historic Turin architecture, tranquil.
```

### city-milano

```text
Portrait 4:5 photograph inside Milan Galleria Vittorio Emanuele II at central octagon, elegant upward view of authentic glass and iron dome and ornate cream stucco architecture with a little mosaic floor visible. Soft morning light, no crowds, balanced architecture.
```

### city-bologna

```text
Portrait 4:5 photograph of Bologna university quarter ochre and brick-red historic portico, receding arches, warm early morning light. One distant student with canvas tote walking away, tiny in scene. Realistic grounded architecture, unhurried academic atmosphere. Do not invent towers at end of portico.
```

### city-roma

```text
Portrait 4:5 photograph of an intimate real-world plausible cobblestone lane in Rome Trastevere at dawn, warm ochre weathered walls, muted green wooden shutters, ivy at side, quiet opening to pale morning sky at end of lane. No people or cars, no invented distant basilica. Timeless, restrained.
```

### city-padova

```text
Portrait 4:5 photograph inspired by the historic Palazzo Bo courtyard University of Padua: two levels of Renaissance stone loggia, arches and classical columns, pale aged plaster, historic heraldic reliefs without readable writing, symmetrical quiet courtyard, foreground stone floor and narrow sky. Soft natural late morning light, plausible Renaissance proportions.
```

### city-firenze

```text
Portrait 4:5 photograph of Florence from an elevated terrace, iconic Brunelleschi cathedral dome of Santa Maria del Fiore in upper middle, correct terracotta octagonal double-shell cupola, white marble ribs, lantern and nearby Giotto campanile. Layered terracotta roofs, Tuscan hills in haze, soft golden early light, restrained authentic travel editorial.
```

### scholarship-still

```text
Portrait 4:5 overhead editorial still life on deep racing-green linen. Neat cream documents tied with narrow dark green ribbon, black and gold fountain pen diagonally nearby, small white porcelain espresso cup with saucer, brass paperclip, small plain vintage stamp. Documents have only faint abstract line texture, absolutely no legible letters. Soft window light upper left, generous negative space and calm asymmetrical balance.
```

