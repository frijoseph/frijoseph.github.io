const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LABELS = { web: "Applications métiers", mobile: "Mobile", ia: "IA / Communication", archi: "Architecture", data: "DBA / Data" };
const slug = new URLSearchParams(location.search).get("p");
const i = PROJECTS.findIndex(p => p.slug === slug);
if (i < 0) {
  $("#page").innerHTML = `<section class="pj"><h1>Projet introuvable</h1><p><a class="btn primary" href="projets.html">Voir tous les projets</a></p></section>`;
} else {
  const p = PROJECTS[i], t = p.theme || `t${(i % 6) + 1}`;
  document.title = `${p.title} — ${PROFILE.name}`;
  $("#page").innerHTML = `
  <section class="pj">
    <p class="cat mono">${esc(LABELS[p.category])}</p>
    <h1>${esc(p.title)}</h1>
    <p class="lead">${esc(p.summary)}</p>
    <div class="panel ${t}"><span class="wm">${esc(p.short || p.title.split(" — ")[0])}</span>${MOCKS[p.mock] ? MOCKS[p.mock]() : ""}</div>
    ${p.captures ? `<div class="pj-caps"><h2>Captures de l'outil <small>(données fictives, anonymisées)</small></h2><div class="caps-grid">${p.captures.map(c => `<figure><img src="${esc(c.src)}" alt="${esc(c.title)}" loading="lazy"><figcaption><b>${esc(c.title)}</b> ${esc(c.note)}</figcaption></figure>`).join("")}</div></div>` : ""}
    <div class="pj-grid">
      <div><h2>Le problème</h2><p>${esc(p.context)}</p><h2>Ma solution</h2><p>${esc(p.solution)}</p></div>
      <div><div class="metric"><b>${esc(p.metric)}</b><span>${esc(p.metricLabel)}</span></div><h2>Résultats</h2><ul class="ticks">${p.results.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
        <div class="row">${p.tags.map(x => `<span class="pillt">${esc(x)}</span>`).join("")}</div></div>
    </div>
    <div class="pj-cta"><h2>Un projet similaire ?</h2><a class="btn primary big" href="mailto:${esc(PROFILE.email)}?subject=${encodeURIComponent("Projet : " + p.title)}">${esc(PROFILE.email)} ↗</a></div>
  </section>`;
}
