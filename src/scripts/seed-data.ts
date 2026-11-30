/**
 * Başlangıç verisi. Kategori ağacı, ürün aileleri ve çözümler, mevcut üç sitenin analizinden derlendi.
 * Teknik değerler (NRC, yangın sınıfı vb.) bilinçli olarak boş bırakıldı: firma test raporlarından girilecek.
 */

export type CatSeed = { key: string; title: string; slug: string; tagline: string; parent?: string; order: number }
export type ProductSeed = {
  title: string
  category: string
  summary: string
  highlights?: string[]
  usage?: string[]
  variants?: { label: string; thickness?: string; dimensions?: string; color?: string }[]
  featured?: boolean
  apps?: string[]
}
export type AppSeed = { title: string; slug: string; segment: 'bina' | 'ofis' | 'salon' | 'endustri'; problem: string; content: string; steps: [string, string][]; products: string[] }

export const categories: CatSeed[] = [
  { key: 'sunger', title: 'Akustik Süngerler', slug: 'akustik-sunger', tagline: 'Piramit, yumurta, bondex, bariyerli ve yanmaz süngerler', order: 1 },
  { key: 'panel', title: 'Akustik Paneller ve Tavanlar', slug: 'akustik-panel', tagline: 'Kumaş kaplı, ahşap ve dekoratif duvar/tavan panelleri', order: 2 },
  { key: 'malzeme', title: 'Ses Yalıtım Malzemeleri', slug: 'ses-yalitim-malzemeleri', tagline: 'Ağır ses bariyerleri, zemin şilteleri, bant ve yapıştırıcılar', order: 3 },
  { key: 'kabin', title: 'Akustik Kabinler', slug: 'akustik-kabin', tagline: 'Telefon, çalışma, toplantı ve stüdyo kabinleri', order: 4 },
  { key: 'ofis', title: 'Ofis Akustik Çözümleri', slug: 'ofis-akustik-cozumleri', tagline: 'Masa seperatörü, paravan ve ses yutucu objeler', order: 5 },
  { key: 'kumas', title: 'Akustik Kumaşlar', slug: 'akustik-kumas', tagline: 'Panel kaplamaya uygun akustik kumaş ve keçeler', order: 6 },
  { key: 'tekstil', title: 'Akustik Kapı, Perde ve Halı', slug: 'akustik-kapi-perde-hali', tagline: 'Ses geçişini azaltan kapı, perde ve zemin tekstilleri', order: 7 },

  { key: 'piramit', title: 'Piramit Süngerler', slug: 'piramit-sunger', tagline: 'Stüdyo ve odalarda yankıyı azaltan klasik akustik sünger', parent: 'sunger', order: 1 },
  { key: 'yumurta', title: 'Yumurta Süngerler', slug: 'yumurta-sunger', tagline: 'Dalgalı yüzeyli, ekonomik ses emici sünger', parent: 'sunger', order: 2 },
  { key: 'labirent', title: 'Labirent ve Special Süngerler', slug: 'labirent-sunger', tagline: 'Dekoratif desenli akustik süngerler', parent: 'sunger', order: 3 },
  { key: 'bondex', title: 'Bondex (Rebonded) Süngerler', slug: 'bondex-sunger', tagline: 'Yüksek yoğunluklu, geri dönüştürülmüş sünger levhalar', parent: 'sunger', order: 4 },
  { key: 'bariyerli', title: 'Bariyerli Süngerler', slug: 'bariyerli-sunger', tagline: 'Ses yutma ve ses kesmeyi birleştiren kompozit süngerler', parent: 'sunger', order: 5 },
  { key: 'yanmaz', title: 'Yanmaz Süngerler', slug: 'yanmaz-sunger', tagline: 'Alev yürütmeyen akustik süngerler', parent: 'sunger', order: 6 },
  { key: 'basotect', title: 'Basotect Süngerler', slug: 'basotect-sunger', tagline: 'Melamin esaslı, hafif ve yanmaz akustik köpük', parent: 'sunger', order: 7 },
  { key: 'studyo', title: 'Stüdyo Süngerleri ve Aksesuarlar', slug: 'studyo-sungerleri', tagline: 'Bass trap, köşe ve stüdyo tamamlayıcıları', parent: 'sunger', order: 8 },

  { key: 'kumaspanel', title: 'Kumaş Kaplı Paneller', slug: 'kumas-kapli-panel', tagline: 'Renk seçenekli, duvara monte akustik paneller', parent: 'panel', order: 1 },
  { key: 'ahsap', title: 'Ahşap Akustik Paneller', slug: 'ahsap-akustik-panel', tagline: 'Lineer ve delikli ahşap duvar/tavan panelleri', parent: 'panel', order: 2 },
  { key: 'tavan', title: 'Akustik Tavan Sistemleri', slug: 'akustik-tavan', tagline: 'Baffle, kanopi ve yüzer tavan panelleri', parent: 'panel', order: 3 },
  { key: 'difuzor', title: 'Akustik Difüzörler', slug: 'akustik-difuzor', tagline: 'Sesi dağıtarak odayı doğal duyuran yüzeyler', parent: 'panel', order: 4 },

  { key: 'bariyer', title: 'Ağır Ses Bariyerleri', slug: 'ses-yalitim-bariyeri', tagline: 'Duvar ve tavanda ses geçişini kesen yoğun membranlar', parent: 'malzeme', order: 1 },
  { key: 'zemin', title: 'Zemin Şilteleri', slug: 'zemin-ses-yalitim-siltesi', tagline: 'Darbe sesine karşı şap altı ve parke altı şilteler', parent: 'malzeme', order: 2 },
  { key: 'aksesuar', title: 'Bant, Yapıştırıcı ve İzolatörler', slug: 'yalitim-bant-yapistirici', tagline: 'Montajı tamamlayan sızdırmazlık ve titreşim ürünleri', parent: 'malzeme', order: 3 },
]

export const attributes = [
  { name: 'Malzeme', kind: 'text', order: 1 },
  { name: 'Yoğunluk', unit: 'kg/m³', kind: 'number', order: 2, filterable: true },
  { name: 'Yangın sınıfı', kind: 'option', order: 3, filterable: true, help: 'EN 13501-1 veya DIN 4102’ye göre test sonucu.' },
  { name: 'Ses yutma katsayısı (αw)', kind: 'number', order: 4, help: 'ISO 354 / ISO 11654’e göre 0 ile 1 arasında; 1’e yaklaştıkça daha fazla ses emer.' },
  { name: 'NRC', kind: 'number', order: 5, help: 'Gürültü azaltma katsayısı; 250–2000 Hz ortalaması.' },
  { name: 'Ses yalıtım değeri (Rw)', unit: 'dB', kind: 'number', order: 6, help: 'ISO 717-1’e göre havadan ses yalıtımı.' },
  { name: 'Standart ölçü', unit: 'cm', kind: 'text', order: 7 },
  { name: 'Montaj şekli', kind: 'text', order: 8 },
  { name: 'Kullanım ortamı', kind: 'text', order: 9 },
] as const

const mm = (...n: (number | string)[]) => n.map((x) => ({ label: `${x} mm`, thickness: `${x} mm` }))

export const products: ProductSeed[] = [
  // Süngerler
  { title: 'Piramit Akustik Sünger', category: 'piramit', featured: true, summary: 'Piramit yüzeyli akustik sünger; stüdyo, yayın odası ve toplantı odalarında yankıyı ve çınlamayı azaltır.', highlights: ['Orta ve tiz frekanslarda etkili ses yutma', 'Yapıştırıcı ile kolay montaj', 'Farklı kalınlık ve renk seçenekleri'], usage: ['Kayıt stüdyosu', 'Podcast ve yayın odası', 'Toplantı odası', 'Ev sineması'], variants: mm(30, 50, 70, 100), apps: ['studyo-ses-yalitimi', 'toplanti-odasi-ses-yalitimi'] },
  { title: 'Kesik Piramit Sünger', category: 'piramit', summary: 'Kesik piramit desenli, daha düzenli görünümlü akustik sünger.', variants: mm(50, 70) },
  { title: 'Yumurta Akustik Sünger', category: 'yumurta', featured: true, summary: 'Dalgalı (yumurta viyolü) yüzeyli, ekonomik ve hafif ses emici sünger.', highlights: ['Ekonomik çözüm', 'Hafif ve kolay kesilir'], usage: ['Müzik odası', 'Prova odası', 'Hobi odası'], variants: mm(25, 40, 50) },
  { title: 'Labirent Akustik Sünger', category: 'labirent', summary: 'Labirent desenli dekoratif akustik sünger; görsel olarak farklı bir duvar yüzeyi oluşturur.', variants: mm(50) },
  { title: 'Special Akustik Sünger', category: 'labirent', summary: 'Özel kesim desenli akustik sünger.', variants: mm(50) },
  { title: 'Kare (Flexi) Akustik Sünger', category: 'labirent', summary: 'Kare kesitli modüler akustik sünger panel.' },
  { title: 'Bondex Sünger', category: 'bondex', featured: true, summary: 'Sünger kırpıntılarının yüksek basınçla birleştirilmesiyle üretilen yoğun levha; ses yalıtımı katmanlarında ve titreşim sönümlemede kullanılır.', highlights: ['Yüksek yoğunluk', 'Rulo ve levha seçenekleri'], usage: ['Duvar arası yalıtım', 'Zemin altı', 'Makine altı'], variants: mm(10, 20, 30), apps: ['iki-duvar-arasi-ses-yalitimi'] },
  { title: 'Yapışkanlı Bondex', category: 'bondex', summary: 'Arkası yapışkanlı bondex; kabin ve panel içlerinde hızlı uygulama sağlar.' },
  { title: 'Rulo Bondex', category: 'bondex', summary: 'Geniş yüzeylerde ek yerini azaltan rulo formda bondex.' },
  { title: 'Bariyerli Bondex', category: 'bariyerli', featured: true, summary: 'Bondex süngere yoğun ses bariyeri katmanı eklenmiş kompozit ürün; hem ses emer hem ses geçişini keser.', highlights: ['İki katman tek üründe', 'Duvar, tavan ve kabin içlerinde'], usage: ['Ortak duvar', 'Jeneratör kabini', 'Araç ve yat'], variants: mm(13, 23, 33, 38, 43, 53), apps: ['ortak-duvar-ses-yalitimi', 'jenerator-ses-yalitimi'] },
  { title: 'Bariyerli Piramit Sünger', category: 'bariyerli', summary: 'Piramit akustik süngere ses bariyeri katmanı eklenmiş kompozit sünger.', variants: mm(50, 70) },
  { title: 'Bariyerli Yumurta Sünger', category: 'bariyerli', summary: 'Yumurta süngere ses bariyeri katmanı eklenmiş kompozit sünger.' },
  { title: 'Bariyerli Labirent Sünger', category: 'bariyerli', summary: 'Labirent desenli süngere ses bariyeri katmanı eklenmiş kompozit sünger.' },
  { title: 'Yanmaz Piramit Sünger', category: 'yanmaz', summary: 'Alev yürütmeyen hammaddeden üretilen piramit akustik sünger; kamusal alanlar için uygundur.', usage: ['Okul', 'Hastane', 'Konferans salonu'], variants: mm(50, 70) },
  { title: 'Yanmaz Yumurta Sünger', category: 'yanmaz', summary: 'Alev yürütmeyen yumurta akustik sünger.' },
  { title: 'Yanmaz Labirent Sünger', category: 'yanmaz', summary: 'Alev yürütmeyen labirent desenli akustik sünger.' },
  { title: 'Yanmaz Kauçuk Sünger', category: 'yanmaz', summary: 'Kauçuk esaslı, rulo formda yanmaz sünger; ince katmanlı yalıtım uygulamalarında kullanılır.', variants: mm(6, 9) },
  { title: 'Basotect Piramit Sünger', category: 'basotect', summary: 'BASF Basotect melamin köpükten piramit akustik panel; hafif ve yanmaz.', variants: mm(50) },
  { title: 'Basotect Yumurta Sünger', category: 'basotect', summary: 'Basotect melamin köpükten yumurta desenli akustik panel.' },
  { title: 'Basotect Düz Levha', category: 'basotect', summary: 'Basotect melamin köpükten düz levha; kesilerek özel uygulamalarda kullanılır.' },
  { title: 'Bass Trap Köşe Süngeri', category: 'studyo', featured: true, summary: 'Oda köşelerinde biriken bas frekansları sönümleyen köşe tipi akustik sünger.', usage: ['Kayıt stüdyosu', 'Ev sineması', 'Müzik odası'], apps: ['studyo-ses-yalitimi', 'ev-sinema-odasi-ses-yalitimi'] },
  { title: 'Tekno Touch Akustik Panel', category: 'studyo', summary: 'Dokulu yüzeyli dekoratif akustik sünger panel.' },
  { title: 'Akustik Sünger Yapıştırıcı', category: 'aksesuar', summary: 'Akustik sünger ve panellerin duvara montajı için kontak yapıştırıcı.' },

  // Paneller
  { title: 'Kumaş Kaplı Akustik Panel', category: 'kumaspanel', featured: true, summary: 'Akustik kumaşla kaplı, çerçeveli duvar paneli; ofis, toplantı ve eğitim alanlarında yankıyı azaltır.', highlights: ['Yüzlerce kumaş rengi', 'Özel ölçü üretim', 'Duvara veya tavana montaj'], usage: ['Ofis', 'Toplantı odası', 'Okul', 'Restoran'], apps: ['toplanti-odasi-ses-yalitimi', 'ofis-yanki-sorunu'] },
  { title: 'Desenli Kumaş Panel Serisi', category: 'kumaspanel', summary: 'Farklı desen ve geometrilerde kumaş kaplı akustik panel serisi (Bold, Börte, Double, Viyana vb.).' },
  { title: 'Yanmaz Sünger Panel', category: 'kumaspanel', summary: 'Yanmaz sünger çekirdekli, kumaş kaplı akustik panel.' },
  { title: 'Altıgen Petek Panel', category: 'kumaspanel', summary: 'Altıgen modüllerden oluşan dekoratif akustik duvar paneli.' },
  { title: 'Lineer Ahşap Akustik Panel', category: 'ahsap', featured: true, summary: 'Ahşap çıtalı, arkası akustik keçeli dekoratif duvar ve tavan paneli.', usage: ['Ofis', 'Otel lobisi', 'Konferans salonu'] },
  { title: 'Delikli Ahşap Akustik Panel', category: 'ahsap', summary: 'Mikro delikli ahşap yüzeyli akustik panel; salon ve amfilerde kullanılır.' },
  { title: 'Baffle Akustik Tavan', category: 'tavan', summary: 'Tavandan dikey asılan akustik baffle paneller; yüksek tavanlı alanlarda yankıyı azaltır.', usage: ['Açık ofis', 'Spor salonu', 'Restoran'] },
  { title: 'Kanopi Asma Tavan', category: 'tavan', summary: 'Tavandan yatay asılan akustik ada (kanopi) paneller.' },
  { title: 'Akustik Yüzer Tavan', category: 'tavan', summary: 'Tavandan bağımsız asılan, dekoratif ses yutucu tavan sistemi.' },
  { title: 'Oval Tavan ve Duvar Panelleri', category: 'tavan', summary: 'Oval formlu dekoratif akustik paneller.' },
  { title: 'Asimetrik Akustik Difüzör', category: 'difuzor', summary: 'Sesi farklı yönlere dağıtarak odada doğal ses alanı oluşturan asimetrik difüzör.' },
  { title: 'Simetrik Akustik Difüzör', category: 'difuzor', summary: 'Simetrik desenli dekoratif akustik difüzör.' },
  { title: 'Ahşap Akustik Difüzör', category: 'difuzor', summary: 'Masif veya kontrplak ahşaptan akustik difüzör.' },

  // Malzemeler
  { title: 'EPDM Ağır Ses Bariyeri', category: 'bariyer', featured: true, summary: 'Yüksek yoğunluklu EPDM esaslı ses bariyeri membranı; duvar, tavan ve tesisat yalıtımında ses geçişini keser.', usage: ['Ortak duvar', 'Tesisat boruları', 'Yat ve araç'], apps: ['ortak-duvar-ses-yalitimi'] },
  { title: 'Kauçuk Ağır Ses Bariyeri', category: 'bariyer', summary: 'Kauçuk esaslı yoğun ses bariyeri.' },
  { title: 'Mantar Ağır Ses Bariyeri', category: 'bariyer', summary: 'Mantar katkılı ses bariyeri.' },
  { title: 'Heavy Layer Ses Bariyeri', category: 'bariyer', summary: 'İnce ve yoğun ses kesici katman.', variants: [{ label: '2,5 mm', thickness: '2,5 mm' }] },
  { title: 'Tecsound Ses Yalıtım Membranı', category: 'bariyer', summary: 'Tecsound marka yüksek yoğunluklu ses yalıtım membranı.' },
  { title: 'Kauçuk Rulo Şilte', category: 'zemin', summary: 'Şap altı ve parke altında darbe sesini azaltan kauçuk şilte.', apps: ['zemin-ses-yalitimi', 'sap-alti-ses-yalitimi'] },
  { title: 'Mantarlı Kauçuk Şilte', category: 'zemin', summary: 'Mantar ve kauçuk karışımlı zemin ses yalıtım şiltesi.' },
  { title: 'Polietilen Köpük Şilte', category: 'zemin', summary: 'Parke ve laminat altında kullanılan hafif polietilen şilte.' },
  { title: 'Heraklith Akustik Levha', category: 'malzeme', summary: 'Ahşap yünü esaslı akustik levha.' },
  { title: 'Ses Yalıtım Bantları', category: 'aksesuar', summary: 'Profil ve birleşim noktalarında ses köprülerini önleyen yalıtım bantları.' },
  { title: 'Akustik Titreşim İzolatörü', category: 'aksesuar', summary: 'Makine ve askı sistemlerinde titreşimin yapıya geçmesini önleyen izolatör.', apps: ['jenerator-ses-yalitimi'] },

  // Kabinler
  { title: 'Telefon Görüşme Kabini', category: 'kabin', featured: true, summary: 'Açık ofiste tek kişilik telefon ve video görüşmeleri için ses yalıtımlı kabin.', highlights: ['Havalandırma ve aydınlatma dahil', 'Tekerlekli, taşınabilir', 'Kumaş renk seçenekleri'], usage: ['Açık ofis', 'Ortak çalışma alanı', 'Havalimanı'], apps: ['acik-ofis-gurultusu'] },
  { title: 'Akustik Çalışma Kabini', category: 'kabin', summary: 'Bir veya iki kişilik odaklanma ve çalışma kabini.' },
  { title: 'Akustik Toplantı Kabini', category: 'kabin', summary: '4–6 kişilik toplantılar için ses yalıtımlı kabin.' },
  { title: 'Ses Kabini (Stüdyo Kabini)', category: 'kabin', summary: 'Seslendirme ve kayıt için ses yalıtımlı stüdyo kabini.', apps: ['studyo-ses-yalitimi'] },

  // Ofis
  { title: 'Akustik Masa Seperatörü', category: 'ofis', summary: 'Masa üstüne monte edilen, ses yutucu ve görsel ayırıcı panel.', apps: ['acik-ofis-gurultusu'] },
  { title: 'Akustik Paravan', category: 'ofis', summary: 'Ayaklı, taşınabilir akustik bölme paneli.' },
  { title: 'Ses Yutucu Totem ve Küp', category: 'ofis', summary: 'Bekleme ve ortak alanlarda dekoratif ses yutucu objeler.' },

  // Kumaş
  { title: 'Camira Akustik Kumaş', category: 'kumas', summary: 'Panel kaplamaya uygun Camira akustik kumaş serileri (Blazer, Cara, Era, Lucia ve diğerleri).' },
  { title: 'Fibertex Akustik Kumaş', category: 'kumas', summary: 'Fibertex akustik kaplama kumaşı.' },
  { title: 'Soundtex Akustik Kumaş', category: 'kumas', summary: 'Soundtex akustik kaplama kumaşı.' },
  { title: 'Akustik Keçe', category: 'kumas', summary: 'Duvar kaplamada ve panel üretiminde kullanılan akustik keçe.' },

  // Tekstil
  { title: 'Akustik Kapı', category: 'tekstil', summary: 'Stüdyo, toplantı ve teknik hacimler için ses yalıtımlı kapı.', apps: ['studyo-ses-yalitimi'] },
  { title: 'Akustik Perde', category: 'tekstil', summary: 'Ses yutucu kumaştan perde; salon, sahne ve toplantı alanları için.' },
  { title: 'Sahne Perdesi', category: 'tekstil', summary: 'Tiyatro, konferans ve sinema salonları için motorlu veya manuel sahne perdesi.' },
  { title: 'Akustik Halı', category: 'tekstil', summary: 'Darbe sesini azaltan rulo ve karo akustik halı.' },
]

const S = (a: string, b: string): [string, string] => [a, b]

export const applications: AppSeed[] = [
  { title: 'Ortak Duvar Ses Yalıtımı', slug: 'ortak-duvar-ses-yalitimi', segment: 'bina', problem: 'Komşunuzun konuşmasını, televizyonunu veya müziğini duvardan duyuyorsanız sorun havadan ses geçişidir.', content: '## Neden olur?\nİnce tuğla ve gaz beton duvarlar, prizler ve tesisat boşlukları sesi kolayca iletir.\n## Doğru çözüm\nSes geçişini kesmek için kütle (ses bariyeri), boşluk ve ses emici dolgu birlikte kullanılır. Sadece akustik sünger yapıştırmak geçişi kesmez, oda içi yankıyı azaltır.', steps: [S('Kaynağı belirleme', 'Sesin duvardan mı, prizden mi, tavandan mı geldiğini tespit ediyoruz.'), S('Profil ve izolasyon bandı', 'Duvara temas etmeyen bağımsız bir karkas kuruyoruz.'), S('Dolgu ve bariyer', 'Boşluğa ses emici dolgu, üzerine ağır ses bariyeri uyguluyoruz.'), S('Kapatma', 'Çift kat alçıpan ile kapatıp derzleri sızdırmaz hale getiriyoruz.')], products: ['Bariyerli Bondex', 'EPDM Ağır Ses Bariyeri', 'Ses Yalıtım Bantları'] },
  { title: 'İki Duvar Arası Ses Yalıtımı', slug: 'iki-duvar-arasi-ses-yalitimi', segment: 'bina', problem: 'Yeni yapılan veya tadilattaki duvarlarda ses geçişini baştan önlemek istiyorsunuz.', content: 'Duvar örülürken iki katman arasına uygun malzeme koymak, sonradan yapılan uygulamalardan çok daha ekonomiktir.', steps: [S('Katman planı', 'Duvar kalınlığına göre dolgu ve bariyer seçimi.'), S('Uygulama', 'Boşluksuz ve köprüsüz yerleştirme.')], products: ['Bondex Sünger', 'Bariyerli Bondex'] },
  { title: 'Zemin Ses Yalıtımı (Üst Kat Ayak Sesi)', slug: 'zemin-ses-yalitimi', segment: 'bina', problem: 'Üst kattan ayak sesi, sandalye sürükleme ve top sesi geliyorsa sorun darbe sesidir.', content: 'Darbe sesi döşemeden yapıya iletilir. En etkili çözüm, kaynağın olduğu katta yüzer döşeme yapmaktır.', steps: [S('Şilte serimi', 'Döşemeye darbe sesi şiltesi serilir.'), S('Kenar bandı', 'Şap duvarlara değmeyecek şekilde kenar bandı uygulanır.'), S('Şap ve kaplama', 'Şap dökülür, üzerine parke veya seramik uygulanır.')], products: ['Kauçuk Rulo Şilte', 'Mantarlı Kauçuk Şilte', 'Polietilen Köpük Şilte'] },
  { title: 'Şap Altı Ses Yalıtımı', slug: 'sap-alti-ses-yalitimi', segment: 'bina', problem: 'Yeni binada katlar arası darbe sesini yönetmelik ve konfor için baştan çözmek istiyorsunuz.', content: 'Binalarda Gürültüye Karşı Korunma Yönetmeliği, katlar arası darbe sesi için sınır değerler tanımlar. Şap altı şilte bu değerlere ulaşmanın en yaygın yoludur.', steps: [S('Ürün seçimi', 'Kalınlık ve yoğunluğa göre şilte seçimi.'), S('Uygulama denetimi', 'Ses köprüsü oluşmaması için kenar ve ek yerleri kontrolü.')], products: ['Kauçuk Rulo Şilte', 'Mantarlı Kauçuk Şilte'] },
  { title: 'Tavan Ses Yalıtımı', slug: 'tavan-ses-yalitimi', segment: 'bina', problem: 'Üst kattan gelen sesleri azaltmak için kendi tavanınızda uygulama yapmak istiyorsunuz.', content: 'Kaynağın olduğu kata müdahale edemiyorsanız, yaylı askılarla bağımsız bir asma tavan ve içine ses emici dolgu uygulanır.', steps: [S('Askı sistemi', 'Titreşim izolatörlü askılar.'), S('Dolgu ve bariyer', 'Boşluğa dolgu, alçıpan arkasına bariyer.')], products: ['Akustik Titreşim İzolatörü', 'EPDM Ağır Ses Bariyeri'] },
  { title: 'Evlerde Ses Yalıtımı', slug: 'evlerde-ses-yalitimi', segment: 'bina', problem: 'Evinizde sokak, komşu veya tesisat gürültüsünden rahatsızsınız ve nereden başlayacağınızı bilmiyorsunuz.', content: 'Evde gürültünün kaynağı genellikle pencere, ortak duvar, zemin ve tesisattır. Önce kaynağı belirleyip en zayıf noktadan başlamak bütçeyi en verimli kullanmayı sağlar.', steps: [S('Ücretsiz keşif', 'Sorunun kaynağını yerinde tespit ediyoruz.'), S('Önceliklendirme', 'En çok fark yaratacak noktadan başlıyoruz.')], products: ['Bariyerli Bondex', 'Kauçuk Rulo Şilte'] },

  { title: 'Toplantı Odası Ses Yalıtımı ve Akustiği', slug: 'toplanti-odasi-ses-yalitimi', segment: 'ofis', problem: 'Toplantı odasında konuşmalar yankılanıyor, video görüşmelerde ses anlaşılmıyor veya konuşmalar dışarıdan duyuluyor.', content: '## İki ayrı sorun\nYankı (oda akustiği) ve ses sızması (ses yalıtımı) farklı çözümler gerektirir. Yankı için duvar ve tavana ses yutucu panel, sızma için duvar, kapı ve cam birleşimlerinde yalıtım gerekir.', steps: [S('Ölçüm', 'Oda ölçüsü ve yüzeylere göre gereken panel miktarını hesaplıyoruz.'), S('Panel yerleşimi', 'Kumaş kaplı panelleri konuşma yüksekliğinde konumlandırıyoruz.'), S('Kapı ve birleşimler', 'Gerekirse akustik kapı ve sızdırmazlık uyguluyoruz.')], products: ['Kumaş Kaplı Akustik Panel', 'Piramit Akustik Sünger', 'Akustik Kapı'] },
  { title: 'Ofis Yankı Sorunu', slug: 'ofis-yanki-sorunu', segment: 'ofis', problem: 'Cam, beton ve sert yüzeyli ofisinizde ses yankılanıyor, çalışanlar yoruluyor.', content: 'Modern ofislerde sert yüzeyler sesi yansıtır. Duvar ve tavanın bir kısmını ses yutucu yüzeylere çevirmek çınlama süresini belirgin şekilde kısaltır.', steps: [S('Alan analizi', 'Tavan yüksekliği ve yüzey malzemeleri.'), S('Çözüm', 'Duvar paneli, baffle veya kanopi tavan kombinasyonu.')], products: ['Kumaş Kaplı Akustik Panel', 'Baffle Akustik Tavan', 'Kanopi Asma Tavan'] },
  { title: 'Açık Ofis Gürültüsü', slug: 'acik-ofis-gurultusu', segment: 'ofis', problem: 'Açık ofiste telefon görüşmeleri ve sohbetler odaklanmayı zorlaştırıyor.', content: 'Açık ofiste üç araç birlikte kullanılır: sesi emen yüzeyler, sesi bloke eden ayırıcılar ve görüşmeler için kabinler.', steps: [S('Ayırıcılar', 'Masa seperatörü ve paravanlar.'), S('Kabinler', 'Telefon ve toplantı kabinleri.'), S('Tavan', 'Baffle veya kanopi paneller.')], products: ['Telefon Görüşme Kabini', 'Akustik Masa Seperatörü', 'Akustik Paravan', 'Baffle Akustik Tavan'] },
  { title: 'Çağrı Merkezi Ses Yalıtımı', slug: 'cagri-merkezi-ses-yalitimi', segment: 'ofis', problem: 'Çok sayıda eş zamanlı görüşmede arka plan gürültüsü müşteri deneyimini bozuyor.', content: 'Çağrı merkezlerinde masa ayırıcıları ve tavan çözümleri arka plan gürültüsünü azaltır.', steps: [S('Masa düzeni', 'Seperatör yüksekliği ve yerleşimi.'), S('Tavan', 'Ses yutucu tavan sistemleri.')], products: ['Akustik Masa Seperatörü', 'Baffle Akustik Tavan'] },

  { title: 'Stüdyo Ses Yalıtımı', slug: 'studyo-ses-yalitimi', segment: 'salon', problem: 'Kayıt odanızda dışarıdan ses giriyor veya kayıtlarda oda yankısı duyuluyor.', content: '## Yalıtım ve akustik birlikte\nStüdyoda önce ses yalıtımı (dışarıdan girişi ve dışarı kaçışı kesmek), sonra oda akustiği (yankı ve bas birikimini düzenlemek) yapılır.', steps: [S('Oda içinde oda', 'Bağımsız duvar ve tavan.'), S('Kapı', 'Akustik kapı ve sızdırmazlık.'), S('Akustik düzenleme', 'Sünger, bass trap ve difüzör yerleşimi.')], products: ['Piramit Akustik Sünger', 'Bass Trap Köşe Süngeri', 'Asimetrik Akustik Difüzör', 'Akustik Kapı', 'Ses Kabini (Stüdyo Kabini)'] },
  { title: 'Ev Sineması Ses Yalıtımı', slug: 'ev-sinema-odasi-ses-yalitimi', segment: 'salon', problem: 'Ev sinemanızın sesi diğer odalara ve komşulara gidiyor, odada bas sesler boğuk duyuluyor.', content: 'Ev sinemasında hem yalıtım hem de bas kontrolü önemlidir. Köşelere bass trap, yan duvarlara panel, arka duvara difüzör önerilir.', steps: [S('Yalıtım', 'Duvar ve kapı.'), S('Akustik', 'Bass trap, panel ve difüzör.')], products: ['Bass Trap Köşe Süngeri', 'Kumaş Kaplı Akustik Panel', 'Asimetrik Akustik Difüzör'] },
  { title: 'Konferans Salonu Akustiği', slug: 'konferans-salonu-ses-yalitimi', segment: 'salon', problem: 'Salonda konuşmacının sesi anlaşılmıyor, mikrofon sesi yankılanıyor.', content: 'Konferans salonlarında konuşma anlaşılırlığı için çınlama süresi düşürülmelidir. Arka duvar ve tavan en kritik yüzeylerdir.', steps: [S('Analiz', 'Hacim ve yüzeylere göre hesap.'), S('Uygulama', 'Ahşap veya kumaş paneller, akustik perde.')], products: ['Delikli Ahşap Akustik Panel', 'Kumaş Kaplı Akustik Panel', 'Akustik Perde'] },
  { title: 'Sinema Salonu Ses Yalıtımı', slug: 'sinema-salonu-ses-yalitimi', segment: 'salon', problem: 'Salonlar arası ses geçişi ve salon içi akustik düzenleme gerekiyor.', content: 'Sinema salonlarında komşu salonlar arasında yüksek yalıtım ve salon içinde kontrollü akustik gerekir.', steps: [S('Salonlar arası', 'Çift duvar ve bariyer.'), S('Salon içi', 'Duvar panelleri ve perdeler.')], products: ['Bariyerli Bondex', 'Kumaş Kaplı Akustik Panel', 'Sahne Perdesi'] },

  { title: 'Jeneratör Ses Yalıtımı', slug: 'jenerator-ses-yalitimi', segment: 'endustri', problem: 'Jeneratör çalıştığında çevreye ve binaya yüksek gürültü ve titreşim yayılıyor.', content: 'Jeneratör gürültüsü hem havadan hem titreşimle yayılır. Kabin veya oda yalıtımı, titreşim izolatörleri ve hava giriş-çıkış susturucuları birlikte düşünülmelidir.', steps: [S('Titreşim', 'Jeneratör altına izolatör.'), S('Kabin/oda', 'Bariyerli sünger ile iç kaplama.'), S('Havalandırma', 'Susturuculu menfezler.')], products: ['Bariyerli Bondex', 'Akustik Titreşim İzolatörü', 'Yanmaz Piramit Sünger'] },
  { title: 'Kompresör Odası Ses Yalıtımı', slug: 'kompresor-ses-yalitimi', segment: 'endustri', problem: 'Kompresör odasından yayılan gürültü çalışma alanlarını etkiliyor.', content: 'Kompresör odalarında yanmaz ses emici kaplama ve titreşim izolasyonu birlikte uygulanır.', steps: [S('Kaplama', 'Yanmaz akustik sünger.'), S('Titreşim', 'İzolatörler.')], products: ['Yanmaz Piramit Sünger', 'Akustik Titreşim İzolatörü'] },
  { title: 'Chiller ve Soğutma Grubu Ses Yalıtımı', slug: 'chiller-ses-yalitimi', segment: 'endustri', problem: 'Çatıdaki chiller veya soğutma grubu çevredeki daireleri ve komşu binaları rahatsız ediyor.', content: 'Açık alandaki ekipmanlarda akustik bariyer duvarlar ve titreşim izolasyonu kullanılır.', steps: [S('Ölçüm', 'Gürültü seviyesi ve yönü.'), S('Bariyer', 'Akustik paravan veya duvar.')], products: ['Akustik Titreşim İzolatörü', 'EPDM Ağır Ses Bariyeri'] },
  { title: 'Makine Dairesi Ses Yalıtımı', slug: 'makine-ses-yalitimi', segment: 'endustri', problem: 'Makine dairesi, asansör veya hidrofor sesi binaya yayılıyor.', content: 'Makine dairelerinde kaynağa yakın titreşim kesme ve oda içi ses emici kaplama birlikte en iyi sonucu verir.', steps: [S('Titreşim', 'Ekipman altı izolasyon.'), S('Kaplama', 'Bariyerli sünger.')], products: ['Bariyerli Bondex', 'Akustik Titreşim İzolatörü'] },
]

export const faqs = [
  { topic: 'urun', question: 'Akustik sünger ses yalıtımı yapar mı?', answer: 'Hayır, tek başına yapmaz. Akustik sünger oda içindeki yankıyı ve çınlamayı azaltır (ses yutma). Sesin duvardan geçmesini engellemek için ağır ses bariyeri, bağımsız karkas ve ses emici dolgudan oluşan bir ses yalıtımı sistemi gerekir. Bariyerli süngerler bu iki işlevi kısmen birleştirir.' },
  { topic: 'urun', question: 'Ses yutma ile ses yalıtımı arasındaki fark nedir?', answer: 'Ses yutma, ses enerjisinin bir yüzeyde emilip yansımamasıdır ve oda içindeki akustiği iyileştirir. Ses yalıtımı ise sesin bir hacimden diğerine geçmesini engellemektir. Toplantı odasında yankı varsa ses yutucu, komşudan ses geliyorsa ses yalıtımı gerekir.' },
  { topic: 'urun', question: 'Piramit mi yumurta sünger mi almalıyım?', answer: 'İkisi de oda içi yankıyı azaltır. Piramit sünger genellikle daha yoğun ve daha profesyonel görünümlüdür, stüdyo ve toplantı odalarında tercih edilir. Yumurta sünger daha ekonomiktir. Kalınlık arttıkça daha düşük frekanslarda etki artar.' },
  { topic: 'urun', question: 'Yanmaz sünger ne zaman gerekir?', answer: 'Okul, hastane, otel, AVM, konferans salonu gibi kamuya açık alanlarda ve yangın yönetmeliğinin denetlendiği projelerde yanmaz ürün kullanılmalıdır. Proje dosyası için yangın sınıfı belgesini talep edebilirsiniz.' },
  { topic: 'uygulama', question: 'Akustik sünger nasıl yapıştırılır?', answer: 'Temiz ve tozsuz yüzeye kontak sünger yapıştırıcı hem süngere hem duvara ince sürülür, birkaç dakika bekletilip bastırılarak yapıştırılır. Kiralık evlerde sökülebilir montaj için panel arkasına MDF veya çift taraflı montaj bandı kullanılabilir.' },
  { topic: 'uygulama', question: 'Montaj hizmeti veriyor musunuz?', answer: 'Evet. İstanbul ve çevresinde keşif ve montaj ekibimizle hizmet veriyoruz. Diğer şehirlerde proje büyüklüğüne göre montaj planlıyor veya uygulama desteği sağlıyoruz.' },
  { topic: 'uygulama', question: 'Komşudan gelen ses için ne yapmalıyım?', answer: 'Önce sesin türünü belirleyin: konuşma ve TV sesi havadan sestir ve duvar yalıtımı gerektirir; ayak sesi ise darbe sesidir ve en iyi kaynağın olduğu katta zemin yalıtımıyla çözülür. Ücretsiz keşif ile doğru çözümü belirleyebiliriz.' },
  { topic: 'siparis', question: 'Neden sitede fiyat yazmıyor?', answer: 'Fiyat; ölçü, kalınlık, renk, miktar ve teslimat yerine göre değişiyor. Yanlış ürün almanızı önlemek için ihtiyacınızı dinleyip size özel fiyat veriyoruz. Mesai saatlerinde 15 dakika içinde dönüş yapıyoruz.' },
  { topic: 'siparis', question: 'Türkiye’nin her yerine gönderim yapıyor musunuz?', answer: 'Evet, Türkiye’nin her iline kargo veya ambar ile gönderim yapıyoruz. Yurt dışı siparişler için ihracat ekibimizle iletişime geçebilirsiniz.' },
  { topic: 'siparis', question: 'Özel ölçü ve renk üretimi yapıyor musunuz?', answer: 'Evet. Kendi üretim tesisimizde özel ölçü kesim, renk ve kumaş seçenekleriyle üretim yapabiliyoruz. Minimum miktar ürüne göre değişir.' },
  { topic: 'genel', question: 'Numune alabilir miyim?', answer: 'Proje bazında renk ve malzeme numunesi gönderebiliyoruz. Teklif formunda numune isteğinizi belirtmeniz yeterli.' },
  { topic: 'genel', question: 'Teknik föy ve sertifika alabilir miyim?', answer: 'Ürünlerin teknik föy, yangın sınıfı ve ses yutma test raporlarını proje dosyanız için paylaşıyoruz. Ürün sayfalarındaki belgeler bölümüne bakabilir veya bizden talep edebilirsiniz.' },
] as const

export const articles = [
  { title: 'Akustik Sünger Ses Yalıtımı Yapar mı?', kind: 'sss', excerpt: 'En sık karıştırılan konu: akustik sünger yankıyı azaltır, ama duvardan geçen sesi kesmez. Farkı ve doğru çözümü anlatıyoruz.', content: '## Kısa cevap: Hayır\nAkustik sünger, oda içindeki yansımaları emerek yankıyı azaltır. Sesin duvardan komşuya veya komşudan size geçmesini ise engellemez.\n## Neden?\nSes yalıtımı kütle, boşluk ve bağımsızlık ister. Hafif ve gözenekli bir sünger, ses enerjisinin duvarı titreştirmesini durduramaz.\n## Ne zaman akustik sünger?\n- Stüdyo ve podcast odası\n- Toplantı odasında yankı\n- Ev sinemasında bas ve yansıma kontrolü\n## Ne zaman ses yalıtımı?\n- Komşu sesi\n- Ortak duvar\n- Gürültülü makine dairesi\nEmin değilseniz sorunu bize anlatın; doğru çözümü ücretsiz önerelim.', products: ['Piramit Akustik Sünger', 'Bariyerli Bondex'], apps: ['ortak-duvar-ses-yalitimi'] },
  { title: 'Havadan Ses ile Darbe Sesi Arasındaki Fark', kind: 'teknik', excerpt: 'Komşunun televizyonu ile üst kattaki ayak sesi aynı yöntemle çözülmez. İki ses türünü ve çözümlerini açıklıyoruz.', content: '## Havadan ses\nKonuşma, müzik ve televizyon sesi havada yayılır, duvarı titreştirerek diğer tarafa geçer. Çözüm: kütleli ve bağımsız duvar sistemi.\n## Darbe sesi\nAyak sesi, düşen eşya ve sandalye sürüklenmesi döşemeye doğrudan çarpar ve yapı içinde yayılır. Çözüm: kaynağın olduğu katta yüzer döşeme ve şap altı şilte.', products: ['Kauçuk Rulo Şilte', 'EPDM Ağır Ses Bariyeri'], apps: ['zemin-ses-yalitimi', 'ortak-duvar-ses-yalitimi'] },
  { title: 'Toplantı Odası Akustiği İçin Kaç Panel Gerekir?', kind: 'rehber', excerpt: 'Oda ölçüsüne göre panel miktarını kabaca hesaplamanın yolu ve yerleşimde dikkat edilecek noktalar.', content: '## Kabaca hesap\nToplantı odalarında duvar ve tavan yüzeyinin belirli bir kısmının ses yutucu olması yankıyı belirgin şekilde azaltır. Kesin miktar oda hacmine, mobilyalara ve yüzey malzemelerine göre hesaplanır.\n## Yerleşim\n- Paneller konuşma yüksekliğinde (90–210 cm) daha etkilidir\n- Karşılıklı paralel duvarlardan en az birine panel koyun\n- Cam duvarlar için tavan çözümleri tercih edin\nOda ölçünüzü gönderin, panel adedini ve yerleşimi ücretsiz çıkaralım.', products: ['Kumaş Kaplı Akustik Panel'], apps: ['toplanti-odasi-ses-yalitimi', 'ofis-yanki-sorunu'] },
] as const

export const partners = ['A Firması', 'B Firması', 'C Firması', 'D Firması', 'E Firması', 'F Firması', 'G Firması', 'H Firması']
