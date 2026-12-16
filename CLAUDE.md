# Portfolyo sitesi — Bozhan Bozanoğlu

Statik, derlemesiz tek sayfa. GitHub Pages `main` dalından yayınlar: https://bozbey36.github.io/
Bu dosya da sitede herkese açık sunulur (`.nojekyll`): içine gizli bilgi yazma.

## Yapı

- `index.html` — yalnızca iskelet; metinlerin çoğu JS ile doldurulur.
- `data.js` — bütün içerik (`window.PORTFOLIO`: `profile`, `roles`, `projects`, `art`). Metinler iki dilli: `{ tr: "...", en: "..." }`.
- `app.js` — içeriği çizer; arayüz metinleri `UI` sözlüğünde (`t("anahtar")`), içerik metinleri `L(değer)` ile.
- `styles.css` — tek CSS dosyası; renk ve ölçü değişkenleri en üstteki `:root`'ta.
- Görseller: `assets/games/<proje-id>/`, `assets/art/<koleksiyon>/`.

## Çalıştırma

- `serve.ps1` → http://localhost:5173/ (`.claude/launch.json` içinde `portfolio`).
- Port doluysa başka bir oturumun sunucusu çalışıyordur; yeni sunucu açma, adresi doğrudan aç.

## Yayınlama

- `main`'e push → Pages ~30 sn içinde yayınlar. Push etmeden önce kullanıcıya sorma (kullanıcının izni var); force-push ve geçmiş yeniden yazma için yine sor.
- **CSS, JS veya `data.js` değişince `index.html`'deki `?v=N` değerini üç yerde birden bir artır.** Pages dosyaları 10 dk önbellekte tutar; artırılmazsa ziyaretçi yeni HTML ile eski JS'i karıştırır ve sayfa bozulur.
- Commit mesajları Türkçe.

## Tasarım kuralları

- Tema: "gece açık oyun dükkânı". Koyu zemin, fosfor yeşili neon (ana vurgu), tabela turuncusu, pirinç; krem kâğıt.
- Retro his yazıyla değil eşyalarla verilir (tente, neon tabela, vitrin, delikli pano, raf + etiket, arcade tuşu, kartuş, termal fiş, üye kartı). Metne "mağaza/dükkân/satın al" gibi ifadeler koyma.
- Yeni renk ekleme; `:root`'taki değişkenleri kullan. `styles.css` başındaki renk şeması notuna uy.
- Yanıp sönen, dönen, kendiliğinden kayan öğe yok. Hover'da 2px kalkma, basınca inme yeterli. `prefers-reduced-motion` kuralı korunur.
- Dokunma hedefleri en az 44px.

## İki dil

- Her yeni metin hem `tr` hem `en` alır; arayüz metni `UI` sözlüğüne eklenir.
- `text-transform: uppercase` sayfa dili `tr` iken "i"yi "İ" yapar. Büyük harfle gösterilen İngilizce metne `lang="en"` ver (örn. oyun adları, roller, `hero__sub`).

## Kontrol

- 1440, 1024, 390 ve 320 genişliklerinde bak; 320'de yana kayma olmamalı (`scrollWidth === innerWidth`).
- Bir oyunu aç (`/#<proje-id>`) ve fişi, ekran görüntülerini, lightbox'ı dene. TR/EN geçişini dene (`?lang=en`).
- taste-skill düzen denetleyicisi (Chrome yok, Edge kullanılır):

  ```powershell
  $env:CHROME_PATH="C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
  node "$env:USERPROFILE\.claude\plugins\cache\taste-skill\taste-skill\2.5.1\skills\taste-skill\assets\layout\check.mjs" --url index.html --profile .taste-skill/chrome-check --sizes 1440x900,390x844
  ```

  `edge-left/right`, `screen-height`, `screen-short`, `hero-fold` uyarıları kitin kendi şablonuna özgü; bu site için yok sayılabilir. `collide`, `spill`, `off-viewport` gerçek sorundur. İş bitince `.taste-skill/` klasörünü sil.
