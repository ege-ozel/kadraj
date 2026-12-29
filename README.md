# Kadraj · Aksiyon ve Komplo

411 film içeren seçkili aksiyon, casusluk, politik/askerî gerilim ve suç arşivi. Türkçe/İngilizce arama, URL ile kalıcı filtreleme, yerel izleme listesi, IMDb kaynak bağlantıları ve editoryal puanlar.

IMDb puanları 29.12.2026 tarihli anlık değerlerdir. Kadraj AI puanı alt metin, sinematografi ve senaryonun ortalamasıdır; gerçekçilik, çap ve aksiyon ayrı değerlendirilir. 79 yerel afiş önceliklidir. Kalan 332 film, Stremio geliştirici kılavuzunda belgelenen [MetaHub görsel adresi](https://stremio.github.io/stremio-addon-guide/step3) üzerinden tam IMDb kimliğiyle afiş yükler. Uzak servise bağımlıdır; yüklenemeyen afişlerde tipografik yer tutucu gösterilir. API anahtarı gerekmez. Yerel afiş stokuna ekleme yapılırsa `posterMissing: false` ve `posterPath` yeterlidir. Yeni eklenen filmlerin yönetmen derecelendirmeleri arşiv örneklemiyle sınırlı olabilir.

Yerel kullanım: `python -m http.server 8000 --directory dist`.

Arayüz: Keşfet, 16 film/sayfa, 300 ms arama gecikmesi (en az 2 karakter), URL ile paylaşılabilir filtre/sayfa durumu, koleksiyon bazlı localStorage tercihleri. `dist/version.json` ve HTML `app-version` sürümü her dağıtımda güncellenir; sitedeki güncelleme kontrolü kişisel kayıtları silmeden yeni sürümü açar.


Türkçe gösterim adları mevcut arama takma adlarından ayrı `titleTR` alanında saklanır. Arama eşleşme algoritması ve eski takma adlar değişmemiştir. Aynı Türkçe ve özgün başlık tekrarlanmaz.
