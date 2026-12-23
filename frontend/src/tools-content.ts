// Copy and figures for the tools: Burs testi, Eduto'ya sorun, Planım, Veliler, "Danışman gerekli mi?".
// Checked 23 December 2026 against the sources linked beside each figure. Review with content.ts every year.
import type { Job } from "./planner";

/** Euro to lira for "≈ TL" amounts. ECB reference rate; not the one ISEE uses (that is iseeRules.rate). */
export const fx = { rate: 54.95, date: "23.12.2026" };
export const tl = (eur: number, step = 1000) => `${(Math.round((eur * fx.rate) / step) * step).toLocaleString("tr-TR")} TL`;
export const eur = (n: number) => `${Math.round(n).toLocaleString("tr-TR")} €`;

export type Source = { label: string; url: string };

const src = {
  edisuGuide: { label: "EDISU Piemonte: ISEE rehberi 2026/27", url: "https://www.edisu.piemonte.it/sites/default/files/schede-informative-borse-e-contributi-documenti/bando-20262027/ISEE_Guide_2026_EN.pdf" },
  edisuSteps: { label: "EDISU Piemonte: adım adım burs başvurusu 2026/27", url: "https://www.edisu.piemonte.it/sites/default/files/schede-informative-borse-e-contributi-documenti/bando-20262027/Step_by_step_Primi_anni_2026_27.pdf" },
  edisu: { label: "EDISU Piemonte: Borsa di studio", url: "https://www.edisu.piemonte.it/borse-e-contributi/benefici-economici/borsa-di-studio" },
  politoFees: { label: "Politecnico di Torino: harç yönetmeliği, Ek 2", url: "https://www.polito.it/sites/default/files/2025-10/ENG_Regolamento%20contribuz_immatricolati_post%20CDA_from25-26.pdf" },
  padovaFees: { label: "Università di Padova: harçlar", url: "https://www.unipd.it/en/tuition-fees" },
  bilkent: { label: "Bilkent Üniversitesi: öğrenim ücretleri", url: "https://w3.bilkent.edu.tr/bilkent/tuition-fees/" },
  sabanci: { label: "Sabancı Üniversitesi: 2026-2027 broşürü", url: "https://www.sabanciuniv.edu/sites/default/files/2026-07/sabanci_burslar_kontenjanlar_brosur-web.pdf" },
  circolare: { label: "Universitaly: 2026/27 genelgesi", url: "https://universitaly-private.cineca.it/uploads/universitaly-pubblico/Circolare_2026-2027_studenti_internazionali.pdf" },
  universitaly: { label: "Universitaly: Studenti stranieri", url: "https://www.universitaly.it/it/studenti-stranieri" },
  cimea: { label: "CIMEA", url: "https://www.cimea.it/" },
  cisia: { label: "CISIA: CEnT-S", url: "https://cisiaonline.it/en/news/cent-s-new-unified-cisia-english-test" },
  polizia: { label: "Polizia di Stato: Permesso per studio", url: "https://www.poliziadistato.it/articolo/225" },
  poste: { label: "Poste Italiane: Permessi di soggiorno", url: "https://www.poste.it/guida-rilascio-e-rinnovo-permesso-di-soggiorno" },
  work: { label: "AB Göç Portalı: Öğrenci, İtalya", url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/student-italy_en" },
  students: { label: "Türkiye Today (Oksijen derlemesi), Nisan 2025", url: "https://www.turkiyetoday.com/world/number-of-turkish-students-in-italy-quadruples-in-5-years-146386" },
  guide: { label: "Eduto 2027/28 başvuru rehberi", url: "/rehber" },
} satisfies Record<string, Source>;
export { src as sources };

// ---------------------------------------------------------------- Burs testi
export const quick = {
  eyebrow: "Burs Testi",
  eyebrowIt: "quattro domande",
  title: "Dört soruda",
  titleEmphasis: "burs ihtimaliniz.",
  lead: "Aralık seçmeniz yeterli, rakam yazmanız gerekmiyor. Cevaplarınız tarayıcınızdan çıkmaz.",
  questions: {
    members: { title: "Evde kaç kişi yaşıyorsunuz?", hint: "Siz, anne-babanız ve onlarla yaşayan kardeşleriniz." },
    income: { title: "Ailenizin yıllık brüt geliri ne kadar?", hint: "18 yaşını doldurmuş herkesin bir yıllık brüt gelirinin toplamı." },
    homes: { title: "Ailenizin kaç evi var?", hint: "Oturduğunuz ev için yüksek bir indirim var. Diğer evler tam sayılır." },
    savings: { title: "Bankadaki toplam birikim ne kadar?", hint: "Hesaplar, fonlar ve hisseler dahil, 31 Aralık bakiyesi." },
  },
  states: {
    uygun: { short: "Uygun görünüyor", title: "Burs eşiğinin altında görünüyorsunuz.", text: "Seçtiğiniz aralıkların en yüksek ucunda bile gelir ve varlık göstergeleri EDISU sınırlarının altında kalıyor." },
    sinirda: { short: "Sınırda", title: "Sonuç kesin rakamlara bağlı.", text: "Seçtiğiniz aralıkların bir ucu eşiğin altında, öbür ucu üstünde kalıyor. Ayrıntılı hesaplayıcı hangi tarafta olduğunuzu gösterir." },
    ustunde: { short: "Eşiğin üstünde", title: "Burs eşiğinin üstünde görünüyorsunuz.", text: "Bölgesel burs düşük bir ihtimal. Yine de devlet üniversitesi harcı burssuz da Bilkent ya da Sabancı ücretinin çok altında kalır." },
  },
  region: "Torino (EDISU Piemonte) 2026/27 ilanına göre",
  disclaimer: "Bu bir ön tahmindir, burs hakkı vermez. Kira indirimi ve kredi borcu burada sorulmaz; ayrıntılı hesapta düşülür. Burs için ders başarısı ve süresinde başvuru da gerekir.",
  // One year of tuition, the bars beside the questions
  fees: [
    { id: "bilkent", name: "Bilkent, Ankara", note: "vakıf, 2026 girişliler, KDV dahil", tl: 1_295_000, amount: "1.295.000 TL", source: src.bilkent, home: true },
    { id: "padova", name: "Università di Padova", note: "devlet, gelire göre", tl: 3000 * fx.rate, amount: "0 – 3.000 €", source: src.padovaFees },
    { id: "polito", name: "Politecnico di Torino", note: "devlet, Türk vatandaşı, 2025/26 girişliler", tl: 1544 * fx.rate, amount: "1.544 €", source: src.politoFees },
  ] as { id: string; name: string; note: string; tl: number; amount: string; source: Source; home?: boolean }[],
  feesTitle: "Bir yıllık okul ücreti",
  feesNote: "Yaşam gideri ayrıdır: Torino'da kira dahil ayda yaklaşık 700–1.030 €.",
};

// ---------------------------------------------------------------- Danışman gerekli mi?
export const compare = {
  eyebrow: "Danışman Gerekli mi?",
  eyebrowIt: "da soli o insieme",
  title: "Kendiniz de yapabilirsiniz.",
  titleEmphasis: "Yanınızda da olabiliriz.",
  lead: "Başvuru, burs ve vize adımlarının hepsi herkese açık. Araçlarımız ve rehberimiz ücretsiz. Bizi yalnızca zorlandığınız adım için seçebilirsiniz.",
  cols: ["Kendi başınıza", "Eduto ile"],
  rows: [
    { k: "Ücret", a: "0 €. Yalnızca resmi harçları ödersiniz.", b: "Yalnızca seçtiğiniz paket. Hepsinin fiyatı sitede yazılı." },
    { k: "Okul listesi", a: "Program ilanlarını (bando) tek tek okursunuz.", b: "Notunuza, bütçenize ve hedefinize göre liste çıkarırız." },
    { k: "Belgeler", a: "Sırayı Planım sayfasından takip edersiniz.", b: "Her belgeyi tek tek kontrol eder, eksikleri söyleriz." },
    { k: "Burs", a: "ISEE hesaplayıcıyla tahmin eder, başvuruyu kendiniz yaparsınız.", b: "Aile belgelerini EDISU'nun istediği biçimde birlikte hazırlarız." },
    { k: "İtalya'da", a: "Evi ilandan seçer, ilk hafta işlerini kendiniz yürütürsünüz.", b: "Torino'da evi sizin yerinize gezer, ilk haftada yanınızda oluruz." },
  ],
  askTitle: "Kiminle çalışırsanız çalışın, önce şunları sorun",
  asks: [
    { q: "Başvuru hesabı kimin e-postasıyla açılacak?", a: "Sizin olmalı. Üniversiteden gelen her mesajı önce siz görmelisiniz." },
    { q: "Ücret tam olarak neyi kapsıyor?", a: "Kapsamı ve toplamı yazılı isteyin. Resmi harçlar ayrı mı, sorun." },
    { q: "Burs ya da vize garanti mi?", a: "Kimse garanti edemez. Bursa bölge kurumu, vizeye konsolosluk karar verir." },
    { q: "Bu bilginin kaynağı ne?", a: "Tarih ve tutarlar her yıl değişir. Resmi ilanın bağlantısını isteyin." },
    { q: "CIMEA başvurusunu kim yapacak?", a: "Siz. CIMEA başvuruyu yalnızca diploma sahibinden kabul ediyor." },
  ],
};

// ---------------------------------------------------------------- Eduto'ya sorun
/** How current an answer is, shown as a label on it. */
export const freshness = {
  guncel: { label: "Güncel resmi bilgi", help: "Bu dönem için yayımlanmış resmi bir belgeye dayanıyor." },
  onceki: { label: "Son yayımlanan ilana göre", help: "2027/28 ilanı henüz çıkmadı. Tutar ve tarihler değişebilir." },
  not: { label: "Eduto'nun notu", help: "Resmi bir kural değil, genel yönlendirme." },
} as const;

export type Answer = {
  id: string;
  q: string;
  /** Extra words people use for the same question. */
  words: string;
  a: string;
  fresh: keyof typeof freshness;
  sources: Source[];
  /** Jobs from the plan (plan.stops) that this answer leads to. */
  tasks?: string[];
  link?: { label: string; href: string };
};

export const ask = {
  eyebrow: "Eduto'ya Sorun",
  eyebrowIt: "chiedi pure",
  title: "Türkçe sorun,",
  titleEmphasis: "kaynağıyla görün.",
  lead: "Sorunuzu yazın. Cevap, kontrol ettiğimiz bilgilerden gelir; yanında resmi kaynağı ve ne kadar güncel olduğu yazar.",
  placeholder: "Örn. CIMEA kaç günde çıkar?",
  starters: ["harc", "danisman", "ne-zaman", "yks", "vize-para", "veli"],
  none: "Bu sorunun kontrol edilmiş bir cevabı bizde yok. Tahmin yürütmek yerine size bir danışman yanıt versin.",
  note: "Bu bir sohbet robotu değil: hazır ve kontrol edilmiş cevaplar arasında arama yapar. Yazdıklarınız sunucumuza gönderilmez.",
  answers: [
    { id: "danisman", q: "Bir danışmanlık şirketiyle çalışmak zorunda mıyım?", words: "ajans aracı danışman şart gerekli kendim tek başıma", a: "Hayır. Başvuru, burs ve vize adımlarının tamamını kendiniz yürütebilirsiniz; hepsi herkese açık. Zor olan, belgelerin birbirini beklemesi ve tarihlerin üniversiteye göre değişmesi. Planım sayfası sırayı ücretsiz takip eder. Bizden yalnızca takıldığınız adım için destek alabilirsiniz.", fresh: "not", sources: [src.guide], tasks: ["hedef-liste"], link: { label: "Planınızı oluşturun", href: "/planim" } },
    { id: "harc", q: "İtalya'da üniversite harcı ne kadar?", words: "okul ücreti ücretler fiyat kaç para yıllık öğrenim ücreti maliyet pahalı", a: "Devlet üniversitelerinde harç üniversiteye ve gelire göre değişir. Politecnico di Torino, Türk vatandaşları için yıllık 1.544 € yayımladı (2025/26 girişliler). Università di Padova'da harç 0 ile yaklaşık 3.000 € arasında. Bocconi gibi özel üniversiteler çok daha pahalıdır.", fresh: "onceki", sources: [src.politoFees, src.padovaFees], tasks: ["hedef-butce"] },
    { id: "burs-kosul", q: "Burs almak için ne gerekir?", words: "dsu edisu bölgesel burs şart koşul kimler alabilir gelir sınır eşik isee", a: "Bölgesel bursta ilk yıl ailenin gelir ve varlık göstergelerine bakılır. EDISU Piemonte'nin (Torino) 2026/27 sınırları ISEE için 26.306,25 €, ISPE için 57.187,53 €. İkisinin de altında kalmak gerekir. Sonraki aşamada bursu korumak için ders kredisi tamamlamanız istenir.", fresh: "onceki", sources: [src.edisu, src.edisuGuide], tasks: ["burs-hesap", "burs-belge"], link: { label: "Burs testini yapın", href: "/#burs-testi" } },
    { id: "burs-tutar", q: "Burs ne kadar, neleri kapsıyor?", words: "burs miktarı tutarı kaç euro para yurt yemek nakit destek", a: "EDISU Piemonte 2026/27'de kirada kalan öğrenciye ISEE dilimine göre yılda 3.800 € ile 8.096,78 € arasında burs verdi. Burs hakkı kazananlar üniversitenin yönetmeliğine göre harçtan da muaf tutulur ya da ödediği harcı geri alır.", fresh: "onceki", sources: [src.edisu, src.edisuSteps], tasks: ["burs-basvuru"] },
    { id: "burs-tarih", q: "Burs başvurusu ne zaman yapılır?", words: "burs son tarih deadline başvuru tarihi edisu ne zaman açılıyor", a: "EDISU Piemonte'nin 2026/27 başvuruları 22 Temmuz'da açıldı ve 4 Eylül 2026 saat 12.00'de kapandı. 2027/28 tarihleri yeni ilanla açıklanacak. Üniversite kaydınız henüz tamamlanmadıysa bile bu tarihe kadar başvurmanız gerekir.", fresh: "onceki", sources: [src.edisuSteps], tasks: ["burs-basvuru"], link: { label: "Geriye doğru takvim çıkarın", href: "/planim#takvim" } },
    { id: "isee", q: "ISEE parificato nasıl hesaplanır?", words: "isee ispe hesaplama gelir varlık ev metrekare birikim formül caf", a: "Hanenin yıllık brüt geliri ile varlığının %20'si toplanır, hane büyüklüğüne göre bir ölçeğe bölünür. Türkiye'deki evler metrekaresi 500 €'dan sayılır. Torino'da hesabı, gönderdiğiniz belgelerden EDISU yapar; bazı bölgelerde anlaşmalı bir CAF'a gitmeniz gerekir.", fresh: "onceki", sources: [src.edisuGuide], tasks: ["burs-hesap"], link: { label: "ISEE hesaplayıcı", href: "/#isee" } },
    { id: "burs-belgeleri", q: "Burs için ailemden hangi belgeler istenir?", words: "aile belgesi gelir belgesi tapu banka bordro anne baba evrak", a: "Nüfus kayıt örneği, 18 yaşını doldurmuş herkesin yıllık gelir belgesi, 31 Aralık tarihli tapu kayıtları ve banka bakiyeleri. Çalışmayanlar için gelirsizlik belgesi, kiradaysanız kira sözleşmesi de gerekir. Belgeler apostillenir ve yeminli tercümesi yapılır.", fresh: "onceki", sources: [src.edisuGuide, { label: "Rehberimiz: burs belgeleri", url: "/rehber#burs" }], tasks: ["burs-belge", "burs-tercume"] },
    { id: "italyanca", q: "İtalyanca bilmem gerekir mi?", words: "italyanca dil şartı bilmiyorum ingilizce program b2 b1", a: "İngilizce programlar için hayır. İtalyanca programlarda genellikle B2 düzeyinde belge istenir. Günlük hayat ve ev bulmak için temel İtalyanca işinizi çok kolaylaştırır.", fresh: "not", sources: [src.universitaly, { label: "Rehberimiz: dil şartı", url: "/rehber#sartlar" }], tasks: ["sinav-dil"] },
    { id: "ielts", q: "IELTS kaç olmalı?", words: "ingilizce belge ielts toefl puan sertifika yeterlilik kaç almam", a: "Programların çoğu B2 düzeyi ister. Yaygın aralık IELTS 6.0–6.5 ya da TOEFL iBT 80–90. Çoğu üniversite belgenin son iki yıl içinde alınmış olmasını bekler. Kesin puan programın kendi ilanında yazar.", fresh: "not", sources: [{ label: "Rehberimiz: dil sertifikaları", url: "/rehber#sartlar" }], tasks: ["sinav-dil"] },
    { id: "yks", q: "YKS'ye girmem gerekiyor mu?", words: "yks tyt ayt lise mezunu sınav ösym puanı şart", a: "Lisans için evet. İtalya'nın İstanbul Başkonsolosluğu'nun 2026/27 yönergesi, lise diplomasının yanında o yıla ait karekodlu YKS (TYT ve AYT) sonuç belgesini istiyor. Yüksek lisansta YKS aranmaz.", fresh: "onceki", sources: [{ label: "Rehberimiz: YKS meselesi", url: "/rehber#sartlar" }], tasks: ["sinav-yks"] },
    { id: "sinav", q: "Hangi giriş sınavına gireceğim?", words: "tolc cent-s cents sat imat til arched giriş sınavı bölüm mühendislik tıp mimarlık", a: "Bölüme göre değişir. İngilizce mühendislik, ekonomi ve fen programlarında CEnT-S, İngilizce tıpta IMAT, mimarlıkta TEST ARCHED ya da üniversitenin sınavı kullanılır. Yüksek lisansta çoğunlukla dosya değerlendirilir.", fresh: "guncel", sources: [src.cisia, { label: "Rehberimiz: sınavlar", url: "/rehber#sartlar" }], tasks: ["sinav-giris"], link: { label: "Yol Bulucu'yu deneyin", href: "/#yol-bulucu" } },
    { id: "ne-zaman", q: "Hazırlığa ne zaman başlamalıyım?", words: "başlamak zaman takvim geç kaldım erken süre kaç ay önce", a: "Eylülde başlamak için 10–12 ay önce. Sınav kayıtları ve ilk başvuru turları kasım ile ocak arasında açılıyor. Belgelerde apostil, tercüme ve CIMEA birbirini beklediği için en çok zaman burada kaybedilir.", fresh: "not", sources: [{ label: "Rehberimiz: takvim", url: "/rehber#takvim" }], tasks: ["hedef-liste"], link: { label: "Son tarihten geriye sayın", href: "/planim#takvim" } },
    { id: "cimea", q: "CIMEA belgesi kaç günde çıkar, ücreti ne?", words: "cimea denklik diploma süre gün ücret fiyat dichiarazione di valore dov verification comparability", a: "Standart işlem 60 iş günü, acil işlem 30 iş günü. Belge başına 150 €, ikisi birlikte 300 €. CIMEA 21 Aralık 2026 – 17 Ocak 2027 arasında yeni başvuru almıyor. Ödemeden önce üniversitenize bu belgeyi gerçekten isteyip istemediğini sorun.", fresh: "guncel", sources: [src.cimea, { label: "Rehberimiz: CIMEA ve DV", url: "/rehber#denklik" }], tasks: ["kabul-denklik"] },
    { id: "apostil", q: "Apostil nereden alınır, sıra nasıl?", words: "apostil kaymakamlık valilik tercüme noter yeminli sıra önce", a: "Kaymakamlık ya da valilikten. Sıra önemli: önce belge, sonra apostil, sonra apostil dahil yeminli tercüme. Diplomalarda İstanbul Başkonsolosluğu noter onaylı tercümenin de ayrıca apostillenmesini istiyor.", fresh: "onceki", sources: [{ label: "Rehberimiz: apostil sırası", url: "/rehber#denklik" }], tasks: ["belge-apostil", "belge-tercume"] },
    { id: "universitaly", q: "Universitaly ön kaydı nedir?", words: "universitaly pre iscrizione preiscrizione ön kayıt portal vize öncesi", a: "AB dışından gelen öğrencilerin vizeden önce yaptığı resmi ve ücretsiz ön kayıt. Üniversite kaydı onaylamadan vize başvurusu yapılamaz. Şartlı kabul sürerken de konsolosluk dosyayı işleme almaz.", fresh: "guncel", sources: [src.universitaly, src.circolare], tasks: ["kabul-onkayit"] },
    { id: "vize-para", q: "Vize için hesapta ne kadar para olmalı?", words: "vize mali yeterlilik banka hesap teminat para göstermek bloke geçim", a: "2026/27 için yıllık 10.179,85 €. Bu para harcanmaz, geçiminizi karşılayabileceğinizi gösterir. Konsolosluk yalnızca bakiyeye değil, son altı ayın hesap dökümüne ve gelirin kaynağına da bakar.", fresh: "onceki", sources: [src.circolare], tasks: ["vize-mali"] },
    { id: "vize-tarih", q: "Vize başvurusunun son tarihi ne zaman?", words: "vize son tarih idata randevu konsolosluk süre kaç gün", a: "2027/28 için ulusal son tarih 31 Ekim 2027. Değerlendirme 90 güne kadar sürebildiği için bu tarihi beklemeyin. iDATA randevusu, Universitaly kaydınız onaylandıktan sonra gelen e-postadaki yönergeyle alınır.", fresh: "guncel", sources: [src.universitaly, { label: "Rehberimiz: vize", url: "/rehber#vize" }], tasks: ["vize-dosya"] },
    { id: "butce", q: "Ayda ne kadar paraya ihtiyacım olur?", words: "yaşam maliyeti aylık bütçe kira oda gider masraf torino milano bologna padova roma", a: "Kira dahil Torino'da yaklaşık 700–1.030 €, Padova'da 600–900 €, Bologna'da 700–950 €, Milano'da 700–1.150 €. En büyük kalem kira. İlk ay için depozito da ayırın.", fresh: "guncel", sources: [{ label: "Rehberimiz: şehir şehir maliyet", url: "/rehber#varis" }], tasks: ["hedef-butce"], link: { label: "İlk yıl bütçesini hesaplayın", href: "/veliler#butce" } },
    { id: "calisma", q: "Okurken çalışabilir miyim?", words: "çalışma izni part time yarı zamanlı iş saat para kazanmak mezuniyet sonrası", a: "Evet, haftada 20 ve yılda 1.040 saate kadar. Mezuniyetten sonra iş aramak için 9–12 aylık bir izin alabilirsiniz.", fresh: "guncel", sources: [src.work] },
    { id: "oturum", q: "Oturum izni için ne yapmalıyım?", words: "permesso di soggiorno oturma izni ikamet kit postane questura varış", a: "İtalya'ya girdikten sonra 8 iş günü içinde postaneden kit alıp başvurun. Toplam masraf 116,46 €. Postanenin verdiği makbuzu saklayın; kart çıkana kadar yasal belgenizdir.", fresh: "guncel", sources: [src.polizia, src.poste], tasks: ["varis-oturum"] },
    { id: "codice", q: "Codice fiscale nasıl alınır?", words: "codice fiscale vergi numarası italya", a: "İtalya'da Agenzia delle Entrate ofisinden pasaportla, ücretsiz. Bazı İtalyan konsoloslukları siz gitmeden de verir. Kira, banka, sağlık kaydı ve burs başvurusu için gerekir.", fresh: "guncel", sources: [{ label: "Rehberimiz: varış", url: "/rehber#varis" }], tasks: ["varis-codice"] },
    { id: "ev", q: "Evi nasıl bulurum, dolandırıcılıktan nasıl korunurum?", words: "ev kiralama oda yurt konaklama kontrat sözleşme dolandırıcı depozito", a: "Evi görmeden ya da birine gördürmeden depozito göndermeyin. Kayıtlı sözleşme isteyin: burs için kirada kaldığınızı bu sözleşme kanıtlar. Torino'da evi sizin yerinize gezebiliriz.", fresh: "not", sources: [src.edisu], tasks: ["vize-konaklama"], link: { label: "Ev ziyareti paketi", href: "/#paketler" } },
    { id: "yuksek-lisans", q: "Yüksek lisans için neler gerekiyor?", words: "master magistrale yüksek lisans belgeler transkript motivasyon cv referans portfolyo", a: "Lisans diploması ya da geçici mezuniyet belgesi, transkript, CV, motivasyon ve referans mektupları. Bölümünüze göre portfolyo ya da belirli derslerden kredi istenir. YKS aranmaz.", fresh: "not", sources: [{ label: "Rehberimiz: akademik şartlar", url: "/rehber#sartlar" }], tasks: ["belge-diploma", "basvuru-mektup"] },
    { id: "tip", q: "İtalya'da İngilizce tıp okuyabilir miyim?", words: "tıp doktor imat medicina diş hekimliği hangi üniversite", a: "Evet. Devlet üniversitelerindeki İngilizce tıp ve diş hekimliği programlarına IMAT sınavıyla girilir. Sınav yılda bir kez yapılır; kayıt ve tercihler Universitaly'dendir. UniTo, Statale, Bologna ve Sapienza'da İngilizce tıp programı var.", fresh: "guncel", sources: [src.universitaly, { label: "Rehberimiz: sınavlar", url: "/rehber#sartlar" }], tasks: ["sinav-giris"] },
    { id: "veli", q: "Veliyim. Bize düşen işler neler?", words: "veli anne baba aile ebeveyn çocuğum", a: "En çok burs ve vize dosyasında size iş düşer: gelir, tapu ve banka belgeleri. Bir de masrafı üstlendiğinizi yazan taahhütname. Başvuruların kendisini çocuğunuz kendi hesabından yapar.", fresh: "not", sources: [{ label: "Rehberimiz: burs belgeleri", url: "/rehber#burs" }], tasks: ["burs-belge"], link: { label: "Veliler sayfası", href: "/veliler" } },
  ] as Answer[],
};

// ---------------------------------------------------------------- Planım
export type Task = { id: string; text: string; tip?: string; href?: string; family?: true; only?: "lisans" | "yuksek-lisans"; burs?: true };
export type Stop = { id: string; name: string; it: string; when: string; tasks: Task[] };

export const plan = {
  eyebrow: "Planım",
  eyebrowIt: "il mio viaggio",
  title: "Türkiye'den İtalya'ya",
  titleEmphasis: "sekiz durak.",
  lead: "Seviyenizi ve döneminizi seçin, bitirdiğiniz işi işaretleyin. Hesap açmanız gerekmez: planınız bu tarayıcıda saklanır.",
  stops: [
    { id: "hedef", name: "Hedef", it: "la meta", when: "Eylül – Kasım", tasks: [
      { id: "hedef-liste", text: "Üç ile altı program seçin", tip: "Hedef, dengeli ve güvenli seçenekler karışık olsun.", href: "/#yol-bulucu" },
      { id: "hedef-ilan", text: "Her programın ilanını (bando) okuyun, son tarihleri not edin" },
      { id: "hedef-butce", text: "Aylık bütçenizi ailenizle konuşun", href: "/veliler#butce", family: true },
    ] },
    { id: "sinav", name: "Dil ve sınav", it: "gli esami", when: "Kasım – Mart", tasks: [
      { id: "sinav-dil", text: "IELTS ya da TOEFL randevusu alın", tip: "Çoğu program B2 ister; belge son iki yıldan olmalı." },
      { id: "sinav-giris", text: "Giriş sınavına kaydolun (CEnT-S, IMAT, TOLC…)", only: "lisans", href: "/rehber#sartlar" },
      { id: "sinav-yks", text: "YKS'ye başvurun", tip: "Konsolosluk o yılın sonuç belgesini istiyor.", only: "lisans" },
      { id: "sinav-gre", text: "Programınız GRE ya da GMAT istiyor mu, bakın", only: "yuksek-lisans" },
    ] },
    { id: "belge", name: "Belgeler", it: "i documenti", when: "Aralık – Şubat", tasks: [
      { id: "belge-pasaport", text: "Pasaportunuzun süresini kontrol edin" },
      { id: "belge-diploma", text: "Diploma ve transkripti alın" },
      { id: "belge-apostil", text: "Kaymakamlık ya da valilikten apostil yaptırın" },
      { id: "belge-tercume", text: "Apostil dahil yeminli tercüme yaptırın", tip: "Sıra önemli: önce apostil, sonra tercüme.", href: "/rehber#denklik" },
    ] },
    { id: "basvuru", name: "Başvuru", it: "la domanda", when: "Ocak – Nisan", tasks: [
      { id: "basvuru-hesap", text: "Üniversite portallarında kendi e-postanızla hesap açın" },
      { id: "basvuru-mektup", text: "Motivasyon mektubunu ve CV'yi bitirin" },
      { id: "basvuru-referans", text: "Referans mektuplarını isteyin", only: "yuksek-lisans" },
      { id: "basvuru-gonder", text: "Başvuruları gönderin, onay e-postalarını saklayın" },
    ] },
    { id: "kabul", name: "Kabul ve ön kayıt", it: "la pre-iscrizione", when: "Mart – Temmuz", tasks: [
      { id: "kabul-onay", text: "Kabulü onaylayın, şartlıysa eksik belgeyi tamamlayın" },
      { id: "kabul-onkayit", text: "Universitaly ön kaydını yapın", href: "https://www.universitaly.it/it/studenti-stranieri" },
      { id: "kabul-denklik", text: "Üniversite istiyorsa CIMEA ya da Dichiarazione di Valore alın", tip: "CIMEA standart süresi 60 iş günü." },
    ] },
    { id: "burs", name: "Burs", it: "la borsa di studio", when: "Mayıs – Eylül", tasks: [
      { id: "burs-hesap", text: "Tahmini ISEE'nizi hesaplayın", href: "/#isee", family: true, burs: true },
      { id: "burs-belge", text: "Ailenin gelir, tapu ve banka belgelerini toplayın", family: true, burs: true },
      { id: "burs-tercume", text: "Aile belgelerini apostilleyip tercüme ettirin", burs: true },
      { id: "burs-basvuru", text: "Bölgenin portalından burs başvurusunu gönderin", tip: "EDISU'nun 2026 son tarihi 4 Eylül'dü.", burs: true },
    ] },
    { id: "vize", name: "Vize ve ev", it: "il visto", when: "Haziran – Eylül", tasks: [
      { id: "vize-mali", text: "Mali yeterlilik belgelerini hazırlayın", tip: "2026/27 için yıllık 10.179,85 €.", family: true },
      { id: "vize-konaklama", text: "İlk haftalar için konaklama ayarlayın" },
      { id: "vize-sigorta", text: "En az 30.000 € teminatlı sağlık sigortası yaptırın" },
      { id: "vize-dosya", text: "iDATA randevusuna dosyayla gidin", href: "/rehber#vize" },
    ] },
    { id: "varis", name: "Varış", it: "benvenuti", when: "Eylül – Ekim", tasks: [
      { id: "varis-oturum", text: "8 iş günü içinde oturum izni kitini gönderin", href: "/rehber#varis" },
      { id: "varis-codice", text: "Codice fiscale alın" },
      { id: "varis-kayit", text: "Üniversiteye kesin kaydınızı tamamlayın" },
      { id: "varis-kira", text: "Kayıtlı kira sözleşmesini burs kurumuna bildirin", burs: true },
    ] },
  ] as Stop[],
};

export type Goal = { id: string; label: string; monthDay: string; dateNote: string; jobs: Job[]; note?: string };
export const planner = {
  title: "Ne zaman",
  titleEmphasis: "başlamalısınız?",
  lead: "Son tarihi seçin. Her işin en geç hangi gün başlaması gerektiğini geriye doğru hesaplayalım. Hafta sonları ve resmi tatiller sayılmaz.",
  goals: [
    { id: "burs", label: "Burs başvurusu", monthDay: "09-04", dateNote: "EDISU'nun 2026 son tarihi 4 Eylül saat 12.00'ydi. 2027 ilanı çıkınca tarihi değiştirin.", jobs: [
      { id: "topla", name: "Ailenin gelir, tapu ve banka belgelerini toplayın", where: "e-Devlet, işyeri, banka", days: 10 },
      { id: "apostil", name: "Belgeleri apostilletin", where: "Kaymakamlık ya da valilik", days: 5 },
      { id: "tercume", name: "Yeminli tercüme yaptırın", where: "Yeminli tercüman, noter", days: 7 },
      { id: "gonder", name: "Başvuruyu doldurup gönderin", where: "Burs kurumunun portalı", days: 3 },
    ] },
    { id: "denklik", label: "CIMEA belgesi", monthDay: "07-15", dateNote: "Örnek tarih. Üniversitenizin belgeyi istediği günü yazın.", note: "CIMEA'da acil işlem 30 iş günü sürer ve ek ücretlidir.", jobs: [
      { id: "diploma", name: "Diploma ve transkripti alın", where: "Okulunuz", days: 3 },
      { id: "apostil", name: "Belgeleri apostilletin", where: "Kaymakamlık ya da valilik", days: 3 },
      { id: "tercume", name: "Yeminli tercüme yaptırın", where: "Yeminli tercüman, noter", days: 5 },
      { id: "apostil2", name: "Noter onaylı tercümeyi de apostilletin", where: "Kaymakamlık ya da valilik", days: 3 },
      { id: "cimea", name: "CIMEA'ya başvurun ve sonucu bekleyin", where: "CIMEA, çevrim içi", days: 60, official: true, closed: [{ from: "2026-12-21", to: "2027-01-17", note: "CIMEA 21 Aralık – 17 Ocak arasında başvuru almıyor" }] },
    ] },
    { id: "vize", label: "Vize başvurusu", monthDay: "10-31", dateNote: "2027/28 için ulusal son tarih 31 Ekim 2027.", note: "Değerlendirme 90 güne kadar sürebilir. Derslere yetişmek için son tarihi yaza çekin.", jobs: [
      { id: "onkayit", name: "Universitaly ön kaydını yapıp üniversite onayını bekleyin", where: "Universitaly", days: 15 },
      { id: "dosya", name: "Banka, sigorta ve konaklama belgelerini toplayın", where: "Banka, sigorta şirketi", days: 10 },
      { id: "randevu", name: "Randevu yönergesini bekleyip dosyayı teslim edin", where: "iDATA", days: 15 },
    ] },
  ] as Goal[],
};

// ---------------------------------------------------------------- Veliler
export const parents = {
  eyebrow: "Veliler İçin",
  eyebrowIt: "per i genitori",
  title: "Çocuğunuz İtalya'da okumak istiyor.",
  titleEmphasis: "Size düşenler burada.",
  lead: "Ne kadar tutar, sizden hangi belgeler istenir, paranız ve çocuğunuzun hesapları nasıl güvende kalır: beş dakikada okuyun.",
  // Monthly living costs, rent included: the city table in /rehber
  cities: [
    { name: "Torino", min: 700, max: 1030 },
    { name: "Padova", min: 600, max: 900 },
    { name: "Bologna", min: 700, max: 950 },
    { name: "Milano", min: 700, max: 1150 },
  ],
  /** Tuition used by the budget: PoliTo for Turkish citizens as the lower end, Padova's ceiling as the upper. */
  tuition: { min: 1544, max: 3000 },
  /** Once: residence permit 116,46 €, visa 2.805 + 2.183 TL. Yearly: SSN health cover from 700 €. */
  once: { permit: 116.46, visaTl: 4988, health: 700 },
  costs: [
    { k: "Okul harcı", v: "1.544 – 3.000 €", note: "Yılda, devlet üniversitesi. Burs kazanan öğrenci üniversitenin yönetmeliğine göre muaf olur ya da geri alır.", source: src.politoFees },
    { k: "Yaşam", v: "600 – 1.150 €", note: "Ayda, kira dahil. Şehre göre değişir; en büyük kalem kira.", source: { label: "Rehberimiz: şehirler", url: "/rehber#varis" } },
    { k: "Vize", v: "4.988 TL", note: "2.805 TL vize harcı ve 2.183 TL iDATA ücreti.", source: { label: "Rehberimiz: iDATA ücretleri", url: "/rehber#vize" } },
    { k: "Oturum izni", v: "116,46 €", note: "İtalya'ya varınca ödenir. İzin her yıl yenilenir.", source: src.poste },
    { k: "Sağlık", v: "700 €", note: "Yılda en az, İtalyan sağlık sistemine gönüllü kayıt.", source: { label: "Rehberimiz: sağlık kaydı", url: "/rehber#varis" } },
    { k: "Hesapta gösterilecek", v: "10.179,85 €", note: "Harcanmaz. Vize için geçimi karşılayabileceğinizi gösterir.", source: src.circolare },
  ] as { k: string; v: string; note: string; source: Source }[],
  docsTitle: "Sizden istenecek belgeler",
  docs: [
    { k: "Nüfus kayıt örneği", v: "Aynı evde yaşayan herkes için. e-Devlet'ten alınır." },
    { k: "Gelir belgeleri", v: "18 yaşını doldurmuş herkesin yıllık brüt geliri. Çalışmayanlar için gelirsizlik belgesi." },
    { k: "Tapu kayıtları", v: "Metrekaresi yazan kayıtlar. Kiradaysanız kira sözleşmesi." },
    { k: "Banka bakiyeleri", v: "31 Aralık tarihli. Vize için ayrıca son altı ayın hesap dökümü." },
    { k: "Taahhütname", v: "Masrafları üstlendiğinizi yazan imzalı belge ve kimlik fotokopiniz, vize dosyası için." },
  ],
  safeTitle: "Güvende kalmak için",
  safe: [
    { k: "Hesaplar çocuğunuzda kalsın", v: "Başvurular kendi e-postasıyla açılmalı. Şifreyi kimseyle paylaşmasın." },
    { k: "Garanti sözüne inanmayın", v: "Bursu bölge kurumu, vizeyi konsolosluk verir. Kimse önceden söz veremez." },
    { k: "Evi görmeden para göndermeyin", v: "Depozitodan önce evi gezin ya da güvendiğiniz birine gezdirin." },
    { k: "Kaynağını isteyin", v: "Tarih ve tutar söyleyen herkesten resmi ilanın bağlantısını isteyin." },
  ],
  faqTitle: "Velilerin sorduğu",
  faqs: [
    { q: "Burs çıkmazsa ne olur?", a: "Harcı kendiniz ödersiniz: devlet üniversitelerinde yılda yaklaşık 1.544–3.000 €. Bilkent'in 2026 ücreti 1.295.000 TL. Bütçeyi baştan burssuz hesaplamanızı, bursu ek destek saymanızı öneririz. Burs ödemesi de okul başladıktan aylar sonra gelir." },
    { q: "Çocuğum orada yalnız mı kalacak?", a: "Yalnızca Politecnico di Torino'da 2024/25'te 1.790 Türk öğrenci okuyordu. Ofisimiz de Torino'da; ev ziyareti ve ilk hafta işlerinde yanında olabiliriz." },
    { q: "Başvuruyu siz mi yapıyorsunuz?", a: "Birlikte yapıyoruz. Belgeleri kontrol ediyor, portalı doldururken yanında oluyoruz. CIMEA gibi bazı başvuruları yalnızca öğrencinin kendisi yapabilir." },
    { q: "Gelir bilgilerimiz ne oluyor?", a: "Sitedeki hesaplayıcılar tarayıcınızda çalışır; gelir ve birikim bilgisi bize gelmez. Belgeleri yalnızca burs ya da vize paketi alırsanız, sizin gönderdiğiniz kadarıyla görürüz." },
    { q: "Danışmanlık ne kadar tutar?", a: "Paketler 80 ile 250 € arasında ve ayrı ayrı alınır. Fiyatların hepsi sitede yazılı. İlk görüşme ücretsizdir, siz de katılabilirsiniz." },
  ],
};

/** Turkish students per university, 2024/25 (cities section). */
export const turkishStudents: Record<string, { n: number; at: string }> = {
  Torino: { n: 1790, at: "Politecnico di Torino'da" },
  Bologna: { n: 635, at: "Bologna Üniversitesi'nde" },
  Padova: { n: 608, at: "Padova Üniversitesi'nde" },
  Milano: { n: 272, at: "Bocconi'de" },
};
