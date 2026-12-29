/* FIGUREN UND GEGENSTÄNDE
   ------------------------------------------------------------------
   Echte Bilder einsetzen: bei der Figur `bild` ergänzen, z. B.
     chris: { name:'Chris', bild:'figuren/chris.png', ... }
   Das Bild sollte freigestellt sein (PNG/WebP mit Transparenz), die
   ganze Figur zeigen und nach RECHTS schauen. Optional:
     bildRede: 'figuren/chris-redet.png'   (wechselt beim Sprechen)
     bildGeh:  'figuren/chris-geht.png'    (wechselt beim Gehen)
   `h` ist die Größe (1 = normal). Ohne `bild` erscheint der Dummy. */
const FIGUREN = {
  lorenzo:   { name:'Lorenzo', farbe:'#ffd84a', haut:'#a9693f', haar:'#17110f', kopf:'lorenzo', vollbart:'#1b1412', lacht:1, auge:'#4a2a18', lippe:'#b5605a', oben:'#dfe8e2', unten:'#262a3a', schuh:'#e9e4d8', parka:'#1f2740', dick:1.2, h:1 },
  chris:     { name:'Chris', farbe:'#7fe3ff', haut:'#efb48e', haar:'#3a241b', kopf:'chris', vollbart:'#6e4329', lacht:1, auge:'#4f86b0', lippe:'#c4705f', oben:'#25232e', unten:'#3f6390', schuh:'#f0ece0', dick:1.18, h:1.04 },
  stempel:   { name:'Frau Stempel', farbe:'#ffb0d0', haut:'#f0c2a4', haar:'#8d8f99', frisur:'dutt', oben:'#41608c', unten:'#2c3f5e', schuh:'#222222', uniform:1, alt:1, brille:1, krawatte:'#c8323c', h:.98 },
  schlaefer: { name:'Schlafender Passagier', farbe:'#d6c6ff', haut:'#eab892', haar:'#5b3a20', frisur:'glatze', alt:1, oben:'#7d6bb0', unten:'#4d4a5c', schuh:'#3a2a20', sitzt:1, schlaeft:1, dick:1.2, h:1 },
  griesgram: { name:'Kommissar Griesgram', farbe:'#ff8a5c', haut:'#dd9c84', haar:'#1d1d22', frisur:'platt', oben:'#3b4a36', unten:'#2b3329', schuh:'#15150f', bart:1, brauen:1, streng:1, uniform:1, dick:1.35, krawatte:'#8b1f1f', h:1.12 },
  rudi:      { name:'Rudi', farbe:'#a8f08a', haut:'#efbd96', haar:'#d9a441', frisur:'muetze', oben:'#27496b', unten:'#1b2f47', schuh:'#111111', dick:1.25, uniform:1, h:.9 },
  udo:       { name:'Udo', farbe:'#c8ff5e', haut:'#c98d66', haar:'#222222', frisur:'muetze', oben:'#27496b', unten:'#1b2f47', schuh:'#111111', dick:.85, uniform:1, h:1.18 },
  sperling:  { name:'Beamter Sperling', farbe:'#ffe08a', haut:'#f1c8a8', haar:'#c4702c', frisur:'scheitel', oben:'#4d6b57', unten:'#33463a', schuh:'#111111', brille:1, krawatte:'#e0b040', dick:.9, uniform:1, h:1.1 },
  toni:      { name:'Taxi-Toni', farbe:'#ffcf3d', haut:'#c78a5c', haar:'#3a3a40', frisur:'kappe', oben:'#f0e2c0', unten:'#54402f', schuh:'#2b1d14', bart:1, weste:'#7a2f2f', dick:1.2, h:1 },
  schaffner: { name:'Schaffner', farbe:'#ff9d9d', haut:'#f0c09c', haar:'#e8e4da', frisur:'muetze', oben:'#8c2433', unten:'#2b2b36', schuh:'#111111', uniform:1, h:1.05 },
  gerda:     { name:'Oma Gerda', farbe:'#ffc4f0', haut:'#f3cdb2', haar:'#e9e6f2', frisur:'dutt', alt:1, oben:'#a8568c', unten:'#6d3a66', schuh:'#4a2a22', brille:1, rock:1, h:.8 },
  wirtin:    { name:'Wirtin Moni', farbe:'#ffb84d', haut:'#e0a27c', haar:'#c22f2f', frisur:'turm', oben:'#2f6b4a', unten:'#2b2b33', schuh:'#111111', dick:1.1, h:1.05 },
  telefon:   { name:'Chris (am Telefon)', farbe:'#7fe3ff', unsichtbar:1 },
  durchsage: { name:'Durchsage', farbe:'#ffffff', unsichtbar:1 },
  tv:        { name:'Fernseher', farbe:'#bfe6ff', unsichtbar:1 }
};

/* GEGENSTÄNDE: n = Name, look = Text je nach Figur, i = Symbol (48x48) */
const DINGE = {
  pass:{n:'Reisepass',look:'Mein Reisepass. Auf dem Foto trage ich einen grauen Vokuhila. 2009 war ein hartes Jahr, vor allem hinten.',
    i:'<rect x="11" y="6" width="26" height="36" rx="3" fill="#8c2433"/><circle cx="24" cy="20" r="7" fill="none" stroke="#ffd84a" stroke-width="2.5"/><path d="M17 33h14" stroke="#ffd84a" stroke-width="3"/>'},
  salzstange:{n:'Salzstange',look:'Das komplette Bordmenü. Man durfte wählen: Salzstange oder keine Salzstange.',
    i:'<path d="M9 39L38 8" stroke="#a5602a" stroke-width="8" stroke-linecap="round"/><path d="M14 32l2 2M21 25l2 2M28 17l2 2M33 13l1 1" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'},
  bierdeckel:{n:'Bierdeckel',look:S=>S.ctrl==='chris'?'Ein Bierdeckel aus unserer Stammkneipe. In Deutschland ist das praktisch ein amtliches Dokument.':S.f.nummer?'Chris\' Nummer. Unter dem Lampenlicht war die letzte Ziffer eine 7. Oder ein Käsekrümel in Form einer 7.':'Darauf steht die Telefonnummer von Chris. Die letzte Ziffer liegt unter einem Bierfleck. Man müsste ihn ordentlich durchleuchten.',
    i:'<rect x="7" y="7" width="34" height="34" rx="7" fill="#f3e4c0"/><circle cx="24" cy="24" r="12" fill="none" stroke="#c98b2e" stroke-width="3"/><path d="M19 18h8v13h-8zM27 21h4v7h-4" fill="#e8a92e"/>'},
  formular:{n:'Leeres Formular',look:'Einreiseformular 11-B, 14 Seiten. Seite 9 fragt, ob ich Seite 8 gelesen habe.',
    i:'<path d="M10 5h22l7 7v31H10z" fill="#fff8e6"/><path d="M15 16h18M15 23h18M15 30h12" stroke="#9aa3ad" stroke-width="2.5"/>'},
  formularvoll:{n:'Ausgefülltes Formular',look:'Unter "Grund der Einreise" steht jetzt: "Durst". Ehrlich währt am längsten.',
    i:'<path d="M10 5h22l7 7v31H10z" fill="#fff8e6"/><path d="M15 15q4-5 7 0t8 0M15 23q4-5 7 0t8 0M15 31q3-5 6 0" stroke="#2352c4" stroke-width="2.5" fill="none"/>'},
  stift:{n:'Kugelschreiber',look:'Ein Kugelschreiber. Freilebend, ohne Kette. Sehr selten geworden.',
    i:'<path d="M10 38l3-9L34 8l6 6-21 21z" fill="#2352c4"/><path d="M10 38l3-9 6 6z" fill="#ffd9a0"/>'},
  kaugummi:{n:'Alter Kaugummi',look:'Klebt noch. Der Vorbesitzer war ein Mensch mit Biss.',
    i:'<path d="M9 28q-2-12 10-13 5-9 14-3 9 5 6 14 0 11-12 10-14 5-18-8z" fill="#ff7fae"/><path d="M17 21q5-5 9-2" stroke="#ffd0e2" stroke-width="3" fill="none"/>'},
  franse:{n:'Mopp-Franse',look:'Eine graue, haarige Franse. Riecht nach Zitrone und Verzweiflung.',
    i:'<path d="M12 10q4 14 0 28M20 9q5 15 0 31M28 9q4 15 1 31M36 10q3 14 0 28" stroke="#d9d2c0" stroke-width="5" fill="none" stroke-linecap="round"/>'},
  peruecke:{n:'Mopp-Perücke',look:'Ein Vokuhila aus Mopp und Kaugummi. Vorne Behörde, hinten Party.',
    i:'<path d="M8 40Q2 8 25 6 46 8 41 26l-5-5-4 6-5-7-5 7-5-4-1 12-3 8-3-5z" fill="#cfc8b6" stroke="#7d776a" stroke-width="2"/><path d="M24 9Q12 14 12 32M27 9q8 5 8 12" stroke="#918973" stroke-width="2" fill="none"/>'},
  ausweis:{n:'Personalausweis',look:'Das Foto entstand am Tag nach Karneval. Ich trage darauf ein halbes Kuhkostüm. Die falsche Hälfte. Das darf niemand sehen.',
    i:'<rect x="5" y="11" width="38" height="26" rx="4" fill="#a9d6d0"/><rect x="9" y="16" width="12" height="16" fill="#fff"/><path d="M11 32q4-9 8 0zM12 20l-2-3M18 20l2-3" fill="#443" stroke="#443" stroke-width="2"/><circle cx="15" cy="22" r="3.5" fill="#443"/><path d="M25 19h14M25 25h14M25 31h8" stroke="#36706a" stroke-width="2.5"/>'},
  duftausweis:{n:'Ausweis mit Duftbaum',look:'Der Duftbaum verdeckt das Foto komplett. Die Bundesrepublik riecht jetzt nach Neuwagen.',
    i:'<rect x="5" y="11" width="38" height="26" rx="4" fill="#a9d6d0"/><path d="M15 9l9 11h-5l6 9h-7v6h-6v-6H5l6-9H6z" fill="#2f9c55"/><path d="M29 20h10M29 26h10" stroke="#36706a" stroke-width="2.5"/>'},
  karte:{n:'Bankkarte',look:'Meine Bankkarte. Hinten klebt ein Zettel: "PIN = Flugnummer nach Mallorca. Kann ich mir so merken." Danke, Vergangenheits-Chris.',
    i:'<rect x="5" y="11" width="38" height="26" rx="4" fill="#e8483f"/><path d="M5 18h38v6H5z" fill="#2a1a14"/><rect x="10" y="28" width="9" height="5" fill="#ffd84a"/>'},
  muenze:{n:'Ein Euro',look:'Ein Euro. Mein gesamtes flüssiges Vermögen.',
    i:'<circle cx="24" cy="24" r="16" fill="#d9d5c5"/><circle cx="24" cy="24" r="10.5" fill="#e8b93c"/><path d="M28 19q-7-3-8 5 1 8 8 5M17 23h8" stroke="#7a5a10" stroke-width="2.5" fill="none"/>'},
  duftbaum:{n:'Duftbaum',look:'Duftrichtung "Neuwagen". Hing seit elf Jahren in einem Altwagen.',
    i:'<path d="M24 4l12 14h-6l8 11h-9v9h-10v-9h-9l8-11h-6z" fill="#2f9c55"/><path d="M24 4v-3" stroke="#eee" stroke-width="2"/><path d="M20 24h8" stroke="#d8ffd8" stroke-width="3"/>'},
  kaffee:{n:'Automatenkaffee',look:'Der Becher löst sich langsam auf. Der Kaffee hat angefangen.',
    i:'<path d="M12 14h24l-4 28H16z" fill="#fff3dc"/><path d="M13 22h22l-1.500 9H14.500z" fill="#b5652a"/><path d="M19 10q-3-4 0-7M27 10q-3-4 0-7" stroke="#d8d8d8" stroke-width="2.5" fill="none"/>'},
  geld:{n:'812,50 € in Fünfern',look:'Achthundertzwölf Euro fünfzig, alles in Fünfern. Der halbe Fünfer ist mit Tesafilm repariert.',
    i:'<rect x="6" y="22" width="36" height="17" rx="2" fill="#6fae8a"/><rect x="8" y="16" width="36" height="17" rx="2" fill="#83c49c"/><rect x="5" y="9" width="36" height="17" rx="2" fill="#9ad8b1"/><circle cx="23" cy="17.500" r="5" fill="#4d8a67"/>'},
  quittung:{n:'Gestempelter Bierdeckel',look:'Amtlich gestempelt, rechtsgültig und saugfähig. Der schönste Beleg meines Lebens.',
    i:'<rect x="7" y="7" width="34" height="34" rx="7" fill="#f3e4c0"/><g transform="rotate(-14 24 24)"><rect x="10" y="17" width="28" height="14" fill="none" stroke="#2352c4" stroke-width="3"/><path d="M14 24h20" stroke="#2352c4" stroke-width="4"/></g>'},
  koffer:{n:'Herrenloser Koffer',look:'Dreht seit 2009 seine Runden. Auf dem Anhänger steht: "Hilfe, mir ist schwindelig."',
    i:'<path d="M17 12V6h14v6" stroke="#5b3a20" stroke-width="4" fill="none"/><rect x="5" y="12" width="38" height="28" rx="4" fill="#b5652a"/><path d="M13 12v28M35 12v28" stroke="#5b3a20" stroke-width="3"/>'},
  wagen:{n:'Gepäckwagen',look:'Er quietscht. Er zieht nach links. Er ist perfekt.',
    i:'<path d="M8 8l6 26h26" stroke="#cfd6dc" stroke-width="4" fill="none"/><path d="M15 28h22" stroke="#cfd6dc" stroke-width="3"/><circle cx="17" cy="40" r="4" fill="#e8483f"/><circle cx="36" cy="40" r="4" fill="#e8483f"/>'}
};
