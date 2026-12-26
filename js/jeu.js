/* Vu à 23 h 47 : moteur du jeu. L'histoire est dans histoire.js, le son dans son.js. */
{
const $ = s => document.querySelector(s), tel = $('#tel'), vue = $('#vue'), dodo = ms => new Promise(r => setTimeout(r, ms * (window.VITE || 1)));
const CLE = 'vu2347', DEP = 21 * 60 + 8;
const neuf = () => ({ v: 1, p: 'basile', min: 0, f: {}, vus: {}, pens: {}, ind: {}, fin: null, reg: { musique: true, sons: true } });
let st = neuf(), pile = [], fins = [], feuille = false;
try { fins = JSON.parse(localStorage.getItem(CLE + '-fins')) || []; } catch (e) {}
const sauve = () => { try { localStorage.setItem(CLE, JSON.stringify(st)); } catch (e) {} };
const charge = () => { try { const s = JSON.parse(localStorage.getItem(CLE)); return s && s.v === 1 && s.f.tel ? s : null; } catch (e) { return null; } };

/* ---- Espaces insécables devant ? ! : ; » ---- */
const insec = n => { if (n.nodeType === 3) { const t = n.nodeValue, u = t.replace(/ ([?!:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) h (?=\d)/g, '$1\u00a0h\u00a0'); if (u !== t) n.nodeValue = u; } else for (const e of n.childNodes) insec(e); };
insec(document.body); const typo = new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(insec))); typo.observe(document.body, { childList: true, subtree: true });

/* ---- Dates ---- */
const J = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'], M = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const dd = s => new Date(+s.slice(0, 4), s.slice(5, 7) - 1, +s.slice(8, 10));
const jourl = s => { const d = dd(s); return `${J[d.getDay()]} ${d.getDate() === 1 ? '1er' : d.getDate()} ${M[d.getMonth()]} ${d.getFullYear()}`; };
const jourc = s => { const d = dd(s); return s.startsWith('2026-11-14') ? h(s) : `${d.getDate()} ${M[d.getMonth()].slice(0, 4).replace('sept', 'sept').replace('nove', 'nov').replace('octo', 'oct').replace('déce', 'déc').replace('janv', 'janv').replace('févr', 'févr')} ${s.startsWith('2026') ? '' : d.getFullYear()}`.trim(); };
const h = s => `${+s.slice(11, 13)} h ${s.slice(14, 16)}`;
const heure = () => { const m = st.fin ? st.fin.min : Math.min(DEP + st.min, 23 * 60 + 39); return [m / 60 | 0, String(m % 60).padStart(2, '0')]; };
const hh = () => heure().join(' h ');
const batterie = () => st.fin ? 4 : Math.max(5, Math.round(41 - st.min * .24));

/* ---- Icônes ---- */
const I = { msg:'<path d="M4 5h16v11H11l-5 4v-4H4z"/>', tel:'<path d="M6 3h4l1 5-2.500 1.500a12 12 0 0 0 6 6L16 13l5 1v4c0 2-1 3-3 3A15 15 0 0 1 3 6c0-2 1-3 3-3z"/>', photo:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 16l5-5 5 5 3-3 5 4"/>', note:'<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7"/>', mail:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 7 9-7"/>', cal:'<rect x="4" y="5" width="16" height="16" rx="1"/><path d="M4 10h16M8 3v4M16 3v4"/>', demo:'<path d="M4 12v0M8 8v8M12 4v16M16 9v6M20 12v0"/>', regl:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', arch:'<path d="M3 4h18v5H3zM5 9v11h14V9M10 13h4"/>', forum:'<path d="M3 4h12v8H8l-3 3v-3H3zM18 9h3v8h-2v3l-3-3h-6v-2"/>', arbre:'<path d="M12 21v-9M12 16l4-3M12 14l-3-2"/><circle cx="12" cy="8" r="6"/>', dict:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', cadenas:'<rect x="5" y="11" width="14" height="9" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', del:'<path d="M11 14c-5-3-5-10 1-10s6 8 0 10c-6 3-8 9-3 9.500s6-6 9-11"/>', lire:'<path d="M8 5v14l11-7z"/>', pause:'<path d="M7 5h4v14H7zM14 5h4v14h-4z"/>' };
const ic = (n, c = '') => `<svg viewBox="0 0 24 24" class="${c}" aria-hidden="true">${I[n]}</svg>`;
const rond = f => `<span class="rond" style="background:${f.col}">${f.ini}</span>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* ---- Pensées ---- */
let filePens = [], pensT;
function pense(k, force) { if (!H.pensees[k] || (st.pens[k] && !force)) return; st.pens[k] = 1; sauve(); filePens.push(H.pensees[k]); if ($('#pensee').hidden) suivPens(); }
function suivPens() { clearTimeout(pensT); const t = filePens.shift(), e = $('#pensee'); if (!t) { e.hidden = true; return; } e.hidden = true; void e.offsetWidth; e.textContent = t; e.hidden = false; pensT = setTimeout(suivPens, 4200 + t.length * 55); }
$('#pensee').onclick = suivPens;

/* ---- Progression ---- */
const AV = { tel:3, mail:15, deces:14, j:15, archive:22, isma:12, famille:14, carnet:20, demos:16, memo:9 };
function flag(k) { if (st.f[k]) return false; st.f[k] = 1; st.min += AV[k] || 0; $('#nav [data-a=point]').classList.add('neuf'); sauve(); barre(); ambiance(); return true; }
function vu(k) { if (!st.vus[k]) { st.vus[k] = 1; sauve(); } }
function ambiance() {
  if (st.fin) { Son.musique('dernier'); Son.pluie(.35); return; }
  if (!st.f.tel) { Son.musique('quai'); Son.pluie(.6); return; }
  Son.pluie(st.p === 'j' ? .12 : .16); Son.musique(st.f.deces ? (st.p === 'j' || !st.f.carnet ? 'margelle' : 'quai') : 'lisbonne');
}
function barre() { const [a, b] = heure(), n = batterie(); $('#barre').innerHTML = `<span>${a}:${b}</span><span class="${n < 15 ? 'faible' : ''}">${n} %<i><b style="width:${n}%"></b></i></span>`; }

/* ---- Navigation ---- */
function va(nom, arg, remplace) { feuille = false; const y = vue.scrollTop; if (pile.length) pile[pile.length - 1].y = y; if (remplace) pile.pop(); pile.push({ nom, arg }); dessine(); }
function retour() { if (feuille) { feuille = false; dessine(); return; } if (!st.f.tel) return; if (pile.length > 1) { const q = pile.pop(); quitte(q); dessine(true); } }
function accueil() { if (!st.f.tel) return; const q = pile[pile.length - 1]; pile = [{ nom: 'accueil' }]; feuille = false; if (q) quitte(q); dessine(); }
function quitte(q) { if (q.nom === 'fil' && q.arg === 'maman') pense('maman'); if (q.nom === 'photo' && ['tram', 'toits', 'studio'].includes(q.arg)) pense('lisbonne'); if (q.nom === 'telephone') pense('appels'); if (q.nom === 'note' && q.arg === 0 && st.p === 'j') pense('rendre'); if (q.nom === 'archive') pense('archive'); if (q.nom === 'bloque') pense('isma'); if (q.nom === 'carnet') pense('carnet'); if (q.nom === 'mail' && q.arg === 'deces') pense('deces'); verifFin(); }
function dessine(garde) {
  const q = pile[pile.length - 1]; if (!V[q.nom]) return accueil();
  if (Son.enCours) Son.stop(); minut(null);
  tel.dataset.p = st.p; tel.classList.toggle('accueil', q.nom === 'accueil'); tel.classList.toggle('verrou', q.nom === 'ecran');
  $('.feuille')?.remove(); $('.boite')?.remove();
  vue.innerHTML = V[q.nom](q.arg); vue.scrollTop = garde && q.y || 0; barre(); A[q.nom]?.(q.arg, garde);
  $('#pensee').className = ['fil', 'archive'].includes(q.nom) ? 'h' : ''; $('#nav').style.visibility = st.f.tel ? '' : 'hidden';
}
const tete = (t, s = '', g = '') => `<div class="tete">${g}<h2>${t}${s ? `<small>${s}</small>` : ''}</h2></div>`;

/* ---- Messages ---- */
function parse(txt) { const r = []; let d = ''; for (const l of txt.split('\n')) { if (!l) continue; const c = l[0], t = l.slice(2); if (c === '@') { d = l.slice(1); r.push({ d }); } else if (c === '#') r.push({ s: t }); else if (c === '^') r.push({ lu: t }); else { const o = { w: c === '>' ? 'm' : 'c', at: d }; let x = t; const im = x.match(/^!\[(\w+)\] ?/); if (im) { o.img = im[1]; x = x.slice(im[0].length); } const g = x.match(/^(\S+) \| /); if (g) { o.nom = g[1]; x = x.slice(g[0].length); } o.t = x; r.push(o); } } return r; }
const bulle = o => o.d ? `<time data-d="${o.d}">${jourl(o.d)}, ${h(o.d)}</time>` : o.s ? `<div class="sys">${o.s}</div>` : o.lu ? `<div class="grand">${o.lu}</div>` : `<div class="b ${o.w === 'm' ? 'm' : ''}">${o.nom ? `<small>${o.nom}</small>` : ''}${o.img ? `<img src="photos/${o.img}.jpg" alt="Photo jointe" data-img="${o.img}">` : ''}${esc(o.t)}</div>`;
const filHtml = l => l.map(bulle).join('');
function dernier(f) { const l = parse(f.txt + (f.bloque && st.f.isma ? f.bloque : '')); const x = l.filter(o => o.w).pop(), d = l.filter(o => o.d).pop(); return { d: d.d, t: (x.w === 'm' ? 'Vous : ' : '') + x.t }; }
const FINS = ['maman', 'maud', 'judith'];
const contact = k => k === 'judith' ? H.judith : H.fils[k];

/* ---- Vues ---- */
const V = {
ecran() { const [a, b] = heure(); return `<div class="verrou"><div class="horloge">${a}:${b}</div><div class="jour">samedi 14 novembre</div>
  <div class="nl"><div><b>Maman <small>20:55</small></b>Bonne nuit, mon Basile. Je n’oublie pas tout, tu sais.</div><div><b>Maud <small>20:31</small></b>valise bouclée. je viens quand même. si t’es pas à l’arrivée…</div><div><b>Agenda <small>aujourd’hui</small></b>Rendre.</div></div>
  <div style="flex:1"></div>${pave()}<div style="display:flex;justify-content:space-between"><button class="lien" data-a="urgence">Urgence</button><button class="lien" data-a="indice" data-v="tel">Un indice</button></div><div id="ind"></div></div>`; },
urgence() { return tete('Fiche d’urgence') + `<div class="texte"><h3>Basile Jouve</h3>Né le 3 août 1996
Groupe O+
Allergie : pénicilline
Contact en cas d’urgence : Judith (sœur)<hr><span class="d">Cette fiche se consulte sans code.</span></div><p style="text-align:center"><button class="lien" data-a="retourverrou">Revenir au code</button></p>`; },
accueil() { const [a, b] = heure(), j = st.p === 'j', f = st.f, nb = (k, n) => st.vus[k] ? 0 : n;
  const L = j ? [['journal','Journal','note','',f.journal ? 0 : H.journal.length > 0 && !st.vus['note0'] ? 1 : 0],['dictaphone','Dictaphone','dict'],['jmails','Courrier','mail','',nb('mail-fanny',1) + nb('mail-edition',1)],['forum','Entre aidants','forum'],['famille','Les Tilleuls','arbre'],['archive','Archive','arch'],['jphotos','Photos','photo'],['jreglages','Réglages','regl']]
   : [['messages','Messages','msg','#f05a3c',st.fin ? FINS.filter(k => !st.fin[k].rep).length : nb('fil-maman',1) + nb('fil-maud',1) + (f.isma ? nb('bloque',1) : 0)],['telephone','Téléphone','tel','#2f7a6d',nb('voix-v-maud',1)],['photos','Photos','photo','#b8892b'],['notes','Notes','note','#6d4a40'],['courrier','Courrier','mail','#1f4a6b',f.mail ? nb('mail-deces',1) : 1],['agenda','Agenda','cal','#c94a57'],['demos','Démos','demo','#143d46'],['reglages','Réglages','regl','#55676b']];
  return `<div class="maison"><button class="session" data-a="${st.fin ? '' : 'sessions'}">${j ? `<span class="rond" style="background:#fff;border:1.5px solid">${ic('del')}</span>J.` : `<span class="rond" style="background:#f05a3c">Bz</span>Basile`}</button><div class="horloge">${a}:${b}</div><div class="jour">samedi 14 novembre</div>
  <div class="apps">${L.map(x => `<button data-va="${x[0]}"><span style="background:${x[3] || ''}">${ic(x[2])}</span>${x[1]}${x[4] ? `<em>${x[4]}</em>` : ''}</button>`).join('')}</div>${st.fin && st.fin.pret ? `<button class="poser" data-a="poser">Reposer le téléphone</button>` : ''}</div>`; },
messages() { const ks = Object.keys(H.fils); let L = ks.map(k => { const f = H.fils[k]; let { d, t } = dernier(f); if (st.fin && FINS.includes(k)) { const q = st.fin[k].l.filter(o => o.w).pop(); if (q) { d = '2026-11-14 23:99'; t = (q.w === 'm' ? 'Vous : ' : '') + q.t; } } return { k, f, d, t, n: k === 'isma' ? st.f.isma && !st.vus.bloque : ['maman', 'maud'].includes(k) && !st.vus['fil-' + k] }; });
  if (st.fin) { const q = st.fin.judith.l.filter(o => o.w).pop(); L.push({ k: 'judith', f: H.judith, d: '2026-11-14 23:98', t: q ? (q.w === 'm' ? 'Vous : ' : '') + q.t : 'c pour maman' }); }
  L.sort((a, b) => a.d < b.d ? 1 : -1);
  return tete('Messages') + '<div class="liste">' + L.map(x => `<button class="ligne ${x.n || st.fin && FINS.includes(x.k) && !st.fin[x.k].rep ? 'neuf' : ''}" data-va="fil" data-g="${x.k}">${rond(x.f)}<div><b>${x.f.nom}<small>${x.d.includes(':9') ? 'maintenant' : jourc(x.d)}</small></b><p>${esc(x.t)}</p></div></button>`).join('') + '</div>' + (st.fin ? '' : `<p class="gris">Une conversation a été archivée depuis une autre session.${st.f.isma ? '' : ' Un contact est bloqué.'}</p>`); },
fil(k) { const f = contact(k); let l = parse(f.txt); if (k === 'isma') l = l.concat(st.f.isma ? [{ s: 'Contact débloqué. 17 messages reçus pendant le blocage.' }, ...parse(f.bloque)] : [{ s: 'Vous avez bloqué ce contact le 20 janvier 2026. Débloquer : session de J.' }]);
  const fin = st.fin && FINS.includes(k); return tete(f.nom, k === 'groupe' ? 'Isma, Cléo, vous' : '', rond(f)) + `<div class="fil">${l.length > 14 ? '<button class="haut" data-a="debut">Aller au début de la conversation</button>' : ''}${filHtml(l)}<div id="suite" style="display:contents">${fin ? suite(k) : ''}</div></div><div class="compo" id="compo">${fin ? compo(k) : '<button class="faux" data-a="pasencore">Écrire un message</button>'}</div>`; },
telephone() { const L = { sort: 'Appel sortant', entr: 'Appel reçu', manque: 'Appel manqué' }; return tete('Téléphone') + `<p class="mois">Répondeur</p>${['v-maud', 'v-maman'].map(lecteur).join('')}${lecteur('v-repondeur')}<p class="mois">Journal des appels</p>` + H.appels.map((a, i) => (i === 3 ? '<p class="gris">Aucun appel entre le 15 novembre 2025 et le 9 novembre 2026.</p>' : '') + `<div class="ligne">${rond(a[0] === 'Judith' ? H.judith : Object.values(H.fils).find(f => f.nom === a[0]))}<div><b>${a[0]}<small>${jourl(a[2]).replace(/^\S+ /, '')}</small></b><p>${L[a[1]]}, ${h(a[2])}${a[3] ? ', ' + a[3] : ''}</p></div></div>`).join(''); },
photos() { const g = l => l.map(k => `<button data-va="photo" data-g="${k}"><img src="photos/${k}.jpg" alt="${H.photos[k][2] || H.photos[k][1] || 'Photo'}" loading="lazy"></button>`).join(''); const A2 = H.albums.basile; return tete('Photos') + `<div class="grille"><h3>Lisbonne</h3>${g(A2.slice(0, 3))}<h3>Avant</h3>${g(A2.slice(3))}</div>`; },
jphotos() { return tete('Photos') + `<div class="grille"><h3>2026</h3>${H.albums.j.map(k => `<button data-va="photo" data-g="${k}"><img src="photos/${k}.jpg" alt="${H.photos[k][2]}"></button>`).join('')}</div>`; },
photo(k) { const p = H.photos[k]; return `<div class="photo"><div class="z"><img src="photos/${k}.jpg" alt="${p[2] || 'Photo'}" data-a="zoom"></div><div>${p[2] ? `<b>${p[2]}</b>` : ''}<p>${jourl(p[0])}, ${h(p[0])}</p><p>${p[3]}</p></div></div>`; },
notes() { return tete('Notes') + H.notes.map((n, i) => `<button class="ligne" data-va="note" data-g="${i}"><div><b>${n[0]}<small>${jourc(n[1])}</small></b><p>${esc(n[2].split('\n')[0])}</p></div></button>`).join(''); },
journal() { return tete('Journal', 'Écrit ici plutôt que chez moi.') + H.journal.map((n, i) => `<button class="ligne ${i === 0 && !st.vus.note0 ? 'neuf' : ''}" data-va="note" data-g="${i}"><div><b>${n[0]}<small>${jourc(n[1])}</small></b><p>${n[2].replace(/<[^>]+>/g, '').split('\n')[0]}</p></div></button>`).join(''); },
note(i) { const n = (st.p === 'j' ? H.journal : H.notes)[i]; return tete(n[0], `${jourl(n[1])}, ${h(n[1])}`) + `<div class="texte">${n[2]}</div>`; },
courrier() { return st.f.mail ? tete('Courrier', 'basile.jouve') + mliste(H.mails) : serrure('mail'); },
jmails() { return tete('Courrier', 'judith.jouve') + mliste(H.jmails); },
mail(id) { const m = [...H.mails, ...H.jmails].find(x => x.id === id); return tete(m.ob) + `<div class="texte"><div class="d">${m.de}<br>${jourl(m.dt)}, ${h(m.dt)}</div>${m.tx}</div>`; },
agenda() { let c = ''; return tete('Agenda') + H.agenda.map(a => { const d = dd(a[0]), m = `${M[d.getMonth()]} ${d.getFullYear()}`, t = m !== c ? `<p class="mois">${m}</p>` : ''; c = m; return t + `<div class="jr ${a[0] === '2026-11-14' ? 'p' : ''}"><b>${J[d.getDay()]} ${d.getDate()}</b><span>${a[1]}</span></div>`; }).join(''); },
demos() { if (!st.f.demos) return serrure('demos'); const pret = st.f.isma || st.vus.note1; return tete('Démos', 'enregistrées par basile') + (pret ? lecteur('v-basile') : `<div class="recup"><b>pour juju</b><br>Enregistrement interrompu le 15 novembre 2025. Récupération du fichier en cours, 61 %.<div><i></i></div></div>`) + ['mon-tour', 'lisbonne', 'quai', 'voieb'].map(lecteur).join(''); },
reglages() { return tete('Réglages') + `<div class="regl"><h3>Sessions</h3><div class="case">Basile<span>en cours</span></div>${st.fin ? '' : `<button class="case" data-a="sessionj"><span>J.<br><small style="color:var(--doux)">Administrateur depuis le 20 janvier 2026</small></span><u>${st.f.j ? 'Ouvrir' : 'Se connecter'}</u></button>`}<h3>Confidentialité</h3><div class="case">Contacts bloqués<span>${st.f.isma ? 0 : 1}</span></div><div class="gris" style="padding:0">Modifiable depuis la session de l’administrateur.</div>${sonHtml()}<h3>Appareil</h3>${st.fin ? '<button class="case danger" data-a="effacer">Effacer le contenu du téléphone</button>' : ''}<div class="case">Ligne<span>active</span></div><div class="case">Dernière position<span>D 17, Saint-Orvan</span></div></div>`; },
jreglages() { return tete('Réglages') + `<div class="regl"><h3>Sessions</h3><button class="case" data-a="sessionb">Basile<u>Ouvrir</u></button><div class="case">J.<span>en cours</span></div><h3>Contacts bloqués</h3>${st.f.isma ? '<div class="case">Aucun</div><button class="case" data-a="lireisma">Ismaël a laissé 17 messages<u>Lire</u></button>' : '<button class="case" data-a="debloque"><span>Ismaël<br><small style="color:var(--doux)">Bloqué le 20 janvier 2026</small></span><u>Débloquer</u></button>'}${sonHtml()}</div>`; },
connexion() { return serrure('j'); },
forum() { return tete('Entre aidants', 'Le forum des proches') + `<p class="mois" style="font-size:20px;line-height:1.25">${H.forum.titre}</p>` + H.forum.msgs.map(m => `<div class="msgf ${m[3] ? 'a' : ''}"><b>${m[0]}${m[3] ? ' (vous)' : ''} <small>${jourc(m[1])}, ${h(m[1])}</small></b>${m[2]}</div>`).join(''); },
dictaphone() { return tete('Dictaphone') + lecteur('v-judith2') + lecteur('v-judith1'); },
archive() { if (!st.f.archive) return serrure('archive'); return tete('Judith', 'Archivée depuis la session de J.', rond(H.judith)) + `<div class="fil">${filHtml(parse(H.judith.txt))}</div>`; },
famille() { if (!st.f.famille) return serrure('famille'); return tete('Les Tilleuls', 'Mme Odile Jouve, chambre 27') + `<div class="regl"><h3>Documents</h3><button class="case" data-va="carnet"><span>Carnet (photos)<br><small style="color:var(--doux)">Ajouté le 12 novembre par Fanny D.</small></span><u>${st.f.carnet ? 'Lire' : 'Verrouillé'}</u></button></div><p class="mois">Journal de vie</p>` + H.vie.map(v => `<div class="msgf"><b>${v[1]} <small>${jourl(v[0])}</small></b>${v[2]}</div>`).join(''); },
carnet() { if (!st.f.carnet) return serrure('carnet'); return tete('Carnet', 'Odile Jouve, née Sarrazin') + H.carnet.map(p => `<div class="page">${p}</div>`).join(''); },
};
const mliste = l => l.map(m => `<button class="ligne ${m.neuf && !st.vus['mail-' + m.id] ? 'neuf' : ''}" data-va="mail" data-g="${m.id}"><div><b>${m.de}<small>${jourc(m.dt)}</small></b><p>${m.ob}</p></div></button>`).join('');
const sonHtml = () => `<h3>Son du jeu</h3><button class="case" data-a="musique">Musique et pluie<u>${st.reg.musique ? 'Oui' : 'Non'}</u></button><button class="case" data-a="sons">Bruits du téléphone<u>${st.reg.sons ? 'Oui' : 'Non'}</u></button>`;

/* ---- Après affichage ---- */
const A = {
 ecran() { entrees('tel'); },
 connexion: () => entrees('j'), courrier: () => st.f.mail || entrees('mail'), archive() { if (!st.f.archive) entrees('archive'); else vue.scrollTop = 1e6; }, famille: () => st.f.famille || entrees('famille'), carnet: () => st.f.carnet || entrees('carnet'), demos: () => st.f.demos || entrees('demos'),
 fil(k, garde) { if (!garde) vue.scrollTop = 1e6; vu('fil-' + k); if (k === 'isma' && st.f.isma) { vu('bloque'); const c = pile[pile.length - 1]; c.bl = 1; }
  if (k === 'maman') vue.onscroll = () => { const t = vue.querySelector('[data-d="2026-02-16 21:14"]'); if (t && t.getBoundingClientRect().top > 60 && t.getBoundingClientRect().top < innerHeight * .8) { pense('trou'); vue.onscroll = null; } }; else vue.onscroll = null;
  if (st.fin && k === 'maman' && st.fin.pret) pense('vu'); if (st.fin && FINS.includes(k)) coule(k); },
 mail(id) { vu('mail-' + id); if (id === 'deces' && !st.f.deces) { Son.fx.grave(); flag('deces'); setTimeout(() => pense('deces'), 5200); } },
 note(i) { if (st.p === 'j') vu('note' + i); },
 photo(k) { vu('photo-' + k); },
};

/* ---- Verrous ---- */
let code = '';
const pave = (n = 4) => `<div class="pts">${'<i></i>'.repeat(n)}</div><div class="err" role="alert"></div><div class="pave">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => `<button data-n="${x}">${x}</button>`).join('')}<span></span><button data-n="0">0</button><button class="nu" data-n="x" aria-label="Effacer un chiffre">Effacer</button></div>`;
function serrure(k) { const v = H.verrous[k]; return `<div class="serrure">${ic(k === 'j' ? 'del' : 'cadenas', 'dessin')}<h2>${v.nom}</h2>${v.sous ? `<p>${v.sous}</p>` : ''}${v.q ? `<p>Indice : ${v.q}</p>` : ''}${k === 'archive' ? '<p>Code défini par J.</p>' : k === 'carnet' ? '<p>Code défini par la résidente.</p>' : ''}${v.n ? pave() : `<form id="f"><input id="mdp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${v.aide}" aria-label="${v.aide}"><button class="ok">Ouvrir</button></form><div class="err" role="alert"></div>`}<button class="lien" data-a="indice" data-v="${k}">Un indice</button><div id="ind"></div></div>`; }
function entrees(k) { code = ''; vue.dataset.v = k; vu('serrure-' + k); const f = $('#f'); if (f) f.onsubmit = e => { e.preventDefault(); essaie(k, $('#mdp').value); }; montreInd(k); }
const nettoie = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
function chiffre(n) { if (n === 'x') code = code.slice(0, -1); else if (code.length < 4) code += n; Son.fx.touche(); vue.querySelectorAll('.pts i').forEach((e, i) => e.classList.toggle('on', i < code.length)); if (code.length === 4) setTimeout(() => essaie(vue.dataset.v, code), 160); }
function essaie(k, s) {
  const v = H.verrous[k], x = nettoie(s);
  if (v.ok.includes(x)) { Son.fx.ouvre(); flag(k); code = '';
    if (k === 'tel') { pile = [{ nom: 'accueil' }]; dessine(); pense('ouvert'); }
    else if (k === 'j') { flag('deces'); st.p = 'j'; pile = [{ nom: 'accueil' }]; ambiance(); dessine(); pense('jouvert'); }
    else dessine(); sauve(); return; }
  Son.fx.faux(); code = ''; const e = vue.querySelector('.err'); e.textContent = v.pres?.[x] || (v.n ? 'Code refusé' : 'Mot de passe refusé'); const p = vue.querySelector('.pts,form'); p.classList.remove('tremble'); void p.offsetWidth; p.classList.add('tremble'); vue.querySelectorAll('.pts i').forEach(i => i.classList.remove('on'));
}
function montreInd(k) { const n = st.ind[k] || 0, e = $('#ind'); if (!e) return; const v = H.verrous[k]; e.innerHTML = n ? `<p class="indice">${v.ind.slice(0, n).join('<br><br>')}</p>` : ''; const b = vue.querySelector('[data-a=indice]'); b.textContent = n === 0 ? 'Un indice' : n >= v.ind.length ? '' : n === v.ind.length - 1 ? 'Donner la solution' : 'Un autre indice'; }

/* ---- Lecteur ---- */
function lecteur(id) { const v = H.voix[id]; let s = 7; for (const c of id) s = s * 31 + c.charCodeAt(0) & 0xffff; const o = Array.from({ length: 48 }, (_, i) => { s = s * 75 + 74 & 0xffff; const m = id === 'v-basile' && (i > 28 && i < 30) ? .15 : 1; return `<i style="height:${Math.round((18 + (s % 100) * .8 * (.4 + .6 * Math.abs(Math.sin(i * .5 + s % 3)))) * m)}%"></i>`; }).join('');
  return `<div class="lect" data-l="${id}"><div class="h"><button class="joue" data-a="lire" data-v="${id}" aria-label="Écouter">${ic('lire')}</button><div><b>${v.t}</b><small>${v.date ? `${jourl(v.date)}, ${h(v.date)}` : ''}${v.note ? `<br>${v.note}` : ''}</small></div><small>${v.d / 60 | 0}:${String(Math.round(v.d % 60)).padStart(2, '0')}</small></div><button class="onde" data-a="onde" data-v="${id}" aria-label="Avancer dans l’enregistrement">${o}</button>${v.l ? `<div class="dit">${v.l.map(x => `<p>${x[1]}</p>`).join('')}</div><button class="tr" data-a="transcrit" data-v="${id}">Lire sans écouter</button>` : ''}</div>`; }
function lire(id) { const b = vue.querySelector(`[data-l="${id}"]`); if (Son.enCours === id) { Son.stop(); b.querySelector('.joue').innerHTML = ic('lire'); return; }
  vue.querySelectorAll('.joue').forEach(e => e.innerHTML = ic('lire')); b.querySelector('.joue').innerHTML = ic('pause'); const v = H.voix[id], ps = b.querySelectorAll('.dit p'), os = b.querySelectorAll('.onde i'); vu('voix-' + id);
  Son.lire(id, (t, d, fini, echec) => { if (!b.isConnected) return; const q = t / (d || v.d); os.forEach((e, i) => e.classList.toggle('l', i / os.length < q)); v.l?.forEach((x, i) => { if (t >= x[0] - .15) ps[i].classList.add('v'); }); if (fini) { b.querySelector('.joue').innerHTML = ic('lire'); entendu(id); } if (echec) { b.querySelector('.joue').innerHTML = ic('lire'); transcrit(id); } }); }
function transcrit(id) { const b = vue.querySelector(`[data-l="${id}"]`); b.querySelectorAll('.dit p').forEach(e => e.classList.add('v')); b.querySelector('.tr').hidden = true; vu('voix-' + id); entendu(id); }
function entendu(id) { if (id === 'v-basile' && flag('memo')) { setTimeout(() => pense('demos'), 1500); setTimeout(verifFin, 7000); } }

/* ---- Faire le point ---- */
function point() {
  if (feuille) { feuille = false; $('.feuille')?.remove(); return; } feuille = true; $('#nav [data-a=point]').classList.remove('neuf'); const f = st.f, v = st.vus, S = [], P = [];
  if (f.tel) S.push('Ce téléphone est celui de Basile Jouve, né le 3 août 1996. Il joue dans un groupe, Voie B.');
  if (v['fil-maman']) S.push('Sa mère, Odile, a dirigé la gare de Saint-Orvan. Elle vit dans une résidence, Les Tilleuls. Elle oublie.');
  if (v['fil-maud'] && !f.deces) S.push('Maud, une ancienne histoire, prend l’avion demain matin pour le rejoindre à Lisbonne.');
  if (f.deces) S.push('Basile est mort dans la nuit du 14 au 15 novembre 2025. Depuis février, quelqu’un écrit à sa place.');
  if (f.j) S.push('C’est Judith, sa sœur, correctrice. Elle a menti à sa mère pour l’épargner, puis à Maud. Ce soir, elle a tout laissé ici.');
  if (f.archive) S.push('Cette nuit-là, Basile lui a écrit trois fois. Elle a lu le dernier message à 23 h 47, et n’a pas répondu.');
  if (f.isma) S.push('Ismaël a prêté sa voiture, puis a dit que Basile l’avait prise. Judith le croit toujours.');
  if (f.carnet) S.push('Odile sait que son fils est mort, et que c’est Judith qui écrit. C’est elle qui avait appelé Basile à l’aide.');
  if (f.memo) S.push('Basile n’en voulait pas à sa sœur. Il le lui a dit, et elle ne l’a jamais entendu.');
  const pv = k => P.push({ k });
  if (!st.fin) { if (!f.tel) pv('tel'); else { if (!f.mail) pv('mail'); else if (!f.deces) P.push({ t: 'Il reste un courrier non lu dans la boîte de Basile.' }); if (f.mail && !f.j) pv('j');
    if (f.j) { if (!f.archive) pv('archive'); if (!f.famille) pv('famille'); else if (!f.carnet) pv('carnet'); if (!f.isma) P.push({ t: 'Judith a bloqué quelqu’un. Ça se lève dans ses réglages.' }); if (!f.demos) pv('demos'); else if (!f.memo) P.push({ t: f.isma || v.note1 ? 'Dans les Démos de Basile, un enregistrement attend : « pour juju ».' : 'Dans les Démos, un fichier est en cours de récupération. Ismaël ou le journal de Judith en disent peut-être plus.' }); } } }
  else P.push({ t: 'Répondre, ou non, à Odile, à Maud et à Judith. Puis reposer le téléphone.' });
  const d = document.createElement('div'); d.className = 'feuille'; d.innerHTML = `<h2>Où j’en suis</h2><h3>Ce que je sais</h3><ul>${S.map(x => `<li>${x}</li>`).join('') || '<li>Rien encore.</li>'}</ul><h3>Ce qui résiste</h3>${P.map(p => { if (p.t) return `<div class="piste">${p.t}</div>`; const n = st.ind[p.k] || 0, w = H.verrous[p.k]; return `<div class="piste"><b>${w.nom}</b>${w.ind.slice(0, n).map(x => `<p>${x}</p>`).join('')}${n < w.ind.length ? `<br><button class="lien" style="padding:0" data-a="indice2" data-v="${p.k}">${n === w.ind.length - 1 ? 'Donner la solution' : n ? 'Un autre indice' : 'Un indice'}</button>` : ''}</div>`; }).join('')}<h3>Jeu</h3><div class="regl" style="padding:0"><button class="case" data-a="musique">Musique et pluie<u>${st.reg.musique ? 'Oui' : 'Non'}</u></button><button class="case" data-a="sons">Bruits du téléphone<u>${st.reg.sons ? 'Oui' : 'Non'}</u></button><button class="case" data-a="recommencer">Recommencer depuis le début</button><button class="case" data-a="point">Fermer</button></div>`; $('.feuille')?.remove(); vue.after(d);
}

function boite(titre, txt, oui, act, non = 'Annuler') { const d = document.createElement('div'); d.className = 'boite'; d.innerHTML = `<div role="dialog"><h3>${titre}</h3><p>${txt}</p><button class="ok">${oui}</button><button class="lien">${non}</button></div>`; d.querySelector('.ok').onclick = () => { d.remove(); act(); }; d.querySelector('.lien').onclick = () => d.remove(); tel.append(d); d.querySelector('.ok').focus(); }

/* ---- Dernier acte ---- */
let attente;
function verifFin() { const f = st.f; if (st.fin || !(f.memo && f.carnet && f.archive) || attente || Son.enCours) return; attente = 1; setTimeout(() => pense('tout'), 2500); setTimeout(debutFin, 15000 * (window.VITE || 1)); }
async function debutFin() { if (st.fin) return; if (Son.enCours) { setTimeout(debutFin, 3000); return; } st.p = 'basile'; st.fin = { min: 23 * 60 + 41, maman: { l: [], q: [] }, maud: { l: [], q: [] }, judith: { l: [], q: [], ds: [] }, pret: 0, et: 0 }; attente = 0; pile = [{ nom: 'accueil' }]; sauve(); ambiance(); dessine(); appelMaman(); }
async function appelMaman() { const T = [['Tu es là, mon Basile ?', 41], ['Judith ne décroche pas. Elle décroche toujours.', 44], ['C’est pour elle.', 46]], F = st.fin;
  while (F.et < 3 && st.fin === F) { await dodo(F.et ? 5200 : 2600); if (st.fin !== F) return; const [t, m] = T[F.et++]; F.min = 23 * 60 + m; F.maman.l.push({ d: `2026-11-14 23:${m}` }, { w: 'c', t }); sauve(); barre(); bandeau('Maman', t, 'maman'); rafraichit('maman'); }
  if (F.pret || st.fin !== F) return; await dodo(5000); F.min = 23 * 60 + 47; F.pret = 1; sauve(); barre(); const q = pile[pile.length - 1]; if (['accueil', 'messages'].includes(q.nom)) dessine(true); else rafraichit('maman'); if (q.nom === 'fil' && q.arg === 'maman') pense('vu'); }
function bandeau(n, t, k) { Son.fx.notif(); const b = document.createElement('button'); b.className = 'bandeau'; b.innerHTML = `<b>${n}<small>maintenant</small></b>${esc(t)}`; b.onclick = () => { $('#notifs').innerHTML = ''; pile = [{ nom: 'accueil' }, { nom: 'messages' }]; va('fil', k); }; const z = $('#notifs'); z.append(b); while (z.children.length > 3) z.firstChild.remove(); setTimeout(() => b.remove(), 9000); }
const ouvert = k => { const q = pile[pile.length - 1]; return q && q.nom === 'fil' && q.arg === k; };
const suite = k => { const F = st.fin[k]; return filHtml(F.l) + (F.tape && F.q.length ? '<div class="b tape"><i></i><i></i><i></i></div>' : '') + (k === 'maman' && st.fin.pret && !F.rep ? '<div class="grand">Vu à 23 h 47</div>' : ''); };
function rafraichit(k) { if (!ouvert(k) || !st.fin) return; $('#suite').innerHTML = suite(k); $('#compo').innerHTML = compo(k); vue.scrollTop = 1e6; }
const PJ = { basile: ['L’enregistrement de 00 h 07', 'pour juju'], carnet: ['Le carnet d’Odile', 'six pages'], isma: ['Les messages d’Ismaël', '17 messages'] };
function compo(k) { const F = st.fin[k]; if (!st.fin.pret) return ''; if (F.q.length) return `<p>${contact(k).nom} écrit…</p>`;
  const b = (r, t) => `<button class="choix" data-a="rep" data-k="${k}" data-r="${r}">${t}</button>`;
  if (k === 'maman') return F.rep ? '<p>Odile n’écrit plus.</p>' : '<p>Que répondre ?</p>' + b('a', 'je suis là mam je m en occupe') + b('b', 'Je suis là, maman.') + b('c', 'Bonsoir, Madame. J’ai trouvé ce téléphone à l’abribus de l’ancienne gare.');
  if (k === 'maud') return F.rep ? '<p>Maud n’écrit plus.</p>' : '<p>Son avion décolle dans moins de sept heures.</p>' + b('a', 'Maud, ne prenez pas cet avion. Basile est mort il y a un an. Pardon de vous l’apprendre ainsi.') + b('b', 'Avant de partir, appelle Judith, ma sœur. S’il te plaît.');
  if (F.clos) return '<p>23 h 52. Elle attend sur le quai.</p>';
  const reste = Object.keys(PJ).filter(x => !F.ds.includes(x) && (x !== 'isma' || st.f.isma));
  return (reste.length ? `<p>${F.rep ? 'Joindre autre chose' : 'Ce numéro peut encore lui écrire. Que lui envoyer ?'}</p>` + reste.map(x => `<button class="choix joint" aria-pressed="${sel.has(x)}" data-a="joindre" data-k="${x}">${PJ[x][0]}</button>`).join('') + `<button class="ok" data-a="envoyer" ${sel.size ? '' : 'disabled style="opacity:.45"'}>Envoyer à Judith</button>` : '') + (F.rep ? b('ou', 'Vous êtes où ?') : b('va', 'Seulement : « Est-ce que vous allez bien ? »')); }
let sel = new Set();
const c = (t, d = 1700) => ({ w: 'c', t, dl: d }), m = (t, d = 1500) => ({ w: 'm', t, dl: d }), s = (t, d = 2200) => ({ s: t, dl: d });
const REP = {
 maman: { a: [m('je suis là mam je m en occupe', 0), c('Merci, mon grand.', 3200), c('Tu n’as pas mis de point.', 4500), c('C’est bien toi, ce soir.', 3800)],
  b: [m('Je suis là, maman.', 0), c('Merci, ma Judith.', 3200), c('Oh. Je l’ai écrit.', 4200), c('Tant pis. J’en avais envie.', 3400)],
  c: [m('Bonsoir, Madame. J’ai trouvé ce téléphone à l’abribus de l’ancienne gare. Je ne suis ni Basile, ni Judith.', 0), c('Ah.', 3400), c('Alors vous êtes le dernier voyageur.', 3400), c('Regardez sur le quai. Quand elle est triste, elle va sur le quai. Elle tient ça de moi.', 4200)] },
 maud: { a: [m('Maud, ne prenez pas cet avion. Basile est mort il y a un an. Pardon de vous l’apprendre ainsi.', 0), c('c’est pas drôle', 3200), c('basile arrête', 3600), c('qui est-ce', 5200), m('Quelqu’un qui a trouvé son téléphone.', 1800), c('alors depuis avril', 4200), c('je parlais à qui', 2600), m('À quelqu’un qui l’aimait.', 2200), c('elle était bien, cette personne', 5200), c('dites-lui que j’ai pas tout détesté', 3200)],
  b: [m('Avant de partir, appelle Judith, ma sœur. S’il te plaît.', 0), c('pourquoi judith', 3000), c('basile tu me fais peur', 3000), c('t’écris jamais « s’il te plaît » toi, normalement', 4200), c('ok. je l’appelle', 4600)] },
};
function repJudith(ds, premier) { const F = st.fin.judith, a = ds.includes('basile'), n = ds.includes('carnet'), i = ds.includes('isma'), l = [];
  if (premier) l.push(m('Bonsoir. J’ai trouvé ce téléphone sur le banc. Je crois que ceci est à vous.', 0)); ds.forEach(x => l.push(m('Pièce jointe : ' + PJ[x][0].toLowerCase() + (x === 'basile' ? ', « pour juju »' : ''), 500)));
  l.push({ lu: `Vu à 23 h ${premier ? 48 : 50}`, dl: 1800 }); if (premier) l.push(c('Ce numéro ne peut pas m’écrire.', 5200), c('Ce numéro, c’est moi.', 3200));
  if (a) l.push(s('Judith écoute l’enregistrement', 2500), c('Où est-ce que vous avez trouvé ça ?', 9000), m('Dans ses démos. Les six lettres, c’est DADGAD. Son accordage.', 2400), c('Le seul avec un père dedans.', 4200), c('Un an que je cherche un mot de passe de correctrice.', 3400), c('Il dit « point », à la fin.', 5200), c('Vous avez entendu ? Il a mis un point.', 3600));
  if (n) l.push(s('Judith lit le carnet', 2500), c('C’est son écriture.', 6500), c('Elle savait. Depuis le premier soir. À cause d’un point.', 5000), c('J’ai passé neuf mois à lui mentir, et elle, neuf mois à me répondre.', 5200), c('Et tout ce temps, elle croyait que c’était elle.', 4200));
  if (i) l.push(s('Judith lit les messages d’Ismaël', 2500), c('Il la lui avait donnée, la voiture.', 6000), c('À l’enterrement, il est venu vers moi avec ses clés dans la main. J’ai cru qu’il me narguait. Je suis partie.', 5400), c('Je vais l’appeler.', 3600));
  return l; }
function rep(k, r) { const F = st.fin[k]; st.fin.min = Math.min(23 * 60 + 51, st.fin.min + 1); Son.fx.envoi();
  if (k === 'judith') { if (r === 'va') { F.q.push(m('Est-ce que vous allez bien ?', 0), { lu: 'Vu à 23 h 48', dl: 1800 }, c('Vous avez tout lu ?', 5200), m('Oui.', 1600), c('Alors vous savez que non.', 3800), c('Ne dites rien à ma mère. S’il vous plaît.', 3400)); }
    else if (r === 'ou') { F.q.push(m('Vous êtes où ?', 0), c('Vous êtes toujours à l’abribus ?', 3400), m('Oui.', 1400), c('Je sais.', 3200), c('Je suis sur le quai, derrière vous. Je regarde la lumière de cet écran depuis trois heures.', 4600), c(F.ds.includes('basile') ? 'Au début, j’espérais que vous le voliez.' : 'J’espérais que vous le voliez.', 4200), c('Restez encore un peu. C’est l’heure du dernier.', 4600), { fin: 1, dl: 900 }); } }
  else F.q.push(...REP[k][r].map(x => ({ ...x }))); if (r !== 'ou') F.rep = F.rep || r; sauve(); coule(k); }
const actif = {};
async function coule(k) { if (actif[k] || !st.fin) return; actif[k] = 1; const S0 = st.fin, F = S0[k];
  while (F.q.length && st.fin === S0) { const x = F.q[0]; F.tape = false; rafraichit(k); if (x.w === 'c') { await dodo(x.dl * .45); F.tape = true; rafraichit(k); await dodo(x.dl * .55); } else await dodo(x.dl); if (st.fin !== S0) break; F.q.shift(); F.tape = false;
    if (x.fin) { F.clos = 1; S0.min = 23 * 60 + 52; barre(); } else { delete x.dl; F.l.push(x); if (x.w === 'c') { if (ouvert(k)) Son.fx.recu(); else bandeau(contact(k).nom, x.t, k); } } sauve(); rafraichit(k); }
  actif[k] = 0; rafraichit(k); barre(); }

/* ---- Épilogues ---- */
const FIN = { tour: 'C’est mon tour', voix: 'Une voix', quandmeme: 'Répondre quand même', cles: 'Les clés', vu: 'Vu à 23 h 47', deleatur: 'Deleatur' };
function epilogue(efface) {
  const F = st.fin, ds = F.judith.ds, a = ds.includes('basile'), n = ds.includes('carnet'), i = ds.includes('isma'), k = efface ? 'deleatur' : a && n ? 'tour' : a ? 'voix' : n ? 'quandmeme' : i ? 'cles' : 'vu', L = [];
  const quai = 'Elle était assise voie B, sous le lampadaire, en manteau rouge. Je lui ai rendu le téléphone.';
  if (efface) L.push('Neuf secondes. C’est ce qu’il faut à un téléphone pour tout oublier.', 'Le Lisbonne de Basile, le point d’Odile, les clés d’Ismaël. Enlevés, sans laisser de trace.', 'Puis l’écran m’a souhaité la bienvenue et m’a demandé de choisir une langue.', 'J’ai cru leur faire un cadeau. Ensuite, j’ai pensé à l’enregistrement de 00 h 07. Personne d’autre que moi ne savait qu’il existait.');
  else if (k === 'vu') { L.push('J’ai reposé le téléphone sur le banc. L’écran s’est éteint tout seul, à 23 h 52.'); }
  else L.push(quai);
  if (k === 'tour') L.push('Elle avait écouté l’enregistrement une fois, une seule. Elle a dit qu’elle le réécouterait quand elle en aurait besoin, et que ça ne pressait pas.', 'À 23 h 52, aucun train n’est passé. Nous l’avons regardé partir quand même.', 'Le lendemain, Judith est entrée chambre 27 sans frapper. Odile a levé la tête et a dit : « Te voilà. »');
  if (k === 'voix') L.push('« C’est mon tour. » Elle répétait la phrase tout bas, comme on vérifie une épreuve.', 'Je n’ai pas parlé du carnet. Dimanche, elle ira aux Tilleuls. Sa mère fera semblant de ne pas savoir, elle fera semblant que tout va bien, et chacune rentrera fatiguée d’avoir protégé l’autre.');
  if (k === 'quandmeme') L.push('« Ce n’est pas toi. Ce n’est pas moi. C’est la pluie. » Elle l’a lu à voix haute, deux fois, sans rien corriger.', 'Il reste un enregistrement dans ce téléphone, douze minutes avant. Je ne lui en ai pas parlé. Je me demande encore pourquoi.');
  if (k === 'cles') L.push('Pour le reste, elle croit toujours l’avoir laissé partir seul, et fâché. Je savais que non. Je n’ai rien dit.');
  if (i && !efface) L.push('Ismaël a décroché avant la fin de la première sonnerie. Ils n’ont rien dit pendant longtemps.' + (k === 'tour' ? ' Au printemps, il a racheté une caisse claire.' : ''));
  L.push({ a: 'Odile a dormi, cette nuit-là : son fils lui avait écrit. Au matin, elle a ouvert son carnet. Elle s’est assise d’abord.', b: 'Odile a barré une règle dans son carnet : « Ne pas lui dire que je sais. »', c: 'Odile a noté dans son carnet : « Ce soir, un voyageur a répondu. Ni l’un ni l’autre. Poli. »' }[F.maman.rep] || 'Odile a gardé son téléphone allumé jusqu’à 23 h 52. Puis elle a annoncé le dernier, tout bas, et elle a éteint.');
  L.push({ a: 'L’avion de 6 h 40 est parti avec un siège vide. Des mois plus tard, Judith a reçu une lettre de Maud. Elle commençait ainsi : « Je voudrais connaître la personne qui mettait des points-virgules. »', b: 'Maud a appelé Judith au milieu de la nuit. Elles ont parlé jusqu’à l’embarquement. Maud est partie quand même : elle voulait voir la ville où il n’était jamais arrivé.' }[F.maud.rep] || 'À Lisbonne, Maud a attendu jusqu’à midi. Elle a mangé des pastéis toute seule.');
  if (k === 'vu') L.push('Il y avait quelqu’un sur le quai, je crois. J’ai fait comme si je n’avais pas vu.');
  if (!fins.includes(k)) { fins.push(k); try { localStorage.setItem(CLE + '-fins', JSON.stringify(fins)); } catch (e) {} }
  const z = $('#fin'); z.hidden = false; z.className = efface ? 'vide' : ''; Son.pluie(efface ? 0 : .5); if (!efface) Son.lire('v-annonce', () => {}); else Son.musique(null);
  let p = -1; z.innerHTML = '<div class="v" role="button" tabindex="0"></div>'; const v = z.firstChild;
  const suiv = () => { p++; if (p < L.length) { if (p % 3 === 0) v.innerHTML = ''; v.insertAdjacentHTML('beforeend', `<p>${L[p]}</p>`); v.querySelector('.s')?.remove(); if (!p) v.insertAdjacentHTML('beforeend', '<p class="s">Touchez l’écran pour continuer</p>'); } else if (p === L.length) generique(v, k); };
  v.onclick = e => { if (!e.target.closest('button')) suiv(); }; v.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') suiv(); }; suiv();
}
function generique(v, k) { Son.stop(); Son.pluie(.15); Son.musique('mon-tour'); v.onclick = v.onkeydown = null; v.style.cursor = 'auto'; v.innerHTML = `<h2>${FIN[k]}</h2><p class="s">Fin ${fins.length} sur 6. Vous entendez « c mon tour », la dernière démo de Basile.</p><ul>${Object.keys(FIN).map(x => `<li class="${fins.includes(x) ? 'on' : ''}">${fins.includes(x) ? FIN[x] : 'Une autre fin'}</li>`).join('')}</ul><div class="actions"><button class="plein" id="b47">Revenir à 23 h 47, tout reste ouvert</button><button class="creux" id="b0">Recommencer depuis le début</button></div><p class="s">Relisez les messages d’Odile maintenant que vous savez ce qu’elle sait.</p><p class="s">Histoire, images, musiques et code créés pour ce jeu avec Claude ; voix de synthèse ElevenLabs. Dans l’esprit de « A Normal Lost Phone » et « Another Lost Phone », d’Accidental Queens, sans lien avec le studio. Si cette histoire remue quelque chose de difficile, le 3114 répond jour et nuit, gratuitement, en France.</p>`;
  $('#b47').onclick = () => { $('#fin').hidden = true; st.fin = null; sel.clear(); debutFin(); }; $('#b0').onclick = () => { $('#fin').hidden = true; recommence(); }; }
function recommence() { st = neuf(); sel.clear(); attente = 0; filePens = []; sauve(); demarre(); }

/* ---- Actions ---- */
const ACT = {
 retour, accueil, point, urgence: () => { pile = [{ nom: 'urgence' }]; dessine(); }, retourverrou: () => { pile = [{ nom: 'ecran' }]; dessine(); },
 indice: b => { const k = b.dataset.v; st.ind[k] = Math.min(3, (st.ind[k] || 0) + 1); sauve(); montreInd(k); $('#ind').scrollIntoView({ block: 'end' }); }, indice2: b => { const k = b.dataset.v; st.ind[k] = Math.min(3, (st.ind[k] || 0) + 1); sauve(); feuille = false; point(); },
 debut: () => { vue.scrollTop = 0; }, pasencore: () => pense('pasencore', 1), zoom: b => b.parentNode.classList.toggle('gros'),
 sessions: () => { if (st.p === 'j') ACT.sessionb(); else ACT.sessionj(); }, sessionj: () => { if (st.f.j) { st.p = 'j'; pile = [{ nom: 'accueil' }]; sauve(); ambiance(); dessine(); } else va('connexion'); }, sessionb: () => { st.p = 'basile'; pile = [{ nom: 'accueil' }]; sauve(); ambiance(); dessine(); },
 debloque: () => { flag('isma'); Son.fx.notif(); dessine(true); }, lireisma: () => { st.p = 'basile'; pile = [{ nom: 'accueil' }, { nom: 'messages' }]; ambiance(); va('fil', 'isma'); pile[pile.length - 1].nom = 'fil'; setTimeout(() => pense('isma'), 14000); },
 musique: () => { st.reg.musique = Son.reg.musique = !st.reg.musique; sauve(); refr(); }, sons: () => { st.reg.sons = Son.reg.sons = !st.reg.sons; sauve(); refr(); },
 lire: b => lire(b.dataset.v), transcrit: b => { if (Son.enCours) Son.stop(); transcrit(b.dataset.v); }, onde: (b, e) => { const r = b.getBoundingClientRect(), id = b.dataset.v, q = (e.clientX - r.left) / r.width; if (Son.enCours !== id) lire(id); if (e.clientX) Son.va(id, Math.max(0, q * H.voix[id].d)); },
 rep: b => rep(b.dataset.k, b.dataset.r), joindre: b => { const k = b.dataset.k; sel.has(k) ? sel.delete(k) : sel.add(k); $('#compo').innerHTML = compo('judith'); }, envoyer: () => { const F = st.fin.judith, d = Object.keys(PJ).filter(x => sel.has(x)); if (!d.length) return; const p = !F.rep; F.ds.push(...d); sel.clear(); F.q.push(...repJudith(d, p)); F.rep = F.rep || 'pj'; st.fin.min = Math.min(23 * 60 + 51, st.fin.min + 1); Son.fx.envoi(); sauve(); coule('judith'); },
 poser: () => { const F = st.fin, m = []; if (!F.judith.ds.length) m.push('Judith n’a rien reçu.'); if (!F.maman.rep) m.push('Odile attend une réponse.'); if (!F.maud.rep) m.push('Maud part à 6 h 40.'); boite('Reposer le téléphone ?', m.join(' ') || 'Tout est envoyé. Il est 23 h 52.', 'Le reposer', () => epilogue(), 'Pas encore'); },
 effacer: () => boite('Effacer ce téléphone ?', 'Sept conversations, un carnet, et un enregistrement que sa destinataire n’a jamais entendu. Rien ne pourra être récupéré.', 'Tout effacer', () => epilogue(true)),
 recommencer: () => boite('Recommencer ?', 'Toute la progression sera perdue. Les fins déjà vues restent notées.', 'Recommencer', recommence),
};
const refr = () => { if (feuille) { feuille = false; point(); } else dessine(true); };
let mT; const minut = f => { clearTimeout(mT); if (f) mT = setTimeout(f, 1000); };
tel.addEventListener('click', e => { Son.init(); const im = e.target.closest('[data-img]'); if (im) return va('photo', im.dataset.img); const n = e.target.closest('[data-n]'); if (n) return chiffre(n.dataset.n); const b = e.target.closest('[data-va]'); if (b) { Son.fx.touche(); return va(b.dataset.va, b.dataset.g != null && /^\d+$/.test(b.dataset.g) ? +b.dataset.g : b.dataset.g); } const a = e.target.closest('[data-a]'); if (a && ACT[a.dataset.a]) ACT[a.dataset.a](a, e); });
addEventListener('keydown', e => { if (tel.hidden || !$('#fin').hidden || $('.boite') || e.target.tagName === 'INPUT') return; if (vue.querySelector('.pave') && /^\d$/.test(e.key)) chiffre(e.key); else if (vue.querySelector('.pave') && e.key === 'Backspace') chiffre('x'); else if (e.key === 'Escape') retour(); });

function demarre() { Son.init(); Object.assign(Son.reg, st.reg); $('#titre').hidden = true; $('#decor').classList.add('jeu'); tel.hidden = false; pile = [{ nom: st.f.tel ? 'accueil' : 'ecran' }]; ambiance(); dessine(); if (!st.f.tel) pense('debut'); if (st.fin) { if (!st.fin.pret) appelMaman(); FINS.forEach(coule); } else verifFin(); }
$('#ramasser').onclick = () => { if (charge()) { st = neuf(); sauve(); } demarre(); };
$('#reprendre').onclick = () => { st = charge() || neuf(); demarre(); };
if (charge()) { $('#reprendre').hidden = false; $('#ramasser').textContent = 'Recommencer'; $('#ramasser').className = 'creux'; $('#reprendre').className = 'plein'; $('.actions').prepend($('#reprendre')); }
window.JEU = { get st() { return st; }, va, dessine, flag, debutFin };
}
