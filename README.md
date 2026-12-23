# Eduto: Landing Sayfası

İtalya'da lisans ve yüksek lisans danışmanlığı için tek sayfalık site.

- **Frontend:** React 19 + TypeScript (TSX), Vite
- **Backend:** Python, FastAPI (form başvuruları SQLite'a kaydedilir)
- Her şey **npm komutlarıyla** çalışır. Python sanal ortamı otomatik kurulur.

## Gereksinimler

- Node.js 20.12 veya üzeri
- Python 3.10 veya üzeri

## Kurulum ve çalıştırma

```bash
npm install        # frontend paketlerini kurar, backend/.venv oluşturup Python paketlerini kurar
npm run dev        # http://localhost:5173  (site + API birlikte, değişiklikler anında yansır)
```

Canlı ortam (tek sunucu, tek port):

```bash
npm run build      # frontend'i derler (frontend/dist)
npm start          # http://localhost:8000  (FastAPI hem siteyi hem API'yi sunar)
```

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Vite (5173) + FastAPI (8000, otomatik yeniden yükleme) |
| `npm run build` | Tip kontrolü + production derlemesi |
| `npm start` | Derlenmiş siteyi ve API'yi 8000 portunda sunar |
| `npm run preview` | `build` + `start` |
| `npm run images` | `frontend/images-src/` içindeki görselleri WebP'ye çevirir |
| `npm run brand` | `frontend/images-src/brand-logo-new.png` amblemiyle menü/favicon/uygulama ikonlarını ve paylaşım görselini yeniden üretir |
| `npm run og` | Link önizleme görselini (`frontend/public/brand/og-image.jpg`) sitenin fontlarıyla yeniden çizer |
| `npm run test:tools` | Burs testi, geriye doğru takvim, soru arama ve Planım bağlantısının mantığını kontrol eder; `npm run qa` bunu da çalıştırır |
| `npm run links` | Rehberdeki resmi kaynaklar dahil sitedeki bütün dış linkleri açar, kırık olanları listeler. Ayda bir ve rehberi güncellemeden önce çalıştırın |
| `npm run qa` | Derler, sunucuyu açar ve sayfayı 7 görünümde (5 genişlik, yatay telefon, %200 yakınlaştırma) Playwright ile test eder; 404, KVKK, erişilebilirlik ve yönetim sayfalarını da tarar (bkz. aşağıda) |
| `npm run setup:api` | Python ortamını yeniden kurar |

## İçeriği düzenleme

Bütün metinler tek dosyada: **`frontend/src/content.ts`**. Başlıklar, hizmetler, süreç adımları, şehirler, SSS ve form metinleri buradadır; bileşenlere dokunmanız gerekmez.

İletişim bilgileri: **`frontend/src/site.ts`**. Instagram hazır. WhatsApp numarası, e-posta adresi ve KVKK aydınlatma metninin adresi (`kvkkUrl`) eklerseniz sitede otomatik görünür.

**Öğrenci deneyimleri:** `content.ts` içindeki `testimonials.items` listesine gerçek ve izinli bir öğrenci yorumu eklediğiniz anda görünür. Liste boşken gizlidir. Ayrıntılar ve neden yapay zekâ fotoğrafı kullanılmaması gerektiği: **[`docs/GORSEL-PROMPTLARI-2.md`](docs/GORSEL-PROMPTLARI-2.md)**.

**Yol Bulucu ve Üniversiteler:** Sorular, bütçe aralıkları, üniversite kartları ve alanlara göre sınav notları `content.ts` içindeki `finder`, `universities` ve `fieldNotes` bölümlerinde. Yeni bir üniversite eklemek için listeye bir satır eklemeniz yeterli.

**Ekip bölümü ("Biz kimiz"):** `content.ts` içindeki `about.people` listesine kişi eklediğiniz anda SSS'nin altında görünür. Liste boşken sayfada hiçbir şey çıkmaz. Fotoğraf isterseniz görseli `frontend/images-src/ekip-ad.png` gibi bir adla koyup `npm run images` çalıştırın ve `photo: "ekip-ad"` yazın. Fotoğraf yoksa baş harfler kemer içinde gösterilir.

Paket ve fiyatlar: `content.ts` içindeki **`pricing`** bölümü. Fiyatı değiştirdiğinizde sitedeki liste, formdaki paket seçimi ve SSS cevabı birlikte güncellenir (SSS cevabındaki rakamları elle de kontrol edin).

KVKK aydınlatma metni: **`frontend/public/kvkk.html`** (sitede `/kvkk`). Erişilebilirlik beyanı: **`frontend/public/erisilebilirlik.html`** (sitede `/erisilebilirlik`).

**Güvenlik politikası (CSP):** Sunucu, sayfalara yalnızca kendi dosyalarının çalışmasına izin veren bir CSP başlığı ekler. Sayfalardaki küçük satır içi `<script>` blokları açılışta otomatik olarak izin listesine alınır, elle bir şey yapmanız gerekmez. Dışarıdan bir kod (ör. analitik) eklerseniz `backend/app/main.py` içindeki `CSP` listesine o adresi yazın.

Renkler ve tipografi: **`frontend/src/styles/tokens.css`**.

## Görseller

Görsel alanları ve GPT / Nano Banana promptları: **[`docs/GORSEL-PROMPTLARI.md`](docs/GORSEL-PROMPTLARI.md)**

Kısaca: görseli doğru adla `frontend/images-src/` klasörüne koyun ve `npm run images` çalıştırın. Görseli olmayan alanlar zarif bir yer tutucu gösterir. Instagram bölümündeki gönderiler @_eduto'daki gerçek gönderiler: `post-polimi-rehberi`, `post-schengen-vize`, `post-okul-ucretleri`, `post-yol-haritasi`. Yeni gönderi eklemek için görseli (3:4 veya 4:5) koyup `content.ts` içindeki `posts` listesinin başına ekleyin; kartın doğrudan o gönderiyi açması için `url` alanına gönderinin linkini yazın.

**İkonlar:** Hizmetler, "Neden Eduto?" ve Bilgi Rehberi'ndeki 17 ikon yerinde. GPT promptları: **[`docs/IKON-PROMPTLARI.md`](docs/IKON-PROMPTLARI.md)**. SVG dosyasını doğru adla `frontend/src/icons/` klasörüne koymanız yeterli; başka bir işlem gerekmez.

## Kalite kontrolü (QA)

```bash
npm run qa
```

Siteyi derler, geçici bir sunucu açar ve Chrome ile (bilgisayarınızdaki Chrome kullanılır) 360, 390, 768, 1024 ve 1440 piksel genişlikte şunları kontrol eder: konsol hataları, kırık görseller, alternatif metinler, yatay taşma, başlık yapısı, dokunma hedefleri, şehir kaydırıcısı, rehber sayfalama, SSS, form hataları ve gönderimi, mobil menü. Ekran görüntüleri ve rapor `qa-output/` klasörüne yazılır. Çalışan bir siteyi test etmek için: `QA_URL=https://eduto.onrender.com node scripts/qa.mjs`.

Yapılanlar ve sonraki adımlar: **[`docs/GELISTIRME-LISTESI.md`](docs/GELISTIRME-LISTESI.md)** (200 madde).

## Form başvuruları (veritabanı)

Formu dolduran her kişinin bilgileri sunucudaki tek bir dosyaya kaydedilir: `backend/data/eduto.db`. Bu bir SQLite veritabanıdır, ayrı bir program kurmanız gerekmez. `DATABASE_URL` ayarlıysa kayıtlar bunun yerine Supabase'e (PostgreSQL) gider; aşağıda **Supabase** başlığına bakın.

**En kolay yol: yönetim sayfası.** Site açıkken tarayıcıda `/yonetim` adresine gidin (yerelde `http://localhost:8000/yonetim`, canlıda `https://eduto.onrender.com/yonetim`). `backend/.env` dosyasındaki `ADMIN_TOKEN` değerini girin. Talepleri görür, arar, seviyeye göre süzer, Excel'e (CSV) indirir ve silebilirsiniz. Bu sayfa arama motorlarına kapalıdır ve anahtar olmadan hiçbir veri göstermez.

"Ön görüşme talebi" formu `POST /api/leads` adresine gider ve `backend/data/eduto.db` (SQLite) dosyasına kaydedilir. Spam'e karşı bal küpü (honeypot) alanı ve IP başına hız sınırı (10 dakikada 5 istek) vardır.

Başvuruları görmek için `backend/.env.example` dosyasını `backend/.env` olarak kopyalayın ve bir `ADMIN_TOKEN` belirleyin:

```bash
# JSON
curl -H "X-Admin-Token: <token>" http://localhost:8000/api/leads
# Excel'de açılabilen CSV
curl -H "X-Admin-Token: <token>" "http://localhost:8000/api/leads?format=csv" -o basvurular.csv
```

Bir kaydı silmek için (ör. KVKK silme talebi): `curl -X DELETE -H "X-Admin-Token: <token>" http://localhost:8000/api/leads/12`

### Supabase: başvuruları kalıcı bir veritabanında tutmak

Render'ın ücretsiz planında SQLite dosyası her yeniden başlatmada silinir. `DATABASE_URL` ayarlanınca site başvuruları **Supabase**'e (PostgreSQL) yazar: kayıtlar kalıcı olur ve Supabase'in **Table Editor** ekranında tablo olarak görülüp aranabilir, düzenlenebilir, CSV'ye indirilebilir. Kod hazır; yalnızca hesap açıp adresi girmeniz gerekiyor:

1. [supabase.com](https://supabase.com) → ücretsiz hesap → **New project**. Bölge: **Central EU (Frankfurt)** (KVKK metninde verilerin AB'de, Frankfurt'ta saklandığı yazıyor). Güçlü bir veritabanı şifresi belirleyip bir yere kaydedin.
2. Proje açılınca üstteki **Connect** düğmesi → **Session pooler** satırındaki adresi kopyalayın. Şuna benzer: `postgresql://postgres.abcd1234:[YOUR-PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:5432/postgres`. `[YOUR-PASSWORD]` yerine şifrenizi yazın. (Render IPv6 desteklemediği için "Direct connection" değil, **Session pooler** adresi kullanılmalı.)
3. Render → eduto servisi → **Environment** → `DATABASE_URL` anahtarına bu adresi yapıştırıp kaydedin. Render siteyi yeniden başlatır.
4. Kontrol: `https://eduto.onrender.com/api/health` adresi `"storage":"postgres"` gösteriyorsa başvurular artık Supabase'e gidiyor. `leads` tablosu ilk açılışta kendiliğinden oluşturulur.
5. Başvurular: Supabase → **Table Editor** → `leads`. `/yonetim` sayfası da aynı tabloyu göstermeye devam eder.

**Supabase uyursa:** Ücretsiz projeler yaklaşık bir hafta az kullanılırsa [durdurulur](https://supabase.com/docs/guides/platform/free-project-pausing); Supabase öncesinde e-posta atar. Bunu önlemek için `.github/workflows/veritabani-kontrol.yml` günde 3 kez `https://eduto.onrender.com/api/health/db` adresini açar (200: veritabanı cevap veriyor, 503: vermiyor) ve sorun olursa GitHub e-posta gönderir. Yine de durursa: Supabase → proje → **Resume project**. Bu sırada site açık kalır; form, cevapları WhatsApp'tan göndermeyi önerir ve veritabanı dönünce kendiliğinden düzelir. Alan adı değişirse bu dosyadaki adresi de güncelleyin.

Güvenlik: tabloda Row Level Security açık ve hiçbir izin kuralı yok. Supabase'in herkese açık API anahtarlarıyla (anon / publishable) tabloya erişilemez; yalnızca sitenin sunucusu (şifreli bağlantı adresiyle) ve Supabase paneline giren siz görebilirsiniz. Bağlantı adresini ve şifreyi kimseyle paylaşmayın, koda yazmayın; yalnızca Render Environment'ta ve kendi `backend/.env` dosyanızda dursun. Yereldeki eski SQLite kayıtları otomatik taşınmaz.

**Yeni başvuruda Telegram bildirimi (isteğe bağlı):** `backend/.env` içine `TELEGRAM_BOT_TOKEN` ve `TELEGRAM_CHAT_ID` yazın. Adımlar `backend/.env.example` dosyasında. Boş bırakılırsa bildirim gönderilmez, başvurular yine kaydedilir.

Form ayrıca "Bizi nereden duydunuz?" bilgisini kaydeder (CSV'de `source` sütunu). Yarım kalan form ziyaretçinin tarayıcısında saklanır ve gönderilince silinir.

**Instagram bio linki:** `https://eduto.onrender.com/?utm_source=instagram` yazın. Bu linkten gelenlerde "Bizi nereden duydunuz?" alanı kendiliğinden "Instagram" olarak seçilir; böylece başvuruların kaçının Instagram'dan geldiğini görürsünüz. Google reklamları için `?utm_source=google` kullanılabilir.

**SSS ve rehber linkleri:** Her SSS cevabının ve rehber konusunun altında "Bağlantıyı kopyala" var. Instagram DM'de soru soran birine doğrudan o cevabın linkini gönderebilirsiniz (ör. `https://eduto.onrender.com/#sss-burs-tahmini`, `https://eduto.onrender.com/#rehber-vize`). Link açılınca cevap kendiliğinden açılır.

**WhatsApp yedeği:** Form gönderildikten sonra ziyaretçiye "WhatsApp'tan da gönder" düğmesi çıkar; cevaplar hazır bir mesaj olarak `site.ts` içindeki numaraya gider. Form sunucuya ulaşamazsa (ör. ücretsiz Render uyanırken) hata mesajının yanında aynı bağlantı görünür. Ücretsiz planda veritabanı silinebildiği için bu, başvuruların kaybolmamasını sağlar.

API dokümantasyonu: `http://localhost:8000/api/docs`

## Yayına almadan önce kontrol edin

- **KVKK:** `/kvkk` sayfasındaki aydınlatma metni KVKK ve GDPR'ye göre hazırlandı, ancak bir hukukçuya kontrol ettirin (özellikle saklama süresi ve yurt dışı aktarım bölümleri).
- **Bilgi Rehberi rakamları:** Vize mali yeterliliği (2026/27: 10.179,85 €/yıl), EDISU burs eşikleri, oturum izni masrafları ve son tarihler Aralık 2026'da resmî kaynaklardan kontrol edildi. Her yıl değişirler. `content.ts` içindeki `guide` bölümünde her konunun kaynak linki var; her başvuru döneminden önce güncelleyin.
- **ISEE hesaplayıcı:** Eşikler, burs tutarları, kur ve ölçek `content.ts` içindeki `iseeRules` bölümünde; EDISU Piemonte 2026/27 ilanından (art. 5, 6, 30, Allegato E) ve DPCM 159/2013'ten alındı. Her yıl yeni EDISU ilanı çıkınca (genelde haziran–temmuz) eşikleri, burs tablolarını ve kuru (gelir yılının 31 Aralık kuru) güncelleyin. Hesap `frontend/src/isee.ts` dosyasında ve EDISU'nun ISEE rehberindeki ("How is the ISEE Parificato calculated?") adımları izler. `npm run test:isee` hesabı elle çözülmüş örneklerle ve 20.000 rastgele aileyle kontrol eder; `npm run qa` bunu da çalıştırır.
- **Görseller:** `docs/GORSEL-PROMPTLARI.md`.

## Klasör yapısı

```
eduto/
├─ package.json            npm komutları (workspace kökü)
├─ scripts/                Python kurulumu, sunucu başlatma, görsel dönüştürme
├─ backend/
│  ├─ app/main.py          FastAPI uygulaması
│  ├─ app/db.py            SQLite
│  └─ requirements.txt
├─ frontend/
│  ├─ index.html           SEO ve paylaşım (OG) etiketleri
│  ├─ public/brand/        logo, favicon, paylaşım görseli
│  ├─ public/images/       sayfa görselleri (npm run images çıktısı)
│  ├─ images-src/          ham görselleri buraya koyun
│  └─ src/
│     ├─ content.ts        ← bütün metinler
│     ├─ site.ts           ← iletişim bilgileri
│     ├─ styles/           tasarım değişkenleri ve temel stiller
│     └─ components/       bölümler (her birinin kendi .css dosyası var)
└─ docs/GORSEL-PROMPTLARI.md
```

## Render'da ücretsiz yayın (demo)

Depoda `Dockerfile` ve `render.yaml` hazır.

1. Projeyi GitHub'a gönderin (`git push`).
2. [render.com](https://render.com) → GitHub ile giriş → **New → Blueprint** → bu depoyu seçin → **Apply**.
3. Birkaç dakika sonra site `https://eduto-….onrender.com` adresinde açılır. Her `git push` siteyi kendiliğinden günceller.
4. Yönetici anahtarı: Render → servis → **Environment** → `ADMIN_TOKEN`.

**Ücretsiz planın sınırları:** 15 dakika ziyaret gelmezse site uyur ve ilk açılış yaklaşık 1 dakika sürer. Form kayıtları, `DATABASE_URL` ile Supabase bağlanmadıysa her yeniden başlatmada (uyuyup uyanınca ve her `git push` sonrasında) silinir: kalıcı kayıt için yukarıdaki **Supabase** adımlarını uygulayın. Ayrıca ücretsiz planda **Telegram bildirimini de açın** (Render → Environment → `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`): her başvuru anında telefonunuza gelir ve veritabanı silinse de kaybolmaz. Kalıcı kayıt için Render'ın ücretli planında bir disk (Persistent Disk) ekleyip `DATABASE_PATH` değerini o diske yönlendirin.
