(() => {
  const S = window.SITE, CATS = window.CATEGORIES, WORKS = window.WORKS, PHOTOS = window.PHOTOS;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const catOf = id => CATS.find(c => c.id === id);
  const MEDIA_BASE = window.MEDIA_BASE || "";
  const poster = id => `${MEDIA_BASE}media/poster/${id}.jpg`;
  const preview = id => `${MEDIA_BASE}media/preview/${id}.mp4`;
  const full = id => `${MEDIA_BASE}media/video/${id}.mp4`;

  // ---- Language state (default = "en" for Global positioning; supports ?lang=vi or localStorage)
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = (urlLang === "vi" || urlLang === "en")
    ? urlLang
    : (localStorage.getItem("portfolio_lang") === "vi" ? "vi" : "en");
  const L = val => (val && typeof val === "object" && ("en" in val || "vi" in val)) ? (val[lang] || val.en || val.vi || "") : (val || "");
  const UI = () => S.ui[lang] || S.ui.en;

  const DURS = {"csgt-t02":187,"csgt-t12":239,"csgt-t14":239,"csgt-t16":226,"csgt-t17":240,"csgt-t18":239,"csgt-t19":193,"csgt-t20":192,"csgt-t21":228,"csgt-t22":213,"csgt-t23":231,"csgt-t24":226,"csgt-t26":160,"csgt-t27":180,"csgt-t28":184,"tvc-vsr":96,"tvc-lo-trinh":58,"tvc-hanh-trinh":65,"tvc-prepcando-series":85,"film-kb1":183,"film-kb2":213,"anim-pte-1":92,"anim-pte-2":102,"ai-skoda":30,"ai-xanhsm":30,"ai-thu":91,"ai-lms":74,"ai-vlcm-1":73,"ai-vlcm-2":81,"ai-vlcm-3":65,"ai-vlcm-4":84,"ai-vlcm-5":80,"ai-vlcm-6":95,"ai-vlcm-7":89,"ai-ads-1":15,"ai-ads-2":15,"ai-ads-3":15,"ai-hmmh":30,"ai-coloa":74,"ai-wuxia-1":20,"ai-wuxia-2":15,"ai-wuxia-3":16,"ai-dog-robot":6,"ai-balloon-1":4,"ai-balloon-2":4,"mg-lig-1":38,"mg-lig-2":33,"th-zen-4":125,"th-zen-8":78};
  const fmt = s => s ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}` : "";

  let activeFilter = "featured";
  let activePhotoSet = PHOTOS.length ? PHOTOS[0].id : null;
  let currentList = WORKS.filter(w => w.pick);
  let photoList = [];

  // ---- Background video lazy-play observer
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src && v.dataset.src) v.src = v.dataset.src;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }), { rootMargin: "250px" });

  const bgVideo = (id, cls = "media") => {
    const v = el("video", cls);
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.poster = poster(id); v.dataset.src = preview(id); v.setAttribute("muted", "");
    vio.observe(v);
    return v;
  };

  // ---- Reveal observer (bulletproof — never leaves #about or #contact blank on anchor jumps!)
  const rio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); }
  }), { threshold: 0.01, rootMargin: "0px 0px -10px 0px" });

  function revealVisible() {
    const vh = window.innerHeight || 900;
    document.querySelectorAll(".reveal:not(.in)").forEach(n => {
      const r = n.getBoundingClientRect();
      if (r.top < vh + 120) { n.classList.add("in"); rio.unobserve(n); }
    });
  }
  function observeReveals() {
    document.querySelectorAll(".reveal:not(.in)").forEach(n => rio.observe(n));
    requestAnimationFrame(revealVisible);
  }
  window.addEventListener("scroll", revealVisible, { passive: true });
  window.addEventListener("hashchange", () => setTimeout(revealVisible, 60));

  // ---- Media base support for local preview
  if (MEDIA_BASE) {
    const hv = $("#heroVideo");
    if (hv) { hv.src = `${MEDIA_BASE}media/reel.mp4`; hv.poster = `${MEDIA_BASE}media/poster/ai-skoda.jpg`; }
  }

  // ---- Lightbox
  const lb = $("#lightbox"), stage = $("#lbStage"), cap = $("#lbCap");
  let mode = null, list = [], idx = 0;

  const renderLightbox = () => {
    stage.innerHTML = "";
    if (mode === "reel") {
      const u = UI();
      const v = el("video");
      v.src = `${MEDIA_BASE}media/reel.mp4`;
      v.poster = `${MEDIA_BASE}media/poster/ai-skoda.jpg`;
      v.controls = true; v.autoplay = true; v.playsInline = true;
      stage.append(v);
      cap.innerHTML = `${u.reelTitle}<small>${u.reelMeta}</small>`;
    } else if (mode === "video") {
      const w = list[idx];
      const v = el("video");
      v.src = full(w.id); v.poster = poster(w.id); v.controls = true; v.autoplay = true; v.playsInline = true;
      stage.append(v);
      const parts = [L(catOf(w.cat).name)];
      if (w.role) parts.push(L(w.role));
      if (w.stack) parts.push(w.stack);
      parts.push(`${idx + 1} / ${list.length}`);
      const impactHtml = w.impact ? `<br><span class="lb-impact">${L(w.impact)}</span>` : "";
      cap.innerHTML = `${L(w.title)}<small>${parts.join(" · ")}${impactHtml}</small>`;
    } else {
      const p = list[idx];
      const img = el("img"); img.src = p.src; img.alt = p.title; stage.append(img);
      cap.innerHTML = `${p.title}<small>${p.n} / ${p.total}</small>`;
    }
    $("#lbPrev").hidden = $("#lbNext").hidden = list.length < 2;
  };
  const openLb = () => { lb.hidden = false; document.body.style.overflow = "hidden"; renderLightbox(); };
  const closeLb = () => { lb.hidden = true; stage.innerHTML = ""; document.body.style.overflow = ""; };
  const stepLb = d => { idx = (idx + d + list.length) % list.length; renderLightbox(); };
  function openWork(workObj, inList) { mode = "video"; list = inList; idx = Math.max(0, inList.indexOf(workObj)); openLb(); }
  function openReel() { mode = "reel"; list = []; idx = 0; openLb(); }
  function openPhoto(i) { mode = "photo"; list = photoList; idx = i; openLb(); }

  $("#lbClose").onclick = closeLb;
  $("#lbPrev").onclick = () => stepLb(-1);
  $("#lbNext").onclick = () => stepLb(1);
  lb.addEventListener("click", e => { if (e.target === lb || e.target === stage) closeLb(); });
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight" && list.length > 1) stepLb(1);
    if (e.key === "ArrowLeft" && list.length > 1) stepLb(-1);
  });

  // ---- Render Helpers
  const bigCats = ["ai", "tvc", "csgt"];
  const featureOf = cid => WORKS.find(w => w.cat === cid && w.feature) || WORKS.find(w => w.cat === cid);
  const countOf = cid => WORKS.filter(w => w.cat === cid).length;

  function setFilter(id) {
    activeFilter = id;
    $("#filters").querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.f === id));
    const grid = $("#worksGrid");
    grid.querySelectorAll(".card").forEach(c => {
      const match = id === "all"
        ? true
        : (id === "featured" ? c.dataset.pick === "1" : c.dataset.cat === id);
      c.classList.toggle("hide", !match);
    });
    currentList = id === "all"
      ? WORKS
      : (id === "featured" ? WORKS.filter(w => w.pick) : WORKS.filter(w => w.cat === id));
    requestAnimationFrame(revealVisible);
  }

  function showPhotos(id) {
    activePhotoSet = id;
    $("#photoFilters").querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.f === id));
    const set = PHOTOS.find(p => p.id === id) || PHOTOS[0];
    if (!set) return;
    const setTitle = L(set.name);
    photoList = Array.from({ length: set.count }, (_, i) => ({
      src: `${MEDIA_BASE}media/photo/${set.id}/${String(i + 1).padStart(2, "0")}.jpg`,
      title: setTitle,
      n: i + 1,
      total: set.count,
    }));
    const pGrid = $("#photoGrid");
    pGrid.innerHTML = "";
    photoList.forEach((p, i) => {
      const f = el("figure");
      f.innerHTML = `<img src="${p.src}" alt="${p.title} ${p.n}" loading="lazy">`;
      f.addEventListener("click", () => openPhoto(i));
      pGrid.append(f);
    });
  }

  function renderAll() {
    const u = UI();
    document.documentElement.lang = lang;
    document.title = `${L(S.name)} — ${L(S.role)}`;

    // Language switch buttons
    $("#langSwitch").querySelectorAll("button").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });

    // Brand & Hero
    $("#navBrand").textContent = L(S.name);
    $("#navCta").textContent = u.contactCta;
    $("#heroRole").textContent = L(S.role);
    $("#heroTagline").textContent = L(S.tagline);
    $("#heroIntro").textContent = L(S.intro);
    $("#heroMeta").textContent = L(S.heroMeta);
    $("#watchReelBtn").textContent = u.watchReel;
    $("#heroWorksLink").innerHTML = `${u.selectedWorks} <span>›</span>`;
    $("#heroContactLink").innerHTML = `${u.collaborate} <span>›</span>`;

    // Nav Links (clean & concise for single-line desktop nav)
    const navLinks = $("#navLinks");
    navLinks.innerHTML = "";
    const navItems = [
      [L(catOf("ai").name), "#works", "ai"],
      [L(catOf("tvc").name), "#works", "tvc"],
      [L(catOf("csgt").name), "#works", "csgt"],
      [L(catOf("mg").name), "#works", "mg"],
      [u.navPhotos, "#photos", null],
      [u.navAbout, "#about", null],
    ];
    navItems.forEach(([name, href, cat]) => {
      const li = el("li");
      const a = el("a", null, name);
      a.href = href;
      a.addEventListener("click", () => {
        if (cat) setFilter(cat);
        $("#nav").classList.remove("open");
        setTimeout(revealVisible, 80);
      });
      li.append(a);
      navLinks.append(li);
    });

    // Tiles
    const tilesEl = $("#tiles"), gridTilesEl = $("#gridTiles");
    tilesEl.innerHTML = "";
    gridTilesEl.innerHTML = "";

    const makeTile = c => {
      const f = featureOf(c.id);
      const t = el("article", "tile on-dark reveal" + (f.v ? " vertical" : ""));
      t.innerHTML = `<div class="tile-copy">
          <h2>${L(c.headline)}</h2>
          <p class="sub">${L(c.sub)}</p>
          <div class="links">
            <a class="btn" href="#">${u.watchFilm}</a>
            <a class="link more" href="#works">${u.viewAll} <span>›</span></a>
          </div>
          <p class="count">${u.worksCount(countOf(c.id))}</p>
        </div>`;
      if (f.v) {
        const phones = el("div", "phones");
        WORKS.filter(w => w.cat === c.id).slice(0, 2).forEach(w => {
          const p = el("div", "phone");
          p.append(bgVideo(w.id, ""));
          phones.append(p);
        });
        t.append(phones);
      } else {
        t.prepend(bgVideo(f.id));
      }
      t.addEventListener("click", e => {
        if (e.target.closest(".more")) { setFilter(c.id); return; }
        e.preventDefault();
        openWork(f, WORKS.filter(w => w.cat === c.id));
      });
      return t;
    };

    CATS.filter(c => bigCats.includes(c.id)).forEach(c => tilesEl.append(makeTile(c)));
    CATS.filter(c => !bigCats.includes(c.id)).forEach(c => gridTilesEl.append(makeTile(c)));

    if (PHOTOS.length) {
      const p0 = PHOTOS[0];
      const total = PHOTOS.reduce((a, p) => a + p.count, 0);
      const t = el("article", "tile photo-tile reveal");
      t.innerHTML = `<img class="media" src="${MEDIA_BASE}media/photo/${p0.id}/01.jpg" alt="" loading="lazy">
        <div class="tile-copy">
          <h2>${u.photosTitle}</h2>
          <p class="sub">${u.photosTileSub}</p>
          <div class="links"><a class="link" href="#photos">${u.photosTileCta} <span>›</span></a></div>
          <p class="count">${u.photosCount(total, PHOTOS.length)}</p>
        </div>`;
      t.addEventListener("click", () => { location.hash = "photos"; setTimeout(revealVisible, 80); });
      gridTilesEl.append(t);
    }

    // Works Section
    $("#worksHeading").textContent = u.worksHeading;
    $("#worksSub").textContent = u.worksSub;
    const filters = $("#filters"), grid = $("#worksGrid");
    filters.innerHTML = "";
    grid.innerHTML = "";

    const featuredCount = WORKS.filter(w => w.pick).length;
    const tabs = [
      ["featured", `${u.tabFeatured} (${featuredCount})`],
      ...CATS.map(c => [c.id, `${L(c.name)} (${countOf(c.id)})`]),
      ["all", `${u.tabAll} (${WORKS.length})`],
    ];
    tabs.forEach(([id, label]) => {
      const b = el("button", null, label);
      b.dataset.f = id;
      b.setAttribute("role", "tab");
      b.addEventListener("click", () => setFilter(id));
      filters.append(b);
    });

    WORKS.forEach(w => {
      const c = el("article", "card reveal" + (w.v ? " v" : ""));
      c.dataset.cat = w.cat;
      c.dataset.pick = w.pick ? "1" : "0";
      const badgeHtml = w.badge ? `<span class="card-badge">${L(w.badge)}</span>` : "";
      const noteText = w.role ? L(w.role) : (w.stack || "");
      const noteHtml = noteText ? `<p class="note">${noteText}</p>` : "";
      c.innerHTML = `<div class="card-media">${badgeHtml}<img src="${poster(w.id)}" alt="${L(w.title)}" loading="lazy"><span class="play"></span></div>
        <div class="card-meta">
          <div class="card-meta-top"><p class="cat">${L(catOf(w.cat).name)}</p><p class="dur">${fmt(DURS[w.id])}</p></div>
          <h3>${L(w.title)}</h3>
          ${noteHtml}
        </div>`;
      const media = $(".card-media", c);
      c.addEventListener("mouseenter", () => {
        let v = $("video", media);
        if (!v) {
          v = el("video"); v.muted = true; v.loop = true; v.playsInline = true; v.src = preview(w.id);
          v.addEventListener("playing", () => v.classList.add("ready"));
          media.insertBefore(v, $(".play", media));
        }
        v.play().catch(() => {});
      });
      c.addEventListener("mouseleave", () => { const v = $("video", media); if (v) v.pause(); });
      c.addEventListener("click", () => openWork(w, currentList));
      grid.append(c);
    });
    setFilter(activeFilter);

    // Photos Section
    $("#photosHeading").textContent = u.photosHeading;
    $("#photosSub").textContent = u.photosSub;
    const pFilters = $("#photoFilters");
    pFilters.innerHTML = "";
    PHOTOS.forEach(p => {
      const b = el("button", null, `${L(p.name)} (${p.count})`);
      b.dataset.f = p.id;
      b.addEventListener("click", () => showPhotos(p.id));
      pFilters.append(b);
    });
    if (activePhotoSet) showPhotos(activePhotoSet);

    // About Section
    const A = S.about;
    $("#aboutPhoto").src = `${MEDIA_BASE}${A.photo}`;
    $("#aboutPhoto").alt = L(S.name);
    $("#aboutEyebrow").textContent = u.aboutEyebrow;
    $("#aboutTitle").textContent = u.aboutTitle;
    $("#aboutText").textContent = L(A.text);

    const hl = $("#aboutHighlights");
    hl.innerHTML = "";
    (A.highlights[lang] || A.highlights.en).forEach(item => hl.append(el("li", null, item)));

    const statsEl = $("#aboutStats");
    statsEl.innerHTML = "";
    A.stats.forEach(st => {
      statsEl.append(el("div", null, `<strong>${st.value}</strong><span>${L(st.label)}</span>`));
    });

    const skillsEl = $("#aboutSkills");
    skillsEl.innerHTML = "";
    A.skills.forEach(k => skillsEl.append(el("li", null, k)));

    // Contact & Footer
    $("#contactEyebrow").textContent = u.contactEyebrow;
    $("#contactHeading").textContent = u.contactHeading;
    $("#contactText").textContent = u.contactText;
    $("#contactTz").textContent = u.contactTz;
    $("#mailBtn").textContent = u.mailBtn;
    $("#mailBtn").href = `mailto:${S.email}`;

    const ph = $("#phoneLink");
    ph.href = `tel:${S.phone.replace(/[^\d+]/g, "")}`;
    ph.innerHTML = `${S.phone} <span>›</span>`;

    const socialsEl = $("#socials");
    socialsEl.innerHTML = "";
    S.socials.forEach(s => {
      const li = el("li");
      li.innerHTML = `<a href="${s.url}" target="_blank" rel="noopener">${s.label} ↗</a>`;
      socialsEl.append(li);
    });

    $("#footerNotice").textContent = u.footerNotice;
    $("#year").textContent = new Date().getFullYear();
    $("#footerOwner").textContent = `${L(S.name)} — ${L(S.role)}.`;

    observeReveals();
  }

  // ---- Wire global controls
  $("#watchReelBtn").addEventListener("click", openReel);
  $("#navToggle").addEventListener("click", () => $("#nav").classList.toggle("open"));
  $("#langSwitch").addEventListener("click", e => {
    const btn = e.target.closest("button[data-lang]");
    if (!btn || btn.dataset.lang === lang) return;
    lang = btn.dataset.lang;
    localStorage.setItem("portfolio_lang", lang);
    renderAll();
  });

  renderAll();
})();
