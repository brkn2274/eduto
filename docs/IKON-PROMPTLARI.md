# Eduto: İkon Promptları (GPT için)

Sitede yerleri **hazır** olan 12 ikon var (hepsi eklendi). Dosyayı doğru adla `frontend/src/icons/` klasörüne koyduğunuzda ikon kendiliğinden görünür. Kod değiştirmeniz ya da `npm run images` çalıştırmanız gerekmez; sadece `npm run dev` açıksa sayfayı yenileyin. Klasörde dosya olmadığı sürece sitede hiçbir şey görünmez ve boşuna istek atılmaz.

İkonların hepsi **koyu yeşil zeminde** (Hizmetler ve Bilgi Rehberi bölümlerinde) duruyor. Bu yüzden renkleri logodaki **altın** tonudur.

---

## 1. Nasıl üretilir?

**En iyi yol, GPT'ye SVG kodunu doğrudan yazdırmak.** Görsel üretmesini istemeyin, kod yazmasını isteyin.

1. ChatGPT'de yeni bir sohbet açın.
2. Önce aşağıdaki **2. Ortak stil** bloğunu yapıştırın ve gönderin.
3. Sonra **3. İkonlar** bölümündeki promptları sırayla, her mesaja bir tane olacak şekilde gönderin. Aynı sohbette kalırsanız ikonların stili birbirine benzer.
4. GPT'nin verdiği kodu bir metin dosyasına yapıştırın ve tablodaki adla `.svg` uzantısıyla kaydedin. Örnek: `hizmet-profil.svg`.
5. Dosyayı tarayıcıya sürükleyip kontrol edin. Beğenmediğiniz ikon için *"daha sade yap, en fazla 8 path kullan"* diye düzeltme isteyin.

> **Alternatif:** Önce Nano Banana / GPT ile **siyah çizgi, beyaz zemin** bir görsel üretin, sonra [vectorizer.ai](https://vectorizer.ai) veya Illustrator *Image Trace* ile SVG'ye çevirin. Bu yolda çizgi kalınlıkları eşit çıkmaz. Kod yazdırmak daha temiz sonuç verir.

---

## 2. Ortak stil (ilk mesaj olarak bir kez gönderin)

```text
You are drawing a set of 11 matching line icons for "Eduto", a classic, elegant Italy education consultancy. The brand logo is a gold line-art drawing of the Mole Antonelliana on racing green. The icons will sit on a dark racing-green background at 40×40 px.

Strict rules for EVERY icon in this set:
- Output only clean, hand-written SVG code. No raster images, no <image>, no <text>, no fonts, no CSS classes, no <style>, no gradients, no filters, no masks.
- Root element: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#C9A55C" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">. Do not set width or height.
- Stroke-only monoline drawing: every shape uses fill="none". Uniform line weight everywhere.
- Keep a 4-unit safe margin: nothing outside the 4–44 area.
- Maximum 12 path/line/circle/rect elements per icon. Prefer few, confident lines.
- Style: refined engraving / old Italian stationery feeling, NOT cartoon, NOT a generic UI icon set, NOT Material/Feather/Heroicons. Slightly classical proportions, small serif-like details are welcome (e.g. a tiny flourish, a ribbon end), but it must stay readable at 32 px.
- Optical consistency across the set: similar visual weight and similar size, centred.
- No text, letters or numbers inside the icons.
Reply "OK" and wait for the first subject.
```

---

## 3. İkonlar

### 3.1 Hizmetler bölümü (6 ikon)

Romen rakamının yanında (I, II, III…) görünür.

| # | Dosya adı | Hizmet |
|---|---|---|
| I | `hizmet-profil.svg` | Profil ve program seçimi |
| II | `hizmet-dosya.svg` | Başvuru dosyası |
| III | `hizmet-basvuru.svg` | Üniversite başvuruları |
| IV | `hizmet-burs.svg` | Burs başvuruları |
| V | `hizmet-vize.svg` | Ön kayıt ve vize |
| VI | `hizmet-varis.svg` | Varış ve yerleşim |

**hizmet-profil.svg**
```text
Icon 1 – "Profile & programme selection": a classical brass compass (drafting dividers) standing open over a small open book, as if measuring a path. Same rules as above.
```

**hizmet-dosya.svg**
```text
Icon 2 – "Application dossier": a neat stack of two or three sheets of paper tied with a thin ribbon that ends in a small bow, a fountain-pen nib resting diagonally on top. Same rules.
```

**hizmet-basvuru.svg**
```text
Icon 3 – "University applications": a classical university façade seen from the front: a triangular pediment over three slim columns on two steps. Very simple. Same rules.
```

**hizmet-burs.svg**
```text
Icon 4 – "Scholarships": a round wax-seal medallion with a short laurel branch on each side curving upward, and two short ribbon tails hanging below the seal. Same rules.
```

**hizmet-vize.svg**
```text
Icon 5 – "Pre-enrolment & visa": a closed passport booklet seen at a slight angle, with a small circular stamp mark overlapping its lower-right corner (the stamp is just two concentric circles with a few short radial ticks, no text). Same rules.
```

**hizmet-varis.svg**
```text
Icon 6 – "Arrival & settling in": an old-fashioned key with an ornate round bow, lying diagonally in front of a simple arched doorway (like an Italian portico arch). Same rules.
```

### 3.2 Bilgi Rehberi bölümü (5 ikon)

Rehberde her konunun başlığının yanında görünür.

| Sekme | Dosya adı |
|---|---|
| 01 Başvuru | `rehber-basvuru.svg` |
| 02 Vize | `rehber-vize.svg` |
| 03 Burs | `rehber-burs.svg` |
| 04 Varış | `rehber-varis.svg` |
| 05 Çalışma | `rehber-calisma.svg` |
| 06 Sözlük | `rehber-sozluk.svg` (geçici olarak elle çizildi, isterseniz aşağıdaki promptla yenileyin) |

**rehber-basvuru.svg**
```text
Icon 7 – "Application & Universitaly pre-enrolment": a sealed envelope with a pointed flap and a small round seal at the flap tip, with a tiny check-mark stroke rising from the top-right corner. Same rules.
```

**rehber-vize.svg**
```text
Icon 8 – "Student visa": a rectangular postage-style stamp with a perforated (scalloped) edge, inside it a minimal silhouette of a dome on a building (just a few lines, no text). Same rules.
```

**rehber-burs.svg**
```text
Icon 9 – "Scholarships (DSU)": a simple balance scale with two hanging pans; on the left pan a small stack of two coins (ellipses), on the right pan a tiny open book. Same rules.
```

**rehber-varis.svg**
```text
Icon 10 – "Arrival: residence permit, codice fiscale, health insurance": a small travel suitcase with a handle and two straps, a round luggage tag hanging from the handle on a thin string. Same rules.
```

**rehber-calisma.svg**
```text
Icon 11 – "Working while studying & after graduation": a classic pocket watch on a short chain, the watch face showing two hands, next to a small leather briefcase. Keep it simple enough to read at 32 px. Same rules.
```

**rehber-sozluk.svg**
```text
Icon 12 – "Glossary of Italian terms": a standing hardcover dictionary seen from the front, a ribbon bookmark hanging from the top edge, three small thumb-index tabs on the right edge, two short title lines on the cover. Same rules.
```

---

## 3.3 İkinci tur ikonlar (5 ikon)

`rehber-torino`, `neden-torino`, `neden-fiyat`, `neden-kaynak`, `neden-gorusme`. Bunları SVG kodu olarak ben çizdim ve siteye ekledim. GPT ile yeniden üretmek isterseniz promptlar **[GORSEL-PROMPTLARI-2.md → 2. İkonlar](GORSEL-PROMPTLARI-2.md)** dosyasında.

---

## 4. İsteğe bağlı ek ikonlar

Bunların yerleri sitede henüz yok. Hazırlarsanız benim (ya da bir geliştiricinin) bağlaması birkaç dakika sürer.

| Dosya adı | Nerede kullanılır | Prompt konusu |
|---|---|---|
| `kanal-instagram.svg` | İletişim ve footer | *A rounded square camera outline with a circle lens and a tiny dot in the top-right corner. Same rules.* |
| `kanal-whatsapp.svg` | İletişim (numara eklenince) | *A speech bubble with a small tail at bottom-left, an old telephone handset inside. Same rules.* |
| `kanal-eposta.svg` | İletişim (e-posta eklenince) | *A classic envelope with a pointed flap. Same rules.* |
| `pul-torino.svg` | İletişim formundaki pul | *Inside a 48×60 portrait frame (viewBox 0 0 48 60): the Mole Antonelliana spire, very simplified, with a tiny sun arc behind it. Same rules.* |

> Instagram, WhatsApp gibi markaların **resmi logolarını** GPT'ye çizdirmeyin. Yukarıdaki gibi kendi tarzınızda yorumlanmış glifler hem daha şık durur hem de marka kurallarıyla sorun çıkarmaz.

Logo işareti, favicon ve şehir çizimleri için: **[`GORSEL-PROMPTLARI.md` → 6. SVG'ler](GORSEL-PROMPTLARI.md)**.

---

## 5. Kontrol listesi

- [x] Dosya adı tablodakiyle **birebir** aynı mı? (küçük harf, Türkçe karakter yok, `.svg`)
- [x] `<svg ... viewBox="0 0 48 48">` var mı, `width`/`height` yok mu?
- [x] İçinde `<image>`, `<text>`, `<style>` yok mu?
- [x] Renk `#C9A55C` mi?
- [x] 32 piksele küçültünce hâlâ ne olduğu anlaşılıyor mu?
- [x] `npm run qa` hatasız mı?

11 ana ikon SVG koduyla oluşturulup `frontend/src/icons/` içine eklendi. 32 ve 96 px önizleme: `../.taste-skill/icons-preview.png`. Beş ekran genişliğinde `npm run qa`: 0 hata, 0 uyarı. İsteğe bağlı ek ikonlar bu sete dahil değildir.
