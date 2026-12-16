/* ============================================================
   Rendu des pages (accueil, à propos, projets, services, contact).
   Le contenu est dans data.js ; la navigation, le pied de page et les
   effets globaux sont dans site.js.
   ============================================================ */
const $ = (s) => document.querySelector(s);
const PAGE = document.body.dataset.page || "home";
const LABELS = { web: "Applications métiers", mobile: "Mobile", ia: "IA / Communication", archi: "Architecture", data: "DBA / Data" };
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shortName = (p) => p.short || p.title.split(" — ")[0];
const mail = (subject, body = "") => `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}${body ? "&body=" + encodeURIComponent(body) : ""}`;

/* Image avec emplacement de secours si le fichier n'existe pas encore */
function photo(src, label, cls = "") {
  return `<div class="slot ${cls}"><img src="${esc(src)}" alt="${esc(label)}" loading="lazy" onerror="this.parentNode.classList.add('empty');this.remove()"><span class="slot-hint mono">📷 ${esc(label)}<small>${esc(src.replace("assets/", ""))}</small></span></div>`;
}
const head = (label, title, sub = "") => `<div class="work-head"><p class="label mono">${esc(label)}</p><h2 class="split">${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ""}</div>`;
const pageHero = (label, title, sub) => `<section class="container page-hero"><p class="label mono">${esc(label)}</p><h1 class="ph-title split">${title}</h1><p class="sub rv">${sub}</p></section>`;
const section = (id, cls, html) => `<section id="${id}" class="${cls}">${html}</section>`;
const ctaBlock = (title = "Un projet, une mission, une idée&nbsp;?") => `
  <section class="container cta-band rv">
    <div><h2 class="split">${title}</h2><p>${esc(PROFILE.available)}. Sur place à Abidjan ou 100 % à distance. Réponse sous 24 h.</p></div>
    <div class="cta-actions"><a class="btn primary big" href="contact.html">Parlons-en ↗</a><a class="btn ghost big" href="${esc(PROFILE.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></div>
  </section>`;

/* ---------- Données de rendu ---------- */
const TECH = ["Oracle", "SQL Server", "MySQL", "PL/SQL", "Flutter", "React", "React Native", "Node.js", "Vue.js", "Laravel", "API REST", "Agents IA", "Chatbots", "Automatisation", "WhatsApp API", "Paystack", "Wave · Orange · MTN · Moov"];
const CAPS = [
  { icon: "🗄️", title: "Bases de données", text: "Oracle, SQL Server, MySQL : installation, optimisation, sécurité et sauvegardes, jusque sur des serveurs de multinationales." },
  { icon: "🖥️", title: "Logiciels sur mesure", text: "ERP, SaaS, santé, école, église : applications web et mobiles, même sans connexion." },
  { icon: "🧠", title: "Agents IA", text: "Assistants, chatbots et agents métier branchés sur vos données : ils répondent et travaillent pour vous." },
  { icon: "⚙️", title: "Automatisation", text: "Facturation, relances, rapports : vos tâches répétitives tournent seules." },
  { icon: "🎓", title: "Formation", text: "Je forme vos équipes pour qu'elles maîtrisent l'outil et restent autonomes." },
  { icon: "🌍", title: "Freelance & remote", text: "Mission, renfort ou projet clé en main, sur place à Abidjan ou 100 % à distance." }
];
const ORBIT = ["Oracle", "SQL Server", "MySQL", "Flutter", "React", "Vue.js", "API REST", "Agents IA", "Automatisation", "Formation", "Chatbots", "Laravel"];

/* ---------- Accueil : héros avec porte animée ---------- */
function heroHTML() {
  const [first] = PROFILE.name.split(" ");
  return `
  <p class="hi">Salut, je suis <b>${esc(first)}</b></p>
  <h1 class="name">${esc(PROFILE.name)}</h1>
  <div class="portrait" id="portrait">
    <div class="orbit-wrap" aria-hidden="true"><div class="orbit">${ORBIT.map((t, i) => `<span class="o" style="--a:${i * 30}deg"><b>${esc(t)}</b></span>`).join("")}</div></div>
    <a class="stage" href="a-propos.html" aria-label="Découvrir qui je suis">
      <i class="beam"></i><i class="door l"></i><i class="door r"></i>
    </a>
    <a class="door-hint" href="a-propos.html"><span class="dot"></span>Poussez la porte : qui suis-je ?<em>→</em></a>
  </div>
  <div class="hero-left">
    <p class="trust"><span id="rot">${esc(PROFILE.titles[0])}</span><i class="caret"></i></p>
    <h3>${esc(PROFILE.headline)}</h3>
    <div class="cta"><a href="contact.html" class="btn primary">Démarrer un projet ↗</a><a href="projets.html" class="btn ghost">Voir mes projets</a></div>
  </div>
  <div class="hero-right">
    <div class="avatars"><span>S</span><span>M</span><span>C</span><span>+</span></div>
    <p><b>${esc(PROFILE.available)}</b><br>${esc(PROFILE.location)}<br><small>Basé à ${esc(PROFILE.base)}</small></p>
    <div class="mini"><div><b>${STATS[0].value}</b>solutions</div><div><b>DBA</b>Oracle · SQL</div><div><b>IA</b>agents</div></div>
  </div>
  <div class="hero-social">${window.socialsHTML ? window.socialsHTML("hs") : ""}<span class="hs-label mono">Suivez mon travail</span></div>`;
}

function portraitLoad() {
  const box = $("#portrait"); if (!box) return;
  const base = PROFILE.photo.replace(/\.\w+$/, "");
  const tries = [base + ".png", base + ".webp", PROFILE.photo];
  const next = () => {
    if (!tries.length) { box.insertAdjacentHTML("afterbegin", `<div class="empty-box mono">📷 Ton portrait ici<small>assets/photos/profil.png</small></div>`); return; }
    const img = new Image(); img.alt = PROFILE.name;
    img.onload = () => box.insertBefore(img, box.querySelector(".stage"));
    img.onerror = next; img.src = tries.shift();
  };
  next();
  /* La porte s'ouvre, puis on la retire pour libérer le clic */
  const stage = box.querySelector(".stage");
  setTimeout(() => stage.classList.add("opened"), 3300);
  /* Toutes les 9 s, une impulsion invite à cliquer */
  setInterval(() => { box.classList.add("ping"); setTimeout(() => box.classList.remove("ping"), 1600); }, 9000);
}

function bandHTML() {
  const items = STATS.map(s => `<span><b>${s.text ? esc(s.text) : s.value + esc(s.suffix)}</b>&nbsp;${esc(s.label)}</span>`);
  return `<div>${[...items, ...items, ...items, ...items].join("")}</div>`;
}

function capsHTML() {
  return `<div class="work-head"><p class="label mono">Qui suis-je</p>
      <h2 class="split">Intégrateur de solutions digitales : je conçois, sécurise et automatise votre système d'information.</h2>
      <p class="sub">Développeur et DBA Oracle, SQL Server, MySQL, je crée des applications sur mesure, des agents IA et des automatisations, et je forme vos équipes. Missions, freelance ou projets clé en main, sur place à Abidjan ou 100 % à distance.</p></div>
    <div class="caps">${CAPS.map((c, i) => `<a class="cap-card rv" href="services.html" style="--i:${i}"><span class="ci">${c.icon}</span><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><i class="go">En savoir plus →</i></a>`).join("")}</div>`;
}

/* ---------- Réalisations ---------- */
let filter = "all";
function panel(p, i) {
  const t = p.theme || `t${(i % 6) + 1}`;
  const art = MOCKS[p.mock] ? MOCKS[p.mock]() : "";
  return `<div class="panel ${t}"><span class="wm">${esc(shortName(p))}</span>${art}</div>`;
}
function projHTML(list) {
  return list.map(({ p, i }, n) => `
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
}
function renderWork() {
  const list = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => filter === "all" || p.category === filter);
  $("#work").innerHTML = projHTML(list);
  window.fxRefresh && window.fxRefresh($("#work"));
}

/* ---------- Fenêtre de détail d'un projet ---------- */
function openDetail(i) {
  const modal = $("#modal"); if (!modal) return;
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
function closeDetail() { const m = $("#modal"); if (m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); } }
function bindProjects(root) {
  root.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const a = e.target.closest(".proj"); if (a) openDetail(+a.dataset.p);
  });
  root.addEventListener("pointermove", (e) => {
    const p = e.target.closest(".panel"); if (!p) return;
    const r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    p.style.transform = "perspective(900px) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg) scale(1.01)";
  });
  root.addEventListener("pointerout", (e) => { const p = e.target.closest(".panel"); if (p) p.style.transform = ""; });
}
(function modalInit() {
  const modal = $("#modal"); if (!modal) return;
  $("#m-x").addEventListener("click", closeDetail);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeDetail(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetail(); });
})();

/* ---------- Preuves : chiffres ---------- */
const statsHTML = () => `<p class="label mono">Preuves</p>
  <div><h2 class="split">Des systèmes critiques, testés et documentés : la fiabilité se prouve, elle ne se promet pas.</h2>
  <ul class="stats">${STATS.map(s => `<li>${s.text ? `<strong class="txt">${esc(s.text)}</strong>` : `<strong data-count="${s.value}" data-suffix="${esc(s.suffix)}">0</strong>`}<span>${esc(s.label)}</span></li>`).join("")}</ul></div>`;

/* ---------- Le travail en coulisses : code, projets, travail réel ---------- */
const KW = /\b(SELECT|FROM|JOIN|ON|WHERE|GROUP|BY|ORDER|FETCH|FIRST|ROWS|ONLY|AS|AND|OR|CREATE|OR REPLACE|PROCEDURE|IS|BEGIN|END|LOOP|IF|THEN|ELSE|INSERT|INTO|VALUES|UPDATE|SET|COMMIT|EXCEPTION|WHEN|OTHERS|RAISE|DECLARE|CURSOR|FOR|IN|NUMBER|VARCHAR2|DATE|TRUNC|SYSDATE|SUM|public|function|return|use|class|namespace|final|async|await|const|void|override|extends|Future|Widget|build|if|else|try|catch|throw|new|class|fn|this|static|string|int|bool|PASS|WARN)\b/g;
function hl(code) {
  const re = /(--.*|\/\/.*|\/\*.*?\*\/)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|\b(\d+(?:\.\d+)?)\b|(\$[a-zA-Z_]+)|([A-Za-z_][A-Za-z_0-9]*)(?=\()/g;
  let out = "", last = 0, m;
  const kw = (s) => esc(s).replace(new RegExp(KW.source, "g"), '<i class="k">$1</i>');
  while ((m = re.exec(code))) {
    out += kw(code.slice(last, m.index));
    if (m[1]) out += `<i class="c">${esc(m[1])}</i>`;
    else if (m[2]) out += `<i class="s">${esc(m[2])}</i>`;
    else if (m[3]) out += `<i class="n">${esc(m[3])}</i>`;
    else if (m[4]) out += `<i class="v">${esc(m[4])}</i>`;
    else if (m[5]) out += `<i class="f">${esc(m[5])}</i>`;
    last = re.lastIndex;
  }
  return out + kw(code.slice(last));
}
const PROOFS = [
  { t: "code", file: "top_clients.sql", lang: "Oracle SQL", note: "Requête lente ramenée à l'index", code:
`-- Oracle · classement du chiffre d'affaires du mois
SELECT /*+ INDEX(c idx_cmd_date) */
       c.client_id,
       SUM(l.montant) AS ca
FROM   commandes c
JOIN   lignes l ON l.cmd_id = c.id
WHERE  c.date_cmd >= TRUNC(SYSDATE, 'MM')
GROUP  BY c.client_id
ORDER  BY ca DESC
FETCH FIRST 10 ROWS ONLY;` },
  { t: "shot", src: "assets/shots/hubmox-pc.png", title: "Hubmox", note: "Plateforme de boutiques en production" },
  { t: "code", file: "archive_logs.sql", lang: "PL/SQL", note: "Sauvegarde et traçabilité automatisées", code:
`CREATE OR REPLACE PROCEDURE archive_logs IS
  CURSOR c IS
    SELECT id FROM audit_log
    WHERE  created < SYSDATE - 90;
BEGIN
  FOR r IN c LOOP
    INSERT INTO audit_archive
      SELECT * FROM audit_log WHERE id = r.id;
    DELETE FROM audit_log WHERE id = r.id;
  END LOOP;
  COMMIT;
EXCEPTION
  WHEN OTHERS THEN RAISE;
END;` },
  { t: "code", file: "SaleController.php", lang: "Laravel · PHP", note: "Vente hors-ligne, transaction sûre", code:
`public function store(SaleRequest $request)
{
    $this->authorize('create', Sale::class);

    return DB::transaction(function () use ($request) {
        $sale = Sale::create($request->validated());
        $sale->lines()->createMany($request->lines);
        StockService::decrease($sale);
        return new SaleResource($sale);
    });
}` },
  { t: "shot", src: "assets/shots/laburotic-pc.png", title: "LABUROTIC", note: "Plateforme de formation en ligne" },
  { t: "code", file: "sync_service.dart", lang: "Flutter · Dart", note: "Application qui marche sans réseau", code:
`Future<void> sync() async {
  final pending = await db.pendingOps();
  for (final op in pending) {
    try {
      await api.post(op.route, op.payload);
      await db.markDone(op.id);
    } catch (_) {
      // on réessaie à la prochaine connexion
    }
  }
}` },
  { t: "code", file: "POST /api/orders", lang: "API REST", note: "Réponse propre et documentée", code:
`{
  "status": "created",
  "order": {
    "id": "ord_8f21",
    "total": 42500,
    "currency": "XOF",
    "payment": "mobile_money",
    "items": 3
  },
  "links": { "invoice": "/api/orders/ord_8f21/pdf" }
}` },
  { t: "shot", src: "assets/shots/awix-pc.png", title: "Awix", note: "Site vitrine publié sur GitHub Pages" },
  { t: "code", file: "terminal", lang: "Tests", note: "Chaque fonction vérifiée avant livraison", code:
`$ php artisan test
PASS  Sales\\CreateSaleTest
PASS  Stock\\DecreaseStockTest
PASS  Payments\\MobileMoneyTest
PASS  Offline\\SyncQueueTest
PASS  Auth\\RolesAndPoliciesTest
Tests passed. Aucune régression.` }
];
function proofsHTML() {
  return `<div class="proofs">${PROOFS.map((p, i) => p.t === "code"
    ? `<figure class="proof code rv" style="--i:${i}"><div class="win"><div class="bar"><span></span><span></span><span></span><b class="mono">${esc(p.file)}</b><em class="mono">${esc(p.lang)}</em></div><pre>${hl(p.code).split("\n").map((l, n) => `<span class="ln" style="--l:${n}">${l || " "}</span>`).join("")}<u class="cur"></u></pre></div><figcaption><b>${esc(p.note)}</b><small>Extrait illustratif</small></figcaption></figure>`
    : `<figure class="proof shot rv" style="--i:${i}"><div class="win"><div class="bar"><span></span><span></span><span></span><b class="mono">${esc(p.title)}</b><em class="mono">en ligne</em></div><img src="${esc(p.src)}" alt="Capture de ${esc(p.title)}" loading="lazy"></div><figcaption><b>${esc(p.note)}</b><small>Capture réelle</small></figcaption></figure>`).join("")}</div>`;
}

/* ---------- Pages ---------- */
function renderHome() {
  $("#app").innerHTML = `
    <section class="hero" id="hero">${heroHTML()}</section>
    <section class="band" id="band" aria-hidden="true">${bandHTML()}</section>
    <section class="container" id="expertise">${capsHTML()}</section>
    <section class="logos" id="logos" aria-label="Technologies">${TECH.map(t => `<span>${esc(t)}</span>`).join("")}</section>
    <section class="container" id="projets">
      ${head("Réalisations", "Des solutions en production, des résultats mesurables")}
      <div class="work" id="work"></div>
      <p class="more-link rv"><a class="btn ghost big" href="projets.html">Voir tous les projets →</a></p>
    </section>
    <section class="container detail" id="detail">${statsHTML()}</section>
    ${ctaBlock()}`;
  portraitLoad();
  const feat = ["megapost", "hubmox", "ia"].map(s => PROJECTS.findIndex(p => p.slug === s)).filter(i => i >= 0).map(i => ({ p: PROJECTS[i], i }));
  $("#work").innerHTML = projHTML(feat);
  bindProjects($("#work"));
}
function renderAbout() {
  $("#app").innerHTML = `
    ${pageHero("À propos", `Je ne livre pas du code.<br><span class="shine">Je livre des résultats.</span>`, "Développeur, intégrateur de solutions digitales, DBA et spécialiste IA : voici qui je suis et ce que je fais pour vous.")}
    <section id="profil" class="container profil">
      <div class="profil-photo rv">${photo(PROFILE.photoAbout, "Photo de Joseph au travail", "tall")}
        <div class="badge-card"><b>${esc(PROFILE.name)}</b><span>Développeur · Intégrateur digital · DBA · IA</span><em>● ${esc(PROFILE.available)}</em></div></div>
      <div class="profil-text rv">
        <p class="label mono">Qui suis-je</p>
        <h2>${esc(PROFILE.about[0])}</h2>
        <p>${esc(PROFILE.about[1])}</p>
        <p>${esc(PROFILE.about[2])}</p>
        <div class="trio">
          <div><b>🗄️ Données</b><span>Oracle · SQL Server · MySQL</span></div>
          <div><b>🖥️ Applications</b><span>Web · mobile · hors-ligne</span></div>
          <div class="ia"><b>🤖 IA</b><span>Agents · chatbots · assistants</span></div>
          <div><b>⚙️ Automatisation</b><span>Processus · formation</span></div>
        </div>
        <div class="cta"><a class="btn primary" href="contact.html">Travaillons ensemble ↗</a><a class="btn ghost" href="projets.html">Voir mes réalisations</a></div>
      </div>
    </section>
    <section class="container">
      ${head("Ce que j'apporte", "Quatre engagements dans chaque projet")}
      <div class="pillars">${PROFILE.pillars.map((p, i) => `<div class="pillar rv" style="--i:${i}"><span class="pi">${p.icon}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><i class="bar"></i></div>`).join("")}</div>
    </section>
    <section class="container">
      ${head("Pourquoi moi", "Six raisons de me confier votre projet")}
      <div class="services">${WHY.map(w => `<div class="service rv"><span class="ico">${w.icon}</span><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div>`).join("")}</div>
    </section>
    <section class="container">
      ${head("Compétences", "Ma boîte à outils")}
      <div class="skills">${SKILLS.map(s => `<div class="skill rv"><h3 class="mono">${esc(s.group)}</h3><ul>${s.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>
    </section>
    <section class="container" id="coulisses">
      ${head("En images", "Le travail en coulisses", "Du code que j'écris aux plateformes en ligne : voici ce que vous achetez réellement.")}
      ${proofsHTML()}
    </section>
    ${ctaBlock()}`;
}
function renderProjects() {
  $("#app").innerHTML = `
    ${pageHero("Réalisations", `Des solutions en <span class="shine">production</span>`, "Santé, commerce, éducation, communautés, pétrole et IA : chaque projet répond à un vrai problème d'entreprise. Cliquez pour voir le problème, ma solution et les résultats.")}
    <section id="projets" class="container">
      <div class="filters" id="filters">
        <button class="chip active" data-filter="all">Tous</button><button class="chip" data-filter="web">Applications métiers</button>
        <button class="chip" data-filter="data">DBA / Data</button><button class="chip" data-filter="mobile">Mobile</button><button class="chip" data-filter="ia">IA</button><button class="chip" data-filter="archi">Architecture</button></div>
      <div class="work" id="work"></div>
    </section>
    ${ctaBlock()}`;
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    filter = b.dataset.filter;
    document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === b));
    renderWork();
  });
  bindProjects($("#work"));
  renderWork();
}
function renderServices() {
  $("#app").innerHTML = `
    ${pageHero("Services", `Ce que je fais <span class="shine">pour vous</span>`, "Bases de données, applications, IA, automatisation, formation : une offre complète, en mission, en freelance ou en projet clé en main.")}
    <section id="services" class="container"><div class="services" id="services-grid">${SERVICES.map(s => `<div class="service rv"><span class="ico">${s.icon}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("")}</div></section>
    <section id="methode" class="container">
      ${head("Méthode", "Comment nous travaillons ensemble")}
      <ol class="steps">${PROCESS.map(s => `<li class="rv"><span class="n">${s.n}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("")}</ol>
    </section>
    <section id="collaborer" class="container">
      ${head("Collaborer", "Trois façons de travailler avec moi", "Que vous ayez un projet précis, un besoin d'expert ou une idée de business, la première étape est la même : un message.")}
      <div class="ways">${WAYS.map(w => `<div class="way rv"><span class="ico">${w.icon}</span><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p><a class="btn primary" href="${mail(w.subject)}">${esc(w.cta)} ↗</a></div>`).join("")}</div>
    </section>
    ${ctaBlock()}`;
}
function renderContact() {
  const modes = [["📍", "Sur place", "À Abidjan et en Côte d'Ivoire"], ["🌍", "100 % remote", "Partout, avec visioconférences et suivi clair"], ["💼", "Freelance & missions", "Ponctuelle, longue ou en renfort d'équipe"], ["🚀", "Projet clé en main", "Du besoin à la mise en production"]];
  $("#app").innerHTML = `
    ${pageHero("Contact", `Un système à fiabiliser, une idée à <span class="shine">concrétiser</span>&nbsp;?`, `${esc(PROFILE.available)} : audit de bases de données, application métier, agents IA, automatisation, formation. Réponse sous 24 h.`)}
    <section class="container"><div class="modes">${modes.map((m, i) => `<div class="mode rv" style="--i:${i}"><span>${m[0]}</span><b>${m[1]}</b><small>${m[2]}</small></div>`).join("")}</div></section>
    <section id="contact" class="container contact">
      <a class="btn primary big" href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)} ↗</a>
      <div class="contact-row"><a class="btn ghost big" href="tel:${esc(PROFILE.phone.replace(/\s/g, ""))}">📞 ${esc(PROFILE.phone)}</a><a class="btn ghost big" href="${esc(PROFILE.whatsapp)}" target="_blank" rel="noopener">WhatsApp ↗</a></div>
      <div class="contact-social">${window.socialsHTML ? window.socialsHTML("cs") : ""}</div>
      <div class="qr-card"><div class="qr-box"><svg role="img" aria-label="QR code vers la carte de visite numérique" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29" shape-rendering="crispEdges"><path stroke="#0d0907" d="M0 0.5h7m2 0h1m3 0h1m2 0h1m2 0h2m1 0h7M0 1.5h1m5 0h1m2 0h1m4 0h2m6 0h1m5 0h1M0 2.5h1m1 0h3m1 0h1m1 0h1m2 0h2m1 0h3m5 0h1m1 0h3m1 0h1M0 3.5h1m1 0h3m1 0h1m1 0h1m2 0h1m1 0h5m1 0h1m2 0h1m1 0h3m1 0h1M0 4.5h1m1 0h3m1 0h1m1 0h2m1 0h1m1 0h1m2 0h1m1 0h3m1 0h1m1 0h3m1 0h1M0 5.5h1m5 0h1m1 0h2m1 0h1m2 0h2m1 0h2m3 0h1m5 0h1M0 6.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M8 7.5h1m2 0h2m2 0h1m2 0h1m1 0h1M0 8.5h1m1 0h5m3 0h1m1 0h1m4 0h2m1 0h1m1 0h5M2 9.5h2m4 0h2m1 0h1m1 0h1m2 0h9m3 0h1M1 10.5h1m1 0h5m2 0h6m1 0h1m2 0h1m1 0h1M0 11.5h2m1 0h1m4 0h3m1 0h2m2 0h1m1 0h1m3 0h1m2 0h1m1 0h1M2 12.5h1m3 0h1m5 0h1m1 0h1m2 0h1m1 0h1m5 0h2M1 13.5h1m1 0h1m1 0h1m3 0h2m6 0h4m1 0h3m3 0h1M1 14.5h2m1 0h6m1 0h2m2 0h2m1 0h1m1 0h2m1 0h4M0 15.5h2m1 0h1m1 0h1m1 0h2m1 0h3m1 0h3m2 0h2m1 0h1m4 0h1M0 16.5h1m3 0h1m1 0h2m2 0h1m1 0h1m2 0h1m1 0h1m7 0h2M0 17.5h1m3 0h1m2 0h1m2 0h5m1 0h9m1 0h1m1 0h1M0 18.5h1m2 0h2m1 0h1m3 0h2m1 0h3m1 0h1m8 0h1M0 19.5h1m1 0h2m5 0h3m1 0h1m1 0h2m2 0h2m3 0h1m2 0h1M0 20.5h1m1 0h7m1 0h2m2 0h11m1 0h3M8 21.5h1m1 0h1m1 0h1m3 0h3m1 0h1m3 0h5M0 22.5h7m2 0h3m3 0h1m1 0h1m1 0h2m1 0h1m1 0h3M0 23.5h1m5 0h1m1 0h1m1 0h2m2 0h1m5 0h1m3 0h1m2 0h2M0 24.5h1m1 0h3m1 0h1m1 0h1m2 0h1m3 0h3m2 0h5m1 0h1M0 25.5h1m1 0h3m1 0h1m1 0h1m5 0h1m1 0h1m1 0h1m4 0h1m1 0h4M0 26.5h1m1 0h3m1 0h1m1 0h1m2 0h3m1 0h4m1 0h1m1 0h6M0 27.5h1m5 0h1m2 0h1m1 0h1m1 0h1m1 0h1m4 0h2m3 0h1m1 0h1M0 28.5h7m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1"/></svg>
</div><div class="qr-txt"><b>Ma carte de visite numérique</b><span>Scannez le QR code avec votre téléphone pour appeler, écrire sur WhatsApp ou enregistrer mon contact.</span><a class="btn ghost" href="carte.html">Ouvrir la carte ↗</a></div></div>
    </section>
    <section id="collaborer" class="container">
      ${head("Collaborer", "Trois façons de travailler avec moi")}
      <div class="ways">${WAYS.map(w => `<div class="way rv"><span class="ico">${w.icon}</span><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p><a class="btn primary" href="${mail(w.subject)}">${esc(w.cta)} ↗</a></div>`).join("")}</div>
    </section>`;
}

({ home: renderHome, about: renderAbout, projects: renderProjects, services: renderServices, contact: renderContact }[PAGE] || renderHome)();
document.title = ({ home: `${PROFILE.name} — Intégrateur de solutions digitales`, about: `À propos — ${PROFILE.name}`, projects: `Réalisations — ${PROFILE.name}`, services: `Services — ${PROFILE.name}`, contact: `Contact — ${PROFILE.name}` })[PAGE];

/* ---------- Compteurs, apparition, titre machine à écrire ---------- */
const io = new IntersectionObserver((entries) => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
  const tick = (t) => { const k = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick); io.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll("[data-count]").forEach(c => io.observe(c));

var reveal = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); reveal.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll(".rv").forEach(el => reveal.observe(el));
window.fxRefresh && window.fxRefresh(document);

(function typer() {
  const el = document.getElementById("rot"); if (!el) return;
  const T = PROFILE.titles; let i = 0, n = T[0].length, del = false;
  (function tick() {
    const w = T[i]; el.textContent = w.slice(0, n);
    if (!del && n === w.length) { del = true; return setTimeout(tick, 1800); }
    if (del && n === 0) { del = false; i = (i + 1) % T.length; }
    n += del ? -1 : 1; setTimeout(tick, del ? 28 : 55);
  })();
})();
