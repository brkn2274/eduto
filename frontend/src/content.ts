// All the site's copy. To change the text, edit this file.
// `image` fields are file names under frontend/public/images/ (see docs/GORSEL-PROMPTLARI.md).

// `inHeader: false` items are only in the mobile menu and the footer (the desktop bar has room for seven).
export const nav: { href: string; label: string; inHeader?: false }[] = [
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#burs-testi", label: "Burs Testi" },
  { href: "#yol-bulucu", label: "Yol Bulucu" },
  { href: "#paketler", label: "Paketler" },
  { href: "/planim", label: "Planım" },
  { href: "/veliler", label: "Veliler" },
  { href: "#surec", label: "Süreç", inHeader: false },
  { href: "#universiteler", label: "Üniversiteler", inHeader: false },
  { href: "#rehber", label: "Rehber", inHeader: false },
  { href: "#isee", label: "ISEE Hesaplayıcı", inHeader: false },
  { href: "#sss", label: "SSS" },
];

export const hero = {
  eyebrow: "Lisans & Yüksek Lisans",
  // Line 1, then a word that changes a few times ("mimarlık okumak", "tıp okumak"…) and settles on `rotateEnd`.
  titleStart: "İtalya'da",
  rotate: ["mimarlık", "mühendislik", "tıp", "tasarım", "ekonomi"],
  rotateEnd: "üniversite",
  rotateTail: "okumak",
  titleLines: ["bir hayal değil,"],
  titleEmphasis: "bir plan.",
  marqueeLabel: "Başvurabileceğiniz üniversitelerden bazıları",
  lead: "Üniversite seçiminden burs başvurusuna, ön kayıttan İtalya'ya varışınıza kadar her adımda birebir yanınızdayız. İlk görüşme ücretsiz.",
  image: "hero-torino",
  imageAlt: "Gün batımında Torino ve Mole Antonelliana",
  ledger: [
    { k: "I", v: "Lisans ve yüksek lisans" },
    { k: "II", v: "Ücretsiz ön görüşme" },
    { k: "III", v: "Başvurudan varışa" },
  ],
};

// "Bir dosyanın yolculuğu": an illustrative, animated example file (not a real student).
export const journey = {
  eyebrow: "Bir Dosyanın Yolculuğu",
  eyebrowIt: "il fascicolo",
  title: "Siz hazırlanın,",
  titleEmphasis: "dosyanız ilerlesin.",
  lead: "Profilden varışa bir dosya adım adım böyle ilerler. Her adımda ne yapıldığını ve sırada ne olduğunu birlikte takip ederiz.",
  note: "Temsili bir örnektir; gerçek bir öğrenciye ait değildir.",
  file: "Örnek dosya · Lisans · Mimarlık · Torino",
  steps: [
    { icon: "hizmet-profil", name: "Profil", sub: "Okul ve bölüm önerisi", month: "Eki", log: ["Profil incelendi: lise diploması, ortalama 82/100, İngilizce B2", "4 üniversite ve 6 program önerildi"] },
    { icon: "hizmet-dosya", name: "Belgeler", sub: "Apostil ve tercüme", month: "Kas", log: ["Diploma ve transkript: apostil ve yeminli tercüme", "Belge listesi eksiksiz"] },
    { icon: "hizmet-basvuru", name: "Başvuru", sub: "Üniversite portalları", month: "Şub", log: ["Motivasyon mektubu ve CV son okumadan geçti", "Politecnico di Torino başvurusu gönderildi"] },
    { icon: "hizmet-burs", name: "Burs", sub: "DSU · ISEE", month: "Tem", log: ["ISEE parificato için aile belgeleri toplandı", "EDISU Piemonte burs başvurusu tamamlandı"] },
    { icon: "hizmet-vize", name: "Vize", sub: "Ön kayıt ve randevu", month: "Ağu", log: ["Universitaly ön kaydı onaylandı", "Vize randevusu için dosya hazır"] },
    { icon: "hizmet-varis", name: "Varış", sub: "Ev ve ilk hafta", month: "Eyl", log: ["Ev ziyareti yapıldı, kira sözleşmesi kontrol edildi", "Benvenuto a Torino."] },
  ],
};

export const reasons = {
  eyebrow: "Neden İtalya",
  eyebrowIt: "perché l'Italia",
  title: "Dokuz asırlık bir akademik gelenek,",
  titleEmphasis: "Avrupa'nın kalbinde bir gelecek.",
  image: "italy-library",
  imageAlt: "Tarihi bir İtalyan üniversite kütüphanesi",
  items: [
    {
      title: "Köklü üniversiteler",
      text: "Batı dünyasının en eski üniversitesi 1088'de Bologna'da kuruldu. Bugün Politecnico'lardan Sapienza'ya, uluslararası sıralamalarda yer alan pek çok kurum sizi bekliyor.",
    },
    {
      title: "Ulaşılabilir maliyet",
      text: "Devlet üniversitelerinde katkı payı aile gelirine göre belirlenir. Avrupa'nın birçok ülkesine kıyasla çok daha ulaşılabilir bir eğitim mümkün.",
    },
    {
      title: "Güçlü burs olanakları",
      text: "Bölgesel DSU bursları; harç muafiyeti, nakit destek, yurt ve yemek hakkını bir arada sunabilir.",
    },
    {
      title: "İngilizce programlar",
      text: "Yüzlerce lisans ve yüksek lisans programı tamamen İngilizce. İtalyanca ise şehrin size vereceği en güzel hediye olur.",
    },
  ],
};

export const services = {
  eyebrow: "Hizmetlerimiz",
  eyebrowIt: "i servizi",
  title: "Her adımı sizin için",
  titleEmphasis: "düşünülmüş bir süreç.",
  lead: "Dosyanızı bir şablona sığdırmıyoruz. Hedeflerinize, bütçenize ve takviminize göre size özel bir yol haritası çiziyoruz.",
  promisesTitle: "Neden Eduto?",
  promisesTitleIt: "perché noi",
  promises: [
    { icon: "neden-torino", title: "Torino'da, yerinde", text: "Ofisimiz Torino'da. Evinizi gezmekten ilk haftaki resmi işlere kadar İtalya'da da yanınızdayız." },
    { icon: "neden-fiyat", title: "Açık fiyat", text: "Bütün paketlerin fiyatı ve kapsamı sitede yazılı. Sürpriz ücret yok." },
    { icon: "neden-kaynak", title: "Resmi kaynaklar", text: "Rakamları ve tarihleri her yıl resmi kaynaklardan kontrol ediyor, kaynağını paylaşıyoruz." },
    { icon: "neden-gorusme", title: "Taahhütsüz ilk adım", text: "İlk görüşme ücretsiz ve hiçbir taahhüt gerektirmez. Kararı siz verirsiniz." },
  ],
  items: [
    {
      n: "I",
      icon: "hizmet-profil",
      title: "Profil ve program seçimi",
      text: "Akademik geçmişinizi, hedeflerinizi ve bütçenizi birlikte değerlendirip size gerçekten uyan üniversite ve programları belirliyoruz.",
      tags: ["Profil analizi", "Üniversite listesi"],
      steps: ["Ücretsiz ön görüşmede hedeflerinizi ve bütçenizi dinliyoruz", "Not ortalamanızı, dil düzeyinizi ve sınav durumunuzu değerlendiriyoruz", "Hedef, dengeli ve güvenli seçeneklerden oluşan listenizi birlikte kesinleştiriyoruz"],
    },
    {
      n: "II",
      icon: "hizmet-dosya",
      title: "Başvuru dosyası",
      text: "Motivasyon mektubu, CV ve referans süreçlerinizi; gerekiyorsa portfolyonuzu jüri gözüyle birlikte hazırlıyoruz.",
      tags: ["Motivasyon mektubu", "CV", "Portfolyo"],
      steps: ["Her program için istenen belgelerin listesini çıkarıyoruz", "Motivasyon mektubu ve CV'nizi taslaktan son hale kadar birlikte yazıyoruz", "Tercüme, apostil ve denklik belgelerini tek tek kontrol ediyoruz"],
    },
    {
      n: "III",
      icon: "hizmet-basvuru",
      title: "Üniversite başvuruları",
      text: "Her üniversitenin portalını, takvimini ve şartlarını takip ediyor; sınav ve mülakatlara sizi hazırlıyoruz.",
      tags: ["Başvuru takibi", "TOLC · CEnT-S · SAT · IMAT", "Mülakat"],
      steps: ["Başvuru takvimini üniversite üniversite çıkarıyoruz", "Portallardaki başvuruları sizinle birlikte, eksiksiz dolduruyoruz", "Sınav kayıtlarını ve mülakat hazırlığını planlıyor, sonuçları takip ediyoruz"],
    },
    {
      n: "IV",
      icon: "hizmet-burs",
      title: "Burs başvuruları",
      text: "DSU bölgesel bursları ve üniversite bursları için gereken ISEE parificato belgelerini eksiksiz ve zamanında hazırlıyoruz.",
      tags: ["DSU", "ISEE parificato", "Harç muafiyeti"],
      steps: ["Gelir ve varlık belgelerinizin listesini hazırlıyoruz", "ISEE parificato belgelerini, hesabı yapan kurumun istediği biçimde hazırlıyoruz", "Bölgesel burs başvurusunu son tarihten önce tamamlıyoruz"],
    },
    {
      n: "V",
      icon: "hizmet-vize",
      title: "Ön kayıt ve vize",
      text: "Universitaly ön kaydı, diploma denkliği ve öğrenci vizesi dosyanızı konsolosluk randevusuna hazır hale getiriyoruz.",
      tags: ["Universitaly", "CIMEA", "D tipi vize"],
      steps: ["Universitaly ön kaydınızı yapıyor ve onayını takip ediyoruz", "Mali yeterlilik, konaklama ve sigorta belgelerini hazırlıyoruz", "Konsolosluk randevusu öncesi dosyanızı son kez kontrol ediyoruz"],
    },
    {
      n: "VI",
      icon: "hizmet-varis",
      title: "Varış ve yerleşim",
      text: "Konaklama, codice fiscale, permesso di soggiorno ve ilk haftaların bütün işlerinde İtalya'da da yanınızdayız.",
      tags: ["Konaklama", "Codice fiscale", "Oturum izni"],
      steps: ["Ev ararken ilanları değerlendiriyor, istenirse evi yerinde geziyoruz", "Codice fiscale ve oturum izni kitini birlikte hazırlıyoruz", "Banka, telefon hattı ve sağlık kaydı gibi ilk hafta işlerinde yanınızdayız"],
    },
  ],
};

export const programs = {
  eyebrow: "Programlar",
  eyebrowIt: "i corsi di laurea",
  title: "Lisans mı, yüksek lisans mı?",
  titleEmphasis: "İki yol, tek rehber.",
  tabs: [
    {
      id: "lisans",
      label: "Lisans",
      italian: "Laurea Triennale",
      duration: "3 yıl",
      durationNote: "Tıp, hukuk ve mimarlık gibi tek döngü programlar 5–6 yıl sürer.",
      text: "Lise son sınıf öğrencileri ve mezunları için. İtalya'da lisans eğitimi üç yıl sürer; ardından yüksek lisansa doğrudan geçiş mümkündür.",
      who: "Lise son sınıf öğrencileri ve mezunlar",
      requirements: [
        "Lise diploması ve transkript (son sınıftaysanız başvuru yapılabilir)",
        "Diploma denkliği: Dichiarazione di Valore veya CIMEA belgesi",
        "Programa göre İngilizce ya da İtalyanca dil yeterliliği",
        "Bazı bölümlerde giriş sınavı: TOLC, CEnT-S, SAT veya IMAT",
        "Ön kayıt: Universitaly üzerinden",
      ],
    },
    {
      id: "yuksek-lisans",
      label: "Yüksek Lisans",
      italian: "Laurea Magistrale",
      duration: "2 yıl",
      durationNote: "Çoğu program 120 AKTS kredisi ve bir tez çalışmasıyla tamamlanır.",
      text: "Lisans mezunları ve son sınıf öğrencileri için. Uzmanlaşmak, kariyerine Avrupa'da yön vermek isteyenler için ideal.",
      who: "Lisans son sınıf öğrencileri ve mezunlar",
      requirements: [
        "Lisans diploması ve transkript (mezuniyet öncesi başvuru çoğu programda mümkün)",
        "Programın istediği alanlarda asgari kredi (1 CFU = 1 AKTS): ör. mühendislikte matematik ve fizik dersleri",
        "Not ortalaması: ön değerlendirmede bakılır, bazı programlar asgari ortalama ister",
        "IELTS / TOEFL ya da İtalyanca dil belgesi",
        "Motivasyon mektubu, CV ve referans mektupları",
        "Tasarım ve mimarlık için portfolyo; bazı programlarda GRE/GMAT veya mülakat",
      ],
    },
  ],
};

export const timeline = {
  eyebrow: "Süreç",
  eyebrowIt: "il percorso",
  title: "Bir yıl, altı adım,",
  titleEmphasis: "tek bir rehber.",
  lead: "Eylül döneminde başlamak için ideal başlangıç, 10–12 ay öncesidir. Takviminizi üniversitelerinize göre birlikte kuruyoruz.",
  note: "Tarihler üniversiteye ve programa göre değişir.",
  steps: [
    { when: "Her zaman", months: null, title: "Ön görüşme", text: "Hedeflerinizi, akademik geçmişinizi ve bütçenizi dinliyoruz. Gerçekçi bir yol haritasıyla başlıyoruz." },
    { when: "Eylül – Kasım", months: [9, 11], title: "Strateji ve üniversite listesi", text: "Hedef, dengeli ve güvenli seçeneklerden oluşan kişisel bir üniversite listesi hazırlıyoruz." },
    { when: "Ekim – Ocak", months: [10, 1], title: "Belgeler ve sınavlar", text: "Dil sınavları, tercüme, apostil ve denklik belgeleri; motivasyon mektubu ve CV'nin son hali." },
    { when: "Kasım – Nisan", months: [11, 4], title: "Başvurular", text: "Her başvuruyu takvimine göre gönderiyor, mülakat ve giriş sınavlarına birlikte hazırlanıyoruz." },
    { when: "Nisan – Ağustos", months: [4, 8], title: "Kabul, ön kayıt ve vize", text: "Kabul mektubunun ardından Universitaly ön kaydı, konsolosluk randevusu ve vize dosyası." },
    { when: "Temmuz – Eylül", months: [7, 9], title: "Burs ve varış", text: "DSU burs başvurusu, konaklama, codice fiscale ve oturum izni. Artık İtalya'dasınız." },
  ],
};

export const cities = {
  eyebrow: "Şehirler",
  eyebrowIt: "le città",
  title: "Şehrinizi seçin,",
  titleEmphasis: "gerisini birlikte planlayalım.",
  items: [
    {
      name: "Torino",
      dsu: "EDISU Piemonte",
      region: "Piemonte",
      image: "city-torino",
      word: { it: "i portici", tr: "Şehrin kilometrelerce süren revaklı kaldırımları; yağmurda bile şemsiyesiz yürünür." },
      unis: ["Politecnico di Torino", "Università di Torino"],
      text: "Logomuzdaki Mole'nin şehri. Mühendislik, otomotiv ve tasarımın sakin başkenti; yaşam maliyeti büyük şehirlere göre makul.",
    },
    {
      name: "Milano",
      dsu: "Üniversitelerin kendi DSU ofisleri",
      region: "Lombardia",
      image: "city-milano",
      word: { it: "la Madonnina", tr: "Duomo'nun tepesindeki altın Meryem heykeli, Milano'nun sembolü." },
      unis: ["Politecnico di Milano", "Università degli Studi di Milano", "Bocconi"],
      text: "Moda, finans ve tasarımın merkezi. Uluslararası bir öğrenci topluluğu ve güçlü kariyer ağları.",
    },
    {
      name: "Bologna",
      dsu: "ER.GO",
      region: "Emilia-Romagna",
      image: "city-bologna",
      word: { it: "le due torri", tr: "Asinelli ve Garisenda: şehrin simgesi iki ortaçağ kulesi." },
      unis: ["Università di Bologna"],
      text: "1088'den beri bir öğrenci şehri. Revaklar, kütüphaneler ve gece geç saate kadar süren sohbetler.",
    },
    {
      name: "Roma",
      dsu: "DiSCo Lazio",
      region: "Lazio",
      image: "city-roma",
      word: { it: "i sampietrini", tr: "Tarihi sokakları kaplayan küçük, koyu kesme taşlar." },
      unis: ["Sapienza", "Tor Vergata", "Roma Tre"],
      text: "Avrupa'nın en büyük üniversitelerinden biri, sonsuz bir açık hava müzesinin içinde.",
    },
    {
      name: "Padova",
      dsu: "ESU Padova",
      region: "Veneto",
      image: "city-padova",
      word: { it: "il Bo", tr: "Üniversitenin tarihî ana binası; adını yerinde bulunan eski bir handan alır." },
      unis: ["Università di Padova"],
      text: "1222'de kurulan, Galileo'nun ders verdiği üniversite. Venedik'e trenle yarım saat.",
    },
    {
      name: "Firenze",
      dsu: "DSU Toscana",
      region: "Toscana",
      image: "city-firenze",
      word: { it: "il Cupolone", tr: "Brunelleschi'nin Duomo kubbesi; şehrin her yerinden görünür." },
      unis: ["Università di Firenze"],
      text: "Rönesans'ın beşiğinde mimarlık, sanat ve beşerî bilimler eğitimi.",
    },
  ],
};

export type GuideTopic = {
  id: string;
  label: string;
  title: string;
  intro: string;
  facts?: { value: string; label: string }[];
  steps?: string[];
  /** Glossary entries: Italian term and its plain Turkish meaning. */
  terms?: { term: string; meaning: string }[];
  /** Sample monthly budget: one row per item, amounts as display strings. */
  budget?: { title: string; rows: { item: string; amount: string }[]; total: { item: string; amount: string } };
  note: string;
  sources: { label: string; url: string }[];
  /** Optional link to a tool elsewhere on the page. */
  cta?: { label: string; href: string };
};

// Figures were checked against official sources in December 2026. They change every
// academic year, so re-check them (links below) before each application season.
export const guide = {
  eyebrow: "Bilgi Rehberi",
  eyebrowIt: "la guida",
  title: "Bilmeniz gerekenler,",
  titleEmphasis: "resmi kaynaklardan.",
  lead: "Başvurudan oturum iznine kadar en çok sorulan konuları güncel rakamlarla özetledik. Her bilginin kaynağı altında.",
  updated: "Aralık 2026",
  // The full 2027/28 guide on its own page (frontend/rehber.html), with the PDF to download
  full: {
    href: "/rehber",
    pdf: "/rehber/eduto-italya-basvuru-rehberi-2027-2028.pdf",
    label: "2027/28 başvuru rehberinin tamamı",
    text: "Takvim, YKS ve dil şartı, giriş sınavları, apostil ve denklik, DSU bursu ve ISEE, iDATA vize dosyası, oturum izni ve şehir şehir yaşam maliyeti: hepsi tek sayfada.",
  },
  image: "scholarship-still",
  imageAlt: "Kurdeleyle bağlanmış belgeler, dolma kalem ve espresso fincanı",
  topics: [
    {
      id: "basvuru",
      label: "Başvuru",
      title: "Başvuru ve Universitaly ön kaydı",
      intro:
        "AB dışından gelen öğrenciler için süreç iki aşamalıdır: önce üniversiteye başvuru, ardından Universitaly portalında ön kayıt (pre-iscrizione). Üniversitenin onayladığı ön kayıt, vize başvurunuzun temelidir.",
      facts: [
        { value: "31 Ekim 2027", label: "2027/28 lisans ve yüksek lisans için vize başvurusu son tarihi" },
        { value: "Ücretsiz", label: "Universitaly ön kaydı resmî ve ücretsizdir" },
      ],
      steps: [
        "Üniversitenin kendi portalından başvuru ve kabul",
        "Universitaly'de ön kayıt ve üniversitenin onayı",
        "Onaylı ön kayıt özetiyle konsolosluk randevusu",
        "Diploma değerlendirmesi: Dichiarazione di Valore ya da CIMEA belgesi",
      ],
      note: "Üniversiteler programa göre daha erken son tarihler belirleyebilir.",
      sources: [{ label: "Universitaly: Studenti stranieri", url: "https://www.universitaly.it/it/studenti-stranieri" }],
    },
    {
      id: "vize",
      label: "Vize",
      title: "D tipi öğrenci vizesi",
      intro:
        "Uzun süreli (D tipi) öğrenci vizesi, İtalya'nın Türkiye'deki konsolosluklarından alınır. Dosyanın en kritik parçası, eğitim süresince geçiminizi karşılayabileceğinizi gösteren mali yeterliliktir.",
      facts: [
        { value: "10.179,85 €", label: "2026/27 için yıllık asgari mali yeterlilik" },
        { value: "≈ 848 €", label: "Aylık karşılığı (12 aya bölündüğünde)" },
      ],
      steps: [
        "Pasaport ve onaylı Universitaly ön kayıt özeti",
        "Mali yeterlilik: öğrenci ya da aile adına, kaynağı belgelenebilir",
        "Konaklama ve sağlık sigortası belgeleri",
        "Konsolosluk randevusu ve biyometrik veri",
      ],
      note: "Tutar her yıl güncellenir; 2025/26'da 6.947,33 € idi. Hesapta tutarın bulunması tek başına vize garantisi değildir.",
      sources: [
        {
          label: "Universitaly: 2026/27 genelgesi (PDF)",
          url: "https://universitaly-private.cineca.it/uploads/universitaly-pubblico/Circolare_2026-2027_studenti_internazionali.pdf",
        },
      ],
    },
    {
      id: "burs",
      label: "Burs",
      title: "DSU bölgesel bursları",
      intro:
        "Bölgesel DSU bursları aile gelir ve varlıklarına göre verilir; harç muafiyeti, nakit destek, yurt ve yemek hakkını kapsayabilir. Türkiye'den gelen öğrenciler için gelir hesabı ISEE parificato ile yapılır.",
      facts: [
        { value: "26.306 €", label: "EDISU Piemonte 2026/27 ISEE üst sınırı" },
        { value: "≈ 8.100 €", label: "Kirada kalan (fuori sede) öğrenci için yıllık azami burs" },
      ],
      steps: [
        "Türkiye'den gelir, mülk ve aile belgeleri; tercüme ve apostil",
        "ISEE parificato hesabı: Torino'da belgelerinizden EDISU yapar, bazı bölgelerde anlaşmalı CAF",
        "Bölgesel kurumun portalından başvuru (EDISU'da temmuz–eylül)",
        "Kirada kaldığınızı gösteren beyan ve kira sözleşmesi",
      ],
      note: "Rakamlar EDISU Piemonte (Torino) örneğidir; ISPE sınırı 57.187,53 €. Her bölgenin eşik ve tutarları farklıdır.",
      cta: { label: "Tahmini ISEE'nizi hesaplayın", href: "#isee" },
      sources: [
        { label: "EDISU Piemonte: Borsa di studio", url: "https://www.edisu.piemonte.it/borse-e-contributi/benefici-economici/borsa-di-studio" },
        { label: "Universitaly: Borse di studio", url: "https://www.universitaly.it/it/borse-studio" },
      ],
    },
    {
      id: "varis",
      label: "Varış",
      title: "Oturum izni ve ilk haftalar",
      intro:
        "İtalya'ya vardıktan sonra 8 iş günü içinde öğrenci oturum izni (permesso di soggiorno) başvurusu yapılmalıdır. Başvuru, postanelerdeki hazır kitle ya da Questura üzerinden yapılır.",
      facts: [
        { value: "8 iş günü", label: "Varıştan sonra oturum izni başvurusu için süre" },
        { value: "116,46 €", label: "İzin kiti: 70,46 € harç + 30 € posta + 16 € damga pulu" },
      ],
      steps: [
        "Postanedeki Sportello Amico'dan oturum izni kiti",
        "Codice fiscale (İtalyan vergi numarası)",
        "Sağlık: SSN'ye gönüllü kayıt, yıllık en az 700 €",
        "Banka hesabı, telefon hattı ve toplu taşıma kartı",
      ],
      note: "Öğrenci oturum izni en fazla bir yıllık verilir ve her yıl yenilenir.",
      sources: [
        { label: "Polizia di Stato: Permesso per studio", url: "https://www.poliziadistato.it/articolo/225" },
        { label: "Università di Padova: Oturum izni masrafı", url: "https://www.unipd.it/rinnovare-permesso-soggiorno-studenti" },
        { label: "Poste Italiane: Permessi di soggiorno", url: "https://www.poste.it/guida-rilascio-e-rinnovo-permesso-di-soggiorno" },
      ],
    },
    {
      id: "calisma",
      label: "Çalışma",
      title: "Okurken ve mezun olduktan sonra",
      intro:
        "Öğrenci oturum izni okurken yarı zamanlı çalışmaya izin verir. Mezuniyetten sonra ise iş aramak için İtalya'da kalmaya devam etmek mümkündür.",
      facts: [
        { value: "20 saat", label: "Haftalık çalışma sınırı" },
        { value: "1.040 saat", label: "Yıllık çalışma sınırı" },
      ],
      steps: [
        "İş sözleşmesi oturum izninizin süresini aşamaz",
        "Serbest çalışma da haftada 20 saatle sınırlıdır",
        "Mezuniyet sonrası 9–12 aylık iş arama ya da şirket kurma izni",
        "İş bulduğunuzda çalışma iznine geçiş",
      ],
      note: "İtalya'da lisans, yüksek lisans, master ya da doktora bitirenler, öğrenci izni sona erince 9 ile 12 ay arasında bir iş arama izni alabilir (TUI md. 39-bis.1). Haftalık sınırın üzerinde çalışmak için çalışma iznine geçmek gerekir.",
      sources: [
        {
          label: "AB Göç Portalı: Öğrenci, İtalya",
          url: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/student-italy_en",
        },
        { label: "TUI md. 39-bis.1 (iş arama izni)", url: "https://brocardi.it/testo-unico-immigrazione/titolo-v/capo-ii/art39bis1.html" },
      ],
    },
    {
      id: "torino",
      label: "Torino",
      title: "Torino'da öğrenci hayatı",
      intro:
        "Ofisimizin bulunduğu Torino; iki büyük üniversitesi, Alplere bakan revaklı caddeleri ve Milano'ya göre belirgin şekilde uygun yaşam maliyetiyle öğrenciler için İtalya'nın en dengeli şehirlerinden biri.",
      facts: [
        { value: "≈ 370 €", label: "Tek kişilik öğrenci odası için ortalama aylık kira" },
        { value: "Ücretsiz", label: "UniTo ve PoliTo öğrencilerine (26 yaş altı) Piemove ile toplu taşıma" },
      ],
      budget: {
        title: "Örnek aylık bütçe",
        rows: [
          { item: "Paylaşımlı evde oda", amount: "350–500 €" },
          { item: "Market ve yemek", amount: "180–250 €" },
          { item: "Ulaşım", amount: "0–25 €" },
          { item: "Telefon ve internet", amount: "10–20 €" },
          { item: "Kişisel harcamalar", amount: "80–150 €" },
        ],
        total: { item: "Toplam, yaklaşık", amount: "620–945 €" },
      },
      terms: [
        { term: "Ulaşım", meaning: "Tramvay, otobüs ve metro ağı GTT'nin. 26 yaş altına aylık 25 €'luk abonman var; üniversite öğrencileri Piemove ile ücretsiz yararlanabilir." },
        { term: "Konaklama", meaning: "Öğrenciler en çok San Salvario, Crocetta, Vanchiglia ve Politecnico çevresini tercih eder. Kiralamadan önce evi görmek ya da gördürmek önemlidir." },
        { term: "Yemek", meaning: "EDISU yemekhaneleri öğrencilere uygun fiyatlı; burs kazananlar için yemek hakkı bursun parçasıdır." },
        { term: "İklim", meaning: "Kışlar soğuk ve sisli, yazlar sıcak. Alplere bir saatte ulaşılır; kış montunu unutmayın." },
        { term: "Sosyal hayat", meaning: "Aperitivo kültürü, Po kıyısı, Valentino Parkı ve canlı bir Türk öğrenci topluluğu." },
      ],
      note: "Rakamlar yaklaşıktır ve kişiye göre değişir; kira için ilan fiyatları, ulaşım için GTT ve Piemonte Bölgesi esas alındı.",
      sources: [
        { label: "Piemonte Bölgesi: Piemove", url: "https://www.regione.piemonte.it/web/temi/ambiente-territorio/ambiente/aria/piemove-piemonte-viaggia-studia" },
        { label: "Telepass: GTT abonmanları", url: "https://www.telepass.com/it/privati/servizi/mezzi-pubblici/abbonamento-gtt-torino" },
        { label: "QuiFinanza: Torino kiraları", url: "https://quifinanza.it/mercato-immobiliare/affitti-torino-situazione-oggi-prezzi-medi-agevolazioni/764329/" },
      ],
    },
    {
      id: "sozluk",
      label: "Sözlük",
      title: "Süreçte duyacağınız İtalyanca terimler",
      intro: "Başvurudan oturum iznine kadar her aşamada karşınıza çıkacak kelimeler, tek cümlelik açıklamalarıyla.",
      terms: [
        { term: "Pre-iscrizione", meaning: "Universitaly portalındaki ön kayıt; vize başvurusunun temeli." },
        { term: "Dichiarazione di Valore", meaning: "İtalyan konsolosluğunun diplomanızın değerini belirttiği resmi belge." },
        { term: "CIMEA", meaning: "Diplomaların değerlendirildiği resmi merkez; çoğu üniversite DoV yerine CIMEA belgesini de kabul eder." },
        { term: "Laurea / Laurea Magistrale", meaning: "Üç yıllık lisans / iki yıllık yüksek lisans." },
        { term: "Ciclo unico", meaning: "Tıp, hukuk, mimarlık gibi 5–6 yıllık tek döngü programlar." },
        { term: "CFU", meaning: "Üniversite kredisi; 1 CFU yaklaşık 25 saatlik çalışmaya denk gelir. Lisans 180, yüksek lisans 120 CFU'dur." },
        { term: "Apostil", meaning: "Bir belgenin başka ülkede de geçerli sayılması için konan resmi onay. Türkiye'de kaymakamlık ya da valilik verir." },
        { term: "Traduzione giurata", meaning: "Yeminli tercüme. Apostilden sonra yaptırılır; çünkü apostil şerhinin de çevrilmesi gerekir." },
        { term: "Universitaly", meaning: "İtalya Üniversiteler Bakanlığı'nın portalı. AB dışından gelen öğrenciler vizeden önce ön kaydı burada yapar." },
        { term: "SAT", meaning: "Bazı İtalyan üniversitelerinin giriş sınavı yerine kabul ettiği uluslararası sınav." },
        { term: "Matricola", meaning: "Kesin kayıttan sonra aldığınız öğrenci numarası. İlk yıl öğrencisine de bu ad verilir." },
        { term: "TOLC", meaning: "CISIA'nın İtalyanca programlar için düzenlediği çevrim içi giriş sınavı." },
        { term: "CEnT-S", meaning: "2026/27'den itibaren İngilizce mühendislik, ekonomi ve fen programlarında kullanılan CISIA sınavı; İngilizce TOLC'lerin yerini aldı." },
        { term: "IMAT", meaning: "İngilizce tıp ve diş hekimliği programlarının ulusal giriş sınavı." },
        { term: "Semestre filtro", meaning: "2025'ten beri İtalyanca tıp programlarında giriş sınavının yerini alan ilk dönem; dönem sonu sınavları sıralamayı belirler." },
        { term: "DSU", meaning: "Diritto allo Studio: bölgesel burs, yurt ve yemek hizmetlerini yöneten kurumlar." },
        { term: "Bando", meaning: "Resmi ilan; burs ya da başvuru şartlarının ve tarihlerin yayımlandığı metin." },
        { term: "ISEE parificato", meaning: "Yurt dışındaki gelir ve varlıkların İtalyan ölçütüne çevrilmiş hali; burs bunun üzerinden hesaplanır." },
        { term: "CAF", meaning: "ISEE gibi hesaplamaları ücretsiz ya da düşük ücretle yapan resmi yardım merkezleri." },
        { term: "Fuori sede", meaning: "Aile evinden uzakta, kirada yaşayan öğrenci; en yüksek burs bu gruba verilir." },
        { term: "Codice fiscale", meaning: "İtalyan vergi numarası; kira, banka ve sağlık kaydı için gerekir. Pasaportla Agenzia delle Entrate ofisinden ücretsiz alınır; bazı İtalyan konsoloslukları gitmeden önce de verir." },
        { term: "Permesso di soggiorno", meaning: "Oturum izni; varıştan sonra 8 iş günü içinde başvurulur." },
        { term: "Questura", meaning: "Oturum izinlerini veren il emniyet müdürlüğü." },
        { term: "Sportello Amico", meaning: "Oturum izni kitinin teslim edildiği postane gişesi." },
        { term: "Contratto per studenti", meaning: "Üniversite öğrencilerine özel kira sözleşmesi: 6 ile 36 ay arası (Legge 431/1998, md. 5). Bir dönemlik kısa kiralar için 1–18 aylık contratto transitorio kullanılır." },
        { term: "4+4 / 3+2", meaning: "Uzun süreli standart kira sözleşmeleri (4 yıl + 4 yıl uzatma, ya da kirası belediye anlaşmasına bağlı 3 + 2). Öğrenciler için genellikle fazla uzundur; imzalamadan önce çıkış koşullarına bakın." },
      ],
      note: "Bir terimi listede bulamazsanız Instagram'dan sorun; bu sözlüğü sorularınızla büyütüyoruz.",
      sources: [
        { label: "Universitaly: Studenti stranieri", url: "https://www.universitaly.it/it/studenti-stranieri" },
        { label: "CIMEA", url: "https://www.cimea.it/" },
        { label: "CISIA: CEnT-S", url: "https://cisiaonline.it/en/news/cent-s-new-unified-cisia-english-test" },
      ],
    },
  ] satisfies GuideTopic[],
};

// ISEE calculator. Method: "How is the ISEE Parificato calculated?" in EDISU Piemonte's 2026/27 ISEE guide.
// Amounts and thresholds: the 2026/27 call (arts. 5, 6, 30; Allegati E and F, 13th month included).
// Entries marked "extra" come from DPCM 159/2013 and are not in EDISU's guide: they only feed the "could be lower" note.
// `npm run test:isee` checks the arithmetic.
// Checked December 2026: update every year when the new call is published.
export const iseeRules = {
  limits: { isee: 26306.25, ispe: 57187.53 },
  /** EUR/TRY used by EDISU: Banca d'Italia (ECB reference rate) on 31 December of the income year. */
  rate: { value: 50.4838, date: "31.12.2025" },
  /** Share of the assets that counts as income. */
  assetShare: 0.2,
  /** Buildings abroad are valued at a conventional amount per square metre. */
  perSqm: 500,
  /** Equivalence scale by household size; each member beyond 5 adds `extraMember`. */
  scale: [1, 1.57, 2.04, 2.46, 2.85],
  extraMember: 0.35,
  /** Extra. Scale surcharges: 3, 4, 5+ children; minor children with working parents; per disabled member. */
  childSurcharge: { 3: 0.2, 4: 0.35, 5: 0.5 } as Record<number, number>,
  workingParents: 0.2,
  disability: 0.5,
  /** Rent deducted from income: up to 7.000 € (extra: +500 € per child after the second). */
  rentCap: 7000,
  rentCapPerChild: 500,
  /** Allowances in EDISU's guide: 6.000 € on savings; 52.500 € on the family home, then 2/3 of the rest. Per-member and per-child parts are extra. */
  savingsFranchise: { base: 6000, perMember: 2000, max: 10000, perChild: 1000 },
  homeFranchise: { base: 52500, perChild: 2500, excessShare: 2 / 3 },
  /** EDISU Piemonte 2026/27 yearly grant, fuori sede, by ISEE band (net of the 150 € meal contribution). */
  grantFuoriSede: [
    { upTo: 13153.12, amount: 8096.78 },
    { upTo: 17537.5, amount: 7021.11 },
    { upTo: 23626, amount: 5586.89 },
    { upTo: 26306.25, amount: 3800 },
  ],
  /** Higher amounts for women enrolled in STEM programmes. */
  grantFuoriSedeStem: [
    { upTo: 17537.5, amount: 8455.33 },
    { upTo: 23626, amount: 6734.27 },
    { upTo: 26306.25, amount: 4152.67 },
  ],
};

export const isee = {
  eyebrow: "ISEE Hesaplayıcı",
  eyebrowIt: "calcolo ISEE",
  title: "Burs eşiğine",
  titleEmphasis: "ne kadar yakınsınız?",
  lead: "Ailenizin Türkiye'deki gelirini, birikimini ve evlerini girin. ISEE parificato değerinizi ve Torino'daki EDISU bursuna göre durumunuzu hemen tahmin edelim.",
  region: "EDISU Piemonte · 2026/27 ilanı",
  how: [
    { k: "Gelir", v: "18 yaşını doldurmuş herkesin bir yıllık brüt geliri, euroya çevrilir. Belgede 13. maaş açıkça yazmıyorsa EDISU bir maaş daha ekler. Kirada oturuyorsanız kira düşülür (en fazla 7.000 €)." },
    { k: "Varlık", v: "Birikimin 6.000 €'yu aşan kısmı, artı evler. Her m² 500 € sayılır ve kalan kredi düşülür. Oturduğunuz evin ilk 52.500 €'su sayılmaz, kalanın üçte ikisi sayılır. Tarla ve arsa girmez." },
    { k: "Ölçek", v: "Hane büyüdükçe bölen büyür: 1 kişi 1,00 · 3 kişi 2,04 · 4 kişi 2,46 · 5 kişi 2,85." },
  ],
  formula: "ISEE = (Gelir + %20 × Varlık) ÷ Ölçek",
  yearNote:
    "2026/27 ilanında Türkiye'den başvuranlar için 2025 geliri ve 31.12.2025 tarihli varlıklar esas alındı. 2027/28 ilanında bir sonraki yılın (2026) istenmesi beklenir; 2026 geliriyle deniyorsanız ek ayarlardan güncel kuru yazın.",
  bonusHelp: "Belge yalnızca 12 maaşı gösteriyorsa ya da ikramiyelerin dahil olduğunu açıkça yazmıyorsa EDISU bir maaş daha ekler: maaş gelirine yaklaşık %8,3.",
  polito:
    "Politecnico di Torino, 2026/27 harç rehberine göre ailesinin İtalya'da geliri ve varlığı olmayan AB dışı öğrencilerden harç indirimi başvurusu almıyor. Bu hesap EDISU bursu içindir.",
  disclaimer:
    "Bu bir tahmindir. Resmî ISEE parificato değerini, belgelerinize göre EDISU anlaşmalı CAAF aracılığıyla hesaplar. Eşik ve tutarlar EDISU Piemonte 2026/27 ilanına göredir; diğer bölgelerde farklıdır.",
  sources: [
    { label: "EDISU Piemonte: ISEE parificato nasıl hesaplanır (2026/27 rehberi)", url: "https://www.edisu.piemonte.it/sites/default/files/schede-informative-borse-e-contributi-documenti/bando-20262027/ISEE_Guide_2026_EN.pdf" },
    { label: "EDISU Piemonte: 2026/27 burs ilanı", url: "https://www.edisu.piemonte.it/borse-e-contributi/benefici-economici/borsa-di-studio" },
    { label: "DPCM 159/2013 (ISEE)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.del.consiglio.dei.ministri:2013-12-05;159" },
    { label: "Università di Parma: yurt dışındaki evler 500 €/m²", url: "https://www.unipr.it/presentazione-isee-e-documentazione-richiesta" },
    { label: "Politecnico di Torino: harç indirimi için ISEE (2026/27)", url: "https://www.polito.it/sites/default/files/2026-07/ENG_ISEE.pdf" },
    { label: "ECB: EUR/TRY referans kuru", url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-try.en.html" },
  ],
};

export const faqs = {
  eyebrow: "Sıkça Sorulanlar",
  eyebrowIt: "domande frequenti",
  title: "Aklınızdaki",
  titleEmphasis: "sorular.",
  items: [
    {
      id: "italyanca",
      q: "İtalyanca bilmem gerekiyor mu?",
      a: "Hayır. Pek çok lisans ve yüksek lisans programı tamamen İngilizce. İtalyanca programlar için genellikle B1–B2 seviyesinde belge istenir. Günlük hayatınız için temel düzeyde İtalyanca öğrenmenizi öneririz.",
    },
    {
      id: "maliyet",
      q: "İtalya'da okumanın maliyeti nedir?",
      a: "Devlet üniversitelerinde katkı payı aile gelirine göre hesaplanır ve özel üniversitelere kıyasla oldukça düşüktür. Yaşam maliyeti ise şehre göre değişir. Ön görüşmede bütçenize göre gerçekçi bir tablo çıkarıyoruz.",
    },
    {
      id: "burs-sartlari",
      q: "Burs almak için şartlar neler?",
      a: "DSU bölgesel bursları ağırlıklı olarak aile gelir ve varlıklarına (ISEE parificato) ve ilerleyen yıllarda akademik başarınıza bağlıdır. Belgelerin Türkiye'de hazırlanıp tercüme ve apostil işlemlerinin yapılması gerekir. Süreci baştan sona birlikte yürütüyoruz.",
    },
    {
      id: "ne-zaman",
      q: "Ne zaman başlamalıyım?",
      a: "Eylül döneminde başlamak istiyorsanız ideal olarak 10–12 ay önce. Başvuru pencereleri üniversiteye göre kasım ile nisan arasında açılır. Erken başlamak hem seçenekleri hem burs şansını artırır.",
    },
    {
      id: "mezun-olmadan",
      q: "Henüz mezun olmadım, başvurabilir miyim?",
      a: "Evet. Çoğu üniversite son sınıf öğrencilerinden başvuru kabul eder. Diplomanızı kayıt aşamasında teslim edersiniz.",
    },
    {
      id: "on-gorusme",
      q: "Ön görüşme ücretli mi?",
      a: "Hayır, ilk görüşme ücretsizdir. Hedeflerinizi ve profilinizi dinliyor, size uygun yol haritasını ve hizmet kapsamını konuşuyoruz. Herhangi bir taahhüt gerekmez.",
    },
    {
      id: "bolumler",
      q: "Hangi bölümler için destek veriyorsunuz?",
      a: "Mühendislik ve mimarlıktan işletme, tasarım, beşeri ve sağlık bilimlerine kadar bütün alanlarda lisans ve yüksek lisans başvurularına destek veriyoruz. Tıp gibi giriş sınavı olan programlarda sınav takvimini de birlikte planlıyoruz.",
    },
    {
      id: "ingilizce",
      q: "İngilizce yeterlilik belgesi şart mı?",
      a: "İngilizce programların çoğu B2 düzeyini belgelemenizi ister; IELTS, TOEFL ya da üniversitenin kabul ettiği diğer sertifikalar olabilir. Gereken puan programa göre değişir. Belgeniz yoksa başvuru takviminize göre sınav hazırlığını birlikte planlarız.",
    },
    {
      id: "vize-suresi",
      q: "Vize süreci ne kadar sürer?",
      a: "Universitaly ön kaydınız üniversite tarafından onaylandıktan sonra konsolosluk randevusu alınır. Randevu yoğunluğu yaz aylarında artar; bu yüzden ön kaydı erken tamamlamak ve dosyayı randevudan önce hazır etmek en önemli adımdır. 2027/28 için son başvuru tarihi 31 Ekim 2027'dir.",
    },
    {
      id: "burs-tahmini",
      q: "Burs alıp alamayacağımı önceden öğrenebilir miyim?",
      a: "Yaklaşık olarak evet. Bölgesel burslar ailenin gelir ve varlıklarından hesaplanan ISEE değerine bakar (Torino'da EDISU için 2026/27 sınırı 26.306,25 €). Sayfadaki ISEE hesaplayıcıyla tahmini değerinizi ve olası burs tutarını görebilirsiniz; kesin değeri Torino'da, gönderdiğiniz belgelerden EDISU hesaplar.",
    },
    {
      id: "denklik",
      q: "Dichiarazione di Valore mı, CIMEA belgesi mi?",
      a: "İkisi de diplomanızın İtalya'daki karşılığını gösterir. Dichiarazione di Valore İtalyan konsolosluğundan randevuyla alınır; CIMEA belgesi ise çevrim içi istenir. Çoğu üniversite CIMEA belgesini de kabul ediyor, ama hangisini istediğini her üniversite kendi ilanında yazar. Size hangisinin daha hızlı olacağına birlikte karar veririz.",
    },
    {
      id: "ucret",
      q: "Danışmanlık ücreti nasıl belirleniyor?",
      a: "Hizmetlerimiz paketler halinde ve fiyatları sitede açıkça yazıyor: okul ve bölüm önerisi 150 €, başvuru dosyası 200 €, burs belge kontrolü 80 €, burs başvuru desteği 250 €, vize başvuru desteği 250 €, ev ziyareti 100 €. Ön görüşme ücretsizdir; ihtiyacınıza uygun paketi birlikte seçeriz. Sürpriz maliyet yok.",
    },
  ],
};

export const proverb = {
  it: "Chi ben comincia è a metà dell'opera.",
  tr: "İyi başlanan iş, yarı bitmiş demektir.",
  note: "İtalyan atasözü",
};

export const fields = ["Mühendislik", "Mimarlık & Tasarım", "İşletme & Ekonomi", "Tıp & Sağlık", "Sosyal & Beşeri", "Fen Bilimleri"] as const;
export type Field = (typeof fields)[number];

export type University = {
  id: string;
  name: string;
  short: string;
  city: string;
  type: "Devlet" | "Özel";
  /** Rough living-cost level of the city, used by the path finder. */
  cost: 1 | 2 | 3;
  fields: Field[];
  note: string;
  url: string;
};

export const universities = {
  eyebrow: "Üniversite Rehberi",
  eyebrowIt: "gli atenei",
  title: "Hangi üniversite,",
  titleEmphasis: "hangi alanda güçlü?",
  lead: "Türk öğrencilerin en çok tercih ettiği üniversiteler. Alanınızı seçin; size uyanları görün. Programların güncel listesi için her kartta üniversitenin resmi sitesi var.",
  items: [
    { id: "polito", name: "Politecnico di Torino", short: "PoliTo", city: "Torino", type: "Devlet", cost: 1, fields: ["Mühendislik", "Mimarlık & Tasarım"], note: "İtalya'nın köklü teknik üniversitelerinden. Çok sayıda İngilizce mühendislik programı var.", url: "https://www.polito.it/" },
    { id: "unito", name: "Università di Torino", short: "UniTo", city: "Torino", type: "Devlet", cost: 1, fields: ["İşletme & Ekonomi", "Sosyal & Beşeri", "Fen Bilimleri", "Tıp & Sağlık"], note: "Geniş bölüm yelpazesine sahip büyük bir devlet üniversitesi; İngilizce tıp programı da var.", url: "https://www.unito.it/" },
    { id: "polimi", name: "Politecnico di Milano", short: "PoliMi", city: "Milano", type: "Devlet", cost: 3, fields: ["Mühendislik", "Mimarlık & Tasarım"], note: "Mühendislik, mimarlık ve tasarımda uluslararası sıralamaların üst sıralarında.", url: "https://www.polimi.it/" },
    { id: "unimi", name: "Università degli Studi di Milano", short: "La Statale", city: "Milano", type: "Devlet", cost: 3, fields: ["Tıp & Sağlık", "Fen Bilimleri", "Sosyal & Beşeri", "İşletme & Ekonomi"], note: "Milano'nun büyük devlet üniversitesi; İngilizce tıp programıyla da bilinir.", url: "https://www.unimi.it/" },
    { id: "bocconi", name: "Università Bocconi", short: "Bocconi", city: "Milano", type: "Özel", cost: 3, fields: ["İşletme & Ekonomi", "Sosyal & Beşeri"], note: "Ekonomi, işletme ve hukukta uluslararası üne sahip özel üniversite. Harçlar devlet üniversitelerinden belirgin şekilde yüksektir.", url: "https://www.unibocconi.it/" },
    { id: "unibo", name: "Università di Bologna", short: "UniBo", city: "Bologna", type: "Devlet", cost: 2, fields: ["Mühendislik", "İşletme & Ekonomi", "Tıp & Sağlık", "Sosyal & Beşeri", "Fen Bilimleri"], note: "1088'de kurulan, Batı dünyasının en eski üniversitesi. Hemen her alanda İngilizce program sunar.", url: "https://www.unibo.it/" },
    { id: "sapienza", name: "Sapienza Università di Roma", short: "Sapienza", city: "Roma", type: "Devlet", cost: 2, fields: ["Mühendislik", "Mimarlık & Tasarım", "Tıp & Sağlık", "Sosyal & Beşeri", "Fen Bilimleri"], note: "Avrupa'nın en büyük üniversitelerinden; İngilizce tıp ve mühendislik programları var.", url: "https://www.uniroma1.it/" },
    { id: "unipd", name: "Università di Padova", short: "UniPd", city: "Padova", type: "Devlet", cost: 1, fields: ["Mühendislik", "Tıp & Sağlık", "Fen Bilimleri", "Sosyal & Beşeri", "İşletme & Ekonomi"], note: "Galileo'nun ders verdiği tarihi üniversite; sakin, öğrenci dostu bir şehirde.", url: "https://www.unipd.it/" },
    { id: "unifi", name: "Università di Firenze", short: "UniFi", city: "Firenze", type: "Devlet", cost: 2, fields: ["Mimarlık & Tasarım", "Sosyal & Beşeri", "Fen Bilimleri"], note: "Mimarlık, sanat ve beşeri bilimlerde güçlü; Rönesans'ın kalbinde eğitim.", url: "https://www.unifi.it/" },
  ] as University[],
};

/** Typical entry requirements by field (bachelor's). Kept general on purpose: each programme's call (bando) decides. */
export const fieldNotes: Record<Field, { exam: string; note: string }> = {
  "Mühendislik": { exam: "TOLC-I (İtalyanca) ya da CEnT-S (İngilizce programlar)", note: "Bazı üniversiteler SAT da kabul eder." },
  "Mimarlık & Tasarım": { exam: "Üniversiteye göre değişen giriş sınavı; tasarımda çoğu zaman portfolyo", note: "Tasarım programlarında portfolyo belirleyicidir." },
  "İşletme & Ekonomi": { exam: "CEnT-S, SAT ya da üniversitenin kendi testi", note: "Bocconi kendi testini ya da SAT puanını ister." },
  "Tıp & Sağlık": { exam: "İngilizce tıp için IMAT", note: "İtalyanca tıp programlarında 2025'ten beri giriş sınavı yerine “semestre filtro” uygulanıyor." },
  "Sosyal & Beşeri": { exam: "Çoğunlukla dosya değerlendirmesi", note: "Bazı programlarda TOLC ya da CEnT-S istenebilir." },
  "Fen Bilimleri": { exam: "TOLC (İtalyanca) ya da CEnT-S (İngilizce programlar)", note: "Kontenjanlı programlarda sınav puanı sıralamayı belirler." },
};

export const finder = {
  eyebrow: "Yol Bulucu",
  eyebrowIt: "il tuo percorso",
  title: "İki dakikada",
  titleEmphasis: "yolunuzu görün.",
  lead: "Dört soruyu yanıtlayın; alanınıza uygun üniversiteleri, istenecek sınavları ve eksik olabilecek adımları hemen görün.",
  disclaimer: "Bu sonuç genel bir yönlendirmedir; kesin değerlendirmeyi ücretsiz ön görüşmede birlikte yaparız.",
  gets: ["Alanınıza uygun üniversiteler", "İstenecek sınav ve İngilizce şartı", "Burs ve başvuru takvimi notları", "Size önerdiğimiz ilk adım"],
  english: [
    { value: "a2", label: "Başlangıç / A2", ok: false },
    { value: "b1", label: "B1 · orta", ok: false },
    { value: "b2", label: "B2 · IELTS 5.5–6", ok: true },
    { value: "c1", label: "C1+ · IELTS 6.5+", ok: true },
  ],
  budget: [
    { value: 1, label: "700 €'ya kadar" },
    { value: 2, label: "700–1.000 €" },
    { value: 3, label: "1.000 € üzeri" },
  ],
};

export type Package = {
  id: string;
  name: string;
  price: number;
  summary: string;
  includes: string[];
};

export const pricing = {
  eyebrow: "Paketler",
  eyebrowIt: "il listino",
  title: "Net kapsam,",
  titleEmphasis: "şeffaf fiyat.",
  lead: "İhtiyacınız olan desteği seçin; her paketin neleri kapsadığı baştan belli. Hangisinin size uygun olduğundan emin değilseniz ücretsiz ön görüşmede birlikte karar verelim.",
  free: { name: "Ön görüşme", text: "Hedeflerinizi dinliyor, size uygun paketi birlikte belirliyoruz." },
  groups: [
    {
      id: "lisans-master",
      title: "Lisans & Yüksek Lisans",
      titleIt: "laurea e magistrale",
      packages: [
        {
          id: "yol-haritasi",
          name: "Okul ve Bölüm Önerisi",
          price: 150,
          summary: "Not ortalamanıza ve hedeflerinize göre başvurabileceğiniz okul ve bölümleri belirliyoruz.",
          includes: ["Akademik profil ve not ortalaması değerlendirmesi", "Puanınıza uygun üniversite ve bölüm önerileri", "Programların giriş şartları ve başvuru takvimi"],
        },
        {
          id: "basvuru-dosyasi",
          name: "Başvuru Dosyası",
          price: 200,
          summary: "Seçtiğiniz programlar için belge listenizi hazırlıyor, her belgeyi tek tek kontrol ediyoruz.",
          includes: ["Size özel başvuru belge listesi", "Tüm belgelerin eksiksiz kontrolü", "Eksik ve hatalı belgeler için geri bildirim"],
        },
      ],
    },
    {
      id: "burs",
      title: "Burs",
      titleIt: "borsa di studio",
      tool: { label: "Önce ISEE'nizi hesaplayın", href: "#isee" },
      packages: [
        {
          id: "burs-kontrol",
          name: "Burs Belge Kontrolü",
          price: 80,
          summary: "DSU burs başvurunuz için gereken belgelerin listesi ve kontrolü.",
          includes: ["Burs için kişisel belge listesi", "Belgelerinizin kontrolü ve geri bildirim"],
        },
        {
          id: "burs-basvuru",
          name: "Burs Başvuru Desteği",
          price: 250,
          summary: "Belge kontrolünün yanında başvurunun kendisinde de adım adım yanınızdayız.",
          includes: ["Burs belge listesi ve kontrolü", "Başvuru sürecinde adım adım yönlendirme", "ISEE parificato sürecinde rehberlik"],
        },
      ],
    },
    {
      id: "vize",
      title: "Vize",
      titleIt: "visto",
      packages: [
        {
          id: "vize-basvuru",
          name: "Vize Başvuru Desteği",
          price: 250,
          summary: "Belge kontrolünün yanında vize başvuru sürecinizde de adım adım yanınızdayız.",
          includes: ["Vize belge listesi ve kontrolü", "Randevu ve başvuru sürecinde yönlendirme", "Eksik ve hatalı belgeler için geri bildirim"],
        },
      ],
    },
    {
      id: "konaklama",
      title: "Konaklama",
      titleIt: "alloggio",
      packages: [
        {
          id: "ev-ziyareti",
          name: "Ev Ziyareti",
          price: 100,
          summary: "Kiralamayı düşündüğünüz evi sizin yerinize yerinde geziyoruz.",
          includes: ["Gönderdiğiniz evin yerinde gezilmesi", "Ev, bina ve çevre hakkında gözlemler", "Karar vermeden önce net bir geri bildirim"],
        },
      ],
    },
  ] satisfies { id: string; title: string; titleIt: string; tool?: { label: string; href: string }; packages: Package[] }[],
  footnote: "Fiyatlar Euro cinsindendir. Üniversite başvuru ücretleri ve resmi harçlar (vize, oturum izni gibi) doğrudan ilgili kuruma ödenir ve paketlere dahil değildir.",
};

export type Person = {
  name: string;
  role: string;
  /** Photo file name under frontend/images-src/ without extension (e.g. "ekip-ayse"). Empty = monogram. */
  photo?: string;
  /** Two or three sentences: background in Italy, what they help with. */
  bio: string;
  /** Short line under the bio, e.g. "Politecnico di Torino mezunu · Torino". */
  detail?: string;
};

// The "Biz kimiz" section appears on the page as soon as `people` has at least one entry.
export const about = {
  eyebrow: "Biz Kimiz",
  eyebrowIt: "chi siamo",
  title: "İtalya'yı yaşamış,",
  titleEmphasis: "süreci bilen bir ekip.",
  lead: "",
  people: [] as Person[],
};

export type Testimonial = {
  name: string;
  /** e.g. "Mimarlık, yüksek lisans" */
  program: string;
  university: string;
  city: string;
  year?: string;
  quote: string;
  /** Optional photo under frontend/images-src/ (e.g. "ogrenci-elif"); only with the student's written permission. */
  photo?: string;
};

// The section appears as soon as `items` has at least one real, permitted student story.
export const testimonials = {
  eyebrow: "Öğrenci Deneyimleri",
  eyebrowIt: "le loro storie",
  title: "Bu yolu yürüyenler,",
  titleEmphasis: "kendi sözleriyle.",
  items: [] as Testimonial[],
};

export const posts = {
  eyebrow: "Instagram",
  eyebrowIt: "dal nostro profilo",
  title: "Bizi takip edin,",
  titleEmphasis: "süreci birlikte izleyin.",
  lead: "Başvuru takvimleri, burs dönemleri ve İtalya'da öğrenci hayatı üzerine paylaşımlarımız.",
  // The real posts on @_eduto, newest first. To link a card to its own post instead of the
  // profile, add url: "https://www.instagram.com/p/…/" (Instagram → ⋯ → Bağlantıyı kopyala).
  items: [
    {
      image: "post-polimi-rehberi",
      alt: "Eduto gönderisi: Politecnico di Milano 2027/28 Başvuru Rehberi. Lisans, yüksek lisans, burs ve vize özeti.",
    },
    {
      image: "post-schengen-vize",
      video: true,
      alt: "Eduto videosu: İtalya Schengen Vize Rehberi.",
    },
    {
      image: "post-okul-ucretleri",
      alt: "Eduto gönderisi: Yıllık okul ücretleri, 2026-27, 1 EUR = 55,41 TL. İtalya'da devlet üniversiteleri: Bologna 8.701 TL (157 €), Padova 165.665 TL (2.990 €), Polimi 218.470 TL (3.943 €). Türkiye'de vakıf üniversiteleri: Bilkent 1.295.000 TL, Özyeğin 1.975.000 TL, Sabancı 2.170.000 TL.",
    },
    {
      image: "post-yol-haritasi",
      alt: "Eduto gönderisi: İtalya'da Eğitim Yol Haritası. Altta Torino'nun simgesi Mole Antonelliana.",
    },
  ] as { image: string; alt: string; video?: boolean; url?: string }[],
};

export const contact = {
  eyebrow: "İletişim",
  eyebrowIt: "contatti",
  title: "Hikayenizi",
  titleEmphasis: "dinleyelim.",
  lead: "Formu doldurun, profilinizi inceleyip size en kısa sürede dönelim. Dilerseniz Instagram'dan doğrudan mesaj da atabilirsiniz.",
  promise: "Her öğrenciye kendi takvimi, kendi dosyası ve tek bir danışman.",
  next: [
    { title: "Formu gönderin", text: "İki dakikanızı alır." },
    { title: "Profilinizi inceleriz", text: "Hedef, bütçe ve takviminize bakarız." },
    { title: "Ücretsiz ön görüşme", text: "Size özel yol haritasını konuşuruz." },
  ],
};

/** The next two September intakes, e.g. ["Eylül 2027", "Eylül 2028"] */
export function upcomingTerms(now = new Date()): string[] {
  const first = now.getMonth() < 6 ? now.getFullYear() : now.getFullYear() + 1;
  return [`Eylül ${first}`, `Eylül ${first + 1}`];
}

/**
 * Hero badge during the application season: November–June applications for the next
 * September are under way (e.g. "2027/28 başvuru dönemi"). Empty in July–October.
 */
export function applicationSeason(now = new Date()): string {
  const m = now.getMonth();
  if (m >= 6 && m <= 9) return "";
  const year = m >= 10 ? now.getFullYear() + 1 : now.getFullYear();
  return `${year}/${String(year + 1).slice(2)} başvuru dönemi`;
}
