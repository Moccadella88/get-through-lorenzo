/* FIGURENSTUDIO IM SPIEL: alle gezeichneten Figuren ansehen und bearbeiten.
   Dieselbe Datei läuft in „Ingo unterwegs“ und in „Getting through the life of“.
   Braucht zeichnung.js, FIGUREN und bewegung.js und muss vor engine.js geladen werden.

   Reihenfolge der Werte: Original im Code, dann FIGUREN_FEST (gilt für alle Spieler, figuren-fest.js),
   dann die Änderungen auf diesem Gerät (localStorage). Gespeichert wird nur, was geändert wurde:
   {ingo:{haar:'#aa3311', jacke:null}}   null = Feld entfernen, ohneExtra:1 = ohne Aufdruck und Zubehör.

   In einer Szene:  await bewege('ingo','jubeln',{mal:2})   wartet, bis die Bewegung zu Ende ist
                    bewege('ingo','tanzen')                 läuft weiter bis  ruhig('ingo')          */
const bewege = (id, name, opt) => { const a = Spiel.wo(id); return a ? Bewegung.spiele(a.el, name, opt) : Promise.resolve(false) };
const ruhig = id => { const a = Spiel.wo(id); if (a) Bewegung.stopp(a.el) };

const Figurenstudio = (() => {
  const SPIEL = FIGUREN.lorenzo ? 'lorenzo' : 'ingo', LS = 'figurenstudio-' + SPIEL;
  const quelle = [kopf, dummy, mund, augen].join(''), kann = f => quelle.includes('o.' + f);
  const ORIGINAL = {}; for (const k in FIGUREN) ORIGINAL[k] = { ...FIGUREN[k] };
  const sichtbar = Object.keys(FIGUREN).filter(k => !FIGUREN[k].unsichtbar && (FIGUREN[k].eigen || FIGUREN[k].haut));   /* ohne reine Stimmen */
  /* Dieselbe Person in anderer Haltung (sitzt, liegt) läuft unter ihrer ersten Figur mit */
  const DOPPELT = {};
  for (const k of sichtbar) {
    const a = ORIGINAL[k]; if (a.name === 'Verteidiger') continue;
    const gleich = sichtbar.filter(s => ['name', 'haut', 'haar', 'fell'].every(f => ORIGINAL[s][f] === a[f])), q = gleich.find(s => !ORIGINAL[s].sitzt) || gleich[0]; if (q !== k) DOPPELT[k] = q;
  }
  const LISTE = sichtbar.filter(k => !DOPPELT[k]);

  /* ---------- Werte prüfen und anwenden ---------- */
  const ZAHL = { h: [.4, 1.4], dick: [.5, 2], muskel: [.7, 1.8], bein: [.7, 1.6] };
  const SCHALTER = ['lacht', 'schmunzelt', 'streng', 'brille', 'bart', 'stoppel', 'tshirt', 'unterhemd', 'shorts', 'turnschuh', 'rock', 'ohneExtra'];
  const FARBE = ['farbe', 'haut', 'haar', 'auge', 'lippe', 'vollbart', 'kante', 'strick', 'oben', 'jacke', 'weste', 'parka', 'krawatte', 'fliege', 'unten', 'schuh', 'stutzen', 'fell', 'fleck', 'band'];
  function pruefe(p) {
    const r = {}; if (!p || typeof p !== 'object') return r;
    for (const f in p) {
      const v = p[f];
      if (v === null) { if (f !== 'name' && (f in ZAHL || SCHALTER.includes(f) || FARBE.includes(f))) r[f] = null }
      else if (ZAHL[f]) { if (Number.isFinite(+v)) r[f] = Math.min(ZAHL[f][1], Math.max(ZAHL[f][0], +v)) }
      else if (SCHALTER.includes(f)) r[f] = v ? 1 : null;
      else if (FARBE.includes(f)) { if (/^#[0-9a-f]{6}$/i.test(v)) r[f] = v }
      else if (f === 'kopf' || f === 'frisur') { if (Object.hasOwn(HAARE, v)) r[f] = v }
      else if (f === 'name') { const n = String(v).replace(/[<>&"'`]/g, '').trim().slice(0, 40); if (n) r.name = n }
    }
    return r;
  }
  const alle = o => { const r = {}; for (const k in o || {}) if (LISTE.includes(k)) { const p = pruefe(o[k]); if (Object.keys(p).length) r[k] = p } return r };
  const FEST = alle(typeof FIGUREN_FEST === 'object' ? FIGUREN_FEST : {});
  let eigen = {}; try { eigen = alle(JSON.parse(localStorage.getItem(LS) || '{}')) } catch { }
  const merke = () => { try { localStorage.setItem(LS, JSON.stringify(eigen)); return true } catch { return false } };
  function setze(ziel, k, p, nur) { for (const f in p) { if (nur && !nur(f)) continue; if (f === 'ohneExtra') { if (p[f]) { if (ziel.extra) ziel.extra = ''; if (ziel.vorn) ziel.vorn = '' } } else if (p[f] === null) delete ziel[f]; else ziel[f] = p[f] } }
  function anwenden(k) {
    const neu = (id, nur) => { const z = FIGUREN[id]; for (const f in z) delete z[f]; Object.assign(z, ORIGINAL[id]); setze(z, id, { ...FEST[k], ...eigen[k] }, nur) };
    neu(k); for (const d in DOPPELT) if (DOPPELT[d] === k) neu(d, f => ORIGINAL[d][f] === ORIGINAL[k][f]);
  }
  LISTE.forEach(anwenden);

  /* ---------- Texte ---------- */
  const EN = { 'Figuren': 'Characters', 'Schließen': 'Close', 'Zurück': 'Back', 'Figur suchen': 'Find a character', 'Keine Figur gefunden.': 'No character found.', 'geändert': 'edited', 'Name': 'Name', 'Haare': 'Hair', 'Bart': 'Beard', 'Brille': 'Glasses', 'Gesicht': 'Face', 'Oberteil': 'Top', 'Unten': 'Bottom', 'Zubehör': 'Extras', 'Größe': 'Height', 'Breite': 'Width', 'Arme': 'Arms', 'Beine': 'Legs', 'Farben': 'Colors', 'Bewegung ansehen': 'Preview movement',
    'Auf Original zurücksetzen': 'Reset to original', 'Alle Änderungen verwerfen': 'Discard all changes', 'Wirklich verwerfen?': 'Really discard?', 'Änderungen kopieren': 'Copy changes', 'Änderungen einfügen': 'Paste changes', 'Übernehmen': 'Apply', 'Kopiert.': 'Copied.', 'Übernommen.': 'Applied.', 'Darin steckt keine passende Figur.': 'No matching character in there.', 'Der Text unten lässt sich von Hand kopieren.': 'You can copy the text below by hand.', 'Speichern geht in diesem Browser nicht. Die Änderungen gelten bis zum Neuladen.': 'This browser cannot save. Changes last until you reload.',
    'Deine Änderungen gelten sofort im Spiel, auf diesem Gerät.': 'Your changes apply in the game right away, on this device.', 'Sichern und weitergeben': 'Back up and share', 'Mit „Änderungen kopieren“ bekommst du einen Text. Füge ihn auf einem anderen Gerät ein oder schick ihn Claude, damit die Änderungen für alle Spieler gelten. Auch ein Paket aus dem Figurenstudio passt hier hinein.': 'Copying gives you a text. Paste it on another device, or send it to Claude to apply the changes for all players. A package from the character studio works here too.',
    'In manchen Kapiteln trägt diese Figur andere Kleidung. Dort gelten die Kleidungsfarben nicht.': 'In some chapters this character wears other clothes. Clothing colors do not apply there.', 'Gilt auch für diese Figur im Sitzen und Liegen.': 'Also applies when this character sits or lies down.', 'Kein Bart': 'No beard', 'Schnauzer': 'Moustache', 'Stoppeln': 'Stubble', 'Gestutzt': 'Trimmed', 'Vollbart': 'Full beard', 'Ohne': 'Without', 'Mit': 'With', 'Neutral': 'Neutral', 'Lacht': 'Laughing', 'Schmunzelt': 'Smiling', 'Streng': 'Stern', 'T-Shirt': 'T-shirt', 'Langarm': 'Long sleeves', 'Unterhemd': 'Tank top', 'Weste': 'Vest', 'Jacke': 'Jacket', 'Parka': 'Parka', 'Lange Hose': 'Trousers', 'Kurze Hose': 'Shorts', 'Rock': 'Skirt',
    'Sprechtext': 'Speech text', 'Haut': 'Skin', 'Augen': 'Eyes', 'Lippen': 'Lips', 'Gestutzter Bart': 'Trimmed beard', 'Mütze': 'Beanie', 'Krawatte': 'Tie', 'Fliege': 'Bow tie', 'Hose': 'Trousers', 'Schuhe': 'Shoes', 'Stutzen': 'Socks', 'Fell': 'Fur', 'Flecken': 'Spots', 'Halsband': 'Collar' };
  const L = t => document.documentElement.lang === 'en' ? EN[t] || t : t;
  const HAAR = { ingo: 'Kurz, hochgekämmt|Short, swept up', susi: 'Zurückgekämmt|Swept back', chris: 'Zurückgekämmt|Swept back', lorenzo: 'Kurze Locken|Short curls', tobi: 'Kurz, glatt|Short, straight', jonas: 'Mittellang|Medium length', lang: 'Lang|Long', locken: 'Locken|Curly', dutt: 'Dutt|Bun', turm: 'Turmfrisur|Beehive', scheitel: 'Scheitel|Parted', platt: 'Glatt angelegt|Slicked down', glatze: 'Haarkranz|Balding', kahl: 'Kahl|Bald', beanie: 'Strickmütze|Beanie', ginger: 'Grüne Schirmmütze|Green cap', muetze: 'Dienstmütze|Uniform cap', kappe: 'Karierte Kappe|Flat cap', cowboy: 'Cowboyhut|Cowboy hat' };
  const TAUFE = k => { const o = FIGUREN[k]; return o.name + (ORIGINAL[k].name === 'Verteidiger' ? ' ' + k.slice(1) : '') };

  /* ---------- Oberfläche ---------- */
  const el = (t, p = {}, ...k) => { const e = document.createElement(t); for (const [a, v] of Object.entries(p)) a in e ? e[a] = v : e.setAttribute(a, v); e.append(...k); return e };
  const CSS = `#fstudio{position:fixed;inset:0;z-index:40;background:#170b20;color:#fff3dc;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:0 max(16px,env(safe-area-inset-right)) max(32px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}
#fstudio>div{max-width:1000px;margin:auto}#fstudio h2{font-size:26px;line-height:1.1;margin:0}#fstudio h3{font-size:19px;margin:22px 0 8px}#fstudio p{margin:8px 0;font-size:15px;line-height:1.4}
#fstudio .ko{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;background:#170b20;padding:max(10px,env(safe-area-inset-top)) 0 10px}#fstudio .ko h2{flex:1;min-width:0;overflow-wrap:anywhere}
#fstudio button{background:#4a2a5c;font-weight:800;font-size:16px}#fstudio button.g{background:#ffd84a;color:#170b20}#fstudio button:disabled{opacity:.45;cursor:default}
#fstudio input[type=text],#fstudio select,#fstudio textarea{width:100%;min-height:46px;box-sizing:border-box;border:2px solid #6d4683;border-radius:9px;background:#2b1738;color:#fff3dc;font:600 16px Grandstander,system-ui,sans-serif;padding:8px 10px;user-select:text;-webkit-user-select:text}
#fstudio textarea{min-height:96px;font:13px/1.4 ui-monospace,monospace}#fstudio :is(input,select,textarea):focus-visible{outline:3px solid #7fe3ff;outline-offset:1px}
#fstudio .li{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:10px;margin-top:12px}#fstudio .li button{display:grid;grid-template-rows:112px auto auto;gap:3px;padding:6px 4px 8px;background:#33203f;font-size:14px;line-height:1.15;align-content:start;text-align:center;overflow-wrap:anywhere}
#fstudio .li svg{width:100%;height:112px;pointer-events:none}#fstudio .li small{color:#ffd84a;font-size:13px}
#fstudio .bu{position:sticky;top:64px;z-index:1;height:min(34vh,300px);border-radius:14px;background:linear-gradient(#5b2f86,#ff7a5c);overflow:hidden}#fstudio .bu svg{width:100%;height:100%;display:block}
#fstudio .ch{display:flex;gap:8px;overflow-x:auto;padding:10px 0;touch-action:pan-x}#fstudio .ch button{flex:none;font-size:15px}#fstudio [aria-pressed=true]{background:#ffd84a!important;color:#170b20}
#fstudio .fe{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}#fstudio .fa{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#fstudio label{display:grid;gap:4px;font-size:14px;align-content:start}
#fstudio input[type=color]{width:100%;height:46px;padding:3px;box-sizing:border-box;border:2px solid #6d4683;border-radius:9px;background:#2b1738}#fstudio input[type=range]{width:100%;height:38px;margin:0;accent-color:#ffd84a}#fstudio .re{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}
#fstudio .peruecke{display:none}#fstudio .mA,#fstudio .mB,#fstudio .mC{opacity:0}
@media(min-width:800px){#fstudio .ed{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:0 28px;align-items:start}#fstudio .bu{height:min(70vh,520px)}}`;
  let wurzel, offen = null, lauf = 'stehen', takt = 0, sieht = null, geaendert = false, gemalt = false, suche = '';
  const svg = (o, vb) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('aria-hidden', 'true'); s.innerHTML = zeichne(o); return s };
  const zeichne = o => `<ellipse cx="4" cy="0" rx="${44 * (o.dick || 1)}" ry="9" fill="#05020a" opacity=".3"/><g transform="scale(${o.h || 1})">${dummy({ ...o })}</g>`;
  const halte = () => { cancelAnimationFrame(takt); sieht?.disconnect(); sieht = null };

  function auf() {
    if (!wurzel) { document.head.append(el('style', { textContent: CSS })); wurzel = el('section', { id: 'fstudio' }); wurzel.setAttribute('role', 'dialog'); document.body.append(wurzel);
      /* Tasten und Tipps gehören hier dem Studio, nicht dem Spiel */
      for (const n of ['keydown', 'pointerup', 'pointerdown', 'pointermove']) wurzel.addEventListener(n, e => { if (n === 'keydown' && e.key === 'Escape') offen ? liste() : zu(); e.stopPropagation() }) }
    wurzel.hidden = false; wurzel.setAttribute('aria-label', L('Figuren')); liste();
  }
  function zu() { halte(); wurzel.hidden = true; wurzel.replaceChildren(); if (geaendert) { geaendert = false; Spiel.neuFiguren(); if (typeof titelBild === 'function') titelBild(); farbenEintragen() } }
  const kopfzeile = (t, zurueck) => { const z = el('button', { textContent: L('Schließen'), className: 'g' }); z.onclick = zu; const k = el('div', { className: 'ko' }); if (zurueck) { const b = el('button', { textContent: L('Zurück') }); b.onclick = liste; k.append(b) } k.append(el('h2', { textContent: t }), z); return k };

  function liste() {
    halte(); const von = offen; offen = null;
    const gitter = el('div', { className: 'li' }), leer = el('p', { textContent: L('Keine Figur gefunden.'), hidden: true }), feld = el('input', { type: 'text', placeholder: L('Figur suchen'), value: suche }); feld.setAttribute('aria-label', L('Figur suchen'));
    sieht = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { sieht.unobserve(e.target); e.target.firstChild.replaceWith(svg(FIGUREN[e.target.dataset.f], '-82 -262 168 272')) } farbenEintragen() }, { root: wurzel, rootMargin: '300px' });
    for (const k of LISTE) { const b = el('button', {}, el('span'), el('span', { textContent: TAUFE(k) }), ...(eigen[k] ? [el('small', { textContent: L('geändert') })] : [])); b.dataset.f = k; b.onclick = () => zeige(k); gitter.append(b); sieht.observe(b) }
    const filter = () => { suche = feld.value; let n = 0; for (const b of gitter.children) { b.hidden = !TAUFE(b.dataset.f).toLowerCase().includes(suche.trim().toLowerCase()); n += !b.hidden } leer.hidden = n > 0 }; feld.oninput = filter; filter();
    const st = el('p', {}); st.setAttribute('role', 'status'); const text = el('textarea', { spellcheck: false }); text.setAttribute('aria-label', L('Änderungen einfügen'));
    const kop = el('button', { textContent: L('Änderungen kopieren'), disabled: !Object.keys(eigen).length }), ein = el('button', { textContent: L('Übernehmen') }), weg = el('button', { textContent: L('Alle Änderungen verwerfen'), disabled: !Object.keys(eigen).length });
    kop.onclick = async () => { const s = JSON.stringify({ art: 'figuren-aenderung', spiel: SPIEL, figuren: eigen }); text.value = s; try { await navigator.clipboard.writeText(s); st.textContent = L('Kopiert.') } catch { st.textContent = L('Der Text unten lässt sich von Hand kopieren.'); text.select() } };
    ein.onclick = () => { if (nimm(text.value)) { liste(); wurzel.querySelector('[role=status]').textContent = L('Übernommen.'); wurzel.querySelector('textarea').scrollIntoView({ block: 'center' }) } else st.textContent = L('Darin steckt keine passende Figur.') };
    weg.onclick = () => { if (!weg.dataset.ja) { weg.dataset.ja = 1; weg.textContent = L('Wirklich verwerfen?'); return } eigen = {}; merke(); LISTE.forEach(anwenden); geaendert = true; liste() };
    wurzel.replaceChildren(el('div', {}, kopfzeile(L('Figuren')), el('p', { textContent: L('Deine Änderungen gelten sofort im Spiel, auf diesem Gerät.') }), feld, gitter, leer, el('h3', { textContent: L('Sichern und weitergeben') }), el('p', { textContent: L('Mit „Änderungen kopieren“ bekommst du einen Text. Füge ihn auf einem anderen Gerät ein oder schick ihn Claude, damit die Änderungen für alle Spieler gelten. Auch ein Paket aus dem Figurenstudio passt hier hinein.') }), el('div', { className: 're' }, kop), text, el('div', { className: 're' }, ein, weg), st));
    wurzel.scrollTop = 0; if (von) gitter.querySelector(`[data-f="${von}"]`)?.scrollIntoView({ block: 'center' });
  }
  /* Nimmt den kopierten Text oder ein Paket aus dem Figurenstudio an */
  function nimm(t) {
    let j; try { j = JSON.parse(t) } catch { return false } if (!j || typeof j.figuren !== 'object') return false; let n = 0;
    for (const k of LISTE) { const f = Object.hasOwn(j.figuren, k) && j.figuren[k]; if (!f) continue; const p = pruefe(f), neu = {}, O = { ...ORIGINAL[k] }; setze(O, k, FEST[k] || {});
      for (const x in p) if (p[x] === null ? O[x] != null || x === 'ohneExtra' : p[x] !== O[x]) neu[x] = p[x];
      if (j.art === 'figurenstudio-paket' && !ORIGINAL[k].eigen) for (const x of [...FARBE, ...SCHALTER]) if (x !== 'ohneExtra' && kann(x) && O[x] && !(x in f)) neu[x] = null;
      if (neu.kopf && !O.kopf) { neu.frisur = neu.kopf; delete neu.kopf }
      if (j.art === 'figurenstudio-paket') eigen[k] = neu; else eigen[k] = { ...eigen[k], ...neu }; if (!Object.keys(eigen[k]).length) delete eigen[k]; anwenden(k); n++ }
    if (n) { merke(); geaendert = true } return n > 0;
  }

  function zeige(k) {
    halte(); offen = k; const o = FIGUREN[k], tier = o.eigen && !DOPPELT[k], B = el('div', { className: 'bu' }), bild = svg(o, '-130 -268 260 284'), st = el('p', {}); st.setAttribute('role', 'status'); B.append(bild);
    /* Zeichnen höchstens einmal je Bild, auch wenn ein Regler schnell läuft */
    const t0 = performance.now(), b = () => Bewegung.LISTE[lauf] || Bewegung.LISTE.stehen; let t1 = t0; gemalt = true;
    const male = () => { if (!gemalt) { gemalt = true; bild.innerHTML = zeichne(FIGUREN[k]); farbenEintragen() } const w = b(), t = (performance.now() - t1) / 1000; if (!w.loop && t > w.dauer + .8) t1 = performance.now(); Bewegung.setze(bild, Bewegung.pose(w, t)); takt = requestAnimationFrame(male) };
    const knopf = el('button', { textContent: L('Auf Original zurücksetzen'), disabled: !eigen[k] });
    const setz = (p, neuBauen) => { eigen[k] = { ...eigen[k], ...pruefe(p) }; const O = { ...ORIGINAL[k] }; setze(O, k, FEST[k] || {}); for (const f in eigen[k]) if (f !== 'ohneExtra' ? (eigen[k][f] === null ? O[f] == null : eigen[k][f] === O[f]) : !eigen[k][f] && !FEST[k]?.ohneExtra) delete eigen[k][f]; if (!Object.keys(eigen[k]).length) delete eigen[k];
      anwenden(k); geaendert = true; gemalt = false; knopf.disabled = !eigen[k]; if (!merke()) st.textContent = L('Speichern geht in diesem Browser nicht. Die Änderungen gelten bis zum Neuladen.'); if (neuBauen) { const y = wurzel.scrollTop; zeige(k); wurzel.scrollTop = y } };
    knopf.onclick = () => { delete eigen[k]; merke(); anwenden(k); geaendert = true; zeige(k) };
    const wahl = (t, v, l, f) => { const s = el('select', {}, ...l.map(([a, x]) => el('option', { value: a, textContent: x }))); s.value = v; s.onchange = () => f(s.value); return el('label', {}, L(t), s) };
    const regler = (t, f) => { const v = o[f] || 1, i = el('input', { type: 'range', min: Math.min(v, tier ? .4 : .75), max: Math.max(v, tier ? 1.4 : ZAHL[f][1] - .1), step: .01 }); i.value = v; i.oninput = () => setz({ [f]: +i.value }); return el('label', {}, L(t), i) };
    const farbe = (t, f, std) => { const i = el('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(o[f]) ? o[f] : std }); i.oninput = () => setz({ [f]: i.value }); return el('label', {}, L(t), i) };
    const W_ = l => l.map(([a, t]) => [a, L(t)]), leeren = (...l) => Object.fromEntries(l.map(f => [f, null]));
    const name = el('input', { type: 'text', value: o.name, maxLength: 40 }); name.oninput = () => { setz({ name: name.value.trim() || ORIGINAL[k].name }); wurzel.querySelector('.ko h2').textContent = TAUFE(k) };
    const felder = [], farben = [farbe('Sprechtext', 'farbe', '#ffffff')];
    if (!tier) {
      const hk = o.kopf ? 'kopf' : 'frisur', en = document.documentElement.lang === 'en' ? 1 : 0, hl = Object.keys(HAARE).map(h => [h, (HAAR[h] || h).split('|')[en] || h]); if (!o[hk]) hl.unshift(['', L('Ohne')]);
      felder.push(wahl('Haare', o[hk] || '', hl, v => v && setz({ [hk]: v, ...(v === 'beanie' && !o.strick ? { strick: '#5d7570' } : {}) }, 1)));
      const baerte = [['', 'Kein Bart'], ['bart', 'Schnauzer'], ['stoppel', 'Stoppeln'], ['kante', 'Gestutzt'], ['vollbart', 'Vollbart']].filter(([f]) => !f || kann(f));
      felder.push(wahl('Bart', ['vollbart', 'kante', 'stoppel', 'bart'].find(f => o[f]) || '', W_(baerte), v => setz({ ...leeren('vollbart', 'kante', 'stoppel', 'bart'), ...(v ? { [v]: v === 'vollbart' || v === 'kante' ? o.haar : 1 } : {}) }, 1)));
      felder.push(wahl('Brille', o.brille ? '1' : '', W_([['', 'Ohne'], ['1', 'Mit']]), v => setz({ brille: v ? 1 : null })));
      felder.push(wahl('Gesicht', o.lacht ? 'lacht' : o.streng ? 'streng' : o.schmunzelt ? 'schmunzelt' : '', W_([['', 'Neutral'], ['lacht', 'Lacht'], ['schmunzelt', 'Schmunzelt'], ['streng', 'Streng']].filter(([f]) => !f || kann(f))), v => setz({ ...leeren('lacht', 'schmunzelt', 'streng'), ...(v ? { [v]: 1 } : {}) })));
      const ober = o.parka ? 'parka' : o.jacke ? 'jacke' : o.weste ? 'weste' : o.unterhemd ? 'unterhemd' : o.tshirt ? 'tshirt' : '';
      felder.push(wahl('Oberteil', ober, W_([['tshirt', 'T-Shirt'], ['', 'Langarm'], ['unterhemd', 'Unterhemd'], ['weste', 'Weste'], ['jacke', 'Jacke'], ['parka', 'Parka']].filter(([f]) => !f || kann(f))), v => setz({ ...leeren('parka', 'jacke', 'weste', 'unterhemd', 'tshirt'), ...(v === 'tshirt' || v === 'unterhemd' ? { tshirt: 1 } : {}), ...(v === 'unterhemd' ? { unterhemd: 1 } : {}), ...(['weste', 'jacke', 'parka'].includes(v) ? { [v]: '#2f3a4a' } : {}) }, 1)));
      felder.push(wahl('Unten', o.rock ? 'rock' : o.shorts ? 'shorts' : '', W_([['', 'Lange Hose'], ['shorts', 'Kurze Hose'], ['rock', 'Rock']]), v => setz({ ...leeren('rock', 'shorts'), ...(v ? { [v]: 1 } : {}), ...(v === 'shorts' && kann('turnschuh') ? { turnschuh: 1 } : {}) }, 1)));
      if (ORIGINAL[k].extra || ORIGINAL[k].vorn) felder.push(wahl('Zubehör', { ...FEST[k], ...eigen[k] }.ohneExtra ? '' : '1', W_([['1', 'Mit'], ['', 'Ohne']]), v => setz({ ohneExtra: v ? null : 1 })));
      farben.push(farbe('Haut', 'haut', '#e6ab8a'), farbe('Haare', 'haar', '#4a3325'), farbe('Augen', 'auge', '#5a3a22'), farbe('Lippen', 'lippe', '#c4705f'), farbe('Oberteil', 'oben', '#3c78a8'), ...[['Vollbart', 'vollbart'], ['Gestutzter Bart', 'kante'], ['Mütze', 'strick'], ['Parka', 'parka'], ['Jacke', 'jacke'], ['Weste', 'weste'], ['Krawatte', 'krawatte'], ['Fliege', 'fliege']].filter(([, f]) => o[f] && (f !== 'strick' || o[hk] === 'beanie')).map(([t, f]) => farbe(t, f, '#888888')), farbe(o.rock ? 'Rock' : 'Hose', 'unten', '#33384a'), farbe('Schuhe', 'schuh', '#222222'), ...(o.stutzen ? [farbe('Stutzen', 'stutzen', '#888888')] : []));
    } else for (const [t, f] of [['Fell', 'fell'], ['Flecken', 'fleck'], ['Halsband', 'band']]) if (o[f]) farben.push(farbe(t, f, '#888888'));
    felder.push(regler('Größe', 'h')); if (!tier) felder.push(regler('Breite', 'dick'), regler('Arme', 'muskel'), ...(kann('bein') ? [regler('Beine', 'bein')] : []));
    const chips = el('div', { className: 'ch' }, ...Object.entries(Bewegung.LISTE).map(([n, w]) => { const c = el('button', { textContent: w.n }); c.setAttribute('aria-pressed', n === lauf); c.onclick = () => { lauf = n; t1 = performance.now(); for (const x of chips.children) x.setAttribute('aria-pressed', x === c) }; return c })); chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', L('Bewegung ansehen'));
    const hinweise = []; if (KLEID[k] || Object.keys(DOPPELT).some(d => DOPPELT[d] === k && KLEID[d])) hinweise.push('In manchen Kapiteln trägt diese Figur andere Kleidung. Dort gelten die Kleidungsfarben nicht.'); if (Object.values(DOPPELT).includes(k)) hinweise.push('Gilt auch für diese Figur im Sitzen und Liegen.');
    wurzel.replaceChildren(el('div', {}, kopfzeile(TAUFE(k), 1), el('div', { className: 'ed' }, B, el('div', {}, ...(tier ? [] : [chips]), el('label', {}, L('Name'), name), el('div', { className: 'fe', style: 'margin-top:12px' }, ...felder), el('h3', { textContent: L('Farben') }), el('div', { className: 'fa' }, ...farben), ...hinweise.map(h => el('p', { textContent: L(h) })), el('div', { className: 're' }, knopf), st))));
    wurzel.scrollTop = 0; farbenEintragen(); if (tier) return void (function still() { if (!gemalt) { gemalt = true; bild.innerHTML = zeichne(FIGUREN[k]); farbenEintragen() } takt = requestAnimationFrame(still) })(); male();
  }
  for (const b of document.querySelectorAll('[data-figuren]')) b.addEventListener('click', () => { document.querySelector('#menue').hidden = true; auf() });
  return { auf, zu, zeige, nimm, LISTE, DOPPELT, ORIGINAL, get eigen() { return eigen } };
})();
