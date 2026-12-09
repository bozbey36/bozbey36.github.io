(() => {
  const D = window.PORTFOLIO;
  const P = D.profile;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* =========================================================
     DİL — ?lang=en / ?lang=tr, sonra kayıtlı tercih, sonra tarayıcı dili
     ========================================================= */
  const LANGS = ["tr", "en"];
  const urlLang = new URLSearchParams(location.search).get("lang");
  const lang = LANGS.includes(urlLang) ? urlLang
    : LANGS.includes(localStorage.getItem("lang")) ? localStorage.getItem("lang")
    : (navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en";
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;

  // İki dilli değer → seçili dildeki metin
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.tr ?? "" : v ?? "");
  const t = (k) => UI[k]?.[lang] ?? k;
  const meta = (...xs) => xs.map(L).filter(Boolean).map(esc).join(" · ");
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toLocaleUpperCase("tr");

  const UI = {
    "nav.games": { tr: "Oyunlar", en: "Games" },
    "nav.art": { tr: "Art", en: "Art" },
    "nav.about": { tr: "Hakkımda", en: "About" },
    "nav.contact": { tr: "İletişim", en: "Contact" },
    "nav.cta": { tr: "İletişime geç", en: "Get in touch" },
    "theme": { tr: "Temayı değiştir", en: "Toggle theme" },
    "lang.switch": { tr: "Switch to English", en: "Türkçeye geç" },
    "available": { tr: "İş tekliflerine açık", en: "Open to work" },
    "hero.browse": { tr: "Projelere göz at", en: "Browse projects" },
    "hero.profile": { tr: "Profili gör", en: "View profile" },
    "featured": { tr: "Öne çıkan", en: "Featured" },
    "featured.aria": { tr: "Öne çıkan projeler", en: "Featured projects" },
    "games.eyebrow": { tr: "Game jam projeleri", en: "Game jam projects" },
    "games.title": { tr: "Oyunlar", en: "Games" },
    "filter.aria": { tr: "Role göre filtrele", en: "Filter by role" },
    "filter.all": { tr: "Tümü", en: "All" },
    "role.dev": { tr: "Geliştirme", en: "Development" },
    "role.design": { tr: "Tasarım", en: "Design" },
    "role.art": { tr: "Art", en: "Art" },
    "view": { tr: "Detaylar", en: "Details" },
    "details": { tr: "detayları", en: "details" },
    "art.title": { tr: "Görsel çalışmalar", en: "Visual work" },
    "art.lede": { tr: "Blender ve ZBrush ile yaptığım 3D çalışmalar. Görsellere tıklayarak büyütebilirsin.", en: "3D work made in Blender and ZBrush. Click any image to enlarge it." },
    "art.count": { tr: "görsel", en: "images" },
    "profile.eyebrow": { tr: "Hakkımda", en: "About me" },
    "r.sub": { tr: "Proje künyesi", en: "Project credits" },
    "r.thanks": { tr: "Oynadığın için teşekkürler!", en: "Thanks for playing!" },
    "contact.title": { tr: "Birlikte bir şey<br />yapalım.", en: "Let's make<br />something together." },
    "contact.email": { tr: "E-posta", en: "Email" },
    "contact.games": { tr: "Oyunlar", en: "Games" },
    "contact.profile": { tr: "Profil", en: "Profile" },
    "contact.code": { tr: "Kod", en: "Code" },
    "contact.lede": { tr: "Staj, iş ya da bir jam takımı için tek bir mesaj yeter.", en: "Internship, job or a jam team: one message is all it takes." },
    "contact.send": { tr: "E-posta gönder", en: "Send an email" },
    "contact.copy": { tr: "Kopyala", en: "Copy" },
    "contact.copied": { tr: "Kopyalandı ✓", en: "Copied ✓" },
    "contact.elsewhere": { tr: "Diğer adresler", en: "Find me on" },
    "m.about": { tr: "Oyun hakkında", en: "About the game" },
    "m.contrib": { tr: "Benim katkım", en: "My contribution" },
    "m.process": { tr: "Süreç ve öğrendiklerim", en: "Process & takeaways" },
    "m.video": { tr: "Video", en: "Video" },
    "m.shots": { tr: "Ekran görüntüleri", en: "Screenshots" },
    "m.shot": { tr: "Ekran görüntüsü", en: "Screenshot" },
    "m.play": { tr: "itch.io'da oyna ↗", en: "Play on itch.io ↗" },
    "m.soon": { tr: "Yakında", en: "Coming soon" },
    "m.trailer": { tr: "Fragman", en: "Trailer" },
    "m.source": { tr: "Kaynak kod", en: "Source code" },
    "s.role": { tr: "Rolüm", en: "My role" },
    "s.platform": { tr: "Platform", en: "Platform" },
    "s.engine": { tr: "Motor", en: "Engine" },
    "s.team": { tr: "Ekip", en: "Team" },
    "s.duration": { tr: "Süre", en: "Duration" },
    "s.jam": { tr: "Jam", en: "Jam" },
    "s.tools": { tr: "Araçlar", en: "Tools" },
    "close": { tr: "Kapat", en: "Close" },
    "prev": { tr: "Önceki", en: "Previous" },
    "next": { tr: "Sonraki", en: "Next" },
    "viewer": { tr: "Görsel görüntüleyici", en: "Image viewer" },
    "meta.desc": {
      tr: "Bozhan Bozanoğlu — Unity ile oyun geliştiren, oyun tasarımcısı ve 2D/3D artist. Game jam projeleri ve art çalışmaları.",
      en: "Bozhan Bozanoğlu — Unity game developer, game designer and 2D/3D artist. Game jam projects and art."
    }
  };

  // Sabit HTML metinleri
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
    if (el.hasAttribute("title")) el.title = t(el.dataset.i18nAria);
  });
  $('meta[name="description"]').content = t("meta.desc");

  // Dil düğmesi: tercih kaydedilir, adres ?lang=.. ile paylaşılabilir olur
  const other = lang === "tr" ? "en" : "tr";
  const langBtn = $("#langToggle");
  langBtn.textContent = other.toUpperCase();
  langBtn.setAttribute("aria-label", t("lang.switch"));
  langBtn.title = t("lang.switch");
  langBtn.addEventListener("click", () => {
    localStorage.setItem("lang", other);
    const u = new URL(location.href);
    u.searchParams.set("lang", other);
    location.href = u.toString();
  });

  /* ---------- Kapak: görsel / pixel-art ikon / üretilmiş yer tutucu ---------- */
  function cover(item, size = "", src) {
    const img = src ?? item.cover;
    const title = L(item.title);
    const cls = ["cover", size && size.split(" ").map((s) => (s === "fill" ? s : "cover--" + s)).join(" "), item.pixel && img === item.cover ? "cover--pixel" : ""]
      .filter(Boolean).join(" ");
    return `<div class="${cls}" style="--c:${esc(item.color || "#2f5bff")}">
      ${img ? `<img src="${esc(img)}" alt="${esc(title)}" loading="lazy"${item.fallback && img === item.cover
              ? ` onerror="this.onerror=null;this.src='${esc(item.fallback)}';this.parentNode.classList.add('cover--pixel')"` : ""} />`
            : `<div class="cover__art"></div><span class="cover__word">${esc(title)}</span>`}
    </div>`;
  }
  const roleTags = (p) => p.roles.map((r) => `<span class="tag tag--role">${esc(t("role." + r))}</span>`).join("");
  const genreTags = (p, n) => (n ? p.genre.slice(0, n) : p.genre).map((g) => `<span class="tag">${esc(L(g))}</span>`).join("");

  /* ---------- Tema ---------- */
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  $("#themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  /* ---------- Hero ---------- */
  document.title = `${P.name} · ${L(P.title)}`;
  $("#brand").innerHTML = `<span class="brand__mark">${esc(initials(P.name))}</span>${esc(P.name)}`;
  $("#heroStatus").innerHTML = P.available
    ? `<span class="badge-live"><span class="dot"></span>${esc(t("available"))}</span>` : "";
  $("#heroName").textContent = P.name;
  $("#heroTitle").innerHTML = `${esc(L(P.title))}${P.subtitle ? `<span class="hero__sub">${esc(L(P.subtitle))}</span>` : ""}`;
  $("#heroIntro").textContent = L(P.intro);
  $("#heroStats").innerHTML = P.stats.map((s) => `<div><dt>${esc(L(s.label))}</dt><dd>${esc(L(s.value))}</dd></div>`).join("");

  /* ---------- Öne çıkan: CRT televizyon ---------- */
  const featured = D.projects.filter((p) => p.featured);
  const screen = $("#crtScreen");
  const channels = $("#crtChannels");
  const now = $("#nowPlaying");
  const showcase = $("#showcase");
  const SLIDE_MS = 6500;
  const chName = (i) => "CH " + String(i + 1).padStart(2, "0");

  screen.insertAdjacentHTML("beforeend", featured.map((p, i) => `
    <button class="screen ${i === 0 ? "is-active" : ""}" data-open="${esc(p.id)}" aria-label="${esc(L(p.title))} ${esc(t("details"))}">${cover(p)}</button>`).join(""));

  channels.innerHTML = featured.length > 1 ? featured.map((p, i) => `
    <button class="ch ${i === 0 ? "is-active" : ""}" data-go="${i}" aria-label="${esc(L(p.title))}">${chName(i)}</button>`).join("") : "";

  now.innerHTML = featured.map((p, i) => `
    <div class="now__item ${i === 0 ? "is-active" : ""}">
      <div>
        <h3 class="now__title" lang="en">${esc(L(p.title))}</h3>
        <p class="now__tagline">${esc(L(p.tagline))}</p>
        <div class="tags">${roleTags(p)}${genreTags(p, 2)}</div>
      </div>
      <div class="now__side">
        ${L(p.highlight) ? `<span class="sticker sticker--inline">★ ${esc(L(p.highlight))}</span>` : `<span class="status">${meta(p.myRole)}</span>`}
        <button class="btn btn--accent btn--sm" data-open="${esc(p.id)}">${esc(t("view"))} →</button>
      </div>
    </div>`).join("");

  let cur = 0, timer;
  function go(i) {
    cur = (i + featured.length) % featured.length;
    screen.querySelectorAll(".screen").forEach((s, k) => s.classList.toggle("is-active", k === cur));
    now.querySelectorAll(".now__item").forEach((s, k) => s.classList.toggle("is-active", k === cur));
    channels.querySelectorAll(".ch").forEach((c, k) => c.classList.toggle("is-active", k === cur));
    $("#crtCh").textContent = chName(cur);
    restart();
  }
  function restart() {
    clearInterval(timer);
    if (featured.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      timer = setInterval(() => go(cur + 1), SLIDE_MS);
  }
  channels.addEventListener("click", (e) => { const c = e.target.closest("[data-go]"); if (c) go(+c.dataset.go); });
  showcase.addEventListener("mouseenter", () => clearInterval(timer));
  showcase.addEventListener("mouseleave", restart);
  restart();

  /* ---------- Oyunlar: raftaki kutular ---------- */
  const initialsMark = initials(P.name);
  $("#projectGrid").innerHTML = D.projects.map((p) => `
    <div class="slot" data-roles="${esc(p.roles.join("|"))}">
      <button class="box" data-open="${esc(p.id)}" style="--c:${esc(p.color || "#d23e25")}" aria-label="${esc(L(p.title))} ${esc(t("details"))}">
        <span class="box__band"><span>${meta(p.platform, p.engine)}</span><span class="box__mark">${esc(initialsMark)}</span></span>
        <span class="box__art">${cover(p, "sm")}</span>
        <span class="box__title" lang="en">${esc(L(p.title))}</span>
        ${L(p.highlight) ? `<span class="sticker">★<br />${esc(L(p.highlight))}</span>` : ""}
      </button>
      <div class="plank" aria-hidden="true"></div>
      <div class="tagcard">
        <span class="status">${meta(p.status, p.year, p.duration)}</span>
        <h3 class="tagcard__title" lang="en">${esc(L(p.title))}</h3>
        <p class="tagcard__tagline">${esc(L(p.tagline))}</p>
        <div class="tags">${roleTags(p)}${genreTags(p, 2)}</div>
        <div class="tagcard__foot">
          <span>${meta(p.myRole)}</span>
          <button class="tagcard__cta" data-open="${esc(p.id)}">${esc(t("view"))} <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </div>`).join("");

  const filters = $("#filters");
  filters.innerHTML = [["all", D.projects.length], ...D.roles.map((r) => [r, D.projects.filter((p) => p.roles.includes(r)).length])]
    .filter(([, n]) => n > 0)
    .map(([r, n], i) => `<button class="chip ${i === 0 ? "is-active" : ""}" data-f="${esc(r)}">${esc(r === "all" ? t("filter.all") : t("role." + r))}<span class="chip__count">${n}</span></button>`)
    .join("");
  filters.addEventListener("click", (e) => {
    const c = e.target.closest(".chip"); if (!c) return;
    filters.querySelectorAll(".chip").forEach((x) => x.classList.toggle("is-active", x === c));
    document.querySelectorAll("[data-roles]").forEach((n) =>
      n.classList.toggle("is-hidden", c.dataset.f !== "all" && !n.dataset.roles.split("|").includes(c.dataset.f)));
  });

  /* ---------- Art koleksiyonları ---------- */
  const MAX_TILES = 5;
  $("#artGrid").innerHTML = D.art.map((col) => {
    const shown = col.images.slice(0, MAX_TILES);
    const extra = col.images.length - shown.length;
    return `
    <article class="collection">
      <header class="collection__head">
        <div>
          <p class="eyebrow">${meta(col.tool, col.type)}</p>
          <h3 class="collection__title">${esc(L(col.title))}</h3>
        </div>
        <p class="collection__desc">${esc(L(col.description))}</p>
        <span class="collection__count">${col.images.length} ${esc(t("art.count"))}</span>
      </header>
      <div class="collection__grid tiles-${shown.length}">
        ${shown.map((im, i) => {
          const cap = L(im.caption) || L(col.title);
          return `
          <button class="tile" data-art="${esc(col.id)}" data-i="${i}" aria-label="${esc(cap)}">
            <img src="${esc(im.src)}" alt="${esc(cap)}" loading="lazy" />
            ${i === shown.length - 1 && extra > 0 ? `<span class="tile__more">+${extra}</span>` : ""}
            ${L(im.caption) ? `<span class="tile__cap">${esc(L(im.caption))}</span>` : ""}
          </button>`;
        }).join("")}
      </div>
    </article>`;
  }).join("");

  /* ---------- Profil ---------- */
  $("#avatar").innerHTML = P.avatar ? `<img src="${esc(P.avatar)}" alt="${esc(P.name)}" />` : esc(initials(P.name));
  $("#profileName").textContent = P.name;
  $("#profileMeta").textContent = L(P.title);
  $("#profileFacts").innerHTML = (P.facts || []).map(([k, v]) => `<div><dt>${esc(L(k))}</dt><dd>${esc(L(v))}</dd></div>`).join("");
  $("#profileAbout").innerHTML = [P.intro, ...P.about].map((x) => `<p>${esc(L(x))}</p>`).join("");
  $("#skills").innerHTML = P.skills.map((g) => `
    <div class="skill-group"><h3>${esc(L(g.name))}<span>${String(g.items.length).padStart(2, "0")}</span></h3>
      <ul>${g.items.map((s) => `<li>${esc(L(s))}</li>`).join("")}</ul></div>`).join("");

  /* ---------- İletişim ---------- */
  const K = P.links;
  const mail = $("#contactMail");
  mail.href = `mailto:${K.email}`; mail.textContent = K.email;
  $("#contactSend").href = `mailto:${K.email}`;
  const copyBtn = $("#contactCopy");
  copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(K.email); } catch { return; }
    copyBtn.textContent = t("contact.copied");
    setTimeout(() => { copyBtn.textContent = t("contact.copy"); }, 2000);
  });
  const contact = [
    K.itch && ["itch.io", K.itch, t("contact.games")],
    K.linkedin && ["LinkedIn", K.linkedin, t("contact.profile")],
    K.artstation && ["ArtStation", K.artstation, "Art"],
    K.github && ["GitHub", K.github, t("contact.code")]
  ].filter(Boolean);
  $("#contactLinks").innerHTML = contact.map(([n, h, s]) => `
    <a class="contact__link" href="${esc(h)}" target="_blank" rel="noopener">
      <small>${esc(s)}</small><span>${esc(n)} <i aria-hidden="true">↗</i></span></a>`).join("");
  $("#footerName").textContent = `${P.name} — ${L(P.title)}`;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Modal: proje penceresi ---------- */
  const modal = $("#modal");
  const body = $("#modalBody");
  const closeBtn = () => `<button class="modal__close" data-close aria-label="${esc(t("close"))}">×</button>`;
  const ytEmbed = (url) => { const m = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/); return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : url; };

  function openProject(id) {
    const p = D.projects.find((x) => x.id === id); if (!p) return;
    const l = p.links || {};
    const title = L(p.title);
    const specs = [
      ["s.role", p.myRole], ["s.platform", p.platform], ["s.engine", p.engine], ["s.team", p.team],
      ["s.duration", p.duration], ["s.jam", p.jam], ["s.tools", p.tools?.join(", ")]
    ].map(([k, v]) => [t(k), L(v)]).filter(([, v]) => v);
    body.innerHTML = `${closeBtn()}
      <div class="proj__hero">${cover(p)}</div>
      <div class="proj__body">
        <div>
          <p class="eyebrow">${meta(p.status, p.year)}</p>
          <h2 class="proj__title" id="modalTitle" lang="en">${esc(title)}</h2>
          <p class="proj__tagline">${esc(L(p.tagline))}</p>
          <div class="tags">${roleTags(p)}${genreTags(p)}</div>

          <h3 class="proj__h">${esc(t("m.about"))}</h3>
          <p class="muted">${esc(L(p.description))}</p>

          ${p.contributions?.length ? `<h3 class="proj__h">${esc(t("m.contrib"))}</h3>
          <ul class="proj__list">${p.contributions.map((c) => `<li>${esc(L(c))}</li>`).join("")}</ul>` : ""}

          ${L(p.process) ? `<h3 class="proj__h">${esc(t("m.process"))}</h3><blockquote class="proj__quote">${esc(L(p.process))}</blockquote>` : ""}

          ${p.video ? `<h3 class="proj__h">${esc(t("m.video"))}</h3><iframe class="proj__video" src="${esc(ytEmbed(p.video))}" title="${esc(title)} video" allowfullscreen loading="lazy"></iframe>` : ""}

          ${p.screens?.length ? `<h3 class="proj__h">${esc(t("m.shots"))}</h3>
          <div class="proj__gallery">${p.screens.map((s, i) => `
            <button class="tile" data-shot="${esc(p.id)}" data-i="${i}" aria-label="${esc(t("m.shot"))} ${i + 1}">
              <img src="${esc(s)}" alt="${esc(title)} — ${esc(t("m.shot"))} ${i + 1}" onerror="hideShot(this)" /></button>`).join("")}</div>` : ""}
        </div>

        <aside class="receipt">
          <div class="receipt__head">
            <div class="receipt__shop" lang="en">${esc(L(p.title))}</div>
            <div class="receipt__sub">${esc(t("r.sub"))}${p.year ? " · " + esc(L(p.year)) : ""}</div>
          </div>
          <dl class="receipt__rows">${specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><span class="fill"></span><dd>${esc(v)}</dd></div>`).join("")}</dl>
          ${L(p.highlight) ? `<p class="receipt__note">★ ${esc(L(p.highlight))} ★</p>` : ""}
          <div class="receipt__actions">
            ${l.play ? `<a class="btn btn--accent" href="${esc(l.play)}" target="_blank" rel="noopener">${esc(t("m.play"))}</a>` : `<span class="btn btn--accent" aria-disabled="true">${esc(t("m.soon"))}</span>`}
            ${l.trailer ? `<a class="btn btn--ghost" href="${esc(l.trailer)}" target="_blank" rel="noopener">${esc(t("m.trailer"))}</a>` : ""}
            ${l.source ? `<a class="btn btn--ghost" href="${esc(l.source)}" target="_blank" rel="noopener">${esc(t("m.source"))}</a>` : ""}
          </div>
          <div class="receipt__barcode" aria-hidden="true"></div>
        </aside>
      </div>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    if (location.hash !== "#" + p.id) history.replaceState(null, "", location.pathname + location.search + "#" + p.id);
  }
  modal.addEventListener("close", () => {
    if (D.projects.some((p) => "#" + p.id === location.hash)) history.replaceState(null, "", location.pathname + location.search);
  });
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest("[data-close]")) modal.close(); });

  /* ---------- Lightbox (art + ekran görüntüleri) ---------- */
  const lb = $("#lightbox");
  let lbItems = [], lbIdx = 0;
  function openLightbox(items, i) {
    lbItems = items; lbIdx = i; renderLb();
    if (!lb.open) lb.showModal();
  }
  function renderLb() {
    const it = lbItems[lbIdx];
    $("#lbImg").src = it.src; $("#lbImg").alt = it.caption || it.title;
    $("#lbCap").innerHTML = `<strong>${esc(it.title)}</strong>${it.caption ? ` <span class="muted">— ${esc(it.caption)}</span>` : ""}`;
    $("#lbCount").textContent = `${lbIdx + 1} / ${lbItems.length}`;
    lb.classList.toggle("is-single", lbItems.length < 2);
  }
  const step = (d) => { lbIdx = (lbIdx + d + lbItems.length) % lbItems.length; renderLb(); };
  $("#lbPrev").addEventListener("click", () => step(-1));
  $("#lbNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest("[data-lbclose]")) lb.close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) return openProject(o.dataset.open);
    const a = e.target.closest("[data-art]");
    if (a) {
      const col = D.art.find((c) => c.id === a.dataset.art);
      return openLightbox(col.images.map((im) => ({ src: im.src, caption: L(im.caption), title: L(col.title) })), +a.dataset.i);
    }
    const s = e.target.closest("[data-shot]");
    if (s) {
      const p = D.projects.find((x) => x.id === s.dataset.shot);
      const shown = [...s.parentNode.querySelectorAll("[data-shot]")];
      openLightbox(shown.map((b) => ({ src: b.querySelector("img").src, title: L(p.title) })), shown.indexOf(s));
    }
  });

  // Dosyası henüz eklenmemiş ekran görüntülerini sessizce gizle
  window.hideShot = (img) => {
    const g = img.closest(".proj__gallery");
    img.parentNode.remove();
    if (g && !g.children.length) { g.previousElementSibling?.remove(); g.remove(); }
  };

  // Paylaşılabilir proje linki: site.com/?lang=en#robutton
  const fromHash = location.hash.slice(1);
  if (D.projects.some((p) => p.id === fromHash)) openProject(fromHash);

  /* ---------- Aktif menü vurgusu ---------- */
  const links = [...document.querySelectorAll(".nav a")];
  const io = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["games", "art", "profile", "contact"].forEach((id) => io.observe(document.getElementById(id)));
})();
