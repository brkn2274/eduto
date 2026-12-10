# Eduto: Ek Görseller (2. tur)

Bu dosya, rakip sitelerden esinlenerek eklenen yeni bölümler için gereken görselleri listeler. Ana rehber ve ortak sanat yönetimi bloğu için: **[GORSEL-PROMPTLARI.md](GORSEL-PROMPTLARI.md)**.

> Yeni bölümler görsel olmadan da eksiksiz görünür. Aşağıdaki görseller sadece zenginleştirir; hazır olunca eklemeniz yeterli, kodda bir şey değiştirmeye gerek yok.

---

## 0. Özet

| Dosya | Tür | Nerede | Durum |
|---|---|---|---|
| `finder-still` | Fotoğraf, 4:3 yatay | Yol Bulucu bölümünün sol tarafı, metnin altı | ✅ **Eklendi** (10 Aralık 2026). |
| `rehber-torino.svg` | İkon | Bilgi Rehberi → Torino sekmesi | Ben çizdim. İsterseniz GPT ile yeniden üretin. |
| `neden-torino.svg` | İkon | Hizmetler → "Neden Eduto?" | Ben çizdim. |
| `neden-fiyat.svg` | İkon | Hizmetler → "Neden Eduto?" | Ben çizdim. |
| `neden-kaynak.svg` | İkon | Hizmetler → "Neden Eduto?" | Ben çizdim. |
| `neden-gorusme.svg` | İkon | Hizmetler → "Neden Eduto?" | Ben çizdim. |
| Öğrenci fotoğrafları | **Gerçek fotoğraf** | Öğrenci Deneyimleri | Yapay zekâ ile **üretilmez** (bkz. 3. bölüm). |
| Ekip fotoğrafları | **Gerçek fotoğraf** | Biz Kimiz | Yapay zekâ ile **üretilmez** (bkz. 3. bölüm). |

**Ekleme adımları** (fotoğraflar için):

1. Dosyayı `frontend/images-src/finder-still.png` (veya `.jpg`) olarak kaydedin.
2. `npm run images` çalıştırın.
3. Sayfayı yenileyin.

---

## 1. Yol Bulucu: `finder-still` (4:3 yatay, 1600 × 1200)

Koyu yeşil zemindeki "İki dakikada yolunuzu görün" başlığının altında durur. Sağ taraftaki fildişi soru kartıyla dengelenmesi için **sakin, koyu tonlu** bir natürmort olmalı.

- **GPT ayarı:** `1536x1024`
- **Nano Banana ayarı:** promptun sonuna `Aspect ratio 4:3` ekleyin.

```text
A still life photographed from directly above on a deep bottle-green linen tablecloth.
An old, slightly faded printed map of Italy fills the left half of the frame, folded once, its paper warm ivory with soft creases; only coastline shapes and thin lines, no readable words.
On the map rests an antique brass pocket compass with its lid open, the needle pointing north-east.
To the right: a closed small notebook bound in dark green leather with a thin gold ribbon bookmark, and a fountain pen with a gold nib lying diagonally beside it.
A single dry olive sprig in the lower right corner.
Soft morning window light from the top left, long gentle shadows, generous empty green space around the objects.
Calm, orderly, thoughtful: the feeling of planning a journey.
```

Bu promptun sonuna, ana dosyadaki **"1. Ortak sanat yönetimi"** bloğunu aynen ekleyin.

**Kontrol listesi:**

- Haritada okunabilir yazı ya da sahte harfler var mı? Varsa tekrar üretin; olmamalı.
- Pusula iğnesi tek parça ve düzgün mü?
- Görsel genel olarak koyu mu? Açık ve parlak bir görsel bölümün yeşil havasını bozar.

---

## 2. İkonlar (isteğe bağlı yeniden üretim)

Beş ikonu mevcut setle aynı kurallarla (48×48, `#C9A55C`, 1.25 çizgi) SVG kodu olarak çizdim ve siteye ekledim. Kendi setinizle birebir aynı elden çıkmış gibi görünmelerini isterseniz GPT ile yeniden üretebilirsiniz:

1. [IKON-PROMPTLARI.md](IKON-PROMPTLARI.md) dosyasındaki **"2. Ortak stil"** mesajını gönderin.
2. Ardından aşağıdaki promptları sırayla gönderin.
3. Çıkan SVG'yi aynı dosya adıyla `frontend/src/icons/` içine kaydedin. Eski dosyanın üzerine yazmanız yeterli.

**rehber-torino.svg**

```text
Icon 13 – "Student life in Turin": the Mole Antonelliana seen from the front, very simplified: a thin spire, a narrow lantern, a tall four-sided dome tapering upward, a short colonnaded base; under it, one gentle hill line running across the bottom like the Turin hills. Same rules.
```

**neden-torino.svg**

```text
Icon 14 – "We are in Turin": a classic map pin; inside its round head, a tiny simplified Mole Antonelliana spire. Same rules.
```

**neden-fiyat.svg**

```text
Icon 15 – "Transparent pricing": a luggage-style price tag tilted 45 degrees with a small round hole near its tip; a simple euro sign (€) in the middle of the tag. Same rules.
```

**neden-kaynak.svg**

```text
Icon 16 – "Official sources": a document with a folded top-right corner and three text lines; a magnifying glass overlaps its lower-right corner, with a small check mark inside the lens. Same rules.
```

**neden-gorusme.svg**

```text
Icon 17 – "Free first conversation, no commitment": two overlapping speech bubbles, the left one larger with two short text lines and a tail at bottom-left, the right one behind it with a tail at bottom-right. Same rules.
```

---

## 3. Öğrenci ve ekip fotoğrafları: yapay zekâ ile ÜRETMEYİN

"Öğrenci Deneyimleri" ve "Biz Kimiz" bölümleri sitede hazır ama **boş oldukları için gizli**. İçerik girildiği anda kendiliğinden görünürler.

Bu iki bölümde **yapay zekâ ile üretilmiş insan fotoğrafı kullanılmamalı**, çünkü:

- Ziyaretçi bu fotoğrafları gerçek öğrenci ve gerçek ekip olarak algılar. Üretilmiş bir yüz yanıltıcı olur ve fark edildiğinde güveni bir anda bitirir.
- Hem Türkiye'de hem AB'de tüketici mevzuatı, gerçek olmayan müşteri yorumunu ve referansı yanıltıcı ticari uygulama sayar. AB'de bu konu 2019/2161 sayılı Direktif ile açıkça düzenlendi.

**Doğru kullanım:**

| Ne | Nasıl |
|---|---|
| Öğrenci fotoğrafı | Öğrencinin kendi çektiği ya da sizin çektiğiniz gerçek bir fotoğraf ve **yazılı izni** (WhatsApp mesajı da olur). Kampüs önünde, doğal ışıkta, yarım boy. |
| Öğrenci sözü | Öğrencinin kendi cümleleri. Kısaltabilirsiniz ama anlamını değiştirmeyin. |
| Ekip fotoğrafı | Telefonla, gün ışığında, sade bir duvarın önünde çekilmiş portre yeterli. Fotoğraf yoksa site isminizin baş harfiyle şık bir monogram gösterir. |
| Fotoğraf yoksa | Sorun değil. Öğrenci kartları fotoğrafsız da tasarıma uygun görünür. |

**Rötuş önerisi (gerçek fotoğraflar için):** Fotoğrafları siteyle uyumlu yapmak için Lightroom ya da telefon editöründe sıcaklığı biraz artırın, doygunluğu −10 civarına çekin, gölgeleri hafifçe açın ve az miktarda film greni ekleyin. Yüzü değiştiren filtreler kullanmayın.

**İçeriği nereye yazacaksınız?** `frontend/src/content.ts` dosyasında:

```ts
// Öğrenci Deneyimleri
export const testimonials = {
  ...
  items: [
    {
      name: "Elif K.",
      program: "Mimarlık, yüksek lisans",
      university: "Politecnico di Torino",
      city: "Torino",
      year: "2026",
      quote: "Öğrencinin kendi cümleleri…",
      photo: "ogrenci-elif", // frontend/images-src/ogrenci-elif.jpg (isteğe bağlı)
    },
  ],
};
```

Ekip için de aynı dosyada `about.people` listesini doldurmanız yeterli. Alanlar: `name`, `role`, `bio`, `detail`, `photo`.

> Örnekteki "Elif K." yalnızca biçimi göstermek içindir. Siteye gerçek olmayan bir öğrenci yazmayın.

## Üretim kaydı

Yol Bulucu görseli yerleşik imagegen aracıyla üretildi; orijinal `frontend/images-src/finder-still.png`, web sürümleri `frontend/public/images/finder-still.webp` ve `finder-still-800.webp` konumlarına eklendi. Harita ve pusulada okunabilir yazı bulunmadığı, pusula iğnesinin bütünlüğü ve koyu renk dengesi görsel olarak kontrol edildi. SVG ikonlar mevcut dosyalarıyla korundu.

### Kullanılan nihai prompt

Doğrulama: `npm run qa` beş ekran genişliğinde 0 hata, 0 uyarı ile tamamlandı. Masaüstü ve mobil yerleşim ekran görüntülerinden kontrol edildi. Orijinal boyut 1448 × 1086; mobil sürüm 800 × 600, yaklaşık 39 KB.

```text
Use case: photorealistic-natural
Asset: single finished landscape 4:3 editorial photograph for Eduto's journey planning questionnaire, with a restrained dark palette.
A still life photographed from directly above on a deep bottle-green linen tablecloth.
An old, slightly faded printed map of Italy fills the left half of the frame, folded once, its paper warm ivory with soft creases; only coastline shapes and thin lines, no readable words.
On the map rests an antique brass pocket compass with its lid open, the needle pointing north-east. The compass dial has fine simple ticks but absolutely no letters, words or numbers; one clean physically coherent two-ended needle on a central pivot.
To the right: a closed small notebook bound in dark green leather with a thin gold ribbon bookmark, and a fountain pen with a gold nib lying diagonally beside it.
A single dry olive sprig in the lower right corner.
Soft morning window light from the top left, long gentle shadows, generous empty green space around the objects.
Calm, orderly, thoughtful: the feeling of planning a journey.
STYLE — Editorial travel photography for a premium Italian education consultancy.
Shot on a medium-format film camera (Mamiya 7, 80mm), Kodak Portra 400, natural light only.
Quiet, timeless, understated luxury; the mood of a printed magazine like Kinfolk or Cereal.
Colour grade: deep British racing greens, warm Italian stone, ochre and muted antique gold; soft, slightly lifted shadows; gentle warm highlights; fine natural film grain.
Composition: calm, symmetrical or classical, generous negative space, nothing cluttered.
Realistic architecture with correct proportions and straight verticals.
AVOID: text, letters, signage, logos, watermarks, HDR, oversaturation, neon, lens flare, glow, bokeh orbs, fantasy or sci-fi elements, tilt-shift, fisheye, drone-shot look, cartoon or 3D-render look, people looking at the camera, tourists crowds, cars in the foreground.
```

