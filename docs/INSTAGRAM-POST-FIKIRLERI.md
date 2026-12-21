# Eduto: Instagram İçin 200 Post Fikri

Bu dosya hem fikir listesi hem takip listesidir. Bir postu paylaştığınızda satırın başındaki `[ ]` işaretini `[x]` yapın; neyi paylaştığınız, sırada ne olduğu hep buradan görünür.

Rakamların hepsi sitedeki **Bilgi Rehberi**nden alındı. Rehberdeki bilgiler Aralık 2026'da resmî kaynaklardan kontrol edildi. Tarih ve tutar içeren bir postu paylaşmadan önce [content.ts](../frontend/src/content.ts) dosyasındaki kaynak linkine bir kez daha bakın: bu rakamlar her akademik yıl değişir.

**Format kısaltmaları**

| Kısaltma | Ne demek |
|---|---|
| **Carousel** | Kaydırmalı post, 5–8 sayfa. Bilgi vermek için en iyisi; kaydedilir ve paylaşılır. |
| **Reels** | 15–40 saniyelik dikey video. Yeni kişilere ulaşmak için. |
| **Tek görsel** | Tek sayfa, kısa ve güçlü bir cümle. |
| **Story** | Anket, soru kutusu, geri sayım. Takipçiyle konuşmak için. |

---

## Önce bunlar: düzen, dil ve görünüm

### Ne sıklıkla?
- **Haftada 3 post ve neredeyse her gün story.** Örnek düzen:
  - Pazartesi: bilgi carousel'i
  - Çarşamba: Reels
  - Cuma: şehir, öğrenci hayatı ya da daha hafif bir içerik
- **İçerik dağılımı:**
  - %40 bilgi (süreç, burs, vize)
  - %25 İtalya ve öğrenci hayatı
  - %20 etkileşim
  - %15 Eduto ve hizmetler
  - Hizmet postu az olsun; insanlar bilgi için takip eder, güvendikleri için yazar.
- **İlk üç post profilin en üstüne sabitlenir:** 1, 4 ve 7 numaralı fikirler. Profile yeni gelen biri bu üçünü görünce kim olduğunuzu, ne yaptığınızı ve fiyatları anlar.

### Görünüm
- Sitedeki renkler: koyu yeşil zemin, altın başlık, krem kâğıt dokusu.
- Profildeki mevcut gönderiler (Politecnico di Milano rehberi, Schengen vize rehberi, yıllık okul ücretleri, yol haritası) şablon olsun: krem zemin, koyu yeşil kalın başlık, limon yeşili vurgu şeridi, kırmızı elle çizilmiş halka, altta şehir silueti. Hepsi aynı aileden görünürse profil düzenli durur.
- Carousel kapağında tek büyük cümle olsun. İç sayfalarda sayfa başına en fazla 3–4 satır yazı.
- Her bilgi carousel'inin **son sayfası** sabit:
  - Kaynak
  - "Bilgiler Aralık 2026 itibarıyla"
  - "Ücretsiz ön görüşme: DM ya da biyografideki link"
- Reels'te yüz göstermek istemezseniz şunları çekebilirsiniz:
  - Masa üstü: belgeler, kalem, espresso
  - Torino sokakları
  - Sitenin ekran kaydı (Yol Bulucu, Üniversiteler)

### Dil
- Sitedeki gibi "siz" diliyle, sakin ve net yazın. Ünlem ve emoji az olsun.
- **Asla vaat etmeyin:** "garanti kabul", "kesin vize", "%100 burs" yok. Hem doğru değil hem güveni zedeler.
- Öğrenci yorumu ve fotoğrafı yalnızca **gerçek öğrencinin yazılı izniyle** paylaşılır. Yapay zekâyla üretilmiş "öğrenci" ya da "ekip" fotoğrafı kullanmayın (bkz. [GORSEL-PROMPTLARI-2.md](GORSEL-PROMPTLARI-2.md)).
- Ekran görüntülerinde isim, pasaport no, e-posta gibi kişisel bilgileri karartın (KVKK).

### Açıklama (caption) şablonu
```
[1. satır: kapaktaki cümle ya da merak uyandıran bir soru]

[3–5 kısa satır: asıl bilgi]

[Bir soru: "Siz hangi adımdasınız?" gibi]

Ücretsiz ön görüşme için DM ya da biyografideki link.
Kaynak: [kurum adı] · Bilgiler [ay yıl] itibarıyla

#italyadaeğitim #italyadaokumak ...
```

### Hashtag grupları (her posta 5–8 tane, karıştırarak)
- **Genel:** #italyadaeğitim #italyadaokumak #italyadaüniversite #yurtdışıeğitim #yurtdışındaokumak
- **Lisans/YL:** #italyadalisans #italyadayükseklisans #italyadamaster
- **Burs:** #italyaburs #dsuburs #isee #edisu
- **Şehir:** #torino #torinoöğrenci #milano #bologna #padova #roma #firenze
- **Okul:** #politecnicoditorino #unito #polimi #unibo #sapienza #unipd
- **İtalyanca:** #studiareinitalia #studentiinternazionali

### Profil
- **Biyografi önerisi:**
  ```
  İtalya'da lisans & yüksek lisans danışmanlığı
  Ofis: Torino · Başvurudan varışa
  Ücretsiz ön görüşme ↓
  ```
  Link olarak siteyi verin.
- **Öne çıkanlar:** Paketler · Süreç · Burs · Vize · Torino · SSS

---

## 1. Eduto'yu tanıtan postlar (1–10)

- [ ] **1. Carousel · "Biz kimiz?"**
  - Torino'da ofis; lisans ve yüksek lisans; başvurudan varışa.
  - Sabitlenecek ilk post.
- [ ] **2. Reels · "Ofisimiz burada: Via Camerana, Torino"**
  - Ofise yürüyüş, kapı, masa.
  - Kapanış: "Türkiye'den gelen öğrencilerin Torino'daki adresi."
- [ ] **3. Carousel · "Bir dosyanın yolculuğu: 6 adım"**
  - Sitedeki animasyonlu bölümün post hali: Profil → Belgeler → Başvuru → Burs → Vize → Varış.
- [ ] **4. Tek görsel · "İtalya'da üniversite okumak bir hayal değil, bir plan."**
  - Sitenin ana cümlesi. Sabitlenecek post.
- [ ] **5. Carousel · "Neden Eduto? 4 söz"**
  - Torino'da yerinde · Açık fiyat · Resmî kaynaklar · Taahhütsüz ilk adım.
- [ ] **6. Reels · "Ücretsiz ön görüşmede ne konuşuyoruz?"**
  - Üç konu: hedefiniz, not ortalamanız ve dil düzeyiniz, bütçeniz.
  - Görüşmeden ne ile çıkacağınız.
- [ ] **7. Carousel · "Fiyatlarımız, açıkça"**
  - 150 / 200 / 80 / 250 / 250 / 100 € ve her paketin kapsamı.
  - Son sayfada şu not: resmî harçlar (vize, oturum izni, üniversite başvuru ücreti) dahil değildir.
  - Sabitlenecek post.
- [ ] **8. Story → Öne çıkan "Paketler"**
  - Her pakete bir story; hepsi "Paketler" öne çıkanında kalır.
- [ ] **9. Reels · "Logomuzdaki kule ne?"**
  - Mole Antonelliana, Torino'nun simgesi ve neden logomuzda.
- [ ] **10. Carousel · "Sitemizde neler var?"**
  - Yol Bulucu, Üniversite rehberi, Bilgi rehberi, SSS.
  - Her biri bir ekran görüntüsüyle.

## 2. Neden İtalya? (11–21)

- [ ] **11. Carousel · "Batı'nın en eski üniversitesi 1088'de Bologna'da kuruldu."**
  - İtalya'nın akademik geleneği ve bugünkü üniversiteleri.
- [ ] **12. Carousel · "Devlet üniversitesinde harç neden herkese farklı?"**
  - Katkı payı aile gelirine göre hesaplanır; mantığı basitçe.
- [ ] **13. Tek görsel · "Yüzlerce program tamamen İngilizce."**
  - İtalyanca bilmeden başlamak mümkün.
- [ ] **14. Carousel · "Burs sadece para değildir."**
  - DSU bursu şunları kapsayabilir: harç muafiyeti, nakit destek, yurt ve yemek.
- [ ] **15. Reels · "İtalya'da okumanın 5 sessiz avantajı"**
  - Avrupa'nın ortası
  - Yemek ve kültür
  - Okurken çalışma hakkı
  - Mezuniyet sonrası iş arama izni
  - Köklü üniversiteler
- [ ] **16. Carousel · "Mezun olunca İtalya'da kalabilir miyim?"**
  - Öğrenci izni bitince 9–12 aylık iş arama izni (TUI md. 39-bis.1).
- [ ] **17. Carousel · "Okurken çalışabilir miyim?"**
  - Haftada 20 saat, yılda 1.040 saat.
  - İş sözleşmesi oturum izninin süresini aşamaz.
- [ ] **18. Carousel · "İtalyan sistemi: 3 + 2"**
  - Lisans 3 yıl (180 CFU), yüksek lisans 2 yıl (120 CFU).
  - Tıp, hukuk, mimarlık "ciclo unico": 5–6 yıl.
- [ ] **19. Reels · "Hangi ülke? Karar verirken sorulacak 5 soru"**
  - Dil, bütçe, burs, şehir, mezuniyet sonrası.
  - Başka ülkeleri kötülemeden, soru üzerinden anlatın.
- [ ] **20. Tek görsel · "Chi ben comincia è a metà dell'opera."**
  - "İyi başlanan iş, yarı bitmiş demektir."
  - Erken başlama mesajı; sitedeki atasözü.
- [ ] **21. Carousel · "İtalya'da okurken Avrupa'yı da okumak"**
  - Erasmus+ ile başka bir ülkede dönem geçirme imkânı.
  - Üniversitenin anlaşmalarına bağlıdır.

## 3. Süreç ve takvim (22–36)

- [ ] **22. Carousel · "Eylül 2027'de başlamak için ay ay takvim"**
  - Sitedeki "Süreç" bölümünün 6 adımı.
- [ ] **23. Reels · "Neden 10–12 ay önceden başlamalısınız?"**
  - Erken başlamak seçenekleri ve burs şansını artırır.
- [ ] **24. Carousel · "Aralık'ta yapılacaklar"**
  - Üniversite listesi, belge listesi, dil sınavı tarihi.
- [ ] **25. Carousel · "Hedef, dengeli, güvenli: üniversite listesi nasıl yapılır?"**
- [ ] **26. Tek görsel · "Lise son sınıftayım, başvurabilir miyim? Evet."**
  - Diploma kayıt aşamasında teslim edilir.
- [ ] **27. Carousel · "Başvurudan önce elinizde olması gereken 7 belge"**
  - Pasaport, diploma ve transkript, dil belgesi, CV, motivasyon mektubu.
  - Yüksek lisans için referans mektubu, tasarım için portfolyo.
- [ ] **28. Carousel · "Apostil nedir, hangi belgeye gerekir?"**
  - Adım adım anlatım.
  - Nereden alınacağını resmî kaynaktan kontrol edip yazın.
- [ ] **29. Carousel · "Yeminli tercüme: hangi belge, hangi dile?"**
  - İtalyanca mı İngilizce mi, üniversiteye göre değişir.
- [ ] **30. Reels · "Başvuru sezonu açıldı."**
  - Pencereler üniversiteye göre kasım–nisan arasında.
  - Erken başvurmanın avantajı.
- [ ] **31. Carousel · "Kabul mektubu geldi. Şimdi ne?"**
  - Universitaly ön kaydı → vize → burs → ev.
- [ ] **32. Carousel · "Yazın neden konsolosluk randevusu bulmak zorlaşır?"**
  - Ön kaydı erken bitirmenin önemi.
- [ ] **33. Story · Anket: "Hangi adımdasınız?"**
  - Seçenekler: Araştırıyorum / Belge topluyorum / Başvurdum / Kabul aldım.
- [ ] **34. Carousel · "Yüksek lisans takvimi lisanstan nasıl farklı?"**
  - Referanslar, portfolyo ve kredi ön koşulları.
- [ ] **35. Carousel · "Referans mektubu: ne zaman, kimden, nasıl istenir?"**
- [ ] **36. Reels · "Başvuruları takip ettiğimiz tablo"**
  - Ekran kaydı. Sütunlar: Üniversite, son tarih, belge, durum.
  - "Boş şablonu isteyene DM'den gönderiyoruz."

## 4. Başvuru, Universitaly ve denklik (37–50)

- [ ] **37. Carousel · "Universitaly nedir?"**
  - Ön kayıt (pre-iscrizione) portalı; vize başvurusunun temeli.
- [ ] **38. Carousel · "Universitaly ön kaydı adım adım"**
  - Ekran görüntüleriyle, kişisel bilgiler karartılmış.
- [ ] **39. Tek görsel · "Universitaly ön kaydı resmî ve ücretsizdir."**
  - Bunun için para isteyenlere dikkat.
- [ ] **40. Carousel · "İki ayrı aşama: üniversite başvurusu ≠ ön kayıt"**
- [ ] **41. Carousel · "Dichiarazione di Valore mi, CIMEA belgesi mi?"**
  - Çoğu üniversite CIMEA'yı da kabul eder.
- [ ] **42. Reels · "CIMEA belgesi nasıl alınır?"**
  - Adımlar ve süre.
- [ ] **43. Carousel · "Motivasyon mektubunda en sık 5 hata"**
- [ ] **44. Carousel · "İyi bir motivasyon mektubunun iskeleti"**
  - Giriş, neden bu program, neden İtalya, geçmişiniz, hedefiniz.
- [ ] **45. Carousel · "Avrupa'ya CV: nelere dikkat?"**
  - Europass ya da sade CV; fotoğraf, uzunluk, sıra.
- [ ] **46. Carousel · "Tasarım ve mimarlık portfolyosu için 6 ipucu"**
- [ ] **47. Reels · "Mülakatta en çok sorulan 5 soru"**
- [ ] **48. Carousel · "Not ortalamanız İtalya'da nasıl okunur?"**
  - Üniversitelerin değerlendirme mantığı.
- [ ] **49. Carousel · "Başvuru ücreti var mı?"**
  - Programa göre değişir; resmî sayfadan nasıl kontrol edilir.
- [ ] **50. Tek görsel · "Son günü beklemeyin: bir hafta önce gönderin."**
  - Son günlerde portallar yoğunlaşır.

## 5. Sınavlar ve dil (51–64)

- [ ] **51. Carousel · "TOLC nedir?"**
  - CISIA'nın İtalyanca programlar için çevrim içi giriş sınavı.
- [ ] **52. Carousel · "CEnT-S: İngilizce programların yeni sınavı"**
  - 2026/27'den itibaren İngilizce TOLC'lerin yerini aldı.
- [ ] **53. Carousel · "IMAT: İngilizce tıp için bilmeniz gerekenler"**
  - Tarihi her yıl CISIA ve MUR'dan kontrol edin.
- [ ] **54. Carousel · "İtalyanca tıpta giriş sınavı yok, 'semestre filtro' var."**
  - 2025'ten beri ilk dönem sınavları sıralamayı belirliyor.
- [ ] **55. Carousel · "SAT ile İtalya'ya başvurulur mu?"**
  - Bazı üniversiteler kabul eder; örneğin Bocconi.
- [ ] **56. Carousel · "Hangi alana hangi sınav?"**
  - Sitedeki alan-sınav tablosu.
- [ ] **57. Carousel · "IELTS mi, TOEFL mı?"**
  - İngilizce programların çoğu B2 ister; puan programa göre değişir.
- [ ] **58. Tek görsel · "B2 ne demek? Kabaca IELTS 5.5–6."**
  - Kesin puanın programdan programa değiştiği notuyla.
- [ ] **59. Reels · "Dil belgem yok, ne yapmalıyım?"**
  - Başvuru takvimine göre sınav planı.
- [ ] **60. Carousel · "İtalyanca programlar için dil belgesi"**
  - Genelde B1–B2. CILS, CELI, PLIDA nedir?
- [ ] **61. Carousel · "Sıfırdan İtalyanca: ilk 3 ay planı"**
- [ ] **62. Reels · "Sınav günü kontrol listesi"**
- [ ] **63. Story · Anket: "Hangi sınava hazırlanıyorsunuz?"**
  - Seçenekler: IELTS / TOEFL / CEnT-S / IMAT
- [ ] **64. Carousel · "Bocconi'ye başvuru nasıl işler?"**
  - Kendi testi ya da SAT; özel üniversite olması ne değiştirir.

## 6. Burs: DSU ve ISEE (65–82)

- [ ] **65. Carousel · "DSU bursu nedir?"**
  - Bölgesel, gelire bağlı; harç, nakit, yurt, yemek.
- [ ] **66. Carousel · "ISEE parificato: korkutucu kelime, basit mantık"**
  - Türkiye'deki gelir ve varlıklarınızın İtalyan ölçütüne çevrilmiş hali.
- [ ] **67. Carousel · "EDISU Piemonte 2026/27: ISEE üst sınırı 26.306 €"**
  - Torino örneğiyle eşikler.
- [ ] **68. Tek görsel · "Kirada kalan öğrenciye yılda ≈ 8.100 €'ya kadar burs"**
  - EDISU, fuori sede.
- [ ] **69. Carousel · "Burs için Türkiye'den hazırlanacak belgeler"**
  - Gelir, mülk ve aile belgeleri; tercüme ve apostil.
- [ ] **70. Reels · "CAF nedir, neden randevu alırsınız?"**
- [ ] **71. Carousel · "Her bölgenin burs kurumu farklı"**
  - EDISU (Torino), ER.GO (Bologna), DiSCo (Roma), ESU (Padova), DSU Toscana (Firenze).
  - Milano'da üniversitelerin kendi ofisleri.
- [ ] **72. Carousel · "Burs ilanını (bando) okurken bakılacak 5 satır"**
  - Son tarih, eşikler, belgeler, sonuç tarihi, ödeme takvimi.
- [ ] **73. Tek görsel · "EDISU burs başvurusu: temmuz–eylül"**
  - Hatırlatma postu.
- [ ] **74. Carousel · "Fuori sede, pendolare, in sede: burs neden değişir?"**
- [ ] **75. Carousel · "İkinci yılda burs neye bağlı?"**
  - İlerleyen yıllarda akademik başarı da hesaba girer.
- [ ] **76. Reels · "Burs belgelerinde en sık 5 hata"**
- [ ] **77. Carousel · "Burs kazanırsam yurt ve yemek de mi gelir?"**
- [ ] **78. Carousel · "DSU bursu ile üniversite bursu arasındaki fark"**
- [ ] **79. Carousel · "ISPE nedir?"**
  - EDISU'da varlık sınırı 57.187,53 €.
- [ ] **80. Story · Soru kutusu: "Burs hakkında ne merak ediyorsunuz?"**
  - Gelen sorularla bir carousel hazırlayın.
- [ ] **81. Carousel · "Burs Belge Kontrolü mü, Burs Başvuru Desteği mi?"**
  - 80 € ile 250 € arasındaki farkı anlatın.
- [ ] **82. Tek görsel · "Burs son tarihine X gün kaldı."**
  - Her yıl tekrar kullanılabilecek bir geri sayım şablonu.

## 7. Vize ve mali yeterlilik (83–94)

- [ ] **83. Carousel · "D tipi öğrenci vizesi nedir?"**
- [ ] **84. Carousel · "2026/27 mali yeterlilik: yıllık 10.179,85 €"**
  - Aylık ≈ 848 € (12 aya bölününce).
  - 2025/26'da 6.947,33 € idi.
- [ ] **85. Tek görsel · "Hesapta para olması tek başına vize garantisi değildir."**
- [ ] **86. Carousel · "Vize dosyası kontrol listesi"**
  - Pasaport, onaylı ön kayıt özeti, mali yeterlilik, konaklama, sigorta.
- [ ] **87. Carousel · "Mali yeterliliği kim gösterebilir?"**
  - Öğrenci ya da aile; paranın kaynağı belgelenebilir olmalı.
- [ ] **88. Reels · "Konsolosluk randevusuna giderken çantanızda ne olmalı?"**
- [ ] **89. Carousel · "2027/28 için vize başvurusunun son günü 31 Ekim 2027"**
  - Son günü beklememenin nedenleri.
- [ ] **90. Carousel · "Vize için konaklama belgesi neden isteniyor?"**
  - Seçenekler: yurt, kira, geçici konaklama.
  - Güncel şartın konsolosluktan teyit edilmesi gerektiği notuyla.
- [ ] **91. Carousel · "Sağlık sigortası: vize için ve İtalya'ya varınca"**
- [ ] **92. Reels · "Vize dosyalarında en sık gördüğümüz 4 sorun"**
  - Eksik belge, kaynağı belirsiz para, tutarsız plan, geç başvuru.
- [ ] **93. Story · Soru kutusu: "Vizede en çok neyi merak ediyorsunuz?"**
- [ ] **94. Carousel · "Vize çıktı! İlk 30 günün planı"**
  - Bilet, ev, belge çantası; varınca 8 iş günü kuralı.

## 8. Varış ve ilk haftalar (95–108)

- [ ] **95. Carousel · "İtalya'ya vardınız: 8 iş günü içinde oturum izni"**
- [ ] **96. Carousel · "Oturum izni kiti 116,46 €: neye ödüyorsunuz?"**
  - 70,46 € harç + 30 € posta + 16 € damga pulu.
- [ ] **97. Reels · "Postanede Sportello Amico: kit nasıl alınır, nasıl doldurulur?"**
- [ ] **98. Carousel · "Codice fiscale nedir, nereden alınır?"**
  - Kira, banka ve sağlık kaydı için gerekir.
- [ ] **99. Carousel · "SSN'ye gönüllü kayıt: yılda en az 700 €"**
  - İtalyan sağlık sistemi kısaca.
- [ ] **100. Carousel · "İlk hafta kontrol listesi"**
  - Banka, telefon hattı, ulaşım kartı, sağlık kaydı.
- [ ] **101. Carousel · "Öğrenci olarak banka hesabı açmak"**
- [ ] **102. Reels · "İtalyan telefon hattı 1 dakikada"**
- [ ] **103. Carousel · "Questura randevusu: ne olur, ne götürülür?"**
- [ ] **104. Carousel · "Bavula ne koymalı? İtalya öğrenci listesi"**
  - Kış montu, priz adaptörü, belgelerin kopyaları.
- [ ] **105. Tek görsel · "Öğrenci oturum izni her yıl yenilenir."**
  - Yenileme hatırlatması.
- [ ] **106. Carousel · "Ev ararken dolandırıcılığın 6 işareti"**
  - Evi görmeden kapora istenmesi, aceleye getirme, garip ödeme yolları.
- [ ] **107. Carousel · "Kira sözleşmesinde bakılacak 5 şey"**
  - Kayıtlı sözleşme, depozito, faturalar, süre, çıkış şartı.
- [ ] **108. Reels · "Evi sizin yerinize geziyoruz."**
  - Ev Ziyareti paketi (100 €); ziyaretten kısa kesitler.

## 9. Şehirler (109–120)

- [ ] **109. Carousel · "Torino'da öğrenci olmak"**
  - İki büyük üniversite, revaklı caddeler, Alpler.
- [ ] **110. Carousel · "Torino'da aylık bütçe: 620–945 €"**
  - Sitedeki örnek bütçe tablosu.
- [ ] **111. Reels · "Torino'da ulaşım öğrenciye ücretsiz olabilir: Piemove"**
  - UniTo ve PoliTo öğrencileri, 26 yaş altı.
- [ ] **112. Carousel · "Torino'da öğrencilerin oturduğu mahalleler"**
  - San Salvario, Crocetta, Vanchiglia, Politecnico çevresi.
- [ ] **113. Carousel · "Milano: moda, finans ve tasarım"**
- [ ] **114. Carousel · "Bologna: 1088'den beri öğrenci şehri"**
- [ ] **115. Carousel · "Roma: Sapienza, Tor Vergata, Roma Tre"**
- [ ] **116. Carousel · "Padova: Galileo'nun üniversitesi, Venedik'e yarım saat"**
- [ ] **117. Carousel · "Firenze: Rönesans'ın beşiğinde mimarlık"**
- [ ] **118. Carousel · "Torino mu, Milano mu?"**
  - Bütçe, üniversiteler, şehir hayatı.
- [ ] **119. Story · Eleme anketi: "Hangi şehir?"**
  - Her gün iki şehir; kazanan bir sonraki tura kalır.
- [ ] **120. Reels · "Torino'da bir öğrencinin günü"**
  - Sabah espresso, ders, Po kıyısı, aperitivo.

## 10. Üniversiteler (121–132)

Her üniversite için aynı kalıpta bir carousel hazırlayın:
- Kapak: üniversitenin adı ve şehri
- Güçlü alanları
- Devlet mi, özel mi
- Şehrin yaşam maliyeti
- Resmî site

Bilgiler sitedeki "Üniversiteler" bölümünde.

- [ ] **121. Carousel · Politecnico di Torino**
- [ ] **122. Carousel · Università di Torino**
- [ ] **123. Carousel · Politecnico di Milano**
- [ ] **124. Carousel · Università degli Studi di Milano (La Statale)**
- [ ] **125. Carousel · Università Bocconi**
- [ ] **126. Carousel · Università di Bologna**
- [ ] **127. Carousel · Sapienza Università di Roma**
- [ ] **128. Carousel · Università di Padova**
- [ ] **129. Carousel · Università di Firenze**
- [ ] **130. Carousel · "Devlet mi, özel mi?"**
  - Harç, giriş, burs açısından farklar.
- [ ] **131. Carousel · "Sıralama her şey değil: üniversite seçerken 6 ölçüt"**
  - Program içeriği, dil, şehir, bütçe, burs, giriş şartı.
- [ ] **132. Reels · "Size uyan üniversiteyi 2 dakikada görün."**
  - Sitedeki Yol Bulucu'nun ekran kaydı.

## 11. Bölümler (133–144)

Her bölüm için şu kalıp:
- Hangi sınav istenir
- Hangi üniversiteler bu alanda güçlü
- Dikkat edilecek bir nokta

- [ ] **133. Carousel · Mühendislik**
  - TOLC-I ya da CEnT-S; bazı okullar SAT da kabul eder.
- [ ] **134. Carousel · Mimarlık**
  - Ciclo unico ve üniversiteye göre değişen giriş sınavı.
- [ ] **135. Carousel · Tasarım**
  - Portfolyo belirleyicidir.
- [ ] **136. Carousel · İşletme ve ekonomi**
  - CEnT-S, SAT ya da üniversitenin kendi testi.
- [ ] **137. Carousel · İngilizce tıp**
  - IMAT.
- [ ] **138. Carousel · İtalyanca tıp**
  - Semestre filtro.
- [ ] **139. Carousel · Sosyal ve beşeri bilimler**
  - Çoğunlukla dosya değerlendirmesi.
- [ ] **140. Carousel · Fen bilimleri**
  - Kontenjanlı programlarda sınav puanı belirler.
- [ ] **141. Carousel · Hukuk**
  - Ciclo unico; programın dilini ve içeriğini kontrol edin.
- [ ] **142. Carousel · "Yüksek lisans: lisansınız programa uyuyor mu?"**
  - Kredi ön koşulları.
- [ ] **143. Carousel · "Türkiye'de X okudum, İtalya'da Y okuyabilir miyim?"**
  - Alan değiştirmek.
- [ ] **144. Carousel · "Otomotiv ve Torino"**
  - Şehrin otomotiv geçmişi ve mühendislik öğrencisine anlamı.

## 12. Para ve bütçe (145–154)

- [ ] **145. Carousel · "İtalya'da okumanın gerçek maliyeti: 3 kalem"**
  - Harç, yaşam, tek seferlik masraflar.
- [ ] **146. Carousel · "Harcınız (katkı payı) nasıl hesaplanır?"**
  - ISEE mantığı.
- [ ] **147. Carousel · "Tek seferlik masraflar listesi"**
  - Oturum izni 116,46 €, SSN yılda en az 700 €.
  - Tercüme, apostil, uçak, depozito.
- [ ] **148. Reels · "Torino'da haftalık market alışverişi ne tutar?"**
  - Gerçek fiş ve sepet.
- [ ] **149. Carousel · "Okurken çalışmak: sınırlar ve yaygın öğrenci işleri"**
  - Haftada 20 saat.
- [ ] **150. Carousel · "Aylık bütçe şablonu"**
  - "İsteyene DM'den gönderiyoruz."
- [ ] **151. Carousel · "Öğrenci olmanın indirimleri"**
  - Yemekhane, ulaşım, müzeler.
- [ ] **152. Tek görsel · "Pahalı şehir daha iyi eğitim demek değildir."**
- [ ] **153. Carousel · "Bütçeyi euro üzerinden planlamak"**
  - Mali yeterlilik ve aylık giderler.
- [ ] **154. Story · Anket: "Aylık bütçeniz ne kadar?"**
  - Seçenekler: 700 €'ya kadar / 700–1.000 € / 1.000 € üzeri.
  - Bunlar Yol Bulucu'daki aralıklar.

## 13. İtalyanca ve sözlük (155–164)

- [ ] **155. Carousel · "Süreçte duyacağınız 10 İtalyanca kelime"**
  - Sitedeki sözlükten.
- [ ] **156. Tek görsel · Haftanın kelimesi: "Pre-iscrizione"**
- [ ] **157. Tek görsel · Haftanın kelimesi: "Bando"**
- [ ] **158. Tek görsel · Haftanın kelimesi: "Fuori sede"**
- [ ] **159. Tek görsel · "CFU: 1 kredi ≈ 25 saat çalışma"**
- [ ] **160. Reels · "Üniversitede ilk gün işinize yarayacak 5 cümle"**
- [ ] **161. Reels · "Kafede sipariş: un caffè, per favore"**
- [ ] **162. Carousel · "İtalyan üniversite jargonu"**
  - Appello, esame orale, 30 e lode.
- [ ] **163. Carousel · "İtalyan atasözleri ve Türkçe karşılıkları"**
- [ ] **164. Story serisi · "Haftanın kelimesi"**
  - Her pazartesi bir kelime, bir quiz sticker'ı.

## 14. Öğrenci hayatı ve kültür (165–174)

- [ ] **165. Reels · "Aperitivo nedir?"**
- [ ] **166. Carousel · "İtalyan kahve kültürü: bilmeniz gereken 5 kural"**
- [ ] **167. Carousel · "Sözlü sınav: İtalyan üniversitelerinin klasiği"**
- [ ] **168. Reels · "Torino'da kış: sis, Alpler, kayak"**
- [ ] **169. Reels · "Valentino Parkı ve Po kıyısı"**
- [ ] **170. Carousel · "Yalnız değilsiniz: Torino'da Türk öğrenci topluluğu"**
- [ ] **171. Carousel · "Akademik takvim: dönemler, sınav ayları, tatiller"**
- [ ] **172. Carousel · "Torino'dan trenle hafta sonu kaçamakları"**
  - Milano, Alpler, Liguria kıyısı.
- [ ] **173. Reels · "Yemekhane (mensa) deneyimi"**
- [ ] **174. Reels · "İtalya'daki ilk ayda hissedilen 5 şey"**
  - Esprili ve samimi.

## 15. Doğru bilinen yanlışlar ve sık hatalar (175–184)

- [ ] **175. Carousel · Yanlış: "İtalyanca bilmeden İtalya'da okunmaz."**
- [ ] **176. Carousel · Yanlış: "İtalya'da okumak çok pahalı."**
- [ ] **177. Carousel · Yanlış: "Burs sadece çok başarılı öğrencilere verilir."**
  - DSU'da ilk yıl ağırlıklı olarak gelire bakılır.
- [ ] **178. Carousel · Yanlış: "Mezun olmadan başvurulmaz."**
- [ ] **179. Carousel · Yanlış: "Danışmanla çalışmak kabulü garantiler."**
  - Dürüst bir post: biz neyi yaparız, neyi yapamayız.
- [ ] **180. Carousel · Hata: "Tek bir üniversiteye başvurmak"**
- [ ] **181. Carousel · Hata: "Belgeleri son aya bırakmak"**
- [ ] **182. Carousel · Hata: "Evi görmeden kapora göndermek"**
- [ ] **183. Carousel · Hata: "Burs belgesinde istenen yılı kontrol etmemek"**
- [ ] **184. Carousel · Hata: "Rakamları eski bir posttan öğrenmek"**
  - Neden her rakamın altına tarih ve kaynak yazdığımızı anlatın.

## 16. Hizmetler (185–190)

- [ ] **185. Carousel · "Okul ve Bölüm Önerisi: 150 €"**
  - Neler dahil, kime uygun.
- [ ] **186. Carousel · "Başvuru Dosyası: 200 €"**
  - Belge listesi ve tek tek kontrol.
- [ ] **187. Carousel · "Burs Başvuru Desteği: 250 €"**
  - ISEE parificato sürecinde rehberlik.
- [ ] **188. Carousel · "Hangi paket size uygun?"**
  - Evet/hayır sorularıyla basit bir karar şeması.
- [ ] **189. Reels · "Ücretsiz ön görüşmeye nasıl ulaşırsınız?"**
  - Site formu, WhatsApp, DM.
- [ ] **190. Tek görsel · "Her öğrenciye kendi takvimi, kendi dosyası ve tek bir danışman."**

## 17. Etkileşim (191–200)

- [ ] **191. Story · Soru kutusu: "İtalya hakkında her şeyi sorun."**
  - Yanıtları bir carousel'de toplayın.
- [ ] **192. Story · Anket: "Lisans mı, yüksek lisans mı?"**
- [ ] **193. Story · Quiz: "Bu İtalyanca kelime ne demek?"**
- [ ] **194. Story · "Bu mu, şu mu?"**
  - Torino/Milano, pizza/pasta, kahve/çay.
- [ ] **195. Story · Geri sayım sticker'ı**
  - Burs son tarihi ya da başvuru açılışı için.
- [ ] **196. Canlı yayın · "Ayın soru-cevabı"**
  - Ayda bir, 30 dakika.
- [ ] **197. Carousel serisi · "Takipçi sorusu"**
  - Her hafta gelen bir soruya ayrıntılı cevap.
- [ ] **198. Carousel · "Bu yolu yürüyenler"**
  - Gerçek bir öğrencinin hikâyesi, yalnızca yazılı izniyle.
  - Aynı izinle sitedeki "Öğrenci Deneyimleri" bölümüne de eklenebilir.
- [ ] **199. Carousel · "İtalya'ya başvuranların en çok sorduğu 10 soru"**
  - Sitedeki SSS'ten.
  - Yıl sonu ya da sezon başı postu.
- [ ] **200. Carousel · "Bu postu kaydedin: bütün süreç tek sayfada"**
  - Profilden varışa özet bir şema.
  - Kaydedilmeye en uygun post.

---

## Hangi ay ne paylaşılır?

Postların çoğu her zaman paylaşılabilir. Aşağıdakiler ise zamanında paylaşıldığında çok daha işe yarar.

| Dönem | Neden | Öne çıkacak fikirler |
|---|---|---|
| **Aralık – Ocak** | Liste ve belge zamanı | 22, 23, 24, 25, 27, 28, 29, 57, 59, 199 |
| **Şubat – Nisan** | Başvuru sezonu | 30, 37–50, 51–56, 64, 180, 181 |
| **Nisan – Ağustos** | Kabul, ön kayıt, vize | 31, 32, 83–94, 106, 107 |
| **Temmuz – Eylül** | Burs ve ev | 65–82, 104, 108, 110, 112 |
| **Eylül – Ekim** | Varış | 95–103, 120, 165–174 |
| **Her zaman** | Profili besleyen içerik | 1–21, 109–163, 175–200 |

## İlk 4 hafta için öneri

| Hafta | Postlar | Story |
|---|---|---|
| **14–20 Aralık 2026** | 4, 1, 7 (üçünü de sabitleyin) | 33 |
| **21–27 Aralık 2026** | 22, 109, 175 | 192 |
| **28 Aralık – 3 Ocak** | 199, 24, 11 | 191 |
| **4–10 Ocak 2027** | 27, 52, 121 | 63 |

Siteye yeni bir post eklemek isterseniz:
1. Görseli `frontend/images-src/` klasörüne koyun.
2. `npm run images` çalıştırın.
3. Görseli [content.ts](../frontend/src/content.ts) içindeki `posts.items` listesine ekleyin.
