# Kadraj · Seçkili film arşivi

726 film içeren seçkili aksiyon, suç, komplo, savaş, bilim kurgu, fantastik ve derin sinema arşivi. Türkçe/İngilizce arama, URL ile kalıcı filtreleme, yerel izleme listesi, IMDb kaynak bağlantıları ve editoryal puanlar.

IMDb puanları 29.12.2026, 31.12.2026 ve 01.01.2027 tarihli anlık değerlerdir. Kadraj AI puanı alt metin, sinematografi ve senaryonun ortalamasıdır; gerçekçilik, çap ve aksiyon ayrı değerlendirilir. 79 yerel afiş önceliklidir. Kalan 647 film, Stremio geliştirici kılavuzunda belgelenen [MetaHub görsel adresi](https://stremio.github.io/stremio-addon-guide/step3) üzerinden tam IMDb kimliğiyle afiş yükler. Uzak servise bağımlıdır; yüklenemeyen afişlerde tipografik yer tutucu gösterilir. API anahtarı gerekmez. Yerel afiş stokuna ekleme yapılırsa `posterMissing: false` ve `posterPath` yeterlidir. Yeni eklenen filmlerin yönetmen derecelendirmeleri arşiv örneklemiyle sınırlı olabilir.

Yerel kullanım: `python -m http.server 8000 --directory dist`.

Arayüz: Keşfet, 16 film/sayfa, 300 ms arama gecikmesi (en az 2 karakter), URL ile paylaşılabilir filtre/sayfa durumu, koleksiyon bazlı localStorage tercihleri. `dist/version.json` ve HTML `app-version` sürümü her dağıtımda güncellenir; sitedeki güncelleme kontrolü kişisel kayıtları silmeden yeni sürümü açar.


Türkçe gösterim adları mevcut arama takma adlarından ayrı `titleTR` alanında saklanır. Arama eşleşme algoritması ve eski takma adlar değişmemiştir. Aynı Türkçe ve özgün başlık tekrarlanmaz.

Arşiv, 726 benzersiz filmi Aksiyon, Suç & Komplo, Savaş, Bilim Kurgu, Fantastik ve Derin Sinema koleksiyonlarına ayırır. Kategoriler `dist/genres.js` içinde film kimliğine göre çoklu üyelik olarak tutulur; özel tür etiketi olmayanlar veya açık ana arşiv üyeliği bulunanlar ana arşivde kalır. Her koleksiyonun arama, filtre, sıralama, sayfa ve Keşfet durumu ayrıdır; Listem/İzlediklerim globaldir.

Veritabanı ve Google giriş planı: [docs/database-plan.md](docs/database-plan.md). Tür kararları: [docs/genre-policy.md](docs/genre-policy.md).

Her film için altı kısa editoryal puan gerekçesi `dist/reasons.js` dosyasında sabit film kimliğine göre tutulur (çap, aksiyon, gerçekçilik, alt metin, sinematografi, senaryo). Kart ve tablo puanlarına dokununca film bazlı açıklama açılır; film detaylarında tüm gerekçeler yan yana görülebilir. Kadraj rozeti klaket simgesiyle gösterilir; `aiScore` anahtarı mevcut filtre ve kayıt uyumluluğu için korunur. Gerekçeler mevcut editoryal değerlendirmelerin açıklaması olup yeni, bağımsız sahne sahne inceleme iddiası taşımaz.

Puan açıklamaları açık ve doğal Türkçe ile yazılır: puanın nedenini, varsa güçlü ve zayıf yönleri, hikâyeye özgü bir gözlemle anlatır. Gerçekçilik gerçek dünyada mümkün olmayı değil, filmin kendi kuralları ve olayları açıklama biçimini değerlendirir. Mevcut puanlar korunmuştur. Belirsiz İzlerken notlarının yalnızca gösterilen metni güncellenir; mevcut arama metni olduğu gibi kalır.

31.12.2026 koleksiyon denetimi: The Grey (Hayatta Kalma) ve The Game (Psikolojik Gerilim) Diğer Gerilim’e; Rambo: First Blood Part II Savaş’a alındı. Act of Valor iki koleksiyondaki tek kayda bağlı. Bilim kurgu/fantastik/diğer gerilimde öneri, Kadraj ve kurgu içi gerçekçilikle belirlenir; aksiyon ve çap zorunlu değildir. Eski ana arşiv puanları ve öneri koşulları aynıdır.

31.12.2026 bilim kurgu genişletmesi: 137 yeni, tekil IMDb kimliği doğrulanmış film; her filmde altı editoryal puan, altı gerekçe, özet, izleme notu ve afiş adresi. İlk 411 filmin kimliği ve puanları korunmuştur. Yeni filmler 412–548 kimliklerine sahiptir. Mevcut yönetmen profilleri korunmuş, yeni yönetmenler için doğrulanmış arşiv örneklemi kullanılmıştır.

01.01.2027: dört tür ve türden bağımsız Derin Sinema seçkisi tek Türler açılır menüsündedir. Savaş/kurgu/fantastik yapımlar ana arşive dahil edilmez. The Grey ve The Game, aksiyon/hayatta kalma ve psikolojik komplo alt türleri olarak ana arşive geri alındı; Act of Valor yalnızca Savaş altında yer alır. Önceki Diğer Gerilim URL’leri ana arşive yönlenir. Derin Sinema, türler arasında ortak üyelik destekler; öneri koşulu Kadraj ≥8 ve alt metin ≥9.

01.01.2027 ikinci genişletme: 120 özgün Derin Sinema kaydı ve 58 ek bilim kurgu filmi, toplam 178 yeni film. Toplam 726 benzersiz film. Koleksiyon üyelikleri: {'all': 338, 'war': 69, 'scifi': 218, 'fantasy': 22, 'deep': 241}. Yerli sinemada Demirkubuz, Ceylan, Güney ve Ökten; uluslararası seçkide başta Noé, Haneke, Bergman, Tarkovsky, Lynch, Kieślowski ve uluslararası auteur sineması. Her yeni film için kontrol edilen IMDb kimliği ve puanı, 6 editoryal gerekçe, özgün özet ve izleme notu. Mevcut puanlar, film kimlikleri ve kullanıcı listeleri değişmedi.
