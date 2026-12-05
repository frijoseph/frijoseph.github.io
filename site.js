/* ============================================================
   site.js : éléments communs à toutes les pages
   navigation par pages, pied de page, réseaux sociaux, rideau de
   transition, barre de progression, retour en haut, réseau animé,
   effets de survol, titres animés mot par mot.
   ============================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = false; /* animations toujours actives, y compris sur mobile */
  const page = document.body.dataset.page || "home";
  const NAV = [["index.html", "Accueil", "home"], ["a-propos.html", "À propos", "about"], ["projets.html", "Projets", "projects"], ["services.html", "Services", "services"], ["contact.html", "Contact", "contact"]];

  /* ----- Icônes des réseaux ----- */
  const ICONS = {
    github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    facebook: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
  };
  window.socialsHTML = (cls = "") => `<div class="socials ${cls}">${PROFILE.socials.filter(s => s.url && s.url !== "#" && ICONS[s.key]).map(s =>
    `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}" title="${s.label}" class="soc soc-${s.key}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[s.key]}"/></svg></a>`).join("")}</div>`;

  /* ----- En-tête, menu mobile, pied de page ----- */
  const hdr = $("header.nav");
  hdr.innerHTML = `<a href="index.html" class="logo" id="logo"><img src="assets/logo-256.png" alt="${PROFILE.name}"></a>
    <nav class="pill">${NAV.map(n => `<a href="${n[0]}" class="${n[2] === page ? "on" : ""}">${n[1]}</a>`).join("")}</nav>
    <a href="contact.html" class="btn primary nav-cta">Démarrer un projet ↗</a>`;
  const burger = document.createElement("button");
  burger.className = "burger"; burger.setAttribute("aria-label", "Menu"); burger.innerHTML = "<span></span><span></span><span></span>";
  hdr.appendChild(burger);
  const menu = document.createElement("div");
  menu.className = "mmenu";
  menu.innerHTML = `<nav>${$(".pill").innerHTML}</nav><a class="btn primary" href="contact.html">Démarrer un projet ↗</a>${window.socialsHTML("ms")}`;
  document.body.appendChild(menu);
  const toggleMenu = (o) => { document.body.classList.toggle("menu-open", o); menu.classList.toggle("open", o); };
  burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) toggleMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleMenu(false); });

  const foot = $("#foot");
  if (foot) foot.innerHTML = `<div class="foot-in"><div class="foot-brand"><img src="assets/logo-256.png" alt=""><div><b>${PROFILE.name}</b><span>Développeur · Intégrateur de solutions digitales · DBA Oracle · Data • IA</span></div></div>
    <nav class="foot-nav">${NAV.map(n => `<a href="${n[0]}">${n[1]}</a>`).join("")}</nav>
    ${window.socialsHTML("fs")}
    <p class="foot-note mono">${PROFILE.location} · ${PROFILE.phone} · ${PROFILE.email}</p>
    <p class="foot-note">© ${new Date().getFullYear()} ${PROFILE.name}</p></div>`;

  /* ----- Barre de progression, retour en haut, halo, nav sticky ----- */
  const bar = document.createElement("div"); bar.className = "progress"; document.body.appendChild(bar);
  const up = document.createElement("button"); up.className = "to-top"; up.setAttribute("aria-label", "Revenir en haut"); up.innerHTML = "↑";
  up.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(up);
  let tick = false;
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight, y = scrollY;
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    up.classList.toggle("show", y > 700);
    hdr.classList.toggle("scrolled", y > 30);
    const name = $(".name");
    if (name && y < innerHeight && !reduce) name.style.transform = `translateY(${y * 0.18}px)`;
    tick = false;
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ----- Transition entre pages : fondu discret ----- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/\.html$|\/$/.test(u.pathname) || (u.pathname === location.pathname && u.hash)) return;
    if (reduce) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => { location.href = a.href; }, 180);
  });
  addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("leaving"); });

  /* ----- Titres animés mot par mot ----- */
  const splitWords = (el) => {
    if (el.dataset.split) return; el.dataset.split = "1";
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(" ")); return; }
            const s = document.createElement("span"); s.className = "w"; const b = document.createElement("span"); b.textContent = w; b.style.setProperty("--w", i++); s.appendChild(b); frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
      });
    };
    walk(el);
  };
  const splitIO = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); splitIO.unobserve(e.target); } }), { threshold: .2 });
  window.fxRefresh = (root) => {
    $$(".split", root).forEach(el => { splitWords(el); splitIO.observe(el); });
    if (window.reveal) $$(".rv", root).forEach(el => { if (!el.classList.contains("show")) reveal.observe(el); });
  };
  window.fxRefresh(document);

  /* ----- Survol : projecteur et inclinaison sur les cartes ----- */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const glow = document.createElement("div"); glow.className = "cursor-glow"; document.body.appendChild(glow);
    addEventListener("pointermove", (e) => { glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`; }, { passive: true });
    const CARDS = ".service,.pillar,.way,.skill,.cap-card,.mode,.proof,.steps li";
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest(CARDS); if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", (x * 100) + "%"); c.style.setProperty("--my", (y * 100) + "%");
      c.style.setProperty("--rx", ((.5 - y) * 6).toFixed(2) + "deg"); c.style.setProperty("--ry", ((x - .5) * 8).toFixed(2) + "deg");
    }, { passive: true });
    document.addEventListener("pointerout", (e) => { const c = e.target.closest(CARDS); if (c) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); } });
    /* boutons magnétiques + ondulation au clic */
    document.addEventListener("pointermove", (e) => {
      const b = e.target.closest(".btn.primary"); if (!b) return;
      const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px, ${(e.clientY - r.top - r.height / 2) * .25}px)`;
    }, { passive: true });
    document.addEventListener("pointerout", (e) => { const b = e.target.closest(".btn.primary"); if (b) b.style.transform = ""; });
    /* parallaxe de l'orbite des compétences */
    const hero = $("#hero");
    if (hero) hero.addEventListener("pointermove", (e) => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      hero.style.setProperty("--px", x.toFixed(3)); hero.style.setProperty("--py", y.toFixed(3));
    }, { passive: true });
  }
  /* ----- Ecrans tactiles : mise en avant de la carte centrale + halo qui suit le doigt ----- */
  if (matchMedia("(hover: none)").matches) {
    const liveIO = new IntersectionObserver((es) => es.forEach(e => e.target.classList.toggle("live", e.isIntersecting)), { rootMargin: "-38% 0px -38% 0px" });
    const watchCards = () => $$(".cap-card,.service,.pillar,.way,.skill,.mode,.proof,.steps li").forEach(el => { if (!el.dataset.lv) { el.dataset.lv = "1"; liveIO.observe(el); } });
    watchCards(); setTimeout(watchCards, 600); setTimeout(watchCards, 1800);
    const glow = document.createElement("div"); glow.className = "cursor-glow touch"; document.body.appendChild(glow);
    const mv = (e) => { const t = e.touches ? e.touches[0] : e; glow.style.opacity = 1; glow.style.transform = "translate(" + (t.clientX - 200) + "px, " + (t.clientY - 200) + "px)"; };
    addEventListener("touchstart", mv, { passive: true });
    addEventListener("touchmove", mv, { passive: true });
    addEventListener("touchend", () => { glow.style.opacity = 0; }, { passive: true });
  }

  document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".btn"); if (!b || reduce) return;
    const r = b.getBoundingClientRect(), s = document.createElement("span");
    s.className = "ripple"; s.style.left = (e.clientX - r.left) + "px"; s.style.top = (e.clientY - r.top) + "px";
    b.appendChild(s); setTimeout(() => s.remove(), 700);
  });

  /* ----- Fond : réseau de données animé ----- */
  if (!reduce) {
    const cv = document.createElement("canvas"); cv.className = "net"; document.body.prepend(cv);
    const ctx = cv.getContext("2d"); let W, H, pts = [], mx = -999, my = -999, run = true;
    const N = innerWidth < 700 ? 28 : 64;
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * d; H = cv.height = innerHeight * d; cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px"; ctx.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener("resize", size);
    for (let i = 0; i < N; i++) pts.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6 });
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    document.addEventListener("visibilitychange", () => { run = !document.hidden; if (run) frame(); });
    function frame() {
      if (!run) return;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > innerWidth) p.vx *= -1; if (p.y < 0 || p.y > innerHeight) p.vy *= -1;
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += dx / d * .8; p.y += dy / d * .8; }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        ctx.fillStyle = "rgba(255,138,61,.55)"; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) { ctx.strokeStyle = `rgba(255,90,31,${.16 * (1 - d / 130)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dm = Math.hypot(a.x - mx, a.y - my);
        if (dm < 170) { ctx.strokeStyle = `rgba(255,200,150,${.35 * (1 - dm / 170)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke(); }
      }
      requestAnimationFrame(frame);
    }
    frame();
  }
})();
