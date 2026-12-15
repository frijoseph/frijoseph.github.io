/* ============================================================
   ILLUSTRATIONS DES PROJETS — interfaces dessinées en HTML/CSS (comme le site Awix).
   Les modules, menus et indicateurs reprennent les vraies fonctions de chaque
   application. Seules les données (noms, montants) sont fictives.
   ============================================================ */
const phone = (inner, cls = "") => `<div class="mk-phone ${cls}"><div class="mk-notch"></div><div class="mk-screen">${inner}</div></div>`;
const win = (title, inner, cls = "") => `<div class="mk-win ${cls}"><div class="mk-bar"><i></i><i></i><i></i><span>${title}</span></div><div class="mk-body">${inner}</div></div>`;
const chip = (ico, txt, pos) => `<div class="mk-float ${pos}"><i>${ico}</i>${txt}</div>`;
const bars = (vals, color = "var(--mk)", h = "7em") => `<div class="mk-chart" style="height:${h}">${vals.map(v => `<b style="height:${v}%;background:${color}"></b>`).join("")}</div>`;
const kpi = (ico, l, v, s = "", c = "", bg = "") => `<div class="mk-kpi ${c}"><span class="ic" style="background:${bg || "#e0e7ff"}">${ico}</span><div><small>${l}</small><b>${v}</b>${s ? `<em>${s}</em>` : ""}</div></div>`;
const side = (items, on = 0, brand = "") => `<div class="mk-side">${brand ? `<div class="brand">${brand}</div>` : ""}${items.map((t, i) => `<span class="${i === on ? "on" : ""}">${t}</span>`).join("")}</div>`;
const area = (a, b) => `<svg viewBox="0 0 100 34" class="mk-area" preserveAspectRatio="none"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b82f6" stop-opacity=".45"/><stop offset="1" stop-color="#3b82f6" stop-opacity="0"/></linearGradient></defs><polygon fill="url(#ga)" points="0,34 ${a} 100,34"/><polyline class="l1" points="${a}"/><polyline class="l2" points="${b}"/></svg>`;
const progress = (l, v, c = "#10b981") => `<div class="mk-pb"><span>${l}<b>${v}%</b></span><i style="width:${v}%;background:${c}"></i></div>`;
const donut = (pct, label, c = "#3b82f6") => `<div class="mk-donut" style="--p:${pct};--c:${c}"><b>${pct}%</b><small>${label}</small></div>`;

const MOCKS = {
  /* ───────── MegaPost : ERP / point de vente ───────── */
  megapost: () => `<div class="mk-stack">
    ${win("megapost.local / tableau-de-bord", `<div class="mk-flex">
      ${side(["Tableau de bord", "Journées de ventes", "Ventes / Caisse", "Restaurant / Vente", "Produits", "Plats / Menus", "Promotions", "Fournisseurs", "Approvisionnement", "Stock par magasin", "Trésorerie", "Comptabilités"], 0, "◆ MegaPost")}
      <div class="mk-main">
        <div class="mk-top"><span>🏠 Accueil</span><span>⚡ Actions rapides</span><span class="pill">Visite guidée</span><em>🇫🇷 FR · SIVA</em></div>
        <div class="mk-title"><h4>Tableau de bord</h4><u>✨ Résumé intelligent</u></div>
        <div class="mk-alert"><b>État de santé du business : Santé moyenne — 60/100</b><span>Activité stable, surveillez objectif, stock, crédit et évolution du CA.</span><i><s style="width:60%"></s></i></div>
        <div class="mk-dark"><div><b>Situation commerciale en cours de suivi</b><span>CA mensuel, budget, objectif et stock restent les priorités.</span></div><strong>412 000 FCFA</strong></div>
        <div class="mk-row four">${kpi("💰", "CA du jour", "159 000 FCFA", "▼ −37 % vs hier", "", "#dbeafe")}${kpi("📅", "CA semaine", "566 500 FCFA", "", "", "#dcfce7")}${kpi("🛡️", "Licence", "15 jour(s)", "Expire le 17/12/2026", "", "#cffafe")}${kpi("🎯", "Objectif mensuel", "0 %", "", "", "#fef3c7")}</div>
        <div class="mk-row four">${kpi("📦", "Stock critique", "11", "produit(s)", "r", "#fee2e2")}${kpi("⌛", "Péremption proche", "0", "", "", "#fee2e2")}${kpi("📆", "CA — 7 jours", "2 440 000 F", "▲ 3,59 %", "g", "#e0e7ff")}${kpi("🗓️", "CA — 30 jours", "9 811 000 F", "", "", "#dcfce7")}</div>
        <div class="mk-row two-1"><div class="mk-card"><small><b>CA mensuel — 13 mois</b> · actuel vs année passée</small>${bars([46, 52, 55, 60, 56, 62, 70, 82, 100, 90, 94, 78, 14], "#2f9bff")}</div>
        <div class="mk-card"><small><b>CA journalier — 8 jours</b></small>${area("0,22 14,19 28,10 42,8 56,5 70,14 84,10 100,13", "0,24 14,22 28,14 42,12 56,10 70,18 84,16 100,12")}</div></div>
      </div></div>`, "w-main")}
    ${phone(`<div class="mk-head">Plan de salle <small>Terrasse</small></div>
      <div class="mk-tables"><b class="busy">T1</b><b class="free">T2</b><b class="busy">T3</b><b class="free">T4</b><b class="busy">T5</b><b class="free">T6</b><b class="free">T7</b><b class="busy">T8</b></div>
      <div class="mk-head sm">Table 3 · 4 couverts</div>
      <div class="mk-li"><span>2× Poulet braisé</span><b>9 000</b></div><div class="mk-li"><span>1× Poisson capitaine</span><b>6 500</b></div><div class="mk-li"><span>3× Jus de gingembre</span><b>3 000</b></div>
      <div class="mk-total"><span>Total</span><b>18 500 FCFA</b></div><div class="mk-btn">Envoyer en cuisine</div>`, "p-side")}
    ${chip("📴", "Fonctionne sans internet", "f1")}${chip("🏢", "Multi-société · multi-magasin", "f2")}${chip("🔑", "Licences & abonnements", "f3")}
  </div>`,

  /* ───────── SaaS de boutiques + assistant vocal ───────── */
  boutiques: () => `<div class="mk-stack phones">
    ${phone(`<div class="mk-promo">🎁 −10 % sur votre 1ère commande · S'inscrire</div>
      <div class="mk-shop"><span class="logo">WA</span><b>Wax &amp; Chic</b><span class="mk-lang"><i class="on">FR</i><i>EN</i><i>ES</i></span></div>
      <div class="mk-hero">Trouvez votre prochain <em>coup de cœur</em></div><p class="mk-sub">Le wax qui vous ressemble. Enregistrez vos coups de cœur et commandez en quelques minutes.</p>
      <div class="mk-cta">Explorer l'inspiration</div><div class="mk-cta ghost">💬 Nous écrire</div>
      <div class="mk-pills"><span>📍 Cocody, Abidjan</span><span>🕘 Lun–Sam · 9h–19h</span></div>
      <div class="mk-fab">💬</div>`, "")}
    ${phone(`<div class="mk-head">Nouveautés</div>
      <div class="mk-grid2">${[["#f59e0b", "Robe wax", "18 000 F"], ["#ec4899", "Chemise", "12 500 F"], ["#10b981", "Pagne 6 yards", "9 000 F"], ["#6366f1", "Sac cabas", "15 000 F"], ["#ef4444", "Ensemble", "27 000 F"], ["#0ea5e9", "Boubou", "22 000 F"]].map(p => `<div><i style="background:${p[0]}"></i><span>${p[1]}</span><b>${p[2]}</b><u>Ajouter</u></div>`).join("")}</div>
      <div class="mk-cart">🛒 Panier · 3 articles <b>39 500 F</b></div>`, "mid")}
    ${phone(`<div class="mk-head">Moyens de paiement</div>
      <div class="mk-pay"><i style="background:#1d4ed8">W</i><span>Wave<small>Lien marchand dynamique</small></span><s class="on"></s></div>
      <div class="mk-pay"><i style="background:#f97316">O</i><span>Orange Money<small>07 •• •• •• 21</small></span><s class="on"></s></div>
      <div class="mk-pay"><i style="background:#eab308">M</i><span>MTN MoMo<small>05 •• •• •• 48</small></span><s class="on"></s></div>
      <div class="mk-pay"><i style="background:#0ea5e9">M</i><span>Moov Money<small>01 •• •• •• 90</small></span><s></s></div>
      <div class="mk-card tiny"><small>Acompte à la commande</small><b>30 %</b></div>
      <div class="mk-head sm">Commandes</div><div class="mk-li"><span>#1042 · Aïcha K.</span><b class="ok">Payée</b></div><div class="mk-li"><span>#1041 · Moussa D.</span><b class="wait">À valider</b></div>`)}
    ${phone(`<div class="mk-head">Assistant vocal 🎙️</div>
      <div class="mk-msg in">Bonjour ! Je suis l'assistant de Wax &amp; Chic. Que cherchez-vous ?</div><div class="mk-msg out">Une robe en wax taille M</div>
      <div class="mk-msg in">J'ai 3 modèles. La robe wax à 18 000 F est disponible en M. Je l'ajoute au panier ?</div><div class="mk-msg out">Oui, je paie par Wave</div>
      <div class="mk-msg in">Parfait. Voici le lien de paiement sécurisé 👇</div><div class="mk-btn">Payer 18 000 F</div>`, "last")}
    ${chip("🌍", "Français · Anglais · Espagnol", "f1")}${chip("🏬", "1 boutique = 1 sous-domaine", "f2")}${chip("🛡️", "414 tests automatiques", "f3")}
  </div>`,

  /* ───────── MySchool ───────── */
  myschool: () => `<div class="mk-stack">
    ${win("myschool.app / tableau-de-bord", `<div class="mk-flex">
      ${side(["Tableau de bord", "Élèves & scolarité", "Notes & bulletins", "Absences", "Emploi du temps", "Frais & paiements", "Documents", "Équipe & parents", "Rapports"], 0, "🎓 MySchool")}
      <div class="mk-main">
        <div class="mk-top"><span>🏫 Collège Les Palmiers</span><span class="pill">Année 2025-2026</span><em>🇫🇷 FR · Admin</em></div>
        <div class="mk-title"><h4>Vue d'ensemble</h4><u>+ Nouvel élève</u></div>
        <div class="mk-row four">${kpi("🧑‍🎓", "Élèves inscrits", "1 248", "▲ 42 ce trimestre", "b", "#dbeafe")}${kpi("✅", "Présence du jour", "96 %", "", "g", "#dcfce7")}${kpi("💳", "Frais encaissés", "18,4 M F", "▲ 8 %", "g", "#fef3c7")}${kpi("⚠️", "Impayés", "12", "relances prêtes", "r", "#fee2e2")}</div>
        <div class="mk-row two-1">
          <div class="mk-card"><small><b>Encaissements par mois</b></small>${bars([40, 62, 85, 70, 55, 48, 66, 92, 78], "#0b57a4")}</div>
          <div class="mk-card"><small><b>Répartition par classe</b></small>${progress("6ème", 88, "#0b57a4")}${progress("5ème", 76, "#10b981")}${progress("4ème", 69, "#f59e0b")}${progress("3ème", 82, "#6366f1")}</div></div>
        <div class="mk-table"><div class="th"><span>Élève</span><span>Classe</span><span>Moyenne</span><span>Rang</span><span>Statut</span></div>
          <div><span>Koffi Aka</span><span>3ème B</span><b>15,4</b><span>4e</span><i class="ok">À jour</i></div>
          <div><span>Aïcha Traoré</span><span>3ème B</span><b>16,8</b><span>1ère</span><i class="ok">À jour</i></div>
          <div><span>Moussa Diallo</span><span>4ème A</span><b>13,2</b><span>11e</span><i class="wait">Solde 25 000</i></div></div>
      </div></div>`, "w-main")}
    ${phone(`<div class="mk-head">Bulletin · Trimestre 1</div><div class="mk-sub2">Aïcha Traoré · 3ème B</div>
      <div class="mk-li"><span>Mathématiques</span><b>17</b></div><div class="mk-li"><span>Français</span><b>15</b></div><div class="mk-li"><span>Anglais</span><b>18</b></div><div class="mk-li"><span>Sciences</span><b>16</b></div>
      <div class="mk-total"><span>Moyenne · Rang 1/42</span><b>16,8</b></div><div class="mk-qr"></div><small class="mk-note">Document vérifiable en ligne par QR code</small>`, "p-side")}
    ${chip("🔐", "Droits par rôle · direction, secrétariat, compta…", "f1")}${chip("👨‍👩‍👧", "Portail parents", "f2")}${chip("🏫", "Plusieurs écoles, un seul compte", "f3")}
  </div>`,

  /* ───────── Cilaris ───────── */
  cilaris: () => `<div class="mk-stack">
    ${win("cilaris.app / boîte-de-réception", `<div class="mk-flex">
      ${side(["Boîte de réception", "Contacts", "Communautés", "Campagnes", "Automatisations", "Fidélité", "Agent IA", "Numéros WhatsApp", "Abonnement"], 0, "💬 Cilaris")}
      <div class="mk-split">
        <div class="mk-list"><div class="mk-search">🔍 Rechercher…</div>
          <span class="on"><i style="background:#10b981">A</i><b>Aïcha Koné</b><small>Merci, à demain ! ✅</small></span>
          <span><i style="background:#6366f1">B</i><b>Boutique Soleil</b><small>Devis reçu</small></span>
          <span><i style="background:#f59e0b">M</i><b>Moussa Diallo</b><small>Quels sont vos tarifs ?</small></span>
          <span><i style="background:#ec4899">F</i><b>Fatou Sy</b><small>Photo envoyée</small></span>
          <span><i style="background:#0ea5e9">K</i><b>Kofi Mensah</b><small>Vu</small></span></div>
        <div class="mk-chat"><div class="mk-chead"><i style="background:#10b981">A</i><b>Aïcha Koné</b><span>🟢 WhatsApp · +225 07 •• ••</span></div>
          <div class="mk-msg in">Bonjour, quels sont vos horaires ?</div><div class="mk-msg out g">Du lundi au samedi, de 9h à 19h 😊 Voulez-vous réserver un créneau ?</div>
          <div class="mk-msg in">Oui, demain à 10h</div><div class="mk-ai">🤖 Agent IA · réponse proposée : « Parfait, c'est noté pour demain 10h. »</div></div>
        <div class="mk-side2"><div class="mk-card"><small><b>Campagne « Soldes de fin d'année »</b></small>${progress("WhatsApp · 1 240 envoyés", 82, "#10b981")}${progress("SMS · 640 envoyés", 54, "#6366f1")}${progress("E-mail · 410 envoyés", 38, "#f59e0b")}</div>
          <div class="mk-card"><small><b>Automatisation active</b></small><div class="mk-flow"><s>Nouveau contact</s><s>Message de bienvenue</s><s>Après 2 j · relance</s></div></div></div>
      </div></div>`, "w-main")}
    ${phone(`<div class="mk-wa"><div class="mk-wh">‹ <i>S</i> Salon Royal</div>
      <div class="mk-msg in">🎉 Offre exclusive : −20 % cette semaine sur toutes les coiffures !</div><div class="mk-msg in">Réservez ici 👉</div><div class="mk-msg out g">Je réserve pour samedi</div><div class="mk-msg in">Confirmé ✅ À samedi 14h !</div></div>`, "p-side")}
    ${chip("📲", "WhatsApp · SMS · E-mail", "f1")}${chip("🤖", "Agent IA intégré", "f2")}${chip("🔐", "2FA & passkeys", "f3")}
  </div>`,

  /* ───────── LABUROTIC ───────── */
  laburotic: () => `<div class="mk-stack">
    ${win("laburotic.com", `<div class="mk-navbar"><b>▮▮▮ LABUROTIC</b><span>Ebooks</span><span>Formations</span><span>Logiciels</span><span>Matériel</span><span>Templates CV</span><span>Événements</span><span>Blog</span><u>Se connecter</u></div>
      <div class="mk-lhero"><div><h4>Développez vos compétences,<br>accélérez votre carrière.</h4><p>La plateforme tout-en-un pour apprendre, progresser et réussir avec les meilleurs outils.</p><div class="mk-cta gold">Commencer maintenant →</div><div class="mk-stats"><span><b>+50</b> Formations</span><span><b>4,9/5</b> Satisfaction</span><span><b>12 000</b> Apprenants</span></div></div>
        <div class="mk-lcard"><em>LOGICIEL</em><b>PlanifyTeam</b><u>Découvrir →</u></div></div>
      <div class="mk-lsec">Ebooks gratuits en tendance</div>
      <div class="mk-cards4">${[["#1e3a8a", "Réussir son CV en 2026", "Ebook / PDF"], ["#b45309", "Booster sa motivation", "Ebook / PDF"], ["#047857", "Négocier son salaire", "Ebook / PDF"], ["#7c3aed", "Trouver un emploi", "Ebook / PDF"]].map(c => `<div><i style="background:${c[0]}"><b>📘</b></i><span>${c[1]}</span><small>${c[2]}</small><u>Télécharger gratuitement</u></div>`).join("")}</div>`, "w-main")}
    ${phone(`<div class="mk-head">Mes formations</div>
      <div class="mk-course"><i style="background:linear-gradient(135deg,#1e3a8a,#3b82f6)">⚙️</i><b>Développement Web avec Laravel</b><small>Module 4 / 12</small><div class="mk-prog"><s style="width:34%"></s></div></div>
      <div class="mk-course"><i style="background:linear-gradient(135deg,#047857,#34d399)">📊</i><b>Gestion de projet Agile &amp; Scrum</b><small>Module 9 / 10</small><div class="mk-prog"><s style="width:90%"></s></div></div>
      <div class="mk-course"><i style="background:linear-gradient(135deg,#b45309,#fbbf24)">🐍</i><b>Python pour débutants</b><small>Nouveau</small><div class="mk-prog"><s style="width:6%"></s></div></div>`, "p-side")}
    ${chip("🎓", "Ebooks · Formations · Logiciels", "f1")}${chip("🔑", "Accès & licences automatiques", "f2")}${chip("💳", "Paiement mobile", "f3")}
  </div>`,

  /* ───────── DisciplineOS ───────── */
  discipline: () => `<div class="mk-stack phones two">
    ${phone(`<div class="mk-dhead"><small>Bonjour, Koffi 👋</small><b>Samedi 27 sept.</b><span>Jour 14 sur 30 · Challenge Flutter</span><div class="mk-row three">${kpi("🔥", "Streak", "14", "", "", "rgba(255,255,255,.2)")}${kpi("🏅", "Score", "82", "", "", "rgba(255,255,255,.2)")}${kpi("✅", "Tâches", "3/5", "", "", "rgba(255,255,255,.2)")}</div></div>
      <div class="mk-prog big"><span>Progression globale · 47 %</span><s style="width:47%"></s></div>
      <div class="mk-ai">🤖 <b>Coach IA</b> — Tu es à mi-chemin ! Concentre-toi sur les layouts Flutter.</div>
      <div class="mk-task done">✓ Réviser les widgets de base <small>30 min</small></div><div class="mk-task done">✓ Écran d'authentification <small>45 min</small></div><div class="mk-task now">◔ Navigation Go Router <small>60 min</small></div><div class="mk-task">○ Mini-projet : app TODO <small>90 min</small></div>`)}
    ${phone(`<div class="mk-focus"><div class="mk-fh"><b>Focus</b><span>Deep Work</span></div><div class="mk-fcard">Navigation Go Router<small>Flutter 30j · Tâche 4/5</small></div>
      <div class="mk-ring"><b>18:32</b><small>en cours</small></div><span class="mk-pomo">🎯 Pomodoro 1 / 4</span>
      <div class="mk-ctrl"><i>⏮</i><i class="pl">⏸</i><i>⏭</i></div>
      <div class="mk-row three">${kpi("", "Focus", "1h28", "")}${kpi("", "Sessions", "3", "")}${kpi("", "Efficacité", "87 %", "")}</div></div>`, "dark mid")}
    ${phone(`<div class="mk-head">Statistiques <small>7 jours</small></div>
      <div class="mk-row two">${kpi("", "Streak", "14 j", "", "g")}${kpi("", "Score moyen", "82", "", "b")}</div>
      <div class="mk-card"><small><b>Activité · 4 semaines</b></small><div class="mk-heat">${Array.from({ length: 28 }, (_, i) => `<s style="opacity:${[.25, .5, .9, .65, .35, 1, .8][(i * 3 + (i % 5)) % 7]}"></s>`).join("")}</div></div>
      <div class="mk-card"><small><b>Temps de focus</b></small>${bars([40, 62, 55, 80, 70, 95, 60], "#3b82f6", "5em")}</div>
      <div class="mk-ai">🤖 Ton meilleur créneau : 9h–11h.</div>`)}
    ${chip("🤖", "Coach IA personnalisé", "f1")}${chip("📴", "Offline-first · synchro auto", "f2")}${chip("📱", "iOS & Android", "f3")}
  </div>`,

  /* ───────── PressingPro : gestion de pressing ───────── */
  pressing: () => `<div class="mk-stack" style="--mk:#0891b2">
    ${win("pressingpro / commandes", `<div class="mk-flex">
      ${side(["Tableau de bord", "Caisse", "Commandes", "Production", "Livraisons", "Clients", "Fidélité", "Stock", "Sous-traitance", "Facturation", "Rapports"], 2, "🧺 PressingPro")}
      <div class="mk-main">
        <div class="mk-title"><h4>Commandes du jour</h4><u>+ Nouvelle commande</u></div>
        <div class="mk-row four">${kpi("💰", "CA du jour", "284 500 F", "▲ 12 %", "g", "#dcfce7")}${kpi("🧺", "En cours", "23", "commandes", "b", "#cffafe")}${kpi("✅", "Prêtes", "9", "à livrer", "g", "#dcfce7")}${kpi("🚚", "Livraisons", "6", "aujourd'hui", "", "#fef3c7")}</div>
        <div class="mk-table"><div class="th"><span>Client</span><span>Articles</span><span>Statut</span><span>Qté</span><span>Montant</span></div>
          <div><span>Aïcha K.</span><span>Costumes, robes</span><i class="wait">Repassage</i><span>5</span><b>18 500 F</b></div>
          <div><span>Hôtel Ivoire</span><span>Draps, nappes</span><i>Prêt</i><span>42</span><b>63 000 F</b></div>
          <div><span>M. Touré</span><span>Boubous</span><i class="wait">Lavage</i><span>3</span><b>9 000 F</b></div>
          <div><span>Salon Royal</span><span>Serviettes</span><i>Livré</i><span>30</span><b>24 000 F</b></div></div>
      </div></div>`, "w-main")}
    ${phone(`<div class="mk-head">Suivi · #1042 <small>PressingPro</small></div>
      <div class="mk-li"><span>✓ Reçue</span><b class="ok">Lun 09:10</b></div><div class="mk-li"><span>✓ Lavage</span><b class="ok">Lun 14:00</b></div><div class="mk-li"><span>● Repassage</span><b class="wait">En cours</b></div><div class="mk-li"><span>○ Prête</span><b>Mar 10:00</b></div>
      <div class="mk-total"><span>Total</span><b>18 500 FCFA</b></div><div class="mk-btn">Payer par Wave</div>`, "p-side")}
    ${chip("📴", "Hors-ligne + synchronisation", "f1")}${chip("🏬", "Multi-boutiques & transferts", "f2")}${chip("🎁", "Fidélité & portail client", "f3")}
  </div>`,

  /* ───────── Vraies captures (sites en ligne) ───────── */
  hubmox_real: () => `<div class="mk-stack">
    ${win("hubmox.com", `<img class="mk-real" src="assets/shots/hubmox-pc.png" alt="Hubmox — site en ligne">`, "w-main real")}
    ${phone(`<img class="mk-real" src="assets/shots/hubmox-mobile.png" alt="Hubmox sur mobile">`, "p-side real")}
    ${chip("🌐", "En ligne : hubmox.com", "f1")}${chip("🤖", "Assistant IA 24 h/24", "f2")}${chip("💳", "Wave · Orange · MTN · Moov", "f3")}
  </div>`,
  laburotic_real: () => `<div class="mk-stack">
    ${win("laburotic.com", `<img class="mk-real" src="assets/shots/laburotic-pc.png" alt="LABUROTIC — site en ligne">`, "w-main real")}
    ${phone(`<img class="mk-real" src="assets/shots/laburotic-mobile.png" alt="LABUROTIC sur mobile">`, "p-side real")}
    ${chip("🌐", "En ligne : laburotic.com", "f1")}${chip("🎓", "Ebooks · Formations · Logiciels", "f2")}${chip("🔑", "Accès automatiques", "f3")}
  </div>`,

  awix_real: () => `<div class="mk-stack">
    ${win("frijoseph.github.io / awix-site", `<img class="mk-real" src="assets/shots/awix-pc.png" alt="Awix — site de présentation">`, "w-main real")}
    ${phone(`<img class="mk-real" src="assets/shots/awix-mobile.png" alt="Awix sur mobile">`, "p-side real")}
    ${chip("📴", "Fonctionne hors ligne", "f1")}${chip("🔒", "PIN & biométrie", "f2")}${chip("🇨🇮", "Pensée pour le F CFA", "f3")}
  </div>`,

  automates_real: () => `<div class="mk-stack">
    ${win("replica-apex / historique", `<img class="mk-real" src="assets/shots/automates-journal.png" alt="Réplication Oracle / APEX — journal d'une exécution">`, "w-main real")}
    ${chip("🔄", "Réplication nocturne automatique", "f1")}${chip("🔐", "SHA-256 · mots de passe chiffrés", "f2")}${chip("🖥️", "Installeur Windows (.exe)", "f3")}
  </div>`,

  /* ───────── DBA : parc de serveurs (secteur pétrole & hydrocarbures) ───────── */
  dba: () => `<div class="mk-stack">
    ${win("dba.console / parc-de-serveurs", `<div class="mk-flex">
      ${side(["Parc de serveurs", "Performance", "Sauvegardes", "Haute disponibilité", "Sécurité & audit", "Migration"], 0, "🗄️ DBA")}
      <div class="mk-main dark">
        <div class="mk-title"><h4>Parc de bases de données</h4><u>Oracle · SQL Server · MySQL</u></div>
        <div class="mk-row four">${kpi("🖥️", "Serveurs supervisés", "24", "3 sites", "b", "#1e3a8a")}${kpi("✅", "Disponibilité", "99,98 %", "30 derniers jours", "g", "#064e3b")}${kpi("💾", "Sauvegardes", "OK", "restauration testée", "g", "#064e3b")}${kpi("⚠️", "Alertes", "2", "à traiter", "r", "#7f1d1d")}</div>
        <div class="mk-table dk"><div class="th"><span>Serveur</span><span>Moteur</span><span>Statut</span></div><div><span>ORA-PROD-01</span><span>Oracle 19c</span><b>● En ligne</b></div><div><span>ORA-DG-02</span><span>Data Guard</span><b>● Synchronisé</b></div><div><span>SQL-FIN-03</span><span>SQL Server</span><b>● En ligne</b></div><div><span>MYS-RPT-04</span><span>MySQL</span><b>● En ligne</b></div></div>
        <div class="mk-card dk" style="margin-top:.6em"><small><b>Temps d'exécution — avant / après optimisation</b></small>${progress("Rapport de production · avant", 100, "#ef4444")}${progress("Rapport de production · après", 8, "#10b981")}</div>
      </div></div>`, "w-main")}
    ${phone(`<div class="mk-head">Alertes DBA <small>Temps réel</small></div>
      <div class="mk-li"><span>ORA-PROD-01 · espace disque</span><b class="wait">82 %</b></div>
      <div class="mk-li"><span>SQL-FIN-03 · sauvegarde</span><b class="ok">OK</b></div>
      <div class="mk-li"><span>ORA-DG-02 · retard synchro</span><b class="ok">0 s</b></div>
      <div class="mk-head sm">Dernière restauration testée</div>
      <div class="mk-card tiny"><span>RTO atteint</span><b>38 min</b></div><div class="mk-card tiny"><span>RPO</span><b>15 min</b></div>
      <div class="mk-btn">Ouvrir l'incident</div>`, "p-side")}
    ${chip("🛢️", "Pétrole & hydrocarbures", "f1")}${chip("🔁", "Haute disponibilité", "f2")}${chip("🛠️", "Audit · optimisation", "f3")}
  </div>`,

  /* ───────── Clinama : gestion de clinique ───────── */
  clinama: () => `<div class="mk-stack" style="--mk:#0b73d0">
    ${win("clinama.local / tableau-de-bord", `<div class="mk-flex">
      ${side(["Tableau de bord", "Patients", "Rendez-vous", "Consultations", "Examens", "Documents", "Pharmacie", "Hospitalisation", "Facturation", "Rapports", "États imprimables", "Notifications", "Administration"], 0, "✚ Clinama")}
      <div class="mk-main">
        <div class="mk-top"><span>🔔 6 alertes</span><span>🇬🇧 English</span><em>ADMIN ▾</em></div>
        <div class="mk-row four">${kpi("🧑‍⚕️", "Patients actifs", "46", "", "", "#ccfbf1")}${kpi("📅", "Rendez-vous du jour", "12", "", "b", "#dbeafe")}${kpi("🩺", "Consultations en cours", "3", "", "", "#ede9fe")}${kpi("🧪", "Examens en attente", "4", "", "", "#fef3c7")}</div>
        <div class="mk-row four">${kpi("🛏️", "Patients hospitalisés", "1", "", "", "#fee2e2")}${kpi("💊", "Ordonnances à délivrer", "8", "", "g", "#dcfce7")}${kpi("⚠️", "Médicaments en alerte", "3", "", "r", "#fee2e2")}${kpi("💰", "Reste à encaisser", "150 700 F", "", "", "#fef3c7")}</div>
        <div class="mk-row two"><div class="mk-card"><small><b>Rendez-vous du jour</b></small><div class="mk-pb"><span>08:30 · Aka K. · Dr Touré<b>En cours</b></span></div><div class="mk-pb"><span>09:15 · Koné A. · Dr Yao<b>Confirmé</b></span></div></div>
        <div class="mk-card"><small><b>Consultations — 14 derniers jours</b></small>${bars([30, 45, 40, 62, 55, 70, 48, 80, 66, 90, 72, 60, 84, 95], "#0b73d0", "5em")}</div></div>
      </div></div>`, "w-main")}
    ${phone(`<div class="mk-head">Dossier patient <small>N° 0412</small></div>
      <div class="mk-card tiny"><span><b>Aïcha K.</b><br><small>34 ans · Groupe O+</small></span><b class="ok">Suivi</b></div>
      <div class="mk-li"><span>⚠️ Allergie</span><b class="wait">Pénicilline</b></div>
      <div class="mk-head sm">Dernière consultation</div>
      <div class="mk-li"><span>Paludisme simple</span><b>12/11</b></div>
      <div class="mk-li"><span>Ordonnance #88</span><b class="ok">À délivrer</b></div>
      <div class="mk-btn">Délivrer en pharmacie</div>`, "p-side")}
    ${chip("🏥", "Dossier patient complet", "f1")}${chip("💊", "Pharmacie & alertes stock", "f2")}${chip("🧾", "Facturation intégrée", "f3")}
  </div>`,

  /* ───────── GHCOM : gestion d'église / communauté ───────── */
  ghcom: () => `<div class="mk-stack" style="--mk:#2f7a8f">
    ${win("ghcom.app / tableau-de-bord", `<div class="mk-flex">
      ${side(["Tableau de bord", "Comptabilité", "Finances", "Ressources humaines", "Réunions", "Communauté", "Administration"], 0, "⛪ GHCOM")}
      <div class="mk-main" style="background:#e8f1f6">
        <div class="mk-title"><h4>Bienvenue ! <small style="font-weight:500;color:#64748b;font-size:.55em">Voici l'activité de votre communauté aujourd'hui</small></h4></div>
        <div class="mk-row four">${kpi("🙏", "Fidèles actifs", "1 240", "▲ 38 ce mois", "g", "#dcfce7")}${kpi("🎁", "Dons du mois", "2,45 M F", "", "b", "#dbeafe")}${kpi("📅", "Réunions", "6", "cette semaine", "", "#ede9fe")}${kpi("🏗️", "Projets actifs", "4", "1 en retard", "r", "#fee2e2")}</div>
        <div class="mk-row two"><div class="mk-card"><small><b>Dons par mois</b> · 12 derniers mois</small>${area("0,32 9,31 18,30 27,24 36,16 45,9 54,12 63,14 72,13 81,16 90,24 100,33", "0,33 9,33 18,32 27,30 36,27 45,25 54,24 63,25 72,26 81,27 90,29 100,32")}</div>
        <div class="mk-card"><small><b>Masse salariale</b> · 1 527 832 F</small>${bars([40, 55, 62, 58, 70, 66, 100], "#46798f", "5.4em")}</div></div>
      </div></div>`, "w-main")}
    ${phone(`<div class="mk-head">Faire un don <small>GHCOM</small></div>
      <div class="mk-card tiny"><span>Dîme</span><b>10 000 F</b></div><div class="mk-card tiny"><span>Offrande</span><b>5 000 F</b></div><div class="mk-card tiny"><span>Projet : nouvelle salle</span><b>25 000 F</b></div>
      <div class="mk-head sm">Moyen de paiement</div>
      <div class="mk-pay"><i style="background:#2563eb">W</i><span>Wave</span><s class="on"></s></div><div class="mk-pay"><i style="background:#f97316">O</i><span>Orange Money</span><s></s></div>
      <div class="mk-btn">Donner 40 000 F</div>`, "p-side")}
    ${chip("🎁", "Dons & cotisations", "f1")}${chip("💼", "Comptabilité · paie · RH", "f2")}${chip("🤝", "Plusieurs églises, un seul outil", "f3")}
  </div>`,

  /* ───────── IA : agents métier, automatisation, chatbot ───────── */
  agents: () => `<div class="mk-stack" style="--mk:#7c3aed">
    ${win("agents.studio / orchestrateur", `<div class="mk-flex">
      ${side(["Agents métier", "Automatisations", "Chatbots", "Connaissances", "Journal", "Intégrations"], 0, "🤖 Agents")}
      <div class="mk-main dark">
        <div class="mk-title"><h4>Agents métier actifs</h4><u>+ Nouvel agent</u></div>
        <div class="mk-row four">${kpi("🛎️", "Support client", "Actif", "92 % résolu", "g", "#064e3b")}${kpi("🛒", "Ventes", "Actif", "34 devis/j", "g", "#064e3b")}${kpi("📒", "Finance", "Actif", "relances auto", "b", "#1e3a8a")}${kpi("👥", "RH", "Pause", "", "", "#3f3f46")}</div>
        <div class="mk-row two-1"><div class="mk-card dk"><small><b>Automatisation : traitement d'une commande</b></small><div class="mk-flow"><s>1 · Message reçu (WhatsApp)</s><s>2 · L'agent comprend la demande</s><s>3 · Vérifie le stock dans la base</s><s>4 · Crée la commande + lien de paiement</s></div></div>
        <div class="mk-card dk"><small><b>Tâches automatisées</b></small><div class="mk-chart" style="height:5em">${[38, 52, 61, 58, 76, 88, 100].map(v => `<b style="height:${v}%;background:#8b5cf6"></b>`).join("")}</div></div></div>
      </div></div>`, "w-main")}
    ${phone(`<div class="mk-head">Assistant virtuel <small>● en ligne</small></div>
      <div class="mk-msg">Bonjour, je veux connaître le solde de ma facture n° 2041.</div>
      <div class="mk-msg out">Bonjour ! Votre facture est de 85 000 F, 40 000 F déjà réglés. Voulez-vous le lien de paiement du solde ?</div>
      <div class="mk-msg">Oui, merci.</div>
      <div class="mk-msg out">Voici le lien sécurisé. Je vous préviens dès réception 🙏</div>
      <div class="mk-ai">⚙️ Action exécutée : lien de paiement envoyé</div>`, "p-side")}
    ${chip("🧠", "Agents métier sur mesure", "f1")}${chip("⚡", "Automatisation des tâches", "f2")}${chip("💬", "Chatbot & assistant virtuel", "f3")}
  </div>`,

  data: () => `<div class="mk-stack">
    ${win("bi / tableau décisionnel", `<div class="mk-flex">
      ${side(["Indicateurs clés", "Ventes", "Clients", "Stock", "Alertes", "Exports"], 0, "📊 Data")}
      <div class="mk-main">
        <div class="mk-title"><h4>Indicateurs clés</h4><u>12 derniers mois</u></div>
        <div class="mk-row four">${kpi("💰", "Ventes", "9,8 M F", "▲ 4 %", "g", "#dcfce7")}${kpi("🧑‍🤝‍🧑", "Clients actifs", "2 140", "▲ 120", "b", "#dbeafe")}${kpi("📈", "Marge", "31 %", "", "g", "#fef3c7")}${kpi("🔔", "Alertes", "3", "WhatsApp / e-mail", "r", "#fee2e2")}</div>
        <div class="mk-row two-1"><div class="mk-card"><small><b>Évolution du chiffre d'affaires</b></small>${area("0,26 9,23 18,24 27,18 36,20 45,13 54,15 63,9 72,11 81,6 90,8 100,3", "0,28 9,26 18,27 27,22 36,23 45,19 54,20 63,15 72,17 81,13 90,14 100,10")}</div>
        <div class="mk-card"><small><b>Répartition</b></small><div class="mk-dn">${donut(62, "Magasin")}${donut(38, "En ligne", "#10b981")}</div></div></div>
      </div></div>`, "w-main")}
    ${chip("🧱", "ETL · entrepôt · modèle en étoile", "f1")}${chip("🔔", "Alertes automatiques", "f2")}
  </div>`
};
