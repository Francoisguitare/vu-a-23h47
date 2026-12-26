/* Musique (fondus), ambiance, voix, bruits d'interface. */
const Son = (() => {
  let ctx, maitre; const pistes = {}; let actuel = null, voix = null, basse = 1;
  const reg = { musique: true, sons: true };
  const VOL = { quai:.55, lisbonne:.42, margelle:.5, dernier:.7, 'mon-tour':.95, pluie:.55 };
  const local = location.protocol === 'file:';
  function init() { if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; } try { ctx = new (window.AudioContext || window.webkitAudioContext)(); maitre = ctx.createGain(); maitre.connect(ctx.destination); } catch (e) { ctx = null; } }
  // On charge le fichier en mémoire : le réglage du volume marche alors aussi sur iPhone.
  async function src(id) { const u = `audio/${id}.mp3`; if (local) return u; try { const r = await fetch(u); if (!r.ok) throw 0; return URL.createObjectURL(await r.blob()); } catch (e) { return u; } }
  function piste(id) {
    if (pistes[id]) return pistes[id];
    const a = new Audio(); a.preload = 'auto'; const p = pistes[id] = { a, v: 0, cible: 0, id };
    a.loop = id !== 'mon-tour' && !id.startsWith('v-');
    p.pret = src(id).then(u => { a.src = u; if (ctx && u.startsWith('blob:')) { try { p.g = ctx.createGain(); p.g.gain.value = 0; ctx.createMediaElementSource(a).connect(p.g).connect(maitre); } catch (e) { p.g = null; } } });
    return p;
  }
  function pose(p) { const v = Math.max(0, Math.min(1, p.v)); if (p.g) p.g.gain.value = v; else p.a.volume = v; }
  setInterval(() => { for (const k in pistes) { const p = pistes[k]; if (p.libre) continue; const c = p.cible * (reg.musique ? 1 : 0) * (k === 'pluie' ? 1 : basse); if (Math.abs(p.v - c) > .004) { p.v += Math.max(-.022, Math.min(.022, c - p.v)); pose(p); } else if (c === 0 && !p.a.paused && !p.cible) p.a.pause(); } }, 60);
  function lance(id, cible) { const p = piste(id); p.libre = false; p.cible = cible; p.pret.then(() => { if (p.cible) p.a.play().catch(() => {}); }); }
  function musique(id) { if (actuel === id) return; if (actuel && pistes[actuel]) pistes[actuel].cible = 0; actuel = id; if (id) lance(id, VOL[id] ?? .5); }
  function pluie(v) { lance('pluie', v); }
  function lire(id, cb) { init(); stop(); const p = piste(id); p.libre = true; p.v = 1; basse = 0; voix = { p, cb };
    p.a.loop = false; p.a.ontimeupdate = () => cb(p.a.currentTime, p.a.duration || 0); p.a.onended = () => { cb(p.a.duration, p.a.duration, true); stop(); };
    p.pret.then(() => { if (!voix || voix.p !== p) return; pose(p); if (p.a.ended) p.a.currentTime = 0; p.a.play().catch(() => cb(0, 0, false, true)); }); }
  function stop() { if (!voix) return; const { p } = voix; voix = null; basse = 1; p.a.pause(); p.a.ontimeupdate = p.a.onended = null; if (!p.id.startsWith('v-') && p.id !== 'mon-tour') { p.a.loop = true; } p.v = 0; p.libre = p.id.startsWith('v-') || p.id !== actuel; if (p.id === actuel) { p.libre = false; p.a.play().catch(() => {}); } }
  function va(id, t) { const p = piste(id); if (isFinite(t)) p.a.currentTime = t; }
  function note(f, t, d, g, type = 'sine') { if (!ctx || !reg.sons) return; const o = ctx.createOscillator(), v = ctx.createGain(), t0 = ctx.currentTime + t; o.type = type; o.frequency.value = f; v.gain.setValueAtTime(0, t0); v.gain.linearRampToValueAtTime(g, t0 + .006); v.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(v).connect(maitre); o.start(t0); o.stop(t0 + d + .05); }
  const fx = {
    touche: () => note(1150, 0, .05, .035, 'triangle'),
    ouvre: () => { note(294, 0, .4, .09); note(440, .07, .45, .08); note(587, .14, .7, .08); },
    faux: () => { note(155, 0, .16, .12, 'triangle'); note(147, .1, .22, .12, 'triangle'); },
    notif: () => { note(587, 0, .5, .11); note(880, .12, .8, .09); try { navigator.vibrate && navigator.vibrate([60, 60, 60]); } catch (e) {} },
    recu: () => note(587, 0, .3, .06), envoi: () => note(392, 0, .2, .06),
    grave: () => { note(73.4, 0, 3.2, .3); note(110, .02, 2.8, .16); note(155.6, .05, 2.4, .05); },
  };
  document.addEventListener('visibilitychange', () => { if (!ctx) return; document.hidden ? ctx.suspend() : ctx.resume(); if (!document.hidden) return; for (const k in pistes) if (!pistes[k].g && !pistes[k].a.paused) { pistes[k].a.pause(); } });
  return { init, musique, pluie, lire, stop, va, fx, reg, get enCours() { return voix && voix.p.id; } };
})();
