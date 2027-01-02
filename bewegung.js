/* BEWEGUNG: gemeinsames Modul für alle Projekte, die Figuren aus zeichnung.js benutzen.
   Einbinden:  <script src="bewegung.js"></script>
   Abspielen:  Bewegung.spiele(element, 'jubeln', {mal:2})   -> Promise, fertig nach 2 Durchläufen
               Bewegung.spiele(element, 'tanzen')            -> läuft, bis Bewegung.stopp(element) kommt
   Laden:      Bewegung.lade(paket)                          -> Paket aus dem Figurenstudio (JSON)
   `element` ist die Figur selbst oder ein Element, das sie enthält.

   Eine Bewegung: {n:Name, dauer:Sekunden, loop:1|0, spur:{kanal:[[zeit 0..1, wert], ...]}}
   Kanäle: a1/a2 Arme, l1/l2 Beine, kopf, dreh (ganzer Körper um die Füße): Grad. x, y: Verschiebung.
           mund: '0' zu, 'A' weit, 'B' breit, 'C' rund. auge: 1 offen, 0 zu.
   Figur schaut nach rechts: a1 positiv = Arm nach hinten/außen hoch, a2 negativ = Arm nach vorn hoch. */
const Bewegung = (() => {
  const KANAL = ['a1', 'a2', 'l1', 'l2', 'kopf', 'dreh', 'x', 'y', 'auge'];
  const hin = (a, b) => [[0, a], [.5, b], [1, a]];
  const plapper = [[0, 'A'], [.18, 'B'], [.36, 'C'], [.52, 'A'], [.7, 'B'], [.86, '0']];
  const LISTE = {
    stehen: { n: 'Stehen', dauer: 3, loop: 1, spur: { y: hin(0, -1.5), a1: hin(3, 6), a2: hin(-3, -6), kopf: hin(0, 1.5) } },
    gehen: { n: 'Gehen', dauer: .92, loop: 1, spur: { l1: hin(-20, 20), l2: hin(20, -20), a1: hin(20, -20), a2: hin(-20, 20), y: [[0, 0], [.25, -4], [.5, 0], [.75, -4], [1, 0]] } },
    rennen: { n: 'Rennen', dauer: .5, loop: 1, spur: { l1: hin(-42, 42), l2: hin(42, -42), a1: hin(58, -62), a2: hin(-62, 58), dreh: [[0, 9], [1, 9]], y: [[0, 0], [.25, -11], [.5, 0], [.75, -11], [1, 0]], mund: [[0, 'B']] } },
    winken: { n: 'Winken', dauer: .8, loop: 1, spur: { a2: hin(-148, -108), a1: hin(4, 8), kopf: hin(4, -3), dreh: hin(1, -1), mund: [[0, 'B']] } },
    jubeln: { n: 'Jubeln', dauer: .7, loop: 1, spur: { a1: hin(150, 172), a2: hin(-150, -172), y: [[0, 0], [.45, -30], [.9, 0], [1, 0]], l1: [[0, 0], [.45, 16], [.9, 0], [1, 0]], l2: [[0, 0], [.45, -16], [.9, 0], [1, 0]], mund: [[0, 'A']] } },
    tanzen: { n: 'Tanzen', dauer: 1.04, loop: 1, spur: { dreh: hin(-5, 5), x: hin(-8, 8), y: [[0, 0], [.25, -10], [.5, 0], [.75, -10], [1, 0]], a1: hin(158, 95), a2: hin(-95, -158), l1: hin(-19, 19), l2: hin(19, -19), kopf: hin(7, -7), mund: [[0, 'B']] } },
    schunkeln: { n: 'Schunkeln', dauer: 1.6, loop: 1, spur: { dreh: hin(-7, 7), x: hin(-9, 9), a1: hin(66, 76), a2: hin(-76, -66), kopf: hin(-5, 5), mund: plapper } },
    gitarre: { n: 'Luftgitarre', dauer: .48, loop: 1, spur: { a1: hin(-34, -62), a2: [[0, -104], [1, -104]], kopf: hin(-10, 20), dreh: hin(-6, -2), l1: [[0, 16], [1, 16]], l2: [[0, -14], [1, -14]], mund: [[0, 'A']] } },
    lachen: { n: 'Lachen', dauer: .34, loop: 1, spur: { y: hin(0, -6), dreh: hin(-2, 2), kopf: hin(-9, -4), a1: [[0, -26], [1, -26]], a2: [[0, -18], [1, -18]], mund: [[0, 'A']], auge: [[0, .25], [1, .25]] } },
    reden: { n: 'Reden', dauer: 1.5, loop: 1, spur: { kopf: [[0, 0], [.3, 4], [.6, -2], [1, 0]], a2: [[0, -35], [.35, -74], [.7, -44], [1, -35]], a1: hin(6, 14), mund: plapper } },
    nicken: { n: 'Nicken', dauer: .7, loop: 1, spur: { kopf: hin(-3, 15), a1: [[0, 4], [1, 4]], a2: [[0, -4], [1, -4]] } },
    nein: { n: 'Abwinken', dauer: .9, loop: 1, spur: { kopf: hin(-8, 8), a1: hin(40, 18), a2: hin(-92, -58), dreh: hin(-3, -1) } },
    klatschen: { n: 'Klatschen', dauer: .42, loop: 1, spur: { a1: hin(-62, -84), a2: hin(-108, -86), y: hin(0, -3), mund: [[0, 'B']] } },
    springen: { n: 'Hüpfen', dauer: .9, loop: 1, spur: { y: [[0, 0], [.15, 3], [.5, -52], [.85, 0], [1, 0]], a1: [[0, 20], [.15, 46], [.5, 120], [.85, 20], [1, 20]], a2: [[0, -20], [.15, 40], [.5, -130], [.85, -20], [1, -20]], l1: [[0, 0], [.5, 24], [.85, 0], [1, 0]], l2: [[0, 0], [.5, -24], [.85, 0], [1, 0]] } },
    prost: { n: 'Zuprosten', dauer: 1.8, loop: 1, spur: { a2: [[0, -20], [.3, -104], [.45, -92], [.6, -104], [1, -20]], a1: hin(6, 10), dreh: [[0, 0], [.35, 5], [.6, 5], [1, 0]], kopf: hin(0, -6), mund: [[0, '0'], [.25, 'B'], [.8, '0']] } },
    zeigen: { n: 'Zeigen', dauer: 1.6, loop: 1, spur: { a2: [[0, -88], [.25, -94], [.5, -88], [.75, -94], [1, -88]], a1: [[0, 8], [1, 8]], dreh: [[0, 3], [1, 3]], kopf: hin(2, 5), mund: [[0, 'C'], [.5, '0']] } },
    verbeugen: { n: 'Verbeugen', dauer: 2.2, loop: 0, spur: { dreh: [[0, 0], [.35, 24], [.65, 24], [1, 0]], kopf: [[0, 0], [.35, 32], [.65, 32], [1, 0]], a1: [[0, 4], [.35, 62], [.65, 62], [1, 4]], a2: [[0, -4], [.35, -40], [.65, -40], [1, -4]], auge: [[0, 1], [.3, .1], [.7, .1], [1, 1]] } },
    schreck: { n: 'Erschrecken', dauer: 1.1, loop: 0, spur: { y: [[0, 0], [.18, -26], [.4, 0], [1, 0]], dreh: [[0, 0], [.2, -10], [1, -7]], a1: [[0, 4], [.2, 104], [1, 84]], a2: [[0, -4], [.2, -120], [1, -98]], kopf: [[0, 0], [.2, -10], [1, -5]], auge: [[0, 1], [.2, 1.35], [1, 1.25]], mund: [[0, '0'], [.1, 'C']] } },
    hinfallen: { n: 'Hinfallen', dauer: 1.1, loop: 0, spur: { dreh: [[0, 0], [.2, 7], [.7, -88], [.82, -82], [1, -86]], y: [[0, 0], [.7, -14], [1, -16]], x: [[0, 0], [.7, 60], [1, 70]], a1: [[0, 4], [.4, 140], [1, 95]], a2: [[0, -4], [.4, -150], [1, -60]], l1: [[0, 0], [.4, -40], [1, 6]], l2: [[0, 0], [.4, -60], [1, -14]], mund: [[0, 'A'], [.85, '0']], auge: [[0, 1], [.7, 1.2], [1, .1]] } }
  };
  const fest = Object.keys(LISTE);

  /* Wert eines Kanals bei p (0..1), weich zwischen den Punkten */
  const wert = (s, p) => {
    if (p <= s[0][0]) return s[0][1];
    for (let i = 1; i < s.length; i++) if (p <= s[i][0]) {
      const [a, v] = s[i - 1], [b, w] = s[i], u = b > a ? (p - a) / (b - a) : 1;
      return v + (w - v) * (1 - Math.cos(u * Math.PI)) / 2;
    }
    return s[s.length - 1][1];
  };
  const stufe = (s, p) => { let v = s[0][1]; for (const [a, w] of s) if (p >= a) v = w; return v };

  /* Haltung zur Zeit t in Sekunden */
  function pose(b, t) {
    b = typeof b === 'string' ? LISTE[b] || LISTE.stehen : b;
    const p = b.loop ? (t / b.dauer) % 1 : Math.min(1, t / b.dauer), h = { auge: 1, mund: null };
    for (const k of KANAL) if (b.spur[k]) h[k] = wert(b.spur[k], p);
    if (b.spur.mund) h.mund = stufe(b.spur.mund, p);
    if (!b.spur.auge && t % 4.1 > 3.96) h.auge = .1;
    return h;
  }

  const TEILE = new WeakMap();
  const fig = el => el.matches?.('.fig') ? el : el.querySelector('.fig');
  function teile(el) {
    const f = fig(el); if (!f) return null;
    if (!TEILE.has(f)) { const q = s => f.querySelector(s); TEILE.set(f, { f, kopf: q('.kopf'), auge: q('.auge'), a1: q('.a1'), a2: q('.a2'), l1: q('.l1'), l2: q('.l2'), m0: q('.m0'), mA: q('.mA'), mB: q('.mB'), mC: q('.mC') }) }
    return TEILE.get(f);
  }
  const R = v => (+v || 0).toFixed(2);
  /* Haltung auf die Figur anwenden. Schaltet CSS-Animationen an diesen Teilen aus. */
  function setze(el, h) {
    const T = teile(el); if (!T) return;
    const s = (e, tr, o) => { if (e) { e.style.animation = 'none'; e.style.transformOrigin = o; e.style.transform = tr } };
    s(T.f, `translate(${R(h.x)}px,${R(h.y)}px) rotate(${R(h.dreh)}deg)`, '0px 0px');
    for (const k of ['a1', 'a2', 'l1', 'l2']) s(T[k], `rotate(${R(h[k])}deg)`, '0px 0px');
    s(T.kopf, `rotate(${R(h.kopf)}deg)`, '0px -140px');
    if (T.auge) { T.auge.style.transformBox = 'fill-box'; s(T.auge, `scaleY(${R(h.auge ?? 1)})`, '50% 50%') }
    for (const k of ['0', 'A', 'B', 'C']) { const m = T['m' + k]; if (m) { m.style.animation = 'none'; m.style.opacity = (h.mund || '0') === k ? 1 : 0 } }
  }
  /* Alles zurücknehmen, die CSS-Regeln des Projekts gelten wieder */
  function frei(el) {
    const T = teile(el); if (T) for (const e of Object.values(T)) if (e) for (const p of ['animation', 'transform', 'transform-origin', 'transform-box', 'opacity']) e.style.removeProperty(p);
  }

  const LAUF = new WeakMap();
  function stopp(el) { const f = fig(el), l = f && LAUF.get(f); if (l) l() }
  function spiele(el, name, { mal, tempo = 1 } = {}) {
    stopp(el);
    const b = typeof name === 'string' ? LISTE[name] : name, f = fig(el);
    if (!b || !f) return Promise.resolve(false);
    if (!b.loop && mal == null) mal = 1;
    return new Promise(ok => {
      let an = true; const t0 = performance.now(), ende = mal ? b.dauer * mal : Infinity;
      const halt = v => { if (!an) return; an = false; LAUF.delete(f); frei(f); ok(v) };
      LAUF.set(f, () => halt(false));
      const schritt = () => {
        if (!an) return;
        const t = (performance.now() - t0) / 1000 * tempo;
        if (t >= ende || !f.isConnected) return halt(t >= ende);
        setze(f, pose(b, t)); requestAnimationFrame(schritt);
      };
      schritt();
    });
  }

  /* Fremde Daten prüfen: nur bekannte Kanäle, nur Zahlen */
  function pruefe(b) {
    if (!b || typeof b !== 'object' || !b.spur) return null;
    const z = (v, a, e, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(e, Math.max(a, v)) : d }, spur = {};
    for (const k of [...KANAL, 'mund']) {
      if (!Array.isArray(b.spur[k])) continue;
      const s = b.spur[k].filter(Array.isArray).slice(0, 40).map(([t, v]) => [z(t, 0, 1, 0), k === 'mund' ? ('0ABC'.includes(v) && v ? String(v)[0] : '0') : z(v, -720, 720, 0)]).sort((a, c) => a[0] - c[0]);
      if (s.length) spur[k] = s;
    }
    return { n: String(b.n || 'Bewegung').slice(0, 40), dauer: z(b.dauer, .1, 20, 1), loop: b.loop ? 1 : 0, spur };
  }
  const FELD = { zahl: ['breit', 'brauen', 'brauen2', 'schmunzelt', 'lacht', 'stoppel', 'bart', 'brille', 'alt', 'streng', 'tshirt', 'shorts', 'unterhemd', 'ohneKappe', 'turnschuh', 'offen', 'dick', 'muskel', 'bein', 'nacken', 'h'], farbe: ['farbe', 'haut', 'haar', 'kante', 'vollbart', 'wange', 'auge', 'lippe', 'oben', 'jacke', 'weste', 'unten', 'schuh', 'strick'], wort: ['kopf', 'frisur'] };
  function pruefeFigur(o) {
    const r = { name: String(o.name || 'Figur').slice(0, 40), haut: '#e6ab8a', haar: '#4a3325', oben: '#3c78a8', unten: '#33384a', schuh: '#3a3230' };
    for (const k of FELD.zahl) if (Number.isFinite(Number(o[k])) && o[k] !== '' && o[k] != null) r[k] = Math.min(8, Math.max(0, Number(o[k])));
    for (const k of FELD.farbe) if (/^#[0-9a-f]{6}$/i.test(o[k])) r[k] = o[k];
    for (const k of FELD.wort) if (/^[a-z]{1,20}$/.test(o[k])) r[k] = o[k];
    return r;
  }
  /* Paket aus dem Studio: neue Bewegungen immer, Figuren nur, wenn eine Liste übergeben wird.
     Vorhandene Figuren bleiben unangetastet, außer mit {ersetzen:true}. */
  function lade(paket, figuren, { ersetzen = false } = {}) {
    for (const [k, b] of Object.entries(paket?.bewegungen || {})) { const g = pruefe(b); if (g && /^[\w-]{1,40}$/.test(k) && !fest.includes(k)) LISTE[k] = g }
    if (figuren) for (const [k, f] of Object.entries(paket?.figuren || {})) if (/^[\w-]{1,40}$/.test(k) && (ersetzen || !Object.hasOwn(figuren, k))) figuren[k] = { ...(figuren[k]?.extra ? { extra: figuren[k].extra } : {}), ...pruefeFigur(f) };
    return LISTE;
  }
  return { LISTE, fest, pose, setze, frei, spiele, stopp, lade, pruefe, pruefeFigur, wert };
})();
