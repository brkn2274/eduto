# Eduto: Yeni Palete Göre Görseller (3. tur)

Site Aralık 2026'da Instagram şablonlarının renklerine geçti: koyu yeşil `#224629`, orman yeşili `#2F5D37`, limon yeşili `#B2CE56`, krem `#F8EBD1`, kırmızı `#B12F3B`. Bu dosya, yeni palete uyması için GPT ile üretilebilecek görselleri listeler. Fotoğraflar için ortak sanat yönetimi bloğu: **[GORSEL-PROMPTLARI.md](GORSEL-PROMPTLARI.md) → 1. bölüm**.

> Bu görsellerin hiçbiri zorunlu değil, site şu hâliyle eksiksiz. Hazır olanı eklemeniz yeterli.

---

## 0. Özet

| Görsel | Neden | Öncelik | Durum |
|---|---|---|---|
| Logo amblemi, yeni renklerle | Menü, alt bilgi, favicon ve paylaşım görseli yeni limon yeşili–krem amblemi kullanıyor. | Yüksek | ✅ Üretildi ve uygulandı |
| Paylaşım görseli (`og-image.jpg`) | WhatsApp ve Instagram link önizlemesi | — | ✅ Koddan üretildi (`npm run og`). **GPT'ye çizdirmeyin.** |
| Şehir çizimleri | İsteğe bağlı süs | Düşük | [GORSEL-PROMPTLARI.md → 6.5](GORSEL-PROMPTLARI.md) |

**Neden paylaşım görselini GPT çizmiyor?** Görsel modeller Türkçe harflerde (ğ, ş, İ) ve yazıda hata yapıyor. Instagram şablonlarındaki bozuk "B" harfi ve anlamsız logo yazısı bundandı. Paylaşım görseli sitenin kendi yazı tipleriyle Chrome'da çizilip kaydediliyor; logoyu değiştirdiğinizde `npm run og` ile yeniden üretin.

---

## 1. Logo amblemi, yeni renklerle

Şu anki amblem (`frontend/images-src/brand-logo-original.png`): koyu yeşil daire içinde altın çizgili Mole Antonelliana, dağlar ve "EDUTO" yazısı. Yeni sürümde çizgiler **limon yeşili ve krem** olacak.

**Nasıl:** GPT'ye mevcut logoyu yükleyin (`frontend/images-src/brand-logo-original.png`) ve aşağıdaki promptu yazın.

- **GPT ayarı:** `1024x1024`, arka plan şeffaf olabilir.
- Üründe logo içinde yazı **olmasın**: "EDUTO" yazısını GPT bozuyor, site yazıyı zaten kendisi koyuyor.

```text
Recolour this emblem without changing its drawing. Keep exactly the same line art: the Mole Antonelliana, the thin semicircle arc behind it, the low mountain lines and the small skyline.
New colours: background a flat deep green #224629 filling the circle; all lines in soft lime green #B2CE56; the dome's ribs and the spire may use warm cream #F8EBD1 for subtle contrast. No gold, no yellow, no metallic effect, no gradient, no glow, no texture.
Remove the word under the building and the two short lines next to it; leave that area empty.
Perfectly centred, circular emblem, crisp clean lines, flat vector look, square canvas.
```

**Kontrol listesi:**

- [ ] Çizim eskisiyle aynı mı (Mole'nin oranları, kubbe çizgileri, sivri kule)?
- [ ] Hiç altın veya sarı ton kalmadı mı?
- [ ] İçinde yazı veya anlamsız harf yok mu?
- [ ] 48×48 piksele küçültünce Mole hâlâ seçiliyor mu?

**Siteye ekleme:** Dosyayı `frontend/images-src/brand-logo-new.png` olarak kaydedip Claude'a "yeni logoyu siteye uygula" demeniz yeterli. Şu dosyalar ondan yeniden üretilir: `eduto-crest-192.webp` (menü, alt bilgi), `eduto-crest-512.png`, `favicon-64.png`, `apple-touch-icon.png`, `eduto-logo.webp` ve `og-image.jpg`.

**Üretim kaydı — 12 Aralık 2026:** Yerleşik imagegen ile orijinal amblem referans alınarak yeni renkli, yazısız sürüm üretildi. İlk çıktının şeffaf arka plan kusurları ikinci düzenlemeyle giderildi. Seçilen kaynak `frontend/images-src/brand-logo-new.png`; orijinal logo korundu. Kaynak tamamen opak yeşil kare zemindedir; menü, footer ve paylaşım görselinde mevcut CSS dairesel çerçeveyi uygular. Yeniden üretim: `npm run brand`. Paylaşım görseli GPT ile değil mevcut `npm run og` komutuyla çizildi. Doğrulama: yeni logoyla tam `npm run qa` 7 görünümde ve ek sayfalarda 0 hata, 0 uyarı (12 Aralık 2026); menü ve mobil başlıkta görsel kontrol yapıldı.

Son düzenleme promptu: “Correct ONLY the background and colour flatness in this emblem. Preserve all architecture, mountain and skyline line paths exactly. Every background pixel across the ENTIRE square canvas must be one identical solid opaque dark green #224629. Absolutely no transparency anywhere, no black holes, no texture, no gradients, no vignette, no glow, no shadow. Line art uses exactly solid #B2CE56 and #F8EBD1 with clean antialias edges, no gold. Keep the existing drawing and its position, no text.”

### 1.1 Alternatif: SVG amblem

Logonun her ekranda keskin görünmesi için vektör sürüm. Promptu GPT'ye **"SVG kodu yaz"** diye verin; sonuç doğrudan `frontend/public/brand/eduto-mark.svg` olur.

```text
Write clean, hand-optimised SVG code (no raster, no embedded images) for a minimal circular emblem.
Circle: filled #224629, with a thin #B2CE56 ring 2 units inside its edge.
Inside: the Mole Antonelliana in Turin, frontal view, drawn as line art in #B2CE56: square base with a row of small arched windows, a tall ribbed four-sided dome, a slim multi-tier spire ending in a small star. Behind it a thin semicircle arc and two very low mountain lines on each side.
Rules: viewBox="0 0 96 96", line elements stroke-only (fill="none"), stroke-width="1.5", stroke-linecap="round", stroke-linejoin="round". Maximum 30 path elements. Perfect left-right symmetry. Legible at 32×32 pixels. No text.
Return only the SVG code.
```

