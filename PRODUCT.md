# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Bozhan Bozanoğlu'nun kişisel oyun geliştirici portfolyosu. Üç ziyaretçi grubu eşit öncelikte:

- Oyun stüdyolarında staj veya junior pozisyon için değerlendirme yapan işe alımcılar.
- Game jam veya indie proje için ekip arkadaşı arayan geliştiriciler.
- Akademik çevre: hocalar, burs ve program başvuruları.

Ortak iş: kısa sürede "bu kişi ne yapabiliyor, ne üretmiş, ekibe ne katar?" sorusunu yanıtlamak.

## Product Purpose

Ziyaretçiyi Bozhan'la iletişime geçirmek. Başarı ölçüsü: ziyaretçi e-posta gönderir veya LinkedIn'den ulaşır. Oyunları oynamak ve GitHub'a bakmak bu kararı destekleyen adımlardır.

## Positioning

Çok yönlü geliştirici: kod, oyun tasarımı ve art tek kişide. Jam'lerde ekip neye ihtiyaç duyuyorsa onu üstlenir (programcı, level designer, pixel artist). Her projede rolü açıkça yazılır; iddialar ödüller ve oynanabilir oyunlarla desteklenir.

## Operating Context

- İşe alımcılar siteye CV veya LinkedIn bağlantısından gelir, kısa göz gezdirir.
- Jam takımları itch.io ve Discord bağlantılarından gelir, oyunları oynamak ister.
- Masaüstü ve mobil tarayıcı; Türkçe ve İngilizce ziyaretçiler.

## Capabilities and Constraints

- Statik tek sayfa (HTML/CSS/JS), derleme yok. GitHub Pages `main` dalından yayınlar: https://bozbey36.github.io
- İçerik `data.js`'te; her metin iki dilli (`tr` / `en`), `?lang=en` ile geçiş.
- Bölümler: profil ve tanıtım, beceriler, istatistikler, oyun projeleri (rol filtresi: dev / design / art), art koleksiyonları, iletişim bağlantıları.
- Her oyunun ayrıntı görünümü `/#<proje-id>`: açıklama, katkılar, süreç notu, ekran görüntüleri, lightbox, oynama bağlantısı.
- İndirilebilir CV yok (karar verilmedi).
- Rol unvanları (`myRole`, örn. "Programmer & Level Designer") ve sektörde Türkçede de kullanılan tür adları (Roguelike, Platformer) bilinçli olarak İngilizce kalır.

## Brand Commitments

- İsim: Bozhan Bozanoğlu. Başlık: "Game Developer & Designer · Unity · Pixel Art · 3D".
- Ses: birinci şahıs, sade ve dürüst. Zayıf yönler de yazılır (örn. Versatil'de level design'ın yeterli olmadığı). Abartı ve pazarlama dili yok.
- Metinde "mağaza", "dükkân", "satın al" gibi ifadeler kullanılmaz.

## Evidence on Hand

- Oyunlar (`assets/games/`): Versatil (Kingdom Jam özel jüri ödülü, 2026), CyberPunch: Glitchrunners (2026), Trick or Void (2025), Robutton (First Class Game Jam birinciliği, 2024). Kapak ve ekran görüntüleri mevcut.
- Art (`assets/art/`): modüler ortaçağ salonu asset paketi (Blender), Viking karakter sculpt (ZBrush).
- Profil fotoğrafı: `assets/profile.jpg`.
- Bağlantılar: itch.io, GitHub, LinkedIn, e-posta.
- Yok: referans/testimonial, basın, oyuncu sayıları, indirme istatistikleri. Uydurulmaz.

## Product Principles

1. Rol netliği: her projede Bozhan'ın ne yaptığı ilk bakışta okunur.
2. Kanıt önce: iddia yerine oynanabilir oyun, ekran görüntüsü ve ödül.
3. Üç yön birden: kod, tasarım ve art eşit ağırlıkta görünür; biri diğerini gölgelemez.
4. İletişim her yerden bir adım uzakta.
5. İki dil eşit: hiçbir metin yalnızca tek dilde kalmaz.

## Accessibility & Inclusion

- Dokunma hedefleri en az 44px.
- `prefers-reduced-motion` desteklenir; yanıp sönen veya kendiliğinden kayan öğe yok.
- Büyük harfle gösterilen İngilizce metinde `lang="en"` (Türkçe "i/İ" dönüşümü sorunu).
- 320px genişlikte yana kayma olmaz.
