/* ============================================================
   MODÈLE DE PORTFOLIO — TOUT TON CONTENU EST ICI.
   Ne touche pas aux autres fichiers : change seulement ce fichier
   et dépose tes photos dans le dossier  assets/photos/

   PHOTOS À AJOUTER (jpg/png/webp, le nom doit être exact) :
     assets/photos/profil.png     portrait DÉTOURÉ (fond transparent, de la taille buste) : il se place devant ton nom géant. À défaut profil.jpg
     assets/photos/a-propos.jpg   photo de toi au travail (section À propos)
     assets/photos/galerie-1.jpg … galerie-6.jpg   (section Galerie)
     assets/photos/client-1.jpg … client-3.jpg      (photos témoignages, optionnel)
   Tant qu'une photo manque, un emplacement élégant s'affiche à la place.

   ILLUSTRATIONS DES PROJETS : dessinées en HTML/CSS dans le fichier mocks.js
     (écrans fictifs, comme sur le site Awix). Chaque projet a un champ  mock: "nom"
     qui choisit son illustration. Le logo est dans assets/logo/.
   ============================================================ */

const PROFILE = {
  name: "Joseph Fri",
  initials: "JF",
  role: "Développeur · Intégrateur de solutions digitales · DBA · IA",
  titles: ["Développeur · Intégrateur de solutions digitales · IA", "DBA Oracle · SQL Server · MySQL · IA", "Création d'agents IA & automatisation", "Formation · Freelance · Projets clé en main"],
  headline: "Je conçois les systèmes qui font tourner votre entreprise : données fiables, applications métiers, IA qui travaille pour vous.",
  intro: "Expert bases de données (Oracle, SQL Server, MySQL), architecte d'applications métiers et concepteur d'agents IA : j'ai livré des solutions en production pour le commerce, la santé, l'éducation, les communautés et le secteur pétrolier.",
  location: "Sur place à Abidjan ou 100 % en remote",
  base: "Abidjan, Côte d'Ivoire",
  phone: "+225 07 57 96 13 51",
  whatsapp: "https://wa.me/2250757961351",
  email: "mfri@hubmox.com",
  available: "Disponible : missions, freelance & projets",
  photo: "assets/photos/profil.jpg" /* profil.png (détouré) est essayé en premier */,
  photoAbout: "assets/photos/a-propos.jpg",
  about: [
    "Un expert qui comprend votre besoin avant de parler technique.",
    "Je suis Joseph Fri, développeur, intégrateur de solutions digitales, DBA et spécialiste de l'intelligence artificielle (IA). Mon terrain : les bases de données Oracle, SQL Server et MySQL, jusque sur des serveurs de multinationales du pétrole et des hydrocarbures, et les applications que je conçois et exploite moi-même : ERP hors-ligne, SaaS de boutiques, santé, école, église, CRM avec agents IA.",
    "L'IA est au cœur de ce que je livre : agents métier, chatbots, assistants virtuels et automatisation intelligente des tâches répétitives. J'y ajoute la formation de vos équipes à l'IA et à l'outil, pour que la solution vive bien après ma livraison. Mission, freelance ou projet clé en main, sur place à Abidjan ou 100 % à distance : on commence par votre besoin."
  ],
  pillars: [
    { icon: "🗄️", title: "Données", text: "Oracle, SQL Server, MySQL : des serveurs de multinationales du pétrole aux bases de vos applications." },
    { icon: "🖥️", title: "Applications", text: "Web et mobile, même hors connexion : ERP, SaaS, santé, école, église, pressing." },
    { icon: "🧠", title: "IA & automatisation", text: "Agents métier, chatbots et assistants qui travaillent pour vous, 24 h/24." },
    { icon: "🛡️", title: "Fiabilité", text: "Testé, documenté et sécurisé dès la conception, pas après coup." }
  ],
  values: ["Données fiables, performantes et sécurisées", "Du besoin métier à la mise en production", "IA et automatisation utiles, pas décoratives", "Solutions éprouvées par de vrais utilisateurs"],
  socials: [
    { key: "github", label: "GitHub", url: "https://github.com/frijoseph" },
    { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/mfrijoseph/" },
    { key: "facebook", label: "Facebook", url: "https://www.facebook.com/mfrijoseph" },
    { key: "whatsapp", label: "WhatsApp", url: "https://wa.me/2250757961351" }
  ]

};

const STATS = [
  { value: 12, suffix: "", label: "solutions livrées en production" },
  { text: "Multinationales", label: "serveurs de bases de données du secteur pétrolier" },
  { text: "Hors-ligne", label: "des applications qui résistent aux coupures" },
  { text: "Mobile money", label: "Wave · Orange · MTN · Moov intégrés" }
];

const SERVICES = [
  { icon: "🗄️", title: "Bases de données & DBA", text: "Implémentation, administration et optimisation d'Oracle, SQL Server et MySQL : serveurs d'entreprises multinationales, haute disponibilité, sauvegardes testées, sécurité et audit." },
  { icon: "🧠", title: "Agents IA & automatisation", text: "Agents métier sur mesure, automatisation des tâches répétitives, chatbots et assistants virtuels branchés sur vos données et vos outils." },
  { icon: "🖥️", title: "Applications métiers sur mesure", text: "ERP, gestion de clinique, d'école, d'église, caisse : des applications web et mobiles complètes, même hors-ligne, pensées pour votre métier." },
  { icon: "🧩", title: "Intégration de solutions digitales", text: "Paiement mobile (Wave, Orange, MTN, Moov), WhatsApp, SMS, e-mail, API : je relie vos outils en un système cohérent et fiable." },
  { icon: "📊", title: "SQL, Data & décisionnel", text: "Modélisation, ETL, entrepôts de données et tableaux de bord pour décider avec des chiffres exacts, pas des fichiers Excel." },
  { icon: "⚙️", title: "Automatisation des processus", text: "Facturation, relances, rapports, synchronisations : je supprime les tâches répétitives pour que vos équipes se concentrent sur ce qui compte." },
  { icon: "🎓", title: "Formation & transfert de compétences", text: "Formation de vos équipes à la solution livrée, aux bases de données, à SQL ou à l'IA : vous restez autonomes après ma mission." },
  { icon: "🌍", title: "Freelance & missions à distance", text: "Sur place à Abidjan ou 100 % en remote : mission ponctuelle, renfort d'équipe ou projet clé en main, avec un suivi clair." },
  { icon: "🏗️", title: "Architecture, audit & conseil", text: "Choix techniques, audit de performance et de sécurité, documentation de référence : je cadre le projet avant qu'il ne coûte cher." }
];

/* category : "web" | "mobile" | "ia" | "archi" | "data" */
const PROJECTS = [
  {
    title: "MegaPost — ERP & Point de vente", mock: "megapost", url: "https://megaserveur.sivatech.net/",
    category: "web", featured: true,
    summary: "L'ERP qui continue de vendre quand internet s'arrête : caisse, stock, restaurant, comptabilité et 13 modules métier.",
    metric: "Multi-société", metricLabel: "13 modules, même hors connexion",
    context: "Commerçants, restaurateurs et entreprises perdaient des ventes à chaque coupure de réseau et jonglaient entre plusieurs outils sans vision claire de leur activité.",
    solution: "Application tout-en-un pour téléphone Android, web et poste caisse : caisse rapide, plan de salle, plats et menus, stock multi-magasins, promotions, fidélité, comptabilité en partie double, facture normalisée (FNE), RH et paie, immobilier. Tout fonctionne hors connexion et se synchronise sans doublon.",
    results: ["100 % utilisable hors connexion", "13 modules activables selon le métier", "Multi-société, multi-magasin, droits par employé", "Facturation normalisée FNE et comptabilité intégrée"],
    tags: ["Laravel 13", "PHP 8.3", "MySQL", "Flutter", "Sync hors-ligne"],
    shots: []
  },
  {
    title: "PressingPro — Gestion de pressing multi-boutiques", mock: "pressing", short: "PressingPro",
    category: "web",
    summary: "De la réception du vêtement à la livraison : caisse, production, stock, fidélité et suivi client, même hors connexion.",
    metric: "Multi-boutiques", metricLabel: "caisse · production · livraison",
    context: "Les pressings gèrent leurs commandes sur des cahiers : vêtements égarés, retards, litiges sur les prix, aucune vue sur la production ni sur le chiffre d'affaires de chaque boutique.",
    solution: "Application Flutter pour poste Windows adossée à une API Laravel : prise de commande avec photos et historique, caisse et paiements, production par étapes, livraisons, stock et transferts entre boutiques, sous-traitance, fidélité, factures, devises, pointage du personnel, portail client, export comptable et sauvegardes, avec synchronisation hors-ligne.",
    results: ["Chaque commande suivie de la réception à la livraison, photos à l'appui", "Plusieurs boutiques, transferts de stock et rôles par utilisateur", "Fidélité, portail client et notifications", "Fonctionne hors connexion, synchronisation automatique"],
    tags: ["Flutter", "Laravel API", "Sync hors-ligne", "Multi-boutiques", "Windows"],
    shots: []
  },
  {
    title: "Hubmox — Site de vente avec assistant IA 24 h/24", mock: "hubmox_real", short: "Hubmox", url: "https://hubmox.com",
    category: "web", featured: true,
    summary: "Boutique, restaurant, hôtel ou salon en ligne en 5 minutes, avec un assistant qui vend pendant que le commerçant dort.",
    metric: "24 h/24", metricLabel: "un assistant IA qui vend pour vous",
    context: "Les commerçants d'Afrique n'avaient ni développeur, ni graphiste, ni outil simple pour vendre en ligne et encaisser en mobile money, surtout hors des heures de travail.",
    solution: "SaaS multi-boutiques : site prêt en 5 minutes, +500 modèles de visuels, réservations sans doublon, paiement direct sur les comptes du commerçant (Wave, Orange, MTN, Moov), assistant vocal et écrit qui conseille, prend la commande et encaisse l'acompte, en trois langues. Liens de paiement contrôlés et données isolées par boutique.",
    results: ["Un site en ligne en moins de 5 minutes, sans code", "Assistant IA qui vend 24 h/24 en FR, EN et ES", "L'argent va directement chez le commerçant", "414 tests automatisés, sécurité renforcée (2FA)"],
    tags: ["Laravel 13", "Multi-tenant", "Assistant IA", "Mobile money", "MySQL"],
    shots: []
  },
  {
    title: "Clinama — Gestion de clinique & hôpital", mock: "clinama",
    category: "web",
    summary: "Patients, consultations, examens, pharmacie, hospitalisation et facturation dans un seul tableau de bord.",
    metric: "1 outil", metricLabel: "du dossier patient à la caisse",
    context: "Les structures de santé géraient dossiers, ordonnances, stock de médicaments et paiements sur des supports séparés, avec des erreurs et du temps perdu à chaque étape.",
    solution: "Application métier sur Oracle (APEX) : dossier patient complet, rendez-vous, consultations, examens, ordonnances à délivrer en pharmacie avec alertes de stock, hospitalisation, facturation et états imprimables, avec gestion fine des utilisateurs et alertes de sécurité.",
    results: ["Dossier patient unifié et ordonnances traçables", "Alertes sur les médicaments et les examens en attente", "Facturation et reste à encaisser en temps réel", "Comptes protégés : verrouillage et suivi des échecs de connexion"],
    tags: ["Oracle", "APEX", "PL/SQL", "Santé", "Facturation"],
    shots: []
  },
  {
    title: "GHCOM — Gestion d'églises & de communautés", mock: "ghcom", short: "GHCOM",
    category: "web",
    summary: "Fidèles, dons, caisse, comptabilité, paie et projets : tout le quotidien d'une église dans un espace clair et sécurisé.",
    metric: "Multi-églises", metricLabel: "un compte, plusieurs communautés",
    context: "Les responsables d'églises gèrent dons, personnel, réunions et projets sur des cahiers et des tableurs, sans visibilité sur les finances ni sur l'avancement.",
    solution: "Plateforme de gestion communautaire : comptabilité, finances, ressources humaines et paie, réunions, communauté et projets, avec tableau de bord (dons par mois, masse salariale, budget contre réalisé, projets en retard), thèmes clair et sombre et changement d'église en un clic.",
    results: ["Dons et finances suivis mois par mois", "Paie et ressources humaines intégrées", "Projets et réunions pilotés avec alertes de retard", "Plusieurs églises dans un seul espace"],
    tags: ["Comptabilité", "Paie & RH", "Dons", "Tableau de bord", "Multi-églises"],
    shots: []
  },
  {
    title: "MySchool — Gestion scolaire SaaS", mock: "myschool",
    category: "web",
    summary: "Élèves, notes, absences, paiements et bulletins vérifiables par QR code, pour une ou plusieurs écoles.",
    metric: "Multi-écoles", metricLabel: "multi-devise, FR / EN",
    context: "La gestion scolaire reposait sur des cahiers et des tableurs, impossibles à consolider pour des établissements multiples et sans preuve d'authenticité des documents.",
    solution: "SaaS complet pour écoles primaires, collèges, lycées et établissements supérieurs : scolarité, notes et bulletins, absences et emploi du temps, frais et reçus, documents à QR code vérifiable, portail parents, droits par groupe, analyse comparative multi-écoles, abonnement en ligne.",
    results: ["Bulletins, reçus et certificats vérifiables par QR code", "Un compte, plusieurs écoles, analyse comparative", "Multi-devise (XOF, NGN, GHS, ZAR, KES, USD) et bilingue", "Double authentification et clés d'accès"],
    tags: ["Laravel 13", "Vue 3", "Inertia", "Paystack", "Multi-tenant"],
    shots: []
  },
  {
    title: "Cilaris — CRM WhatsApp Business & agent IA", mock: "cilaris",
    category: "ia",
    summary: "Boîte de réception WhatsApp, CRM, campagnes, automatisations et agent IA dans une seule plateforme pour les PME francophones.",
    metric: "3 canaux", metricLabel: "WhatsApp · SMS · e-mail",
    context: "Les PME gèrent leurs clients entre WhatsApp, tableurs et cahiers : conversations perdues, relances oubliées, aucune mesure des opportunités.",
    solution: "CRM multi-entreprises branché sur l'API officielle WhatsApp : conversations transformées en fiches contact et pipeline, campagnes ciblées, automatisations par mots-clés ou inactivité, fidélité et SMS, et agent IA multi-fournisseurs (Claude, GPT, Gemini) qui répond ou assiste les équipes.",
    results: ["Chaque conversation devient un contact suivi", "Agent IA multi-fournisseurs intégré", "Campagnes, relances et automatisations", "Plans par abonnement, 2FA et passkeys"],
    tags: ["Laravel 13", "Livewire", "WhatsApp API", "Agent IA", "SMS"],
    shots: []
  },
  {
    title: "Agents IA métier, automatisation & chatbots", mock: "agents", short: "IA",
    category: "ia",
    summary: "Des agents spécialisés par métier qui exécutent vraiment des tâches : répondre, vérifier, facturer, relancer.",
    metric: "24 h/24", metricLabel: "agents et assistants disponibles",
    context: "Les équipes perdent des heures sur des tâches répétitives (réponses clients, relances, saisies) et un simple chatbot générique ne sait ni accéder aux données de l'entreprise ni agir.",
    solution: "Conception de plusieurs agents métier (support, ventes, finance, RH) connectés à vos bases de données et à vos outils : automatisation des tâches, chatbots et assistants virtuels capables de consulter un stock, créer une commande ou envoyer un lien de paiement, avec supervision humaine et journal des actions.",
    results: ["Agents spécialisés par métier, branchés sur vos données", "Automatisation des tâches répétitives de bout en bout", "Chatbots et assistants virtuels (écrit et vocal)", "Supervision humaine et traçabilité des actions"],
    tags: ["Agents IA", "Chatbot", "Automatisation", "LLM", "API"],
    shots: []
  },
  {
    title: "Bases de données critiques : pétrole & hydrocarbures", mock: "dba", short: "DBA",
    category: "data",
    summary: "Implémentation et administration de serveurs de bases de données critiques pour des multinationales du secteur pétrolier.",
    metric: "Critique", metricLabel: "disponibilité, sécurité, performance",
    context: "Dans le pétrole et les hydrocarbures, une base indisponible ou lente immobilise la production, la finance et la logistique : les exigences de continuité et de sécurité sont maximales.",
    solution: "Implémentation de plusieurs bases de données Oracle, SQL Server et MySQL et de leurs serveurs : architecture, haute disponibilité et réplication, sauvegardes avec restauration testée, optimisation des requêtes et de l'indexation, gestion des droits, audit et plan de reprise d'activité.",
    results: ["Serveurs de plusieurs entreprises multinationales du secteur", "Haute disponibilité et reprise après incident testées", "Requêtes critiques optimisées, sauvegardes fiabilisées", "Sécurité, droits d'accès et audit maîtrisés"],
    tags: ["Oracle", "SQL Server", "MySQL", "PL/SQL", "Haute disponibilité"],
    shots: []
  },
  {
    title: "Réplication Oracle / APEX automatisée — Mes automates", mock: "automates_real", short: "Réplication",
    category: "data",
    summary: "Un outil Windows qui remplace une routine manuelle : il copie chaque nuit les bases Oracle et les applications APEX de serveurs distants vers des machines virtuelles de test, sans intervention.",
    metric: "100 %", metricLabel: "automatisé · de la sauvegarde à l'import",
    context: "Reconstruire un environnement de test Oracle/APEX demandait une longue routine manuelle : récupérer les sauvegardes sur les serveurs, les transférer sur l'hôte Windows, les envoyer dans une machine virtuelle Linux, puis tout réimporter à la main. Long, répétitif et source d'erreurs.",
    solution: "Application web livrée avec un installeur Windows (aucun Python à installer). On déclare les serveurs sources et les machines virtuelles cibles, puis une tâche par réplication avec sa planification (cron). À chaque exécution : récupération des dernières sauvegardes (dumps Data Pump, exports APEX), téléchargement avec reprise, contrôle d'intégrité SHA-256, envoi vers la cible, suppression et recréation des schémas, import des bases, des workspaces et des applications APEX, puis nettoyage selon la rétention. Journal complet en direct, historique des exécutions, mots de passe chiffrés, accès protégé par mot de passe.",
    results: ["Réplication de plusieurs schémas, workspaces et applications par tâche", "Reprise des transferts et contrôle SHA-256 à chaque étape", "Planification automatique, journaux et historique consultables", "Installeur Windows : service démarré avec le serveur, sans Python"],
    tags: ["Oracle", "APEX", "Data Pump", "Python", "SSH", "Automatisation"],
    captures: [
      { src: "assets/shots/automates-taches.png", title: "Tâches planifiées", note: "une réplication par serveur, avec sa planification" },
      { src: "assets/shots/automates-serveurs.png", title: "Serveurs", note: "sources distantes et machines virtuelles cibles" },
      { src: "assets/shots/automates-historique.png", title: "Historique", note: "statut de chaque exécution" },
      { src: "assets/shots/automates-journal.png", title: "Journal détaillé", note: "les 5 étapes, de l'export à l'import" }
    ],
    shots: []
  },
  {
    title: "LABUROTIC — Plateforme de formation & commerce digital", mock: "laburotic_real", short: "LABUROTIC", url: "https://laburotic.com",
    category: "archi",
    summary: "Ebooks, formations, logiciels, matériel et événements vendus par trois moteurs centraux au lieu de dupliquer le code.",
    metric: "3 moteurs", metricLabel: "produit · paiement · droits",
    context: "Chaque nouveau type de produit (ebook, formation, logiciel) obligeait à réécrire la logique de vente, de paiement et d'accès.",
    solution: "Monolithe modulaire avec trois moteurs (Product, Payment, Entitlement) qui vendent tous les types de produits : catalogue, paiement mobile, accès et licences automatiques, formations avec suivi de progression, templates CV, blog, application mobile. Architecture documentée par des ADR.",
    results: ["Une seule logique pour tous les produits", "Accès et licences accordés automatiquement après paiement", "Extensible sans refonte, architecture documentée (ADR)", "Ebooks, formations, logiciels et événements dans une seule plateforme"],
    tags: ["Laravel", "Vue", "Inertia", "LMS", "Paiement mobile"],
    shots: []
  },
  {
    title: "Awix — Finances, agenda et tâches dans une seule app", mock: "awix_real", short: "Awix", url: "https://frijoseph.github.io/awix-site",
    category: "mobile",
    summary: "L'application mobile qui montre où va votre argent, fait respecter vos budgets et n'oublie aucune tâche, même sans internet.",
    metric: "100 % gratuite", metricLabel: "hors-ligne · pensée pour le F CFA",
    context: "Les particuliers suivent leur argent, leur agenda et leurs tâches dans des carnets et des applications séparées, souvent dépendantes d'internet et peu adaptées au F CFA.",
    solution: "Application Flutter offline-first : solde du mois, revenus et dépenses, catégories, budgets, agenda et tâches, verrouillage par PIN et biométrie, export PDF et Excel. Les données restent sur l'appareil. Site de présentation et pages légales publiés pour les stores.",
    results: ["Fonctionne sans internet, données conservées sur l'appareil", "Finances, agenda et tâches réunis", "Sécurisée par PIN et biométrie", "Gratuite, pensée pour le F CFA"],
    tags: ["Flutter", "Riverpod", "SQLite (Drift)", "Offline-first", "iOS · Android"],
    shots: []
  },
  {
    title: "DisciplineOS — Coach d'auto-maîtrise par IA", mock: "discipline",
    category: "mobile",
    summary: "Application iOS & Android hors-ligne avec un coach IA, des sessions de concentration et des statistiques.",
    metric: "Offline-first", metricLabel: "iOS · Android",
    context: "Les applications d'habitudes se limitent à cocher des cases, sans accompagnement intelligent ni suivi de la concentration.",
    solution: "Application Flutter adossée à une API Laravel : coach IA personnalisé, Pomodoro et sessions de focus, tâches, séries (streak), statistiques, synchronisation hors-ligne avec contrat d'API documenté et design system.",
    results: ["Fonctionne sans connexion, synchronise ensuite", "Coach IA qui s'adapte à la progression", "iOS et Android avec un seul code", "API documentée avec contrat de synchronisation"],
    tags: ["Flutter", "Laravel API", "MySQL", "IA"],
    theme: "t3",
    shots: []
  }
];

const SKILLS = [
  { group: "Bases de données (DBA)", items: ["Oracle (PL/SQL, APEX)", "SQL Server (T-SQL)", "MySQL / MariaDB", "Haute disponibilité & réplication", "Optimisation & indexation", "Sauvegarde, restauration, PRA", "Sécurité, droits & audit"] },
  { group: "IA • Data • Automatisation", items: ["Agents IA métier", "Chatbots & assistants virtuels", "Automatisation des tâches", "Modélisation, ETL & entrepôts de données", "Tableaux de bord décisionnels"] },
  { group: "Applications métiers", items: ["Flutter (iOS, Android, desktop)", "React & React Native", "Node.js", "Vue.js / Inertia / Livewire", "PHP 8 / Laravel 13", "API REST", "Applications hors-ligne"] },
  { group: "Intégration & Produit", items: ["Paiement mobile (Wave, Orange, MTN, Moov, Paystack)", "WhatsApp, SMS, e-mail", "Multi-tenant & SaaS", "Cahiers des charges & ADR", "Déploiement & sécurité"] }
];

const TIMELINE = [
  { period: "Aujourd'hui", role: "Fondateur & architecte de solutions", org: "SIVA Technology", text: "Conception, déploiement et exploitation de produits SaaS, ERP, applications mobiles et agents IA utilisés par des milliers de personnes." },
  { period: "Missions DBA", role: "Expert bases de données", org: "Entreprises multinationales · pétrole & hydrocarbures", text: "Implémentation et administration de serveurs Oracle, SQL Server et MySQL : haute disponibilité, sauvegardes, performance et sécurité." },
  { period: "Depuis 2021", role: "Développeur & administrateur systèmes", org: "SATI", text: "Développement d'applications métiers, administration des serveurs et bases de données, et déploiement de solutions pour des clients du secteur pétrolier (PETROCI, Petro Ivoire, TotalEnergies)." },
  { period: "2020 – 2021", role: "Informatique & support", org: "HL-Impex", text: "Support informatique, maintenance du parc et premières applications de gestion." },
  { period: "Formation", role: "BTS Informatique (2019) · Licence DAS en cours", org: "UVCI", text: "BTS Informatique, puis Licence en cours à l'Université Virtuelle de Côte d'Ivoire." }
];

/* Galerie : photos de toi, d'événements, de ton équipe, de clients... */
const PHOTOS = [
  { src: "assets/photos/galerie-1.jpg", caption: "Rendez-vous professionnels" },
  { src: "assets/photos/a-propos.jpg", caption: "Concentré sur vos projets" },
  { src: "assets/photos/galerie-2.jpg", caption: "Joseph Fri, intégrateur de solutions digitales" }
];

/* Témoignages : remplace par de vrais retours clients */
const TESTIMONIALS = [
  { quote: "Écris ici un vrai retour d'un client : le problème qu'il avait et ce que ton logiciel a changé pour lui.", name: "Nom du client", role: "Fonction · Entreprise", photo: "assets/photos/client-1.jpg" },
  { quote: "Un deuxième témoignage renforce la confiance. Demande-le par WhatsApp, avec le chiffre ou le gain obtenu.", name: "Nom du client", role: "Fonction · Entreprise", photo: "assets/photos/client-2.jpg" },
  { quote: "Un troisième, idéalement d'un secteur différent (restauration, école, commerce).", name: "Nom du client", role: "Fonction · Entreprise", photo: "assets/photos/client-3.jpg" }
];

/* Pages de présentation hébergées sur GitHub Pages pour les projets sans site public */
/* ---------- Contenu de conversion (sections ajoutées par extras.js) ---------- */
const WHY = [
  { icon: "🎯", title: "Un seul interlocuteur, de bout en bout", text: "Du besoin métier à la base de données, l'application, l'IA et la mise en production : vous n'avez pas à coordonner cinq prestataires." },
  { icon: "🛡️", title: "Une fiabilité éprouvée", text: "Serveurs de multinationales du pétrole, 414 tests automatisés, sauvegardes avec restauration testée : je construis pour que ça tienne." },
  { icon: "🌍", title: "Je connais votre terrain", text: "Mobile money (Wave, Orange, MTN, Moov), coupures de réseau, F CFA, français et anglais : mes solutions sont pensées pour la réalité africaine." },
  { icon: "⚡", title: "Des produits qui tournent déjà", text: "MegaPost, Hubmox, LABUROTIC, Clinama, GHCOM : je livre et j'exploite des solutions réellement utilisées, pas des maquettes." },
  { icon: "🧠", title: "Une IA qui travaille vraiment", text: "Des agents qui consultent vos données, créent une commande, envoient un lien de paiement, avec supervision humaine." },
  { icon: "📚", title: "Transparence et documentation", text: "Cahier des charges clair, décisions techniques écrites, guides utilisateur et exploitation : vous restez maître de votre solution." }
];
const PROCESS = [
  { n: "01", title: "Écoute & cadrage", text: "Un premier échange sans engagement pour comprendre votre métier, vos contraintes et le résultat attendu." },
  { n: "02", title: "Architecture & prototype", text: "Modèle de données, choix techniques et maquettes validées avant d'écrire la moindre ligne coûteuse." },
  { n: "03", title: "Développement itératif", text: "Livraisons régulières que vous testez, avec tests automatisés et sécurité dès la conception." },
  { n: "04", title: "Production & accompagnement", text: "Déploiement, formation de vos équipes, sauvegardes, supervision et évolutions dans la durée." }
];
const WAYS = [
  { icon: "🚀", title: "J'ai un projet", text: "Application métier, SaaS, ERP, site de vente, agents IA : décrivez-moi votre besoin et recevez une proposition claire.", cta: "Parler de mon projet", subject: "Projet : j'ai un besoin à vous soumettre" },
  { icon: "🤝", title: "Collaborons", text: "Mission d'expert bases de données, renfort technique, audit de performance ou de sécurité, co-construction d'un produit.", cta: "Proposer une collaboration", subject: "Collaboration : proposition de mission" },
  { icon: "💼", title: "Business & partenariat", text: "Distribuer, intégrer ou co-développer mes solutions (MegaPost, Hubmox, Cilaris, Clinama...) : construisons un modèle gagnant-gagnant.", cta: "Discuter d'un partenariat", subject: "Partenariat : opportunité business" }
];
const CHAT = {
  hello: "Bonjour 👋 Je suis Joseph, développeur, intégrateur de solutions digitales, DBA et spécialiste IA. Que puis-je faire pour vous ?",
  topics: [
    { q: "Je cherche un expert bases de données", a: "J'implémente et j'administre Oracle, SQL Server et MySQL, y compris pour des multinationales du pétrole : haute disponibilité, sauvegardes testées, optimisation et sécurité. Écrivez-moi votre contexte.", subject: "Expertise bases de données" },
    { q: "J'ai un projet d'application", a: "Applications métiers web et mobiles, SaaS, ERP, sites de vente avec assistant IA : je m'occupe du besoin à la mise en production. Décrivez-moi votre idée en quelques lignes.", subject: "Projet d'application" },
    { q: "Je veux des agents IA / un chatbot", a: "Je conçois des agents métier branchés sur vos données : support client, ventes, finance, assistants virtuels. Ils exécutent des tâches, avec supervision humaine.", subject: "Agents IA et automatisation" },
    { q: "Collaboration ou partenariat", a: "Avec plaisir : missions d'expert, renfort technique, co-développement ou distribution de mes solutions. Parlons de ce qui pourrait fonctionner pour nous deux.", subject: "Collaboration / partenariat" }
  ]
};

const PAGES_BASE = "https://frijoseph.github.io/";
PROJECTS.forEach((p) => {
  p.slug = (p.short || p.title.split(" — ")[0]).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!p.url) { p.url = PAGES_BASE + "projet.html?p=" + p.slug; p.page = true; }
});
