/* ============================================================
   EXTRAS : animations, navigation mobile, retour en haut, chat,
   sections de conviction (pourquoi moi, méthode, façons de collaborer).
   ============================================================ */
(function () {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const mail = (subject, body = "") => `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}${body ? "&body=" + encodeURIComponent(body) : ""}`;

  /* ----- Sections de conviction ----- */
  const profil = `
  <section id="profil" class="container profil">
    <div class="profil-photo rv">${photo(PROFILE.photoAbout, "Photo de Joseph au travail", "tall")}
      <div class="badge-card"><b>${PROFILE.name}</b><span>${PROFILE.role.split("·")[0].trim()}</span><em>● ${PROFILE.available}</em></div></div>
    <div class="profil-text rv">
      <p class="label mono">Qui suis-je</p>
      <h2>Un expert qui comprend votre métier avant de parler technique.</h2>
      <p>${PROFILE.about[1]}</p>
      <p>${PROFILE.about[2]}</p>
      <div class="trio">
        <div><b>🗄️ Données</b><span>Oracle · SQL Server · MySQL</span></div>
        <div><b>🖥️ Applications</b><span>Web · mobile · hors-ligne</span></div>
        <div><b>🧠 IA</b><span>Agents · chatbots · automatisation</span></div>
      </div>
      <div class="cta"><a class="btn primary" href="#collaborer">Travaillons ensemble ↗</a><a class="btn ghost" href="#projets">Voir mes réalisations</a></div>
    </div>
  </section>
  <section id="pourquoi" class="container">
    <div class="work-head"><p class="label mono">Pourquoi moi</p><h2>Six raisons de me confier votre projet</h2></div>
    <div class="services">${WHY.map(w => `<div class="service rv"><span class="ico">${w.icon}</span><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div>`).join("")}</div>
  </section>`;
  $("#logos").insertAdjacentHTML("afterend", profil);

  const methode = `
  <section id="methode" class="container">
    <div class="work-head"><p class="label mono">Méthode</p><h2>Comment nous travaillons ensemble</h2></div>
    <ol class="steps">${PROCESS.map(s => `<li class="rv"><span class="n">${s.n}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("")}</ol>
  </section>
  <section id="collaborer" class="container">
    <div class="work-head"><p class="label mono">Collaborer</p><h2>Trois façons de travailler avec moi</h2><p class="sub">Que vous ayez un projet précis, un besoin d'expert ou une idée de business, la première étape est la même : un message.</p></div>
    <div class="ways">${WAYS.map(w => `<div class="way rv"><span class="ico">${w.icon}</span><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p><a class="btn primary" href="${mail(w.subject)}">${esc(w.cta)} ↗</a></div>`).join("")}</div>
  </section>`;
  $("#galerie").insertAdjacentHTML("beforebegin", methode);

  /* ----- Navigation : liens, burger mobile ----- */
  const pill = $(".pill");
  pill.innerHTML = `<a href="#top" class="on">Accueil</a><a href="#projets">Projets</a><a href="#services">Services</a><a href="#methode">Méthode</a><a href="#collaborer">Collaborer</a><a href="#contact">Contact</a>`;
  const burger = document.createElement("button");
  burger.className = "burger"; burger.setAttribute("aria-label", "Menu"); burger.innerHTML = "<span></span><span></span><span></span>";
  $(".nav").appendChild(burger);
  const menu = document.createElement("div");
  menu.className = "mmenu";
  menu.innerHTML = `<nav>${pill.innerHTML}</nav><a class="btn primary" href="#contact">Démarrer un projet ↗</a>`;
  document.body.appendChild(menu);
  const toggleMenu = (open) => { document.body.classList.toggle("menu-open", open); menu.classList.toggle("open", open); };
  burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) toggleMenu(false); });

  /* ----- Barre de progression + retour en haut ----- */
  const bar = document.createElement("div"); bar.className = "progress"; document.body.appendChild(bar);
  const up = document.createElement("button"); up.className = "to-top"; up.setAttribute("aria-label", "Revenir en haut"); up.innerHTML = "↑";
  up.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(up);
  const name = $(".name"), nav = $(".nav");
  let tick = false;
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight, y = scrollY;
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    up.classList.toggle("show", y > 700);
    nav.classList.toggle("scrolled", y > 30);
    if (name && y < innerHeight && !matchMedia("(prefers-reduced-motion: reduce)").matches) name.style.transform = `translateY(${y * 0.18}px)`;
    tick = false;
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ----- Halo qui suit le curseur (écrans à souris) ----- */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const glow = document.createElement("div"); glow.className = "cursor-glow"; document.body.appendChild(glow);
    addEventListener("pointermove", (e) => { glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`; }, { passive: true });
    /* boutons magnétiques */
    $$(".btn.primary").forEach(b => {
      b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px, ${(e.clientY - r.top - r.height / 2) * .25}px)`; });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  }

  /* ----- Chat flottant ----- */
  const chat = document.createElement("div");
  chat.className = "chat";
  chat.innerHTML = `
    <div class="chat-panel" role="dialog" aria-label="Discuter avec Joseph" aria-hidden="true">
      <div class="chat-head"><span class="av">JF</span><div><b>${PROFILE.name}</b><small>● En ligne · réponse sous 24 h</small></div><button class="chat-x" aria-label="Fermer">×</button></div>
      <div class="chat-body" id="chat-body"><div class="bub in">${esc(CHAT.hello)}</div></div>
      <div class="chat-quick" id="chat-quick">${CHAT.topics.map((t, i) => `<button data-i="${i}">${esc(t.q)}</button>`).join("")}</div>
      <form class="chat-form" id="chat-form"><input id="chat-input" placeholder="Écrivez votre message…" autocomplete="off"><button aria-label="Envoyer">➤</button></form>
    </div>
    <div class="chat-nudge" id="chat-nudge">👋 Un projet en tête ? Parlons-en.</div>
    <button class="chat-fab" aria-label="Discuter avec Joseph"><span class="ping"></span><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><circle cx="9" cy="12" r=".6" fill="#fff"/><circle cx="13" cy="12" r=".6" fill="#fff"/><circle cx="17" cy="12" r=".6" fill="#fff"/></svg></button>`;
  document.body.appendChild(chat);
  const panel = $(".chat-panel", chat), body = $("#chat-body");
  const setChat = (open) => { chat.classList.toggle("open", open); panel.setAttribute("aria-hidden", !open); $("#chat-nudge").remove(); if (open) $("#chat-input").focus({ preventScroll: true }); };
  $(".chat-fab", chat).addEventListener("click", () => setChat(!chat.classList.contains("open")));
  $(".chat-x", chat).addEventListener("click", () => setChat(false));
  const say = (cls, html) => { body.insertAdjacentHTML("beforeend", `<div class="bub ${cls}">${html}</div>`); body.scrollTop = body.scrollHeight; };
  $("#chat-quick").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const t = CHAT.topics[+b.dataset.i];
    say("out", esc(t.q));
    setTimeout(() => say("in", `${esc(t.a)}<br><a class="btn primary sm" href="${mail(t.subject)}">Écrire à Joseph ↗</a>`), 450);
  });
  $("#chat-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = $("#chat-input").value.trim(); if (!v) return;
    say("out", esc(v));
    setTimeout(() => say("in", `Merci ! Cliquez pour m'envoyer votre message par e-mail, je vous réponds rapidement.<br><a class="btn primary sm" href="${mail("Message depuis le portfolio", v)}">Envoyer par e-mail ↗</a>`), 450);
    $("#chat-input").value = "";
  });
  setTimeout(() => $("#chat-nudge")?.classList.add("show"), 7000);
  setTimeout(() => $("#chat-nudge")?.classList.remove("show"), 16000);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setChat(false); toggleMenu(false); } });

  /* ----- Apparition des éléments ajoutés ----- */
  $$(".rv").forEach(el => { if (!el.classList.contains("show") && typeof reveal !== "undefined") reveal.observe(el); });
})();
