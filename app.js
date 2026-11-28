/* Carnet Hong Kong 2026 — application (données chiffrées, déchiffrées dans le navigateur). */
'use strict';
(function(){
const LS = 'hk26:';
const store = {
  get(k, d){ try{ const v = localStorage.getItem(LS+k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(LS+k, JSON.stringify(v)); }catch(e){} },
  del(k){ try{ localStorage.removeItem(LS+k); }catch(e){} }
};
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------------- Icônes ---------------- */
const P = {
  home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  cal:'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',
  map:'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
  bowl:'M3 11h18a9 9 0 0 1-18 0zM8 11V4M12 11V3M9 21h6',
  more:'M4 7h16M4 12h16M4 17h16',
  phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  temple:'M3 9h18M5 9l7-5 7 5M6 9v10M18 9v10M4 19h16M10 19v-5h4v5',
  museum:'M3 10h18L12 4zM5 10v8M9 10v8M15 10v8M19 10v8M3 20h18',
  lantern:'M12 2v2M8 6h8l1 3v6l-1 3H8l-1-3V9zM12 18v4M9 22h6',
  eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  cup:'M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2',
  glass:'M6 3h12l-6 8zM12 11v8M8 21h8',
  bag:'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
  train:'M6 3h12a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zM4 11h16M8 21l2-3M16 21l-2-3',
  cross:'M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z',
  star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  heart:'M12 20s-7-4.4-9-9a4.5 4.5 0 0 1 9-3 4.5 4.5 0 0 1 9 3c-2 4.6-9 9-9 9z',
  close:'M6 6l12 12M18 6L6 18',
  ext:'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  nav:'M12 2l8 20-8-5-8 5z',
  copy:'M8 8h12v12H8zM4 16V4h12',
  locate:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3',
  target:'M3 12h4M17 12h4M12 3v4M12 17v4M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  sun:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  cloud:'M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z',
  partly:'M8 5V3M3.5 7.5 2 6M13 7.5 14.5 6M5 11a3 3 0 0 1 5.5-1.7M9 19h9a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 9 13.5 2.8 2.8 0 0 0 9 19z',
  rain:'M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3',
  wallet:'M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l12-4v4M16 13h2',
  check:'M4 12l5 5L20 6',
  list:'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  info:'M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  plane:'M10 14l-7-2v-2l8-1 4-6h2l-2 7 6 1 1 3-7 0-3 6h-2z',
  book:'M4 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4zM20 4h-6M20 4v15h-6',
  alert:'M12 3l10 18H2zM12 10v5M12 18h.01',
  clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  walk:'M13 4a1.5 1.5 0 1 0 0 .1M10 21l2-7 3 3v4M9 12l1-4 4 2 3 3M7 21l3-6',
  umbrella:'M3 12a9 9 0 0 1 18 0zM12 12v7a2 2 0 0 1-4 0M12 3v2',
  coin:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 9h4.5a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3H15M12 7v2M12 15v2',
  lock:'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  photo:'M3 7h4l2-3h6l2 3h4v13H3zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  chev:'M9 6l6 6-6 6'
};
const ico = (n, cls='') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]||P.info}"/></svg>`;

const CATS = {
  logement:{label:'Logement', color:'#13201A', icon:'home'},
  incontournable:{label:'À voir', color:'#0E5A47', icon:'temple'},
  musee:{label:'Musées', color:'#2F5D7C', icon:'museum'},
  marche:{label:'Marchés', color:'#9A5A12', icon:'lantern'},
  vue:{label:'Points de vue', color:'#1C7488', icon:'eye'},
  resto:{label:'Restaurants', color:'#C8322B', icon:'bowl'},
  streetfood:{label:'Street food', color:'#C8322B', icon:'bowl'},
  cafe:{label:'Cafés & desserts', color:'#A8711A', icon:'cup'},
  bar:{label:'Bars', color:'#6A4C93', icon:'glass'},
  shopping:{label:'Shopping', color:'#76674F', icon:'bag'},
  transport:{label:'Transports', color:'#46534D', icon:'train'},
  urgence:{label:'Urgences', color:'#B42318', icon:'cross'}
};
const STATUS = {C:'Confirmé', P:'Probable', A:'Avis personnel', V:'À vérifier'};
const badge = s => s ? `<span class="badge ${s}" title="Fiabilité de l'information">${STATUS[s]}</span>` : '';

/* ---------------- Chiffrement ---------------- */
const b64d = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const b64e = buf => { const a = new Uint8Array(buf); let s=''; for (let i=0;i<a.length;i++) s += String.fromCharCode(a[i]); return btoa(s); };
async function deriveKey(pw, enc){
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2', salt:b64d(enc.salt), iterations:enc.iter, hash:'SHA-256'}, base, {name:'AES-GCM', length:256}, true, ['decrypt']);
}
async function decrypt(key, enc){
  const pt = await crypto.subtle.decrypt({name:'AES-GCM', iv:b64d(enc.iv)}, key, b64d(enc.ct));
  return JSON.parse(new TextDecoder().decode(pt));
}
async function loadEnc(){
  const r = await fetch('data.enc.json', {cache:'no-cache'}).catch(()=>null);
  if (r && r.ok) { const j = await r.json(); store.set('enc', j); return j; }
  const c = store.get('enc', null); if (c) return c;
  throw new Error('offline');
}

/* ---------------- État ---------------- */
let D = null, PL = {}, MAP = null, markers = [];
const favs = new Set(store.get('favs', []));
function saveFavs(){ store.set('favs', [...favs]); }
const fx = () => (D && D.meta.fx) || 8.5774;
const eur = h => (h / fx());
const fmt = (n, d=0) => n.toLocaleString('fr-FR', {minimumFractionDigits:d, maximumFractionDigits:d});
const money = h => `HK$${fmt(h, h % 1 ? 1 : 0)} <span class="muted">≈ ${fmt(eur(h), 0)} €</span>`;

/* ---------------- Temps (heure de Hong Kong) ---------------- */
const TEST_NOW = new URLSearchParams(location.search).get('now');
const now = () => TEST_NOW ? new Date(TEST_NOW) : new Date();
const at = (date, hm) => new Date(`${date}T${hm}:00+08:00`);
function hkParts(d){ const f = new Intl.DateTimeFormat('fr-FR', {timeZone:'Asia/Hong_Kong', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hour12:false}).formatToParts(d); const o={}; f.forEach(p=>o[p.type]=p.value); return o; }
function hkDate(d){ const o = hkParts(d); return `${o.year}-${o.month}-${o.day}`; }
function hkHM(d){ const o = hkParts(d); return `${o.hour}h${o.minute}`; }
function dur(ms){ const m = Math.max(0, Math.round(ms/60000)); const j = Math.floor(m/1440), h = Math.floor((m%1440)/60), mm = m%60; if (j) return `${j} j ${h} h`; if (h) return `${h} h ${String(mm).padStart(2,'0')}`; return `${mm} min`; }
function todayDay(){ const d = hkDate(now()); return D.days.find(x => x.date === d) || null; }

/* ---------------- Interface : verrou ---------------- */
async function boot(){
  if (!window.crypto || !crypto.subtle){ $('#lock-err').textContent = "Ce navigateur ne permet pas le déchiffrement : ouvrez le lien dans Safari ou Chrome (connexion https)."; return; }
  let enc;
  try { enc = await loadEnc(); } catch(e){ $('#lock-err').textContent = "Impossible de charger le carnet : connectez-vous une première fois à Internet."; return; }
  const saved = store.get('k', null);
  if (saved){
    try{
      const key = await crypto.subtle.importKey('raw', b64d(saved), {name:'AES-GCM'}, true, ['decrypt']);
      D = await decrypt(key, enc); return start();
    }catch(e){ store.del('k'); }
  }
  const form = $('#lock-form');
  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    const btn = $('#lock-btn'); btn.disabled = true; btn.textContent = 'Ouverture…'; $('#lock-err').textContent = '';
    try{
      const key = await deriveKey($('#pw').value.trim(), enc);
      D = await decrypt(key, enc);
      if ($('#remember').checked){ store.set('k', b64e(await crypto.subtle.exportKey('raw', key))); }
      start();
    }catch(e){ $('#lock-err').textContent = 'Mot de passe incorrect. Vérifiez les majuscules et les tirets.'; btn.disabled = false; btn.textContent = 'Ouvrir le carnet'; }
  });
  $('#pw').focus();
}

function start(){
  D.places.forEach(p => PL[p.id] = p);
  $('#lock').classList.add('hidden');
  $('#app').classList.remove('hidden');
  buildNav();
  window.addEventListener('hashchange', route);
  window.addEventListener('online', netBanner); window.addEventListener('offline', netBanner); netBanner();
  route();
  liveWeather();
}

/* ---------------- Navigation ---------------- */
const NAV = [
  {r:'accueil', l:'Accueil', i:'home', tab:1}, {r:'programme', l:'Programme', i:'cal', tab:1}, {r:'carte', l:'Carte', i:'map', tab:1},
  {r:'adresses', l:'Adresses', i:'bowl', tab:1}, {r:'plus', l:'Plus', i:'more', tab:1},
  {r:'voyage', l:'Mon voyage', i:'plane'}, {r:'guide', l:'Guide pratique', i:'book'}, {r:'budget', l:'Budget', i:'wallet'},
  {r:'checklist', l:'Checklist', i:'check'}, {r:'favoris', l:'Favoris', i:'heart'}, {r:'urgences', l:'Urgences', i:'phone'},
  {r:'verifier', l:'À vérifier', i:'alert'}, {r:'sources', l:'Sources', i:'info'}
];
const TITLES = {accueil:'Carnet de voyage', programme:'Programme', carte:'Carte', adresses:'Bonnes adresses', plus:'Plus', voyage:'Mon voyage', guide:'Guide pratique', budget:'Budget', checklist:'Checklist', favoris:'Favoris', urgences:'Urgences', verifier:'À vérifier', sources:'Sources', libres:'Activités libres'};
function buildNav(){
  $('#tabbar').innerHTML = NAV.filter(n=>n.tab).map(n => `<a href="#/${n.r}" data-r="${n.r}">${ico(n.i)}<span>${n.l}</span></a>`).join('');
  $('#sidenav').innerHTML = `<div class="brand"><span class="chop" aria-hidden="true">香港</span><b>Hong Kong<br>2026</b></div>` +
    NAV.filter(n=>n.r!=='plus').map(n => `<a href="#/${n.r}" data-r="${n.r}">${ico(n.i)}<span>${n.l}</span></a>`).join('') +
    `<a href="#/libres" data-r="libres">${ico('list')}<span>Activités libres</span></a>`;
  $('#sos').addEventListener('click', () => location.hash = '#/urgences');
}
function route(){
  const h = location.hash.replace(/^#\/?/, '') || 'accueil';
  const [r, arg] = h.split('/');
  const view = $('#view');
  const fn = VIEWS[r] || VIEWS.accueil;
  document.body.dataset.route = r;
  const tabR = ['voyage','guide','budget','checklist','favoris','urgences','verifier','sources','libres'].includes(r) ? 'plus' : r;
  const mark = (sel, key) => document.querySelectorAll(sel).forEach(a => { if (a.dataset.r === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  mark('#tabbar a', tabR); mark('#sidenav a', VIEWS[r] ? r : 'accueil');
  $('#top-title').textContent = TITLES[r] || 'Hong Kong 2026';
  if (MAP){ MAP.remove(); MAP = null; streetLayer = null; labelLayer = null; markers = []; }
  closeSheet(true);
  view.innerHTML = fn(arg) || '';
  if (AFTER[r]) AFTER[r](arg);
  window.scrollTo(0, 0);
}

/* ---------------- Vues ---------------- */
const VIEWS = {};
const AFTER = {};

function phase(){
  const n = now().getTime();
  const dep = new Date(D.meta.departure).getTime(), arr = new Date(D.meta.first_event).getTime();
  const end = new Date(D.meta.return_departure).getTime();
  if (n < dep) return {k:'avant', dep, arr};
  if (n < arr) return {k:'vol', arr};
  if (n < end) return {k:'sejour'};
  return {k:'fini'};
}
function upcoming(limit=4){
  const n = now().getTime(); const out=[];
  for (const d of D.days){ for (const i of d.items){ const t = at(d.date, i.time).getTime(); if (t >= n - 30*60000) out.push(Object.assign({day:d, ts:t}, i)); if (out.length >= limit) return out; } }
  return out;
}
const MONTHS = {'nov.':'novembre', 'déc.':'décembre'};
const longDate = d => `${d.dow} ${d.num === 1 ? '1er' : d.num} ${MONTHS[d.month] || d.month}`;
function statusHTML(){
  const ph = phase();
  let kicker='', big='', line='', list='';
  if (ph.k === 'avant'){
    kicker = 'Avant le départ'; big = `Décollage dans ${dur(ph.dep - now())}`;
    line = esc(D.ui.status_avant);
    list = upcoming(3).map(nextRow).join('');
  } else if (ph.k === 'vol'){
    kicker = 'En vol'; big = `Arrivée dans ${dur(ph.arr - now())}`; line = esc(D.ui.status_vol);
    list = upcoming(3).map(nextRow).join('');
  } else if (ph.k === 'sejour'){
    const td = todayDay(); const up = upcoming(4);
    kicker = td ? `Jour ${D.days.indexOf(td) + 1} sur 6, ${longDate(td).toLowerCase()}` : 'À Hong Kong';
    const first = up[0];
    big = first ? esc(first.title) : 'Temps libre';
    line = first ? `${first.time.replace(':','h')}${first.day !== td ? `, ${esc(first.day.dow.toLowerCase())}` : ''}${first.ref && PL[first.ref] ? `, ${esc(PL[first.ref].area)}` : ''}` : '';
    list = up.slice(1).map(nextRow).join('');
  } else {
    kicker = 'Voyage terminé'; big = 'Bon retour en France'; line = esc(D.ui.status_fini);
  }
  return `<div class="kicker">${kicker}</div><div class="big">${big}</div><div class="line">${line}</div>${list ? `<ul class="next-list">${list}</ul>` : ''}`;
}
function wxHTML(){
  const tdy = hkDate(now());
  return wxDays().map(w => `<div class="wx-day ${w.d===tdy?'today':''}"><div class="d">${esc(w.label)}</div>${ico(w.icon)}<div class="tt num">${esc(w.t)}°</div><div class="p">Pluie : ${esc(w.psr.toLowerCase())}</div></div>`).join('');
}
VIEWS.accueil = () => {
  const dayLink = (todayDay() || D.days[0]).id;
  return `
  <section class="hero">
    <div class="hero-art" id="hero-art" aria-hidden="true"></div>
    <div class="hero-text">
      <div class="hero-title"><h1>Hong <br>Kong</h1><span class="chop stamp-in" role="img" aria-label="Hong Kong, en caractères chinois">香港</span></div>
      <div class="hero-meta"><span>${esc(D.ui.hero_dates)}</span><span>${esc(D.ui.hero_meta)}</span></div>
    </div>
  </section>
  <section class="status" id="status" aria-live="polite">${statusHTML()}</section>
  <div class="wrap">
    <div class="quick">
      <a href="#/programme/${dayLink}">${ico('cal')}Programme du jour</a>
      <a href="#/carte">${ico('map')}Carte</a>
      <button type="button" data-zh="home">${ico('home')}Adresse en chinois</button>
      <a href="#/urgences" class="alert">${ico('phone')}Urgences</a>
    </div>
    <h2 class="h-sec">Météo</h2>
    <div class="wx" id="wx">${wxHTML()}</div>
    <div class="wx-src" id="wx-src">${esc(wxSourceLine())}</div>
    <h2 class="h-sec">Le séjour en bref</h2>
    <ul class="menu">
      <li><a href="#/voyage">${ico('plane')}<span>${esc(D.ui.menu_vols)}<span class="sub">${esc(D.ui.menu_vols_sub)}</span></span>${ico('chev','chev')}</a></li>
      <li><a href="#/voyage">${ico('home')}<span>${esc(D.ui.menu_stay)}<span class="sub">${esc(D.ui.menu_stay_sub)}</span></span>${ico('chev','chev')}</a></li>
      <li><a href="#/checklist">${ico('check')}<span>Checklist<span class="sub">${ckSummary()}</span></span>${ico('chev','chev')}</a></li>
      <li><a href="#/verifier">${ico('alert')}<span>À vérifier avant de partir<span class="sub">${D.to_verify.length} points encore ouverts</span></span>${ico('chev','chev')}</a></li>
    </ul>
    <p class="foot">Carnet préparé le ${esc(new Date(D.meta.prepared + 'T12:00:00').toLocaleDateString('fr-FR', {day:'numeric', month:'long', year:'numeric'}))}. Chaque fiche indique si l'information est confirmée, probable, un avis personnel ou à vérifier.</p>
  </div>`;
};
let statusTimer = null;
AFTER.accueil = () => {
  HKArt.mount($('#hero-art'), {id:'h', seed:11});
  clearInterval(statusTimer);
  statusTimer = setInterval(() => { const el = $('#status'); if (el && document.body.dataset.route === 'accueil') el.innerHTML = statusHTML(); else clearInterval(statusTimer); }, 30000);
};
function nextRow(i){
  const p = i.ref && PL[i.ref];
  return `<li><span class="t num">${i.time.replace(':','h')}</span><button type="button" ${p ? `data-place="${p.id}"` : ''}>${esc(i.title)}<br><span class="muted small">${esc(longDate(i.day))}</span></button></li>`;
}

/* Météo */
function wxDays(){
  const live = store.get('wxlive', null);
  return D.weather.days.map(w => {
    const l = live && live.days && live.days[w.d];
    return l ? Object.assign({}, w, l) : w;
  });
}
function wxSourceLine(){
  const live = store.get('wxlive', null);
  if (live && live.ts) return `Prévision officielle HKO, actualisée le ${new Date(live.ts).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}.`;
  return `${D.weather.source}. Actualisation automatique dès que le téléphone est en ligne.`;
}
async function liveWeather(){
  const last = store.get('wxlive', null);
  if (last && Date.now() - last.ts < 3*3600*1000) return;
  try{
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 7000);
    const r = await fetch(D.weather.live_api, {signal:ctl.signal});
    if (!r.ok) return;
    const j = await r.json();
    const days = {};
    (j.weatherForecast || []).forEach(f => {
      const d = `${f.forecastDate.slice(0,4)}-${f.forecastDate.slice(4,6)}-${f.forecastDate.slice(6,8)}`;
      const psr = {'High':'Élevé','Medium High':'Assez élevé','Medium':'Moyen','Medium Low':'Assez faible','Low':'Faible'}[f.PSR] || f.PSR;
      const txt = (f.forecastWeather || '').toLowerCase();
      const icon = /rain|shower|thunder/.test(txt) ? 'rain' : /sunny period|sunny interval|fine/.test(txt) && /cloud/.test(txt) ? 'partly' : /cloud|overcast/.test(txt) ? 'cloud' : 'sun';
      days[d] = {t:`${f.forecastMintemp.value}-${f.forecastMaxtemp.value}`, psr, icon, en:f.forecastWeather};
    });
    if (!Object.keys(days).length) return;
    store.set('wxlive', {ts:Date.now(), days});
    const el = $('#wx'); if (el){ el.innerHTML = wxHTML(); const src = $('#wx-src'); if (src) src.textContent = wxSourceLine(); }
  }catch(e){ /* hors ligne ou API indisponible : on garde la prévision enregistrée */ }
}

/* Programme */
VIEWS.programme = (id) => {
  const d = D.days.find(x => x.id === id) || todayDay() || D.days[0];
  const tdy = hkDate(now()); const n = now().getTime();
  const pills = D.days.map(x => `<a href="#/programme/${x.id}" aria-current="${x.id===d.id}" aria-label="${x.dow} ${x.num} ${x.month}"><span class="n num">${x.num}</span><span class="w">${x.label.split(' ')[0]}</span>${x.date===tdy?'<span class="today-dot" aria-hidden="true"></span>':''}</a>`).join('');
  const items = d.items.map((i, k) => {
    const t = at(d.date, i.time).getTime(); const nx = d.items[k+1] ? at(d.date, d.items[k+1].time).getTime() : t + 90*60000;
    const cls = (n >= t && n < nx) ? 'now' : (n >= nx ? 'past' : '');
    const p = i.ref && PL[i.ref];
    const meta = [];
    if (p && p.price && i.kind !== 'transport') meta.push(`<span class="pill ink">${esc(shortPrice(p.price))}</span>`);
    if (p && p.duration && i.kind === 'visite') meta.push(`<span class="pill">${ico('clock')} ${esc(p.duration)}</span>`);
    if (p && p.booking) meta.push(`<span class="pill red">Réserver</span>`);
    return `<li class="tl ${cls}" data-kind="${i.kind}"><span class="t num">${i.time.replace(':','h')}</span><span class="dot" aria-hidden="true"></span>
      <button class="tl-body" type="button" ${p ? `data-place="${p.id}"` : 'disabled'}>
        <div class="tl-title">${esc(i.title)}</div>
        ${i.note ? `<div class="tl-note">${esc(i.note)}</div>` : ''}
        ${i.transit ? `<div class="tl-transit">${ico('walk')}<span>${esc(i.transit)}</span></div>` : ''}
        ${meta.length ? `<div class="tl-meta">${meta.join('')}</div>` : ''}
      </button></li>`;
  }).join('');
  return `<div class="wrap">
    <nav class="days" aria-label="Jours du séjour">${pills}</nav>
    <header class="day-head">
      <span class="wm" aria-hidden="true">${esc(d.zh)}</span>
      <div class="date">${esc(longDate(d))}</div>
      <h3>${esc(d.title)}</h3>
      <p>${esc(d.theme)}</p>
    </header>
    <div class="facts">
      <div class="fact">${ico('map')}<span>${esc(d.area)}</span></div>
      <div class="fact">${ico(wxIcon(d.date))}<span>${esc(wxText(d))}</span></div>
      <div class="fact">${ico('coin')}<span>Budget estimé : ${money(d.budget.hkd)} <span class="muted">(${esc(d.budget.note)})</span></span></div>
      ${d.closed ? `<div class="fact warn">${ico('alert')}<span>${esc(d.closed)}</span></div>` : ''}
    </div>
    <ol class="timeline">${items}</ol>
    <div class="box rain"><h4>Plan B en cas de pluie</h4><div>${esc(d.rain)}</div></div>
    <nav class="pager" aria-label="Autres jours">${prevNext(d)}</nav>
  </div>`;
};
function wxIcon(date){ const w = wxDays().find(x => x.d === date); return w ? w.icon : 'sun'; }
function wxText(d){ const w = wxDays().find(x => x.d === d.date); const live = store.get('wxlive', null); return w && live && live.days && live.days[d.date] ? `${w.t} °C · pluie ${w.psr.toLowerCase()} (HKO, actualisé)` : d.weather; }
function shortPrice(s){ return s.split(' · ')[0].split('(')[0].trim(); }
function prevNext(d){
  const i = D.days.indexOf(d); const p = D.days[i-1], n = D.days[i+1];
  const prev = p ? `<a class="btn" href="#/programme/${p.id}"><span class="stack"><small>Jour précédent</small>${esc(longDate(p))}</span></a>` : '<span></span>';
  const next = n ? `<a class="btn primary next" href="#/programme/${n.id}"><span class="stack"><small>Jour suivant</small>${esc(longDate(n))}</span></a>` : `<a class="btn primary next" href="#/voyage"><span class="stack"><small>Retour</small>${esc(D.ui.return_btn)}</span></a>`;
  return prev + next;
}

/* Carte */
const MAP_FILTERS = [['tout','Tout'],['logement','Logement'],['incontournable','À voir'],['musee','Musées'],['vue','Points de vue'],['marche','Marchés'],['resto','Restaurants'],['streetfood','Street food'],['cafe','Cafés & desserts'],['bar','Bars'],['shopping','Shopping'],['transport','Transports'],['urgence','Urgences']];
VIEWS.carte = () => {
  const f = store.get('mapf', 'tout');
  return `<div class="mapview">
    <div class="filters" role="toolbar" aria-label="Filtrer la carte">${MAP_FILTERS.map(([k,l]) => `<button class="chip" type="button" data-mapf="${k}" aria-pressed="${f===k}">${k!=='tout'?`<span class="sw" style="background:${CATS[k].color}"></span>`:''}${l}</button>`).join('')}</div>
    <div id="map" role="application" aria-label="Carte interactive"></div>
    <div class="map-tools"><button type="button" id="m-streets" aria-pressed="${store.get('streets', true)}" aria-label="Afficher ou masquer les rues">${ico('map')}</button><button type="button" id="m-home" aria-label="Centrer sur le logement">${ico('home')}</button><button type="button" id="m-loc" aria-label="Me localiser">${ico('target')}</button></div>
    <div class="map-note hidden" id="map-note" role="status"></div>
  </div>`;
};
const OSM_TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const DISTRICTS = [
  ['Mong Kok', 22.3193, 114.1694], ['Yau Ma Tei', 22.3127, 114.1706], ['Jordan', 22.3049, 114.1722], ['Tsim Sha Tsui', 22.2976, 114.1722],
  ['Sham Shui Po', 22.3307, 114.1622], ['Kowloon City', 22.3282, 114.1915], ['Wong Tai Sin', 22.3417, 114.1934], ['West Kowloon', 22.3030, 114.1600],
  ['Central', 22.2819, 114.1580], ['Sheung Wan', 22.2864, 114.1508], ['Admiralty', 22.2790, 114.1650], ['Wan Chai', 22.2773, 114.1729],
  ['Causeway Bay', 22.2803, 114.1838], ['Happy Valley', 22.2690, 114.1830], ['The Peak', 22.2705, 114.1500], ['Tung Chung', 22.2890, 113.9419],
  ['Ngong Ping', 22.2560, 113.9010], ['Lantau', 22.2600, 113.9600], ['Victoria Harbour', 22.2900, 114.1650, 'water']
];
let streetLayer = null, labelLayer = null;
async function streetsReachable(){
  const c = store.get('osmok', null);
  if (c && Date.now() - c.ts < 3 * 3600e3) return c.ok;
  if (!navigator.onLine) return false;
  try {
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 6000);
    const r = await fetch('https://tile.openstreetmap.org/12/3347/1787.png', {mode:'cors', cache:'no-store', signal:ctl.signal});
    const ok = r.ok && /^image\//.test(r.headers.get('content-type') || '');
    store.set('osmok', {ts:Date.now(), ok}); return ok;
  } catch(e){ return false; }
}
function mapNote(t){ const n = $('#map-note'); if (!n) return; n.textContent = t || ''; n.classList.toggle('hidden', !t); }
async function setStreets(on){
  store.set('streets', on);
  const b = $('#m-streets'); if (b) b.setAttribute('aria-pressed', String(on));
  if (!MAP) return;
  if (!on){ if (streetLayer){ streetLayer.remove(); streetLayer = null; } if (labelLayer && !MAP.hasLayer(labelLayer)) labelLayer.addTo(MAP); mapNote('Carte simplifiée : côtes et quartiers seulement.'); return; }
  if (!(await streetsReachable())){ mapNote('Rues indisponibles pour le moment (hors connexion ?) : carte simplifiée.'); return; }
  if (!MAP || streetLayer) return;
  let loaded = 0, errors = 0;
  streetLayer = L.tileLayer(OSM_TILES, {maxZoom:19, crossOrigin:true, attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'})
    .on('tileload', () => { loaded++; })
    .on('tileerror', () => { errors++; if (errors > 8 && !loaded && streetLayer){ streetLayer.remove(); streetLayer = null; store.set('osmok', {ts:Date.now(), ok:false}); if (labelLayer) labelLayer.addTo(MAP); mapNote('Rues indisponibles pour le moment : carte simplifiée.'); } })
    .addTo(MAP);
  streetLayer.bringToBack();
  if (labelLayer) labelLayer.remove();
  mapNote('');
}
AFTER.carte = async () => {
  if (!window.L){ $('#map').innerHTML = '<p class="empty" style="padding:20px">La carte n\'a pas pu se charger. Rechargez la page une fois connecté.</p>'; return; }
  MAP = L.map('map', {zoomControl:false, attributionControl:true}).setView([PL.home.lat, PL.home.lng], 15);
  L.control.zoom({position:'topleft'}).addTo(MAP);
  MAP.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
  MAP.attributionControl.addAttribution('Côtes simplifiées d\'après GSHHG et © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>');
  try {
    const land = await (await fetch('land.json')).json();
    if (MAP){
      MAP.createPane('land'); MAP.getPane('land').style.zIndex = 150;   // sous les tuiles de rues (200)
      L.geoJSON(land, {interactive:false, pane:'land', renderer:L.svg({pane:'land'}), style:{color:'#9DC4B5', weight:1, fillColor:'#FFFFFF', fillOpacity:1}}).addTo(MAP);
    }
  } catch(e){}
  if (!MAP) return;
  labelLayer = L.layerGroup(DISTRICTS.map(([t, lat, lng, k]) => L.marker([lat, lng], {interactive:false, keyboard:false, icon:L.divIcon({className:'dlabel' + (k ? ' water' : ''), html:esc(t), iconSize:[120, 18], iconAnchor:[60, 9]})})));
  labelLayer.addTo(MAP);
  drawMarkers(store.get('mapf','tout'));
  $('#m-home').onclick = () => MAP.setView([PL.home.lat, PL.home.lng], 16);
  $('#m-loc').onclick = locate;
  $('#m-streets').onclick = () => setStreets(!store.get('streets', true));
  setStreets(store.get('streets', true));
};
function drawMarkers(f){
  markers.forEach(m => m.remove()); markers = [];
  D.places.filter(p => p.lat && (f === 'tout' || p.cat === f)).forEach(p => {
    const c = CATS[p.cat] || CATS.incontournable;
    const home = p.id === 'home';
    const icon = L.divIcon({className:'', html:`<div class="mk ${home?'home':''}" style="background:${home?'#D7262E':c.color}">${ico(c.icon)}</div>`, iconSize: home?[38,38]:[30,30], iconAnchor: home?[19,38]:[15,30], popupAnchor:[0,-30]});
    const m = L.marker([p.lat, p.lng], {icon, title:p.name, zIndexOffset: home?1000:0}).addTo(MAP);
    m.bindPopup(`<div class="pop"><b>${esc(p.name)}</b>${p.zh?`<span class="zh">${esc(p.zh)}</span>`:''}<div class="small muted">${esc(c.label)}, ${esc(p.area||'')}${p.approx?' (position approximative)':''}</div><div class="row"><button type="button" data-place="${p.id}">Voir la fiche</button><a class="go" href="${p.directions}" target="_blank" rel="noopener">Itinéraire</a></div></div>`);
    markers.push(m);
  });
  if (markers.length && f !== 'tout'){ const g = L.featureGroup(markers); MAP.fitBounds(g.getBounds().pad(0.2), {maxZoom:15}); }
}
let locMarker = null;
function locate(){
  if (!navigator.geolocation){ toast('Géolocalisation indisponible'); return; }
  navigator.geolocation.getCurrentPosition(pos => {
    const ll = [pos.coords.latitude, pos.coords.longitude];
    if (locMarker) locMarker.remove();
    locMarker = L.circleMarker(ll, {radius:9, color:'#fff', weight:3, fillColor:'#2F6FED', fillOpacity:1}).addTo(MAP);
    MAP.setView(ll, 16);
  }, () => toast('Position refusée ou introuvable'), {enableHighAccuracy:true, timeout:10000});
}

/* Adresses */
const FOOD_F = [['tout','Tout'],['Cha chaan teng','Cha chaan teng'],['Nouilles','Nouilles'],['Dim sum','Dim sum'],['street','Street food'],['Rôtisserie','Rôtisserie'],['douceur','Desserts & cafés'],['bar','Bars'],['autre','Autres cuisines']];
VIEWS.adresses = () => {
  const f = store.get('foodf', 'tout');
  return `<div class="wrap">
    <h2 class="h-sec">Où manger</h2>
    <p class="lead">Les adresses retenues du dossier, vérifiées quand c'était possible. Touchez une adresse pour la fiche complète.</p>
    <input class="search" type="search" id="q" placeholder="Rechercher un nom, un plat, un quartier" aria-label="Rechercher">
    <div class="filters" role="toolbar" aria-label="Filtrer les adresses">${FOOD_F.map(([k,l]) => `<button class="chip" type="button" data-foodf="${k}" aria-pressed="${f===k}">${l}</button>`).join('')}</div>
    <ul class="plist" id="plist"></ul>
  </div>`;
};
AFTER.adresses = () => {
  renderFood();
  $('#q').addEventListener('input', () => {
    if ($('#q').value.trim() && store.get('foodf', 'tout') !== 'tout'){ store.set('foodf', 'tout'); document.querySelectorAll('[data-foodf]').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.foodf === 'tout'))); }
    renderFood();
  });
};
function foodMatch(p, f){
  if (!['resto','cafe','streetfood','bar'].includes(p.cat)) return false;
  if (f === 'tout') return true;
  if (f === 'street') return p.cat === 'streetfood' || p.id === 'dundas';
  if (f === 'douceur') return p.cat === 'cafe';
  if (f === 'bar') return p.cat === 'bar';
  if (f === 'autre') return ['Halal chinois','Philippin','Shanghaïen','Indien','Fruits de mer'].includes(p.sub);
  return p.sub === f;
}
function renderFood(){
  const f = store.get('foodf','tout'); const q = ($('#q') && $('#q').value || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  const ORDER = {resto:0, streetfood:1, cafe:2, bar:3};
  const list = D.places.filter(p => foodMatch(p, f)).sort((a, b) => ORDER[a.cat] - ORDER[b.cat]).filter(p => !q || [p.name, p.zh, p.area, p.order, p.summary, p.sub].join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').includes(q));
  $('#plist').innerHTML = list.length ? list.map(placeRow).join('') : '<li class="empty">Aucune adresse ne correspond. Essayez un autre filtre.</li>';
}
function placeRow(p){
  const c = CATS[p.cat] || CATS.incontournable;
  const mt = [];
  if (p.price) mt.push(`<span class="pill ink">${esc(shortPrice(p.price))}</span>`);
  if (p.michelin) mt.push(`<span class="pill red">${esc(/michelin/i.test(p.michelin) ? p.michelin : 'Michelin ' + p.michelin)}</span>`);
  if (p.hours) mt.push(`<span class="pill">${esc(p.hours.split(' · ')[0])}</span>`);
  return `<li class="prow"><span class="ic" style="background:${c.color}">${ico(c.icon)}</span>
    <button class="open" type="button" data-place="${p.id}"><div class="nm">${esc(p.name)}${p.zh?`<span class="zh">${esc(p.zh)}</span>`:''}</div>
    <div class="ds">${esc(p.order || p.summary || '')}</div><div class="mt"><span class="pill ink">${esc(p.area||'')}</span>${mt.join('')}${badge(p.status)}</div></button>
    ${favBtn(p.id)}</li>`;
}
function favBtn(id){ const on = favs.has(id); return `<button class="fav" type="button" data-fav="${id}" aria-pressed="${on}" aria-label="${on?'Retirer des favoris':'Ajouter aux favoris'}">${ico('heart')}</button>`; }

/* Plus */
VIEWS.plus = () => `<div class="wrap">
  <h2 class="h-sec">Tout le carnet</h2>
  <ul class="menu">${NAV.filter(n=>!n.tab).map(n => `<li><a href="#/${n.r}">${ico(n.i)}<span>${n.l}</span>${ico('chev','chev')}</a></li>`).join('')}
  <li><a href="#/libres">${ico('list')}<span>Activités libres et pièges<span class="sub">Si vous avez du temps, et ce qu'il vaut mieux éviter</span></span>${ico('chev','chev')}</a></li></ul>
  <h2 class="h-sec">Réglages</h2>
  <ul class="menu"><li><a href="#/plus" id="lockme">${ico('lock')}<span>Verrouiller ce téléphone<span class="sub">Le mot de passe sera redemandé à la prochaine ouverture</span></span></a></li></ul>
  <p class="foot">Coches, favoris et budget sont enregistrés sur ce téléphone uniquement : chacun des trois a les siens.</p>
</div>`;
AFTER.plus = () => { $('#lockme').onclick = (e) => { e.preventDefault(); store.del('k'); toast('Verrouillé. Rechargement…'); setTimeout(()=>location.reload(), 700); }; };

/* Mon voyage */
VIEWS.voyage = () => {
  const s = D.stay;
  const fl = D.flights.map(f => `<article class="flight"><div class="top"><span class="code">${esc(f.code)}</span><span class="pill">${esc(f.dir)} : ${esc(f.date.charAt(0).toLowerCase() + f.date.slice(1))}</span></div>
    <div class="legs"><div><div class="tm num">${esc(f.dep_time.replace(':','h'))}</div><div class="pl">${esc(f.dep)}<br><span class="muted">${esc(f.dep_term)}</span></div></div><div class="arrow">${ico('plane')}</div>
    <div><div class="tm num">${esc(f.arr_time.replace(':','h'))}</div><div class="pl">${esc(f.arr)}, ${esc(f.arr_date.charAt(0).toLowerCase() + f.arr_date.slice(1))}<br><span class="muted">${esc(f.arr_term)}</span></div></div></div>
    <dl class="kv"><dt>Durée</dt><dd>${esc(f.duration)}</dd><dt>Appareil</dt><dd>${esc(f.aircraft)}</dd><dt>Bagages</dt><dd>${esc(f.bags)}</dd></dl>
    <div class="note">${esc(f.note)}</div></article>`).join('');
  return `<div class="wrap">
    <h2 class="h-sec">Vols Air France</h2>${fl}
    <div class="actions"><a class="btn" href="https://www.airfrance.fr/" target="_blank" rel="noopener">${ico('ext')}Air France</a><a class="btn" href="https://www.flightradar24.com/data/flights/af185" target="_blank" rel="noopener">${ico('plane')}Suivre le vol</a></div>
    <h2 class="h-sec">Logement</h2>
    ${addrCard()}
    <dl class="kv"><dt>Hôte</dt><dd>${esc(s.host)} (messagerie ${esc(D.ui.platform)})</dd><dt>Arrivée</dt><dd>${esc(s.checkin)}</dd><dt>Départ</dt><dd>${esc(s.checkout)}</dd><dt>Voyageurs</dt><dd>${s.guests}</dd></dl>
    <div class="actions"><a class="btn" href="${esc(D.ui.platform_url)}" target="_blank" rel="noopener">${ico('ext')}Mes voyages ${esc(D.ui.platform)}</a><a class="btn primary" href="${PL.home.maps}" target="_blank" rel="noopener">${ico('nav')}Google Maps</a></div>
    <h2 class="h-sec">Entre l'aéroport et le logement</h2>
    ${D.transfers.map(t => `<div class="box"><h4>${esc(t.title)}</h4><div>${esc(t.text)} ${badge(t.status)}</div></div>`).join('')}
  </div>`;
};
function addrCard(){
  const s = D.stay;
  return `<div class="addr-card"><div class="small">À montrer au chauffeur</div><span class="zh">${esc(s.zh_address)}</span><div class="en">${esc(s.address)}</div>
    <div class="btns"><button class="btn" type="button" data-zh="home">${ico('eye')}Plein écran</button><button class="btn" type="button" data-copy="${esc(s.address)}">${ico('copy')}Copier</button><a class="btn" href="${PL.home.maps}" target="_blank" rel="noopener">${ico('nav')}Maps</a></div></div>`;
}

/* Guide */
VIEWS.guide = () => `<div class="wrap">
  <h2 class="h-sec">Guide pratique</h2>
  ${D.guide.map(g => `<details class="acc"><summary>${esc(g.title)} ${badge(g.status)}</summary><div class="in"><ul>${g.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div></details>`).join('')}
  <details class="acc" open><summary>Cantonais de survie</summary><div class="in">
    <p class="small muted">Touchez une phrase pour l'afficher en grand. Prononciation approchée de l'auteur du dossier (avis personnel).</p>
    <table class="phr"><tbody>${D.phrases.map((p,k) => `<tr><td><button type="button" data-phrase="${k}"><span class="zhc">${esc(p.zh)}</span><br><span class="small muted">${esc(p.jp)}, « ${esc(p.approx)} »</span></button></td><td>${esc(p.fr)}</td></tr>`).join('')}</tbody></table>
  </div></details>
</div>`;

/* Activités libres */
VIEWS.libres = () => `<div class="wrap">
  <h2 class="h-sec">Si vous avez du temps</h2>
  <ul class="plist">${D.secondary.map(s => `<li class="prow" style="grid-template-columns:1fr"><div><div class="nm">${esc(s.name)}</div><div class="ds">${esc(s.desc)}</div><div class="mt">${badge(s.status)}</div></div></li>`).join('')}</ul>
  <h2 class="h-sec">À éviter</h2>
  <ul class="tips">${D.avoid.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
  <div class="box warn"><h4>${esc(D.ui.festival_title)}</h4><div>${esc(D.ui.festival_text)}</div></div>
</div>`;

/* Budget */
VIEWS.budget = () => `<div class="wrap">
  <h2 class="h-sec">Budget</h2>
  <p class="lead">Montants indicatifs par personne, hors vols et logement, à ajuster. Cochez ce qui est payé.</p>
  <div class="budget-tools"><div class="seg" role="group" aria-label="Affichage"><button type="button" data-bmode="1">Par personne</button><button type="button" data-bmode="3">Pour 3</button></div>
  <div class="seg" role="group" aria-label="Devise"><button type="button" data-bcur="hkd">HKD</button><button type="button" data-bcur="eur">EUR</button></div></div>
  <div id="bwrap"></div>
  <div class="box"><h4>Ajouter une dépense</h4><div class="addline"><input id="nl-label" placeholder="Libellé"><input id="nl-val" type="number" inputmode="decimal" placeholder="HK$"><button class="btn primary" type="button" id="nl-add">Ajouter</button></div></div>
  <div class="btotal"><span>Total <span id="bt-sub" class="small"></span></span><span class="v num" id="bt-v"></span></div>
  <p class="foot">Taux : 1 € = ${fmt(fx(),4)} HKD (BCE, 27/11/2026). Les estimations « Avis personnel » sont calculées à partir des repères de prix du dossier.</p>
</div>`;
function budgetState(){ return store.get('budget', {}); }
AFTER.budget = () => {
  const draw = () => {
    const st = budgetState(); const mode = store.get('bmode', 1); const cur = store.get('bcur', 'hkd');
    document.querySelectorAll('[data-bmode]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.bmode === mode)));
    document.querySelectorAll('[data-bcur]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bcur === cur)));
    const cats = JSON.parse(JSON.stringify(D.budget));
    let divers = cats.find(x => x.cat === 'Divers'); if (!divers){ divers = {cat:'Divers', lines:[]}; cats.push(divers); }
    (st.custom || []).forEach(c => divers.lines.push({label:c.label, hkd:c.hkd, status:'A', custom:c.id}));
    let total = 0, paid = 0;
    const show = v => cur === 'hkd' ? `HK$${fmt(v*mode)}` : `${fmt(eur(v*mode))} €`;
    $('#bwrap').innerHTML = cats.map((c, ci) => {
      let sub = 0;
      const rows = c.lines.map((l, li) => {
        const key = l.custom != null ? `c:${l.custom}` : `${ci}:${li}:${l.label}`;
        const v = st.v && st.v[key] != null ? st.v[key] : l.hkd; const done = st.d && st.d[key];
        sub += +v || 0; total += +v || 0; if (done) paid += +v || 0;
        return `<div class="bline ${done?'done':''}"><input type="checkbox" data-bdone="${esc(key)}" ${done?'checked':''} aria-label="Payé : ${esc(l.label)}">
          <div class="lbl">${esc(l.label)}<small>${l.custom != null ? `Ajouté par vous, <button type="button" class="linkish" data-bdel="${esc(l.custom)}">supprimer</button>` : STATUS[l.status]}</small></div>
          <input type="number" inputmode="decimal" min="0" step="1" value="${v}" data-bval="${esc(key)}" aria-label="Montant en HKD par personne : ${esc(l.label)}"></div>`;
      }).join('');
      return `<section class="bcat"><h4><span>${esc(c.cat)}</span><span class="num">${show(sub)}</span></h4>${rows}</section>`;
    }).join('');
    $('#bt-v').textContent = show(total);
    $('#bt-sub').textContent = `${mode===3?'pour vous trois':'par personne'}, dont ${show(paid)} déjà payés`;
  };
  draw();
  $('#bwrap').addEventListener('change', e => {
    const st = budgetState(); st.v = st.v || {}; st.d = st.d || {};
    if (e.target.dataset.bval) st.v[e.target.dataset.bval] = Math.max(0, +e.target.value || 0);
    if (e.target.dataset.bdone) st.d[e.target.dataset.bdone] = e.target.checked;
    store.set('budget', st); draw();
  });
  $('#bwrap').addEventListener('click', e => {
    const b = e.target.closest('[data-bdel]'); if (!b) return;
    const st = budgetState(); const id = b.dataset.bdel;
    st.custom = (st.custom || []).filter(c => String(c.id) !== id);
    if (st.v) delete st.v[`c:${id}`]; if (st.d) delete st.d[`c:${id}`];
    store.set('budget', st); draw(); toast('Dépense supprimée');
  });
  document.querySelectorAll('[data-bmode]').forEach(b => b.onclick = () => { store.set('bmode', +b.dataset.bmode); draw(); });
  document.querySelectorAll('[data-bcur]').forEach(b => b.onclick = () => { store.set('bcur', b.dataset.bcur); draw(); });
  $('#nl-add').onclick = () => {
    const l = $('#nl-label').value.trim(), raw = $('#nl-val').value, v = +raw;
    if (!l || raw === '' || !(v >= 0)) { toast('Indiquez un libellé et un montant en HK$'); return; }
    const st = budgetState(); st.custom = st.custom || []; st.custom.push({id: Date.now().toString(36), label:l, hkd:v});
    store.set('budget', st); $('#nl-label').value = ''; $('#nl-val').value = ''; draw(); toast('Dépense ajoutée');
  };
};

/* Checklist */
function ckState(){ return store.get('ck', {}); }
function ckSummary(){ const st = ckState(); let n=0, t=0; D.checklist.forEach(g => g.items.forEach((_, k) => { t++; if (st[`${g.id}:${k}`]) n++; })); return `${n} sur ${t} cochés`; }
VIEWS.checklist = () => {
  const st = ckState();
  return `<div class="wrap"><h2 class="h-sec">Checklist</h2><p class="lead">Les coches restent enregistrées sur ce téléphone.</p>
  ${D.checklist.map(g => { const n = g.items.filter((_, k) => st[`${g.id}:${k}`]).length; return `<section class="ck"><h4><span>${esc(g.title)}</span><span class="c num">${n}/${g.items.length}</span></h4><div style="padding:0 14px"><div class="progress"><i style="width:${Math.round(100*n/g.items.length)}%"></i></div></div>
    ${g.items.map((it, k) => `<label><input type="checkbox" data-ck="${g.id}:${k}" ${st[`${g.id}:${k}`]?'checked':''}><span>${esc(it)}</span></label>`).join('')}</section>`; }).join('')}
  </div>`;
};
AFTER.checklist = () => {
  $('#view').querySelectorAll('.ck').forEach(sec => sec.addEventListener('change', e => {
    if (!e.target.dataset.ck) return;
    const st = ckState(); st[e.target.dataset.ck] = e.target.checked; store.set('ck', st);
    const boxes = sec.querySelectorAll('input[data-ck]'); const n = [...boxes].filter(b => b.checked).length;
    sec.querySelector('.c').textContent = `${n}/${boxes.length}`; sec.querySelector('.progress i').style.width = `${Math.round(100 * n / boxes.length)}%`;
  }));
};

/* Favoris */
VIEWS.favoris = () => {
  const list = [...favs].map(id => PL[id]).filter(Boolean);
  return `<div class="wrap"><h2 class="h-sec">Favoris</h2>${list.length ? `<ul class="plist">${list.map(placeRow).join('')}</ul>` : `<p class="empty">Aucun favori pour l'instant. Touchez le cœur sur une adresse ou une fiche pour l'enregistrer ici.</p><a class="btn primary" href="#/adresses">Parcourir les adresses</a>`}</div>`;
};

/* Urgences */
VIEWS.urgences = () => `<div class="wrap">
  <h2 class="h-sec">Urgences</h2>
  ${addrCard()}
  <ul class="sos-list">${D.emergency.map(e => `<li><span>${esc(e.label)}</span><a href="tel:${e.tel}">${esc(e.value)}</a></li>`).join('')}</ul>
  ${PL.qeh ? `<div class="box warn"><h4>${esc(PL.qeh.name)}</h4><div>${esc(PL.qeh.address)}.${PL.qeh.price ? ' ' + esc(PL.qeh.price) + '.' : ''}</div><div class="actions"><a class="btn red" href="${PL.qeh.directions}" target="_blank" rel="noopener">${ico('nav')}Itinéraire</a><a class="btn" href="tel:+85235068888">${ico('phone')}Appeler</a></div></div>` : ''}
  ${PL.consulat ? `<div class="box"><h4>${esc(PL.consulat.name)}</h4><div>${esc(PL.consulat.address)}, MTR Admiralty.</div><div class="actions"><a class="btn" href="${PL.consulat.maps}" target="_blank" rel="noopener">${ico('nav')}Google Maps</a><a class="btn" href="tel:+85237529900">${ico('phone')}Appeler</a></div></div>` : ''}
  <div class="box"><h4>Vols</h4><div>${esc(D.ui.urg_vols)}</div></div>
  <div class="box"><h4>Réflexes</h4><ul class="tips"><li>999 pour police, pompiers et ambulance.</li><li>Les urgences publiques facturent HK$1 230 par passage aux non-résidents : gardez l'attestation d'assurance sur le téléphone.</li><li>Carte bancaire perdue : numéro au dos de la carte ou appli de la banque.</li><li>Typhon ou pluie noire : suivre MyObservatory et rester à l'intérieur.</li></ul></div>
</div>`;

/* À vérifier */
VIEWS.verifier = () => `<div class="wrap"><h2 class="h-sec">À vérifier avant de partir</h2><p class="lead">Ce que les sources n'ont pas permis de confirmer, et où le vérifier.</p>
  <ul class="plist">${D.to_verify.map(v => `<li class="prow" style="grid-template-columns:44px 1fr"><span class="ic" style="background:#B42318">${ico('alert')}</span><div><div class="nm">${esc(v.what)}</div><div class="ds">${esc(v.why)}</div><div class="mt"><span class="pill">${esc(v.how)}</span></div></div></li>`).join('')}</ul></div>`;

/* Sources */
VIEWS.sources = () => `<div class="wrap"><h2 class="h-sec">Sources</h2>
  <p class="lead">${esc(D.ui.sources_lead)}</p>
  <div class="box"><h4>Légende de fiabilité</h4><ul class="legend">
    <li>${badge('C')}<span>lu sur une page officielle ou une source primaire</span></li>
    <li>${badge('P')}<span>source secondaire sérieuse, non confirmée officiellement</span></li>
    <li>${badge('A')}<span>opinion, conseil ou estimation calculée</span></li>
    <li>${badge('V')}<span>non confirmé : à contrôler avant de compter dessus</span></li></ul></div>
  <ul class="src-list">${D.sources.map(s => `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>` : esc(s.title)}</li>`).join('')}</ul>
  <p class="foot">Illustrations originales. Rues © contributeurs OpenStreetMap (ODbL) ; côtes simplifiées d'après GSHHG et OpenStreetMap. Carte : Leaflet. Polices Sofia Sans (SIL OFL). Aucune photo : les boutons « Photos et avis » ouvrent Google Maps.</p></div>`;

/* ---------------- Fiche lieu ---------------- */
function openPlace(id){
  const p = PL[id]; if (!p) return;
  const c = CATS[p.cat] || CATS.incontournable;
  const kv = [];
  if (p.hours) kv.push(['Horaires', p.hours]);
  if (p.price) kv.push(['Prix', p.price]);
  if (p.duration) kv.push(['Durée', p.duration]);
  if (p.booking) kv.push(['Réservation', p.booking]);
  if (p.rating) kv.push(['Note', p.rating + ', relevée dans le dossier du 28/11']);
  if (p.michelin) kv.push(['Michelin', p.michelin]);
  kv.push(['Adresse', p.address + (p.approx ? ' (position approximative sur la carte)' : '')]);
  const srcs = (p.sources||[]).map(s => D.sources.find(x => x.id === s)).filter(Boolean);
  const days = D.days.filter(d => d.items.some(i => i.ref === id)).map(d => `<a class="pill" href="#/programme/${d.id}">${esc(d.label)}</a>`).join(' ');
  const html = `<div class="grab" aria-hidden="true"></div>
    <div class="sheet-head"><span class="ic" style="background:${c.color}">${ico(c.icon)}</span><div><h3 id="sheet-title">${esc(p.name)}</h3>${p.zh?`<div class="zhbig">${esc(p.zh)}</div>`:''}<div class="tl-meta"><span class="pill ink">${esc(c.label)}</span><span class="pill ink">${esc(p.area||'')}</span>${badge(p.status)}</div></div>
    <button class="sheet-close" type="button" data-close aria-label="Fermer">${ico('close')}</button></div>
    <div class="sheet-body">
      ${p.summary ? `<p>${esc(p.summary)}</p>` : ''}
      ${p.order ? `<div class="order"><b>Quoi commander</b>${esc(p.order)}</div>` : ''}
      <dl class="kv">${kv.map(([k,v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      ${p.tips && p.tips.length ? `<ul class="tips">${p.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      <div class="actions">
        <a class="btn primary" href="${p.directions}" target="_blank" rel="noopener">${ico('nav')}Itinéraire</a>
        <a class="btn" href="${p.maps}" target="_blank" rel="noopener">${ico('photo')}Photos et avis</a>
        ${p.zh ? `<button class="btn" type="button" data-zhp="${p.id}">${ico('eye')}Montrer en chinois</button>` : ''}
        <button class="btn" type="button" data-copy="${esc(p.address)}">${ico('copy')}Copier l'adresse</button>
        ${(p.links||[]).map(l => `<a class="btn wide" href="${esc(l.url)}" target="_blank" rel="noopener">${ico('ext')}${esc(l.label)}</a>`).join('')}
        <button class="btn wide" type="button" data-fav="${p.id}" data-favtext aria-pressed="${favs.has(p.id)}">${ico('heart')}<span>${favs.has(p.id) ? 'Dans vos favoris' : 'Ajouter aux favoris'}</span></button>
      </div>
      ${days ? `<p class="small">Au programme : ${days}</p>` : ''}
      ${srcs.length ? `<p class="small muted">Sources : ${srcs.map(s => s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>` : esc(s.title)).join(' ; ')}</p>` : ''}
    </div>`;
  showSheet(html);
}
let lastFocus = null;
function showSheet(html){
  closeSheet(true);
  lastFocus = document.activeElement;
  const bg = document.createElement('div'); bg.className = 'sheet-bg'; bg.dataset.close = '1';
  const sh = document.createElement('div'); sh.className = 'sheet'; sh.setAttribute('role','dialog'); sh.setAttribute('aria-modal','true'); sh.setAttribute('aria-labelledby','sheet-title'); sh.innerHTML = html;
  document.body.append(bg, sh);
  requestAnimationFrame(() => { bg.classList.add('open'); sh.classList.add('open'); const b = sh.querySelector('.sheet-close'); b && b.focus(); });
  document.addEventListener('keydown', escClose);
}
function escClose(e){ if (e.key === 'Escape') closeSheet(); }
function closeSheet(instant){
  document.querySelectorAll('.sheet, .sheet-bg').forEach(n => { if (instant) n.remove(); else { n.classList.remove('open'); setTimeout(() => n.remove(), 280); } });
  document.removeEventListener('keydown', escClose);
  if (!instant && lastFocus) try{ lastFocus.focus(); }catch(e){}
}
function bigZh(zh, tr){
  const d = document.createElement('div'); d.className = 'bigzh'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true');
  d.innerHTML = `<div class="zt">${esc(zh)}</div>${tr?`<div class="tr">${esc(tr)}</div>`:''}<button class="btn primary" type="button">Fermer</button>`;
  d.querySelector('button').onclick = () => d.remove();
  document.body.append(d); d.querySelector('button').focus();
}
function toast(msg){ const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role','status'); t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 2200); }
function netBanner(){ const b = $('#offline'); if (b) b.classList.toggle('hidden', navigator.onLine); }

/* ---------------- Délégation d'événements ---------------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-place],[data-fav],[data-close],[data-zh],[data-zhp],[data-copy],[data-phrase],[data-mapf],[data-foodf]');
  if (!t) return;
  if (t.dataset.place){ e.preventDefault(); if (MAP) MAP.closePopup(); openPlace(t.dataset.place); return; }
  if (t.dataset.fav){
    const id = t.dataset.fav; favs.has(id) ? favs.delete(id) : favs.add(id); saveFavs();
    const on = favs.has(id);
    document.querySelectorAll(`[data-fav="${id}"]`).forEach(b => {
      b.setAttribute('aria-pressed', String(on));
      if (b.hasAttribute('data-favtext')) b.querySelector('span').textContent = on ? 'Dans vos favoris' : 'Ajouter aux favoris';
      else b.setAttribute('aria-label', on ? 'Retirer des favoris' : 'Ajouter aux favoris');
    });
    toast(on ? 'Ajouté aux favoris' : 'Retiré des favoris');
    if (document.body.dataset.route === 'favoris' && !document.querySelector('.sheet')) route();
    return;
  }
  if (t.dataset.close){ closeSheet(); return; }
  if (t.dataset.zh){ bigZh(D.stay.zh_address, `${D.stay.name}, ${D.stay.address}`); return; }
  if (t.dataset.zhp){ const p = PL[t.dataset.zhp]; bigZh(p.zh, `${p.name}, ${p.address}`); return; }
  if (t.dataset.copy){ navigator.clipboard && navigator.clipboard.writeText(t.dataset.copy).then(() => toast('Adresse copiée'), () => toast('Copie impossible')); return; }
  if (t.dataset.phrase){ const p = D.phrases[+t.dataset.phrase]; bigZh(p.zh, `${p.fr} (${p.jp})`); return; }
  if (t.dataset.mapf){ store.set('mapf', t.dataset.mapf); document.querySelectorAll('[data-mapf]').forEach(b => b.setAttribute('aria-pressed', String(b === t))); if (MAP) drawMarkers(t.dataset.mapf); return; }
  if (t.dataset.foodf){ store.set('foodf', t.dataset.foodf); document.querySelectorAll('[data-foodf]').forEach(b => b.setAttribute('aria-pressed', String(b === t))); renderFood(); return; }
});

/* ---------------- Hors connexion ---------------- */
if ('serviceWorker' in navigator && location.protocol === 'https:') { navigator.serviceWorker.register('sw.js').catch(() => {}); }
HKArt.mount(document.getElementById('lock-art'), {id:'l', seed:5, ferry:false, sky:false, rail:false, top:0.12, water:0.30});
boot();
})();
