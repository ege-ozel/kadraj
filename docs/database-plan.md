# Kadraj — veri ve kimlik doğrulama planı (30.12.2026)

**Durum:** Karar bekliyor. Henüz hiçbir bulut kaynağı, Google OAuth istemcisi, API anahtarı veya ücretli plan oluşturulmadı.

## İhtiyaç
- Google ile giriş; arşiv giriş yapmadan okunabilir.
- Listem, İzlediklerim, tercihlerin cihazlar arasında eşleşmesi.
- Kimlikler değişmeden mevcut `kadraj.1` localStorage kaydını ilk girişte içe aktarma. Kaydetme/izleme durumlarını ayrı alanlar olarak senkronize et; boole değişiklikleri ve silme işlemleri için son güncelleme/tombstone kuralı belirle.
- Arşiv verileri şimdilik GitHub Pages'te statik kalabilir. Film puanları, türler, afiş ve kaynaklar kullanıcı verisinden ayrıdır.
- SQL tercih edilirse Cloudflare D1 (SQLite) + Workers değerlendirilecek; Google OAuth/OIDC ve sunucu tarafı oturum doğrulaması gerekecek. Firebase Auth + Firestore (Spark) daha az bakım gerektiren alternatif; Supabase PostgreSQL/Auth ücretsiz projelerinde düşük etkinlik halinde duraklama riski var.

## İlişkisel model (taslak, sağlayıcıdan bağımsız)
| Tablo | Anahtar / alanlar |
|---|---|
| films | id (mevcut sabit Kadraj ID), imdb_id UNIQUE, title, title_tr, year, genre, metadata |
| genres | id/slug UNIQUE, name |
| film_genres | film_id FK, genre_id FK, PRIMARY KEY(film_id,genre_id) |
| users | id, google_sub UNIQUE (sağlayıcı doğrulamasından), created_at |
| user_films | user_id FK, film_id FK, saved, seen, saved_updated_at, seen_updated_at, PRIMARY KEY(user_id,film_id) |
| user_preferences | user_id FK, collection_slug, filters, sorting, view, page, updated_at; PRIMARY KEY(user_id,collection_slug) |

`film_genres` çoktan çoğa ilişki: bilim kurgu ve fantastik aynı filmde bir arada olabilir. Aksiyon & Komplo ana arşivi savaş/bilim kurgu/fantastik üyeliği olmayanları gösterir. Film kimlikleri ve IMDb kimliği değişmez; kullanıcı kütüphanesi tüm koleksiyonları keser.

## Uygulama sırası
1. Sağlayıcı ve ücretsiz planı kararlaştır; varsa ayrı bir geliştirme projesinde başla.
2. Giriş, kullanıcıya özel erişim kuralları, oturum ve çıkış, yerel kayıtların güvenli birleştirilmesi.
3. Arşiv katalog verisini ancak yönetim paneli/dinamik editör gerektiğinde veritabanına taşı.
4. Yetki, farklı hesaplar arası erişim izolasyonu, çevrimdışı davranış, silme ve senkronizasyon testleri; hiçbir gizli anahtarı public repo/JS içine koyma.

## Resmî dokümanlar
- Cloudflare D1: https://developers.cloudflare.com/d1/platform/pricing/
- Cloudflare Workers: https://developers.cloudflare.com/workers/platform/pricing/
- Firebase Firestore: https://firebase.google.com/docs/firestore/pricing
- Firebase Google Auth: https://firebase.google.com/docs/auth/web/google-signin
- Supabase duraklama: https://supabase.com/docs/guides/platform/free-project-pausing
