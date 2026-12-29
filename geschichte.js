/* GESCHICHTE: Räume, Rätsel, Dialoge.
   D(`figur: Text`) spricht Zeile für Zeile. "ich:" ist die gerade gespielte Figur.
   Hotspot: n Name, r [x,y,b,h] oder a Figur, at Standort, d Standardaktion,
   look/talk/take/use/open = Text oder Funktion, items = Gegenstand benutzen. */
const S_=()=>Spiel.S, F=()=>Spiel.S.f;
const {D,say,walk,face,put,remove,wait,choose,give,drop,go,card,redraw,sfx,has}=Spiel;

/* ---------- Kapitelstarts (auch für die Kapitelauswahl) ---------- */
const KAPITEL=[
 {t:'Etwas zu verzollen?',s:{scene:'gate',ctrl:'lorenzo',inv:['pass','salzstange','bierdeckel'],pos:{x:120,y:345,dir:1},f:{}}},
 {t:'Ein Anruf',s:{scene:'verhoer',ctrl:'lorenzo',inv:['pass','stift','peruecke','bierdeckel'],pos:{x:290,y:362,dir:1},f:{}}},
 {t:'Wie Chris zum Flughafen kam',s:{scene:'strasse',ctrl:'chris',inv:['ausweis','karte'],pos:{x:120,y:345,dir:1},f:{}}},
 {t:'Bitte weisen Sie sich aus',s:{scene:'terminal',ctrl:'chris',inv:['ausweis','karte','duftbaum'],pos:{x:90,y:345,dir:1},f:{}}},
 {t:'Der gemeine Polizist',s:{scene:'verhoer',ctrl:'chris',inv:['duftausweis','karte','geld'],pos:{x:850,y:350,dir:-1},f:{}}},
 {t:'Nichts wie raus',s:{scene:'gang',ctrl:'chris',inv:['duftausweis','karte','quittung','peruecke'],pos:{x:640,y:355,dir:-1},f:{duo:1}}},
 {t:'Viel Bier',s:{scene:'kneipe',ctrl:'chris',inv:['duftausweis','quittung'],pos:{x:150,y:360,dir:1},f:{duo:1}}}
];
const ch=n=>Spiel.kapitel(n);

/* ---------- Kombinationen im Inventar ---------- */
const KOMBI={
 'franse+kaugummi':async()=>{drop('franse');drop('kaugummi');give('peruecke');await D(`ich: Ein bisschen kneten, ein bisschen schämen ...
   ich: Fertig! Eine Perücke. Vorne kurz, hinten lang, überall Mopp.`)},
 'formular+stift':async()=>{await D(`ich: Name: Lorenzo. Beruf: ... sagen wir "ja".
   ich: Führen Sie Waffen, Drogen oder Schnittkäse mit sich?`);
   const a=await choose(['Nein.','Definieren Sie "Schnittkäse".','Ich bin selbst eine Waffe.']);
   await D(a==0?`ich: "Nein." Puh. Die Frage nach Weichkäse kommt sicher noch.`:a==1?`ich: "Bitte Zusatzblatt verwenden." Mach ich nicht. Ich lebe gefährlich.`:`ich: Dafür ist das Kästchen zu klein. Wie immer.`);
   drop('formular');give('formularvoll');await D(`ich: Grund der Einreise: "Durst". So. Ausgefüllt.`)},
 'ausweis+duftbaum':async()=>{drop('ausweis');drop('duftbaum');give('duftausweis');await D(`ich: Ich klebe den Duftbaum genau über das Foto.
   ich: Perfekt! Kuhkostüm weg, Frische da.`)},
 'pass+peruecke':'Das Foto hat schon einen Vokuhila. Auf MIR fehlt er.',
 'bierdeckel+stift':()=>D(S_().ctrl==='chris'?`ich: Ich könnte selbst "Quittung" draufschreiben. Aber ohne Stempel ist das in diesem Land nur Kunst.`:`ich: Ich male einen kleinen Smiley drauf. Moralische Unterstützung.`),
 'karte+muenze':'Der Euro ist alles, was die Karte noch zusammenhält. Emotional.',
 'pass+stift':'Urkundenfälschung? In meinem ERSTEN Kapitel?'
};

/* ---------- Standardantworten ---------- */
const FLOSKELN={
 look:['Sieht aus wie im Reiseführer. Nur trauriger.','Bemerkenswert unbemerkenswert.','Ja. Das ist eindeutig da.'],
 talk:['Es schweigt mich an. Kenn ich von Familienfeiern.','Hallo? ... Unhöflich.','Ich warte lieber, bis es anfängt.'],
 take:['Das passt nicht in meine Hosentasche. Und da ist schon sehr viel drin.','Das ist festgeschraubt. Oder ich bin schwach.','Lieber nicht. Ich bin schon verdächtig genug.'],
 use:['Ich wüsste nicht, wie. Und ich will es nicht googeln.','Das funktioniert so nicht. Wie das meiste.','Nein. Mein Anwalt hätte Fragen.'],
 open:['Geht nicht auf. Geht nicht zu. Ist einfach.','Da ist nichts zum Öffnen. Ich habe mein Herz geöffnet, reicht das?'],
 item:['Diese beiden Dinge wollen nicht zusammen sein. Ich respektiere das.','Kreativ. Falsch, aber kreativ.','Das hat 1990 schon nicht funktioniert.','Wenn das die Lösung wäre, würde ich das Spiel zurückgeben.']
};

const RAEUME={
/* ================= 1. ANKUNFT ================= */
gate:{musik:0,walk:[40,930,342,388],
 cast:S=>[{id:'schlaefer',x:426,y:324,dir:1}],
 async enter(){ if(F().i1)return;
  await card(1);
  await D(`lorenzo: Ah, Deutschland! Riech mal, diese Luft!
   lorenzo: Teppichreiniger. Mit einem Hauch von Vorschrift.
   lorenzo: Jetzt nur noch schnell durch die Passkontrolle, und dann ab in die Kneipe zu Chris.
   lorenzo: Was soll da schon schiefgehen?`); await wait(700); await D(`lorenzo: Warum wird die Musik gerade so dramatisch?`); F().i1=1},
 hs:[
  {id:'flug',n:'Flugzeug',r:[26,90,90,210],at:[80,345],dir:-1,d:'look',exit:1,look:'Da drin war es eng, laut und es gab eine Salzstange. Ich vermisse es jetzt schon.',use:'Zurück? Der Pilot hat beim Abschied vor Freude geweint.'},
  {id:'fenster',n:'Fenster',r:[130,60,430,165],at:[250,350],d:'look',look:['Mein Flugzeug. Der linke Flügel ist mit Klebeband befestigt.','Der rechte mit Hoffnung.']},
  {id:'kaugummi',n:'Rosa Klumpen',if:S=>!S.f.gummi,r:[246,294,36,32],at:[262,348],d:'look',look:'Ein Kaugummi unter dem Sitz. Vermutlich älter als die Regierung.',use:'Kauen? Ich habe Standards. Niedrige, aber ich habe sie.',
   async take(){F().gummi=1;give('kaugummi');await D(`ich: Ich nehme ihn. Hier gilt schließlich: Bitte nichts zurücklassen.`)}},
  {id:'sitze',n:'Wartesitze',r:[192,240,196,60],at:[300,348],d:'look',look:'Ergonomisch geformt. Für ein Wesen mit drei Hüften. Unter einem Sitz klebt etwas Rosafarbenes.',use:'Ich habe elf Stunden gesessen. Mein Hintern hat gekündigt.'},
  {a:'schlaefer',at:[490,350],dir:-1,d:'look',look:S=>S.f.stiftweg?'Er kaut im Schlaf auf der Salzstange. Ich habe ein gutes Werk getan.':'Er schläft tief und fest. In der Hand hält er einen Kugelschreiber. Fest umklammert, wie einen Traum.',
   talk:()=>D(`ich: Hallo? Wissen Sie, wo es zur Passkontrolle geht?
    schlaefer: Chrrr ... nein, Mama ... ich will nicht ins Kreuzfahrtschiff ...
    ich: Ich lasse ihn. Er hat eigene Probleme.`),
   take:()=>F().stiftweg?D(`ich: Ich nehme keine fremden Passagiere mit. Das war Seite 6 im Formular.`):D(`ich: Ganz vorsichtig den Kugelschreiber ...
    schlaefer: MEINER! ... chrrr ...
    ich: Seine Hand will etwas Längliches festhalten. Wenn ich ihm etwas zum Tausch geben könnte ...`),
   use:S=>RAEUME.gate.hs.find(h=>h.a).take(S),
   items:{salzstange:async()=>{await D(`ich: Eins ... zwei ... drei ...`);sfx('plopp');drop('salzstange');give('stift');F().stiftweg=1;await D(`schlaefer: Mmmh ... knusprig ... chrrr ...
    ich: Kugelschreiber gegen Salzstange. So habe ich mir Archäologie immer vorgestellt.`)}}},
  {id:'putz',n:'Putzwagen',r:[592,196,106,140],at:[720,352],dir:-1,d:'look',look:'Ein Putzwagen mit einem haarigen alten Wischmopp. Er hat mehr Haare als mein Onkel. Und mehr Charme.',talk:'Der Mopp hört wenigstens zu.',
   use:'Ich putze nicht. Ich bin Gast in diesem Land.',
   async take(){if(has('franse')||has('peruecke'))return D(`ich: Eine Franse reicht. Ich bin kein Mopp-Wilderer.`);sfx('plopp');give('franse');await D(`ich: Den ganzen Mopp? Zu sperrig. Aber eine Franse geht immer.
    ich: Grau, struppig, würdevoll. Erinnert mich an meine Frisur von 2009.`)}},
  {id:'mopp',n:'Wischmopp',r:[676,76,56,120],at:[720,352],dir:-1,d:'look',look:'Lange, graue, haarige Fransen. Der Mopp hat meine alte Frisur!',take:S=>RAEUME.gate.hs.find(h=>h.id=='putz').take(S)},
  {id:'plakat',n:'Plakat',r:[698,92,90,116],at:[770,350],d:'look',look:'"Bitte nicht lächeln." Das deutsche Tourismusbüro, wie es leibt und lebt.'},
  {id:'zoll',n:'Zur Passkontrolle',r:[806,40,120,262],at:[866,344],dir:1,d:'use',exit:1,look:'Dahinter liegt die Freiheit. Und davor eine Beamtin.',use:()=>go('kontrolle',85,345,1)}
 ]},

kontrolle:{musik:0,walk:[40,700,344,388],
 cast:S=>[{id:'stempel',x:524,y:326,dir:-1}],
 async enter(){ if(F().i2)return; await D(`stempel: Der Nächste!
   lorenzo: Hier ist doch niemand außer mir.
   stempel: Dann sind Sie wohl der Übernächste. Bitte warten.`); await wait(900); await D(`stempel: Der Nächste!`); F().i2=1},
 hs:[
  {id:'zurueck',n:'Zurück zum Gate',r:[26,90,90,210],at:[75,345],dir:-1,d:'use',exit:1,use:()=>go('gate',866,346,-1)},
  {id:'formulare',n:'Formularständer',r:[216,96,108,156],at:[270,348],d:'look',look:'Formulare, alphabetisch sortiert nach Verzweiflung.',use:S=>RAEUME.kontrolle.hs[1].take(S),
   async take(){if(has('formular')||has('formularvoll'))return D(`ich: Ein Formular reicht. Zwei davon gelten als Familie.`);give('formular');await D(`ich: Einreiseformular 11-B. Vierzehn Seiten.
    ich: Jetzt brauche ich nur noch etwas zum Schreiben.`)}},
  {id:'plakette',n:'Überwachungskamera',r:[640,110,74,50],at:[680,350],d:'look',look:'Sie folgt mir. Endlich interessiert sich mal jemand für mich.',talk:'Hallo Mama!'},
  {id:'kettenstift',n:'Angeketteter Stift',r:[424,186,48,60],at:[430,350],dir:1,d:'look',look:'Ein Stift an einer Kette. Was er wohl verbrochen hat?',take:'Angekettet. Der hat hier lebenslänglich.',
   use:'Die Kette ist genau vier Zentimeter zu kurz, um irgendetwas zu unterschreiben. Das ist Ingenieurskunst.',items:{formular:'Die Kette reicht nicht bis zum Papier. Das haben Profis gebaut.'}},
  {a:'stempel',at:[470,352],dir:1,d:'talk',look:'Frau Stempel. Sie hat seit 1994 nicht geblinzelt.',take:'Sie würde mir die Hand abstempeln.',
   async talk(){const S=S_(),f=S.f;
    await D(`stempel: Pass, Formular und Gesicht, bitte.`);
    for(;;){const o=[];
     if(!has('formularvoll'))o.push(['Welches Formular?','form']);
     o.push([f.haaran?'Und? Erkennen Sie mich jetzt?':'Was stimmt denn mit meinem Kopf nicht?','gesicht']);
     if(has('formularvoll'))o.push(['Hier ist mein ausgefülltes Formular.','abgabe']);
     o.push(['Sind Sie immer so herzlich?','herz'],['Ich schaue mich nur um.','ende']);
     const a=await choose(o);
     if(a=='form')await D(`stempel: Einreiseformular 11-B. Im Ständer links.
       lorenzo: Haben Sie einen Stift?
       stempel: Selbstverständlich. Er ist angekettet.
       lorenzo: Aber die Kette ist zu kurz!
       stempel: Das ist keine Kette. Das ist eine Haltung.`);
     if(a=='gesicht'){ if(f.haaran)await D(`stempel: Die Frisur passt. Sie hat allerdings eine Zitrusnote.
        lorenzo: Brasilianisches Shampoo.`); else {await D(`stempel: Auf dem Passfoto haben Sie einen grauen Vokuhila. In echt haben Sie keinen.
       lorenzo: Ich war beim Friseur!
       stempel: Dann hat der Vokuhila eine Einreisegenehmigung. Sie nicht.
       lorenzo: Und wenn mir bis gleich wieder einer wächst?
       stempel: Dann stemple ich. Ich bin ja kein Unmensch.`);f.haarfrage=1}}
     if(a=='herz')await D(`stempel: Ich bin die Vertretung. Die Kollegin ist strenger.`);
     if(a=='abgabe'){return RAEUME.kontrolle.abgabe()}
     if(a=='ende'){await D(`stempel: Umschauen ist Schalter 7. Schalter 7 gibt es nicht.`);return}
    }},
   items:{formular:'Leer nimmt sie es nicht. Das Formular, meine ich. Ausgefüllt muss es sein.',formularvoll:()=>RAEUME.kontrolle.abgabe(),
    pass:()=>D(F().haaran?`stempel: Der Pass ist in Ordnung. Das Gesicht jetzt auch. Und das Formular?`:`stempel: Der Mann auf dem Foto hat einen Vokuhila. Sie sind also höchstens sein vernünftiger Bruder.`),
    peruecke:async()=>{await D(`stempel: Was soll ich damit? Den müssen Sie schon selbst tragen.`)},
    salzstange:'Bestechung? Mit EINER Salzstange? Dafür bräuchte ich mindestens eine Tüte.'}},
  {id:'tor',n:'Metalldetektor',r:[724,76,130,256],at:[690,350],dir:1,d:'use',exit:1,look:'Ein Metalldetektor. Er wirkt nervös.',use:()=>D(`stempel: HALT! Erst der Stempel, dann das Piepen!
    ich: Klingt wie mein letztes Date.`)},
  {id:'freiheit',n:'Freiheit',r:[872,76,80,226],at:[690,350],dir:1,d:'look',look:'So nah. Ich kann das Bier schon riechen. Oder das ist der Teppich.',use:'Da führt der Weg nur durch den Metalldetektor.'}
 ],
 async abgabe(){const f=F();
  if(!f.haaran)return D(`stempel: Das Formular ist ... lesbar. Schade.
    stempel: Aber Ihre Frisur weicht vom Passfoto ab. Kein Vokuhila, kein Stempel.
    ich: Ich brauche einen Vokuhila. Schnell. Wo wachsen die?`);
  drop('formularvoll');
  await D(`stempel: Pass, Formular, Vokuhila. Alles da.
   stempel: Grund der Einreise: "Durst"?
   lorenzo: Man soll bei Behörden ja ehrlich sein.
   stempel: Das ist der erste vernünftige Grund seit Jahren.`);
  sfx('stempel'); await wait(500);
  await D(`stempel: Willkommen in Deutschland. Bitte durch den Detektor.
   lorenzo: Na also! Von jetzt an läuft alles glatt!`);
  await walk('lorenzo',788,344); f.alarm=1; redraw(); sfx('alarm');
  await D(`lorenzo: Das war meine Gürtelschnalle! Ganz sicher! Oder mein Charme!`);
  put('griesgram',1010,350,-1); await walk('griesgram',885,350);
  await D(`griesgram: LORENZO! Hab ich dich endlich!
   lorenzo: Kennen wir uns?
   griesgram: Kommissar Griesgram, Flughafenpolizei. Am 14. März 2009 haben Sie sich hier einen Gepäckwagen geliehen.
   lorenzo: Kann sein. Er zog nach links.
   griesgram: SIE HABEN IHN NIE ZURÜCKGEBRACHT!`); await wait(600);
  await D(`lorenzo: ... Das ist alles?
   griesgram: Das ist ALLES? Leihgebühr, Mahngebühr, Säumnisgebühr, Gebührengebühr! Macht 812 Euro 50!
   griesgram: Zahlen Sie, oder Sie wandern ins Gefängnis!
   lorenzo: Kann ich nicht einfach den Wagen zurückgeben?
   griesgram: ABFÜHREN!
   lorenzo: Mit wem reden Sie? Sie sind allein.
   griesgram: ICH FÜHRE SELBST AB!`);
  walk('griesgram',1040,350); await walk('lorenzo',1000,350);
  await D(`stempel: Der Nächste!`); await ch(2);
 }},

/* ================= 2./5. VERHÖR ================= */
verhoer:{musik:1,walk:S=>S.ch==5&&!S.f.duell?[745,900,344,388]:[60,900,344,388],
 cast:S=>S.ch==2?[{id:'griesgram',x:664,y:344,dir:-1}]:[{id:'griesgram',x:S.f.duell?610:676,y:S.f.duell?344:366,dir:S.f.duell?-1:1},{id:'lorenzo',x:268,y:352,dir:1}],
 async enter(){const f=F();
  if(S_().ch==2&&!f.i1){await card(2);await D(`griesgram: So, Lorenzo. 812 Euro 50. Oder Gefängnis.
    lorenzo: Was gibt es im Gefängnis zu essen?
    griesgram: Salzstangen.
    lorenzo: Ich will meinen Anruf!
    griesgram: Den gibt es nur beim guten Bullen.
    lorenzo: Und wo ist der gute Bulle?
    griesgram: Weggespart. Den mache ich jetzt in Teilzeit mit.`);f.i1=1}
  if(S_().ch==5&&!f.i1){await card(5);await D(`lorenzo: CHRIS! Du bist gekommen! Du riechst nach Neuwagen!
    chris: LORENZO! Du hast einen Vokuhila! Er riecht nach Zitrone!
    griesgram: RUHE! Hier riecht nur einer, und das bin ICH!
    chris: Das glaube ich sofort.
    griesgram: An mir kommt keiner vorbei. Schon gar nicht mit so einer Frisur.`);f.i1=1}},
 hs:[
  {id:'tuer',n:'Tür',r:[820,86,104,216],at:[850,348],dir:1,d:'look',exit:1,look:S=>S.ch==2?'Verschlossen. Durch das Gitter sieht man einen Flur und die Hoffnung, wie sie Feierabend macht.':'Die Tür nach draußen.',
   use:()=>S_().ch==2?D(`griesgram: Setzen! Beziehungsweise: Stehen bleiben! Der Stuhl ist auch weggespart.`):F().fertig?RAEUME.verhoer.raus():D(`ich: Ohne Lorenzo gehe ich hier nicht raus. Er schuldet mir noch zwanzig Euro.`)},
  {id:'spiegel',n:'Spiegel',r:[326,56,284,130],at:[470,362],d:'look',look:['Ein Einwegspiegel. Dahinter sitzen bestimmt Leute und beobachten uns.','Ich winke mal. ... Jemand hat zurückgewinkt.'],talk:'Spieglein, Spieglein ... ach, vergiss es, ich kenne die Antwort.'},
  {id:'plakat',n:'Poster',r:[140,84,110,82],at:[195,356],d:'look',look:'"Heute schon gestanden?" Ich stehe seit einer Stunde. Hier gibt es keinen Stuhl.'},
  {id:'telefon',n:'Telefon',r:[690,130,64,120],at:[745,356],dir:-1,d:'use',look:S=>S.ch==2?'Ein Wandtelefon. Mit Wählscheiben-Charme und Tastenkälte.':'Defekt. Lorenzo hat offenbar telefoniert.',take:'Es hängt an der Wand. Und an mir hängen genug Straftaten.',
   async use(){const f=F(); if(S_().ch!=2)return D(`ich: Kaputt. Hier ist alles kaputt, was nicht schreit.`);
    if(!f.gut)return D(`griesgram: FINGER WEG! Telefonieren darf man nur beim guten Bullen!
      ich: Dann holen Sie ihn doch mal!`);
    if(!f.nummer){await D(`ich: Chris' Nummer steht auf dem Bierdeckel. Aber die letzte Ziffer ist unter einem Bierfleck.
      ich: Ich rate einfach.`);sfx('tasten');await wait(700);await D(`telefon: Pizzeria Bella Panne, Sie wünschen?`,{telefon:'Pizzeria'});return D(`ich: Eine Margherita ins Verhörzimmer!
      telefon: Schon wieder? Griesgram soll erst mal die letzten zwölf bezahlen.
      ich: Falsche Nummer. Ich muss den Bierdeckel irgendwie durchleuchten.`,{telefon:'Pizzeria'})}
    return RAEUME.verhoer.anruf()},items:{bierdeckel:()=>RAEUME.verhoer.hs.find(h=>h.id=='telefon').use()}},
  {id:'lampe',n:'Verhörlampe',r:[512,184,68,86],at:[500,362],d:'look',look:'Eine sehr grelle Lampe. Die strahlt durch alles durch. Sogar durch mein Alibi.',use:'Ich leuchte Griesgram ins Gesicht. ... Er hat gelächelt! Nein, doch nicht. Schatten.',take:'Zu heiß. Wie ich.',
   items:{bierdeckel:async()=>{if(S_().ch!=2)return D(`ich: Schönes Licht. Aber hier brauche ich eher einen Stempel.`);F().nummer=1;await D(`ich: Ich halte den Bierdeckel gegen die Lampe ...
     ich: Da! Unter dem Fleck! Eine Sieben!
     griesgram: Was machen Sie da?
     ich: Ich lese. Das kennen Sie nicht.`)},pass:'Im Gegenlicht sieht man meinen echten Vokuhila. Sogar die Lampe schämt sich.'}},
  {id:'kasse',n:'Geldkassette',if:S=>S.ch==5,r:[396,238,58,34],at:[420,362],d:'look',look:'Eine Geldkassette. Darin wohnt ein einsamer Knopf.',items:{geld:()=>RAEUME.verhoer.zahlen()}},
  {id:'kissen',n:'Stempelkissen',if:S=>S.ch==5,r:[462,240,50,34],at:[485,362],d:'look',look:S=>S.f.tinte?'Frische blaue Tinte. Es lebt!':'Ein Stempelkissen. Trocken wie der Humor des Besitzers.',
   items:{stift:async()=>{if(!F().belegfrage)return D(`ich: Warum sollte ich? Noch habe ich nichts zu stempeln.`);sfx('plopp');drop('stift');F().tinte=1;redraw();await D(`ich: Ich drehe den Kuli auf und lasse die Tinte ins Kissen laufen.
     griesgram: Das ist Sachbeschädigung!
     ich: Das ist Wartung.`)}}},
  {id:'tisch',n:'Tisch',r:[356,264,250,90],at:[470,364],d:'look',look:'Jemand hat "Lorenzo war hier" eingeritzt. Von 2009. Interessant.'},
  {a:'griesgram',at:S=>S.ch==5&&!S.f.duell?[790,366]:[S.f.duell?690:590,362],dir:S=>S.ch==5?-1:1,d:'talk',look:'Kommissar Griesgram. Seine Augenbrauen haben eine eigene Dienstnummer.',take:'Ich nehme ihn nicht. Ich nehme ihn nicht mal ernst.',
   talk(){return S_().ch==2?RAEUME.verhoer.bulle():F().duell?RAEUME.verhoer.nachDuell():RAEUME.verhoer.duell()},
   items:{geld:()=>F().duell?RAEUME.verhoer.zahlen():D(`griesgram: Geld? Von so einem? Erst mal müssen Sie an MIR vorbei!`),
    duftausweis:()=>D(`griesgram: Hmm. Riecht amtlich. Beeindruckt mich nicht.`),peruecke:()=>D(`griesgram: Eine Perücke? Mein Haar ist echt. Und verbeamtet.`),
    bierdeckel:()=>S_().ch==5?RAEUME.verhoer.stempeln():D(`griesgram: Ein Bierdeckel? Ich bin im Dienst! Fragen Sie nach sechs noch mal.`),
    stift:'Den behalte ich. In diesem Land ist ein Stift ohne Kette ein Vermögen.'}},
  {a:'lorenzo',if:S=>S.ch==5,at:[330,362],dir:-1,d:'talk',look:'Lorenzo. Er sieht aus wie immer, nur mit Mopp auf dem Kopf.',
   async talk(){const f=F();if(f.fertig){return RAEUME.verhoer.raus()}
    if(f.belegfrage&&!f.uebergabe){f.uebergabe=1;await D(`chris: Hast du irgendwas dabei? Papier? Tinte? Würde?
      lorenzo: Einen Bierdeckel und einen Kugelschreiber!
      chris: Zwei von drei. Gib her.`);give('bierdeckel');give('stift');return D(`lorenzo: Auf Bierdeckeln macht man hier angeblich sogar die Steuererklärung.`)}
    await D(f.belegfrage?`lorenzo: Quittung auf den Bierdeckel, Stempel drauf, fertig. Ich war mal mit einer Steuerberaterin zusammen.`:`chris: Wegen eines GEPÄCKWAGENS?
      lorenzo: Er zog nach links, Chris. Ich habe ihn aus Mitleid freigelassen.
      chris: Wohin?
      lorenzo: Nach links.`)}}
 ],
 async bulle(){const f=F();
  if(f.gut)return D(`griesgram: Na, mein Lieber? Ruf ruhig an. Der gute Bulle hat noch vier Minuten.`);
  for(;;){const a=await choose([['Ich will zum guten Bullen!','gut'],['812 Euro 50 für einen Gepäckwagen?','geld'],['Ich gestehe alles! Was brauchen Sie?','alles'],['Ich schweige.','ende']]);
   if(a=='geld')await D(`griesgram: Er hieß Nummer 47. Er war der Beste von ihnen.
     lorenzo: Er quietschte.
     griesgram: Er SANG!`);
   if(a=='alles')await D(`griesgram: Wer hat die Dinosaurier ausgerottet?
     lorenzo: Ich.
     griesgram: Wusste ich's doch. Kommt auf die Rechnung.`);
   if(a=='ende')return D(`griesgram: Schweigen kostet extra.`);
   if(a=='gut'){await D(`griesgram: Der gute Bulle braucht einen Grund, um rauszukommen. Er ist sensibel.`);
    const b=await choose([['Sie machen das ganz allein? Das muss hart sein.','ja'],['Ihre Augenbrauen sehen aus wie ein Verkehrsunfall.','brauen'],['Kommen Sie raus oder ich singe!','sing']]);
    if(b=='brauen')await D(`griesgram: Das war ein Auffahrunfall! Mit ZWEI Verletzten! Kein Anruf!`);
    if(b=='sing')await D(`lorenzo: O SOLE MI...
      griesgram: AUFHÖREN! Dafür gibt es ein eigenes Gefängnis!`);
    if(b=='ja'){await D(`griesgram: ... Das hat mich noch nie jemand gefragt.`);face('griesgram',1);await wait(900);face('griesgram',-1);
     await D(`griesgram: Hallo, mein Lieber! Ich bin der gute Bulle. Magst du ein Bonbon?
      lorenzo: Ich mag einen Anruf.
      griesgram: Aber natürlich! Das Telefon hängt hinter mir. Nur Ortsgespräche, und bitte nichts Trauriges.`);f.gut=1;return}}}},
 async anruf(){sfx('tasten');await wait(900);sfx('ring');await wait(900);
  await D(`telefon: Hallo? Wenn es um das Trampolin geht, das war schon so.
   lorenzo: Chris! Ich bin's, Lorenzo! Ich sitze am Flughafen im Verhör!
   telefon: Schon wieder?
   lorenzo: Diesmal bin ich UNSCHULDIG! Mehr oder weniger. Eher weniger.
   telefon: Was brauchst du?
   lorenzo: 812 Euro 50. In bar. Sonst muss ich ins Gefängnis!
   telefon: Ich habe acht Euro und eine Pfandflasche.
   lorenzo: Chris. Danach gehen wir in die Kneipe.
   telefon: Bin unterwegs.
   griesgram: Och, wie schön! Freundschaft!
   griesgram: So. Der gute Bulle hat jetzt Feierabend. ZURÜCK AN DIE WAND!`);await ch(3)},
 async duell(){const f=F();
  const Q=[['Ich habe schon Akten gesehen, die waren lebendiger als Sie!','Kein Wunder. Die haben Sie ja auch nie angefasst.'],
   ['Mein Dienstweg ist länger als Ihre Lebenserwartung!','Deshalb ist darauf auch noch nie jemand angekommen.'],
   ['Leute wie Sie hefte ich zum Frühstück ab!','Schön, dass Sie vor dem Mittag überhaupt etwas erledigen.'],
   ['Sie haben das Benehmen eines Gepäckwagens!','Dann passen wir zusammen. Sie schieben ja auch nur Dienst.'],
   ['Ich habe für jeden Fall einen Stempel!','Schade, dass auf keinem davon "erledigt" steht.']];
  const lahm=['Ach ja? Selber!','Ich bin Gummi, du bist Tinte!','Das sage ich meiner Mama!'];
  if(!f.duellintro){await D(`chris: Lassen Sie mich durch. Ich will zahlen.
   griesgram: Zahlen will hier jeder. Aber wer an mir vorbei will, muss mich im Beamtenduell schlagen!
   chris: Mit Säbeln?
   griesgram: Schlimmer. Mit BELEIDIGUNGEN. Drei Treffer, und ich trete zur Seite.`);f.duellintro=1}
  else await D(`griesgram: Noch eine Runde? Ich habe bis zur Pension Zeit.`);
  let gut=0,mies=0,pool=[];
  while(gut<3){ if(!pool.length)pool=Q.slice().sort(()=>Math.random()-.5); const q=pool.pop();
   await D(`griesgram: ${q[0]}`);
   const falsch=Q.filter(x=>x!==q).sort(()=>Math.random()-.5).slice(0,2).map(x=>x[1]);
   const o=[[q[1],1],[falsch[0],0],[falsch[1],0],[lahm[Math.random()*3|0],2]].sort(()=>Math.random()-.5);
   const a=await choose(o);
   if(a==1){gut++;sfx('treffer');Spiel.wackel('griesgram');await D(`griesgram: ${['Uff! Das traf mich im Dienstgrad!','Argh! Meine Autorität!','NEIN! Mein Ego! Ich hatte nur das eine!'][gut-1]}`)}
   else{mies++;await D(a==2?`griesgram: Ha! Schwach! So reden bei uns nur die Praktikanten!`:`griesgram: Das ergibt doch gar keinen Sinn. Und ich arbeite in der Verwaltung!`);
    if(mies%3==0)await D(`lorenzo: Hör genau hin, was er sagt, Chris! Die Antwort muss dazu passen!`)}
  }
  f.duell=1; await D(`griesgram: Na gut ... gehen Sie ... ich muss kurz weinen. Dienstlich.`); await walk('griesgram',610,344); face('griesgram',-1);
  await D(`lorenzo: Das war das Schönste, was ich je gesehen habe.`)},
 async nachDuell(){const f=F();
  if(!f.bezahlt)return D(`griesgram: 812 Euro 50. In die Kassette. Und kein falsches Wort, ich bin noch verletzt.`);
  if(!f.fertig){if(!f.belegfrage)return RAEUME.verhoer.beleg();return D(f.tinte?`griesgram: Das Kissen ist feucht. Jetzt fehlt nur noch etwas Papierartiges für den Beleg.`:`griesgram: Kein Papier, keine Tinte, kein Beleg, kein Lorenzo. So einfach ist das.`)}
  return D(`griesgram: Hinaus! Bevor ich Gefühle entwickle!`)},
 async zahlen(){const f=F();if(!f.duell)return;drop('geld');f.bezahlt=1;sfx('kasse');
  await D(`chris: Hier. 812 Euro 50 in Fünfern.
   griesgram: Fünf ... zehn ... fünfzehn ...`);await wait(400);await card(0,'Vierzig Minuten später');
  await D(`griesgram: ... achthundertzehn. Und ein halber Fünfer. Stimmt.
   chris: Prima. Komm, Lorenzo.
   griesgram: Moment! Haben Sie einen Beleg?
   chris: Sie haben das Geld doch gerade SELBST gezählt!
   griesgram: Ohne Beleg hat diese Zahlung nie stattgefunden. Dann nenne ich sie "Trinkgeld".`);await RAEUME.verhoer.beleg()},
 async beleg(){F().belegfrage=1;await D(`chris: Dann stellen Sie mir einen Beleg aus!
   griesgram: Der Quittungsblock ist alle. Und das Stempelkissen ist trocken.
   griesgram: Bringen Sie mir etwas aus Pappe oder Papier und frische Tinte. Dann stemple ich.
   chris: Vielleicht hat Lorenzo etwas dabei.`)},
 async stempeln(){const f=F();if(!f.belegfrage)return D(`griesgram: Ein Bierdeckel? Jetzt schon?`);
  if(!f.tinte)return D(`griesgram: Ein Bierdeckel! Pappe, rund einen Millimeter, saugfähig. Laut Vorschrift zulässig.
    griesgram: Aber ohne Tinte im Kissen stemple ich nur Luft. Das habe ich letztes Jahr gemacht. Sehr einsam.`);
  drop('bierdeckel');sfx('stempel');await wait(500);give('quittung');f.fertig=1;
  await D(`griesgram: BEZAHLT. Gestempelt, gültig, spülmaschinenfest nicht.
   griesgram: Lorenzo, Sie sind frei. Ich hasse diesen Teil.
   lorenzo: FREI! Schnell weg, bevor er das Parkticket von 2011 findet.
   griesgram: WAS FÜR EIN PARKTICKET?`);return RAEUME.verhoer.raus()},
 async raus(){walk('lorenzo',900,356);await walk('chris',860,350);await ch(6)}
},

/* ================= 3. CHRIS UNTERWEGS ================= */
strasse:{musik:2,walk:[40,930,344,390],
 cast:S=>[{id:'toni',x:900,y:342,dir:-1}],
 async enter(){const f=F();if(!f.i1){await card(3);await D(`chris: 812 Euro 50. In bar. Zum Flughafen. Sofort.
   chris: Kein Problem. Ich bin ein Mann der Tat.
   chris: Ich nehme einfach mein Auto.`);f.i1=1}
  RAEUME.strasse.idee&&await RAEUME.strasse.idee()},
 async idee(){const f=F();if(f.auto&&f.bahn&&!f.idee){f.idee=1;await D(`chris: Auto geht nicht. Bahn ist weg. Trampolin ist kaputt.
   chris: Denk nach, Chris. Es muss doch ein Fahrzeug geben, das einen gegen Geld irgendwo hinfährt ...`);await wait(800);
   await D(`toni: *hust*
    chris: Eine Rikscha? Ein Heißluftballon?
    toni: *HUST*
    chris: EIN TAXI! Mein Gott, bin ich genial!
    toni: Ich stehe hier seit vier Stunden.`)}},
 hs:[
  {id:'haus',n:'Haustür von Chris',r:[66,150,80,152],at:[106,346],d:'look',exit:1,look:'Mein Zuhause. Der Schlüssel liegt drinnen. Problem für später.',use:'Der Schlüssel steckt. Von innen. Das ist ein Problem für den Chris von heute Nacht.'},
  {id:'auto',n:'Auto von Chris',r:[232,226,236,112],at:[486,352],dir:-1,d:'use',look:'Mein Auto. An ihm hängen eine Parkkralle, elf Strafzettel und viele Erinnerungen.',talk:'Es war nicht deine Schuld, Baby. Es war der Kreisverkehr.',take:'Genau das hat die Polizei auch gesagt.',
   async use(){const f=F();if(f.auto)return D(`ich: Nein. Ich darf nicht mehr fahren. Der Kreisverkehr und ich haben Kontaktverbot.`);f.auto=1;
    await D(`ich: Rein, Motor an, und ...
     ich: Ach ja. Die Parkkralle.
     ich: Und der Führerschein. Den hat das Amt. Zweiundvierzig Punkte in Flensburg!
     ich: Bei fünfzig hätte es ein Fondue-Set gegeben.
     ich: Vielleicht liegt im Auto wenigstens noch etwas Brauchbares.`);await RAEUME.strasse.idee()},
   async open(){const f=F();if(f.offen)return D(`ich: Leer. Bis auf einen Pommes. Der bleibt, er gehört zur Familie.`);f.offen=1;sfx('plopp');give('duftbaum');give('muenze');
    await D(`ich: Mal sehen, was im Handschuhfach ist ...
     ich: Ein Duftbaum! Und ein Euro! Ich bin REICH!`);if(!f.auto){await D(`ich: Und jetzt fahre ich los!`);await RAEUME.strasse.hs[1].use()}}},
  {id:'schild',n:'Zum Bahnhof',r:[500,116,134,186],at:[566,346],d:'use',exit:1,look:'"Bahnhof". Der Pfeil zeigt nach rechts. Der Fahrplan zeigt nach unten.',
   use:async()=>{if(!F().auto)return D(`ich: Die Bahn? Ich habe doch ein Auto! Das steht genau da!`);await go('bahnhof',90,350,1)}},
  {a:'toni',n:'Taxifahrer',at:[838,356],dir:1,d:'talk',look:'Der Taxifahrer. Er lehnt an der Luft. Ein Profi.',talk:()=>RAEUME.strasse.taxi(),
   items:{kaffee:()=>RAEUME.strasse.kaffee(),muenze:()=>D(`toni: Ein Euro? Dafür darfst du die Tür anfassen.`),karte:()=>D(`toni: Karte? Mein Taxi ist von 1985. Der Kassettenrekorder ist das Modernste daran.`)}},
  {id:'taxi',n:S=>S.f.idee?'Taxi':'Gelbes Ding mit Rädern',r:[640,202,210,136],at:[800,356],dir:1,d:'use',look:S=>S.f.idee?'Ein Taxi! Wie konnte ich das übersehen? Es ist GELB!':'Irgendein gelbes Ding. Mit Schild obendrauf. Kann ich gerade nicht gebrauchen.',use:()=>RAEUME.strasse.taxi(),open:()=>RAEUME.strasse.taxi()},
  {id:'sonne',n:'Sonnenuntergang',r:[540,40,140,76],at:[600,350],d:'look',look:'Schön. Hinter dem Horizont sitzt Lorenzo und schwitzt.'}
 ],
 async taxi(){const f=F();
  if(!f.auto)return D(`toni: Taxi?
    chris: Nein danke, ich habe ein Auto.
    toni: Das mit der Kralle?
    chris: Das ist eine Sonderausstattung.`);
  if(!f.bahn)return D(`toni: Taxi?
    chris: Taxi kostet Geld. Die Bahn kostet nur Nerven. Und davon habe ich noch zwei.`);
  if(has('kaffee'))return RAEUME.strasse.kaffee();
  await D(`chris: Zum Flughafen! So schnell es geht!
   toni: Geht nicht. Ich habe Pause.
   chris: Wie lange?
   toni: Bis ich einen Kaffee hatte. Ohne Kaffee sehe ich alles doppelt.
   chris: Und mit Kaffee?
   toni: Auch. Aber dann ist es mir egal.
   chris: Am Bahnhof steht ein Automat ...`)},
 async kaffee(){const f=F();if(!f.idee)return D(`ich: Warum sollte ich einem Fremden Kaffee schenken?`);
  drop('kaffee');sfx('schluck');await D(`toni: Ist das ... Bahnhofskaffee?
   chris: Leider ja.
   toni: *schlürf* ... Schmeckt wie Abschied. Herrlich! Einsteigen!
   chris: Was kostet das eigentlich?
   toni: Ich lasse einfach die Uhr laufen. Zahlst du später.
   chris: Was kann da schon passieren?`);await ch(4)}
},
bahnhof:{musik:2,walk:[50,930,344,390],
 cast:S=>[{id:'schaffner',x:706,y:344,dir:-1}],
 async enter(){const f=F();if(f.bahn)return;
  await D(`chris: Da ist er! Der Flughafen-Express! WARTEN SIE!
   schaffner: Zurückbleiben, bitte!`);
  document.querySelector('#zug')?.classList.add('ab');sfx('zug');walk('chris',480,356);await wait(1700);f.zugweg=1;f.bahn=1;redraw();
  await D(`chris: Der ist ja PÜNKTLICH abgefahren!
   schaffner: Ja. Wir sind alle noch ganz erschüttert.
   chris: Wann kommt der nächste?
   schaffner: Dienstag.
   chris: Welcher Dienstag?
   schaffner: Sie stellen Fragen!`)},
 hs:[
  {id:'weg',n:'Zur Straße',r:[8,88,96,212],at:[60,348],dir:-1,d:'use',exit:1,use:()=>go('strasse',566,350,1)},
  {id:'automat',n:'Kaffeeautomat',r:[122,110,112,200],at:[190,350],d:'look',look:'"Kaffee, 1 Euro." Auswahl: schwarz, sehr schwarz und "Suppe".',talk:'Einen Cappuccino, bitte. ... Er tut so, als hätte er nichts gehört.',use:S=>has('muenze')?RAEUME.bahnhof.hs[1].items.muenze():D(`ich: Kostet einen Euro. Ich habe null Euro. Vielleicht liegt noch etwas im Auto.`),
   items:{muenze:async()=>{if(!F().idee)return D(`ich: Für mich? Ich bin schon nervös genug. Ich spare den Euro lieber.`);
      drop('muenze');sfx('kasse');await wait(500);await D(`ich: Er rattert ... er gurgelt ... er WEINT ...`);sfx('plopp');give('kaffee');await D(`ich: Ein Kaffee! Oder die Suppe. Man soll nicht zu genau hinsehen.`)},karte:'Kartenzahlung? Der Automat lacht mich aus. In Dampfstößen.'}},
  {id:'plan',n:'Fahrplan',r:[334,110,100,128],at:[384,350],d:'look',look:['Laut Fahrplan ist der Fahrplan ungültig.','Unten steht: "Diese Zeiten sind nur ein Vorschlag."']},
  {id:'uhr',n:'Bahnhofsuhr',r:[586,58,68,68],at:[620,350],d:'look',look:'Die Uhr geht zwölf Minuten nach. Damit ist sie das Pünktlichste hier. Bis gerade eben.'},
  {id:'gleis',n:'Gleis',r:[260,244,690,44],at:[520,348],d:'look',look:'Leere Gleise. Ein Bild wie mein Kontostand.',use:'Zu Fuß über die Schienen? Mama hat gesagt: nie. Und die Schwellen sind unrhythmisch.'},
  {a:'schaffner',at:[640,354],dir:1,d:'talk',look:'Der Schaffner. Er trägt die Mütze wie eine Entschuldigung.',
   async talk(){for(;;){const a=await choose([['Gibt es keinen anderen Zug?',0],['Fährt vielleicht ein Bus?',1],['Haben Sie 812 Euro 50 für mich?',2],['Schönen Tag noch.',3]]);
    if(a==0)await D(`schaffner: Doch. Aber der fährt woanders ab, woanders hin und gestern.`);
    if(a==1)await D(`schaffner: Schienenersatzverkehr! Der Bus steckt allerdings hinter einem Zug fest.`);
    if(a==2)await D(`schaffner: Wenn ich 812 Euro 50 hätte, würde ich Taxi fahren.
      chris: Taxi ... Taxi ... da klingelt was. Nein, ist weg.`);
    if(a==3)return D(`schaffner: Den gab es zuletzt 1998.`)}}}
 ]},

/* ================= 4. FLUGHAFEN ================= */
terminal:{musik:3,walk:[40,920,346,390],
 cast:S=>S.ch==6?[{id:'udo',x:52,y:344,dir:1},{id:'rudi',x:148,y:344,dir:-1}]:[],
 async enter(){const f=F(),S=S_();
  if(S.ch==4&&!f.i1){await card(4);put('rudi',360,352,-1);put('udo',430,346,-1);walk('rudi',215,352);await walk('udo',275,346);
   await D(`rudi: Halt! Sind Sie Chris?
    chris: Kommt darauf an, wer fragt.
    udo: Wir. Rudi und Udo, Sicherheitsdienst. Herzlich willkommen am Flughafen!
    rudi: Wir hätten einen roten Teppich, aber der hatte kein Visum.
    chris: Ich will zu Lorenzo.
    udo: Der mit dem Gepäckwagen? Mein Beileid.
    rudi: Folgen Sie uns. Und bitte im Gleichschritt, sonst wird Udo traurig.`);f.i1=1;await go('gang',90,350,1);return}
  if(S.ch==6&&!f.i2){f.i2=1;await D(`lorenzo: Da ist der Ausgang! Ich sehe Taxis! Ich sehe Freiheit!
    udo: Halt!
    chris: Ihr schon wieder.
    rudi: Zwei Männer verlassen einen Flughafen ganz ohne Gepäck? VERDÄCHTIG.
    udo: Hier kommt nur raus, wer einen Koffer auf einem Gepäckwagen schiebt. Neue Vorschrift. Seit 2009.
    lorenzo: Oh nein. Nicht schon wieder ein Gepäckwagen.`)}},
 hs:[
  {id:'ausgang',n:S=>S.ch==6?'Ausgang':'Eingang',r:[12,40,136,262],at:S=>S.ch==6?[215,356]:[90,348],dir:-1,d:'use',exit:1,look:'Glastüren. Dahinter: Taxis, Frischluft, Bier.',
   use:()=>S_().ch==6?RAEUME.terminal.raus():D(`ich: Ohne Lorenzo gehe ich nicht. Allein trinken ist traurig. Zumindest vor acht.`)},
  {id:'shops',n:'Zu den Shops',r:[184,110,112,192],at:[240,350],dir:-1,d:'use',exit:1,use:()=>go('shops',890,350,-1)},
  {id:'tafel',n:'Anzeigetafel',r:[318,28,254,124],at:[445,360],d:'look',look:['Rom: gelandet. Mallorca, Flug CB 3712: Bierzeit.','Bielefeld: gibt es nicht. Monkey Bay: hinter dir!','... Da ist niemand hinter mir. Netter Trick.']},
  {id:'mikro',n:'Mikrofon',r:[408,190,50,66],at:[400,360],dir:1,d:'use',look:'Das Mikrofon der Information. Eingeschaltet, unbewacht, unwiderstehlich.',take:'Das gehört dem Flughafen. Ich leihe mir nur seine Macht.',use:()=>RAEUME.terminal.durchsage(),talk:()=>RAEUME.terminal.durchsage()},
  {id:'info',n:'Informationsschalter',r:[340,236,220,102],at:[450,360],d:'look',look:'Auf dem Schild steht: "Bin gleich zurück." Darunter liegt Staub.'},
  {id:'gepaeck',n:'Zur Gepäckausgabe',r:[588,110,104,192],at:[640,350],dir:1,d:'use',exit:1,use:()=>S_().ch==6?go('gepaeck',80,350,1):D(`ich: Ich habe kein Gepäck. Nur Ballast.`)},
  {id:'atm1',n:'Kaputter Geldautomat',r:[710,136,76,166],at:[748,350],d:'look',look:'"Kaputt." Daneben klebt ein Zettel: "Nächster Automat bei den Shops."',use:'Er ist kaputt. Wir verstehen uns.',items:{karte:'Er hat die Karte abgeleckt und zurückgegeben. Kaputt. Auf dem Zettel steht: "Nächster Automat bei den Shops."'}},
  {id:'sicher',n:'Zum Sicherheitsbereich',r:[804,46,144,256],at:[868,350],dir:1,d:'use',exit:1,use:()=>S_().ch==6?D(`lorenzo: Da rein? Freiwillig? Ich habe da drin Dinge gesehen. Hauptsächlich Griesgram.`):go('gang',85,350,1)},
  {a:'udo',if:S=>S.ch==6,at:[225,356],dir:-1,d:'talk',look:'Udo. Er ist so groß, weil er den Horizont bewachen muss.',talk:()=>RAEUME.terminal.wachen(),items:{wagen:()=>RAEUME.terminal.raus(),koffer:()=>RAEUME.terminal.raus()}},
  {a:'rudi',if:S=>S.ch==6,at:[235,356],dir:-1,d:'talk',look:'Rudi. Bewacht alles unterhalb von Udo.',talk:()=>RAEUME.terminal.wachen(),items:{wagen:()=>RAEUME.terminal.raus(),koffer:()=>RAEUME.terminal.raus()}},
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Der freieste Verbrecher, den ich kenne.',talk:()=>RAEUME.terminal.plausch()}
 ],
 plausch(){const l=[`lorenzo: Ich fasse nie wieder einen Gepäckwagen an.
   chris: Du wirst genau das in fünf Minuten tun.`,`lorenzo: Weißt du, was ich im Verhör vermisst habe?
   chris: Mich?
   lorenzo: Bier. Und dich. In dieser Reihenfolge.`,`chris: Wie bist du eigentlich an diese Haare gekommen?
   lorenzo: Du willst das nicht wissen. Der Mopp auch nicht.`];const f=F();f.pl=((f.pl??-1)+1)%3;return D(l[f.pl])},
 wachen:()=>has('wagen')&&has('koffer')?RAEUME.terminal.raus():D(`rudi: Koffer. Auf Gepäckwagen. Dann raus.
   udo: Die Gepäckausgabe ist da drüben. Immer dem Seufzen nach.`),
 async raus(){if(!(has('wagen')&&has('koffer')))return D(has('koffer')?`udo: Einen Koffer TRAGEN? Wie ein Tier? Wo ist der Wagen?`:has('wagen')?`rudi: Ein leerer Gepäckwagen. Wie traurig. Und wie verboten.`:`udo: Ohne Koffer auf Gepäckwagen kein Ausgang!`);
  await D(`rudi: Koffer: vorhanden. Wagen: quietscht. Alles normal.
   udo: Gute Reise! Und bitte den Gepäckwagen zurückbringen.
   lorenzo: Natürlich!
   chris: Selbstverständlich!`);drop('wagen');drop('koffer');F().wagenda=1;await go('vorfahrt',330,356,1)},
 async durchsage(){const f=F();
  if(!f.omaDa||f.omaWeg)return D(`ich: Achtung, Achtung! Der kleine Kevin möchte aus dem Bällebad abgeholt werden!
    ich: Kevin ist 43. Er weiß, was er getan hat.`);
  await D(`ich: Eine Durchsage könnte die alte Dame vom Geldautomaten weglocken ...`);
  const a=await choose([['"Bitte verlassen Sie den Geldautomaten."',0],['"Heizdecken zum halben Preis an der Gepäckausgabe!"',1],['"Hier spricht der Kapitän. Ich habe mich verfahren."',2]]);sfx('gong');await wait(900);
  if(a==0)await D(`durchsage: Bitte verlassen Sie den Geldautomaten.
    gerda: Mit mir nicht, junger Mann!`,{gerda:'Oma Gerda (von weitem)'});
  if(a==2)await D(`durchsage: Hier spricht der Kapitän. Ich habe mich verfahren.
    ich: Niemand hat reagiert. Offenbar ist das normal.`);
  if(a==1){f.omaWeg=1;await D(`durchsage: Heizdecken! Zum halben Preis! Nur heute an der Gepäckausgabe!
    gerda: AUS DEM WEG, ICH HABE EINEN ROLLATOR!`,{gerda:'Oma Gerda (von weitem)'});await D(`ich: Ich habe den Donner gehört. Der Automat dürfte frei sein.`)}}
},
gang:{musik:3,walk:S=>[50,S.ch==6?900:630,346,390],
 cast:S=>[{id:'sperling',x:S.ch==6?800:700,y:344,dir:-1}],
 async enter(){const f=F(),S=S_();
  if(S.ch==4&&!f.i2){put('rudi',150,350,1);put('udo',50,345,1);await D(`rudi: Hinter dieser Tür sitzt Ihr Freund. Ab hier übernimmt der Kollege Sperling.
    udo: Viel Glück. Er hat heute schon einen Yucca-Baum verhaftet.`);walk('rudi',-60,350);await walk('udo',-60,345);remove('rudi');remove('udo');await D(`sperling: Ausweis!`);f.i2=1}
  if(S.ch==6&&!f.i1){await card(6);await D(`sperling: Die Herren dürfen gehen. Mit Beleg! Ich bin gerührt.
    lorenzo: Wo geht es raus?
    sperling: Immer den Schildern nach.
    chris: Da hängen keine Schilder.
    sperling: Dann immer der Hoffnung nach.`);f.i1=1}},
 hs:[
  {id:'zurueck',n:'Zum Terminal',r:[26,90,90,212],at:[75,350],dir:-1,d:'use',exit:1,use:()=>go('terminal',868,352,-1)},
  {id:'monat',n:'Mitarbeiter des Monats',r:[156,94,110,94],at:[210,352],d:'look',look:'Mitarbeiter des Monats: niemand. Zum 63. Mal in Folge.'},
  {id:'leser',n:'Kartenlesegerät',r:[446,184,50,48],at:[470,354],d:'look',look:S=>S.f.lesertot?'Es raucht noch ein wenig. Ruhe in Frieden.':'Ein Kartenlesegerät. Auf dem Display steht "Bitte nicht".',
   use:()=>has('karte')&&S_().ch==4?RAEUME.gang.zahl():D(`ich: Ich habe es schon genug gequält.`),items:{karte:()=>RAEUME.gang.zahl(),geld:'Fünfer in den Kartenschlitz? Das machen nur Lorenzo und meine Tante.'}},
  {id:'kasse',n:'Kasse',r:[340,86,196,160],at:[430,354],d:'look',look:'"Kasse zu." Die ehrlichste Behörde des Landes.'},
  {id:'pflanze',n:'Yucca-Palme',r:[832,196,90,140],at:S=>[S.ch==6?870:620,352],d:'look',look:'Sie trägt eine winzige Handschelle.',talk:'Wie lange haben sie dir gegeben?'},
  {id:'tuer',n:'Tür zum Verhörzimmer',r:[646,34,142,268],at:[628,352],dir:1,d:'use',exit:1,use:()=>S_().ch==6?D(`lorenzo: Nein. Nein, nein, nein. Falsche Richtung.`):RAEUME.gang.sperling()},
  {a:'sperling',at:S=>[S.ch==6?730:622,354],dir:1,d:'talk',look:'Beamter Sperling. Er versperrt den Weg mit der Hingabe eines Balkens.',talk:()=>RAEUME.gang.sperling(),
   items:{ausweis:()=>RAEUME.gang.nein(),duftbaum:()=>D(`sperling: Ein Duftbaum ist kein Ausweisdokument. Auch wenn er mehr Persönlichkeit hat.`),
    duftausweis:()=>RAEUME.gang.ausweisen(),karte:()=>D(F().id?`sperling: Karte? Bitte ans Lesegerät da drüben.`:`sperling: Eine Bankkarte beweist nur, dass Sie Schulden haben. Ausweis!`),geld:()=>RAEUME.gang.durch(),quittung:()=>D(`sperling: Ein prachtvoller Stempel. Darf ich mal riechen? ... Hefeweizen.`)}},
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Endlich wieder vereint.',talk:()=>RAEUME.terminal.plausch()}
 ],
 nein:()=>D(`chris: Hier ist mein Aus... nein. NEIN!
   chris: Das Foto! Das Kuhkostüm! Das zeige ich niemandem!
   chris: Ich müsste das Foto irgendwie überkleben.`),
 async sperling(){const f=F();if(S_().ch==6)return D(`sperling: Gehen Sie nur. Alle gehen immer.`);
  if(has('geld'))return RAEUME.gang.durch();
  if(f.id)return D(f.lesertot?`sperling: Nur bar. Der nächste Geldautomat ist im Terminal. Oder bei den Shops. Oder in Ihrem Herzen.`:`sperling: 812 Euro 50. Karte bitte ans Lesegerät.`);
  if(has('duftausweis')){await D(`sperling: Ausweis!`);return RAEUME.gang.ausweisen()}
  await D(`sperling: Ohne Ausweis kommt hier keiner durch.`);
  for(;;){const a=await choose([['Ich möchte mich nicht ausweisen.','w'],['Ich BIN mein eigener Ausweis!','b'],['Hinter Ihnen! Ein dreiköpfiger Dienstvorschriftenaffe!','a'],['Ich komme wieder.','x']]);
   if(a=='w')await D(`sperling: Warum nicht?
     chris: Wegen des Fotos. Es ist ... privat.
     sperling: So schlimm?
     chris: Es enthält ein Euter.
     sperling: Mich interessiert nur, DASS Sie einen Ausweis haben. Das Foto schaue ich mir aber trotzdem an. Gründlich.`);
   if(a=='b')await D(`sperling: Dann müsste ich Sie laminieren.`);
   if(a=='a')await D(`sperling: Der heißt Detlef und arbeitet in der Buchhaltung.`);
   if(a=='x')return D(`sperling: Das hat der Yucca-Baum auch gesagt.`)}},
 async ausweisen(){const f=F();if(f.id)return D(`sperling: Den kenne ich schon. Ich habe heute noch Kopfschmerzen davon.`);f.id=1;
  await D(`sperling: Auf Ihrem Foto klebt ein Duftbaum.
   chris: Das bin ich. Ich habe viel Zeit an der frischen Luft verbracht.
   sperling: *schnüffel* ... Neuwagen ...
   sperling: Mein erster Dienstwagen roch so. 1996. Wir waren glücklich.
   sperling: Gut, der Ausweis gilt! Aber rein darf nur, wer Lorenzos Schulden zahlt. 812 Euro 50.
   chris: Mit Karte?
   sperling: Selbstverständlich, wir sind ein modernes Land! Das Lesegerät steht da drüben.`)},
 async zahl(){const f=F();if(!f.id)return D(`sperling: Moment! Erst ausweisen, dann ausgeben!`);if(f.lesertot)return D(`ich: Es ist tot. Ich will nicht auch noch seine Familie treffen.`);
  sfx('tasten');await wait(600);await D(`ich: Karte rein ...`);f.lesertot=1;redraw();sfx('alarm');await D(`ich: "Bitte warten." ... "Bitte weiter warten." ... "Bitte Feuerlöscher holen."
   sperling: Ach ja. Das Lesegerät ist kaputt.
   chris: Seit wann?
   sperling: Seit wir ein modernes Land sind. Nur Barzahlung!
   chris: Und wo ist ein Geldautomat?
   sperling: Irgendwo im Flughafen. Folgen Sie den Flüchen.`)},
 async durch(){await D(`sperling: 812 Euro 50 in bar? In FÜNFERN?
   chris: Der Automat hatte eine Meinung.
   sperling: Treten Sie ein. Aber Vorsicht: Kommissar Griesgram ist da drin. Und er hat heute noch niemanden angeschrien.
   griesgram: DAS HABE ICH GEHÖRT!`,{griesgram:'Stimme hinter der Tür'});await ch(5)}
},
shops:{musik:3,walk:[60,920,344,390],
 cast:S=>S.f.omaWeg?[]:[{id:'gerda',x:676,y:342,dir:1}],
 async enter(){const f=F();if(f.omaWeg||f.omaDa||S_().ch!=4)return;f.omaDa=1;await D(`chris: Ein Geldautomat! Und nur eine einzige Person davor!
   gerda: So. Als Erstes hebe ich fünf Cent ab.
   chris: Oh nein.`)},
 hs:[
  {id:'zurueck',n:'Zum Terminal',r:[838,96,118,204],at:[900,350],dir:1,d:'use',exit:1,use:()=>go('terminal',240,352,1)},
  {id:'regal',n:'Duty-free-Regal',r:[38,80,300,220],at:[190,352],d:'look',look:'Parfüm "Eau de Verspätung", Schnaps "Alter Zöllner" und eine Toblerone in der Größe eines Kanus.',take:'Steuerfrei ist nicht dasselbe wie kostenlos. Das habe ich 2016 gelernt.'},
  {id:'kugeln',n:'Schneekugeln',r:[396,146,170,154],at:[480,352],d:'look',look:'Schneekugeln vom Flughafen. Man schüttelt sie, und winzige Koffer gehen verloren.',take:'Zwölf Euro! Für zwölf Euro kaufe ich mir ein echtes schlechtes Wetter.'},
  {a:'gerda',at:[590,354],dir:1,d:'talk',look:'Oma Gerda. Sie bedient den Automaten wie eine Kirchenorgel. Mit allen Registern.',take:'Sie hat eine Handtasche. Ich lege mich nicht mit Handtaschen an.',
   async talk(){for(;;){const a=await choose([['Entschuldigung, dauert es noch lange?',0],['Kann ich Ihnen helfen?',1],['Was suchen Sie denn am Flughafen?',2],['Ich warte.',3]]);
    if(a==0)await D(`gerda: Nur noch einhundertneununddreißigmal fünf Cent, Schätzchen.`);
    if(a==1)await D(`gerda: Das hat der letzte junge Mann auch gesagt. Er liegt noch hinter dem Regal.`);
    if(a==2)await D(`gerda: Schnäppchen! Vor allem Heizdecken. Für Heizdecken würde ich über Leichen gehen.
      gerda: Aber das muss schon offiziell durchgesagt werden, sonst glaube ich das nicht.
      chris: Offiziell durchgesagt. Verstehe.`);
    if(a==3)return D(`gerda: Braver Junge. So. Zweite Buchung ...`)}}},
  {id:'atm',n:'Geldautomat',r:[624,68,124,234],at:[684,352],d:'use',look:'Ein funktionierender Geldautomat! Ich hätte nie gedacht, dass ich mal eine Maschine küssen will.',use:()=>RAEUME.shops.atm(),items:{karte:()=>RAEUME.shops.atm()}}
 ],
 async atm(){const f=F();if(S_().ch!=4||has('geld'))return D(`ich: Leer. Ich habe ihm alles genommen. Vor allem die Fünfer.`);
  if(!f.omaWeg)return D(`gerda: Hinten anstellen!
    chris: Hinter Ihnen ist niemand außer mir.
    gerda: Dann stehen Sie ja schon richtig.
    chris: Ich muss sie irgendwie weglocken.`);
  if(!f.lesertot)return D(`ich: Geld kann man immer gebrauchen. Aber erst will ich wissen, wofür.`);
  await D(`ich: Karte rein. Und die PIN? Auf der Karte klebt ein Zettel: "PIN = Flugnummer nach Mallorca".`);
  const a=await choose([['1234','x'],['3712','ok'],['0042','rom'],['1990','affe'],['Ich schaue noch mal nach.','weg']]);
  if(a=='weg')return D(`ich: Die Flüge stehen auf der Anzeigetafel im Terminal.`);
  sfx('tasten');await wait(600);
  if(a!='ok')return D(a=='x'?`ich: "Falsch. Aber danke für den Lacher", steht da.`:a=='rom'?`ich: Falsch. Alle Wege führen nach Rom, aber nicht an mein Geld.`:`ich: Falsch. Das war ein guter Jahrgang, aber nicht für meine PIN.`);
  sfx('kasse');await D(`ich: Richtig! Betrag: 812 Euro 50.
   ich: "Dieser Automat gibt heute nur Fünfer aus."`);await wait(600);sfx('kasse');give('geld');
  await D(`ich: Einhundertzweiundsechzig Fünfer. Und ein HALBER.
   ich: Mein Dispo hat gerade aufgeschrien. Zurück zu Sperling!`)}
},

/* ================= 6. RAUS HIER ================= */
gepaeck:{musik:3,walk:[50,920,346,390],
 cast:S=>[{id:'gerda',x:180,y:346,dir:1}],
 async enter(){const f=F();if(f.i3)return;f.i3=1;await D(`gerda: Junger Mann! Hier gibt es überhaupt keine Heizdecken!
   chris: Ausverkauft?
   gerda: Seit einer Stunde stehe ich hier und warte!
   lorenzo: Wer ist das?
   chris: Mein schlechtes Gewissen.`)},
 hs:[
  {id:'zurueck',n:'Zum Terminal',r:[26,90,90,212],at:[75,352],dir:-1,d:'use',exit:1,use:()=>go('terminal',640,352,-1)},
  {id:'koffer',n:'Einsamer Koffer',if:S=>!S.f.koffer,r:[422,198,90,68],at:[466,352],d:'look',look:'Ein Koffer, den niemand abholt. Er dreht seit Jahren seine Runden. Wir nehmen ihn auf.',open:'Er ist voller einzelner Socken. HIER landen die also!',use:S=>RAEUME.gepaeck.hs[1].take(),
   async take(){F().koffer=1;sfx('plopp');give('koffer');redraw();await D(`chris: Hab ihn!
     lorenzo: Ist das nicht Diebstahl?
     chris: Es ist eine Adoption.`)}},
  {id:'band',n:'Gepäckband',r:[226,232,514,100],at:[466,352],d:'look',look:'Das Band dreht sich im Kreis. Wie die Gespräche mit Beamten.',use:'Mitfahren? Verlockend. Beim letzten Mal bin ich in Oslo gelandet.'},
  {id:'wagen',n:'Gepäckwagen',r:[752,220,166,116],at:[730,354],dir:1,d:'look',look:'Eine Reihe Gepäckwagen, angekettet. Pfand: ein Euro. Der vorderste trägt die Nummer 48.',
   take:()=>RAEUME.gepaeck.wagen(),use:()=>RAEUME.gepaeck.wagen(),open:()=>RAEUME.gepaeck.wagen(),talk:()=>D(`lorenzo: Kanntest du die Nummer 47?
     chris: Lorenzo, bitte.
     lorenzo: Er hat gequietscht. Ich glaube, er erinnert sich.`),items:{muenze:()=>RAEUME.gepaeck.wagen(),karte:'Kein Kartenschlitz. Nur ein Münzschlitz und ein höhnisches Grinsen.'}},
  {a:'gerda',at:[262,356],dir:-1,d:'talk',look:'Oma Gerda. Ohne Heizdecke, aber mit viel Wärme im Blick. Der Zorn, nehme ich an.',
   async talk(){const f=F();if(f.gerdaOk)return D(`gerda: Günther und ich haben uns viel zu erzählen. *seufz*`);
    await D(`chris: Hätten Sie vielleicht einen Euro für uns?
     gerda: Ich habe einen Euro. Einhundertneununddreißigmal fünf Cent und einen Euro. Aber den gebe ich nur für etwas mit Gefühl.
     gerda: Mein verstorbener Günther hatte so einen herrlichen grauen Vokuhila ...
     gerda: Ach, wenn ich nur etwas hätte, das mich an ihn erinnert!
     lorenzo: Warum gucken mich jetzt alle an?`)},
   items:{peruecke:async()=>{drop('peruecke');F().gerdaOk=1;F().ohnehaar=1;sfx('plopp');redraw();await D(`chris: Für Sie. Struppig, grau und mit Zitrusnote.
      gerda: GÜNTHER! Genau so hat er gerochen! Er war Hausmeister!
      gerda: Hier, mein Junge. Ein Euro. Und kauft euch was Warmes.`);give('muenze');await D(`lorenzo: Mein Kopf fühlt sich nackt an.`)},
     quittung:()=>D(`gerda: Bierdeckel habe ich genug, Schätzchen.`),duftausweis:()=>D(`gerda: Oh, ein Bäumchen! Was ist denn da drunter?
      chris: NICHTS!`)}},
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Lorenzo hält Sicherheitsabstand zu den Gepäckwagen.',talk:()=>RAEUME.terminal.plausch()}
 ],
 async wagen(){const f=F();if(f.wagen)return D(`lorenzo: EINER reicht. Glaub mir.`);if(!has('muenze'))return D(`ich: Die sind angekettet. Ein Euro Pfand. Und ich habe keinen Euro mehr.
    lorenzo: Frag doch die nette Dame da drüben.
    chris: Die, die uns mit Blicken tötet?`);
  drop('muenze');sfx('kasse');f.wagen=1;give('wagen');redraw();await D(`chris: So. Ein Gepäckwagen.
   lorenzo: Mir wird schlecht. Was, wenn wir vergessen, ihn zurückzubringen?
   chris: Lorenzo. Wer wäre denn SO dumm?`)}
},
vorfahrt:{musik:2,walk:[60,900,346,390],
 cast:S=>[{id:'toni',x:812,y:346,dir:-1}],
 async enter(){await D(`lorenzo: FRISCHE LUFT! Kerosin! Zigarettenrauch! Herrlich!
   toni: Da seid ihr ja! Ich habe gewartet.
   chris: Die ganze Zeit? Mit laufender Uhr?
   toni: Selbstverständlich. Macht 340 Euro.`);
  for(let i=0;i<3;i++){const a=await choose([['Wir haben nur einen gestempelten Bierdeckel.',0],['Schicken Sie die Rechnung an Kommissar Griesgram.',1],['Kommen Sie mit in die Kneipe. Lorenzo zahlt.',2]].slice(i==2?2:0));
   if(a==0)await D(`toni: Hübsch. Aber mein Tank läuft nicht mit Pappe.`);
   if(a==1){await D(`toni: DER Griesgram? Der schuldet mir noch dreizehn Fahrten! ... Aber das mache ich nicht. Der heult immer so.`)}
   if(a==2){await D(`toni: Kneipe? Ich trinke aber nur Apfelschorle. Ich fahre.
     chris: Umso besser. Dann kommen wir auch wieder nach Hause.
     toni: Abgemacht! Einsteigen!`);break}}
  await D(`lorenzo: Chris? Was ist mit dem Gepäckwagen?
   chris: Lass ihn einfach da stehen. Den bringt schon jemand zurück.`);await wait(900);
  await D(`lorenzo: Irgendwie habe ich ein Déjà-vu.`);walk('lorenzo',640,350);await walk('chris',600,350);sfx('auto');await ch(7)},
 hs:[{id:'taxi',n:'Taxi',r:[520,210,250,136],at:[600,352],d:'use',use:()=>RAEUME.vorfahrt.enter()}]
},

/* ================= 7. KNEIPE ================= */
kneipe:{musik:4,walk:[60,920,350,392],
 cast:S=>[{id:'wirtin',x:420,y:322,dir:1},{id:'toni',x:790,y:356,dir:-1}],
 async enter(){const f=F();if(f.i1)return;await card(7);await D(`wirtin: Lorenzo! Chris! Ihr seht furchtbar aus. Das Übliche?
   lorenzo: Moni, wir hatten einen sehr langen Tag.
   chris: Und ein sehr großes Bedürfnis.
   wirtin: Also zwei Bier.
   lorenzo: Für den Anfang.
   toni: Für mich eine Apfelschorle!`);f.i1=1;f.runden=0},
 hs:[
  {id:'bier',n:'Bier',r:[452,166,140,60],at:[540,356],dir:-1,d:'use',look:'Goldgelb, mit Schaumkrone. Das einzige Gold, das mich je verstanden hat.',take:()=>RAEUME.kneipe.runde(),use:()=>RAEUME.kneipe.runde(),talk:'Hallo, mein Freund. Lange nicht gesehen.'},
  {id:'dart',n:'Dartscheibe',r:[158,86,94,96],at:[204,358],d:'use',look:'In der Mitte steckt ein Pfeil. Er steckt da seit der Wiedervereinigung.',use:S=>D((S.f.runden||0)<3?`ich: Ein Wurf ... Treffer! In der Wand. Aber mit Gefühl.`:`ich: Ich nehme die mittlere der drei Scheiben ...
    wirtin: Chris, das ist mein Gesicht.`)},
  {id:'tv',n:'Fernseher',r:[710,56,118,82],at:[730,372],d:'look',look:()=>D(`tv: ... und nun zum Wetter: Es wird morgen wieder ein Wetter geben ...
    ich: Endlich mal gute Nachrichten.`)},
  {id:'jukebox',n:'Jukebox',r:[850,120,100,182],at:[880,360],d:'use',look:'Sie hat nur ein einziges Lied. Aber das auf 80 Platten.',use:()=>{Spiel.musik((Spiel.mus+1)%5);return D(`ich: Ah, mein Lieblingslied! Glaube ich.`)}},
  {id:'raus',n:'Tür',r:[26,90,90,212],at:[80,358],dir:-1,d:'look',exit:1,look:'Der Ausgang. Den brauchen wir erst mal nicht.',use:()=>D(`ich: Gehen? JETZT? Da steht doch noch Bier!`)},
  {a:'wirtin',at:[440,356],dir:-1,d:'talk',look:'Moni. Sie hat schon alles gesehen. Zweimal, wenn wir da waren.',
   talk:()=>D(`chris: Moni, kann man bei dir mit Bierdeckel zahlen?
     wirtin: Schätzchen, bei mir zahlt man NUR mit Bierdeckel. Trinkt aus!`),items:{quittung:()=>D(`wirtin: "Bezahlt"? Netter Versuch. Der Deckel gilt nur für Behörden.`)}},
  {a:'toni',at:[720,364],dir:1,d:'talk',look:'Toni nippt an seiner Apfelschorle. Ein Mann mit Verantwortung.',talk:()=>D(`toni: Die Uhr läuft übrigens immer noch.
     chris: Wir wissen es zu schätzen.`)},
  {a:'lorenzo',at:null,d:'talk',look:'Mein bester Freund. Vorbestraft, aber herzlich.',talk:()=>D((F().runden||0)<3?`chris: War es das wert?
     lorenzo: Frag mich nach dem nächsten Bier.`:`lorenzo: Chris ... du bissst mein bessster Gepäckwagen.
     chris: Dasss isss das Schönsste, was je ein Mensch zu mir gesagt hat.`)}
 ],
 async runde(){const f=F();f.runden=(f.runden||0)+1;const n=f.runden;sfx('prost');Spiel.schwips(n);redraw();await wait(500);
  if(n==1)return D(`lorenzo: Auf die Freiheit!
    chris: Auf 162 Fünfer!
    lorenzo: Und einen halben!
    wirtin: Noch zwei?`);
  if(n==2)return D(`chris: Auf Frau Stempel!
    lorenzo: Auf den Mann mit der Salzstange! Möge er nie aufwachen!
    chris: Das klingt falsch.
    lorenzo: Es war lieb gemeint!`);
  if(n==3)return D(`lorenzo: Auf Chrisss! Der mich gerettet hat!
    chris: Mit nichtsss als einem Duftbaum und meinem guten Aussehen!
    lorenzo: Also mit einem Duftbaum.`);
  if(n==4)return D(`chris: Ich liebe diesssen Bierdeckel.
    lorenzo: Ich liebe diesssen Tresen.
    wirtin: Der Tresen hat einen Freund, Lorenzo.
    toni: Ich sage nur: Die Uhr läuft.`);
  f.ende=1;redraw();
  await D(`lorenzo: Nie wieder ... nie wieder leihe ich mir einen Gepäckwagen ...
   chris: Prossst!
   tv: Wir unterbrechen für eine Eilmeldung. Am Flughafen wurde ein HERRENLOSER GEPÄCKWAGEN entdeckt.`);await wait(900);
  await D(`lorenzo: Chris.
   chris: Lorenzo.
   tv: Die Polizei sucht zwei Männer. Einer von ihnen riecht nach Neuwagen.`);
  sfx('alarm');put('griesgram',-40,356,1);await walk('griesgram',88,356);
  await D(`griesgram: WEM GEHÖRT DIE NUMMER 48?!`);await wait(1000);
  await D(`lorenzo: Moni? Hast du einen Hinterausgang?
   wirtin: Durchs Klo, dann links.
   lorenzo: Links. Natürlich. Es ist immer links.`);
  walk('lorenzo',1010,360);await walk('chris',1020,366);await Spiel.abspann()}
}
};

/* ---------- Ziel und Tipps je Spielstand ---------- */
function tipp(S){const f=S.f,h=i=>S.inv.includes(i);
 switch(S.ch){
 case 1: if(!f.i2)return ['Durch die Passkontrolle kommen','Rechts im Gate geht es zur Passkontrolle. Frau Stempel weiß, was fehlt.'];
  if(!f.haaran){ if(h('peruecke'))return ['Dem Passfoto ähnlich sehen','Benutze die Mopp-Perücke mit Lorenzo selbst.'];
   if(!f.haarfrage)return ['Durch die Passkontrolle kommen','Rede mit Frau Stempel, auch über deinen Kopf.'];
   if(!h('kaugummi'))return ['Einen Vokuhila auftreiben','Etwas Haariges und etwas Klebriges. Unter den Wartesitzen im Gate klebt ein rosa Klumpen: Nimm ihn.'];
   if(!h('franse'))return ['Einen Vokuhila auftreiben','Der Wischmopp am Putzwagen im Gate hat graue Fransen. Nimm eine.'];
   return ['Einen Vokuhila basteln','Benutze den Kaugummi mit der Mopp-Franse.']}
  if(h('formularvoll'))return ['Den Stempel bekommen','Gib Frau Stempel das ausgefüllte Formular.'];
  if(!h('formular'))return ['Ein Formular besorgen','Der Formularständer steht links in der Passkontrolle.'];
  if(!h('stift'))return ['Einen Stift finden','Der schlafende Passagier im Gate hält einen fest. Gib ihm dafür die Salzstange in die Hand.'];
  return ['Das Formular ausfüllen','Benutze den Kugelschreiber mit dem Formular.'];
 case 2: if(!f.gut)return ['Chris anrufen','Rede mit Griesgram. Der gute Bulle in ihm braucht Mitgefühl.'];
  if(!f.nummer)return ['Chris anrufen','Halte den Bierdeckel an die Verhörlampe, dann siehst du die letzte Ziffer.'];
  return ['Chris anrufen','Benutze das Telefon an der Wand.'];
 case 3: if(!f.auto)return ['Zum Flughafen kommen','Chris will es erst mit seinem Auto versuchen.'];
  if(!f.bahn)return ['Zum Flughafen kommen','Dann eben mit der Bahn. Folge dem Schild zum Bahnhof.'];
  if(!f.idee)return ['Zum Flughafen kommen','Geh zurück zur Straße. Vielleicht kommt dort die Erleuchtung.'];
  if(h('kaffee'))return ['Das Taxi nehmen','Gib dem Taxifahrer den Kaffee.'];
  if(!f.offen)return ['Kaffee für den Taxifahrer','Öffne dein Auto. Im Handschuhfach liegt Kleingeld.'];
  return ['Kaffee für den Taxifahrer','Benutze die Münze mit dem Kaffeeautomaten am Bahnhof.'];
 case 4: if(!f.id)return ['Zu Lorenzo gelangen',h('duftausweis')?'Gib Beamten Sperling den überklebten Ausweis.':'Das Foto muss weg. Benutze den Duftbaum mit dem Personalausweis.'];
  if(!f.lesertot)return ['Lorenzos Schulden bezahlen','Benutze die Bankkarte mit dem Kartenlesegerät.'];
  if(h('geld'))return ['Lorenzos Schulden bezahlen','Bring Sperling das Geld.'];
  if(!f.omaDa)return ['Einen Geldautomaten finden','Der Automat im Terminal ist kaputt. Geh vom Terminal zu den Shops.'];
  if(!f.omaWeg)return ['Oma Gerda weglocken','Oma Gerda liebt Heizdecken. Am Informationsschalter im Terminal steht ein Mikrofon.'];
  return ['812,50 € abheben','Die PIN ist die Flugnummer nach Mallorca. Sie steht auf der Anzeigetafel im Terminal.'];
 case 5: if(!f.duell)return ['An Griesgram vorbeikommen','Rede mit Griesgram. Die richtige Antwort greift ein Wort aus seiner Beleidigung auf.'];
  if(!f.bezahlt)return ['Bezahlen','Gib Griesgram das Geld.'];
  if(!f.uebergabe)return ['Einen Beleg bekommen','Rede mit Lorenzo. Seine Taschen sind nie ganz leer.'];
  if(!f.tinte)return ['Einen Beleg bekommen','Benutze den Kugelschreiber mit dem Stempelkissen.'];
  return ['Einen Beleg bekommen','Gib Griesgram den Bierdeckel zum Stempeln.'];
 case 6: if(!f.i2)return ['Aus dem Flughafen kommen','Links geht es zurück ins Terminal.'];
  if(!f.koffer)return ['Koffer und Gepäckwagen besorgen','In der Gepäckausgabe dreht ein Koffer einsam seine Runden. Nimm ihn.'];
  if(!f.wagen)return ['Koffer und Gepäckwagen besorgen',h('muenze')?'Benutze den Euro mit den Gepäckwagen.':'Oma Gerda hat einen Euro. Sie vermisst Günthers grauen Vokuhila.'];
  return ['Aus dem Flughafen kommen','Zeig Rudi und Udo am Ausgang im Terminal Koffer und Wagen.'];
 default: return ['Viel Bier trinken','Benutze das Bier. Mehrmals.'];
 }}
/* Gegenstand mit sich selbst benutzen */
const SELBST={
 peruecke:async()=>{if(S_().ch!=1)return D(`ich: Die hebe ich auf. Wer weiß, wer noch Haare braucht.`);F().haaran=1;sfx('plopp');redraw();await D(`ich: Ankleben, andrücken, nach hinten auskämmen ...
   ich: Ich sehe aus wie mein Passfoto. Es ist lange her, dass mir das jemand als Kompliment sagen konnte.`)},
 salzstange:'Essen? Ich hebe sie für schlechte Zeiten auf. Also für in zehn Minuten.',
 kaffee:'Ich trinke das nicht. Ich habe noch Pläne für heute.',
 kaugummi:'In den Mund? NEIN. In die Haare? Auch nein.',
 duftbaum:'Ich rieche jetzt schon wie ein Neuwagen. Mit 200.000 Kilometern.'
};
