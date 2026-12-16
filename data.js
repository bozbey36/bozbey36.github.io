/* =========================================================
   PORTFOLYO VERİLERİ — siteyi güncellemek için yalnızca bu dosyayı düzenle.
   İki dilli metinler { tr: "...", en: "..." } biçiminde yazılır.
   Tek dilde kalabilecek metinler (isimler, araçlar) düz yazılabilir.
   Görseller /assets klasöründe. Boş bırakılan alanlar sitede gizlenir.
   ========================================================= */

window.PORTFOLIO = {
  profile: {
    name: "Bozhan Bozanoğlu",
    title: "Game Developer & Designer",
    subtitle: "Unity · Pixel Art · 3D",
    available: true, // "İş tekliflerine açık" rozeti
    avatar: "assets/profile.jpg?v=2",
    intro: {
      tr: "Unity ile oyun geliştiren, oyun tasarımı yapan ve art tarafında da üreten bir geliştiriciyim. Kod yazarken de çizerken de aynı soruyu soruyorum: bu, oyuncuya iyi hissettiriyor mu?",
      en: "I build games in Unity, design them, and make art for them too. Whether I'm writing code or drawing, I ask the same question: does this feel good to the player?"
    },
    about: [
      {
        tr: "Game jam'lerde kısa sürede oynanabilir bir şey çıkarmayı seviyorum. Bazen programcı, bazen level designer, bazen pixel artist olarak; ekip neye ihtiyaç duyuyorsa onu üstleniyorum.",
        en: "I love shipping something playable in a short time at game jams. Sometimes as a programmer, sometimes as a level designer, sometimes as a pixel artist — I take on whatever the team needs."
      },
      {
        tr: "Robutton ile First Class Game Jam'i birincilikle bitirdik. Programcısı ve level designer'ı olduğum 3D aksiyon-bulmaca oyunu Versatil ise Kingdom Jam'de özel jüri ödülü aldı.",
        en: "Robutton won first place at First Class Game Jam. Versatil, a 3D action-puzzle game where I was the programmer and level designer, received a special jury award at Kingdom Jam."
      },
      {
        tr: "Art tarafında Aseprite ve Krita ile 2D karakter, prop ve animasyon; Blender, ZBrush ve Maya ile 3D modelleme yapıyorum. Ekip çalışmasına hızlı uyum sağlayan, sorumluluk alan ve öğrenmeye açık biriyim.",
        en: "On the art side, I make 2D characters, props and animation with Aseprite and Krita, and 3D models with Blender, ZBrush and Maya. I adapt quickly to teams, take ownership, and I'm always eager to learn."
      }
    ],
    heroFacts: { tr: "Dijital Oyun Tasarımı, Doğu Akdeniz Üniversitesi · İngilizce B1", en: "Digital Game Design, Eastern Mediterranean University · English B1" },
    facts: [
      [{ tr: "Eğitim", en: "Education" }, { tr: "Dijital Oyun Tasarımı, Doğu Akdeniz Üniversitesi (devam ediyor)", en: "Digital Game Design, Eastern Mediterranean University (ongoing)" }],
      [{ tr: "Ekip", en: "Team" }, { tr: "Teppen Team — Game Developer, Designer & Artist", en: "Teppen Team — Game Developer, Designer & Artist" }],
      [{ tr: "Diller", en: "Languages" }, { tr: "Türkçe (anadil), İngilizce (B1)", en: "Turkish (native), English (B1)" }]
    ],
    skills: [
      {
        name: { tr: "Geliştirme", en: "Development" },
        items: ["Unity", "C#", "Visual Studio", { tr: "Gameplay programlama", en: "Gameplay programming" }, { tr: "UI entegrasyonu", en: "UI implementation" }]
      },
      {
        name: { tr: "Tasarım", en: "Design" },
        items: [{ tr: "Oyun fikri geliştirme", en: "Game concepting" }, { tr: "Level tasarımı", en: "Level design" }, "Game feel", { tr: "UI tasarımı", en: "UI design" }, { tr: "Takım iletişimi", en: "Team communication" }]
      },
      {
        name: { tr: "Art", en: "Art" },
        items: ["Aseprite", "Krita", { tr: "2D animasyon", en: "2D animation" }, "Blender", "ZBrush", "Autodesk Maya"]
      }
    ],
    stats: [
      { value: "4", label: { tr: "Game jam oyunu", en: "Game jam games" } },
      { value: "2", label: { tr: "Jam ödülü", en: "Jam awards" } },
      { value: "3", label: { tr: "Rol: kod, tasarım, art", en: "Roles: code, design, art" } }
    ],
    links: {
      email: "bozhans34@gmail.com",
      itch: "https://boz-bey.itch.io",
      github: "https://github.com/bozbey36",
      linkedin: "https://www.linkedin.com/in/bozhan-bozano%C4%9Flu-0aa159298/"
    }
  },

  // Filtre anahtarları — etiketleri app.js içindeki çeviri tablosunda
  roles: ["dev", "design", "art"],

  projects: [
    {
      id: "versatil",
      title: "Versatil",
      tagline: {
        tr: "Steampunk aksiyon-bulmaca. Minicik bir simyacı ve ruhu, dev bir atölyede.",
        en: "Steampunk action-puzzle. A tiny alchemist and his spirit in a giant workshop."
      },
      featured: true,
      year: "2026",
      genre: ["Hack and Slash", { tr: "Bulmaca", en: "Puzzle" }, "3D", "Steampunk"],
      roles: ["dev", "design"],
      platform: "Windows",
      engine: "Unity 6",
      tools: ["Unity", "C#"],
      team: { tr: "3 kişi", en: "3 people" },
      duration: { tr: "48 saat", en: "48 hours" },
      myRole: "Programmer & Level Designer",
      status: { tr: "Yayında", en: "Released" },
      jam: "GDND x EMU ACM — Kingdom Jam",
      color: "#8a5a1f",
      cover: "assets/games/versatil/cover.webp",
      screens: [
        "assets/games/versatil/shot1.jpg",
        "assets/games/versatil/shot6.jpg",
        "assets/games/versatil/shot3.jpg",
        "assets/games/versatil/shot5.jpg",
        "assets/games/versatil/shot4.jpg",
        "assets/games/versatil/shot2.jpg"
      ],
      video: "",
      description: {
        tr: "Gururlu bir Viktorya dönemi simyacısı olan Alistair, kendi büyüme iksirini berbat eder ve on santime küçülür. Atölyesi dev bir arenaya, kurmalı oyuncakları düşmana dönüşür. Gerçek boyunu hatırlayan tek şey, yıllarca kavanozda tuttuğu küçük ruh Versatil'dir. Birlikte savaşır, bağı canlı tutar ve eski boyuna dönmeye çalışırsın. Hafif ve ağır saldırı, parry, kilitlenme, dash ve iki yetenekli üçüncü şahıs dövüş; yetenekler Versatil'in takımyıldızından seçilir.",
        en: "Alistair, a proud Victorian alchemist, botched his own growth potion. Now he is ten centimetres tall, his workshop is a giant arena, and his wind-up toys want him gone. The only thing that remembers his true size is Versatil, the little spirit he kept in a jar for years. Fight together, keep the bond alive, and grow back to full size. Third-person combat with light and heavy attacks, parry, lock-on, dash and two skills picked from Versatil's constellation."
      },
      contributions: [
        { tr: "Oyunun bütün programlaması: dövüş, parry ve kilitlenme, Versatil'in yetenekleri, takımyıldız ekranı, HUD ve diyaloglar", en: "All of the game's programming: combat, parry and lock-on, Versatil's skills, the constellation screen, HUD and dialogue" },
        { tr: "Level tasarımında bulmacalar", en: "The puzzles in the level design" }
      ],
      process: {
        tr: "Bir game jam için oldukça büyük scope'lu bir oyundu ve 48 saate yetiştirmek zorladı. Level design tarafında iyi bir iş çıkaramadığımı gördüm; bir sonraki projede üzerine en çok çalışmak istediğim şey bu. Jam'i 5. olarak bitirdik ve jürilerden biri oyuna özel jüri ödülü verdi.",
        en: "It had a big scope for a game jam, and getting it done in 48 hours was hard. I learned that my level design wasn't good yet; that's what I most want to work on next. We finished the jam 5th, and one of the judges gave the game a special jury award."
      },
      links: { play: "https://boz-bey.itch.io/versatil", trailer: "", source: "" },
      highlight: { tr: "Özel jüri ödülü", en: "Special jury award" }
    },
    {
      id: "cyberpunch",
      title: "CyberPunch: Glitchrunners",
      tagline: {
        tr: "Roguelike fighter. Herkese yumruk at — kombo yaptıkça dünya bozuluyor.",
        en: "Roguelike fighter. Punch everyone — the more you combo, the more the world glitches."
      },
      featured: true,
      year: "2026",
      genre: [{ tr: "Dövüş", en: "Fighting" }, "Roguelike", { tr: "Birinci şahıs", en: "First-person" }],
      roles: ["dev", "art"],
      platform: "Windows",
      engine: "Unity",
      tools: ["Unity", "C#", "Blender", "Aseprite"],
      team: { tr: "3 kişi", en: "3 people" },
      duration: { tr: "48 saat", en: "48 hours" },
      myRole: "Programmer & UI Artist",
      status: { tr: "Yayında", en: "Released" },
      jam: { tr: "Fakülte game jam'i (yarışmasız)", en: "Faculty game jam (non-competitive)" },
      color: "#5B2A86",
      cover: "assets/games/cyberpunch/shot4.jpg",
      screens: [
        "assets/games/cyberpunch/shot1.jpg",
        "assets/games/cyberpunch/shot2.jpg",
        "assets/games/cyberpunch/shot3.jpg",
        "assets/games/cyberpunch/shot4.jpg",
        "assets/games/cyberpunch/shot5.jpg",
        "assets/games/cyberpunch/shot6.jpg"
      ],
      video: "",
      description: {
        tr: "Birinci şahıs, kombo tabanlı bir dövüş oyunu. Oyuncu kombo yaptıkça ekran ve dünya 'glitch'lenir; her seviye atlamada yeni bir yükseltme seçilir.",
        en: "A first-person, combo-based fighting game. The more combos you land, the more the screen and the world glitch; every level-up lets you pick a new upgrade."
      },
      contributions: [
        { tr: "Oyunun kodları: dövüş, kombo ve yükseltme sistemleri", en: "Game code: combat, combo and upgrade systems" },
        { tr: "UI tasarımı ve entegrasyonu: HUD, seviye atlama kartları, ikonlar (Aseprite)", en: "UI design and implementation: HUD, level-up cards, icons (Aseprite)" },
        { tr: "Game feel ayarları: vuruş hissi, glitch efektleri, geri bildirim", en: "Game feel tuning: hit impact, glitch effects, feedback" }
      ],
      process: {
        tr: "Oyunun fikri basit olduğu için game feel her şeydi. Oyuncuya yalnızca yumruk atarak nasıl eğlence yaşatabileceğim üzerine uzun süre düşündüm; vuruş hissini ve görsel geri bildirimi bu soruya göre şekillendirdim. Oyunculardan gelen geri dönüşler olumluydu.",
        en: "Since the core idea was simple, game feel was everything. I spent a long time thinking about how to make the player have fun just by throwing punches, and shaped the hit impact and visual feedback around that question. Player feedback was positive."
      },
      links: { play: "https://boz-bey.itch.io/cyberpunch-glitchrunners", trailer: "", source: "" },
      highlight: ""
    },
    {
      id: "robutton",
      title: "Robutton",
      tagline: { tr: "2D platformer. Butonunu bul.", en: "2D platformer. Find your button." },
      featured: true,
      year: "2024",
      genre: ["Platformer", "2D", "Pixel Art"],
      roles: ["art", "design"],
      platform: "Windows",
      engine: "Unity",
      tools: ["Unity", "Aseprite"],
      team: { tr: "4 kişi", en: "4 people" },
      duration: { tr: "72 saat", en: "72 hours" },
      myRole: "Pixel Artist, Animator & Level Designer",
      status: { tr: "Yayında", en: "Released" },
      jam: "First Class Game Jam",
      color: "#3B8580",
      cover: "assets/games/robutton/orman.webp",
      screens: [
        { src: "assets/games/robutton/menu.webp", caption: { tr: "Ana menü", en: "Main menu" } },
        { src: "assets/games/robutton/hurdalik.webp", caption: { tr: "Hurdalık", en: "Junkyard" } },
        { src: "assets/games/robutton/magara.webp", caption: { tr: "Mağara", en: "Cave" } },
        { src: "assets/games/robutton/orman.webp", caption: { tr: "Orman", en: "Forest" } },
        { src: "assets/games/robutton/gokyuzu.webp", caption: { tr: "Gökyüzü", en: "Sky" } },
        "assets/games/robutton/buton.webp"
      ],
      video: "",
      description: {
        tr: "Küçük bir robot, butonunu bulmak için robot hurdalığından mağaraya, ormandan gökyüzündeki tapınağa uzanan bir yolculuğa çıkar. Yaylar, dikenler ve zıplama platformlarıyla dolu bölümler. Bütün art Aseprite ile çizildi.",
        en: "A little robot sets out to find its button, travelling from a robot junkyard through a cave and a forest to a temple in the sky. Levels full of springs, spikes and platforms. All art was drawn in Aseprite."
      },
      contributions: [
        { tr: "Ana ekran ve birkaç buton dışında oyundaki çizimlerin tamamı", en: "All of the in-game art except the main menu and a few buttons" },
        { tr: "Oyun içi animasyonların önemli bir kısmı", en: "A large share of the in-game animations" },
        { tr: "Hurdalık, mağara, orman ve gökyüzü bölümlerinin görsel dünyası", en: "The visual world of the junkyard, cave, forest and sky levels" },
        { tr: "Level tasarımı", en: "Level design" }
      ],
      process: {
        tr: "İlk kez bir oyun geliştirme sürecine giriyordum ve daha önce hiç çizim ya da animasyon yapmamıştım. 72 saat içinde, ilk deneyime göre oldukça iyi ve hızlı bir iş çıkardık — ve jam'i birincilikle bitirdik.",
        en: "This was my first time in a game development process, and I had never drawn or animated before. For a first attempt, we did fast and solid work in 72 hours — and finished the jam in first place."
      },
      links: { play: "https://boz-bey.itch.io/robutton", trailer: "", source: "" },
      highlight: { tr: "Jam 1.'si", en: "Jam winner" }
    },
    {
      id: "trick-or-void",
      title: "Trick or Void",
      tagline: { tr: "2D platformer runner. Hayatın için koş.", en: "2D platformer runner. Run for your life." },
      featured: false,
      year: "2025",
      genre: ["Runner", "Platformer", "Halloween", "Pixel Art"],
      roles: ["dev", "design"],
      platform: "Windows",
      engine: "Unity",
      tools: ["Unity", "C#", "Visual Studio"],
      team: { tr: "3 kişi", en: "3 people" },
      duration: { tr: "48 saat", en: "48 hours" },
      myRole: "Programmer & Level Designer",
      status: { tr: "Yayında", en: "Released" },
      jam: { tr: "EMU Halloween Game Jam (yarışmasız)", en: "EMU Halloween Game Jam (non-competitive)" },
      color: "#24104F",
      cover: "assets/games/trickorvoid/oyun.webp",
      screens: [
        { src: "assets/games/trickorvoid/menu.webp", caption: { tr: "Ana menü", en: "Main menu" } },
        { src: "assets/games/trickorvoid/oyun.webp", caption: { tr: "Oynanış", en: "Gameplay" } }
      ],
      video: "",
      description: {
        tr: "Cadılar Bayramı temalı bir 2D runner. Peşindeki boşluk canavarından kaçarken 50 şeker toplamaya çalışırsın. Hikâye modunun yanında sonsuz (Endless) mod da var; kontroller zıplama, dash ve hareketten oluşuyor.",
        en: "A Halloween-themed 2D runner. Escape the void monster chasing you while trying to collect 50 candies. Alongside the main mode there's an Endless mode; controls are jump, dash and move."
      },
      contributions: [
        { tr: "Oyunun programlanması", en: "Programming the game" },
        { tr: "Level tasarımı", en: "Level design" }
      ],
      process: {
        tr: "Unity ve Visual Studio ile ilk kez tanıştığım oyun. Her şey çok zordu, ama ekipçe bir şekilde üstesinden geldik ve oyunu yayınladık.",
        en: "My first time working with Unity and Visual Studio. Everything was hard, but as a team we pushed through and shipped the game."
      },
      links: { play: "https://boz-bey.itch.io/trick-or-void", trailer: "", source: "" },
      highlight: ""
    }
  ],

  // Art koleksiyonları: ilk görsel büyük gösterilir
  art: [
    {
      id: "robutton-pixel",
      hero: true,
      title: { tr: "Robutton bölümleri", en: "Robutton levels" },
      tool: "Aseprite",
      type: { tr: "2D Pixel Art", en: "2D Pixel Art" },
      description: {
        tr: "First Class Game Jam'i birincilikle bitiren Robutton'ın dünyası: hurdalık, mağara, orman ve gökyüzü. Ana ekran ve birkaç buton dışında oyundaki bütün çizimler bana ait.",
        en: "The world of Robutton, the First Class Game Jam winner: junkyard, cave, forest and sky. All of the in-game art except the main menu and a few buttons is mine."
      },
      images: [
        { src: "assets/games/robutton/orman.webp", caption: { tr: "Orman", en: "Forest" } },
        { src: "assets/games/robutton/hurdalik.webp", caption: { tr: "Hurdalık", en: "Junkyard" } },
        { src: "assets/games/robutton/magara.webp", caption: { tr: "Mağara", en: "Cave" } },
        { src: "assets/games/robutton/gokyuzu.webp", caption: { tr: "Gökyüzü", en: "Sky" } }
      ]
    },
    {
      id: "salon",
      title: { tr: "Ortaçağ Salonu", en: "Medieval Hall" },
      tool: "Blender",
      type: { tr: "3D Mekân", en: "3D Environment" },
      description: {
        tr: "İzometrik bir ortaçağ salonu ve onu oluşturan modüler asset paketi: duvarlar, mobilyalar, kitaplar ve dekoratif eşyalar.",
        en: "An isometric medieval hall and the modular asset pack it's built from: walls, furniture, books and decorative props."
      },
      images: [
        { src: "assets/art/salon/oda-genel.jpg", caption: { tr: "Genel görünüm", en: "Overview" } },
        { src: "assets/art/salon/oda-02.jpg", caption: { tr: "Yakın açı", en: "Close-up" } },
        { src: "assets/art/salon/oda-01.jpg", caption: { tr: "İzometrik görünüm", en: "Isometric view" } },
        { src: "assets/art/salon/asset-pack.jpg", caption: { tr: "Asset paketi", en: "Asset pack" } },
        { src: "assets/art/salon/raf-detay.jpg", caption: { tr: "Kitaplık detayı", en: "Bookshelf detail" } },
        { src: "assets/art/salon/esya-detay.jpg", caption: { tr: "Eşya detayları", en: "Prop details" } },
        { src: "assets/art/salon/kitaplar.jpg", caption: { tr: "Kitap varyasyonları", en: "Book variations" } }
      ]
    },
    {
      id: "viking",
      hero: true,
      title: "Viking",
      tool: "ZBrush",
      type: { tr: "Karakter Sculpt", en: "Character Sculpt" },
      description: {
        tr: "ZBrush'ta yontulmuş boynuzlu miğferli bir Viking savaşçısı: yüz, sakal, zırh ve kürk detayları.",
        en: "A horned-helmet Viking warrior sculpted in ZBrush: face, beard, armor and fur details."
      },
      images: [
        { src: "assets/art/viking/viking-yakin.jpg", caption: { tr: "Portre", en: "Portrait" } },
        { src: "assets/art/viking/viking-tam.jpg", caption: { tr: "Tam boy", en: "Full body" } },
        { src: "assets/art/viking/viking-govde.jpg", caption: { tr: "Gövde ve kemer", en: "Torso and belt" } },
        { src: "assets/art/viking/viking-bacak.jpg", caption: { tr: "Çizme ve kürk", en: "Boots and fur" } }
      ]
    }
  ]
};
