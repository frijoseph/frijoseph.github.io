const $ = (s) => document.querySelector(s);
const LABELS = { web: "Applications métiers", mobile: "Mobile", ia: "IA / Communication", archi: "Architecture", data: "DBA / Data" };
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shortName = (p) => p.short || p.title.split(" — ")[0];

/* Image avec emplacement de secours si le fichier n'existe pas encore */
function photo(src, label, cls = "") {
  return `<div class="slot ${cls}"><img src="${esc(src)}" alt="${esc(label)}" loading="lazy" onerror="this.parentNode.classList.add('empty');this.remove()"><span class="slot-hint mono">📷 ${esc(label)}<small>${esc(src.replace("assets/", ""))}</small></span></div>`;
}

/* ---------- Nav & accueil ---------- */
$("#logo").innerHTML = `<img src="assets/logo-256.png" alt="${esc(PROFILE.name)}">`;
document.title = `${PROFILE.name} — ${PROFILE.role.split("·")[0].trim()}`;
const [first, ...rest] = PROFILE.name.split(" ");
$("#hero").innerHTML = `
  <p class="hi">Salut, je suis <b>${esc(first)}</b></p>
  <h1 class="name">${esc(PROFILE.name)}</h1>
  <div class="portrait" id="portrait"></div>
  <div class="hero-left">
    <p class="trust"><span id="rot">${esc(PROFILE.titles[0])}</span><i class="caret"></i></p>
    <h3>${esc(PROFILE.headline)}</h3>
    <div class="cta"><a href="#contact" class="btn primary">Démarrer un projet ↗</a><a href="#projets" class="btn ghost">Voir mes projets</a></div>
  </div>
  <div class="hero-right">
    <div class="avatars"><span>S</span><span>M</span><span>C</span><span>+</span></div>
    <p><b>${esc(PROFILE.available)}</b><br>${esc(PROFILE.location)}</p>
    <div class="mini"><div><b>${STATS[0].value}</b>solutions</div><div><b>DBA</b>Oracle · SQL</div><div><b>IA</b>agents</div></div>
  </div>`;

/* Portrait : détourage PNG idéal, sinon JPG, sinon emplacement */
(function portrait() {
  const box = $("#portrait");
  const base = PROFILE.photo.replace(/\.\w+$/, "");
  const tries = [base + ".png", base + ".webp", PROFILE.photo];
  const next = () => {
    if (!tries.length) {
      box.innerHTML = `<div class="empty-box mono">📷 Ton portrait ici<small>assets/photos/profil.png</small><small>(PNG détouré, fond transparent)</small></div>`;
      return;
    }
    const img = new Image();
    img.alt = PROFILE.name;
    img.onload = () => box.appendChild(img);
    img.onerror = next;
    img.src = tries.shift();
  };
  next();
})();

/* Bandeau défilant */
const bandItems = STATS.map(s => `<span><b>${s.text ? esc(s.text) : s.value + esc(s.suffix)}</b>&nbsp;${esc(s.label)}</span>`);
$("#band").innerHTML = `<div>${[...bandItems, ...bandItems, ...bandItems, ...bandItems].join("")}</div>`;

/* ---------- À propos ---------- */
$("#apropos").innerHTML = `
  <p class="label mono">À propos</p>
  <div>
    <h2 class="about-title rv">Je ne livre pas du code.<br><span class="shine">Je livre des résultats.</span></h2>
    <p class="about-sub rv">${esc(PROFILE.about[0])}</p>
    <div class="pillars">${PROFILE.pillars.map((p, i) => `<div class="pillar rv" style="--i:${i}"><span class="pi">${p.icon}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><i class="bar"></i></div>`).join("")}</div>
    <div class="cta"><a href="#contact" class="btn primary">Démarrer un projet ↗</a><a href="#projets" class="btn ghost">Voir mes projets</a></div>
  </div>`;

const TECH = ["Oracle", "SQL Server", "MySQL", "PL/SQL", "Flutter", "React", "React Native", "Vue.js", "Laravel", "API REST", "Agents IA", "Chatbots", "WhatsApp API", "Paystack", "Wave · Orange · MTN · Moov"];
$("#logos").innerHTML = TECH.map(t => `<span>${esc(t)}</span>`).join("");

/* ---------- Réalisations (grille décalée) ---------- */
let filter = "all";
function panel(p, i) {
  const t = p.theme || `t${(i % 6) + 1}`;
  const art = MOCKS[p.mock] ? MOCKS[p.mock]() : "";
  return `<div class="panel ${t}"><span class="wm">${esc(shortName(p))}</span>${art}</div>`;
}
function renderWork() {
  const list = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => filter === "all" || p.category === filter);
  $("#work").innerHTML = list.map(({ p, i }, n) => `
    <article class="proj rv ${n % 2 ? "rev" : ""}" data-p="${i}">
      ${panel(p, i)}
      <div class="cap">
        <p class="cat mono">${esc(LABELS[p.category])}${p.example ? ` · <span class="ex">exemple à personnaliser</span>` : ""}</p>
        <h3>${esc(p.title)}</h3>
        <p class="sum">${esc(p.summary)}</p>
        <div class="metric"><b>${esc(p.metric)}</b><span>${esc(p.metricLabel)}</span></div>
        <ul class="ticks">${p.results.slice(0, 3).map(r => `<li>${esc(r)}</li>`).join("")}</ul>
        <div class="row">${p.tags.slice(0, 5).map(t => `<span class="pillt">${esc(t)}</span>`).join("")}</div>
        <div class="acts"><span class="more">Voir le détail →</span>${p.url ? `<a class="live" href="${esc(p.url)}" target="_blank" rel="noopener">${p.page ? "Voir la page du projet" : "Voir le site en ligne"} ↗</a>` : ""}</div>
      </div>
    </article>`).join("");
  document.querySelectorAll("#work .rv").forEach(el => reveal.observe(el));
}
$("#work-head").className = "work-head row";
$("#work-head").innerHTML = `<p class="label mono">Réalisations</p>
  <div><h2>Des solutions en production, des résultats mesurables</h2><p class="sub">Santé, commerce, éducation, communautés, pétrole et IA : chaque projet répond à un vrai problème d'entreprise. Clique pour voir le problème, ma solution et les résultats.</p></div>`;
$("#work").insertAdjacentHTML("beforebegin", `<div class="filters" id="filters">
  <button class="chip active" data-filter="all">Tous</button><button class="chip" data-filter="web">Applications métiers</button>
  <button class="chip" data-filter="data">DBA / Data</button><button class="chip" data-filter="mobile">Mobile</button><button class="chip" data-filter="ia">IA</button><button class="chip" data-filter="archi">Architecture</button></div>`);
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  filter = b.dataset.filter;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === b));
  renderWork();
});
$("#work").addEventListener("click", (e) => {
  if (e.target.closest("a")) return;
  const a = e.target.closest(".proj");
  if (a) openDetail(+a.dataset.p);
});

/* ---------- Fenêtre de détail d'un projet ---------- */
const modal = $("#modal");
function openDetail(i) {
  const p = PROJECTS[i], t = p.theme || `t${(i % 6) + 1}`;
  $("#m-content").innerHTML = `
    <div class="m-visual panel ${t}"><span class="wm">${esc(shortName(p))}</span>${MOCKS[p.mock] ? MOCKS[p.mock]() : ""}</div>
    <div class="m-body">
      <h3>${esc(p.title)}</h3><p class="m-sum">${esc(p.summary)}</p>
      <div><h4>Le problème</h4><p>${esc(p.context)}</p><h4>Ma solution</h4><p>${esc(p.solution)}</p></div>
      <div><h4>Résultats</h4><ul>${p.results.map(r => `<li>${esc(r)}</li>`).join("")}</ul><div class="metric"><b>${esc(p.metric)}</b><span>${esc(p.metricLabel)}</span></div></div>
      ${p.url ? `<p><a class="live" href="${esc(p.url)}" target="_blank" rel="noopener">${p.page ? "Voir la page du projet" : "Voir le site en ligne"} ↗</a></p>` : ""}<div class="m-tags">${p.tags.map(x => `<span class="pillt">${esc(x)}</span>`).join("")}</div>
    </div>`;
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
}
function closeDetail() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); }
$("#m-x").addEventListener("click", closeDetail);
modal.addEventListener("click", (e) => { if (e.target === modal) closeDetail(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetail(); });

/* ---------- Énoncé + chiffres ---------- */
$("#detail").innerHTML = `<p class="label mono">Preuves</p>
  <div><h2>Des systèmes critiques, testés et documentés : la fiabilité se prouve, elle ne se promet pas.</h2>
  <ul class="stats">${STATS.map(s => `<li>${s.text ? `<strong class="txt">${esc(s.text)}</strong>` : `<strong data-count="${s.value}" data-suffix="${esc(s.suffix)}">0</strong>`}<span>${esc(s.label)}</span></li>`).join("")}</ul></div>`;

/* ---------- Services, compétences, parcours ---------- */
$("#services-grid").innerHTML = SERVICES.map(s => `<div class="service rv"><span class="ico">${s.icon}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("");
$("#skills").innerHTML = SKILLS.map(s => `<div class="skill rv"><h3 class="mono">${esc(s.group)}</h3><ul>${s.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");
$("#timeline").innerHTML = TIMELINE.map(t => `<li class="rv"><span class="when mono">${esc(t.period)}</span><h3>${esc(t.role)} <span class="org">· ${esc(t.org)}</span></h3><p>${esc(t.text)}</p></li>`).join("");

/* ---------- Galerie, témoignages ---------- */
$("#photos").classList.toggle("few", PHOTOS.length <= 3);
$("#photos").innerHTML = PHOTOS.map((p, i) => `<figure class="ph ph${i + 1} rv">${photo(p.src, p.caption)}<figcaption>${esc(p.caption)}</figcaption></figure>`).join("");
$("#testi").innerHTML = TESTIMONIALS.map(t => `<blockquote class="quote rv"><p>« ${esc(t.quote)} »</p><footer>${photo(t.photo, "Photo", "avatar")}<div><b>${esc(t.name)}</b><span>${esc(t.role)}</span></div></footer></blockquote>`).join("");

/* ---------- Contact ---------- */
$("#contact").innerHTML = `
  <p class="label mono" style="justify-content:center">Contact</p>
  <h2>Un système à fiabiliser,<br>une idée à <em>concrétiser</em> ?</h2>
  <p class="sub">${esc(PROFILE.available)} : audit de bases de données, application métier, agents IA. Réponse sous 24 h.</p>
  <a class="btn primary big" href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)} ↗</a>
  <div class="links mono">${PROFILE.socials.filter(s => s.url && s.url !== "#").map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("")}</div>`;
$("#foot").innerHTML = `© ${new Date().getFullYear()} ${esc(PROFILE.name)} — Fait main en HTML/CSS/JS.`;

/* ---------- Zoom plein écran ---------- */
let lb, cur = { p: 0, i: 0 };
function openLightbox(p, i) {
  cur = { p, i };
  if (!lb) {
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `<button class="lb-x" aria-label="Fermer">×</button><button class="lb-n prev" aria-label="Précédent">‹</button><button class="lb-n next" aria-label="Suivant">›</button><figure><img alt=""><figcaption class="mono"></figcaption></figure>`;
    lb.addEventListener("click", (e) => {
      if (e.target.closest(".prev")) step(-1);
      else if (e.target.closest(".next")) step(1);
      else if (!e.target.closest("img")) closeLb();
    });
    document.body.appendChild(lb);
  }
  paint();
  requestAnimationFrame(() => lb.classList.add("open"));
}
function paint() {
  const shots = PROJECTS[cur.p].shots, s = shots[cur.i];
  lb.querySelector("img").src = "assets/" + s[0];
  lb.querySelector("figcaption").textContent = `${shortName(PROJECTS[cur.p])} · ${s[1]}  (${cur.i + 1}/${shots.length})`;
}
function step(d) { const n = PROJECTS[cur.p].shots.length; cur.i = (cur.i + d + n) % n; paint(); }
function closeLb() { if (lb) lb.classList.remove("open"); }
document.addEventListener("keydown", (e) => {
  if (!lb || !lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

/* ---------- Compteurs & apparition ---------- */
const io = new IntersectionObserver((entries) => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
  const tick = (t) => { const k = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  io.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll("[data-count]").forEach(c => io.observe(c));

var reveal = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); reveal.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll(".rv").forEach(el => reveal.observe(el));
renderWork();

/* Lien actif dans la barre de navigation */
const links = [...document.querySelectorAll(".pill a")];
const spy = new IntersectionObserver((es) => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id || (e.target.id === "hero" && a.getAttribute("href") === "#top")));
}), { rootMargin: "-45% 0px -50% 0px" });
["hero", "projets", "services", "methode", "collaborer", "contact"].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });

/* ---------- Titre qui défile (machine à écrire) ---------- */
(function typer() {
  const el = document.getElementById("rot"); if (!el) return;
  const T = PROFILE.titles; let i = 0, n = T[0].length, del = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  (function tick() {
    const w = T[i]; el.textContent = w.slice(0, n);
    if (!del && n === w.length) { del = true; return setTimeout(tick, 1800); }
    if (del && n === 0) { del = false; i = (i + 1) % T.length; }
    n += del ? -1 : 1; setTimeout(tick, del ? 28 : 55);
  })();
})();

/* ---------- Effet 3D au survol des panneaux ---------- */
$("#work").addEventListener("pointermove", (e) => {
  const p = e.target.closest(".panel"); if (!p) return;
  const r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  p.style.transform = "perspective(900px) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg) scale(1.01)";
});
$("#work").addEventListener("pointerout", (e) => { const p = e.target.closest(".panel"); if (p) p.style.transform = ""; });
