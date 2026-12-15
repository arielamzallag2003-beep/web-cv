{
/* =========================================================
   Données injectées à la construction (voir build/build.mjs)
   CV     : data/cv.json
   BUILD  : chiffres calculés par Python, couvertures générées par Rust, infos de build
   WASM   : modules WebAssembly (C, C++, assembleur) en base64
   ========================================================= */
const {CAT, T, ST, P, E, ED, TL, LG, OFF, S} = window.CV;
const B = window.BUILD;

const UI = {
  fr:{title:'Ariel Amzallag · Développeur temps réel, outils et systèmes',search:'Rechercher',
    liveBadge:'WebGL en direct',videoBadge:'Vidéo',liveMat:'Matière',livePasses:'Passes',liveReset:'Réinitialiser',before:'avant',after:'après',
    mats:[[2,'Sable'],[1,'Eau'],[3,'Mur'],[0,'Gomme']],passes:['Bloom','Aberration chromatique','Étalonnage','Tonemapping ACES','Vignette','Grain'],
    liveAria:{sand:'Simulation de sable et d’eau en direct',post:'Scène 3D avec passes de post-traitement, avant et après'},
    liveCap:{sand:"Démo jouable, réécrite pour le navigateur : le principe de la simulation, un automate cellulaire calculé sur le GPU en WebGL2. Dessinez dans la zone.",
      post:"Démo jouable, réécrite pour le navigateur : 6 des 44 passes, en GLSL, sur une scène HDR générée. Glissez pour comparer avant et après, cochez pour couper une passe."},
    role:'Développeur <em>temps réel, outils et systèmes</em><small class="stk">C++ · C# · Python</small>',avail:"Alternance dès janvier 2027 · 3 semaines en entreprise, 1 à l'école",
    profile:"Formé au développement web (Bachelor Efrei), en Mastère Ingénierie RV et Jeux Vidéo à l'ESGI. J'ai livré un pipeline de post-traitement temps réel en C# et HLSL (44 passes, environ 12 000 lignes, versions publiées), écrit en C++ le modèle du monde d'une simulation d'agents sous Unreal et construit des applications web full stack. En équipe, avec Git, revue de code et intégration continue.",
    navProjects:'Projets',navPath:'Parcours',navSkills:'Compétences',navContact:'Contact',
    ctaProjects:'Voir les projets',ctaContact:'Me contacter',pdf:'CV en PDF',mapTitle:"Ma stack, à l'usage",
    mapHint:'Taille = nombre de projets qui l’utilisent. Touchez une techno pour filtrer.',
    projTitle:'Projets',projSub:"École, équipe ou perso : ce que j'ai construit, du moteur de jeu au terminal en assembleur.",
    pathTitle:'Parcours',pathSub:'Du web au temps réel, en cinq ans.',expTitle:'Expérience',eduTitle:'Formation',langTitle:'Langues',skillsTitle:'Compétences',
    skillsHint:'Les barres comptent les projets de ce site qui utilisent chaque techno. Le point corail signale une techno qui fait aussi tourner cette page : touchez-le pour voir où.',
    legend:n=>`${n} technos de cette liste construisent cette page`,
    contactTitle:'Une alternance en janvier ? Parlons-en.',contactLead:'Je réponds vite par email. Mon CV existe aussi en PDF, <a href="cv/CV_Ariel_Amzallag_Developpeur_FR.pdf" download>en français</a> ou <a href="cv/CV_Ariel_Amzallag_Developer_EN.pdf" download>en anglais</a>.',
    copy:"Copier l'adresse",ghHint:'Code des projets publics',whereK:'Où et quand',whereV:'Paris · dès janvier 2027',rhythm:"3 semaines en entreprise, 1 semaine à l'école",rqthK:'Bénéficiaire de la RQTH',rqthD:'Pour l\'employeur : un contrat d\'apprentissage ou de professionnalisation ouvre droit aux aides de l\'Agefiph à l\'embauche, cumulables avec les aides de l\'État, et l\'embauche compte dans l\'obligation d\'emploi (OETH). <a href="https://labonnealternance.apprentissage.beta.gouv.fr/guide/apprentissage-et-handicap" target="_blank" rel="noopener">Le guide officiel</a>',rqthT:'bénéficiaire (reconnaissance de la qualité de travailleur handicapé)',
    foot:'Ctrl K pour chercher · ² ou ` pour le terminal.',palFoot:'↑ ↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer',
    palPh:'Rechercher un projet, une techno, une action…',all:'Tous',filtered:(n,t)=>`${n} projet${n>1?'s':''} avec ${t}`,count:n=>`${n} projet${n>1?'s':''}`,clear:'Retirer le filtre',
    sqlTitle:'Requête SQL exécutée par SQLite, compilé en WebAssembly, pour ce filtre',
    copied:'Adresse copiée',copyFail:"Copie impossible : l'adresse est affichée à côté",repo:'Voir le dépôt',open:'Détails',close:'Fermer',related:'Projets liés',relatedBy:'calculés par un module C++ compilé en WebAssembly',
    kProj:'projet',kTech:'techno',kSec:'section',kAct:'action',actLang:'Switch to English',actCopy:"Copier l'adresse email",actPdf:'PDF du CV (télécharger)',actClear:'Retirer le filtre',none:'Aucun résultat',pal:'Recherche',
    actTerm:'Ouvrir le terminal',actShader:'Voir le shader du fond',actSeams:'Voir comment ce site est fait',actSound:'Activer ou couper les sons spatialisés',
    seamsOn:'Voir comment ce site est fait',seamsOff:'Masquer les coulisses',
    stP:'projets présentés',stT:'technos utilisées',stE:'expériences en entreprise',stY:"d'études en informatique",now:"aujourd'hui",
    offTitle:'Hors écran',offSub:'Je construis des univers, et souvent les outils qui vont avec.',
    shBtn:'‹/› voir le shader du fond',shTitle:'Le fond de cette page est un shader',
    shText:'Ce code GLSL tourne en direct sur la carte graphique de votre appareil. Le motif change chaque jour : sa graine vient d’une fonction écrite à la main en assembleur WebAssembly.',
    shGlsl:'Version exécutée ici, en WebGL.',shHlsl:'Le même shader porté en HLSL, prêt pour DirectX, Unreal ou Unity. Il ne tourne pas dans le navigateur.',
    shCopy:'Copier le code',shCopied:'Shader copié',imSpeed:'vitesse',imWarp:'déformation',imFil:'filaments',imGlow:'lueur',imReset:'Réinitialiser',
    cloudMore:n=>`Voir les ${n} technos`,showRest:n=>`Voir les ${n} autres projets`,cloudLess:'Réduire',mSeams:'Coulisses',mShader:'Shader du fond',sndOn:'Sons spatialisés activés',sndOff:'Sons coupés',sndLabel:'Sons spatialisés'},
  en:{title:'Ariel Amzallag · Real-time, tools & systems developer',search:'Search',
    liveBadge:'Live WebGL',videoBadge:'Video',liveMat:'Material',livePasses:'Passes',liveReset:'Reset',before:'before',after:'after',
    mats:[[2,'Sand'],[1,'Water'],[3,'Wall'],[0,'Eraser']],passes:['Bloom','Chromatic aberration','Color grading','ACES tonemapping','Vignette','Film grain'],
    liveAria:{sand:'Live sand and water simulation',post:'3D scene with post-processing passes, before and after'},
    liveCap:{sand:'Playable demo, rewritten for the browser: the principle behind the simulation, a cellular automaton computed on the GPU with WebGL2. Draw in the area.',
      post:'Playable demo, rewritten for the browser: 6 of the 44 passes, in GLSL, on a generated HDR scene. Drag to compare before and after, untick to turn a pass off.'},
    role:'<em>Real-time, tools &amp; systems</em> developer<small class="stk">C++ · C# · Python</small>',avail:'Work-study from January 2027 · 3 weeks at the company, 1 at school',
    profile:"Trained in web development (Bachelor's, Efrei), now in a Master's in VR & Video Game Engineering at ESGI. I shipped a real-time post-processing pipeline in C# and HLSL (44 passes, about 12,000 lines, versioned releases), wrote the C++ world model of an agent simulation in Unreal and built full-stack web apps. In teams, with Git, code review and continuous integration.",
    navProjects:'Projects',navPath:'Background',navSkills:'Skills',navContact:'Contact',
    ctaProjects:'See projects',ctaContact:'Get in touch',pdf:'PDF résumé',mapTitle:'My stack, by use',
    mapHint:'Size = number of projects using it. Tap a technology to filter.',
    projTitle:'Projects',projSub:'School, team or personal: what I have built, from game engines to an assembly terminal.',
    pathTitle:'Background',pathSub:'From web to real-time, in five years.',expTitle:'Experience',eduTitle:'Education',langTitle:'Languages',skillsTitle:'Skills',
    skillsHint:'Bars count the projects on this site that use each technology. The coral dot marks a technology that also runs this page: tap it to see where.',
    legend:n=>`${n} technologies from this list build this page`,
    contactTitle:'A work-study in January? Let’s talk.',contactLead:'I answer email quickly. My résumé is also available as a PDF, <a href="cv/CV_Ariel_Amzallag_Developer_EN.pdf" download>in English</a> or <a href="cv/CV_Ariel_Amzallag_Developpeur_FR.pdf" download>in French</a>.',
    copy:'Copy address',ghHint:'Code of public projects',whereK:'Where and when',whereV:'Paris · from January 2027',rhythm:'3 weeks at the company, 1 week at school',rqthK:'RQTH status',rqthD:'French recognition of disabled worker status. For the employer: an apprenticeship or professionalisation contract qualifies for Agefiph hiring aid, on top of state aid, and counts toward the legal employment obligation (OETH). <a href="https://labonnealternance.apprentissage.beta.gouv.fr/guide/apprentissage-et-handicap" target="_blank" rel="noopener" hreflang="fr">Official guide (in French)</a>',rqthT:'yes (French recognition of disabled worker status)',
    foot:'Ctrl K to search · ` for the terminal.',palFoot:'↑ ↓ to move · Enter to open · Esc to close',
    palPh:'Search a project, a technology, an action…',all:'All',filtered:(n,t)=>`${n} project${n>1?'s':''} using ${t}`,count:n=>`${n} project${n>1?'s':''}`,clear:'Clear filter',
    sqlTitle:'SQL query run by SQLite, compiled to WebAssembly, for this filter',
    copied:'Address copied',copyFail:'Copy failed: the address is shown next to it',repo:'View repository',open:'Details',close:'Close',related:'Related projects',relatedBy:'computed by a C++ module compiled to WebAssembly',
    kProj:'project',kTech:'technology',kSec:'section',kAct:'action',actLang:'Passer en français',actCopy:'Copy email address',actPdf:'PDF résumé (download)',actClear:'Clear filter',none:'No results',pal:'Search',
    actTerm:'Open the terminal',actShader:'View the background shader',actSeams:'See how this site is built',actSound:'Toggle spatial sounds',
    seamsOn:'See how this site is built',seamsOff:'Hide the seams',
    stP:'projects shown',stT:'technologies used',stE:'company placements',stY:'years studying computing',now:'today',
    offTitle:'Off screen',offSub:'I build worlds, and often the tools that go with them.',
    shBtn:'‹/› view the background shader',shTitle:'This page’s background is a shader',
    shText:'This GLSL code runs live on your device’s graphics card. The pattern changes every day: its seed comes from a function hand-written in WebAssembly assembly.',
    shGlsl:'The version running here, in WebGL.',shHlsl:'The same shader ported to HLSL, ready for DirectX, Unreal or Unity. It does not run in the browser.',
    shCopy:'Copy code',shCopied:'Shader copied',imSpeed:'speed',imWarp:'warp',imFil:'filaments',imGlow:'glow',imReset:'Reset',
    cloudMore:n=>`Show all ${n} technologies`,showRest:n=>`Show the other ${n} projects`,cloudLess:'Show less',mSeams:'Behind the scenes',mShader:'Background shader',sndOn:'Spatial sounds on',sndOff:'Sounds off',sndLabel:'Spatial sounds'}
};

/* Où chaque techno sert à construire cette page (mode « coulisses ») */
const SEAMS = [
  {sel:'.hero', pos:'in', t:['glsl','asm'], fr:'GLSL : le shader du fond · assembleur WebAssembly : la graine qui change le motif chaque jour', en:'GLSL: the background shader · WebAssembly assembly: the seed that changes the pattern daily'},
  {sel:'#shaderBtn', t:['hlsl','imgui'], fr:'HLSL : le même shader porté pour DirectX · panneau de réglages façon ImGui', en:'HLSL: the same shader ported to DirectX · ImGui-style tweak panel'},
  {sel:'#stats', t:['py'], fr:'Python : ces chiffres sont calculés, et les données vérifiées, à chaque construction', en:'Python: these figures are computed, and the data checked, on every build'},
  {sel:'#projApp .filter', t:['sql'], fr:'SQLite compilé en WebAssembly : chaque filtre est une vraie requête SQL', en:'SQLite compiled to WebAssembly: every filter is a real SQL query'},
  {sel:'#projApp .grid', t:['vue','rust'], fr:'Vue.js : la grille réactive · Rust : les couvertures, générées à la construction', en:'Vue.js: the reactive grid · Rust: the covers, generated at build time'},
  {sel:'#projects .head', t:['cpp'], fr:'C++ → WebAssembly : calcule les « projets liés » de chaque fiche', en:'C++ → WebAssembly: computes each sheet’s “related projects”'},
  {sel:'#skGrid', t:['react'], fr:'React : cette section', en:'React: this section'},
  {sel:'footer', t:['node','ci'], fr:'Node.js : assemble le site · GitHub Actions : le vérifie, le construit et le déploie', en:'Node.js: assembles the site · GitHub Actions: checks, builds and deploys it'},
  {sel:'nav .wrap', pos:'b r', t:['js','c','audio','android'], fr:'JavaScript : terminal >_ et palette · C → WebAssembly : classe la recherche · Web Audio HRTF : sons spatialisés, le principe de Steam Audio · Android : installable comme une appli (PWA)', en:'JavaScript: >_ terminal and palette · C → WebAssembly: ranks the search · Web Audio HRTF: spatial sounds, the Steam Audio principle · Android: installable like an app (PWA)'}
];
const HERE = {}; SEAMS.forEach((s, i) => s.t.forEach(t => HERE[t] = i));

/* =========================================================
   OUTILS
   ========================================================= */
let L = 'fr';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx = v => v == null ? '' : typeof v === 'string' ? v : v[L];
const tn = id => tx(T[id]);
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const usage = id => B.stats.usage[id] || 0;               // calculé par Python
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const chipHtml = id => T[id] ? `<button type="button" class="chip" data-t="${id}" aria-pressed="${st.sel===id}">${esc(tn(id))}</button>` : `<span class="chip">${esc(tx(id))}</span>`;

/* =========================================================
   WEBASSEMBLY : recherche (C), projets liés (C++), graine du jour (assembleur)
   ========================================================= */
let wSearch = null, wRel = null, wDaily = null;
const wasmReady = (async () => {
  try {
    wSearch = (await WebAssembly.instantiate(b64(window.WASM.search))).instance.exports;
    wRel = (await WebAssembly.instantiate(b64(window.WASM.related))).instance.exports;
    wDaily = (await WebAssembly.instantiate(b64(window.WASM.daily))).instance.exports;
    // charge les projets dans le module C++ : un masque de bits de technos par projet
    const ids = Object.keys(T), masks = new BigUint64Array(wRel.memory.buffer, wRel.masks(), 128), cats = new Int32Array(wRel.memory.buffer, wRel.cats(), 128), catIds = Object.keys(CAT);
    P.forEach((p, i) => { masks[i] = p.tech.reduce((m, t) => m | (1n << BigInt(ids.indexOf(t))), 0n); cats[i] = catIds.indexOf(p.cat); });
    wRel.set_count(P.length);
  } catch(e) { wSearch = wRel = wDaily = null; }
})();
const ascii = s => norm(s).replace(/[^\x20-\x7e]/g, '?');
function score(q, text){
  if (!wSearch) { const t = norm(text); return t.includes(q) ? 100 - t.indexOf(q) : 0; }   // repli JavaScript
  const mem = new Uint8Array(wSearch.memory.buffer), qa = ascii(q).slice(0, 64), ta = ascii(text).slice(0, 4096);
  const qp = wSearch.query_ptr(), tp = wSearch.text_ptr();
  for (let i = 0; i < qa.length; i++) mem[qp + i] = qa.charCodeAt(i);
  for (let i = 0; i < ta.length; i++) mem[tp + i] = ta.charCodeAt(i);
  return wSearch.score(qa.length, ta.length);
}
function relatedOf(id){
  const i = P.findIndex(p => p.id === id);
  if (wRel) { const out = wRel.__heap_base.value, n = wRel.related(i, 4, out); return Array.from(new Int32Array(wRel.memory.buffer, out, n)).map(j => P[j]); }
  return P.filter(q => q.id !== id).map(q => [q, 2 * q.tech.filter(t => P[i].tech.includes(t)).length + (q.cat === P[i].cat ? 1 : 0)]).filter(([,s]) => s >= 2).sort((a,b) => b[1] - a[1]).slice(0, 4).map(([q]) => q);
}

/* =========================================================
   ÉTAT PARTAGÉ (réactif, lu par Vue et par React)
   ========================================================= */
const st = Vue.reactive({lang:'fr', sel:null, cat:'all', vis:P.map(p => p.id), sql:'', catN:null, cols:3, all:false});

/* =========================================================
   SQLITE (sql.js) : les projets dans une vraie base, interrogée à chaque filtre
   ========================================================= */
let db = null;
function runFilter(){
  const where = [], args = {};
  if (st.cat !== 'all') { where.push('p.cat = $cat'); args.$cat = st.cat; }
  if (st.sel) { where.push('EXISTS (SELECT 1 FROM uses u WHERE u.project = p.id AND u.tech = $tech)'); args.$tech = st.sel; }
  const sql = `SELECT p.id FROM project p${where.length ? ' WHERE ' + where.join(' AND ') : ''} ORDER BY p.ord`;
  if (db) {
    const r = db.exec(sql, args);
    st.vis = r.length ? r[0].values.map(v => v[0]) : [];
    st.sql = sql.replace('$cat', `'${st.cat}'`).replace('$tech', `'${st.sel}'`) + ';';
  } else {
    st.vis = P.filter(p => (st.cat === 'all' || p.cat === st.cat) && (!st.sel || p.tech.includes(st.sel))).map(p => p.id);
  }
}
if (window.initSqlJs) initSqlJs({locateFile: f => 'vendor/' + f}).then(SQL => {
  db = new SQL.Database();
  db.run('CREATE TABLE project (id TEXT PRIMARY KEY, cat TEXT NOT NULL, ord INTEGER); CREATE TABLE uses (project TEXT REFERENCES project(id), tech TEXT);');
  const a = db.prepare('INSERT INTO project VALUES (?, ?, ?)'), b = db.prepare('INSERT INTO uses VALUES (?, ?)');
  P.forEach((p, i) => { a.run([p.id, p.cat, i]); p.tech.forEach(t => b.run([p.id, t])); });
  a.free(); b.free();
  const r = db.exec('SELECT cat, COUNT(*) FROM project GROUP BY cat');
  st.catN = Object.fromEntries(r[0].values);
  runFilter(); placeSeams();
}).catch(() => {});

/* =========================================================
   VUE : grille des projets
   ========================================================= */
Vue.createApp({
  setup(){
    const ui = Vue.computed(() => UI[st.lang]);
    const shown = Vue.computed(() => st.vis.map(id => P.find(p => p.id === id)));
    // Sur une colonne (téléphone), sans filtre : 8 cartes puis un bouton pour le reste
    const listed = Vue.computed(() => (st.cols === 1 && !st.all && !st.sel && st.cat === 'all') ? shown.value.slice(0, 8) : shown.value);
    // Cartes larges : juste assez pour que chaque ligne de la grille soit pleine.
    // Il manque (cols - n % cols) % cols cases ; on élargit autant de cartes, en priorité les projets phares,
    // puis les descriptions les plus longues, jamais dans la dernière ligne (le remplissage dense bouche le reste).
    const wide = Vue.computed(() => {
      const list = listed.value, c = st.cols, n = list.length;
      if (c < 2 || n < 2) return new Set();
      const need = (c - n % c) % c;
      const pool = list.slice(0, n <= c ? n : n - c).map((p, i) => [p, (p.big ? 1000 : 0) + tx(p.d).length - i]).sort((a, b) => b[1] - a[1]);
      return new Set(pool.slice(0, need).map(([p]) => p.id));
    });
    const tabs = Vue.computed(() => {
      const n = k => k === 'all' ? P.length : (st.catN ? st.catN[k] || 0 : P.filter(p => p.cat === k).length);
      return [{k:'all', label:UI[st.lang].all, c:'--ink', n:n('all')}, ...Object.entries(CAT).map(([k,v]) => ({k, label:v.short[st.lang], c:v.c, n:n(k)}))];
    });
    return {st, ui, shown, listed, wide, tabs, CAT, ST, covers:B.covers, tx:v => (st.lang, tx(v)), tn:id => (st.lang, tn(id))};
  },
  mounted(){ Live.scan(document.getElementById('projApp')); },
  updated(){ Vue.nextTick(() => Live.scan(document.getElementById('projApp'))); }
}).mount('#projApp');
// nombre de colonnes réel de la grille, relu à chaque redimensionnement
const gridEl = $('#projApp .grid');
// calculé depuis la largeur : la liste des pistes inclurait les colonnes implicites créées par une carte large
const readCols = () => { const cs = getComputedStyle(gridEl), gap = parseFloat(cs.columnGap) || 0, min = parseFloat(cs.getPropertyValue('--card-min')) || 300;
  const n = Math.max(1, Math.floor((gridEl.clientWidth + gap) / (min + gap))); if (n !== st.cols) st.cols = n; };
const colRo = new ResizeObserver(readCols); colRo.observe(gridEl); readCols();

/* =========================================================
   REACT : section compétences
   ========================================================= */
const h = React.createElement;
function Skills({lang, sel}){
  const max = Math.max(...Object.values(B.stats.usage));
  const here = Object.keys(HERE).filter(t => S.some(g => g.k.includes(t))).length;
  return h(React.Fragment, null,
    S.map((g, gi) => h('article', {key:gi, style:{'--c':`var(${g.c})`}},
      h('h3', null, tx(g.t)),
      g.p ? h('p', {className:'proof'}, h('span', {'aria-hidden':'true'}, '↳ '), tx(g.p)) : null,
      h('div', null, g.k.map(id => { const u = usage(id);
        return h('div', {className:'meter', key:id},
          h('button', {type:'button', 'data-t':id, 'aria-pressed':String(sel === id)}, tn(id)),
          h('div', {className:'tr'}, h('i', {style:{width:`${Math.max(u / max * 100, 4)}%`}})),
          h('span', null, u),
          HERE[id] != null ? h('button', {type:'button', className:'here', 'data-here':id, 'aria-label':`${tn(id)} : ${tx(SEAMS[HERE[id]])}`, title:tx(SEAMS[HERE[id]])}, h('i')) : h('span'));
      })),
      g.x ? h('div', {className:'xtra'}, g.x.map((k, ki) => h('span', {className:'chip', key:ki}, tx(k)))) : null)),
    h('div', {style:{gridColumn:'1 / -1'}}, h('button', {type:'button', className:'legend', 'data-seams':''}, h('i'), UI[lang].legend(here))));
}
const skRoot = ReactDOM.createRoot($('#skGrid'));
const renderSkills = () => skRoot.render(h(Skills, {lang:st.lang, sel:st.sel}));

/* =========================================================
   RENDU VANILLA : bandeau, parcours, hors écran
   ========================================================= */
function renderCloud(){
  const ids = Object.keys(B.stats.usage).sort((a,b) => usage(b) - usage(a) || tn(a).localeCompare(tn(b)));
  const max = usage(ids[0]);
  $('#cloud').innerHTML = ids.map((id, i) => { const u = usage(id), f = 12.5 + (u - 1) / Math.max(max - 1, 1) * 11;
    return `<button type="button" class="${i >= 12 ? 'x' : ''}" data-t="${id}" aria-pressed="${st.sel===id}" style="font-size:${f.toFixed(1)}px">${esc(tn(id))}<sup>${u}</sup></button>`; }).join('');
  const open = $('#cloud').classList.contains('all');
  $('#cloudMore').textContent = open ? UI[L].cloudLess : UI[L].cloudMore(ids.length);
  $('#cloudMore').setAttribute('aria-expanded', open);
}
function renderStats(){
  const s = B.stats;
  $('#stats').innerHTML = [[s.projects, UI[L].stP],[s.techs, UI[L].stT],[s.placements, UI[L].stE],[s.years, UI[L].stY]]
    .map(([n,t]) => `<div><b>${n}</b><span>${esc(t)}</span></div>`).join('');
}
function renderPath(){
  const A = 2022, Z = 2028, pc = v => (v - A) / (Z - A) * 100, d = new Date(), nowY = d.getFullYear() + d.getMonth() / 12;
  $('#tlx').innerHTML = `<div class="years">${[2022,2023,2024,2025,2026,2027].map(y => `<span>${y}</span>`).join('')}</div>
    ${[0,1].map(l => `<div class="lane">${TL.filter(b => b.lane === l).map(b => `<div class="bar ${b.cls}" style="left:${pc(b.a)}%;width:${pc(b.b) - pc(b.a)}%" title="${esc(tx(b.t))}"><span class="l">${esc(tx(b.t))}</span><span class="s">${esc(tx(b.s))}</span></div>`).join('')}</div>`).join('')}
    <div class="now" style="left:${pc(nowY)}%;top:34px"><span>${UI[L].now}</span></div>`;
  $('#expList').innerHTML = E.map(x => `<div class="row"><span class="y">${x.y}</span><div><h4>${esc(tx(x.r))}</h4><div class="org">${esc(x.o)}</div>
    <ul>${x.it[L].map(i => `<li>${esc(i)}</li>`).join('')}</ul><div class="tags">${x.tech.map(chipHtml).join('')}</div></div></div>`).join('');
  $('#eduList').innerHTML = ED.map(x => `<div class="row"><span class="y">${x.y.slice(0,4)}</span><div><h4>${esc(tx(x.t))}</h4><div class="org">${esc(tx(x.o))}</div></div></div>`).join('');
  $('#langList').innerHTML = LG.map(([a,b]) => `<div class="row" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><h4 style="font-size:18px">${esc(tx(a))}</h4><span class="muted">${esc(tx(b))}</span></div>`).join('');
}
function renderOff(){
  $('#offGrid').innerHTML = OFF.map(o => `<article style="--c:var(${o.c})"><span class="ico" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${o.ico}"/></svg></span>
    <h3>${esc(tx(o.t))}</h3><p>${esc(tx(o.d))}</p>${o.open.length ? `<div class="links">${o.open.map(id => `<button type="button" data-open="${id}">${esc(tx(P.find(p => p.id === id).t))} →</button>`).join('')}</div>` : ''}</article>`).join('');
}
function renderAll(){ renderCloud(); renderStats(); renderPath(); renderOff(); renderSkills(); placeSeams(); }
$('#buildInfo').innerHTML = `build ${esc(B.sha)} · ${esc(B.date)}${B.repo ? ` · <a href="https://github.com/${esc(B.repo)}">source</a>` : ''}`;

/* =========================================================
   FICHE PROJET (projets liés calculés en C++)
   ========================================================= */
const det = $('#det');
function openDetail(id, push = true){
  const p = P.find(x => x.id === id); if (!p) return;
  st.all = true;
  const C = CAT[p.cat], rel = relatedOf(id);
  det.style.setProperty('--c', `var(${C.c})`);
  det.querySelectorAll('canvas.live').forEach(Live.dispose);
  const u = UI[L];
  const media = p.live ? `<canvas class="live" data-kind="${p.live}" aria-label="${esc(u.liveAria[p.live])}" role="img"></canvas><span class="lv"><i aria-hidden="true"></i>${u.liveBadge}</span>`
    : p.media ? `<video class="live" src="${p.media.v}" ${p.media.poster ? `poster="${p.media.poster}"` : ''} controls muted loop playsinline autoplay preload="metadata"></video>` : '';
  const ctl = p.live === 'sand' ? `<div class="lctl" role="group" aria-label="${u.liveMat}">${u.mats.map((m, i) => `<button type="button" data-mat="${m[0]}" aria-pressed="${i === 0}">${m[1]}</button>`).join('')}<button type="button" data-lreset>${u.liveReset}</button></div>`
    : p.live === 'post' ? `<div class="lctl" role="group" aria-label="${u.livePasses}">${u.passes.map((n, i) => `<label><input type="checkbox" data-pass="${i}" checked> ${n}</label>`).join('')}<label class="spl">${u.before} <input type="range" min="0" max="100" value="50" data-split aria-label="${u.before} / ${u.after}"> ${u.after}</label></div>` : '';
  det.innerHTML = `<button type="button" class="x" id="detX" aria-label="${UI[L].close}">×</button>
    <div class="cover${media ? ' has-live' : ''}"><span class="art">${B.covers[p.id]}</span>${media}<span class="cat">${esc(tx(C))}</span>${p.st ? `<span class="st">${esc(tx(ST[p.st]))}</span>` : ''}</div>
    ${p.live ? `<p class="lcap">${u.liveCap[p.live]}</p>${ctl}` : ''}
    <div class="db"><div class="muted">${esc(tx(p.ctx))}</div><h3 id="detT">${esc(tx(p.t))}</h3><p style="margin:0;font-size:17px">${esc(tx(p.d))}</p>
    ${p.tech.length ? `<div class="tags">${p.tech.map(chipHtml).join('')}</div>` : ''}
    ${p.url ? `<a href="${p.url}" style="font-weight:600">${UI[L].repo} ↗</a>` : ''}
    ${rel.length ? `<div class="rel"><h4>${UI[L].related} <span style="font-weight:400" class="${document.documentElement.classList.contains('seams') ? '' : 'muted'}">· ${UI[L].relatedBy}</span></h4><div>${rel.map(q => `<button type="button" data-open="${q.id}" style="--c:var(${CAT[q.cat].c})"><i aria-hidden="true"></i>${esc(tx(q.t))}</button>`).join('')}</div></div>` : ''}</div>`;
  if (!det.open) { try { det.showModal(); } catch(e) { det.setAttribute('open', ''); } }
  det.scrollTop = 0;
  const lc = det.querySelector('canvas.live');
  if (lc) {
    const sl = det.querySelector('[data-split]');
    const inst = Live.attach(lc, lc.dataset.kind, {interactive:true, big:true, onSplit:v => { if (sl) sl.value = Math.round(v * 100); }});
    if (!inst) det.querySelectorAll('.lcap,.lctl,.lv').forEach(e => e.remove());
    else {
      det.querySelectorAll('[data-mat]').forEach(b => b.addEventListener('click', () => { inst.set('mat', +b.dataset.mat); det.querySelectorAll('[data-mat]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
      det.querySelector('[data-lreset]')?.addEventListener('click', () => inst.set('reset'));
      det.querySelectorAll('[data-pass]').forEach(c => c.addEventListener('change', () => inst.set('pass', [+c.dataset.pass, c.checked])));
      sl?.addEventListener('input', () => inst.set('split', sl.value / 100));
    }
  }
  if (push && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
}
const closeDetail = () => { if (det.open) det.close(); };
det.addEventListener('close', () => { det.querySelectorAll('canvas.live').forEach(Live.dispose); det.querySelectorAll('video').forEach(v => v.pause()); if (P.some(p => '#' + p.id === location.hash)) history.replaceState(null, '', location.pathname + location.search); });
det.addEventListener('click', e => { if (e.target === det || e.target.id === 'detX') closeDetail(); });

/* =========================================================
   ACTIONS
   ========================================================= */
function setSel(id){ st.sel = (st.sel === id) ? null : id; if (st.sel) st.cat = 'all'; runFilter(); renderCloud(); renderPath(); renderSkills(); if (det.open) openDetail(location.hash.slice(1), false); setTimeout(placeSeams, 30); }
let toastT;
function toast(m){ const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); }
async function copyMail(){ try { await navigator.clipboard.writeText('ariel.amzallag2003@gmail.com'); toast(UI[L].copied); } catch(e) { toast(UI[L].copyFail); } }
const PDF = {fr:'cv/CV_Ariel_Amzallag_Developpeur_FR.pdf', en:'cv/CV_Ariel_Amzallag_Developer_EN.pdf'};
function setLang(l){
  L = l; st.lang = l; store.set('cv-lang', l);
  document.documentElement.lang = l; document.title = UI[l].title;
  document.querySelectorAll('[data-i]').forEach(el => { const v = UI[l][el.dataset.i]; if (typeof v === 'string') el.textContent = v; });
  document.querySelectorAll('[data-ih]').forEach(el => { el.innerHTML = UI[l][el.dataset.ih]; });
  $('.hero .lead').textContent = UI[l].profile;
  $('#cvPdf').href = PDF[l]; $('#cvPdf').hreflang = l;
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  $('#palIn').placeholder = UI[l].palPh; $('#pal').setAttribute('aria-label', UI[l].pal); $('#openPal').setAttribute('aria-label', UI[l].search); $('#sndBtn').setAttribute('aria-label', UI[l].sndLabel);
  syncSeamsBtn(); renderAll(); if (det.open) openDetail(location.hash.slice(1), false); if (shd.open) shRender();
}

/* =========================================================
   COULISSES : montre quelle techno fait tourner quel morceau de la page
   ========================================================= */
const seamsBox = $('#seams');
let seamsOn = false, seamsRaf = 0;
function placeSeams(){
  if (!seamsOn) { seamsBox.innerHTML = ''; return; }
  const sx = 0, sy = 0;
  seamsBox.innerHTML = SEAMS.map((s, i) => { const el = $(s.sel); if (!el) return ''; const r = el.getBoundingClientRect(); if (!r.width) return '';
    const cls = s.pos || ((r.left > innerWidth - 360 ? 'r ' : '') + (r.top < 24 ? 'b' : ''));
    return `<div data-s="${i}" class="${cls}" style="left:${r.left + sx - 4}px;top:${r.top + sy - 4}px;width:${r.width + 8}px;height:${r.height + 8}px"><span>${esc(tx(s))}</span></div>`; }).join('');
}
function syncSeamsBtn(){ document.querySelectorAll('.seamsBtn').forEach(b => b.textContent = seamsOn ? UI[L].seamsOff : UI[L].seamsOn); }
function setSeams(on){
  seamsOn = on; document.documentElement.classList.toggle('seams', on); syncSeamsBtn(); placeSeams();
  cancelAnimationFrame(seamsRaf);
  if (on) { let last = 0; const loop = t => { if (t - last > 400) { placeSeams(); last = t; } seamsRaf = requestAnimationFrame(loop); }; seamsRaf = requestAnimationFrame(loop); }
}
function showSeam(tech){
  const i = HERE[tech]; if (i == null) return;
  setSeams(true);
  const el = $(SEAMS[i].sel); if (!el) return;
  el.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'center'});
  setTimeout(() => { placeSeams(); const box = seamsBox.querySelector(`[data-s="${i}"]`); if (box) { box.classList.add('flash'); setTimeout(() => box.classList.remove('flash'), 1600); } }, reduce ? 50 : 650);
}
let seamsTick = 0;
const seamsSoon = () => { if (seamsOn && !seamsTick) seamsTick = requestAnimationFrame(() => { seamsTick = 0; placeSeams(); }); };
addEventListener('resize', seamsSoon);
addEventListener('scroll', seamsSoon, {passive:true});

/* =========================================================
   SONS SPATIALISÉS (Web Audio, HRTF) : désactivés par défaut
   ========================================================= */
let actx = null, sndOn = false, lastBlip = 0;
const sndBtn = $('#sndBtn');
function blip(el){
  if (!sndOn || !actx) return;
  const now = performance.now(); if (now - lastBlip < 70) return; lastBlip = now;
  const r = el.getBoundingClientRect(), x = ((r.left + r.width / 2) / innerWidth) * 2 - 1, y = 1 - ((r.top + r.height / 2) / innerHeight) * 2;
  const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
  const pan = new PannerNode(actx, {panningModel:'HRTF', distanceModel:'inverse', positionX:x * 3, positionY:y, positionZ:-1.2});
  o.type = 'sine'; o.frequency.setValueAtTime(520 + (1 - (r.top / innerHeight)) * 300, t);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .16);
  o.connect(g).connect(pan).connect(actx.destination); o.start(t); o.stop(t + .18);
}
sndBtn.addEventListener('click', async () => {
  try { actx = actx || new AudioContext(); await actx.resume(); sndOn = !sndOn; } catch(e) { sndOn = false; }
  sndBtn.setAttribute('aria-pressed', sndOn); $('#mSound').setAttribute('aria-pressed', sndOn); toast(sndOn ? UI[L].sndOn : UI[L].sndOff); if (sndOn) blip(sndBtn);
});
document.addEventListener('pointerover', e => { const el = e.target.closest('.card, .chip, .cloud button, .tabs button, .here'); if (el && !el.contains(e.relatedTarget)) blip(el); });

/* =========================================================
   SHADER DU BANDEAU (GLSL exécuté, HLSL en miroir, réglages façon ImGui)
   ========================================================= */
const FRAG = `precision highp float;
uniform vec2 res;    // taille du canvas
uniform float time;  // secondes
uniform vec2 mouse;  // curseur, en pixels
uniform float seed;  // graine du jour (WebAssembly)
uniform vec4 k;      // vitesse, déformation, filaments, lueur

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / res.y;
  vec2 m = mouse / res.y;
  float d = length(uv - m), t = time * k.x;
  // déformation du domaine : le bruit déforme le bruit
  vec2 q = vec2(fbm(uv * 1.6 + seed + t * 0.03), fbm(uv * 1.6 + vec2(5.2, 1.3) + seed - t * 0.025));
  vec2 w = uv * 2.0 + q * k.y + (uv - m) * 0.7 * exp(-d * 3.0);
  float f = fbm(w + t * 0.04);
  // filaments : lignes de niveau du champ, plus discrètes côté texte
  float fil = (smoothstep(0.018, 0.0, abs(f - 0.55)) * 0.9
            + smoothstep(0.04, 0.0, abs(fbm(w * 1.7) - 0.5)) * 0.35) * k.z;
  float side = mix(0.22, 0.75, smoothstep(0.1, 0.8, gl_FragCoord.x / res.x));
  vec3 deep = mix(vec3(0.02, 0.10, 0.09), vec3(0.05, 0.25, 0.23), f);
  vec3 teal = vec3(0.35, 0.85, 0.78), coral = vec3(1.0, 0.48, 0.36);
  vec3 col = deep + fil * side * mix(teal, coral, smoothstep(0.35, 0.0, d));
  col += coral * 0.16 * k.w * exp(-d * 6.0);
  gl_FragColor = vec4(col, 1.0);
}`;
const HLSL = `// Port HLSL du shader de fond (pixel shader, Shader Model 5)
cbuffer Params : register(b0) {
  float2 res;    // taille de la cible
  float  time;   // secondes
  float  seed;   // graine du jour
  float2 mouse;  // curseur, en pixels
  float2 pad;
  float4 k;      // vitesse, déformation, filaments, lueur
};

float hash(float2 p) { return frac(sin(dot(p, float2(127.1, 311.7))) * 43758.5453); }
float noise(float2 p) {
  float2 i = floor(p), f = frac(p);
  f = f * f * (3.0 - 2.0 * f);
  return lerp(lerp(hash(i), hash(i + float2(1, 0)), f.x),
              lerp(hash(i + float2(0, 1)), hash(i + 1.0), f.x), f.y);
}
float fbm(float2 p) {
  float v = 0.0, a = 0.5;
  [unroll] for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + float2(1.7, 9.2); a *= 0.5; }
  return v;
}
float4 main(float4 pos : SV_Position) : SV_Target {
  float2 frag = float2(pos.x, res.y - pos.y);          // origine en bas, comme en GLSL
  float2 uv = frag / res.y, m = mouse / res.y;
  float d = length(uv - m), t = time * k.x;
  float2 q = float2(fbm(uv * 1.6 + seed + t * 0.03), fbm(uv * 1.6 + float2(5.2, 1.3) + seed - t * 0.025));
  float2 w = uv * 2.0 + q * k.y + (uv - m) * 0.7 * exp(-d * 3.0);
  float f = fbm(w + t * 0.04);
  float fil = (smoothstep(0.018, 0.0, abs(f - 0.55)) * 0.9
            + smoothstep(0.04, 0.0, abs(fbm(w * 1.7) - 0.5)) * 0.35) * k.z;
  float side = lerp(0.22, 0.75, smoothstep(0.1, 0.8, frag.x / res.x));
  float3 deep = lerp(float3(0.02, 0.10, 0.09), float3(0.05, 0.25, 0.23), f);
  float3 teal = float3(0.35, 0.85, 0.78), coral = float3(1.0, 0.48, 0.36);
  float3 col = deep + fil * side * lerp(teal, coral, smoothstep(0.35, 0.0, d));
  col += coral * 0.16 * k.w * exp(-d * 6.0);
  return float4(col, 1.0);
}`;
const KDEF = [1, 2.2, 1, 1], K = KDEF.slice();
const fx = $('#fx');
let gl = null, U = {}, running = false, t0 = performance.now(), mx = -9999, my = -9999, seed = 0;
try {
  gl = fx.getContext('webgl', {antialias:false});
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  ['res','time','mouse','seed','k'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
} catch(e) { gl = null; }
const SCALE = .55;
function fxDraw(t){ if (!gl) return; gl.uniform2f(U.res, fx.width, fx.height); gl.uniform1f(U.time, t); gl.uniform2f(U.mouse, mx * SCALE, (fx.clientHeight - my) * SCALE); gl.uniform1f(U.seed, seed); gl.uniform4f(U.k, K[0], K[1], K[2], K[3]); gl.drawArrays(gl.TRIANGLES, 0, 3); }
const fxNow = () => reduce ? 12 : (performance.now() - t0) / 1000;
function fxSize(){ if (!gl) return; fx.width = Math.max(1, Math.round(fx.clientWidth * SCALE)); fx.height = Math.max(1, Math.round(fx.clientHeight * SCALE)); gl.viewport(0, 0, fx.width, fx.height); fxDraw(fxNow()); }
function fxStep(){ if (!running) return; fxDraw(fxNow()); requestAnimationFrame(fxStep); }
function fxRun(go){ if (go && !running && gl && !reduce) { running = true; requestAnimationFrame(fxStep); } else if (!go) running = false; }
if (gl) {
  const fxRo = new ResizeObserver(fxSize); fxRo.observe(fx);
  const fxIo = new IntersectionObserver(([e]) => fxRun(e.isIntersecting && !document.hidden)); fxIo.observe(fx);
  document.addEventListener('visibilitychange', () => fxRun(!document.hidden));
  $('.hero').addEventListener('pointermove', e => { const r = fx.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; if (reduce) fxDraw(12); });
  $('.hero').addEventListener('pointerleave', () => { mx = my = -9999; });
  // graine du jour : jours écoulés depuis 1970 en heure locale, brassés par le module en assembleur
  wasmReady.then(() => { const dd = new Date(); const day = Math.floor((Date.UTC(dd.getFullYear(), dd.getMonth(), dd.getDate())) / 864e5); seed = wDaily ? wDaily.seed(day) : 0; fxDraw(fxNow()); });
} else { $('#shaderBtn').hidden = true; }

const shd = $('#shd'); let shLang = 'glsl';
const IM = [['imSpeed',0,3,.05],['imWarp',0,4,.05],['imFil',0,2,.05],['imGlow',0,3,.05]];
function shRender(){
  $('#shCode').textContent = shLang === 'glsl' ? FRAG : HLSL;
  $('#shNote').textContent = shLang === 'glsl' ? UI[L].shGlsl : UI[L].shHlsl;
  document.querySelectorAll('[data-lang-sh]').forEach(b => b.setAttribute('aria-selected', b.dataset.langSh === shLang));
  $('#imBody').innerHTML = IM.map(([n,a,b,s], i) => `<div class="imrow"><input type="range" id="im${i}" min="${a}" max="${b}" step="${s}" value="${K[i]}" aria-label="${UI[L][n]}"><output for="im${i}">${UI[L][n]} ${K[i].toFixed(2)}</output></div>`).join('')
    + `<button type="button" id="imReset">${UI[L].imReset}</button>`;
}
function shOpen(){ shRender(); try { shd.showModal(); } catch(e) { shd.setAttribute('open', ''); } }
$('#shaderBtn').addEventListener('click', shOpen);
$('#shClose').addEventListener('click', () => shd.close());
shd.addEventListener('click', e => {
  if (e.target === shd) return shd.close();
  const tb = e.target.closest('[data-lang-sh]'); if (tb) { shLang = tb.dataset.langSh; shRender(); }
  if (e.target.id === 'imReset') { KDEF.forEach((v, i) => K[i] = v); shRender(); fxDraw(fxNow()); }
});
shd.addEventListener('input', e => { const m = /^im(\d)$/.exec(e.target.id); if (!m) return; const i = +m[1]; K[i] = +e.target.value; e.target.nextElementSibling.textContent = `${UI[L][IM[i][0]]} ${K[i].toFixed(2)}`; fxDraw(fxNow()); });
$('#shCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(shLang === 'glsl' ? FRAG : HLSL); toast(UI[L].shCopied); } catch(e) { toast(UI[L].copyFail); } });

/* =========================================================
   PALETTE DE COMMANDES (Ctrl K) : résultats classés par le module C
   ========================================================= */
const pal = $('#pal'), palIn = $('#palIn'), palList = $('#palList');
let items = [], cur = 0;
function palItems(){
  const u = UI[L];
  return [
    ...P.map(p => ({k:u.kProj, t:tx(p.t), s:tx(p.ctx) + ' ' + p.tech.map(tn).join(' ') + ' ' + tx(p.d), run:() => openDetail(p.id)})),
    ...Object.keys(B.stats.usage).map(id => ({k:u.kTech, t:tn(id), s:'', run:() => { st.sel = null; setSel(id); $('#projects').scrollIntoView(); }})),
    ...[['#projects',u.navProjects],['#path',u.navPath],['#skills',u.navSkills],['#offscreen',u.offTitle],['#contact',u.navContact]].map(([hh,t]) => ({k:u.kSec, t, s:'', run:() => $(hh).scrollIntoView()})),
    {k:u.kAct, t:u.actSeams, s:'coulisses seams comment how built', run:() => setSeams(!seamsOn)},
    {k:u.kAct, t:u.actTerm, s:'terminal console shell cli whoami', run:termOpen},
    {k:u.kAct, t:u.actShader, s:'shader glsl hlsl webgl imgui fond background', run:shOpen},
    {k:u.kAct, t:u.actSound, s:'son sound audio hrtf', run:() => sndBtn.click()},
    {k:u.kAct, t:u.actLang, s:'language langue english français', run:() => setLang(L === 'fr' ? 'en' : 'fr')},
    {k:u.kAct, t:u.actCopy, s:'email mail contact', run:copyMail},
    {k:u.kAct, t:u.actPdf, s:'pdf cv resume télécharger download imprimer print', run:() => $('#cvPdf').click()},
    ...(st.sel ? [{k:u.kAct, t:u.actClear, s:'filtre filter', run:() => setSel(st.sel)}] : [])
  ];
}
function palRender(){
  const q = norm(palIn.value.trim()), all = palItems();
  // le titre compte double : on score le titre seul, puis titre + description
  items = q ? all.map(i => [i, score(q, i.t) * 2 + score(q, i.t + ' ' + i.k + ' ' + i.s)]).filter(([,s]) => s > 0).sort((a,b) => b[1] - a[1]).map(([i]) => i) : all;
  cur = Math.min(cur, Math.max(items.length - 1, 0));
  palList.innerHTML = items.length ? items.map((i, n) => `<li role="option" id="o${n}" data-n="${n}" aria-selected="${n===cur}">${esc(i.t)}<small>${esc(i.k)}</small></li>`).join('') : `<li aria-disabled="true">${UI[L].none}</li>`;
  palIn.setAttribute('aria-activedescendant', items.length ? 'o' + cur : '');
  const a = palList.querySelector('[aria-selected=true]'); if (a) a.scrollIntoView({block:'nearest'});
}
function palOpen(){ cur = 0; palIn.value = ''; palRender(); try { pal.showModal(); } catch(e) { pal.setAttribute('open', ''); } palIn.focus(); }
function palRun(n){ const i = items[n]; if (!i) return; pal.close(); i.run(); }

/* =========================================================
   TERMINAL
   ========================================================= */
const term = $('#term'), tOut = $('#tOut'), tIn = $('#tIn');
const hist = []; let hi = 0;
const MAIL = '<a href="mailto:ariel.amzallag2003@gmail.com">ariel.amzallag2003@gmail.com</a>';
const CONT = `email    ${MAIL}\ngithub   <a href="https://github.com/arielamzallag2003-beep">github.com/arielamzallag2003-beep</a>\nlinkedin <a href="https://www.linkedin.com/in/ariel-amzallag-637710221/">linkedin.com/in/ariel-amzallag-637710221</a>`;
const TX = {
  fr:{hello:'nullsh-web · tapez <k>help</k> pour la liste des commandes.',help:[['help','cette aide'],['whoami','qui je suis'],['ls [rt|gfx|dev|res]','liste les projets'],['cat <projet>','fiche d’un projet'],['open <projet>','ouvre la fiche à l’écran'],['grep <techno>','projets qui utilisent une techno'],['sql <requête>','interroge la base SQLite du site'],['stack','technos par usage'],['seams','montre comment ce site est fait'],['contact','me joindre'],['lang fr|en','changer de langue'],['history','commandes tapées'],['clear','effacer'],['exit','fermer']],
      who:"Ariel Amzallag · développeur web, back-end et temps réel\nMastère RV et Jeux Vidéo, ESGI · Bachelor Développement Web, Efrei\nCherche une alternance dès janvier 2027 (3 sem. / 1 sem.).",
      nf:c=>`commande introuvable : ${c}. Essayez help.`,np:id=>`pas de projet « ${id} ». Essayez ls.`,nt:t=>`aucun projet avec « ${t} ».`,usage:u=>`usage : ${u}`,
      hire:`[sudo] accès accordé.\nBonne idée. Écrivez-moi : ${MAIL}`,sw:'langue : français.',nodb:'base SQLite pas encore chargée.',ro:'lecture seule : seules les requêtes SELECT sont permises.',rows:n=>`${n} ligne${n>1?'s':''}`,
      sqlHint:"tables : project(id, cat, ord), uses(project, tech)\nex. : sql SELECT tech, COUNT(*) AS n FROM uses GROUP BY tech ORDER BY n DESC LIMIT 5"},
  en:{hello:'nullsh-web · type <k>help</k> for the list of commands.',help:[['help','this help'],['whoami','who I am'],['ls [rt|gfx|dev|res]','list projects'],['cat <project>','project sheet'],['open <project>','open the sheet on screen'],['grep <tech>','projects using a technology'],['sql <query>','query the site’s SQLite database'],['stack','technologies by use'],['seams','show how this site is built'],['contact','reach me'],['lang fr|en','switch language'],['history','typed commands'],['clear','clear the screen'],['exit','close']],
      who:"Ariel Amzallag · web, back-end and real-time developer\nMaster's in VR & Games, ESGI · Bachelor's in Web Development, Efrei\nLooking for a work-study from January 2027 (3 weeks / 1 week).",
      nf:c=>`command not found: ${c}. Try help.`,np:id=>`no project “${id}”. Try ls.`,nt:t=>`no project using “${t}”.`,usage:u=>`usage: ${u}`,
      hire:`[sudo] access granted.\nGood call. Write to me: ${MAIL}`,sw:'language: English.',nodb:'SQLite database not loaded yet.',ro:'read-only: only SELECT queries are allowed.',rows:n=>`${n} row${n>1?'s':''}`,
      sqlHint:"tables: project(id, cat, ord), uses(project, tech)\ne.g.: sql SELECT tech, COUNT(*) AS n FROM uses GROUP BY tech ORDER BY n DESC LIMIT 5"}
};
function out(html, cls){ const d = document.createElement('div'); if (cls) d.className = cls; d.innerHTML = html; tOut.appendChild(d); tOut.scrollTop = tOut.scrollHeight; }
const findP = q => { const best = P.map(p => [p, score(norm(q), p.id + ' ' + tx(p.t))]).filter(([,s]) => s > 0).sort((a,b) => b[1] - a[1])[0]; return best && best[0]; };
const findT = q => { const n = norm(q); return Object.keys(T).find(id => id === n || norm(tn(id)) === n) || Object.keys(T).find(id => norm(tn(id)).includes(n)); };
const pad = (s, n) => s + ' '.repeat(Math.max(1, n - s.length));
const CMDS = {
  help(){ out(TX[L].help.map(([c,d]) => `<span class="k">${esc(pad(c, 22))}</span><span class="d">${esc(d)}</span>`).join('\n')); },
  aide(){ CMDS.help(); },
  whoami(){ out(esc(TX[L].who)); },
  ls(a){ const k = a[0]; if (k && !CAT[k]) return out(esc(TX[L].usage('ls [rt|gfx|dev|res]')), 'e');
    out(P.filter(p => !k || p.cat === k).map(p => `<span class="k">${esc(pad(p.id, 18))}</span>${esc(tx(p.t))}${p.st ? ` <span class="d">(${esc(tx(ST[p.st]))})</span>` : ''}`).join('\n')); },
  cat(a){ if (!a[0]) return out(esc(TX[L].usage('cat <projet>')), 'e'); const p = findP(a.join(' ')); if (!p) return out(esc(TX[L].np(a[0])), 'e');
    out(`<span class="c"># ${esc(tx(p.t))}</span>  <span class="d">${esc(tx(p.ctx))}</span>\n${esc(tx(p.d))}${p.tech.length ? `\n<span class="d">stack:</span> ${p.tech.map(t => `<span class="k">${esc(tn(t))}</span>`).join(', ')}` : ''}${p.url ? `\n<a href="${p.url}">${esc(p.url)}</a>` : ''}`); },
  open(a){ const p = a[0] && findP(a.join(' ')); if (!p) return out(esc(TX[L].np(a[0] || '')), 'e'); term.close(); openDetail(p.id); },
  grep(a){ if (!a[0]) return out(esc(TX[L].usage('grep <techno>')), 'e'); const t = findT(a.join(' ')); const list = t ? P.filter(p => p.tech.includes(t)) : [];
    if (!list.length) return out(esc(TX[L].nt(a.join(' '))), 'e');
    out(list.map(p => `<span class="k">${esc(pad(p.id, 18))}</span>${esc(tx(p.t))}`).join('\n')); st.sel = null; setSel(t); },
  sql(a){ if (!db) return out(esc(TX[L].nodb), 'e'); const q = a.join(' ').trim();
    if (!q) return out(esc(TX[L].sqlHint), 'd');
    if (!/^select\b/i.test(q) || /;\s*\S/.test(q)) return out(esc(TX[L].ro), 'e');
    try { const r = db.exec(q); if (!r.length) return out(esc(TX[L].rows(0)), 'd');
      const {columns, values} = r[0], w = columns.map((c, i) => Math.min(28, Math.max(c.length, ...values.map(v => String(v[i]).length))));
      const line = v => v.map((x, i) => pad(String(x).slice(0, 28), w[i] + 2)).join('');
      out(`<span class="k">${esc(line(columns))}</span>\n${esc(values.slice(0, 40).map(line).join('\n'))}\n<span class="d">${esc(TX[L].rows(values.length))}</span>`);
    } catch(e) { out(esc(String(e.message || e)), 'e'); } },
  stack(){ const ids = Object.keys(B.stats.usage).sort((a,b) => usage(b) - usage(a)), m = usage(ids[0]);
    out(ids.map(id => `${esc(pad(tn(id), 20))}<span class="k">${'█'.repeat(Math.round(usage(id) / m * 16))}</span> <span class="d">${usage(id)}</span>`).join('\n')); },
  seams(){ term.close(); setSeams(!seamsOn); },
  contact(){ out(CONT + `\nrqth     ${esc(UI[L].rqthT)}`); },
  lang(a){ if (a[0] !== 'fr' && a[0] !== 'en') return out(esc(TX[L].usage('lang fr|en')), 'e'); setLang(a[0]); out(esc(TX[L].sw), 'd'); },
  history(){ out(hist.map((x, i) => `<span class="d">${String(i + 1).padStart(3)}</span>  ${esc(x)}`).join('\n') || ' '); },
  clear(){ tOut.innerHTML = ''; },
  exit(){ term.close(); },
  sudo(){ out(TX[L].hire); },
  echo(a){ out(esc(a.join(' '))); },
  date(){ out(esc(new Date().toLocaleString(L === 'fr' ? 'fr-FR' : 'en-GB'))); }
};
function run(line){
  out(`<span class="c">ariel@portfolio:~$</span> ${esc(line)}`);
  const [c, ...a] = line.trim().split(/\s+/); if (!c) return;
  hist.push(line.trim()); hi = hist.length;
  const f = CMDS[c.toLowerCase()]; f ? f(a) : out(esc(TX[L].nf(c)), 'e');
}
function termOpen(){ if (!tOut.childElementCount) out(TX[L].hello.replace(/<k>(.*?)<\/k>/g, '<span class="k">$1</span>'), 'd'); try { term.showModal(); } catch(e) { term.setAttribute('open', ''); } tIn.focus(); }
$('#tForm').addEventListener('submit', e => { e.preventDefault(); const v = tIn.value; tIn.value = ''; run(v); });
tIn.addEventListener('keydown', e => {
  if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) tIn.value = hist[--hi]; }
  else if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(hi + 1, hist.length); tIn.value = hist[hi] || ''; }
  else if (e.key === 'Tab') { e.preventDefault(); const parts = tIn.value.split(' ');
    const pool = parts.length === 1 ? Object.keys(CMDS) : ['cat','open'].includes(parts[0]) ? P.map(p => p.id) : parts[0] === 'ls' ? Object.keys(CAT) : parts[0] === 'lang' ? ['fr','en'] : parts[0] === 'grep' ? Object.keys(B.stats.usage).map(id => tn(id).toLowerCase().split(' ')[0]) : [];
    const last = parts[parts.length - 1].toLowerCase(), m = pool.filter(x => x.startsWith(last));
    if (m.length === 1) { parts[parts.length - 1] = m[0]; tIn.value = parts.join(' ') + ' '; } else if (m.length > 1) out(esc(m.join('  ')), 'd'); }
});
$('#termX').addEventListener('click', () => term.close());
$('#openTerm').addEventListener('click', termOpen);
term.addEventListener('click', e => { if (e.target === term) term.close(); });

/* =========================================================
   MENU MOBILE
   ========================================================= */
const menu = $('#menu');
$('#menuBtn').addEventListener('click', () => { try { menu.showModal(); } catch(e) { menu.setAttribute('open', ''); } });
$('#menuX').addEventListener('click', () => menu.close());
menu.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  if (link) { e.preventDefault(); menu.close(); const t = $(link.getAttribute('href')); setTimeout(() => t && t.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'}), 30); return; }
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act;
  if (act === 'sound') { sndBtn.click(); return; }
  menu.close();
  if (act === 'term') termOpen(); else if (act === 'seams') setSeams(!seamsOn); else if (act === 'shader') shOpen();
});
addEventListener('resize', () => { if (menu.open && innerWidth > 860) menu.close(); });
$('#cloudMore').addEventListener('click', () => { $('#cloud').classList.toggle('all'); renderCloud(); });

/* =========================================================
   ÉVÉNEMENTS
   ========================================================= */
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); openDetail(o.dataset.open); return; }
  const hr = e.target.closest('[data-here]'); if (hr) { showSeam(hr.dataset.here); return; }
  if (e.target.closest('[data-seams]')) { setSeams(!seamsOn); return; }
  const t = e.target.closest('[data-t]'); if (t) { setSel(t.dataset.t); if (t.closest('.cloud') || t.closest('.meter')) $('#projects').scrollIntoView(); return; }
  const c = e.target.closest('[data-cat]'); if (c) { st.cat = c.dataset.cat; st.sel = null; runFilter(); renderCloud(); renderSkills(); setTimeout(placeSeams, 30); return; }
  if (e.target.closest('#clearF')) { setSel(st.sel); return; }
  const lb = e.target.closest('.lang button'); if (lb) setLang(lb.dataset.lang);
});
$('#copyMail').addEventListener('click', copyMail);
$('#openPal').addEventListener('click', palOpen);
document.addEventListener('keydown', e => {
  const typing = /input|textarea/i.test(document.activeElement.tagName);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.open ? pal.close() : palOpen(); }
  else if ((e.key === '`' || e.key === '²') && !typing) { e.preventDefault(); term.open ? term.close() : termOpen(); }
  else if (e.key === '/' && !pal.open && !det.open && !typing) { e.preventDefault(); palOpen(); }
  else if (e.key === 'Escape' && seamsOn && !pal.open && !det.open && !term.open && !shd.open) setSeams(false);
});
palIn.addEventListener('input', () => { cur = 0; palRender(); });
palIn.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); cur = Math.min(cur + 1, items.length - 1); palRender(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); cur = Math.max(cur - 1, 0); palRender(); }
  else if (e.key === 'Enter') { e.preventDefault(); palRun(cur); }
  else if (e.key === 'Escape') { e.preventDefault(); pal.close(); }
});
palList.addEventListener('click', e => { const li = e.target.closest('li[data-n]'); if (li) palRun(+li.dataset.n); });
pal.addEventListener('click', e => { if (e.target === pal) pal.close(); });
addEventListener('hashchange', () => { const id = location.hash.slice(1); if (P.some(p => p.id === id)) openDetail(id, false); else closeDetail(); });
const navIo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll('nav .links a').forEach(a => a.classList.toggle('cur', a.getAttribute('href') === '#' + e.target.id)); }), {rootMargin:'-45% 0px -50% 0px'});
['projects','path','skills','contact'].forEach(id => navIo.observe(document.getElementById(id)));

/* =========================================================
   DÉMARRAGE : ?lang=, puis choix mémorisé, puis langue du navigateur
   ========================================================= */
let start = null;
try { start = new URLSearchParams(location.search).get('lang'); } catch(e) {}
start = start || store.get('cv-lang') || ((navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en');
runFilter();
setLang(start === 'en' ? 'en' : 'fr');
const h0 = location.hash.slice(1); if (P.some(p => p.id === h0)) wasmReady.then(() => openDetail(h0, false));
}
