# Eduto: Geliştirme Listesi

Tasarım ve içerik üzerine 200 madde, rakip sitelerin incelemesinden sonra eklenenler ve Aralık 2026'daki yeni palet turu. Her maddenin durumu dürüstçe işaretlendi:

| İşaret | Anlamı | Adet |
|---|---|---|
| ✅ | Yapıldı ve `npm run qa` ile kontrol edildi | 227 |
| ⏳ | Sizin kararınızı veya bilginizi bekliyor | 8 |
| 🔜 | Önerilen sonraki adım | 57 |

Son kontrol: Aralık 2026. QA sonucu 7 görünümde (360, 390, 768, 1024, 1440, yatay telefon, %200 yakınlaştırma) ve ek sayfalarda 0 hata, 0 uyarı; axe-core erişilebilirlik taraması temiz.

## Tasarım ve tipografi

1. ✅ “Lisans & Yüksek Lisans” yanındaki çizgi yalnızca hero'da kaldı; diğer bölümlerde çizginin yerini İtalyanca italik bir yankı aldı.
2. ✅ Oklar yeniden çizildi: iki kanatlı ok, kanatlar gövdenin tam ucunda birleşiyor (3× yakınlaştırmayla kontrol edildi).
3. ✅ “Başa dön” bağlantısı aynı okun dikey hâliyle çalışıyor; sitede tek bir ok dili var.
4. ✅ Sıra numaraları (01, 02…) Jost'a alındı. Cormorant'ın eski stil rakamları “o1” gibi okunuyordu.
5. ✅ Bölüm başlıkları ekran genişliğine göre 34–58 px arasında ölçekleniyor; büyük ekranda daha dengeli.
6. ✅ Bölüm başlığı ile içerik arasındaki boşluk azaltıldı (daha yoğun sayfa).
7. ✅ Cormorant'ta şapkalı harfler (â, î) kaydığı için başlıklardaki kelimeler sadeleştirildi (resmi, olanak, hikaye).
8. ✅ Neden İtalya: dergi sayfası düzeni; görsel tam yükseklikte, maddeler 2×2.
9. ✅ Hizmetler: Romen rakamı ve ikon yuvası, daha sıkı kartlar; ikon olsun olmasın başlıklar aynı hizada.
10. ✅ Süreç: masaüstünde 3×2 ızgara, tablette 2 sütun, mobilde dikey zaman çizgisi.
11. ✅ Süreç: içinde bulunulan aya göre yalnızca tek bir adımda “Şu an” rozeti ve limon yeşili daire.
12. ✅ Şehirler: sayaç (01–03 / 06), yuvarlak ileri/geri düğmeleri, şehir adlı sayfalama çizgileri.
13. ✅ Şehir kartlarında yeşil numara etiketi.
14. ✅ Bilgi Rehberi: yapışkan görsel, numaralı sekmeler, “önceki · 02 / 05 · sonraki” sayfalama.
15. ✅ İletişim formuna İtalyan posta pulu: dişli kenar, üç renk şerit, “gratuito / Ücretsiz ön görüşme”.
16. ✅ Header'ın altında okuma ilerlemesini gösteren ince limon yeşili çizgi.
17. ✅ Footer'a motto eklendi: “Studiare in Italia, con metodo.”
18. ✅ İletişim bölümüne İtalyan atasözü ve Türkçe karşılığı: “Chi ben comincia è a metà dell'opera.”
19. ✅ Instagram gönderileri baskı kartı gibi: ince pasparto, altta hesap çubuğu ve “Aç →”.
20. ✅ Açık/koyu bölüm ritmi korundu: Instagram bölümü kâğıt tonuna alındı, iki koyu bölüm yan yana gelmiyor.
21. ✅ Hizmet ve rehber ikonları eklendi (11 ikon); Sözlük sekmesi için aynı tarzda 12. ikon çizildi.
22. 🔜 Logo işaretinin SVG sürümü: header'da her ekranda keskin görünür.
23. 🔜 Şehir kartlarında fotoğrafın üzerine gelince logo tarzında çizgi şehir illüstrasyonu.
24. 🔜 Bölüm geçişlerinde ince altın ayraç (kitap süsü). Yalnızca 1–2 yerde, abartmadan.
25. 🔜 Hero görselinin kemerine çok ince ikinci bir altın kontur (çerçeve içinde çerçeve).
26. ✅ Rakam ağırlıklı içerikler (maliyet tablosu eklenirse) için eşit genişlikli rakamlar. **Yapıldı:** Fiyat listesi ve ISEE hesaplayıcıda eşit genişlikli rakamlar kullanılıyor.
27. 🔜 Aynı tipografiyle basılabilir broşür (PDF): fuarlar ve veli görüşmeleri için.
28. 🔜 Instagram şablonları ile site için tek sayfalık marka kılavuzu (renk, font, pul, ok).
29. ✅ Markaya özel 404 sayfası (“Strada sbagliata.”); bilinmeyen adresler artık doğru 404 kodu dönüyor.
30. 🔜 Koyu bölümlerde başlıklar için çok hafif “letterpress” (kabartma baskı) etkisi denemesi.

## Doku ve küçük İtalyan detayları

31. ✅ Açık bölümlerde kâğıt dokusu: ince grain, elyaf ve lekelenme katmanları. SVG ile üretiliyor, ek dosya indirilmiyor.
32. ✅ Koyu bölümlerde ve footer'da kadife gibi ince grain.
33. ✅ Doku döşemelerindeki ek yerleri (her 600 px'te görünen dikey çizgiler) giderildi; doku tahta değil, kâğıt gibi duruyor.
34. ✅ Form kartında da kâğıt dokusu.
35. ✅ Her bölüm etiketinin yanında İtalyanca italik yankı: perché l'Italia, i servizi, il percorso, le città, la guida…
36. ✅ İtalyanca metinlerde `lang="it"`: büyük harfe çevrilince “i” harfi Türkçe “İ”ye dönmüyor.
37. ✅ Fotoğraf altyazıları İtalyanca (ör. “Biblioteca universitaria”).
38. ✅ Üç renk çizgisi yalnızca birkaç noktada (iletişim, footer, pul); bayrak renkleri abartılmadı.
39. 🔜 Pul motifini Instagram şablonlarında da kullanmak; site ile hesap aynı dili konuşur.
40. ✅ Yüksek kontrast modunda kâğıt ve kadife dokular otomatik kapanıyor.
41. 🔜 Form gönderildiğinde mühürlü zarf görselli “Başvurunuz alındı” ekranı.
42. ✅ Her şehir kartına o şehre özgü tek bir İtalyanca kelime (portici, Duomo, le due torri…). **Yapıldı:** Her şehir kartında o şehre özgü bir İtalyanca kelime var: i portici, la Madonnina, le due torri, i sampietrini, il Bo, il Cupolone.
43. ✅ Footer'da ofis adresi, e-posta ve WhatsApp satırı.
44. 🔜 Rehberde kenar notu (marginalia) tarzında kısa ipuçları.
45. ✅ Mevsime göre değişen küçük detay: başvuru döneminde hero etiketinde “Başvurular açık”. **Yapıldı:** Hero'da kasım–haziran arasında "2027/28 başvuru dönemi" etiketi çıkıyor; yıl kendiliğinden ilerliyor (content.ts → applicationSeason).

## İçerik

46. ✅ Bilgi Rehberi: 5 konu (Başvuru, Vize, Burs, Varış, Çalışma), özgün metin ve her konuda resmi kaynak linki.
47. ✅ Danışmanlık sitelerinden metin kopyalanmadı (telif ve Google'ın kopya içerik cezası). Bilgiler resmi kaynaklardan doğrulanıp yeniden yazıldı.
48. ✅ Rehberde “Son güncelleme: Aralık 2026” etiketi.
49. ✅ Vize başvurusu son tarihi rehberde: 2027/28 için 31 Ekim 2027.
50. ✅ 2026/27 mali yeterlilik tutarı güncellendi: yılda 10.179,85 € (≈ 848 €/ay).
51. ✅ EDISU Piemonte ISEE / ISPE eşikleri ve yaklaşık burs tutarı.
52. ✅ Oturum izni (8 iş günü içinde, ≈ 116 €) ve SSN sağlık sigortası (yılda en az 700 €).
53. ✅ Okurken çalışma: haftada 20 saat, yılda 1.040 saat.
54. ✅ Şehir kartlarında bölgesel burs kurumu (EDISU Piemonte, ER.GO, DiSCo Lazio, ESU Padova, DSU Toscana).
55. ✅ SSS'ye eklendi: “Ön görüşme ücretli mi?” ve “Hangi bölümler için destek veriyorsunuz?”.
56. ✅ “Ücretsiz ön görüşme” mesajı Instagram gönderinizle aynı: hero, butonlar, pul, mobil bar.
57. ✅ İletişimde “Sonra ne olur?”: 3 adım (formu gönderin → profilinizi inceleriz → ücretsiz ön görüşme).
58. ✅ Instagram bölümü: örnek 3 gönderiniz (7, 8, 9 numaralı görseller).
59. ✅ Paketler ve fiyatlar sitede: “il listino” fiyat listesi (5 paket + ücretsiz ön görüşme); “Bu paketle başlayalım” formda paketi seçili getiriyor.
60. ⏳ Ekip / kurucu bilgileri. “Biz kimiz” bölümü hazır: `content.ts` → `about.people` doldurulunca kendiliğinden görünür.
61. ✅ Ofis adresi (Via Camerana 8, Torino) iletişim bölümünde, footer'da ve Google için yapılandırılmış veride; harita linkiyle.
62. ✅ WhatsApp (+39 344 727 3155) ve e-posta (eduto0682@gmail.com) eklendi; mobil alt barda WhatsApp düğmesi.
63. ⏳ Öğrenci yorumları: yalnızca gerçek ve izinli olanlar. Uydurma yorum eklenmedi, eklenmemeli.
64. ⏳ Kabul alınan üniversiteler ve sonuç sayıları (gerçek veriler varsa).
65. ⏳ KVKK ve GDPR aydınlatma metni yazıldı (/kvkk) ve forma bağlandı. Yayından önce bir hukukçuya kontrol ettirilmeli (saklama süresi: 2 yıl varsayıldı).
66. ✅ Gizlilik bilgisi KVKK sayfasında; sitede reklam veya takip çerezi kullanılmadığı açıkça yazıyor. Footer'da link var.
67. ✅ Rehbere “Torino” sekmesi: kaynaklı örnek aylık bütçe tablosu (≈ 620–945 €), ulaşım (GTT, Piemove), konaklama, yemek, iklim. Diğer şehirler sonraki adım.
68. ✅ Sınavlar: TOLC, CEnT-S, IMAT ve semestre filtro sözlükte; Üniversiteler bölümünde alana göre “genellikle istenen sınav” notu.
69. ✅ Yüksek lisans için not ortalaması ve ders eşleşmesi (CFU) açıklaması. **Yapıldı:** Yüksek lisans sekmesinde asgari kredi (1 CFU = 1 AKTS, ör. matematik ve fizik) ve not ortalaması maddeleri var.
70. ✅ Dichiarazione di Valore ile CIMEA arasındaki fark, tek ekranda. **Yapıldı:** SSS'ye "Dichiarazione di Valore mı, CIMEA belgesi mi?" sorusu eklendi.
71. ✅ Codice fiscale nasıl alınır: adım adım. **Yapıldı:** Sözlükte codice fiscale'nin nereden alındığı yazıyor (Agenzia delle Entrate, bazı konsolosluklar).
72. ✅ Konaklama: yurt, ev arkadaşlığı, sözleşme türleri (contratto transitorio, 4+4). **Yapıldı:** Sözlüğe kira sözleşmesi türleri eklendi: contratto per studenti (6–36 ay), transitorio (1–18 ay), 4+4 ve 3+2.
73. 🔜 Bölüm sayfaları: Mimarlık, Mühendislik, İşletme, Tıp.
74. 🔜 Şehir sayfaları: “Torino'da okumak”, “Milano'da okumak”…
75. 🔜 Veliler için bölüm: güvenlik, bütçe, süreç boyunca iletişim.
76. ✅ Başvuru takvimi takvime eklenebilir dosya (.ics) olarak iniyor: “Süreç” bölümünde önümüzdeki iki Eylül dönemi için birer düğme var; her adımın başladığı gün sabah 9'da hatırlatma çıkar. Geçmiş adımlar dosyaya konmaz. PDF sürümü henüz yok.
77. ✅ “Yol Bulucu”: 4 soruluk mini test (seviye, alan, İngilizce, bütçe); sonuçta uygun üniversiteler, kontrol listesi, önerilen paket; cevaplar forma kendiliğinden yazılır.
78. ✅ Yaklaşık burs hesaplayıcı (ISEE tahmini), açık bir uyarı notuyla. **Yapıldı:** ISEE hesaplayıcı eklendi (EDISU Piemonte 2026/27 ilanı, DPCM 159/2013), açık uyarı notuyla.
79. ✅ Rehbere 16 terimlik “Sözlük” sekmesi eklendi: pre-iscrizione, Dichiarazione di Valore, CIMEA, CFU, ISEE parificato, codice fiscale…
80. 🔜 “Notlar” bölümü: Instagram gönderilerinin uzun, aranabilir sürümleri.

## Bilgi doğruluğu ve güncellik

81. ✅ Rehberdeki her konunun altında “Kaynak” linkleri.
82. ✅ Rakamlar “yaklaşık” ve “üniversiteye göre değişir” notlarıyla veriliyor.
83. ✅ README'ye yıllık güncelleme notu eklendi.
84. ✅ Mezuniyet sonrası iş arama izni doğrulandı ve düzeltildi: “12 ay” değil, 9–12 ay (TUI md. 39-bis.1, kaynak linki eklendi).
85. ✅ Oturum izni masrafı doğrulandı: 70,46 € harç + 30 € posta + 16 € pul = 116,46 € (Politecnico di Milano ve Poste kaynakları eklendi).
86. 🔜 Her rakamın yanında küçük bir kaynak tarihi (ör. “2026/27 genelgesi”).
87. 🔜 Bakanlık genelgesi yayınlandığında (genellikle bahar) vize ve mali yeterlilik rakamlarını güncellemek.
88. 🔜 Burs ilanları (bando) yayınlandığında (genellikle yaz) eşikleri güncellemek.
89. ✅ İçerikte tarih alanı tutup 12 aydan eski bilgi kalırsa QA'nın uyarı vermesi. **Yapıldı:** `npm run qa` artık rehber 12 aydan, ISEE kuru 20 aydan eskiyse uyarı veriyor.
90. 🔜 Türkiye'deki İtalyan konsoloslukları ve randevu süreci, resmi linklerle.
91. 🔜 Apostil ve yeminli tercüme: Türkiye'de nerede, ne kadar sürede.
92. 🔜 Türkiye'ye dönüşte YÖK denkliği: öğrencilerin sık sorduğu bir konu.
93. 🔜 Erkek öğrenciler için askerlik tecili notu, resmi kaynakla.
94. 🔜 Sağlık sigortası seçenekleri: SSN ve özel sigorta karşılaştırması.
95. 🔜 İtalya'da banka hesabı ve para transferi için pratik not.

## Mobil

96. ✅ 360, 390, 768, 1024 ve 1440 px genişliklerde otomatik kontrol: yatay taşma yok.
97. ✅ Alt sabit bar: “Instagram DM” ve “Ücretsiz Görüşme”. İletişim bölümüne ve footer'a gelince gizleniyor.
98. ✅ Mobil menü tam ekran ve numaralı. Header'ın bulanıklık efekti yüzünden menünün görünmemesi düzeltildi.
99. ✅ Rehber sekmeleri mobilde yatay kaydırılabiliyor; sayfayı taşırma hatası giderildi.
100. ✅ Şehirler ve Instagram gönderileri mobilde parmakla kaydırılan kartlar (scroll-snap).
101. ✅ Hero mobilde kısa üçlü özetle (I / II / III) bitiyor.
102. ✅ Dokunma hedefleri en az 44 px; şehir sayfalama çizgileri bu yüzden büyütüldü.
103. ✅ Süreç mobilde dikey zaman çizgisi olarak gösteriliyor.
104. ✅ Formda doğru klavyeler açılıyor: e-postada @ klavyesi, telefonda rakam klavyesi; otomatik doldurma etiketleri tanımlı.
105. ✅ iPhone'daki çentik ve alt çubuk için güvenli alan (safe-area) boşlukları.
106. ✅ Mobilde Instagram kartlarının altında kaçıncı gönderide olunduğunu gösteren çizgiler.
107. ✅ Kaydırmalı kartlarda ilk açılışta bir kez gösterilen küçük “kaydır” ipucu (şehirler ve gönderiler; yalnızca dokunmatik ekranda, sekme başına bir kez, “hareketi azalt” açıkken yok).
108. 🔜 Gerçek cihaz testi: iPhone SE ve orta segment bir Android. Playwright yalnızca Chrome motorunu test ediyor.
109. ✅ Telefon yatay tutulduğunda görünüm kontrolü. **Yapıldı:** QA'ya yatay telefon görünümü (844×390) eklendi; yatayda alt çubuk küçülüyor, menü iki sütun olup tek ekrana sığıyor.
110. 🔜 Mobilde formu adımlara bölmek: 1) ad ve e-posta, 2) seviye, 3) detaylar.
111. ✅ Mobil alt barda “WhatsApp” düğmesi; numara hazır mesajla açılıyor.
112. ✅ Ana ekrana eklenebilir: web manifest ve uygulama simgesi.
113. 🔜 Mobilde hero için daha küçük (480 px) görsel boyutu.
114. 🔜 Instagram uygulamasının kendi tarayıcısında test. Ziyaretçilerin çoğu oradan gelecek.
115. ✅ Mobilde SSS cevaplarının uzunluğu gözden geçirildi: en uzun iki cevap (denklik, burs tahmini) bilgi kaybetmeden kısaltıldı; hepsi telefonda en fazla 7 satır.

## Etkileşim ve gezinme

116. ✅ Menüde bulunduğunuz bölüm işaretleniyor (scrollspy).
117. ✅ SSS'de aynı anda tek cevap açık kalıyor.
118. ✅ Programlar ve Rehber sekmeleri klavyedeki ok tuşlarıyla gezilebiliyor.
119. ✅ Bölümler ekrana girerken yumuşakça beliriyor; “hareketi azalt” tercihine uyuluyor.
120. ✅ Form: boş gönderimde Türkçe hata mesajları; sunucudan gelen hatalar da Türkçeye çevriliyor.
121. ✅ Form başarı ekranı.
122. ✅ Görsel yüklenemezse zarif bir yer tutucu gösteriliyor, kırık resim simgesi çıkmıyor.
123. ✅ Başarı ekranında “Instagram'dan yaz” düğmesi ve takip linki.
124. ✅ Her rehber konusunun kendi linki var (#rehber-vize, #rehber-burs…); link paylaşılınca o konu açılıyor.
125. 🔜 Şehir kartına tıklayınca açılan şehir detay penceresi.
126. ✅ Şehir kaydırıcısı klavyenin sol/sağ ok, Home ve End tuşlarıyla geziliyor.
127. ✅ Yarım kalan form tarayıcıda saklanıyor; sayfa kapanırsa yazılanlar kaybolmuyor. Gönderilince siliniyor, KVKK onayı hiçbir zaman hatırlanmıyor.
128. ✅ Hedef dönem seçilince “Eylül 2027 dönemine yaklaşık 9 ay var…” notu.
129. 🔜 İleride İngilizce ve İtalyanca dil seçeneği.
130. 🔜 Ön görüşme için takvimden saat seçimi.

## Erişilebilirlik

131. ✅ Sayfada tek h1 ve düzgün başlık sırası; QA her çalıştırmada kontrol ediyor.
132. ✅ Bütün görsellerde alternatif metin; QA kontrol ediyor.
133. ✅ Sekmeler ekran okuyucular için doğru rollerle işaretli (tablist, tab, tabpanel).
134. ✅ Dekoratif öğeler ve ikonlar ekran okuyucudan gizli.
135. ✅ Form alanları etiketli; hata mesajları ilgili alana bağlı.
136. ✅ Klavye kullanıcıları için “içeriğe atla” bağlantısı.
137. ✅ Klavyeyle gezinirken odak halkası görünür.
138. ✅ Kaydırıcı düğmeleri ve sayfalama için açıklayıcı etiketler (“Sonraki şehirler”, “3 / 6: Bologna”).
139. ✅ Instagram kartlarında açıklayıcı etiket (“… (Instagram'da aç)”).
140. ✅ QA'ya axe-core eklendi: her çalıştırmada WCAG 2.1 AA (kontrast, etiketler, ARIA) 5 ekran genişliğinde ölçülüyor.
141. ✅ axe'in bulduğu kontrast sorunları düzeltildi: İtalyanca etiketler, şehir isimleri, “isteğe bağlı” notları, footer mottosu.
142. 🔜 VoiceOver ile baştan sona dinleme testi.
143. ✅ Şehir kaydırıcısında değişen aralığın ekran okuyucuya duyurulması. **Yapıldı:** Şehir sayacı (01–03 / 06) aria-live ile duyuruluyor.
144. ✅ Form gönderilince odak başarı mesajına taşınıyor (QA kontrol ediyor).
145. ✅ %200 yakınlaştırmada düzen kontrolü. **Yapıldı:** QA'ya %200 yakınlaştırma görünümü (640×450) eklendi; taşma ve erişilebilirlik testleri temiz.
146. ✅ “Hareketi azalt” açıkken tüm kaydırma animasyonlarının kapandığı QA ile doğrulanıyor: bütün bölümler kaydırmadan görünür, sürekli dönen veya yanıp sönen bir şey kalmaz.
147. ✅ Rehberdeki İtalyanca terimlere de `lang="it"` vermek; doğru telaffuz edilsinler. **Yapıldı:** Sözlük terimleri, şehir bölgeleri ve üniversite adları İtalyanca işaretli. Aralık 2026'da düzeltildi: Torino sekmesindeki Türkçe başlıklar (Ulaşım, Konaklama…) ve karışık dilli kaynak adları yanlışlıkla İtalyanca işaretliydi, kaldırıldı.
148. 🔜 Rakam ve birimlerin ekran okuyucuda doğal okunması (€ → avro).
149. ✅ Mobil menü açıkken klavye odağının menüde kaldığını doğrulamak. **Yapıldı:** Mobil menü açıkken sayfanın geri kalanı devre dışı (inert); Tab menüden çıkmıyor, Esc kapatıyor.
150. ✅ Erişilebilirlik beyanı sayfası. **Yapıldı:** `/erisilebilirlik` sayfası: hedef WCAG 2.2 AA, yapılanlar, test yöntemi, bilinen sınırlar ve geri bildirim yolu.

## SEO ve paylaşım

151. ✅ Asıl adres (canonical) tanımlı: https://eduto.onrender.com/
152. ✅ Open Graph ve Twitter kart etiketleri; paylaşım görseli 1200×630 ve tam adresle.
153. ✅ Kurum için yapılandırılmış veri (EducationalOrganization), Instagram bağlantısıyla.
154. ✅ SSS için yapılandırılmış veri (FAQPage); Google'da soru-cevap olarak görünebilir.
155. ✅ Meta açıklama ve tarayıcı tema rengi.
156. ✅ `robots.txt` ve `sitemap.xml` eklendi; /api/ arama motorlarına kapalı.
157. ✅ Alan adı düzeltildi: eduto.it kayıtlı bir alan adı değil (Aralık 2026 kontrolü), bu yüzden paylaşım görseli ve Google adresi çalışmıyordu. Artık her yerde https://eduto.onrender.com yazıyor. Kendi alan adınızı alırsanız index.html, site.ts, robots.txt, sitemap.xml ve kvkk.html içinde değiştirin.
158. 🔜 Google Search Console ve Bing Webmaster kaydı.
159. 🔜 Google İşletme Profili (Via Camerana 8 adresiyle) açmak: haritada ve aramada görünür olmak için.
160. 🔜 “Torino'da mimarlık okumak” gibi uzun aramalar için bölüm ve şehir sayfaları.
161. 🔜 Rehber konularını ayrı adreslerde yayınlamak (şu an tek sayfa).
162. 🔜 Rehber sayfaları için Article / HowTo yapılandırılmış verisi.
163. ✅ Instagram görsellerinin alternatif metinleri gönderideki yazılarla zenginleştirildi (ör. okul ücretleri gönderisindeki bütün rakamlar ekran okuyucuda okunuyor).
164. 🔜 İngilizce veya İtalyanca sürüm eklenirse hreflang etiketleri.
165. ✅ WhatsApp önizlemesi için kare paylaşım görseli. **Yapıldı:** Yeni paylaşım görseli: önemli kısım ortadaki kare alanda, WhatsApp'ın kare kırpmasında da okunuyor (`npm run og`).
166. 🔜 Çerezsiz analitik (Plausible veya Umami): ziyaret ve form dönüşümü.
167. ✅ Instagram bio linkine kaynak etiketi (UTM); ziyaretlerin nereden geldiği ölçülür. **Yapıldı:** Instagram bio linki `?utm_source=instagram` ile verilirse formdaki "Bizi nereden duydunuz?" alanı kendiliğinden "Instagram" olur.
168. ✅ Forma “Bizi nereden duydunuz?” alanı (Instagram, Google, tavsiye, diğer); veritabanına ve CSV'ye kaydediliyor.
169. 🔜 Çok sayfalı yapıya geçilirse iç linkleme ve breadcrumb.
170. 🔜 Her yeni rehber içeriğinde sitemap tarihini güncellemek.

## Performans

171. ✅ Görseller WebP; 1600 ve 800 px iki boyut, ekrana göre doğru olanı yükleniyor.
172. ✅ Hero görseli öncelikli yükleniyor (preload).
173. ✅ Fontlar siteyle birlikte sunuluyor: Google Fonts isteği yok, Türkçe karakterler tam.
174. ✅ Dokular kod içinde SVG; ek ağ isteği yok.
175. ✅ İkon dosyası yoksa hiç istek atılmıyor.
176. ✅ Görsel boyutları önceden biliniyor; yüklenirken sayfa kaymıyor.
177. 🔜 Canlı sunucuda PageSpeed / Lighthouse ölçümü.
178. ✅ Önbellek başlıkları: sürüm etiketli dosyalar 1 yıl, görseller 1 hafta, sayfa her seferinde güncel.
179. 🔜 Cloudflare gibi bir CDN arkasında yayın.
180. 🔜 Ekran dışındaki bölümlerin çizimini ertelemek (content-visibility).

## Backend ve form

181. ✅ FastAPI ve SQLite: başvurular kaydediliyor.
182. ✅ Spam koruması: gizli tuzak alan (honeypot) ve IP başına hız sınırı.
183. ✅ Yönetici anahtarıyla JSON ve Excel'de açılan CSV dışa aktarma.
184. ✅ Olmayan dosyalar için doğru 404; sayfa adresleri ana sayfaya düşüyor.
185. ✅ Sunucu tarafında doğrulama: seviye seçenekleri sabit, KVKK onayı zorunlu.
186. ✅ Yeni başvuruda Telegram bildirimi (isteğe bağlı; `backend/.env` içine bot bilgisi girilince açılır).
187. ✅ Yönetim sayfası (/yonetim): talepleri görme, arama, seviyeye göre süzme, Excel'e indirme, silme. Anahtarla korunuyor.
188. 🔜 Başvurana otomatik “talebiniz alındı” e-postası.
189. 🔜 Günlük veritabanı yedeği. (Supabase bağlanınca: ücretsiz planda Supabase günlük yedek almaz; Table Editor'dan ya da `/yonetim`'den düzenli CSV indirin.)
190. ✅ KVKK silme talepleri için tek kayıt silme: `DELETE /api/leads/{id}` (yönetici anahtarıyla).
191. 🔜 Birden çok sunucuda çalışılırsa hız sınırını ortak bir depoda tutmak.
192. ✅ Güvenlik başlıkları: X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, HTTPS'te HSTS.
193. 🔜 `/api/health` ucunu bir izleme servisine bağlamak.
194. ✅ Kolay yayın için Docker dosyası (Render zaten bununla derliyor).
195. 🔜 İsteğe bağlı: başvuruları Google Sheets'e aktarmak.

## Test ve bakım

196. ✅ `npm run qa`: derler, sunucuyu açar, sayfayı 5 ekran genişliğinde Playwright ile test eder, ekran görüntüsü alır.
197. ✅ QA kontrolleri: konsol hataları, kırık görsel, alternatif metin, yatay taşma, tek h1, dokunma hedefleri, ekran dışına taşan öğeler.
198. ✅ Etkileşim testleri: şehir ileri, rehber ileri, SSS açma, hizmet adımları, Yol Bulucu → form, üniversite süzgeci, sabit WhatsApp düğmesi, boş form hataları, başarılı gönderim, mobil menü.
199. 🔜 QA'ya Safari (WebKit) ve Firefox motorlarını eklemek.
200. 🔜 Görsel regresyon: her değişiklikte ekran görüntülerini öncekiyle otomatik karşılaştırmak.

## Rakip incelemesinden sonra eklenenler

201. ✅ “Üniversiteler” bölümü: 9 üniversite kartı, alana göre süzme, resmi site linkleri.
202. ✅ Hizmet kartlarında açılır “Nasıl ilerliyoruz?” adımları (her hizmet için 3 adım).
203. ✅ “Neden Eduto?” şeridi: Torino'da yerinde, açık fiyat, resmi kaynaklar, taahhütsüz ilk adım; 4 yeni çizgi ikon.
204. ✅ Bilgisayarda sağ altta sabit “WhatsApp'tan yazın” düğmesi; form ve footer'da gizlenir.
205. ✅ Formda eğitim durumu, “Size nasıl ulaşalım?” ve uygun saat aralığı; yönetim sayfasında ve Telegram bildiriminde görünür.
206. ✅ SSS'ye “İngilizce yeterlilik belgesi şart mı?” ve “Vize süreci ne kadar sürer?” eklendi.
207. ⏳ “Öğrenci deneyimleri” bölümü hazır ve gizli: gerçek, izinli yorum girilince görünür.
208. 🔜 Ön görüşme için takvimden saat seçimi (Calendly benzeri).
209. 🔜 Kısa video yorumlar (öğrenci izniyle) ve blog / “Notlar” bölümü.

## Aralık 2026: yeni renk paleti ve 2. tur

210. ✅ Renk paleti Instagram şablonlarına göre değişti: koyu yeşil `#224629`, orman yeşili `#2F5D37`, limon yeşili `#B2CE56`, krem `#F8EBD1`, kırmızı `#B12F3B`. 404, KVKK, yönetim sayfaları ve manifest dahil.
211. ✅ Yeni koyu yeşil daha açık olduğu için alt bilgi ve kaynak satırlarındaki soluk yazılar koyulaştırıldı (axe kontrast testi temiz).
212. ✅ İkonlar CSS maskesiyle çiziliyor: koyu zeminde limon yeşili, krem kartlarda orman yeşili.
213. ✅ ISEE hesaplayıcı: kur alanı hem "50,48" hem "50.48" yazımını doğru okuyor.
214. ✅ ISEE hesaplayıcı: yalnızca varlık sınırı (ISPE) aşıldığında bunu açıkça söylüyor; burs aralığının alt ucu 0 ise "en fazla … €" yazıyor.
215. ✅ Form gönderildikten sonra "WhatsApp'tan da gönder" düğmesi: cevaplar hazır mesaj olarak gelir. Ücretsiz Render'da veritabanı silinebildiği için başvuru kaybolmaz.
216. ✅ Form sunucuya ulaşamazsa hata mesajının yanında aynı WhatsApp bağlantısı çıkıyor.
217. ✅ SSS'ye "Burs alıp alamayacağımı önceden öğrenebilir miyim?" eklendi; hesaplayıcıya yönlendiriyor. Google'daki soru-cevap verisine de kendiliğinden giriyor.
218. ✅ Paylaşım görseli yeni paletle ve sitenin fontlarıyla yeniden üretildi; artık Türkçe başlık da içeriyor.
219. ✅ GPT için yeni görsel promptları: yeni renkli logo amblemi ve SVG sürümü ([GORSEL-PROMPTLARI-3.md](GORSEL-PROMPTLARI-3.md)).
220. ✅ Yeni renkli (limon yeşili–krem, yazısız) logo amblemi üretildi; menü, alt bilgi, favicon, uygulama ikonu ve paylaşım görseli ondan yeniden üretiliyor (`npm run brand`).
221. ✅ Telegram bildirimi canlıda açık (22 Aralık 2026): her yeni başvuru anında mesaj olarak geliyor; gerçek bir deneme başvurusuyla görüldü.

## Aralık 2026: 3. tur

222. ✅ ISEE hesaplayıcı girilen değerleri sayfa yenilense de hatırlıyor (yalnızca o sekmede; aile geliri hassas bilgi olduğu için sekme kapanınca silinir). "Formu temizle" düğmesi eklendi.
223. ✅ Yazdırma görünümü: rehber, ISEE sonucu ve fiyat listesi kâğıtta düz koyu yazıyla çıkıyor; menü ve sabit düğmeler gizleniyor, henüz kaydırılmamış bölümler de basılıyor, kaynak linklerinin adresi yazıyor.
224. ✅ 404 sayfasında Bilgi Rehberi, ISEE hesaplayıcı, Paketler ve ön görüşmeye hızlı linkler.
225. ✅ KVKK metni güncellendi: ISEE hesaplayıcının veri göndermediği, yarım formun yalnızca tarayıcıda tutulduğu ve WhatsApp bağlantısının nasıl çalıştığı yazıyor.
226. ✅ İçerik güvenlik politikası (CSP): sayfalarda yalnızca bu sunucudan gelen kod çalışabiliyor; satır içi kodların izin özetleri sunucu açılırken otomatik hesaplanıyor.
227. ✅ QA, 404 / KVKK / erişilebilirlik / yönetim sayfalarını da açıyor: konsol hatası (CSP engeli dahil) ve axe taraması; yönetim sayfasının kodunun çalıştığını yanlış anahtarla deniyor.
228. ✅ QA, mobil menü açıkken Tab tuşunun odağı menünün arkasına kaçırmadığını kontrol ediyor.
229. ✅ Uygulama manifestine açıklama, kapsam ve kategori; sayfaya hreflang etiketleri.
230. ✅ Başarı ekranında WhatsApp düğmesi varken tekrarlanan "Instagram'dan yazın" cümlesi kaldırıldı.
231. ✅ Lisans sekmesindeki giriş sınavlarına CEnT-S eklendi.
232. ✅ Sayfalar ve `/api/health` HEAD isteğine de 200 dönüyor (önceden 405); link önizleme ve çalışma süresi izleme servisleri için. QA kontrol ediyor.

## Aralık 2026: 4. tur

233. ✅ Dokular korundu ve güçlendirildi: krem bölümlerdeki ahşap damarlı kâğıt dokusu aynen duruyor; yeni açık yeşil zeminde silikleşen koyu bölüm dokusu, açık ve koyu benek ile aynı ahşap damarlarının yeşil tonuyla eski belirginliğine getirildi. QA dokuların kaldırılmadığını kontrol ediyor.
234. ✅ SSS'deki her sorunun kendi linki var (ör. `/#sss-burs-tahmini`); link açılınca o cevap açılıp ekrana gelir. Cevabın altındaki "Bağlantıyı kopyala" linki kopyalar, telefonda paylaşım menüsünü açar. Instagram DM'lerinde cevap göndermek için.
235. ✅ Bilgi Rehberi'nde her konunun altında aynı "Bağlantıyı kopyala" düğmesi (`/#rehber-vize` gibi).
236. ✅ E-posta yazım hatası önerisi: "gmial.com", "hotmal.com", "gmail.con" gibi adreslerde "Bunu mu demek istediniz? …@gmail.com" çıkar, tıklayınca düzeltir.
237. ✅ ISEE hesaplayıcı: TL alanlarının altında avro karşılığı, m² alanlarının altında kaç avro sayıldığı görünüyor.
238. ✅ ISEE sonucunda "Sonucu yazdır ya da PDF olarak kaydet" düğmesi.
239. ✅ Kartlarda fareyi takip eden hafif ışık (hizmetler, üniversiteler, paketler); fiyat kartları üzerine gelince hafifçe kalkıp ince limon yeşili kenar alıyor. Yalnızca fare ile; dokunmatik ekranlarda yok.
240. ✅ Hero'daki "başvuru dönemi" etiketinin noktası nefes alır gibi yanıp sönüyor; "hareketi azalt" açıkken durur.
241. ✅ QA: SSS linkinin cevabı açması ve e-posta önerisi test ediliyor; nadiren takılan bir tıklama testi sağlamlaştırıldı.

## Aralık 2026: 5. tur

242. ✅ ISEE hesaplayıcı mobil menüde ("Rehber"in altında) ve alt bilgide. Masaüstü menüye sığmadığı için orada yok.
243. ✅ Paketlerde "Burs" başlığının altında "Önce ISEE'nizi hesaplayın" linki: burs hizmeti almadan önce şansını görmek isteyen için.
244. ✅ Program bulucunun sonucunda ISEE hesaplayıcıya link.
245. ✅ Fiyat listesi arama motorlarına yapılandırılmış veri (OfferCatalog) olarak da veriliyor; fiyatlar tek yerden (`content.ts`) okunuyor.
246. ✅ JavaScript kapalıysa boş sayfa yerine Eduto'nun kısa tanıtımı ile WhatsApp, e-posta ve Instagram bağlantıları görünüyor.

## Aralık 2026: 6. tur

247. ✅ Şehir kartları, gönderiler ve rehber sekmelerindeki otomatik kaydırma, “hareketi azalt” açıksa kaymadan, doğrudan yapılıyor.
248. ✅ QA, takvim düğmesinin geçerli bir .ics dosyası indirdiğini kontrol ediyor (satır uzunluğu dahil, takvim uygulamalarının kuralına göre).
249. ✅ KVKK metnine takvim dosyasının tarayıcıda oluşturulduğu ve hiçbir bilgi gönderilmediği eklendi.
250. ✅ Bütün dış linkler kontrol edildi: Politecnico di Milano'nun oturum izni ücreti sayfası kaldırılmış (404); yerine aynı ücretleri (16 + 30 + 70,46 €) yazan Padova Üniversitesi sayfası kondu.
251. ✅ `npm run links`: sitedeki bütün dış linkleri açıp kırık olanları listeleyen komut. Ayda bir çalıştırmak yeterli.
252. ✅ README'de iki kez yazılmış `npm run brand` satırı düzeltildi.

## Aralık 2026: 7. tur

253. ✅ Instagram bölümündeki yer tutucu gönderiler kaldırıldı; @_eduto'daki 4 gerçek gönderi kondu (Politecnico di Milano 2027/28 rehberi, Schengen vize rehberi, yıllık okul ücretleri, eğitim yol haritası). Görseller ekran görüntüsünden tek tek kırpıldı, Instagram'ın köşe simgeleri temizlendi. Videoya "Video" etiketi eklendi. Masaüstünde 4, tablette 2, telefonda kaydırmalı.
254. 🔜 Gönderilerin orijinal dosyalarını (Canva vb. dışa aktarım) gönderin: ekran görüntüsünden kırpılanlar 551 px genişliğinde, orijinaller daha keskin görünür. Her kartın o gönderiyi açması için gönderi linkleri de `content.ts` → `posts` → `url` alanına yazılabilir.
255. ✅ Yeni fiyat listesi: başvuru dosyası 200 € (275 €'du), burs başvuru desteği 250 € (350 €'du), yeni **Vize Başvuru Desteği 250 €** paketi (vize belge listesi ve kontrolü, randevu ve başvuru sürecinde yönlendirme, eksik ve hatalı belgeler için geri bildirim). SSS'deki ücret cevabı, formdaki paket seçimi ve Google için fiyat verisi aynı listeden güncellendi.
256. ✅ Paketler bölümü gönderilen fiyat listesi düzenine geçti: her grup tam genişlik bir kart, iki paket yan yana; tek paketli gruplarda kapsam sağda; "Ön görüşme · Ücretsiz" ayrı bir şerit, düğme sağda.
257. ✅ 2027/28 başvuru rehberi (PDF) siteye gömüldü: `/rehber` adresinde tam metin, tablolar ve kontrol listeleriyle; telefonda tablolar kart olarak okunuyor. PDF de indirilebiliyor. Bilgi Rehberi bölümünde, mobil menüde, alt bilgide, 404 sayfasında ve site haritasında linki var. QA bu sayfayı da tarıyor.
258. ✅ Vize rehberindeki aylık tutar düzeltildi: resmî genelge yalnızca yıllık 10.179,85 € yazıyor; aylık karşılık sitede 13'e bölünmüştü (≈ 783 €), rehberle aynı şekilde 12'ye bölündü (≈ 848 €).
259. ✅ Supabase (PostgreSQL) desteği: `DATABASE_URL` ayarlanınca başvurular kalıcı olarak Supabase'e yazılır ve Table Editor'da görünür; ayarlanmazsa eskisi gibi SQLite. Tabloda Row Level Security açık, Supabase'in açık API anahtarlarıyla erişilemiyor. Gerçek bir PostgreSQL üzerinde kaydetme, listeleme, CSV, silme ve yeniden başlatma denendi. `/api/health` hangi depolamanın kullanıldığını gösteriyor.
260. ✅ Supabase bağlandı (22 Aralık 2026): bağlantı adresi Render → Environment → `DATABASE_URL`'de, `/api/health` `postgres` gösteriyor. Başvurular artık yeni yayınlarda silinmiyor; Supabase → Table Editor → `leads` tablosunda görünür.
261. ✅ QA, yerelde başlattığı sunucuyu her zaman geçici bir SQLite dosyasıyla açıyor: `backend/.env`'e Supabase adresi yazılsa bile test başvuruları gerçek veritabanına gitmez.
262. ⏳ Alan adı satın almak (ör. eduto.it, eduto.com.tr veya eduto.co): ödeme gerektirdiği için sizin yapmanız gerekiyor. Alındığında Render'a bağlamak ve sitedeki bütün adresleri yeni alan adına çevirmek benim işim.

## Aralık 2026: 8. tur (ISEE hesabı)

263. ✅ ISEE hesabı EDISU Piemonte'nin 2026/27 ISEE rehberindeki adımlara geçirildi. Birikimdeki 6.000 € ve oturulan evdeki 52.500 € indirim artık "belki" değil, hesabın parçası; bu yüzden sonuç geniş bir aralık olmaktan çıktı.
264. ✅ 13. maaş kuralı eklendi: gelir belgesi 12 maaş gösteriyorsa ya da ikramiyeleri açıkça yazmıyorsa EDISU bir maaş ekliyor (maaş gelirine yaklaşık %8,3). Hesaplayıcı bunu soruyor; "Emin değilim" seçilirse iki ihtimal birlikte gösteriliyor.
265. ✅ Gelir ikiye ayrıldı: maaş/emekli ve diğer (serbest meslek, kira, faiz, devlet desteği). 13. maaş yalnızca ilkine eklenir.
266. ✅ "Eşiğe kalan pay" satırı: eşiğe ne kadar brüt gelir kaldığını (ya da eşiğin ne kadar aşıldığını) TL olarak yazar.
267. ✅ "Hesabın ayrıntısı" tablosu her adımı gösteriyor: ISR, ISP, %20 pay, ölçek, sonuç.
268. ✅ EDISU rehberinde yazmayan ek indirimler (3+ çocuk, çalışan ebeveyn, engelli üye, kişi başı birikim payı) sonuca katılmıyor; uygulanırsa ISEE'nin nereye inebileceği ayrıca not ediliyor.
269. ✅ `npm run test:isee`: 6 elle çözülmüş örnek, ayrıca yazılmış ikinci bir hesapla 20.000 rastgele aile karşılaştırması. `npm run qa` içinde de çalışıyor.
270. ✅ Metinler düzeltildi: Torino'da ISEE parificato'yu öğrencinin CAF'tan alması gerekmiyor, EDISU gönderilen belgelerden hesaplıyor. `/rehber` sayfasına EDISU'nun AB dışı öğrencilerden 2025 gelirini istediği eklendi. Politecnico di Torino'nun, ailesinin İtalya'da geliri ve varlığı olmayan AB dışı öğrencilerden harç indirimi başvurusu almadığı da yazıldı.
271. ✅ Sonuç kartındaki "Sonucu yazdır ya da PDF olarak kaydet" düğmesi koyu zeminde koyu yeşildi ve okunmuyordu; açık yeşile çevrildi, QA artık bunu kontrol ediyor.
272. ✅ QA ekranları sırayla değil, dörder dörder tarıyor; kontroller aynı, süre daha kısa.
273. 🔜 EDISU'dan sonucu gelen öğrencilerin (izinle, isimsiz) belge rakamları ve resmî ISEE'si: hesaplayıcıyı gerçek sonuçlarla karşılaştırmak için en değerli veri. 10–20 örnek yeter.
274. 🔜 PDF rehberin 4. bölümünde 2026/27 için "2024 yılı geliri" yazıyor; EDISU Piemonte için doğrusu 2025. PDF'in kaynağı sizde olduğu için yalnızca web sayfasına not eklendi.

## Aralık 2026: 9. tur (Supabase sonrası)

275. ✅ Veritabanına ulaşılamasa bile site açılıyor. Önceden, uyuyan site uyanırken Supabase kapalıysa hiç açılmazdı. Form bu durumda cevapların durduğunu söylüyor ve WhatsApp'tan göndermeyi öneriyor; veritabanı dönünce kendiliğinden düzeliyor. Gerçek bir PostgreSQL kapatılıp açılarak denendi.
276. ✅ `/api/health/db`: veritabanının gerçekten cevap verip vermediğini gösterir (200 ya da 503). Hata kayıtlarına bağlantı adresi ve şifre yazılmıyor.
277. ✅ Supabase ücretsiz projeleri az kullanılınca durdurduğu için GitHub günde 3 kez veritabanını kontrol ediyor; sorun olursa e-posta gelir.
278. ✅ `ADMIN_TOKEN` Render'da tanımlandı, `/yonetim` canlıda açık. Sayfadaki açıklama artık anahtarın Render'da nerede olduğunu söylüyor.
279. ✅ KVKK metnine, yeni başvuruların Telegram bildirimi olarak da iletildiği eklendi (hukukçu kontrolü hâlâ öneriliyor, madde 65).

## Aralık 2026: 10. tur (HeyAdmit incelemesi)

heyadmit.com'un herkese açık sayfaları incelendi. Özellikler kendi metnimiz, tasarımımız ve doğrulanmış rakamlarımızla yeniden kuruldu; metin, görsel ya da kod kopyalanmadı.

280. ✅ Burs Testi: 4 soruluk ön tahmin, bir yıllık ücret karşılaştırması, paylaşım kartı ve veli bağlantısı.
281. ✅ Planım (`/planim`): kişisel iş listesi, ilerleme, başka cihaza taşıma, yazdırma. Hesap ve şifre gerekmez.
282. ✅ Geriye doğru takvim: hafta sonu, resmi tatil ve CIMEA'nın 21 Aralık – 17 Ocak kapanışı hesaba katılır.
283. ✅ Veliler (`/veliler`): ilk yıl bütçesi, masraflar, belgeler, güvenlik, sorular.
284. ✅ Eduto'ya Sorun: kaynaklı ve güncellik etiketli 25 cevap; bilmediğine cevap uydurmaz.
285. ✅ Danışman Gerekli mi?: dürüst karşılaştırma ve danışmana sorulacak 5 soru.
286. ✅ Tıklanabilir İtalya haritası ve Türk öğrenci sayıları.
287. ✅ Sözlüğe 5 terim: Apostil, Traduzione giurata, Universitaly, SAT, Matricola.
288. ✅ Kullanım koşulları ve görsel kaynakları sayfası (`/kosullar`); KVKK metnine yeni araçlar eklendi. Hukukçu kontrolü önerilir.
289. ✅ `npm run test:tools`: 8.640 aile, takvim, arama ve plan bağlantısı testi. QA yeni sayfaları 4 görünümde tarıyor.
290. ⏳ Yapay zekâ ile serbest sohbet (HeyAdmit'teki "Sofia" gibi): ücretli bir API anahtarı ve KVKK metninde değişiklik ister. Karar sizde.
291. ⏳ Üyelik ve giriş: öğrenci verisi saklamak, şifre sıfırlama e-postası ve ek KVKK yükümlülüğü ister. Planım şimdilik hesapsız çalışıyor.
292. 🔜 2028 dini bayram tarihleri Diyanet yayımlayınca `planner.ts`'e eklenecek.
