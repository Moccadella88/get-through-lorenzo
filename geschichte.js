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
 {t:'Wie Chris zum Flughafen kam',s:{scene:'kneipe',ctrl:'chris',inv:[],pos:{x:600,y:362,dir:-1},f:{}}},
 {t:'Bitte weisen Sie sich aus',s:{scene:'vorfahrt',ctrl:'chris',inv:['ausweis','karte','duftbaum'],pos:{x:660,y:358,dir:-1},f:{}}},
 {t:'Der gemeine Polizist',s:{scene:'verhoer',ctrl:'chris',inv:['duftausweis','karte','geld'],pos:{x:850,y:350,dir:-1},f:{}}},
 {t:'Nichts wie raus',s:{scene:'gang',ctrl:'chris',inv:['karte','quittung','peruecke'],pos:{x:640,y:355,dir:-1},f:{duo:1}}},
 {t:'Viel Bier',s:{scene:'kneipe',ctrl:'chris',inv:['quittung'],pos:{x:200,y:362,dir:1},f:{duo:1}}}
];
/* Eine Story bündelt mehrere Kapitel (von, bis). Neue Storys hier anhängen. */
const STORYS=[{t:'Rugbytraining',von:26,bis:33},{t:'Chris & Lorenzo leben zusammen',von:8,bis:16},{t:'Chris und Miriams Hochzeit',von:17,bis:25},{t:'Lorenzo am Flughafen',von:1,bis:7}];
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
 'deckel+kreide':async()=>{drop('deckel');drop('kreide');sfx('stempel');give('nachricht');await D(`ich: "Lieber Rafa ... bin gleich zurück ... Flughafen, Polizei, Lorenzo ..."
   ich: "Fang schon mal an. Dein Chris." So. Klingt völlig normal.`)},
 'glas+muenze':'Ein Euro im Glas. Jetzt sehe ich aus wie ein Straßenmusiker ohne Musik.',
 'stift+taxizettel':'Wenn ICH unterschreibe, zahle auch ICH. Das wäre ein Anfängerfehler.',
 'amtsstempel+bierdeckel':'Walter ist trocken. Und Griesgram will unbedingt selbst stempeln. Lass ihm die Freude.',
 'anhaenger+wagen':'Den Wagen beschriften? Nein. Es geht um das, was DRAUFSITZT.',
 'fahrschein+quittung':'Zwei Dokumente, die Lorenzo zu einem freien Mann machen. Ich bin gerührt.',
 'keks+loeffel':'Kekse isst man ohne Löffel. Wir sind doch hier nicht im ... ach so. Doch.',
 'guertel+tuete':'Eine Handtasche! Modisch, aber hier nicht hilfreich.',
 'karte+muenze':'Der Euro ist alles, was die Karte noch zusammenhält. Emotional.',
 'pass+stift':'Urkundenfälschung? Ich soll dem Kleinen ein VORBILD sein. Hat Miriam gesagt.'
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
   lorenzo: Eine Woche Sonne. Und kein einziges WÄÄÄÄÄH. Ich habe geschlafen wie ein Baby. Also wie ein ANDERES Baby.
   lorenzo: Jetzt nur noch schnell durch die Passkontrolle, und dann ab in die Kneipe zu Chris. Er hat heute FREI bekommen. Von Miriam.
   lorenzo: Was soll da schon schiefgehen?`); await wait(700); await D(`lorenzo: Warum wird die Musik gerade so dramatisch?`); F().i1=1},
 hs:[
  {id:'flug',n:'Flugzeug',r:[26,90,90,210],at:[80,345],dir:-1,d:'look',exit:1,look:'Da drin war es eng, laut und es gab eine Salzstange. Ich vermisse es jetzt schon.',use:'Zurück? Der Pilot hat beim Abschied vor Freude geweint.'},
  {id:'tuete',n:'Spucktüte',if:S=>!S.f.tuete,r:[112,300,40,36],at:[150,350],dir:-1,d:'look',look:'Eine Spucktüte aus dem Flugzeug. Unbenutzt! Bei DIESEM Piloten ist das ein Sammlerstück.',use:()=>RAEUME.gate.tuete(),take:()=>RAEUME.gate.tuete()},
  {id:'fenster',n:'Fenster',r:[130,60,430,165],at:[250,350],d:'look',look:['Mein Flugzeug. Der linke Flügel ist mit Klebeband befestigt.','Der rechte mit Hoffnung.']},
  {id:'kaugummi',n:'Rosa Klumpen',if:S=>!S.f.gummi,r:[246,294,36,32],at:[262,348],d:'look',look:'Ein Kaugummi unter dem Sitz. Vermutlich älter als die Regierung.',use:'Kauen? Ich habe Standards. Niedrige, aber ich habe sie.',
   async take(){F().gummi=1;give('kaugummi');await D(`ich: Ich nehme ihn. Hier gilt schließlich: Bitte nichts zurücklassen.`)}},
  {id:'sitze',n:'Wartesitze',r:[192,240,196,60],at:[300,348],d:'look',look:'Ergonomisch geformt. Für ein Wesen mit drei Hüften. Unter einem Sitz klebt etwas Rosafarbenes.',use:'Ich habe elf Stunden gesessen. Mein Hintern hat gekündigt.'},
  {a:'schlaefer',n:S=>S.f.stiftweg?'Schlafender Mann':'Schlafender Mann mit Kugelschreiber',at:[490,350],dir:-1,d:'look',look:S=>S.f.stiftweg?'Er kaut im Schlaf auf der Salzstange. Ich habe ein gutes Werk getan.':'Er schläft tief und fest. Und in der Hand hält er einen KUGELSCHREIBER! Den könnte ich gut gebrauchen. Vielleicht tauscht er ihn gegen etwas, das genauso lang und dünn ist.',
   talk:()=>D(`ich: Hallo? Wissen Sie, wo es zur Passkontrolle geht?
    schlaefer: Chrrr ... nein, Mama ... ich will nicht ins Kreuzfahrtschiff ...
    ich: Er hat eigene Probleme. Aber er hat auch einen KUGELSCHREIBER in der Hand.`),
   take:()=>F().stiftweg?D(`ich: Ich nehme keine fremden Passagiere mit. Das war Seite 6 im Formular.`):D(`ich: Ganz vorsichtig den Kugelschreiber ...
    schlaefer: MEINER! ... chrrr ...
    ich: Seine Hand will etwas Längliches festhalten. Ich muss ihm etwas zum Tausch geben. Etwas Dünnes, Langes ... und am besten KNUSPRIGES.`),
   use:S=>RAEUME.gate.hs.find(h=>h.a).take(S),
   items:{salzstange:async()=>{await D(`ich: Eins ... zwei ... drei ...`);sfx('plopp');drop('salzstange');give('stift');F().stiftweg=1;Spiel.neu('schlaefer');await D(`schlaefer: Mmmh ... knusprig ... chrrr ...
    ich: Kugelschreiber gegen Salzstange. So habe ich mir Archäologie immer vorgestellt.`)}}},
  {id:'putz',n:'Putzwagen',r:[592,196,106,140],at:[720,352],dir:-1,d:'look',look:'Ein Putzwagen mit einem haarigen alten Wischmopp. Er hat mehr Haare als mein Onkel. Und mehr Charme.',talk:'Der Mopp hört wenigstens zu.',
   use:'Ich putze nicht. Ich bin Gast in diesem Land.',
   async take(){if(has('franse')||has('peruecke'))return D(`ich: Eine Franse reicht. Ich bin kein Mopp-Wilderer.`);sfx('plopp');give('franse');await D(`ich: Den ganzen Mopp? Zu sperrig. Aber eine Franse geht immer.
    ich: Grau, struppig, würdevoll. Erinnert mich an meine Frisur von 2009.`)}},
  {id:'mopp',n:'Wischmopp',r:[676,76,56,120],at:[720,352],dir:-1,d:'look',look:'Lange, graue, haarige Fransen. Der Mopp hat meine alte Frisur!',take:S=>RAEUME.gate.hs.find(h=>h.id=='putz').take(S)},
  {id:'plakat',n:'Plakat',r:[698,92,90,116],at:[770,350],d:'look',look:'"Bitte nicht lächeln." Das deutsche Tourismusbüro, wie es leibt und lebt.'},
  {id:'zoll',n:'Zur Passkontrolle',r:[806,40,120,262],at:[866,344],dir:1,d:'use',exit:1,look:'Dahinter liegt die Freiheit. Und davor eine Beamtin.',use:()=>go('kontrolle',85,345,1)}
 ],
 async tuete(){F().tuete=1;sfx('plopp');give('tuete');redraw();await D(`ich: Kostenlos ist kostenlos.`)}
},

kontrolle:{musik:0,walk:[40,700,344,388],
 cast:S=>[{id:'stempel',x:524,y:326,dir:-1}],
 async enter(){ if(F().i2)return; await D(`stempel: Der Nächste!
   lorenzo: Hier ist doch niemand außer mir.
   stempel: Dann sind Sie wohl der Übernächste. Bitte warten.`); await wait(900); await D(`stempel: Der Nächste!`); F().i2=1},
 hs:[
  {id:'zurueck',n:'Zurück zum Gate',r:[26,90,90,210],at:[75,345],dir:-1,d:'use',exit:1,use:()=>go('gate',866,346,-1)},
  {id:'formulare',n:'Formularständer',r:[216,96,108,156],at:[270,348],d:'look',look:'Formulare, alphabetisch sortiert nach Verzweiflung.',use:S=>RAEUME.kontrolle.hs[1].take(S),
   async take(){if(has('formular')||has('formularvoll'))return D(`ich: Ein Formular reicht. Zwei davon gelten als Familie.`);give('formular');await D(`ich: Einreiseformular 11-B. Vierzehn Seiten.
    ich: Jetzt brauche ich nur noch etwas zum Schreiben. Der schlafende Mann im Gate hatte doch einen KUGELSCHREIBER in der Hand!`)}},
  {id:'plakette',n:'Überwachungskamera',r:[640,110,74,50],at:[680,350],d:'look',look:'Sie folgt mir. Endlich interessiert sich mal jemand für mich.',talk:'Hallo Mama!'},
  {id:'kettenstift',n:'Angeketteter Stift',r:[424,186,48,60],at:[430,350],dir:1,d:'look',look:'Ein Stift an einer Kette. Was er wohl verbrochen hat?',take:'Angekettet. Der hat hier lebenslänglich.',
   use:'Die Kette ist genau vier Zentimeter zu kurz, um irgendetwas zu unterschreiben. Das ist Ingenieurskunst.',items:{formular:'Die Kette reicht nicht bis zum Papier. Das haben Profis gebaut.'}},
  {a:'stempel',at:[470,352],dir:1,d:'talk',look:'Frau Stempel. Sie hat seit 1994 nicht geblinzelt.',take:'Sie würde mir die Hand abstempeln.',
   async talk(){const S=S_(),f=S.f;
    if(f.gestempelt)return D(`stempel: Sie sind gestempelt. Mehr kann ich für Sie nicht tun. Mehr WILL ich auch nicht.`);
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
  {id:'tor',n:'Metalldetektor',r:[724,76,130,256],at:[690,350],dir:1,d:'use',exit:1,look:'Ein Metalldetektor. Er wirkt nervös.',use:()=>F().gestempelt?go('zoll',90,352,1):D(`stempel: HALT! Erst der Stempel, dann das Piepen!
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
  await walk('lorenzo',788,344); f.alarm=1; f.gestempelt=1; redraw(); sfx('alarm');
  await D(`lorenzo: Das war meine Gürtelschnalle! Ganz sicher! Oder mein Knöchel! Der war mal ein KOCHLÖFFEL!
   stempel: Es hat gepiept. Wer piept, muss zum Zoll. Geradeaus.
   lorenzo: Und wer nicht piept?
   stempel: Der hat etwas zu verbergen und muss auch zum Zoll.`);
  await go('zoll',90,352,1);
 }},

zoll:{musik:0,walk:S=>[60,S.f.hundweg?900:700,346,390],
 cast:S=>[{id:'zettel',x:636,y:330,dir:-1}].concat(S.f.hundweg?[]:[{id:'hasso',x:800,y:352,dir:-1}]),
 async enter(){const f=F();if(f.i3)return;await D(`zettel: Willkommen beim Zoll! Haben Sie etwas zu verzollen?
   lorenzo: Nur meine Müdigkeit.
   zettel: Müdigkeit ist zollfrei bis acht Stunden. Alles darüber ist gewerblich.
   hasso: WUFF!
   zettel: Das ist Hasso. Er riecht Schmuggelware, Angst und Leberwurst.
   lorenzo: Warum schaut er so auf meine Haare?
   zettel: Er hatte mal eine Freundin. Ein Wischmopp. Es ging nicht gut aus.`);f.i3=1},
 hs:[
  {id:'zurueck',n:'Zur Passkontrolle',r:[26,90,90,210],at:[75,350],dir:-1,d:'use',exit:1,use:()=>go('kontrolle',660,350,-1)},
  {id:'schildz',n:'Verbotsschild',r:[186,84,120,104],at:[245,352],d:'look',look:['Verboten sind: Waffen, Drogen, Obst.','Darunter hat jemand geschrieben: "und Detlef".']},
  {id:'kiste',n:'Kiste mit Beschlagnahmtem',r:[176,236,116,96],at:[320,356],dir:-1,d:'look',look:'Beschlagnahmte Schätze: Nagelscheren, eine halbe Salami, eine Quietscheente. Hier endet der Urlaub von so manchem.',open:'Sie ist schon offen. So offen wie die Fragen, die sie aufwirft.',
   use:()=>RAEUME.zoll.tausch(),take:()=>RAEUME.zoll.tausch(),items:{tuete:()=>RAEUME.zoll.tausch(1)}},
  {id:'band',n:'Röntgengerät',r:[372,206,220,130],at:[480,360],d:'look',look:S=>S.f.roentgen?'Der Bildschirm zeigt noch meinen Gürtel. Er sieht aus wie eine sehr dünne Schlange mit Komplexen.':'Ein Röntgengerät. Es sieht alles, was man in die Wanne legt. Und verurteilt es.',use:'Ich lege mich da nicht rein. Ich weiß, was in mir ist. Eine Salzstange weniger.',
   items:{guertel:async()=>{drop('guertel');sfx('tasten');await wait(700);F().roentgen=1;await D(`zettel: Ein Gürtel. Leder, zwei Löcher zu viel, eins davon mit einer Gabel gemacht.
      lorenzo: Es war ein gutes Weihnachten.
      zettel: In Ordnung. Sie dürfen durch. Wenn HASSO Sie lässt.
      lorenzo: Bekomme ich den Gürtel zurück?
      zettel: In sechs bis acht Wochen.
      lorenzo: Dann halte ich meine Hose eben mit Würde fest.`)},
     salzstange:'Die ist schon beim Passagier. Sie hat jetzt ein besseres Leben.',
     bierdeckel:()=>D(`zettel: Auf dem Röntgenbild sieht man nur Bier.`),stift:()=>D(`zettel: Ein Stift OHNE Kette? Den habe ich nicht gesehen. Gehen Sie weiter.`),pass:()=>D(`zettel: Auf dem Röntgenbild haben Sie immer noch einen Vokuhila.`)}},
  {a:'zettel',at:[560,362],dir:1,d:'talk',look:'Zollbeamter Zettel. Er hat den Blick eines Mannes, der schon in zu viele Koffer geschaut hat.',take:'Ich wüsste nicht, wie ich ihn verzollen soll.',
   items:{tuete:()=>RAEUME.zoll.tausch(1),guertel:()=>D(`zettel: Nicht mir. Der Wanne.`)},
   async talk(){const f=F();for(;;){const a=await choose([[f.roentgen?'Bin ich jetzt fertig?':'Warum hat der Detektor gepiept?','piep'],['Was ist in der Kiste da?','kiste'],['Beißt der Hund?','hund'],['Was war das Seltsamste, das Sie je gefunden haben?','selt'],['Ich schaue mich noch um.','ende']]);
     if(a=='piep'){if(f.roentgen)await D(`zettel: Bei mir ja. Bei Hasso nicht. Er ist die höhere Instanz.`);
      else if(has('guertel'))await D(`zettel: Der Gürtel gehört in die Wanne vom Röntgengerät. Nicht in Ihre Hand. Und nicht um Ihren Hals.`);
      else{await D(`zettel: Gürtelschnalle. Bitte abnehmen und in die Wanne vom Röntgengerät legen.
       lorenzo: Und meine Hose?
       zettel: Die ist nicht aus Metall. Die ist Ihr Problem.`);give('guertel')}}
     if(a=='kiste')await D(`zettel: Beschlagnahmte Ware. Herausgeben darf ich nichts. Nur TAUSCHEN, Paragraf 9.
       lorenzo: Gegen was?
       zettel: Ich sammle Spucktüten von Fluggesellschaften. Unbenutzt! Bei den benutzten hat meine Frau Nein gesagt.`);
     if(a=='hund')await D(`zettel: Nur Leute, die nach Zitrone riechen.
       lorenzo: Das ist sehr konkret.
       zettel: Er vergisst alles, sobald etwas quietscht. Seine Mutter war ein Spielzeugladen.`);
     if(a=='selt')await D(`zettel: Einen Mann in einem Koffer. In dem Koffer war noch ein Koffer.
       lorenzo: Und in dem?
       zettel: Schienbeinschoner. Wir reden nicht darüber.`);
     if(a=='ende')return D(`zettel: Schauen ist erlaubt. Anfassen kostet Einfuhrumsatzsteuer.`)}}},
  {a:'hasso',at:[690,364],dir:1,d:'talk',look:'Hasso, der Zollhund. Er schaut mich an, als wäre ich eine Leberwurst mit Reisepass.',take:'Er würde mich zuerst nehmen.',
   talk:()=>D(`lorenzo: Braver Hund. Feiner Hund. Lässt du mich vorbei?
     hasso: GRRRRR.
     lorenzo: Das war ein sehr deutsches Nein.`),
   items:{ente:async()=>{sfx('quietsch');await D(`lorenzo: Schau mal, Hasso! Was macht die Ente?`);sfx('quietsch');Spiel.wackel('hasso');await D(`hasso: ... Wuff?
      hasso: WUFF! WUFF! WUFFWUFFWUFF!`);drop('ente');walk('hasso',1050,352);await wait(900);F().hundweg=1;await D(`zettel: HASSO! Du bist im DIENST!
      lorenzo: Er hat gekündigt. Für die Liebe.`);remove('hasso')},
     tuete:'Er hat nichts gegen Tüten. Er hat etwas gegen MICH.',peruecke:'Die Perücke hergeben? Dann bin ich nackt UND unpassend zum Passfoto.'}},
  {id:'ausgang',n:'Ausgang',r:[812,54,118,250],at:S=>[S.f.hundweg?880:690,356],dir:1,d:'use',exit:1,look:'Der Ausgang. Dahinter warten Freiheit, Freunde und Freibier. Vermutlich nur zwei davon.',use:()=>RAEUME.zoll.raus()}
 ],
 async tausch(mit){if(F().ente)return D(`zettel: Ein Tausch pro Person und Leben.`);
  if(!mit||!has('tuete'))return D(`zettel: Finger weg! Nur im Tausch gegen etwas Gleichwertiges.
    lorenzo: Was ist denn genauso viel wert wie eine Quietscheente?
    zettel: Fragen Sie mich ruhig nach meinem Hobby.`);
  await D(`zettel: Ist das ... eine UNBENUTZTE Spucktüte? Mit Faltkante?
   lorenzo: Kaum angeschaut.
   zettel: Die fehlt mir noch! Nehmen Sie sich, was Sie wollen!
   lorenzo: Die Ente.
   zettel: Eine gute Wahl. Sie heißt Birgit.`);drop('tuete');F().ente=1;sfx('quietsch');give('ente')},
 async raus(){const f=F();if(!f.hundweg)return D(`hasso: GRRRRR!
   lorenzo: Oder ich bleibe einfach für immer hier. Auch schön.`);
  if(!f.roentgen)return D(`zettel: Halt! Erst das Metall in die Wanne, dann der Mensch durch die Tür!
   lorenzo: Welches Metall?
   zettel: Fragen Sie mich doch einfach, warum es gepiept hat.`);
  await D(`lorenzo: Kein Hund, kein Gürtel, keine Sorgen. Kneipe, ich komme!`);await wait(500);sfx('alarm');
  put('griesgram',1010,350,-1);await walk('griesgram',900,352);
  await D(`griesgram: LORENZO! Hab ich dich endlich!
   lorenzo: Kennen wir uns?
   griesgram: Kommissar Griesgram, Flughafenpolizei. Am 14. März 2009 sind Sie hier mit der Terminalbahn gefahren.
   lorenzo: Kann sein. Es hat geregnet.
   griesgram: OHNE FAHRSCHEIN!`);await wait(700);
  await D(`lorenzo: ... Das war EINE Station.
   griesgram: Es waren zwei! Sie sind eingeschlafen und wieder zurückgefahren!
   lorenzo: Dann war ich ja am Ende gar nicht weg.
   griesgram: Und die Strafe haben Sie NIE bezahlt! Fahrpreis 2 Euro 40. Dazu Strafgebühr, Mahngebühr, Säumnisgebühr, Gebührengebühr! Macht 812 Euro 50!
   lorenzo: Kann ich nicht einfach jetzt einen Fahrschein kaufen?
   griesgram: Für 2009? Der Automat hat keine Zeitmaschine! Zahlen Sie, oder Sie wandern ins Gefängnis!
   lorenzo: Ich schleppe das seit Jahren mit mir herum. Reicht das nicht als Strafe?
   griesgram: ABFÜHREN!
   lorenzo: Mit wem reden Sie? Sie sind allein.
   griesgram: ICH FÜHRE SELBST AB!`);
  walk('griesgram',1040,352);await walk('lorenzo',1000,354);
  await D(`zettel: Und die Ente? Die war nur geliehen!`);await ch(2)}
},

/* ================= 2./5. VERHÖR ================= */
zelle:{musik:1,walk:[70,880,346,390],
 cast:S=>[{id:'kalle',x:250,y:336,dir:1}],
 async enter(){const f=F();if(f.i2)return;f.i2=1;await D(`kalle: Na, Kleiner? Weshalb bist du hier?
   lorenzo: Schwarzfahren.
   kalle: Uiuiui. Ein ganz Harter.
   lorenzo: Und du?
   kalle: Kalle. Schwarzfahrer seit 1987. Ich bin nur kurz auf dem Klo gewesen, als der Kontrolleur kam. Seitdem klären sie das.`)},
 hs:[
  {id:'bett',n:'Pritsche',r:[150,262,170,70],at:[330,358],dir:-1,d:'look',look:'Eine Pritsche. Härtegrad: Beton mit Meinung.',use:'Wenn ich mich da hinlege, stehe ich nie wieder auf. Aus orthopädischen Gründen.'},
  {id:'fensterz',n:'Gitterfenster',r:[372,74,96,80],at:[420,354],d:'look',look:'Draußen fährt die Terminalbahn vorbei. Sie winkt mir zu. Verhöhnung im Zehnminutentakt.',use:'Die Stäbe sind echt. Die Hoffnung war aus Pappe.'},
  {id:'striche',n:'Strichliste',r:[196,96,130,84],at:[270,354],d:'look',look:['Kalle hat für jeden Tag einen Strich gemacht.','Nach dem ersten Jahr hat er auf Excel umgestellt.']},
  {id:'napf',n:'Tablett mit Gefängnissuppe',r:[628,248,110,44],at:[680,360],d:'look',look:S=>S.f.loeffel?'Suppe ohne Löffel. Jetzt ist sie offiziell ein Getränk.':'Gefängnissuppe. Der Löffel steht von allein. Er hat Angst, umzufallen.',
   use:'Ich probiere ... Mmmh. Tapete.',async take(){if(F().loeffel)return D(`ich: Die Suppe lasse ich hier. Sie hat gerade geblinzelt.`);F().loeffel=1;sfx('plopp');give('loeffel');redraw();await D(`ich: Der Löffel steckt fest ... hngh ... HAB IHN!
     ich: Die Suppe hat ein Geräusch gemacht. Ich glaube, es war "Danke".`)}},
  {id:'stein',n:S=>S.f.keks?'Loch in der Wand':'Lockerer Stein',r:[508,214,62,40],at:[540,354],d:'look',look:S=>S.f.keks?'Ein Loch. Dahinter ist noch eine Wand. Architektur kann grausam sein.':'Der Stein ist locker. Mit den Fingern bekomme ich ihn aber nicht heraus. Ich bräuchte einen Hebel.',
   use:'Zu fest für meine Fingernägel. Die sind für den Strand gemacht.',take:'Er sitzt zu fest. Ich brauche Werkzeug.',
   items:{loeffel:async()=>{if(F().keks)return D(`ich: Das Loch ist groß genug. Zumindest für eine sehr kleine Flucht.`);sfx('stempel');await wait(400);F().keks=1;give('keks');redraw();await D(`ich: Ein Geheimversteck! Darin liegt ... ein Keks.
      ich: Mit Prägung: "Haltbar bis Mai 1987".
      kalle: Ist das etwa ... mein KEKS?!`)},stift:'Der Stift würde abbrechen. Und mit ihm mein Herz.'}},
  {a:'kalle',at:[330,362],dir:-1,d:'talk',look:'Kalle. Sein Bart hat schon seine eigene Haftstrafe.',take:'Er ist hier verwurzelt. Teilweise wörtlich.',
   async talk(){const f=F();for(;;){const o=[['Wie bekomme ich hier einen Anruf?','anruf'],['Was macht man hier den ganzen Tag?','tag'],['Hast du je versucht auszubrechen?','flucht'],['Bis später, Kalle.','ende']];
     const a=await choose(o);
     if(a=='anruf')await D(f.egon?`kalle: Sag ihm "Egon". Und frag nach seiner Modelleisenbahn. Dann schmilzt er wie Käse auf dem Armaturenbrett.`:`kalle: Den Anruf gibt es nur beim guten Bullen. Und den guten Bullen gibt es nur mit einem Trick.
        lorenzo: Und wie geht der Trick?
        kalle: Informationen kosten. Ich nehme nur Kekse.
        lorenzo: Ich habe keine Kekse.
        kalle: Ich hatte mal einen. Den habe ich so gut versteckt, dass ich ihn seit 1987 nicht finde.`);
     if(a=='tag')await D(`kalle: Vormittags starre ich die Wand an. Nachmittags starrt sie zurück.
        lorenzo: Und abends?
        kalle: Abends haben wir beide frei.`);
     if(a=='flucht')await D(`kalle: Einmal. Ich habe elf Jahre lang einen Tunnel gegraben.
        lorenzo: Und?
        kalle: Er führte ins Büro von Griesgram. Wir haben uns lange angeschwiegen.`);
     if(a=='ende')return D(`kalle: Ich laufe nicht weg.`)}},
   items:{keks:async()=>{drop('keks');F().egon=1;sfx('stempel');await D(`kalle: MEIN KEKS! *knirsch*
      lorenzo: War das der Keks oder dein Zahn?
      kalle: Beide. Es war es wert.
      kalle: Also, pass auf. Griesgram heißt mit Vornamen EGON. Und er hat eine Modelleisenbahn.
      kalle: Sprich ihn darauf an, und der gute Bulle kommt raus wie ein Kuckuck.
      lorenzo: Und du? Warum hast du nie angerufen?
      kalle: Wen denn? Alle, die ich kenne, sind hier.`)},loeffel:()=>D(`kalle: Der alte Löffeltrick. Süß. Fang bei den lockeren Steinen an.`),bierdeckel:()=>D(`kalle: Pass bloß auf den auf! Bei wichtigen Nummern hilft immer Licht von hinten.`),stift:()=>D(`kalle: Ein Stift! Ohne Kette! Junge, dafür bekommst du hier eine eigene Etage.`),peruecke:()=>D(`kalle: So trug man das, als ich reinkam!`)}},
  {id:'tuer',n:'Zellentür',r:[812,80,118,226],at:[850,354],dir:1,d:'use',exit:1,look:'Eine Zellentür. Sehr schwer, sehr zu.',use:async()=>{if(!F().egon)return D(`lorenzo: HALLO? Ich will telefonieren!
     griesgram: Und ich will ein Pony! RUHE!
     lorenzo: So wird das nichts. Vielleicht weiß Kalle, wie man mit ihm redet.`,{griesgram:'Stimme hinter der Tür'});
    await D(`lorenzo: HALLO? Ich bin jetzt bereit zu reden!
     griesgram: Na endlich! Aber wehe, es ist wieder Smalltalk!`,{griesgram:'Stimme hinter der Tür'});await go('verhoer',760,364,-1)}}
 ]},
verhoer:{musik:1,walk:S=>S.ch==5&&!S.f.duell?[745,900,344,388]:[60,900,344,388],
 cast:S=>S.ch==2?[{id:'griesgram',x:664,y:344,dir:-1}]:[{id:'griesgram',x:S.f.duell?610:676,y:S.f.duell?344:366,dir:S.f.duell?-1:1},{id:'lorenzo',x:268,y:352,dir:1}],
 async enter(){const f=F();
  if(S_().ch==2&&!f.i1){await card(2);await D(`griesgram: So, Lorenzo. 812 Euro 50. Oder Gefängnis.
    lorenzo: Was gibt es im Gefängnis zu essen?
    griesgram: Salzstangen.
    lorenzo: Ich will meinen Anruf!
    griesgram: Den gibt es nur beim guten Bullen.
    lorenzo: Und wo ist der gute Bulle?
    griesgram: Weggespart. Den mache ich jetzt in Teilzeit mit.
    griesgram: Aber erst das Protokoll! Drei Fragen. Und wehe, Sie antworten!`);
   await D(`griesgram: Frage eins: Warum hatten Sie 2009 keinen Fahrschein?`);
   let a=await choose([['Der Automat hat meine Münze gegessen.',0],['Ich dachte, Schwarzfahren ist eine Farbe.',1],['Ich habe den Zug nur anprobiert.',2]]);
   await D(a==0?`griesgram: Der Automat ist Zeuge der Anklage. Er sagt, es war ein Knopf.`:a==1?`griesgram: Ich notiere: "Angeklagter ist farbenblind".`:`griesgram: Und? Hat er gepasst?
     lorenzo: Etwas eng an den Türen.`);
   await D(`griesgram: Frage zwei: Warum haben Sie die Strafe nie bezahlt?`);
   a=await choose([['Welche Strafe? Den Brief dachte ich, wäre Werbung.',0],['Ich warte noch auf einen Rabatt.',1],['Aus Treue. Ich wollte Sie wiedersehen.',2]]);
   await D(a==0?`griesgram: Es waren SIEBZEHN Briefe! Einer hat GESUNGEN!`:a==1?`griesgram: Rabatt? Sie bekommen MENGENZUSCHLAG!`:`griesgram: ... Das notiere ich nicht. Das behalte ich für mich.`);
   await D(`griesgram: Frage drei: Wo waren Sie in der Nacht zum Dienstag?
    lorenzo: Welcher Dienstag?
    griesgram: AHA! ALLE also! Ab in die Zelle!`);f.i1=1;await go('zelle',800,354,-1)}
  if(S_().ch==5&&!f.i1){await card(5);await D(`lorenzo: CHRIS! Du bist gekommen! Du riechst nach Neuwagen!
    chris: LORENZO! Du hast einen Vokuhila! Er riecht nach Zitrone!
    griesgram: RUHE! Hier riecht nur einer, und das bin ICH!
    chris: Das glaube ich sofort.
    griesgram: An mir kommt keiner vorbei. Schon gar nicht mit so einer Frisur.`);f.i1=1}},
 hs:[
  {id:'tuer',n:'Tür',r:[820,86,104,216],at:[850,348],dir:1,d:'use',exit:1,look:S=>S.ch==2?'Dahinter liegt die Zelle. Kalle, Suppe, Zukunftsangst.':'Die Tür nach draußen.',
   use:()=>S_().ch==2?go('zelle',800,354,-1):F().fertig?RAEUME.verhoer.raus():F().belegfrage?go('gang',690,352,1):D(`ich: Ohne Lorenzo gehe ich hier nicht raus. Er schuldet mir noch zwanzig Euro.`)},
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
   items:{amtsstempel:()=>D(F().tinte?`ich: Drücken darf nur Griesgram. Er hat darauf eine Ausbildung gemacht.`:`ich: Trockener Stempel auf trockenem Kissen. Das klingt wie eine Behördenehe.`),stift:async()=>{if(!F().belegfrage)return D(`ich: Warum sollte ich? Noch habe ich nichts zu stempeln.`);sfx('plopp');drop('stift');F().tinte=1;redraw();await D(`ich: Ich drehe den Kuli auf und lasse die Tinte ins Kissen laufen.
     griesgram: Das ist Sachbeschädigung!
     ich: Das ist Wartung.`)}}},
  {id:'tisch',n:'Tisch',r:[356,264,250,90],at:[470,364],d:'look',look:'Jemand hat "Lorenzo war hier" eingeritzt. Von 2009. Interessant.'},
  {a:'griesgram',at:S=>S.ch==5&&!S.f.duell?[790,366]:[S.f.duell?690:590,362],dir:S=>S.ch==5?-1:1,d:'talk',look:'Kommissar Griesgram. Seine Augenbrauen haben eine eigene Dienstnummer.',take:'Ich nehme ihn nicht. Ich nehme ihn nicht mal ernst.',
   talk(){return S_().ch==2?RAEUME.verhoer.bulle():F().duell?RAEUME.verhoer.nachDuell():RAEUME.verhoer.duell()},
   items:{geld:()=>F().duell?RAEUME.verhoer.zahlen():D(`griesgram: Geld? Von so einem? Erst mal müssen Sie an MIR vorbei!`),
    duftausweis:()=>D(`griesgram: Hmm. Riecht amtlich. Beeindruckt mich nicht.`),peruecke:()=>D(`griesgram: Eine Perücke? Mein Haar ist echt. Und verbeamtet.`),
    bierdeckel:()=>S_().ch==5?RAEUME.verhoer.stempeln():D(`griesgram: Ein Bierdeckel? Ich bin im Dienst! Fragen Sie nach sechs noch mal.`),
    amtsstempel:()=>RAEUME.verhoer.stempeln(),
    stift:'Den behalte ich. In diesem Land ist ein Stift ohne Kette ein Vermögen.'}},
  {a:'lorenzo',if:S=>S.ch==5,at:[330,362],dir:-1,d:'talk',look:'Lorenzo. Er sieht aus wie immer, nur mit Mopp auf dem Kopf.',
   async talk(){const f=F();if(f.fertig){return RAEUME.verhoer.raus()}
    if(f.belegfrage&&!f.uebergabe){f.uebergabe=1;await D(`chris: Hast du irgendwas dabei? Papier? Tinte? Würde?
      lorenzo: Einen Bierdeckel und einen Kugelschreiber!
      chris: Zwei von drei. Gib her.`);give('bierdeckel');give('stift');return D(`lorenzo: Auf Bierdeckeln macht man hier angeblich sogar die Steuererklärung.`)}
    await D(f.belegfrage?`lorenzo: Quittung auf den Bierdeckel, Stempel drauf, fertig. Ich war mal mit einer Steuerberaterin zusammen.`:`chris: Wegen SCHWARZFAHREN? EINE Station?
      lorenzo: Zwei. Ich bin eingeschlafen und zurückgefahren.
      chris: Du bist also genau da ausgestiegen, wo du eingestiegen bist?
      lorenzo: Die Aussicht war aber schön.`)}}
 ],
 async bulle(){const f=F();
  if(f.gut)return D(`griesgram: Na, mein Lieber? Ruf ruhig an. Der gute Bulle hat noch vier Minuten.`);
  for(;;){const a=await choose([['Hallo, Egon.','gut'],['812 Euro 50 für eine Station Bahn?','geld'],['Ich gestehe alles! Was brauchen Sie?','alles'],['Ich schweige.','ende']]);
   if(a=='geld')await D(`griesgram: 2 Euro 40 für die Fahrt. Der Rest ist Zinseszins und Enttäuschung.
     lorenzo: Wie viel davon ist Enttäuschung?
     griesgram: 600 Euro.`);
   if(a=='alles')await D(`griesgram: Wer hat die Dinosaurier ausgerottet?
     lorenzo: Ich.
     griesgram: Wusste ich's doch. Kommt auf die Rechnung.`);
   if(a=='ende')return D(`griesgram: Schweigen kostet extra.`);
   if(a=='gut'){await D(`griesgram: WOHER KENNEN SIE DIESEN NAMEN?!
      griesgram: So nennt mich nur ... der gute Bulle. Was wollen Sie von ihm? Er ist sensibel.`);
    const b=await choose([['Ihre Augenbrauen sehen aus wie ein Verkehrsunfall.','brauen'],['Erzählen Sie mir von Ihrer Modelleisenbahn.','ja'],['Kommen Sie raus oder ich singe!','sing']]);
    if(b=='brauen')await D(`griesgram: Das war ein Auffahrunfall! Mit ZWEI Verletzten! Kein Anruf!`);
    if(b=='sing')await D(`lorenzo: O SOLE MI...
      griesgram: AUFHÖREN! Dafür gibt es ein eigenes Gefängnis!`);
    if(b=='ja'){await D(`griesgram: ... Spur H0. Mit Schranke. Alle Fahrgäste haben einen Fahrschein. ALLE.
      lorenzo: Das klingt wunderschön, Egon.
      griesgram: ... Das hat mich noch nie jemand gefragt.`);face('griesgram',1);await wait(900);face('griesgram',-1);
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
   telefon: Ich BIN gerade in der Kneipe, Lorenzo. Mein erster freier Abend seit der Geburt! Ich warte auf Rafa. Hicks.
   lorenzo: Hast du getrunken?
   telefon: Ich habe acht Euro und drei Bier. Die drei Bier habe ich schon ausgegeben.
   lorenzo: Chris. Wenn du mich rausholst, zahle ich die nächste Runde.
   telefon: Du rufst an. Dann komme ich. So ist das.
   lorenzo: Das hast du damals am FENSTER auch gesagt!
   telefon: Und du hast gefragt, was ist, wenn du mal im GEFÄNGNIS sitzt. Ich hätte es WISSEN müssen. Bin unterwegs.
   griesgram: Och, wie schön! Freundschaft!
   griesgram: So. Der gute Bulle hat jetzt Feierabend. ZURÜCK AN DIE WAND!`);await ch(3)},
 async duell(){const f=F();
  const Q=[['Ich habe schon Akten gesehen, die waren lebendiger als Sie!','Kein Wunder. Die haben Sie ja auch nie angefasst.'],
   ['Mein Dienstweg ist länger als Ihre Lebenserwartung!','Deshalb ist darauf auch noch nie jemand angekommen.'],
   ['Leute wie Sie hefte ich zum Frühstück ab!','Schön, dass Sie vor dem Mittag überhaupt etwas erledigen.'],
   ['Sie haben das Benehmen eines Gepäckwagens!','Dann passen wir zusammen. Sie schieben ja auch nur Dienst.'],
   ['Ich habe für jeden Fall einen Stempel!','Schade, dass auf keinem davon "erledigt" steht.'],
   ['Vor Ihnen steht die letzte Instanz!','Das glaube ich. Danach will bestimmt keiner mehr weitermachen.'],
   ['Mein Blick hat schon Türen geschlossen!','Kein Wunder. Selbst Holz will Sie nicht länger ansehen.'],
   ['Mein Dienstausweis öffnet mir jede Tür!','Weil dahinter alle schon durchs Fenster geflohen sind.']];
  const UFF=['Uff! Das traf mich im Dienstgrad!','Aua! Das kommt in die Personalakte!','Argh! Meine Autorität!','NEIN! Mein Ego! Ich hatte nur das eine!'];
  const lahm=['Ach ja? Selber!','Ich bin Gummi, du bist Tinte!','Das sage ich meiner Mama!'];
  if(!f.duellintro){await D(`chris: Lassen Sie mich durch. Ich will zahlen.
   griesgram: Zahlen will hier jeder. Aber wer an mir vorbei will, muss mich im Beamtenduell schlagen!
   chris: Mit Säbeln?
   griesgram: Schlimmer. Mit BELEIDIGUNGEN. Vier Treffer, und ich trete zur Seite.`);f.duellintro=1}
  else await D(`griesgram: Noch eine Runde? Ich habe bis zur Pension Zeit.`);
  let gut=0,mies=0,pool=[];
  while(gut<4){ if(!pool.length)pool=Q.slice().sort(()=>Math.random()-.5); const q=pool.pop();
   await D(`griesgram: ${q[0]}`);
   const falsch=Q.filter(x=>x!==q).sort(()=>Math.random()-.5).slice(0,2).map(x=>x[1]);
   const o=[[q[1],1],[falsch[0],0],[falsch[1],0],[lahm[Math.random()*3|0],2]].sort(()=>Math.random()-.5);
   const a=await choose(o);
   if(a==1){gut++;sfx('treffer');Spiel.wackel('griesgram');await D(`griesgram: ${UFF[gut-1]}`)}
   else{mies++;await D(a==2?`griesgram: Ha! Schwach! So reden bei uns nur die Praktikanten!`:`griesgram: Das ergibt doch gar keinen Sinn. Und ich arbeite in der Verwaltung!`);
    if(mies%3==0)await D(`lorenzo: Hör genau hin, was er sagt, Chris! Die Antwort muss dazu passen!`)}
  }
  f.duell=1; await D(`griesgram: Na gut ... gehen Sie ... ich muss kurz weinen. Dienstlich.`); await walk('griesgram',610,344); face('griesgram',-1);
  await D(`lorenzo: Das war das Schönste, was ich je gesehen habe.`)},
 async nachDuell(){const f=F();
  if(!f.bezahlt)return D(`griesgram: 812 Euro 50. In die Kassette. Und kein falsches Wort, ich bin noch verletzt.`);
  if(!f.fertig){if(!f.belegfrage)return RAEUME.verhoer.beleg();return D(!has('amtsstempel')?`griesgram: Kein Papier, keine Tinte, kein Stempel, kein Lorenzo. So einfach ist das.
    griesgram: Der Stempel ist bei der Kollegin Stempel. An der Kasse im Flur. Ja, sie heißt so. Nein, sie findet es nicht lustig.`:f.tinte?`griesgram: Das Kissen ist feucht. Jetzt fehlt nur noch etwas Papierartiges für den Beleg.`:`griesgram: Und die Tinte? Soll ich spucken?`)}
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
   griesgram: Der Quittungsblock ist alle. Das Stempelkissen ist trocken. Und der Stempel ist verliehen.
   griesgram: Etwas aus Pappe, frische Tinte und den großen Stempel von der Kollegin an der Kasse im Flur. Dann stemple ich.
   chris: Ich soll IHREN Papierkram erledigen?
   griesgram: Willkommen im Service-Zeitalter.
   chris: Vielleicht hat Lorenzo etwas dabei.`)},
 async stempeln(){const f=F();if(!f.belegfrage)return D(`griesgram: Ein Bierdeckel? Jetzt schon?`);
  if(!f.tinte)return D(`griesgram: Ein Bierdeckel! Pappe, rund einen Millimeter, saugfähig. Laut Vorschrift zulässig.
    griesgram: Aber ohne Tinte im Kissen stemple ich nur Luft. Das habe ich letztes Jahr gemacht. Sehr einsam.`);
  if(!has('amtsstempel'))return D(`griesgram: Und womit? Mit dem Daumen? Der Stempel liegt bei der Kollegin an der Kasse im Flur.`);
  if(!has('bierdeckel'))return D(`griesgram: WALTER! Du bist zurück! ... Jetzt fehlt nur noch etwas aus Pappe, das er stempeln darf.`);
  await D(`griesgram: Walter, alter Freund. Tu, was du tun musst.`);drop('bierdeckel');drop('amtsstempel');sfx('stempel');await wait(500);give('quittung');f.fertig=1;
  await D(`griesgram: BEZAHLT. Gestempelt, gültig, spülmaschinenfest nicht.
   griesgram: Lorenzo, Sie sind frei. Ich hasse diesen Teil.
   lorenzo: FREI! Schnell weg, bevor er das Parkticket von 2011 findet.
   griesgram: WAS FÜR EIN PARKTICKET?`);return RAEUME.verhoer.raus()},
 async raus(){walk('lorenzo',900,356);await walk('chris',860,350);await ch(6)}
},

/* ================= 3. CHRIS UNTERWEGS ================= */
strasse:{musik:2,walk:[40,930,344,390],
 cast:S=>[{id:'toni',x:900,y:342,dir:-1}],
 async enter(){const f=F();if(!f.i1){await D(`chris: So. Zum Flughafen. Schnell.
   chris: Da steht mein Auto. Und da stehe ich. Leicht schräg.`);f.i1=1}
  await RAEUME.strasse.idee()},
 async idee(){const f=F();if(f.auto&&f.bahn&&!f.idee){f.idee=1;await D(`chris: Auto geht nicht, ich habe getrunken. Die Bahn ist weg. Fliegen wäre albern, ich will ja ZUM Flughafen.
   chris: Denk nach, Chris. Es muss doch ein Fahrzeug geben, das einen gegen Geld irgendwo hinfährt ...`);await wait(800);
   await D(`toni: *hust*
    chris: Eine Rikscha? Ein Heißluftballon?
    toni: *HUST*
    chris: EIN TAXI! Mein Gott, bin ich genial!
    toni: Ich stehe hier seit vier Stunden.`)}},
 hs:[
  {id:'haus',n:'Kneipe "Schrumpelkammer"',r:[60,120,96,182],at:[106,346],d:'use',exit:1,look:'Die Schrumpelkammer. Man geht glatt hinein und kommt faltig wieder heraus.',use:()=>go('kneipe',130,362,1)},
  {id:'auto',n:'Auto von Chris',r:[232,226,236,112],at:[486,352],dir:-1,d:'use',look:'Mein Auto. Es ist rot, treu und heute tabu.',talk:'Schlaf gut, Baby. Papa hat Bier getrunken.',take:'Hochheben kann ich es auch nicht mehr. Früher auch nicht.',
   async use(){const f=F();if(f.auto)return D(`ich: Nein. Drei Bier. Das Auto bleibt stehen, und ich bleibe stolz.`);f.auto=1;
    await D(`ich: Schlüssel raus, Tür auf, und ...
     ich: ... halt. Ich sitze seit fünf in der Kneipe. Ich habe drei Bier getrunken.
     ich: Ich sehe gerade zwei Lenkräder. Und beide schütteln den Kopf.
     ich: Wer trinkt, fährt nicht. Ich bin vielleicht blöd, aber nicht SO blöd.
     ich: Und Miriam hat zu Hause eine Schale für Autoschlüssel. Sie hat sie seit der Hochzeit nie weggeräumt.
     ich: Es fährt doch bestimmt eine Bahn.`);await RAEUME.strasse.idee()},
   async open(){const f=F();if(f.offen)return D(`ich: Leer. Bis auf einen Pommes. Der bleibt, er gehört zur Familie.`);f.offen=1;sfx('plopp');give('duftbaum');give('muenze');
    await D(`ich: Fahren darf ich nicht. Aber plündern! Mal sehen, was im Handschuhfach ist ...
     ich: Ein Duftbaum! Und ein Euro! Ich bin REICH!`)}},
  {id:'schild',n:'Zum Bahnhof',r:[500,116,134,186],at:[566,346],d:'use',exit:1,look:'"Bahnhof". Der Pfeil zeigt nach rechts. Der Fahrplan zeigt nach unten.',
   use:async()=>{if(!F().auto)return D(`ich: Die Bahn? Ich habe doch ein Auto! Das steht genau da!`);await go('bahnhof',90,350,1)}},
  {a:'toni',n:'Taxifahrer',at:[838,356],dir:1,d:'talk',look:'Der Taxifahrer. Er lehnt an der Luft. Ein Profi.',talk:()=>RAEUME.strasse.taxi(),
   items:{kaffee:()=>RAEUME.strasse.kaffee(),muenze:()=>D(`toni: Ein Euro? Dafür darfst du die Tür anfassen.`),karte:()=>D(`toni: Karte? Mein Taxi ist von 1985. Der Kassettenrekorder ist das Modernste daran.`),glas:()=>D(`toni: Ein leeres Glas? Das ist die traurigste Geste, die ich je gesehen habe.`)}},
  {id:'taxi',n:S=>S.f.idee?'Taxi':'Gelbes Ding mit Rädern',r:[640,202,210,136],at:[800,356],dir:1,d:'use',look:S=>S.f.idee?'Ein Taxi! Wie konnte ich das übersehen? Es ist GELB!':'Irgendein gelbes Ding. Mit Schild obendrauf. Kann ich gerade nicht gebrauchen.',use:()=>RAEUME.strasse.taxi(),open:()=>RAEUME.strasse.taxi()},
  {id:'sonne',n:'Sonnenuntergang',r:[540,40,140,76],at:[600,350],d:'look',look:'Schön. Hinter dem Horizont sitzt Lorenzo und schwitzt.'}
 ],
 async taxi(){const f=F();
  if(!f.auto)return D(`toni: Taxi?
    chris: Nein danke, ich habe ein Auto.
    toni: Sie schwanken.
    chris: Das ist der Wind.
    toni: Hier ist kein Wind.`);
  if(!f.bahn)return D(`toni: Taxi?
    chris: Taxi kostet Geld. Die Bahn kostet nur Nerven. Und davon habe ich noch zwei.`);
  if(has('kaffee'))return RAEUME.strasse.kaffee();
  await D(`chris: Zum Flughafen! So schnell es geht!
   toni: Geht nicht. Ich habe Pause.
   chris: Wie lange?
   toni: Bis ich einen Kaffee hatte. Ohne Kaffee sehe ich alles doppelt.
   chris: Und mit Kaffee?
   toni: Auch. Aber dann ist es mir egal.
   chris: Am Bahnhof steht ein Automat ...
   toni: Der hat seit März keine Becher mehr. Viel Spaß.`)},
 async kaffee(){const f=F();if(!f.idee)return D(`ich: Warum sollte ich einem Fremden Kaffee schenken?`);
  drop('kaffee');sfx('schluck');await D(`toni: Kaffee? Im BIERGLAS?
   chris: Es ist Bahnhofskaffee. Das Glas ist das Beste daran.
   toni: *schlürf* ... Schmeckt wie Abschied. Herrlich! Einsteigen!
   chris: Was kostet das eigentlich?
   toni: Ich lasse einfach die Uhr laufen. Zahlst du später.
   chris: Was kann da schon passieren?`);walk('chris',740,350);sfx('auto');await wait(900);remove('chris');remove('toni');put('rafa',-40,356,1);await walk('rafa',150,352);
  await D(`rafa: So! Da bin ich! Pünktlich wie immer, nur später! Chris?
   rafa: Chris? ... CHRIS?`);await ch(4)}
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
  {id:'automat',n:'Kaffeeautomat',r:[122,110,112,200],at:[190,350],d:'look',look:'"Kaffee, 1 Euro. Becher leider alle." Auswahl: schwarz, sehr schwarz und "Suppe".',talk:'Einen Cappuccino, bitte. ... Er tut so, als hätte er nichts gehört.',use:S=>has('muenze')?RAEUME.bahnhof.hs[1].items.muenze():D(`ich: Kostet einen Euro. Ich habe null Euro. Vielleicht liegt noch etwas im Auto.`),
   items:{muenze:async()=>{if(!F().idee)return D(`ich: Für mich? Ich bin schon nervös genug. Ich spare den Euro lieber.`);
      if(!has('glas'))return D(`ich: "Becher leider alle. Bitte eigenes Gefäß unterstellen." Mist.
       ich: Woher bekomme ich ein Gefäß? In der Schrumpelkammer steht noch mein leeres Glas!`);
      drop('muenze');drop('glas');sfx('kasse');await wait(500);await D(`ich: Glas drunter, Euro rein ...
       ich: Er rattert ... er gurgelt ... er WEINT ...`);sfx('plopp');give('kaffee');await D(`ich: Ein Kaffee! Oder die Suppe. Man soll nicht zu genau hinsehen.`)},glas:()=>D(`ich: Das Glas passt genau drunter. Jetzt will er noch einen Euro.`),karte:'Kartenzahlung? Der Automat lacht mich aus. In Dampfstößen.'}},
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
 cast:S=>S.ch==6?[{id:'udo',x:182,y:344,dir:1},{id:'rudi',x:300,y:344,dir:-1}]:[],
 async enter(){const f=F(),S=S_();
  if(S.ch==6&&!f.i2){f.i2=1;await D(`lorenzo: Da ist der Ausgang! Ich sehe Taxis! Ich sehe Freiheit!
    udo: Halt! Der Ausgang ist kaputt. Er geht nur noch rein.
    chris: Wie kann ein Ausgang nur noch REINGEHEN?
    udo: Er hat sich umschulen lassen. Seit heute ist er Eingang.
    rudi: Raus kommen Sie nur mit der Terminalbahn. Eine Station. Hier links zum Bahnsteig.`);await wait(700);await D(`lorenzo: Nein.
    lorenzo: Nein, nein, nein. Nicht DIE Bahn.
    chris: Lorenzo. Es ist eine Station.
    lorenzo: DAS HABE ICH 2009 AUCH GESAGT!`)}},
 hs:[
  {id:'ausgang',n:S=>S.ch==6?'Zur Terminalbahn':'Eingang',r:[12,40,130,262],at:S=>S.ch==6?[75,356]:[90,348],dir:-1,d:'use',exit:1,look:S=>S.ch==6?'Der Weg zur Terminalbahn. Lorenzos Knie zittern im Takt der Ansage.':'Glastüren. Dahinter: Taxis, Frischluft, Bier.',
   use:()=>S_().ch==6?go('bahnsteig',470,356,1):D(`ich: Ohne Lorenzo gehe ich nicht. Allein trinken ist traurig. Zumindest vor acht.`)},
  {id:'shops',n:'Zu den Shops',r:[184,110,112,192],at:[240,350],dir:-1,d:'use',exit:1,use:()=>S_().ch==6?D(`lorenzo: Einkaufen? JETZT?
    chris: Du hast recht. Alles, was wir brauchen, gibt es in der Schrumpelkammer. Vom Fass.`):go('shops',890,350,-1)},
  {id:'tafel',n:'Anzeigetafel',r:[318,28,254,124],at:[445,360],d:'look',look:['Rom: gelandet. Mallorca, Flug CB 3712: Bierzeit.','Bielefeld: gibt es nicht. Monkey Bay: hinter dir!','... Da ist niemand hinter mir. Netter Trick.']},
  {id:'mikro',n:'Mikrofon',r:[408,190,50,66],at:[400,360],dir:1,d:'use',look:'Das Mikrofon der Information. Eingeschaltet, unbewacht, unwiderstehlich.',take:'Das gehört dem Flughafen. Ich leihe mir nur seine Macht.',use:()=>RAEUME.terminal.durchsage(),talk:()=>RAEUME.terminal.durchsage()},
  {id:'info',n:'Informationsschalter',r:[340,236,220,102],at:[450,360],d:'look',look:'Auf dem Schild steht: "Bin gleich zurück." Darunter liegt Staub.'},
  {id:'gepaeck',n:'Zur Gepäckausgabe',r:[588,110,104,192],at:[640,350],dir:1,d:'use',exit:1,use:()=>S_().ch==6?go('gepaeck',80,350,1):D(`ich: Ich habe kein Gepäck. Nur Ballast.`)},
  {id:'atm1',n:'Kaputter Geldautomat',r:[710,136,76,166],at:[748,350],d:'look',look:S=>S.ch==6?(S.f.tritt?'Wir sind quitt.':'Der kaputte Automat. Im Ausgabeschacht klemmt etwas Glänzendes. Ein kleiner Stoß könnte helfen.'):'"Kaputt." Daneben klebt ein Zettel: "Nächster Automat bei den Shops."',
   use:()=>RAEUME.terminal.tritt(),open:()=>RAEUME.terminal.tritt(),take:()=>RAEUME.terminal.tritt(),items:{karte:'Er hat die Karte abgeleckt und zurückgegeben. Kaputt. Auf dem Zettel steht: "Nächster Automat bei den Shops."'}},
  {id:'sicher',n:'Zum Sicherheitsbereich',r:[804,46,144,256],at:[868,350],dir:1,d:'use',exit:1,use:()=>S_().ch==6?D(`lorenzo: Da rein? Freiwillig? Ich habe da drin Dinge gesehen. Hauptsächlich Griesgram.`):go('gang',85,350,1)},
  {a:'udo',if:S=>S.ch==6,at:[245,362],dir:-1,d:'talk',look:'Udo. Er ist so groß, weil er den Horizont bewachen muss.',talk:()=>RAEUME.terminal.wachen()},
  {a:'rudi',if:S=>S.ch==6,at:[370,362],dir:-1,d:'talk',look:'Rudi. Bewacht alles unterhalb von Udo.',talk:()=>RAEUME.terminal.wachen()},
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Der freieste Verbrecher, den ich kenne.',talk:()=>RAEUME.terminal.plausch()}
 ],
 plausch(){const l=[`lorenzo: Ich fahre nie wieder ohne Fahrschein. Nicht mal Aufzug.
   chris: Der Aufzug ist kostenlos.
   lorenzo: DAS SAGEN SIE ALLE!`,`lorenzo: Weißt du, was ich im Verhör vermisst habe?
   chris: Mich?
   lorenzo: Bier. Und dich. In dieser Reihenfolge.`,`chris: Wie bist du eigentlich an diese Haare gekommen?
   lorenzo: Du willst das nicht wissen. Der Mopp auch nicht.`,`lorenzo: Ist Rafa sehr sauer?
   chris: Rafa ist nie sauer. Rafa ist nur sehr laut enttäuscht.`,`chris: Miriam hat geschrieben: "Wo bist du?"
   lorenzo: Und was hast du geantwortet?
   chris: "Bei Lorenzo."
   lorenzo: Und sie?
   chris: "Oh nein."`];const f=F();f.pl=((f.pl??-1)+1)%5;return D(l[f.pl])},
 async wachen(){const f=F();f.wa=((f.wa||0)%3)+1;
  if(f.wa==1)return D(`rudi: Sagen Sie mal, Udo und ich haben eine Nachricht von der Taxizentrale. "Ihre Uhr läuft."
    udo: Ich habe gar keine Uhr.
    chris: Seltsam. Sehr seltsam. Wir müssen los.`);
  if(f.wa==2)return D(`udo: 212 Euro steht da jetzt. Für ein Taxi! Wer fährt denn so was?
    rudi: Bestimmt irgendein Verrückter.
    lorenzo: Chris, warum schwitzt du?
    chris: Das ist mein Neuwagengeruch.`);
  return D(`udo: Heute hat mich übrigens jemand um ein Autogramm gebeten.
    rudi: Er redet von nichts anderem mehr.
    chris: Du hast es verdient, Udo.`)},
 async tritt(){const f=F();if(S_().ch!=6)return D(`ich: Er ist kaputt. Wir verstehen uns.`);if(f.tritt)return D(`ich: Noch mal? Ich bin doch kein Tier. Und mein Zeh ist auch nur ein Mensch.`);
  await D(`chris: Das ist für alle, die je einen halben Fünfer bekommen haben!`);sfx('stempel');await wait(400);f.tritt=1;sfx('kasse');give('muenze');await D(`lorenzo: Ein Euro! Er hat geblutet!
   chris: Und ich auch. Im Schuh.`)},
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
gang:{musik:3,walk:S=>[50,S.ch>=5?900:630,346,390],
 cast:S=>[{id:'sperling',x:S.ch>=5?800:700,y:344,dir:-1}].concat(S.ch==4&&S.f.lesertot&&!S.f.prinzip?[{id:'udo',x:138,y:350,dir:1}]:[],S.ch==5&&S.f.klopf?[{id:'stempel',x:436,y:300,dir:1}]:[]),
 async enter(){const f=F(),S=S_();
  if(S.ch==4&&!f.i2){put('rudi',150,350,1);put('udo',50,345,1);await D(`rudi: Hinter dieser Tür sitzt Ihr Freund. Ab hier übernimmt der Kollege Sperling.
    udo: Viel Glück. Er hat heute schon einen Yucca-Baum verhaftet.`);walk('rudi',-60,350);await walk('udo',-60,345);remove('rudi');remove('udo');await D(`sperling: Ausweis!`);f.i2=1}
  if(S.ch==5&&!f.i3){f.i3=1;await D(`sperling: Schon fertig? Sie weinen ja gar nicht.
    chris: Ich brauche einen Stempel.
    sperling: Den großen? Den hat die Kollegin von der Passkontrolle. Sie macht hier nachmittags die Kasse.
    chris: Da steht "Kasse zu".
    sperling: Klopfen Sie. Aber höflich. Sie hat ein Gehör für Unhöflichkeit.`)}
  if(S.ch==6&&!f.i1){await card(6);await D(`sperling: Die Herren dürfen gehen. Mit Beleg! Ich bin gerührt.
    lorenzo: Wo geht es raus?
    sperling: Immer den Schildern nach.
    chris: Da hängen keine Schilder.
    sperling: Dann immer der Hoffnung nach.`);f.i1=1}},
 hs:[
  {id:'zurueck',n:'Zum Terminal',r:[26,90,90,212],at:S=>S.ch==4&&S.f.lesertot&&!S.f.prinzip?[226,356]:[75,350],dir:-1,d:'use',exit:1,use:()=>{const f=F(),c=S_().ch;if(c==5)return D(`ich: Ohne Beleg kein Lorenzo. Ohne Lorenzo kein Bier. Ich bleibe hier.`);
   if(c==4&&f.lesertot&&!f.prinzip)return RAEUME.gang.prinzip();return go('terminal',868,352,-1)}},
  {id:'monat',n:'Mitarbeiter des Monats',r:[156,94,110,94],at:[230,352],d:'look',look:'Mitarbeiter des Monats: niemand. Zum 63. Mal in Folge.'},
  {id:'leser',n:'Kartenlesegerät',r:[446,184,50,48],at:[470,354],d:'look',if:S=>!(S.ch==5&&S.f.klopf),look:S=>S.f.lesertot||S.ch>4?'Es raucht noch ein wenig. Ruhe in Frieden.':'Ein Kartenlesegerät. Auf dem Display steht "Bitte nicht".',
   use:()=>has('karte')&&S_().ch==4?RAEUME.gang.zahl():D(`ich: Ich habe es schon genug gequält.`),items:{karte:()=>S_().ch==4?RAEUME.gang.zahl():D(`ich: Ich habe es schon genug gequält.`),geld:'Fünfer in den Kartenschlitz? Das machen nur Lorenzo und meine Tante.'}},
  {a:'stempel',if:S=>S.ch==5,at:[330,356],dir:1,d:'talk',look:'Frau Stempel. Nachmittags macht sie die Kasse. Das heißt: Sie macht sie zu.',talk:()=>RAEUME.gang.kasse(),
   items:{duftausweis:()=>RAEUME.gang.kasse(),bierdeckel:()=>D(`stempel: Ich verleihe Stempel. Ich stemple nicht. Das wäre ja Arbeit.`),karte:()=>D(`stempel: Karte? Sehen Sie sich mal an, was aus dem Lesegerät geworden ist.`),stift:()=>D(`stempel: Ein Stift ohne Kette. Früher hätte ich dafür Alarm ausgelöst. Man wird milde.`)}},
  {id:'kasse',n:'Kasse',r:[340,86,196,160],at:[400,354],d:'use',look:'"Kasse zu." Die ehrlichste Behörde des Landes.',use:()=>S_().ch==5?RAEUME.gang.kasse():D(`ich: Ich klopfe ... "Kasse zu!", ruft die Kasse.`),talk:()=>S_().ch==5?RAEUME.gang.kasse():D(`ich: Ich klopfe ... "Kasse zu!", ruft die Kasse.`)},
  {id:'pflanze',n:'Yucca-Palme',r:[832,196,90,140],at:S=>[S.ch>=5?870:620,352],d:'look',look:'Sie trägt eine winzige Handschelle.',talk:'Wie lange haben sie dir gegeben?'},
  {id:'tuer',n:'Tür zum Verhörzimmer',r:[646,34,142,268],at:S=>[S.ch==5?700:628,352],dir:1,d:'use',exit:1,use:()=>S_().ch==6?D(`lorenzo: Nein. Nein, nein, nein. Falsche Richtung.`):S_().ch==5?go('verhoer',850,352,-1):RAEUME.gang.sperling()},
  {a:'sperling',at:S=>[S.ch>=5?730:622,354],dir:1,d:'talk',look:'Beamter Sperling. Er versperrt den Weg mit der Hingabe eines Balkens.',talk:()=>RAEUME.gang.sperling(),
   items:{ausweis:()=>RAEUME.gang.nein(),duftbaum:()=>D(`sperling: Ein Duftbaum ist kein Ausweisdokument. Auch wenn er mehr Persönlichkeit hat.`),
    duftausweis:()=>RAEUME.gang.ausweisen(),karte:()=>D(F().id?`sperling: Karte? Bitte ans Lesegerät da drüben.`:`sperling: Eine Bankkarte beweist nur, dass Sie Schulden haben. Ausweis!`),geld:()=>RAEUME.gang.durch(),quittung:()=>D(`sperling: Ein prachtvoller Stempel. Darf ich mal riechen? ... Hefeweizen.`)}},
  {a:'udo',if:S=>S.ch==4,at:[226,356],dir:-1,d:'talk',look:'Udo steht im Weg. Er kann das sehr gut. Er hat ein Zertifikat.',take:'Ich bräuchte einen Gabelstapler. Und seine Einwilligung.',talk:()=>RAEUME.gang.prinzip(),items:{duftausweis:()=>D(`udo: Der Ausweis ist zum REINKOMMEN. Zum Rauskommen gibt es keinen.`),karte:()=>D(`udo: Ich bin unbestechlich. Und Sie sind im Minus.`)}},
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Endlich wieder vereint.',talk:()=>RAEUME.terminal.plausch()}
 ],
 async prinzip(){const f=F();f.pr=f.pr||0;
  if(!f.pri){f.pri=1;await D(`udo: Halt! Hier geht keiner raus.
    chris: Ich will nur Geld holen.
    udo: Wer im Sicherheitsbereich ist, bleibt im Sicherheitsbereich.
    chris: Moment mal. Ich bin FREIWILLIG hier!
    udo: Das sagen hier alle.
    chris: Bei mir stimmt es! Ich bin mit dem TAXI gekommen! Wer lässt sich denn mit dem Taxi verhaften?
    sperling: 2017 hatten wir mal einen.
    chris: Ich gehe, wann ich will! Ich will gar nicht gehen. Aber wenn ich wollte, dann WÜRDE ich!
    udo: Und wollen Sie?
    chris: Darum geht es nicht! Es geht ums PRINZIP!`)}
  else await D(`udo: Na? Immer noch freiwillig hier?
    chris: Freiwilliger denn je!`);
  const R=[[`udo: Vorschrift ist Vorschrift. Drin ist drin.`,
    [['Bin ich verhaftet? Nein? Dann bin ich Besuch. Und Besuch darf gehen.','ja'],['Lassen Sie mich durch, ich bin Arzt!','a'],['Ich will doch gar nicht weg!','b']],
    {ja:`udo: Hm. Besuch. Besuch darf gehen. Meistens hofft man sogar darauf.`,a:`udo: Was für ein Arzt?
      chris: ... Innenarzt.
      udo: Dann bleiben Sie ja am besten drinnen.`,b:`udo: Dann ist ja alles gut.
      chris: NEIN! Ich will nicht weg, aber ich will weg KÖNNEN!
      udo: Das ist mir zu hoch. Und ich bin zwei Meter groß.`}],
   [`udo: Und wenn Sie einfach verschwinden? Ohne Ihren Freund?`,
    [['Dann treffe ich Sie da, wo es wehtut!','a'],['Ich kam freiwillig, ich gehe freiwillig, ich komme freiwillig wieder.','ja'],['Behalten Sie Lorenzo eben als Pfand!','b']],
    {ja:`udo: Dreimal freiwillig? Das ist mehr, als ich in meiner ganzen Dienstzeit geschafft habe.`,a:`udo: Das ist der Rücken. Jeder weiß das. Bitte nicht.
      chris: ... Entschuldigung. Wird es denn besser?
      udo: Im Sommer schon.`,b:`udo: Den haben wir schon. Man kann nichts verpfänden, was schon verhaftet ist.`}],
   [`udo: Aber wenn ich jetzt zur Seite gehe, sieht es aus, als hätte ich verloren.`,
    [['Sie HABEN verloren!','a'],['Dann klettere ich eben über Sie drüber!','b'],['Sie weichen nicht. Sie GEWÄHREN. Das ist eine Amtshandlung.','ja']],
    {ja:`udo: Ich ... gewähre. Oh. Das fühlt sich groß an.`,a:`udo: Dann bleibe ich erst recht stehen. Ich kann das bis Donnerstag.`,b:`udo: Bis zur Schulter schaffen es viele.`}]];
  while(f.pr<3){const [frage,o,r]=R[f.pr];await D(frage);const a=await choose(o.concat([['Ich denke noch mal darüber nach. Freiwillig.','x']]));
   if(a=='x')return D(`udo: Lassen Sie sich Zeit. Ich stehe gern.`);
   if(a=='ja'){f.pr++;sfx('treffer');Spiel.wackel('udo')}await D(r[a])}
  f.prinzip=1;await card(0,'Überredungskunst +1');
  await D(`udo: Hiermit gewähre ich. Sie dürfen gehen.
    chris: Danke. Ich bleibe.
    udo: WAS?
    chris: Ich wollte ja nie gehen. Ich wollte nur gehen DÜRFEN.
    sperling: Und das Geld?`);await wait(600);await D(`chris: ... Stimmt. Ich gehe doch. Aber weil ICH es will!
    udo: Ein freier Mann. Wunderschön. Und heute hat mich sogar noch jemand um ein Autogramm gebeten.
    chris: ... Ach was.`);await walk('udo',-60,348);remove('udo')},
 async kasse(){const f=F();
  if(has('amtsstempel'))return D(`stempel: Bringen Sie ihn heil zurück. Er hat Höhenangst.`);
  if(!f.belegfrage)return D(`ich: Ich klopfe ... "Kasse zu!", ruft die Kasse.`);
  if(!f.klopf){sfx('stempel');await wait(500);await D(`stempel: Kasse ist ZU!
     chris: Ich will gar nichts bezahlen! Ich brauche nur einen Stempel!
     stempel: ... Er will nichts bezahlen. Endlich mal ein Angebot.`,{stempel:'Stimme hinter der Kasse'});f.klopf=1;put('stempel',436,300,1);redraw();sfx('plopp');
   await D(`stempel: Welcher Stempel?
     chris: "BEZAHLT".
     stempel: Den Großen? Meinen WALTER? Den verleihe ich nicht an jeden.`)}
  for(;;){const a=await choose([['Der Stempel ist für einen guten Zweck. Für Lorenzo.','l'],['Sie haben heute noch gar nicht geblinzelt. Beeindruckend.','ja'],['Geben Sie her, ich bin betrunken und ehrlich!','b'],['Ich komme gleich wieder.','x']]);
   if(a=='l')await D(`stempel: Der mit dem Vokuhila und dem Durst? Der hat meine Quote verdorben. Ich musste ihn WILLKOMMEN heißen.`);
   if(a=='b')await D(`stempel: Beides glaube ich Ihnen. Beides reicht nicht.`);
   if(a=='x')return D(`stempel: Dann ist die Kasse so lange zu.`);
   if(a=='ja'){await D(`stempel: Seit 1994. Das hat noch nie jemand bemerkt.
      stempel: ... Na gut. Walter gegen Pfand. Ihren Ausweis, bitte.
      chris: Meinen Ausweis? Mit dem Foto?
      stempel: Ein Duftbaum. Sie haben sich gut gehalten.
      chris: Bitte schauen Sie NIEMALS darunter.
      stempel: Ich bin Beamtin. Ich schaue überall drunter. Aber ich sage nichts.`);drop('duftausweis');sfx('plopp');give('amtsstempel');return}}},
 nein:()=>D(`chris: Hier ist mein Aus... nein. NEIN!
   chris: Das Foto! Das Kuhkostüm! Das zeige ich niemandem!
   chris: Ich müsste das Foto irgendwie überkleben.`),
 async sperling(){const f=F(),c=S_().ch;if(c==6)return D(`sperling: Gehen Sie nur. Alle gehen immer.`);
  if(c==5)return D(has('amtsstempel')?`sperling: Sie haben WALTER! Darf ich ihn mal halten? ... Schwer. Wie die Verantwortung.`:`sperling: Die Kollegin sitzt hinter der Kasse. Klopfen Sie. Loben Sie. Sie wird selten gelobt.`);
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
 async ausweisen(){const f=F();if(S_().ch==5||f.id)return D(`sperling: Den kenne ich schon. Ich habe heute noch Kopfschmerzen davon.`);f.id=1;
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
   sperling: Irgendwo im Flughafen. Folgen Sie den Flüchen.`);put('udo',-40,350,1);await walk('udo',138,350);await D(`udo: Habe ich da "Flughafen" gehört? Will hier etwa jemand GEHEN?`)},
 async durch(){await D(`sperling: 812 Euro 50 in bar? In FÜNFERN?
   chris: Der Automat hatte eine Meinung.
   sperling: Sie sind zurückgekommen. Freiwillig. Udo wird weinen.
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
   automat: Bevor Sie Ihr Geld erhalten: Sind Sie ein Mensch?`);
  let b=await choose([['Ja.',0],['Seit ungefähr fünf Uhr nicht mehr ganz.',1],['Sind SIE denn einer?',2]]);
  await D(b==0?`automat: Das sagen alle Roboter.`:b==1?`automat: Ehrlichkeit erkannt. Das kann kein Roboter.`:`automat: ... Darüber möchte ich nicht sprechen.`);
  await D(`automat: Kurze Umfrage. Wie zufrieden sind Sie mit Ihrem Kontostand?`);
  b=await choose([['Sehr zufrieden.',0],['Ich schaue da nie hin.',1],['GELD! JETZT!',2]]);
  await D(b==0?`automat: Wir haben nachgesehen. Sie lügen.`:b==1?`automat: Wir schon. Wir haben ein Foto davon im Pausenraum.`:`automat: Vielen Dank. Ihre Meinung ist uns egal.`);
  await D(`ich: "Dieser Automat gibt heute nur Fünfer aus."`);await wait(600);sfx('kasse');give('geld');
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
  {id:'koffer',n:S=>S.f.anh?'Namenloser Koffer':'Einsamer Koffer',r:[422,198,90,68],at:[466,352],d:'look',look:S=>S.f.anh?'Jetzt weiß er nicht mal mehr, wie er heißt.':'Ein Koffer, den niemand abholt. An seinem Griff baumelt ein Kofferanhänger.',open:'Er ist voller einzelner Socken. HIER landen die also!',use:()=>RAEUME.gepaeck.anh(),take:()=>RAEUME.gepaeck.anh()},
  {id:'band',n:'Gepäckband',r:[226,232,514,100],at:[466,352],d:'look',look:'Das Band dreht sich im Kreis. Wie die Gespräche mit Beamten.',use:'Mitfahren? Verlockend. Beim letzten Mal bin ich in Oslo gelandet.'},
  {id:'wagen',n:'Gepäckwagen',r:[752,220,166,116],at:[730,354],dir:1,d:'look',look:'Eine Reihe Gepäckwagen, angekettet. Pfand: ein Euro.',
   take:()=>RAEUME.gepaeck.wagen(),use:()=>RAEUME.gepaeck.wagen(),open:()=>RAEUME.gepaeck.wagen(),items:{muenze:()=>RAEUME.gepaeck.wagen(),kleingeld:'Er nimmt nur einen ganzen Euro. Fünfer-Münzen findet er unter seiner Würde.',karte:'Kein Kartenschlitz. Nur ein Münzschlitz und ein höhnisches Grinsen.'}},
  {a:'gerda',at:[262,356],dir:-1,d:'talk',look:'Oma Gerda. Ohne Heizdecke, aber mit viel Wärme im Blick. Der Zorn, nehme ich an.',
   async talk(){const f=F();if(f.gerdaOk)return D(`gerda: Günther und ich haben uns viel zu erzählen. *seufz*`);
    await D(`chris: Hätten Sie vielleicht 2 Euro 40 für uns? Für die Bahn?
     gerda: Ich habe achtundvierzigmal fünf Cent. Frisch vom Automaten. Aber die gebe ich nur für etwas mit Gefühl.
     gerda: Mein verstorbener Günther hatte so einen herrlichen grauen Vokuhila ...
     gerda: Ach, wenn ich nur etwas hätte, das mich an ihn erinnert!
     lorenzo: Warum gucken mich jetzt alle an?`)},
   items:{peruecke:async()=>{drop('peruecke');F().gerdaOk=1;F().ohnehaar=1;sfx('plopp');redraw();await D(`chris: Für Sie. Struppig, grau und mit Zitrusnote.
      gerda: GÜNTHER! Genau so hat er gerochen! Er war Hausmeister!
      gerda: Hier, mein Junge. 2 Euro 40. Und kauft euch bloß einen Fahrschein! Günther hat nie einen gekauft.
      lorenzo: Und was ist aus ihm geworden?
      gerda: Kontrolleur.`);give('kleingeld');await D(`lorenzo: Mein Kopf fühlt sich nackt an.`)},
     quittung:()=>D(`gerda: Bierdeckel habe ich genug, Schätzchen.`),muenze:()=>D(`gerda: Behalt deinen Euro, Schätzchen. Du siehst aus, als bräuchtest du ihn.`)}},
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Lorenzo schaut den Koffern nach. Er beneidet sie um ihre Orientierung.',talk:()=>RAEUME.terminal.plausch()}
 ],
 async anh(){const f=F();if(f.anh)return D(`chris: Den Koffer selbst brauchen wir nicht. Wir brauchen nur seine Identität.`);f.anh=1;sfx('plopp');give('anhaenger');redraw();await D(`chris: Ein Kofferanhänger. "Hilfe, mir ist schwindelig."
   lorenzo: Ist das nicht Diebstahl?
   chris: Es ist eine Namensänderung.`)},
 async wagen(){const f=F();if(f.wagen)return D(`lorenzo: Einer reicht. Ich will hier kein Imperium aufbauen.`);if(!has('muenze'))return D(`ich: Die sind angekettet. Ein Euro Pfand. Und ich habe keinen Euro.
    lorenzo: Der kaputte Geldautomat im Terminal hat vorhin so geklimpert.`);
  drop('muenze');sfx('kasse');f.wagen=1;give('wagen');redraw();await D(`chris: So. Ein Gepäckwagen.
   lorenzo: Wir haben doch gar kein Gepäck.
   chris: Noch nicht. *schaut Lorenzo an*
   lorenzo: Warum guckst du so?`)}
},
bahnsteig:{musik:3,walk:[60,900,346,390],
 cast:S=>[{id:'schaffner',x:716,y:344,dir:-1}].concat(S.f.alsKoffer?[{id:'koffer',x:430,y:358,dir:1}]:[]),
 async enter(){const f=F();if(f.i4)return;f.i4=1;await D(`lorenzo: Da ist sie. Die Terminalbahn. Sie hat sich kein bisschen verändert.
   chris: Atmen, Lorenzo.
   schaffner: Fahrscheine, bitte!
   chris: Sie? Sie waren doch eben noch am Bahnhof!
   schaffner: Spätschicht. Hier geht es wenigstens pünktlich im Kreis.
   lorenzo: Ich steige da NUR mit Fahrschein ein. Ich gehe nie wieder zurück zu Griesgram.`)},
 hs:[
  {id:'zurueck',n:'Zum Terminal',r:[26,90,90,212],at:[75,352],dir:-1,d:'use',exit:1,use:()=>F().alsKoffer?D(`koffer: Nicht zurück! Koffer fahren nur vorwärts!`):go('terminal',85,356,1)},
  {id:'automat',n:'Fahrscheinautomat',r:[150,112,104,196],at:[206,352],d:'use',look:'"Einzelfahrt: 2,40 Euro. Gilt für 1 Person und 1 Gepäckstück. Nur Münzen."',use:()=>RAEUME.bahnsteig.kauf(),
   items:{kleingeld:()=>RAEUME.bahnsteig.kauf(),muenze:'Zu wenig. Und den Euro brauche ich vielleicht noch für etwas mit Rädern.',karte:'Kartenzahlung? Der Automat hat kurz gelacht und dann "Nein" gedruckt.',quittung:'Der Automat akzeptiert keine Bierdeckel. Barbarei.'}},
  {id:'entwerter',n:'Entwerter',r:[286,176,44,76],at:[308,352],d:'look',look:'Ein Entwerter. Er nimmt Dingen ihren Wert. Beruflich.',use:'Ich stecke meinen Finger rein ... "Ungültig". Das ist hart.',
   items:{fahrschein:async()=>{drop('fahrschein');sfx('stempel');await wait(300);give('fahrscheinok');await D(`lorenzo: *schluchz* Dieses Geräusch ... Jahre zu spät ...
      chris: Na also. Gestempelt. Wie alles heute.`)},quittung:'Der ist schon gestempelt. Mehr Stempel verträgt er nicht.'}},
  {id:'plan2',n:'Streckenplan',r:[356,104,112,80],at:[410,354],d:'look',look:['Zwei Haltestellen: "Hier" und "Da".','Und Lorenzo ist 2009 zwischen beiden eingeschlafen.']},
  {a:'schaffner',at:[640,356],dir:1,d:'talk',look:'Der Schaffner. Er trägt die Mütze wie eine Entschuldigung.',talk:()=>RAEUME.bahnsteig.ein(),items:{fahrscheinok:()=>RAEUME.bahnsteig.ein(),fahrschein:()=>D(`schaffner: Der ist nicht entwertet. So wertvoll darf er nicht bleiben.`),quittung:()=>D(`schaffner: Ein Bierdeckel? Damit kommen Sie höchstens nach Bayern.`)}},
  {id:'bahn',n:'Terminalbahn',r:[490,96,180,200],at:[600,354],d:'use',exit:1,look:'Die Terminalbahn. Eine Station. Fahrzeit: 94 Sekunden. Vorstrafe: seit 2009.',use:()=>RAEUME.bahnsteig.ein()},
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:S=>S.f.wl?'Lorenzo sitzt Probe. Fehlt nur noch ein Anhänger, der beweist, dass er Gepäck ist.':'Lorenzo. Etwa eine Person. Leider.',talk:()=>RAEUME.bahnsteig.idee(),items:{wagen:()=>RAEUME.bahnsteig.pack('wagen'),anhaenger:()=>RAEUME.bahnsteig.pack('anhaenger'),fahrscheinok:()=>D(`lorenzo: Darf ich ihn halten? Nur kurz? ... Er ist wunderschön.`)}},
  {a:'koffer',at:[350,360],dir:1,d:'talk',look:'Ein stattlicher Koffer. Vollbart, zwei Beine, Übergewicht.',take:'Vierundneunzig Kilo. Der wird nicht getragen, der wird geschoben. Wie damals im Gedränge.',talk:()=>D(`chris: Wie fühlst du dich?
     koffer: Wie ein Koffer. Voll und missverstanden.
     chris: Koffer reden nicht.
     koffer: ... *stummes Koffergeräusch*`)}
 ],
 async kauf(){const f=F();if(has('fahrschein')||has('fahrscheinok'))return D(`ich: Mehr als einen kann ich mir nicht leisten.`);
  if(!has('kleingeld'))return D(`chris: 2 Euro 40, nur Münzen. Ich habe eine Bankkarte und einen gestempelten Bierdeckel.
    lorenzo: Wer hat denn heutzutage noch so viele Münzen?
    chris: Ich kenne da eine Dame. Sie hebt immer nur fünf Cent ab.`);
  drop('kleingeld');for(let i=0;i<4;i++){sfx('kasse');await wait(250)}await card(0,'Achtundvierzig Münzen später');give('fahrschein');
  await D(`chris: EIN Fahrschein. "Gilt für 1 Person und 1 Gepäckstück".
   lorenzo: Und ich?
   chris: Für einen zweiten reicht es nicht.
   lorenzo: Ich fahre NICHT schwarz, Chris! Lieber werde ich ... keine Ahnung ... GEPÄCK!`);await wait(700);await D(`chris: ... Sag das noch mal.`);f.gep=1},
 async idee(){const f=F();if(f.gep||has('wagen')||has('anhaenger'))return D(`chris: Du bräuchtest etwas mit Rollen. Und einen Anhänger.
   lorenzo: Ich habe Würde, Chris.
   chris: Die geben wir als Sperrgepäck auf.`);return RAEUME.terminal.plausch()},
 async pack(w){const f=F();if(!f.gep)return D(`lorenzo: Was hast du vor? Kauf erst mal einen Fahrschein!`);
  if(w=='anhaenger'&&!f.wl)return D(`lorenzo: Ein Anhänger allein macht noch kein Gepäck. Ich brauche Räder.`);
  drop(w);
  if(w=='wagen'){f.wl=1;sfx('stempel');return D(`chris: Setz dich.
     lorenzo: Auf den WAGEN?
     chris: Du wolltest Gepäck werden.
     lorenzo: Das war eine METAPHER!
     lorenzo: Na gut. Aber ohne Anhänger glaubt uns das keiner.`)}
  sfx('plopp');f.alsKoffer=1;f.duo=0;const l=S_().pos;remove('lorenzo');put('koffer',430,358,1);await D(`koffer: "Hilfe, mir ist schwindelig." Passt.
     chris: Perfekt. Du siehst aus wie ein Koffer mit Vollbart.
     koffer: Handgepäck. Bitte. So viel Selbstachtung muss sein.`)},
 async ein(){const f=F();
  if(!has('fahrscheinok'))return D(has('fahrschein')?`schaffner: Erst entwerten! Sonst ist er ja noch etwas wert.`:`schaffner: Fahrschein! Sonst rufe ich Kommissar Griesgram.
     lorenzo: NEIN!`);
  if(!f.alsKoffer)return D(`schaffner: "1 Person und 1 Gepäckstück". Ich zähle zwei Personen.
     chris: Er ist sehr ruhig.
     schaffner: Gepäck hat Räder. Und einen Anhänger. Das ist das Gesetz.`);
  walk('koffer',540,358);await walk('chris',450,360);face('chris',1);await D(`schaffner: Eine Person, ein Gepäckstück. Moment. Der Koffer hat einen BART.`);
  let a=await choose([['Das ist Fell. Wintermodell.',0],['Er war lange unterwegs.',1],['Sie sollten mal die Tasche sehen.',2]]);
  await D(a==0?`schaffner: Schick. Meine Frau hat einen Koffer mit Schlangenmuster. Der sagt aber nichts.
     koffer: Ich ja auch nicht!`:a==1?`schaffner: Das kenne ich. Nach meiner ersten Doppelschicht hatte ich auch einen.
     koffer: Hatschi!`:`schaffner: Lieber nicht. Ich bin verheiratet.
     koffer: *kicher*`);
  await D(`schaffner: ... Hat der Koffer gerade GESPROCHEN?`);
  for(;;){a=await choose([['Nein, hat er nicht. Oder, Lorenzo?',0],['Das ist die Sprachausgabe. "Bitte Abstand halten."',1],['Ich bin Bauchredner. Mit Koffer.',2]]);
   if(a==0){await D(`koffer: Nein.
      schaffner: Da! SCHON WIEDER!`);continue}
   await D(a==1?`koffer: Bitte Abstand halten. Dieser Koffer hat Durst.
      schaffner: Technik! Meiner kann nur rollen. Und das auch nur nach links.`:`koffer: Und ich bin gar nicht seine Hand.
      schaffner: Unglaublich! Man sieht Ihre Lippen kaum!`);break}
  await D(`schaffner: Einsteigen, bitte! Und halten Sie Ihren Koffer fest, er zittert.
   koffer: Das sind die Gefühle.`);
  drop('fahrscheinok');sfx('zug');walk('koffer',600,350);await walk('chris',560,352);await card(0,'Eine Station später');f.duo=1;f.alsKoffer=0;f.wagenda=1;await go('vorfahrt',330,356,1)}
},
vorfahrt:{musik:2,walk:[60,900,346,390],
 cast:S=>S.ch==4?[{id:'toni',x:812,y:346,dir:-1},{id:'udo',x:236,y:346,dir:1},{id:'rudi',x:336,y:352,dir:1}]:[{id:'toni',x:812,y:346,dir:-1}],
 async enter(){const f=F();if(S_().ch==4)return RAEUME.vorfahrt.ankunft();
  await D(`lorenzo: ICH BIN BAHN GEFAHREN! MIT FAHRSCHEIN! Als Koffer, aber LEGAL!
   chris: Ich bin stolz auf dich. Steig vom Wagen.
   lorenzo: FRISCHE LUFT! Kerosin! Zigarettenrauch! Herrlich!
   toni: Da seid ihr ja! Ich habe gewartet.
   chris: Die ganze Zeit? Mit laufender Uhr?
   toni: Selbstverständlich. Macht 340 Euro.`);
  for(let i=0;i<4;i++){const a=await choose([['Wir haben nur einen gestempelten Bierdeckel.',0],['Ist das viel für ein Taxi, das steht?',1],['Das zahlen immer noch die beiden Herren von der Sicherheit.',2]].slice(i==3?2:0));
   if(a==0)await D(`toni: Hübsch. Aber mein Tank läuft nicht mit Pappe.`);
   if(a==1)await D(`toni: Es steht nicht. Es wartet. Warten ist Handarbeit.`);
   if(a==2){await D(`toni: Stimmt! Ich habe ja die Unterschrift. Von mir aus fahren wir bis Portugal.
     lorenzo: Moment. Rudi und Udo zahlen unser TAXI?
     chris: Sie wissen es nur noch nicht. Ich wollte ihnen die Freude nicht verderben.
     chris: In die Schrumpelkammer, Toni! Rafa wartet!
     toni: Ich trinke aber nur Apfelschorle. Ich fahre.
     chris: So gehört sich das.`);break}}
  walk('lorenzo',640,350);await walk('chris',600,350);sfx('auto');await ch(7)},
 async ankunft(){const f=F();if(f.i0)return;f.i0=1;await card(4);
  await D(`toni: So. Flughafen. Macht 64 Euro 80.
   chris: Moment. *klopft Taschen ab* ... Ich habe Duftbaum. Hicks.
   rudi: Halt! Sind Sie Chris?
   chris: Kommt darauf an, wer fragt.
   udo: Wir. Rudi und Udo, Sicherheitsdienst. Herzlich willkommen am Flughafen!
   rudi: Wir hätten einen roten Teppich, aber der hatte kein Visum.
   udo: Wir bringen Sie zu Lorenzo. Dem Schwarzfahrer. Mein Beileid.`);await wait(500);
  face('chris',1);await D(`chris: Toni. Komm mal her. Siehst du die beiden da?
   toni: Die in Uniform?
   chris: Die zahlen.
   toni: Wissen die das?
   chris: Nein. Und das bleibt unser Geheimnis. Ich habe das gerade so bestimmt.
   toni: Mir egal, wer zahlt. Ich brauche eine Unterschrift auf der Rechnung. Und einer von denen muss mir zunicken.
   chris: Eine Unterschrift und ein Nicken. Kinderspiel.`);give('taxizettel')},
 hs:[{id:'taxi',n:'Taxi',r:[520,210,250,136],at:[640,356],d:'use',look:'Die Uhr läuft. Man hört sie förmlich grinsen.',use:'Ich bin doch gerade erst ausgestiegen. Mehr oder weniger elegant.'},
  {id:'eingang',n:'Eingang',r:[20,110,190,186],at:[150,350],dir:-1,d:'use',exit:1,look:'Der Flughafen. Von außen sieht er fast freundlich aus.',use:()=>D(`toni: Hey! Erst zahlen!
     chris: Ich arbeite daran!`)},
  {a:'toni',at:[740,360],dir:1,d:'talk',look:'Toni. Sein Blick sagt: 64 Euro 80. Seine Uhr sagt: 65.',talk:()=>D(F().nicken&&has('taxizettel')?`toni: Genickt haben sie. Sehr überzeugend. Fehlt noch die Unterschrift auf dem Zettel.`:has('taxizettel2')?`toni: Ist das die Unterschrift? Zeig mal her.`:`toni: Eine Unterschrift und ein Nicken. Dann warte ich hier, bis die Sterne verglühen. Mit laufender Uhr.`),
   items:{taxizettel:()=>D(`toni: Da fehlt die Unterschrift. Und deine zählt nicht, die kenne ich vom letzten Mal.`),taxizettel2:()=>RAEUME.vorfahrt.fertig(),karte:()=>D(`toni: Karte? Mein Taxi ist von 1985. Der Kassettenrekorder ist das Modernste daran.`),duftausweis:()=>D(`toni: Netter Versuch. Ich HABE schon einen Duftbaum.`),duftbaum:()=>D(`toni: Netter Versuch. Ich HABE schon einen Duftbaum.`)}},
  {a:'rudi',at:[420,362],dir:-1,d:'talk',look:'Rudi. Bewacht alles unterhalb von Udo.',talk:()=>RAEUME.vorfahrt.nicken(),items:{taxizettel:()=>D(`rudi: Lesen? Ich? Dafür haben wir Udo. Der ist näher am Licht.`)}},
  {a:'udo',at:[160,362],dir:1,d:'talk',look:'Udo. Er ist so groß, weil er den Horizont bewachen muss.',
   talk:()=>D(`chris: Udo, richtig? DER Udo?
     udo: Es gibt mehrere?
     chris: Nicht wie Sie. Sie sind eine Legende! Darf ich Sie um etwas bitten? Ich brauche nur kurz den richtigen Zettel.`),
   items:{taxizettel:async()=>{await D(`chris: Udo, ich bin Ihr größter Fan. Dürfte ich ein Autogramm haben?
      udo: Ein AUTOGRAMM? Von MIR?
      chris: Einfach hier unten. Über der Zahl. Achten Sie nicht auf die Zahl.
      udo: "Für Chris. Bleib sicher. Dein Udo."
      udo: Das hat mich noch nie jemand gefragt. *schnief*`);drop('taxizettel');sfx('stempel');give('taxizettel2');if(!F().nicken)await D(`ich: Die Unterschrift habe ich. Jetzt muss noch einer nicken. Rudi sieht aus wie ein Nicker.`)}}}
 ],
 async nicken(){const f=F();if(f.nicken)return D(`rudi: Mir tut der Nacken weh. Komisch.`);
  await D(`ich: Ich muss Rudi eine Frage stellen, auf die er einfach nicken MUSS.`);
  for(;;){const a=await choose([['Übernehmen Sie meine Taxirechnung?',0],['Hier sorgen doch SIE für die Sicherheit, oder?',1],['Sind Sie kleiner als Udo?',2],['Ich überlege noch.',3]]);
   if(a==0)await D(`rudi: Was für eine Taxirechnung?
     chris: Ich habe "Taxi" gesagt? Ich meinte "Praxis". Philosophisch.`);
   if(a==2)await D(`rudi: Ich bin nicht klein! Ich bin KOMPAKT!
     toni: Das war kein Nicken!`);
   if(a==3)return;
   if(a==1){Spiel.wackel('rudi');f.nicken=1;await D(`rudi: *nickt* Seit elf Jahren! Wir übernehmen hier die volle Verantwortung!
     chris: Hast du gehört, Toni? Die VOLLE Verantwortung!
     toni: Und genickt hat er auch.`);return}}},
 async fertig(){const f=F();if(!f.nicken)return D(`toni: Unterschrift: ja. Aber genickt hat noch keiner. Ich bin da altmodisch.`);
  drop('taxizettel2');sfx('kasse');await D(`toni: "Für Chris. Bleib sicher. Dein Udo." Rechtsgültig. Und rührend.
   toni: Dann warte ich hier. Mit laufender Uhr. Auf die Herren.
   chris: Lass dir Zeit. Die haben es ja.
   rudi: Folgen Sie uns. Und bitte im Gleichschritt, sonst wird Udo traurig.
   chris: Mit Vergnügen, die Herren. Sie sind HEUTE wirklich großzügig.
   udo: Wieso großzügig?
   chris: Mit Ihrer Zeit.`);walk('udo',30,346);walk('rudi',90,352);await walk('chris',150,352);await go('gang',90,350,1)}
},

/* ================= 7. KNEIPE ================= */
kneipe:{musik:4,walk:[60,920,350,392],
 cast:S=>S.ch==3?[{id:'gumo',x:786,y:352,dir:-1}]:[{id:'gumo',x:430,y:322,dir:1},{id:'rafa',x:690,y:358,dir:-1},{id:'toni',x:806,y:356,dir:-1}],
 async enter(){const f=F();if(S_().ch==3){if(f.i0)return;await card(3);await D(`chris: ... Bin unterwegs, Lorenzo! *klick*
    chris: Gumo! Ich muss los! Lorenzo sitzt im Verhör!
    gumo: Schon wieder? Was war es diesmal?
    chris: Schwarzfahren. 2009.
    chris: Mein ERSTER freier Abend, seit das Baby da ist! Miriam hat ihn GENEHMIGT! Schriftlich!
    gumo: Hm. Die Mühlen der Justiz haben keinen Fahrplan.
    chris: Ich nehme einfach ... hicks ... mein Auto.
    gumo: Chris. Du sitzt seit fünf Uhr hier und wartest auf Rafa. Du hattest drei Bier. Du fährst heute höchstens Aufzug.
    chris: Rafa! Der kommt ja gleich! Und dann bin ich weg! Der dreht durch!
    gumo: Dann schreib ihm eine Nachricht. Vorher gebe ich dir deine Brieftasche nicht.
    chris: Warum hast DU meine Brieftasche?
    gumo: Weil du sie mir um sechs gegeben hast. Mit den Worten: "Pass auf sie auf, sie ist schüchtern."`);f.i0=1;return}
  if(f.i1)return;await card(7);await D(`rafa: DA SEID IHR JA! Ich warte hier seit VIER STUNDEN!
   chris: Rafa! Hast du meine Nachricht bekommen?
   rafa: Auf einem BIERDECKEL! Mit KREIDE! Ich habe sie dreimal gelesen und zweimal draufgekleckert!
   lorenzo: Rafa! Ich war im Gefängnis!
   rafa: Und ICH war pünktlich! Fast! Zu Chris' Hochzeit kam ich einen TAG zu spät!
   chris: Du hast uns beim Frühstück mit Reis beworfen.
   rafa: Wir hatten alle einen verrückten Tag!
   gumo: Hinsetzen. Alle. Ihr seht aus wie der Boden meiner Fritteuse.
   lorenzo: Gumo! Bier! Viel Bier!
   toni: Für mich eine Apfelschorle!
   gumo: Tja. Da gibt es ein Problem. Der Zapfhahn klemmt. Seit genau vier Stunden.
   rafa: Ich habe VIER STUNDEN lang SPRUDEL getrunken, Chris. SPRUDEL.`);f.i1=1;f.runden=0},
 hs:[
  {id:'deckel',n:'Stapel Bierdeckel',if:S=>S.ch==3,r:[318,192,56,32],at:[340,358],d:'look',look:'Ein Stapel Bierdeckel. Das Notizbuch des kleinen Mannes.',use:'Ich könnte ein Kartenhaus bauen. Aber Lorenzo sitzt schon in einem Haus voller Karten. Und Stempel.',
   async take(){if(has('deckel')||F().nachricht)return D(`ich: Einer reicht. Ich schreibe eine Nachricht, keinen Roman.`);sfx('plopp');give('deckel');await D(`ich: Ein Bierdeckel. Vorne Werbung, hinten Platz für große Gedanken.`)}},
  {id:'tafel',n:'Punktetafel',r:[250,84,48,66],at:[272,358],d:'look',look:['Dartstand: Rafa 3, Chris 180.','Wir spielen, wer weniger hat.'],
   async take(){if(S_().ch!=3)return D(`ich: Die Kreide bleibt, wo sie ist. Sie hat genug angerichtet.`);if(has('kreide')||F().nachricht)return D(`ich: Kreide habe ich schon. Ich bin ja kein Lehrer.`);sfx('plopp');give('kreide');await D(`ich: Die Kreide liegt oben drauf. Zum Schreiben, nicht zum Essen. Das musste Gumo mir einmal erklären.`)},use:()=>RAEUME.kneipe.hs.find(h=>h.id=='tafel').take()},
  {id:'glas',n:'Leeres Bierglas',if:S=>S.ch==3&&!S.f.glas,r:[590,170,44,50],at:[610,358],d:'look',look:'Mein leeres Glas. Eben war es noch voll. So schnell geht das Leben.',use:'Leer. Ich habe schon zweimal nachgeschaut.',
   async take(){F().glas=1;give('glas');redraw();await D(`gumo: Das bringst du wieder!
     chris: Natürlich!
     gumo: Das hast du bei den anderen vierzehn auch gesagt.`)}},
  {id:'zapf',n:'Zapfhahn',if:S=>S.ch==7,r:[632,150,52,66],at:[600,358],dir:1,d:'use',look:S=>S.f.zapf?'Er läuft. Ich könnte weinen.':'Im Zapfhahn steckt ein Korken. Fest. Man müsste ihn mit etwas Spitzem herausholen.',
   use:()=>F().zapf?RAEUME.kneipe.runde():D(`ich: Da steckt ein Korken drin! Wie kommt ein Korken in einen Zapfhahn?
     gumo: Rafa wollte "nur mal kurz helfen".
     rafa: ICH WAR NERVÖS!
     ich: Wir brauchen etwas Spitzes.`),
   items:{pfeil:async()=>{drop('pfeil');sfx('plopp');await wait(300);F().zapf=1;redraw();await D(`chris: Ansetzen ... drehen ... und ...`);sfx('plopp');await D(`gumo: Er läuft! Er LÄUFT! Tagay, Freunde!
      lorenzo: Was heißt Tagay?
      gumo: Auf den Philippinen heißt das: Ein Glas geht herum, und keiner geht nach Hause.
      rafa: Das ist das schönste Wort, das ich je gehört habe.`)},quittung:'Zu weich. Und zu wertvoll.'}},
  {id:'bier',n:'Bier',if:S=>S.ch==7&&S.f.zapf,r:[452,166,140,60],at:[540,356],dir:-1,d:'use',look:'Goldgelb, mit Schaumkrone. Das einzige Gold, das mich je verstanden hat.',take:()=>RAEUME.kneipe.runde(),use:()=>RAEUME.kneipe.runde(),talk:'Hallo, mein Freund. Lange nicht gesehen.'},
  {id:'dart',n:'Dartscheibe',r:[158,86,94,96],at:[204,358],d:'look',look:S=>S.f.pfeil?'Die Scheibe ist jetzt pfeilfrei. Sie wirkt erleichtert.':'In der Mitte steckt ein Pfeil. Er steckt da seit der Wiedervereinigung.',
   take:()=>RAEUME.kneipe.pfeil(),use:()=>RAEUME.kneipe.pfeil()},
  {id:'foto',n:'Fernseher',r:[710,56,90,82],at:[730,372],d:'look',look:S=>S.ch==3?D(`tv: ... die Terminalbahn am Flughafen feiert heute ihr Jubiläum: ein ganzer Tag ohne Schwarzfahrer ...
     chris: Der Tag ist noch jung.`):D(`tv: ... und nun zum Wetter: Es wird morgen wieder ein Wetter geben ...
    ich: Endlich mal gute Nachrichten.`)},
  {id:'jukebox',n:'Jukebox',r:[850,120,100,182],at:[880,360],d:'use',look:'Sie hat nur ein einziges Lied. Aber das auf 80 Platten.',use:()=>{Spiel.musik((Spiel.mus+1)%5);return D(`ich: Ah, mein Lieblingslied! Glaube ich.`)}},
  {id:'raus',n:'Tür',r:[26,90,90,212],at:[80,358],dir:-1,d:'use',exit:1,look:'Der Ausgang. Die schwierigste Stelle in jeder Kneipe.',use:()=>S_().ch==3?(F().nachricht?go('strasse',106,348,1):D(`gumo: Ohne Nachricht für Rafa und ohne Brieftasche? Wo willst du denn hin?
     chris: Stimmt. Ich brauche etwas, worauf man schreibt, und etwas, womit man schreibt.`)):D(`ich: Gehen? JETZT? Da steht doch noch Bier!`)},
  {a:'gumo',at:S=>S.ch==3?[700,362]:[440,356],dir:1,d:'talk',look:'Gumo, der Wirt der Schrumpelkammer. Kurze Hose, T-Shirt, Glatze. Sommer wie Winter. Er sagt, die Kälte habe Respekt vor ihm.',take:'Den hebt niemand hoch. Den hebt nur gute Laune.',
   talk:()=>S_().ch==3?RAEUME.kneipe.gumo3():RAEUME.kneipe.gumo7(),
   items:{nachricht:()=>RAEUME.kneipe.abgabe(),deckel:()=>D(`gumo: Leer. Wie dein Glas. Schreib erst etwas drauf.`),kreide:()=>D(`gumo: Ohne Bierdeckel ist das nur eine Drohung an meine Theke.`),glas:()=>D(`gumo: Voll machen? Du hast gleich einen Termin mit der Justiz.`),pfeil:()=>D(`gumo: Nicht mir. Dem Zapfhahn!`),quittung:()=>D(`gumo: "Bezahlt"? Netter Versuch. Der Deckel gilt nur für Behörden.`)}},
  {a:'rafa',at:[610,362],dir:1,d:'talk',look:'Rafa. Der einzige Mensch, der aus Wut pünktlicher wird.',talk:()=>RAEUME.kneipe.rafa(),items:{pfeil:()=>D(`rafa: Gib den bloß nicht mir. Du kennst die Punktetafel.`),quittung:()=>D(`rafa: Ist das ein amtlicher Bierdeckel? Darf ich ihn rahmen?`)}},
  {a:'toni',if:S=>S.ch==7,at:[730,364],dir:1,d:'talk',look:'Toni nippt an seiner Apfelschorle. Ein Mann mit Verantwortung.',talk:()=>D(`toni: Die Uhr läuft übrigens immer noch.
     chris: Auf die Herren vom Sicherheitsdienst?
     toni: Auf die Herren vom Sicherheitsdienst.
     chris: Prost, Toni.`)},
  {a:'lorenzo',if:S=>S.ch==7,at:null,d:'talk',look:'Mein bester Freund. Vorbestraft, aber herzlich.',talk:()=>D((F().runden||0)<3?`chris: War es das wert?
     lorenzo: Frag mich nach dem nächsten Bier.`:`lorenzo: Chris ... du bissst der bessste Mensch, der mich je als Koffer verkleidet hat.
     chris: Dasss isss das Schönsste, was je ein Mensch zu mir gesagt hat.`)}
 ],
 async gumo3(){const f=F();for(;;){const a=await choose([f.nachricht?['Sag Rafa, es tut mir leid.','leid']:['Gib mir bitte meine Brieftasche.','geld'],['Kannst du mir 812 Euro 50 leihen?','leihen'],['Warum heißt die Kneipe eigentlich Schrumpelkammer?','name'],['Ist dir in der kurzen Hose nie kalt?','hose'],['Ich muss los.','ende']]);
   if(a=='geld')await D(`gumo: Erst die Nachricht für Rafa. Ich lüge ihn nicht wieder an.
     chris: Du hast ihn angelogen?
     gumo: Letztes Mal habe ich gesagt, du seist kurz tanken. Das war im August.
     gumo: Nimm einen Bierdeckel vom Stapel. Und Kreide von der Punktetafel.`);
   if(a=='leid')await D(`gumo: Mache ich. Er wird schreien. Dann wird er Sprudel bestellen. Dann wird er weinen.
     chris: Du kennst ihn gut.`);
   if(a=='leihen')await D(`gumo: Chris, dein Deckel hier hat zwei Seiten. BEIDE voll. Ich habe unten angebaut.
     chris: Also nein.
     gumo: Das ist ein sehr liebevolles Nein.`);
   if(a=='name')await D(`gumo: Mein Vorgänger hieß Schrumpel. Und es war seine Kammer.
     chris: Ich dachte immer, wegen der Gäste.
     gumo: Das kam mit der Zeit dazu.`);
   if(a=='hose')await D(`gumo: Ich habe 2004 eine lange Hose getragen. Einen ganzen Tag. Es war eine Hochzeit.
     chris: Und?
     gumo: Sie sind geschieden.
     chris: ... Danke, dass du bei MEINER Hochzeit abgesagt hast.`);
   if(a=='ende')return D(f.nachricht?`gumo: Lauf! Und Finger weg vom Auto!`:`gumo: Du musst schreiben. DANN musst du los.`)}},
 async abgabe(){const f=F();drop('nachricht');f.nachricht=1;await D(`gumo: "Lieber Rafa, bin gleich zurück. Flughafen, Polizei, Lorenzo. Fang schon mal an. Dein Chris."
   gumo: Das ist wunderschön. Du hast "Polizei" mit Herzchen geschrieben.
   chris: Es sollte ihn beruhigen.
   gumo: Hier, deine Brieftasche. Ausweis und Bankkarte. Geld war keins drin.`);give('ausweis');give('karte');await D(`chris: War da vorher welches drin?
   gumo: Seit ich dich kenne nicht.
   gumo: Und Chris: Du hast getrunken. Das Auto bleibt STEHEN.`)},
 async gumo7(){const f=F();for(;;){const a=await choose([['Kann man bei dir mit Bierdeckel zahlen?',0],['Wie war Rafa in den vier Stunden?',1],['Hast du etwas zu essen?',2],['Prost, Gumo.',3]]);
   if(a==0)await D(`gumo: Mein Freund, bei mir zahlt man NUR mit Bierdeckel. Trinkt aus!`);
   if(a==1)await D(`gumo: Stunde eins: Wut. Stunde zwei: Trauer. Stunde drei: Er hat meinen Zapfhahn repariert.
     rafa: GEHOLFEN! Ich habe GEHOLFEN!`);
   if(a==2)await D(`gumo: Adobo. Nach dem Rezept meiner Lola. Schmort seit heute Morgen.
     lorenzo: Wer ist Lola?
     gumo: Meine Großmutter. Lola heißt Oma. Und wer den Teller nicht leer isst, bekommt es mit ihr zu tun.
     lorenzo: Nach der Suppe im Gefängnis esse ich auch den Teller.`);
   if(a==3)return D(f.zapf?`gumo: Tagay!`:`gumo: Prost womit? Erst der Zapfhahn!`)}},
 async rafa(){const f=F();if(!f.erzaehlt){f.erzaehlt=1;await D(`rafa: So. Jetzt will ich die GANZE Geschichte. Was ist passiert?`);
   const a=await choose([['Lorenzo ist 2009 eine Station schwarzgefahren.',0],['Wir haben gegen zwölf Polizisten gekämpft. Mit Säbeln.',1],['Ich habe jemandem ein Kuhkostüm verheimlicht.',2]]);
   await D(a==0?`rafa: EINE Station? Dafür habe ich vier Stunden SPRUDEL getrunken?
     lorenzo: Eigentlich zwei. Ich bin eingeschlafen.`:a==1?`lorenzo: Es war einer. Mit einem Stempel.
     rafa: Die Version mit den Säbeln nehme ich trotzdem.`:`rafa: Das vom Karneval? Das habe ich als Bildschirmschoner.
     chris: ... Seit wann?
     rafa: Seit Karneval.`);return}
  if(!f.pfeil)return D(`chris: Rafa, wir brauchen etwas Spitzes für den Zapfhahn.
    rafa: In der Dartscheibe steckt ein Pfeil. Aber der sitzt fest wie Lorenzos Ausreden.
    rafa: Ich bin sauer genug, um ihn rauszuziehen. Sag einfach Bescheid, wenn du davorstehst.`);
  await D((f.runden||0)<3?`rafa: Wisst ihr, was das Schlimmste an Sprudel ist? Er gibt einem Hoffnung. Und dann ist es nur Luft.`:`rafa: Ich bin gar nicht mehr sauer. Ich bin nur noch ... rund.`)},
 async pfeil(){const f=F();if(S_().ch==3)return D(`ich: Er steckt fest. Und ich ziele heute schlecht. Beides seit Jahren.`);
  if(f.pfeil)return D(`ich: Mehr Pfeile gibt es nicht. Gumo hat sie eingesammelt. Nach dem Vorfall.`);
  if(!f.erzaehlt)return D(`ich: Hngh ... er steckt zu fest. Ich brauche jemanden mit aufgestauter Wut.
    ich: Rafa! Ich sollte erst mal mit Rafa reden.`);
  await D(`chris: Rafa! Denk an den Sprudel!`);await walk('rafa',290,362);await D(`rafa: VIER! STUNDEN! SPRUDEL!`);sfx('stempel');Spiel.wackel('rafa');await wait(400);f.pfeil=1;give('pfeil');redraw();
  await D(`gumo: Der steckte da seit 1990!
   rafa: Ich fühle mich viel besser.`);await walk('rafa',690,358);face('rafa',-1)},
 async runde(){const f=F();f.runden=(f.runden||0)+1;const n=f.runden;sfx('prost');Spiel.schwips(n);redraw();await wait(500);
  if(n==1)return D(`lorenzo: Auf die Freiheit!
    chris: Auf 162 Fünfer!
    lorenzo: Und einen halben!
    rafa: Auf BIER! Das kein SPRUDEL ist!`);
  if(n==2)return D(`chris: Auf Frau Stempel!
    lorenzo: Auf den Mann mit der Salzstange! Möge er nie aufwachen!
    rafa: Das klingt falsch.
    lorenzo: Es war lieb gemeint!`);
  if(n==3)return D(`lorenzo: Auf Chrisss! Der mich gerettet hat!
    chris: Mit nichtsss als einem Duftbaum und meinem guten Aussehen!
    rafa: Also mit einem Duftbaum.`);
  if(n==4)return D(`lorenzo: Auf Kalle! Und seinen Keksss!
    rafa: Wer issst Kalle?
    lorenzo: Ein Mann, der nur kurzzz auf dem Klo war.
    chris: Und auf den KLEINEN! Möge er immer einen Fahrschein haben!`);
  if(n==5)return D(`chris: Ich liebe diesssen Bierdeckel.
    rafa: Ich liebe diesssen Tresen.
    gumo: Der Tresen hat einen Freund, Rafa.
    toni: Ich sage nur: Die Uhr läuft.`);
  f.ende=1;redraw();
  await D(`lorenzo: Nie wieder ... nie wieder fahre ich ohne Fahrschein ...
   rafa: Aber heute hattet ihr doch einen, oder?
   chris: Natürlich. EINEN.
   rafa: ... Für zwei?
   tv: Wir unterbrechen für eine Eilmeldung. In der Terminalbahn wurde ein SPRECHENDER KOFFER gesichtet.`);await wait(900);
  await D(`lorenzo: Chris.
   chris: Lorenzo.
   tv: Am Schalter wurde ein Ausweis gefunden. Auf dem Foto klebt ein Duftbaum. Darunter: eine halbe Kuh.
   chris: NEIN! Mein PFAND!`);
  sfx('alarm');put('griesgram',-40,356,1);await walk('griesgram',88,356);
  await D(`griesgram: SO! WER VON EUCH WAR DER KOFFER?!`);await wait(1000);
  await D(`griesgram: Und draußen stehen zwei Kollegen mit einer Taxirechnung über 1.100 Euro!
   toni: 1.104. Die Uhr läuft.
   lorenzo: Gumo? Hast du einen Hinterausgang?
   gumo: Durch die Küche, dann links. Und nehmt das Adobo mit.
   rafa: Ich bin gerade erst ANGEKOMMEN!`);
  walk('lorenzo',1010,360);walk('rafa',1040,372);await walk('chris',1020,366);
  await D(`gumo: Setz dich, Egon. Schwarzfahren kostet hier nichts.`);await wait(900);
  await D(`griesgram: ... Ein kleines.`);sfx('ring');await wait(500);await D(`gumo: Schrumpelkammer, Gumo? ... Miriam! Nein, Chris ist nicht mehr da. ... Ja. Lorenzo war dabei.
   miriam: ... Oh nein.`,{miriam:'Miriam (am Telefon)'});await wait(700);await Spiel.abspann()}
}
};

/* ---------- Ziel und Tipps je Spielstand ---------- */
function tipp(S){if(S.ch>25)return tippRG(S);if(S.ch>16)return tippHZ(S);if(S.ch>7)return tippWG(S);const f=S.f,h=i=>S.inv.includes(i);
 switch(S.ch){
 case 1: if(f.gestempelt){
   if(!f.roentgen)return ['Durch den Zoll kommen',h('guertel')?'Benutze den Gürtel mit dem Röntgengerät.':'Frag Zöllner Zettel, warum der Detektor gepiept hat.'];
   if(f.hundweg)return ['Durch den Zoll kommen','Der Ausgang ist frei. Rechts geht es raus.'];
   if(h('ente'))return ['Am Zollhund vorbeikommen','Gib Hasso die Quietscheente.'];
   if(h('tuete'))return ['Am Zollhund vorbeikommen','Zettel sammelt unbenutzte Spucktüten. Tausche deine bei ihm gegen etwas, das quietscht.'];
   return ['Am Zollhund vorbeikommen','Im Gate liegt neben der Flugzeugtür eine Spucktüte. Zettel sammelt so etwas.']}
  if(!f.i2)return ['Durch die Passkontrolle kommen','Rechts im Gate geht es zur Passkontrolle. Frau Stempel weiß, was fehlt.'];
  if(!f.haaran){ if(h('peruecke'))return ['Dem Passfoto ähnlich sehen','Benutze die Mopp-Perücke mit Lorenzo selbst.'];
   if(!f.haarfrage)return ['Durch die Passkontrolle kommen','Rede mit Frau Stempel, auch über deinen Kopf.'];
   if(!h('kaugummi'))return ['Einen Vokuhila auftreiben','Etwas Haariges und etwas Klebriges. Unter den Wartesitzen im Gate klebt ein rosa Klumpen: Nimm ihn.'];
   if(!h('franse'))return ['Einen Vokuhila auftreiben','Der Wischmopp am Putzwagen im Gate hat graue Fransen. Nimm eine.'];
   return ['Einen Vokuhila basteln','Benutze den Kaugummi mit der Mopp-Franse.']}
  if(h('formularvoll'))return ['Den Stempel bekommen','Gib Frau Stempel das ausgefüllte Formular.'];
  if(!h('formular'))return ['Ein Formular besorgen','Der Formularständer steht links in der Passkontrolle.'];
  if(!h('stift'))return ['Einen Stift finden','Der schlafende Mann im Gate hält einen Kugelschreiber in der Hand. Gib ihm dafür die Salzstange.'];
  return ['Das Formular ausfüllen','Benutze den Kugelschreiber mit dem Formular.'];
 case 2: if(!f.egon){
   if(h('keks'))return ['Kalle zum Reden bringen','Gib Kalle seinen Keks zurück.'];
   if(h('loeffel'))return ['Kalle zum Reden bringen','Benutze den Löffel mit dem lockeren Stein in der Zellenwand.'];
   return ['Einen Anruf aushandeln','Rede mit Kalle. Für seinen Tipp will er einen Keks. Im Suppenteller steckt ein nützliches Werkzeug.']}
  if(!f.gut)return ['Chris anrufen',S.scene=='zelle'?'Geh durch die Zellentür zurück ins Verhörzimmer.':'Rede mit Griesgram. Nenn ihn Egon und frag nach seiner Modelleisenbahn.'];
  if(!f.nummer)return ['Chris anrufen','Halte den Bierdeckel an die Verhörlampe, dann siehst du die letzte Ziffer.'];
  return ['Chris anrufen','Benutze das Telefon an der Wand.'];
 case 3: if(!f.nachricht){
   if(h('nachricht'))return ['Rafa eine Nachricht hinterlassen','Gib Gumo den beschriebenen Bierdeckel.'];
   if(!h('deckel'))return ['Rafa eine Nachricht hinterlassen','Nimm einen Bierdeckel vom Stapel auf der Theke.'];
   if(!h('kreide'))return ['Rafa eine Nachricht hinterlassen','Nimm die Kreide von der Punktetafel neben der Dartscheibe.'];
   return ['Rafa eine Nachricht hinterlassen','Benutze die Kreide mit dem Bierdeckel.']}
  if(!f.auto)return ['Zum Flughafen kommen','Draußen vor der Schrumpelkammer steht das Auto von Chris. Schau, ob er damit fahren kann.'];
  if(!f.bahn)return ['Zum Flughafen kommen','Dann eben mit der Bahn. Folge dem Schild zum Bahnhof.'];
  if(!f.idee)return ['Zum Flughafen kommen','Geh zurück zur Straße. Vielleicht kommt dort die Erleuchtung.'];
  if(h('kaffee'))return ['Das Taxi nehmen','Gib dem Taxifahrer den Kaffee.'];
  if(!f.offen)return ['Kaffee für den Taxifahrer','Öffne dein Auto. Im Handschuhfach liegt Kleingeld.'];
  if(!h('glas'))return ['Kaffee für den Taxifahrer','Der Automat hat keine Becher. In der Schrumpelkammer steht dein leeres Bierglas auf der Theke.'];
  return ['Kaffee für den Taxifahrer','Benutze die Münze mit dem Kaffeeautomaten am Bahnhof.'];
 case 4: if(!f.i2){
   if(!f.nicken)return ['Die Sicherheitsleute das Taxi zahlen lassen','Rede mit Rudi und stell ihm eine Frage, auf die er einfach nicken muss.'];
   if(h('taxizettel2'))return ['Die Sicherheitsleute das Taxi zahlen lassen','Gib Toni die unterschriebene Rechnung.'];
   return ['Die Sicherheitsleute das Taxi zahlen lassen','Udo ist eitel. Gib ihm die Taxirechnung, vielleicht gibt er ein Autogramm.']}
  if(!f.id)return ['Zu Lorenzo gelangen',h('duftausweis')?'Gib Beamten Sperling den überklebten Ausweis.':'Das Foto muss weg. Benutze den Duftbaum mit dem Personalausweis.'];
  if(!f.lesertot)return ['Lorenzos Schulden bezahlen','Benutze die Bankkarte mit dem Kartenlesegerät.'];
  if(!f.prinzip)return ['Gehen dürfen. Aus Prinzip!','Rede mit Udo. Du bist Besucher, du bist freiwillig hier, und er soll sich beim Nachgeben groß fühlen.'];
  if(h('geld'))return ['Lorenzos Schulden bezahlen','Bring Sperling das Geld.'];
  if(!f.omaDa)return ['Einen Geldautomaten finden','Der Automat im Terminal ist kaputt. Geh vom Terminal zu den Shops.'];
  if(!f.omaWeg)return ['Oma Gerda weglocken','Oma Gerda liebt Heizdecken. Am Informationsschalter im Terminal steht ein Mikrofon.'];
  return ['812,50 € abheben','Die PIN ist die Flugnummer nach Mallorca. Sie steht auf der Anzeigetafel im Terminal.'];
 case 5: if(!f.duell)return ['An Griesgram vorbeikommen','Rede mit Griesgram. Die richtige Antwort greift ein Wort aus seiner Beleidigung auf.'];
  if(!f.bezahlt)return ['Bezahlen','Gib Griesgram das Geld.'];
  if(!f.uebergabe)return ['Einen Beleg bekommen','Rede mit Lorenzo. Seine Taschen sind nie ganz leer.'];
  if(!f.tinte)return ['Einen Beleg bekommen','Benutze den Kugelschreiber mit dem Stempelkissen.'];
  if(!h('amtsstempel'))return ['Einen Beleg bekommen',f.klopf?'Frau Stempel hört gern ein Kompliment. Ihr ist noch nie jemand beim Blinzeln aufgefallen.':'Klopf im Flur an die geschlossene Kasse. Dort sitzt Frau Stempel mit dem großen Stempel.'];
  return ['Einen Beleg bekommen','Gib Griesgram den Bierdeckel zum Stempeln.'];
 case 6: if(!f.i2)return ['Aus dem Flughafen kommen','Links geht es zurück ins Terminal.'];
  if(!f.gep){if(h('kleingeld'))return ['Einen Fahrschein kaufen','Benutze das Kleingeld mit dem Fahrscheinautomaten am Bahnsteig.'];
   return ['Einen Fahrschein kaufen','Oma Gerda in der Gepäckausgabe hat Kleingeld. Sie vermisst Günthers grauen Vokuhila.']}
  if(!f.alsKoffer){
   if(!f.wagen)return ['Lorenzo als Gepäck tarnen',h('muenze')?'Benutze den Euro mit den Gepäckwagen in der Gepäckausgabe.':'Tritt gegen den kaputten Geldautomaten im Terminal. Darin klemmt ein Euro für den Gepäckwagen.'];
   if(!f.anh)return ['Lorenzo als Gepäck tarnen','Nimm in der Gepäckausgabe den Anhänger vom einsamen Koffer.'];
   return ['Lorenzo als Gepäck tarnen','Benutze am Bahnsteig erst den Gepäckwagen und dann den Kofferanhänger mit Lorenzo.']}
  if(h('fahrschein'))return ['Mit der Terminalbahn fahren','Benutze den Fahrschein mit dem Entwerter.'];
  return ['Mit der Terminalbahn fahren','Rede mit dem Schaffner.'];
 default: if(!f.zapf){if(h('pfeil'))return ['Den Zapfhahn reparieren','Benutze den Dartpfeil mit dem Zapfhahn.'];
   return ['Den Zapfhahn reparieren',f.erzaehlt?'Nimm den Pfeil aus der Dartscheibe. Rafa hilft mit seiner Wut.':'Rede mit Rafa. Er hat vier Stunden Wut angesammelt.']}
  return ['Viel Bier trinken','Benutze das Bier. Mehrmals.'];
 }}
/* Gegenstand mit sich selbst benutzen */
const SELBST={
 peruecke:async()=>{if(S_().ch!=1)return D(`ich: Die hebe ich auf. Wer weiß, wer noch Haare braucht.`);F().haaran=1;sfx('plopp');redraw();await D(`ich: Ankleben, andrücken, nach hinten auskämmen ...
   ich: Ich sehe aus wie mein Passfoto. Es ist lange her, dass mir das jemand als Kompliment sagen konnte.`)},
 tuete:'Mir ist nicht schlecht. Noch nicht. Ich habe ja noch nicht mit dem Zoll geredet.',
 ente:'Quietsch. ... Mir geht es schon viel besser.',
 guertel:'Wieder anziehen? Dann piept es wieder. Und Frau Stempel hat Ohren wie ein Luchs.',
 loeffel:'Ich spiegle mich im Löffel. Kopfüber sehe ich unschuldig aus.',
 keks:'Haltbar bis Mai 1987. Mein Magen sagt: nein. Mein Magen sagt sonst NIE nein.',
 glas:'Leer. Es bleibt leer. Ich habe gerade noch mal geprüft.',
 kreide:'Ich male mir einen Schnurrbart. ... Nein. Der Bart reicht.',
 pfeil:'Lieber nicht. Ich bin schon angestochen.',
 amtsstempel:'Ich stemple mir "BEZAHLT" auf die Stirn? Ohne Tinte bleibt nur der Schmerz.',
 wagen:async()=>D(`ich: Ich soll MICH draufsetzen? Und wer schiebt dann Lorenzo?`),
 salzstange:'Essen? Ich hebe sie für schlechte Zeiten auf. Also für in zehn Minuten.',
 kaffee:'Ich trinke das nicht. Ich habe noch Pläne für heute.',
 kaugummi:'In den Mund? NEIN. In die Haare? Auch nein.',
 duftbaum:'Ich rieche jetzt schon wie ein Neuwagen. Mit 200.000 Kilometern.'
};
