/* ============================================================
   ASSISTANT DU PORTFOLIO : compréhension de texte libre (mots-clés pondérés),
   cartes projets, qualification d'un contact en 4 questions, historique conservé,
   message final prêt à envoyer par e-mail. Fonctionne sans serveur.
   ============================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const mail = (subject, body = "") => `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}${body ? "&body=" + encodeURIComponent(body) : ""}`;
  const bySlug = (slug) => PROJECTS.find(p => p.slug === slug);
  const card = (slug) => { const p = bySlug(slug); if (!p) return ""; return `<a class="pcard" href="${esc(p.url)}" target="_blank" rel="noopener"><b>${esc(p.title.split(" — ")[0])}</b><span>${esc(p.summary)}</span><em>${esc(p.metric)} · ${esc(p.metricLabel)} ↗</em></a>`; };
  const LEAD = "Je veux être recontacté(e)";

  /* ----- Base de connaissances ----- */
  const KB = [
    { id: "stack", w: 1.6, keys: ["stack", "technolog", "langage", "flutter", "react", "vue", "vuejs", "api", "rest", "laravel", "php", "native", "node"], a: () => "🧰 Ma stack : <b>Flutter</b> (iOS, Android, desktop), <b>React</b> et <b>React Native</b>, <b>Vue.js</b>, <b>Laravel / PHP</b> et des <b>API REST</b> propres et documentées, sur Oracle, SQL Server ou MySQL. Je choisis l'outil qui sert votre besoin, pas l'inverse.", f: ["Vos projets", "Bases de données", LEAD] },
    { id: "salut", w: 1, keys: ["bonjour", "salut", "hello", "bonsoir", "coucou", "hey"], a: () => "Bonjour ! 😊 Dites-moi ce que vous cherchez : une base de données, une application, un agent IA… ou posez simplement votre question.", f: ["Vos projets", "Bases de données", "Agents IA"] },
    { id: "merci", w: 1, keys: ["merci", "thanks", "genial", "parfait", "top"], a: () => "Avec plaisir ! Si vous voulez aller plus loin, le plus simple est un échange direct avec Joseph.", f: [LEAD] },
    { id: "dba", w: 1.2, keys: ["base de donnee", "bases de donnee", "dba", "oracle", "sql server", "mysql", "sql", "requete", "sauvegarde", "optimis", "migration", "petrole", "hydrocarbure", "serveur", "plsql", "apex"],
      a: () => "🗄️ Les bases de données sont le cœur de mon métier : j'implémente et j'administre <b>Oracle, SQL Server et MySQL</b>, y compris des serveurs de multinationales du <b>pétrole et des hydrocarbures</b>. Haute disponibilité, sauvegardes avec restauration testée, optimisation des requêtes, sécurité et audit.", cards: ["dba", "clinama"], f: ["Demander un audit", "Vos projets", LEAD] },
    { id: "ia", w: 1.2, keys: ["ia", "intelligence", "agent", "chatbot", "bot", "assistant", "automatis", "llm", "gpt", "claude", "gemini"],
      a: () => "🧠 Je conçois des <b>agents IA métier</b> (support, ventes, finance, RH), des chatbots et des assistants virtuels branchés sur vos données : ils consultent un stock, créent une commande, envoient un lien de paiement, avec supervision humaine et journal des actions.", cards: ["ia", "cilaris"], f: ["Hubmox et son assistant", "Combien ça coûte ?", LEAD] },
    { id: "apps", w: 1, keys: ["application", "logiciel", "erp", "saas", "web", "mobile", "flutter", "laravel", "site", "developp", "sur mesure", "plateforme"],
      a: () => "🖥️ Je construis des applications métiers web et mobiles complètes : ERP, SaaS, gestion de clinique, d'école, d'église, de pressing, sites de vente. Laravel, Vue, Flutter, avec mode hors-ligne quand le réseau est incertain.", cards: ["megapost", "pressingpro"], f: ["Vos projets", "Combien ça coûte ?", LEAD] },
    { id: "projets", w: 1, keys: ["projet", "realisation", "portfolio", "exemple", "reference", "travaux", "clients"],
      a: () => "J'ai livré <b>" + PROJECTS.length + " solutions</b> en production : santé, commerce, éducation, communautés, pétrole, IA. Voici les plus représentatives :", cards: ["megapost", "hubmox", "clinama", "cilaris"], f: ["Clinama", "PressingPro", "MySchool", LEAD], extra: '<a class="btn ghost sm" href="#projets">Voir tous les projets ↓</a>' },
    { id: "megapost", w: 2, keys: ["megapost", "caisse", "point de vente", "pos", "stock", "restaurant"], a: () => "<b>MegaPost</b> est un ERP et point de vente qui continue de vendre même sans internet : caisse, stock, restaurant, comptabilité, 13 modules métier.", cards: ["megapost"], f: ["PressingPro", "Combien ça coûte ?", LEAD] },
    { id: "hubmox", w: 2, keys: ["hubmox", "boutique en ligne", "vendre en ligne", "e-commerce", "ecommerce", "boutique"], a: () => "<b>Hubmox</b> permet d'ouvrir une boutique, un restaurant, un hôtel ou un salon en ligne en 5 minutes, avec un assistant IA qui vend 24 h/24 et encaisse en mobile money.", cards: ["hubmox"], f: ["Paiement mobile", "Agents IA", LEAD] },
    { id: "clinama", w: 2, keys: ["clinama", "clinique", "hopital", "sante", "patient", "medical", "pharmacie"], a: () => "<b>Clinama</b> réunit dossier patient, consultations, examens, pharmacie, hospitalisation et facturation dans un seul tableau de bord, sur Oracle (APEX).", cards: ["clinama"], f: ["Bases de données", LEAD] },
    { id: "ghcom", w: 2, keys: ["ghcom", "eglise", "communaute", "dons", "dime"], a: () => "<b>GHCOM</b> gère le quotidien d'une église : fidèles, dons, comptabilité, paie, réunions et projets, avec plusieurs églises dans un même espace.", cards: ["ghcom"], f: ["MySchool", LEAD] },
    { id: "myschool", w: 2, keys: ["myschool", "ecole", "scolaire", "college", "lycee", "bulletin", "eleve"], a: () => "<b>MySchool</b> gère élèves, notes, absences, paiements et bulletins vérifiables par QR code, pour une ou plusieurs écoles.", cards: ["myschool"], f: ["Clinama", LEAD] },
    { id: "cilaris", w: 2, keys: ["cilaris", "whatsapp", "crm", "campagne", "sms", "relation client"], a: () => "<b>Cilaris</b> centralise WhatsApp Business, CRM, campagnes, automatisations et un agent IA pour les PME francophones.", cards: ["cilaris"], f: ["Agents IA", LEAD] },
    { id: "pressing", w: 2, keys: ["pressing", "pressingpro", "blanchisserie", "laverie", "vetement"], a: () => "<b>PressingPro</b> suit chaque vêtement de la réception à la livraison : caisse, production, stock, fidélité, multi-boutiques, même hors connexion.", cards: ["pressingpro"], f: ["MegaPost", LEAD] },
    { id: "laburotic", w: 2, keys: ["laburotic", "formation", "ebook", "cours", "apprenant"], a: () => "<b>LABUROTIC</b> est une plateforme d'ebooks, formations, logiciels et événements, avec 3 moteurs centraux (produit, paiement, droits).", cards: ["laburotic"], f: ["Vos projets", LEAD] },
    { id: "awix", w: 2, keys: ["awix", "finance personnelle", "budget perso"], a: () => "<b>Awix</b> est une application mobile gratuite qui réunit finances, agenda et tâches, hors-ligne et sécurisée par PIN et biométrie.", cards: ["awix"], f: ["DisciplineOS", LEAD] },
    { id: "discipline", w: 2, keys: ["disciplineos", "habitude", "discipline", "coach", "pomodoro"], a: () => "<b>DisciplineOS</b> est une application Flutter avec un coach IA, des sessions de concentration et des statistiques, fonctionnant hors-ligne.", cards: ["disciplineos"], f: ["Awix", LEAD] },
    { id: "prix", w: 1.5, keys: ["prix", "tarif", "cout", "combien", "devis", "budget", "payer", "facture"], a: () => "💬 Le coût dépend du périmètre (fonctions, utilisateurs, intégrations). Je propose d'abord un <b>cadrage sans engagement</b>, puis un devis clair. Pour que ce soit précis, décrivez-moi votre besoin en quelques lignes.", f: [LEAD, "Quels délais ?"] },
    { id: "delais", w: 1.5, keys: ["delai", "combien de temps", "duree", "quand", "planning", "rapide"], a: () => "⏱️ Cela dépend du périmètre : un site de vente ou un module se livre en quelques semaines, un ERP complet se construit par étapes livrées régulièrement. Je vous donne un planning précis après le cadrage.", f: [LEAD, "Combien ça coûte ?"] },
    { id: "collab", w: 1.6, keys: ["collabor", "partenaire", "partenariat", "business", "associ", "revend", "distrib", "licence", "investis", "mission", "freelance", "recrut", "embauch", "renfort"], a: () => "🤝 Avec plaisir. Trois pistes : <b>mission d'expert</b> (bases de données, audit, renfort technique), <b>co-construction</b> d'un produit, ou <b>partenariat business</b> pour distribuer ou intégrer mes solutions (MegaPost, Hubmox, Cilaris, Clinama…). Dites-moi ce qui vous intéresse.", f: [LEAD, "Vos projets"] },
    { id: "contact", w: 1.4, keys: ["contact", "appel", "appeler", "telephone", "tel", "mail", "email", "joindre", "rendez-vous", "rdv", "disponib", "ecrire"], a: () => `📬 Le plus simple : <a href="${mail("Contact depuis le portfolio")}">${esc(PROFILE.email)}</a>. Vous pouvez aussi me laisser vos coordonnées ici, je vous recontacte rapidement.`, f: [LEAD] },
    { id: "about", w: 1.1, keys: ["qui es", "qui etes", "joseph", "presente", "parcours", "experience", "expert", "competence", "profil"], a: () => "👋 Joseph Fri est intégrateur de solutions digitales basé à Abidjan : expert bases de données (Oracle, SQL Server, MySQL), architecte d'applications métiers et concepteur d'agents IA. Il édite ses propres plateformes utilisées par des milliers de personnes.", f: ["Bases de données", "Vos projets", LEAD] },
    { id: "pays", w: 1, keys: ["abidjan", "cote d'ivoire", "afrique", "pays", "langue", "francais", "anglais", "distance"], a: () => "📍 Basé à <b>Abidjan</b>, Côte d'Ivoire. Mes solutions sont pensées pour l'Afrique francophone : F CFA, mobile money, coupures de réseau, interfaces en français et en anglais.", f: ["Paiement mobile", LEAD] },
    { id: "paiement", w: 1.3, keys: ["paiement", "mobile money", "wave", "orange money", "mtn", "moov", "paystack"], a: () => "💳 J'intègre Wave, Orange Money, MTN, Moov et Paystack : paiement direct sur les comptes du commerçant, acompte ou totalité, liens de paiement contrôlés contre le détournement.", cards: ["hubmox"], f: [LEAD] },
    { id: "offline", w: 1.3, keys: ["hors ligne", "hors-ligne", "offline", "sans internet", "coupure", "reseau"], a: () => "📴 MegaPost, PressingPro, Awix et DisciplineOS fonctionnent <b>sans connexion</b> et se synchronisent ensuite, sans doublon : aucune vente perdue en cas de coupure.", cards: ["megapost"], f: [LEAD] },
    { id: "secu", w: 1.2, keys: ["securite", "securise", "confidentiel", "rgpd", "2fa", "audit", "protection"], a: () => "🔒 Sécurité dès la conception : données isolées par client, droits par rôle, double authentification, journal des actions, sauvegardes testées, paiements validés côté serveur (414 tests automatisés sur le SaaS).", f: ["Demander un audit", LEAD] }
  ];
  const ALIAS = { "vos projets": "projets", "bases de donnees": "dba", "agents ia": "ia", "hubmox et son assistant": "hubmox", "combien ca coute ?": "prix", "quels delais ?": "delais", "demander un audit": "dba", "paiement mobile": "paiement", "clinama": "clinama", "pressingpro": "pressing", "myschool": "myschool", "megapost": "megapost", "awix": "awix", "disciplineos": "discipline" };

  const hit = (t, k) => (k.length <= 3 ? new RegExp("(^|[^a-z0-9])" + k + "([^a-z0-9]|$)").test(t) : t.includes(k));
  function find(text) {
    const t = norm(text).trim();
    if (ALIAS[t]) return KB.find(k => k.id === ALIAS[t]);
    let best = null, score = 0;
    for (const k of KB) {
      let s = 0;
      for (const key of k.keys) if (hit(t, key)) s += (key.length > 6 ? 2 : 1) * (k.w || 1);
      if (s > score) { score = s; best = k; }
    }
    return score > 0 ? best : null;
  }

  /* ----- Interface ----- */
  const ICON = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><circle cx="9" cy="12" r=".6" fill="#fff"/><circle cx="13" cy="12" r=".6" fill="#fff"/><circle cx="17" cy="12" r=".6" fill="#fff"/></svg>';
  const root = document.createElement("div");
  root.className = "chat";
  root.innerHTML = `
    <div class="chat-panel" role="dialog" aria-label="Assistant du portfolio" aria-hidden="true">
      <div class="chat-head"><span class="av">JF<i class="dot"></i></span><div><b>Assistant de ${esc(PROFILE.name.split(" ")[0])}</b><small>Réponses immédiates · Joseph répond sous 24 h</small></div>
        <button class="chat-reset" title="Nouvelle conversation" aria-label="Nouvelle conversation">↺</button><button class="chat-x" aria-label="Fermer">×</button></div>
      <div class="chat-body" id="chat-body" aria-live="polite"></div>
      <div class="chat-quick" id="chat-quick"></div>
      <form class="chat-form" id="chat-form"><input id="chat-input" placeholder="Posez votre question…" autocomplete="off" maxlength="400"><button aria-label="Envoyer">➤</button></form>
    </div>
    <div class="chat-nudge" id="chat-nudge">👋 Une question ? Je réponds tout de suite.</div>
    <button class="chat-fab" aria-label="Ouvrir l'assistant"><span class="ping"></span>${ICON}<i class="badge" id="chat-badge"></i></button>`;
  document.body.appendChild(root);
  const body = $("#chat-body"), quick = $("#chat-quick"), input = $("#chat-input"), badge = $("#chat-badge");

  let log = [], lead = null, openState = false;
  const save = () => { try { sessionStorage.setItem("chatlog", JSON.stringify({ log: log.slice(-40), lead })); } catch (e) {} };
  const scroll = () => { body.scrollTop = body.scrollHeight; };
  const add = (cls, html, persist = true) => { body.insertAdjacentHTML("beforeend", `<div class="bub ${cls}">${html}</div>`); if (persist) { log.push({ cls, html }); save(); } scroll(); };
  const chips = (list) => { quick.innerHTML = (list || []).map(c => `<button data-c="${esc(c)}">${esc(c)}</button>`).join(""); };
  const typing = () => { body.insertAdjacentHTML("beforeend", '<div class="bub in typing" id="typing"><i></i><i></i><i></i></div>'); scroll(); };
  const bot = (html, follow, delay = 700) => new Promise((res) => {
    typing(); quick.innerHTML = "";
    setTimeout(() => { $("#typing")?.remove(); add("in", html); chips(follow); if (!openState) badge.classList.add("on"); res(); }, delay);
  });
  const setChat = (open) => {
    openState = open; root.classList.toggle("open", open); $(".chat-panel", root).setAttribute("aria-hidden", !open);
    $("#chat-nudge")?.remove(); badge.classList.remove("on");
    if (open) { scroll(); setTimeout(() => input.focus({ preventScroll: true }), 250); }
  };

  /* ----- Qualification : besoin → description → nom → contact ----- */
  const TYPES = ["🚀 Un projet", "🤝 Collaboration", "💼 Partenariat business", "🗄️ Mission bases de données", "❓ Autre"];
  function startLead() {
    lead = { step: "type", type: "", desc: "", name: "", contact: "" }; save();
    input.placeholder = "Ou écrivez directement…";
    return bot("Avec plaisir ! 4 petites questions et je prépare votre message pour Joseph. <b>Quel est votre besoin ?</b>", TYPES);
  }
  const validContact = (v) => /\S+@\S+\.\S+/.test(v) || v.replace(/\D/g, "").length >= 8;
  async function leadStep(text) {
    const t = text.trim();
    if (/^(annuler|stop|non merci)$/i.test(norm(t))) { lead = null; save(); input.placeholder = "Posez votre question…"; return bot("Pas de souci, j'annule. Que puis-je faire d'autre pour vous ?", ["Vos projets", "Bases de données", "Agents IA"]); }
    if (lead.step === "type") { lead.type = t; lead.step = "desc"; save(); input.placeholder = "Décrivez votre besoin…"; return bot("Parfait. <b>Décrivez-moi votre besoin en quelques lignes</b> : contexte, objectif, délai souhaité.", ["Annuler"]); }
    if (lead.step === "desc") { lead.desc = t; lead.step = "name"; save(); input.placeholder = "Votre nom…"; return bot("Merci, c'est clair. <b>Comment vous appelez-vous ?</b>", ["Annuler"]); }
    if (lead.step === "name") { lead.name = t; lead.step = "contact"; save(); input.placeholder = "E-mail ou numéro WhatsApp…"; return bot(`Enchanté ${esc(t.split(" ")[0])} ! <b>Quel est le meilleur moyen de vous joindre ?</b> (e-mail ou numéro WhatsApp)`, ["Annuler"]); }
    if (lead.step === "contact") {
      if (!validContact(t)) return bot("Je n'arrive pas à lire ce contact 🤔 Donnez-moi un e-mail valide ou un numéro avec l'indicatif (ex. +225 …).", ["Annuler"], 500);
      lead.contact = t; lead.step = "done"; save();
      const msg = `Bonjour Joseph,\n\nBesoin : ${lead.type}\n\n${lead.desc}\n\nNom : ${lead.name}\nContact : ${lead.contact}\n\n(Message préparé depuis votre portfolio)`;
      const done = lead; lead = null; save(); input.placeholder = "Posez votre question…";
      return bot(`Merci ${esc(done.name.split(" ")[0])} ! Votre message est prêt. Un clic pour l'envoyer à Joseph, il vous répond sous 24 h :<br><a class="btn primary sm" href="${mail("Contact portfolio : " + done.type, msg)}">Envoyer à Joseph ↗</a> <button class="btn ghost sm copy" data-msg="${esc(msg)}">Copier le message</button>`, ["Vos projets", "Bases de données"], 900);
    }
  }

  async function answer(text) {
    if (lead) return leadStep(text);
    if (text === LEAD) return startLead();
    const k = find(text);
    if (k) {
      const cards = (k.cards || []).map(card).join("");
      return bot(`${k.a()}${cards ? `<div class="pcards">${cards}</div>` : ""}${k.extra || ""}`, k.f, 600 + Math.min(900, k.a().length * 3));
    }
    return bot(`Je n'ai pas bien compris votre question 🙂 Le plus simple : <b>contactez directement Joseph</b>, il vous répond sous 24 h.${contactCard()}Ou choisissez un sujet :`, ["Vos projets", "Bases de données", "Agents IA", LEAD]);
  }

  /* Carte de contact : e-mail, téléphone, WhatsApp et réseaux */
  function contactCard() {
    const tel = PROFILE.phone.replace(/\s/g, "");
    return `<div class="ccard">
      <a href="mailto:${esc(PROFILE.email)}"><span>✉️</span>${esc(PROFILE.email)}</a>
      <a href="tel:${esc(tel)}"><span>📞</span>${esc(PROFILE.phone)}</a>
      <a href="${esc(PROFILE.whatsapp)}" target="_blank" rel="noopener"><span>💬</span>WhatsApp</a>
      ${window.socialsHTML ? window.socialsHTML("cc").replace(/<a [^>]*soc-whatsapp[^>]*>.*?<\/a>/s, "") : ""}
    </div>`;
  }

  function send(text) {
    const t = text.trim(); if (!t) return;
    add("out", esc(t)); quick.innerHTML = ""; input.value = "";
    answer(t);
  }
  quick.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) send(b.dataset.c); });
  $("#chat-form").addEventListener("submit", (e) => { e.preventDefault(); send(input.value); });
  body.addEventListener("click", (e) => {
    const c = e.target.closest(".copy"); if (!c) return;
    navigator.clipboard?.writeText(c.dataset.msg).then(() => { c.textContent = "Copié ✓"; });
  });
  $(".chat-fab", root).addEventListener("click", () => setChat(!openState));
  $(".chat-x", root).addEventListener("click", () => setChat(false));
  $(".chat-reset", root).addEventListener("click", () => { log = []; lead = null; save(); body.innerHTML = ""; hello(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setChat(false); });
  document.querySelectorAll('a[href="#contact"].nav-cta, .open-chat').forEach(a => a.addEventListener("click", (e) => { if (a.classList.contains("open-chat")) { e.preventDefault(); setChat(true); } }));

  function hello() {
    add("in", "Bonjour 👋 Je suis l'assistant du portfolio de Joseph. Je réponds à vos questions sur ses solutions, ses projets et sa façon de travailler, ou je transmets votre demande.", true);
    chips(["Vos projets", "Bases de données", "Agents IA", "Combien ça coûte ?", LEAD]);
  }
  /* restauration de la conversation */
  try {
    const s = JSON.parse(sessionStorage.getItem("chatlog") || "null");
    if (s && s.log && s.log.length) { log = s.log; lead = s.lead; log.forEach(m => add(m.cls, m.html, false)); chips(lead ? ["Annuler"] : ["Vos projets", "Bases de données", LEAD]); }
    else hello();
  } catch (e) { hello(); }

  setTimeout(() => { if (!openState && !log.some(m => m.cls === "out")) $("#chat-nudge")?.classList.add("show"); }, 7000);
  setTimeout(() => $("#chat-nudge")?.classList.remove("show"), 17000);
})();
