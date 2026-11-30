# Turkish Acoustic · Web sitesi

Turkish Acoustic’in üç sitesini (turkishacoustic.com, turkishacoustic.com.tr, soundakustik.com) tek bir
**fiyatsız katalog + talep** sitesinde birleştiren proje.

- **Site:** Next.js 16 (App Router, ISR)
- **Yönetim paneli ve veri modeli:** Payload CMS 3 (`/admin`)
- **Veritabanı:** PostgreSQL 16 (Docker ile lokal)
- **Dil:** Tamamen TypeScript. Mac ve Windows’ta aynı komutlarla çalışır.

## Kurulum

Gerekenler: **Node.js 22+**, **pnpm 10+**, **Docker Desktop**, **Git**.

```bash
# 1) pnpm yoksa (bir kez)
corepack enable

# 2) Bağımlılıklar
pnpm install

# 3) Ortam dosyası
cp .env.example .env            # Windows PowerShell: Copy-Item .env.example .env
# .env içindeki PAYLOAD_SECRET değerini uzun rastgele bir metinle değiştirin

# 4) Veritabanı (Docker Desktop açık olmalı)
pnpm db:up

# 5) Başlangıç verisi: kategoriler, ürün aileleri, çözümler, SSS, rehber yazıları, yönetici kullanıcı
pnpm seed

# 6) Çalıştır
pnpm dev
```

- Site: http://localhost:3000
- Panel: http://localhost:3000/admin
  Varsayılan giriş: `admin@turkishacoustic.local` / `TurkishAcoustic2026!` (ilk girişte değiştirin)

### Eski sitelerden ürün ve görsel aktarma

İnternet erişimi olan bilgisayarda:

```bash
IMPORT_DRY=1 pnpm import:legacy   # önce deneme: sadece rapor üretir
pnpm import:legacy                # aktarır: açıklamalar, görseller, eski adresler, 301 yönlendirmeleri
```

Windows PowerShell’de ortam değişkeni: `$env:IMPORT_DRY=1; pnpm import:legacy`

- Eşleşen ürünlere açıklama, görsel ve eski adres eklenir (dolu alanların üzerine yazılmaz).
- Eşleşmeyenler **“Aktarılan ürünler (incelenecek)”** kategorisine **taslak** olarak düşer. Panelden doğru
  kategoriye taşıyıp yayınlayın.
- Rapor: `.import-cache/import-report.csv` (İngilizce sitenin adresleri burada “elle_eslenecek” olarak listelenir).

### Sık kullanılan komutlar

| Komut | Ne yapar |
| --- | --- |
| `pnpm dev` | Geliştirme sunucusu |
| `pnpm db:up` / `pnpm db:down` | Veritabanını başlat / durdur |
| `pnpm seed` | Boş veritabanına başlangıç verisi |
| `SEED_RESET=1 pnpm seed` | Katalog ve içerikleri silip yeniden yükler (talepler ve kullanıcılar kalır) |
| `pnpm import:legacy` | Eski sitelerden aktarım |
| `pnpm generate:types` | Koleksiyon değişince TypeScript tiplerini yeniler |
| `pnpm build && pnpm start` | Canlı gibi derleyip çalıştırır (veritabanı açık olmalı) |

## Mimari

```
src/
  collections/   Veri modeli (Payload koleksiyonları)
  globals/       Site ayarları ve ana sayfa içerikleri
  app/(frontend) Site sayfaları
  app/(payload)  Yönetim paneli ve API
  components/    Arayüz bileşenleri (hero animasyonu, formlar, kartlar…)
  lib/           Veri erişimi, SEO yardımcıları
  scripts/       seed ve eski site aktarımı
```

### Veri modeli

- **Ürün ailesi = 1 sayfa.** Kalınlık, ölçü, renk farkları ürünün içinde **varyant** olarak tutulur ve ayrı sayfa üretmez.
- **Kategori** ağaç yapısındadır; ürünün bir ana kategorisi (URL ve breadcrumb), isteğe bağlı ek kategorileri vardır.
- **Teknik özellikler** panelden tanımlanır (αw, NRC, yangın sınıfı, yoğunluk…). Yeni özellik için kod gerekmez.
- **Çözümler** (ortak duvar, ofis yankısı, jeneratör…) önerilen ürünlere bağlıdır.
- **SSS** bir kez yazılır, birden çok sayfada gösterilir.
- **Talepler** (teklif, beni arayın, iletişim, keşif) panelde durum takibiyle tutulur.
- **Yönlendirmeler** eski adresleri yeni sayfalara 301 ile bağlar.

### URL yapısı

| Sayfa | Adres |
| --- | --- |
| Ana kategori | `/urunler/akustik-sunger` |
| Alt kategori | `/urunler/akustik-sunger/piramit-sunger` |
| Ürün | `/urun/piramit-akustik-sunger` |
| Çözüm | `/cozumler/ortak-duvar-ses-yalitimi` |
| Proje | `/projeler/<slug>` |
| Rehber | `/rehber/<slug>` |

### Talepler (v1)

Form gönderildiğinde talep veritabanına kaydedilir ve hazır mesajla WhatsApp açılır
(numara: Panel → Site ayarları → İletişim → WhatsApp). **v2:** aynı anda çalışanlara e-posta (Site ayarları → Talepler).

### SEO

- Her sayfada tek H1, başlık/açıklama (panelden değiştirilebilir), canonical, Open Graph
- JSON-LD: Organization, BreadcrumbList, Product, CollectionPage/ItemList, FAQPage, Article
- `sitemap.xml` otomatik; `robots.txt` **canlıya kadar kapalı** (`SITE_ENV=production` olunca açılır)

## Canlıya almadan önce

- [ ] `push: true` yerine Payload migration’larına geçiş
- [ ] Görseller için kalıcı depolama (S3/R2) ve yedekleme
- [ ] KVKK metninin hukukçu tarafından onaylanması, çerez onayı
- [ ] Search Console verisiyle 301 haritasının tamamlanması
- [ ] `SITE_ENV=production`, `NEXT_PUBLIC_SITE_URL` gerçek alan adı
