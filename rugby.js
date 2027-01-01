/* STORY "Rugbytraining": Kapitel 26 bis 33 (im Menü die erste Story), spielt vor der WG. */
KAPITEL.push(
 WG(26,'Dritte Halbzeit zuerst','platz','lorenzo',[],110,360,1),
 WG(27,'Training mit Alan','platz','chris',[],470,364,1),
 WG(28,'Das Duschduett','kabine','lorenzo',[],330,360,1),
 WG(29,'Nur zwei Nächte','cwohn','chris',[],200,360,1),
 WG(30,'Frühstück fällt aus','platz','chris',['kippen'],180,362,1),
 WG(31,'Zehn Kilometer','wald','chris',['bierdose'],120,362,1),
 WG(32,'Große Klappe','platz','chris',[],420,364,1),
 WG(33,'Acht Mann','feld','chris',[],110,364,1));

Object.assign(RAEUME,{
platz:{musik:4,walk:[60,900,346,390],
 cast:S=>{const f=S.f;switch(S.ch){
  case 26:return [{id:'chris',x:470,y:350,dir:-1},...(f.alanweg?[]:[{id:'alan',x:780,y:352,dir:-1}])];
  case 27:return [{id:'alan',x:570,y:350,dir:-1},{id:'lorenzo',x:330,y:352,dir:1},{id:'schrank',x:860,y:350,dir:-1}];
  case 30:return [{id:'lorenzo',x:330,y:352,dir:1},{id:'schrank',x:700,y:350,dir:-1}];
  case 32:return [...(f.lrein?[]:[{id:'lorenzo',x:530,y:350,dir:-1}]),{id:'alan',x:800,y:352,dir:1},...(f.lrein?[]:[{id:'schrank',x:680,y:350,dir:1}]),...(f.lrein?[{id:'floh',x:680,y:350,dir:1}]:[])];
  default:return []}},
 async enter(){const f=F(),c=S_().ch;if(f.i1)return;f.i1=1;
  if(c==26){await card(26);await D(`lorenzo: Rugby. Ein Sport, bei dem man sich prügelt und danach zusammen Bier trinkt.
   lorenzo: Den ersten Teil würde ich gern überspringen.
   chris: Hey! Bist du der Neue?
   lorenzo: Ich bin Lorenzo. Ich bin wegen der dritten Halbzeit hier.
   chris: *wischt sich eine Träne weg* Ich bin Chris. Ich glaube, wir werden Freunde.
   chris: Unter den Tackle-Säcken liegt ein Kasten Bier. Aber er ist warm, er ist zu, und da drüben steht ALAN.
   lorenzo: Wieso liegt das Bier unter den TACKLE-SÄCKEN?
   chris: Wegen Alan. Er ist AUSTRALIER. Er hat was gegen Bier, das ANDERE trinken.
   chris: Im Spind hat er es gefunden. Im Spülkasten auch. Sogar im Erste-Hilfe-Schrank, hinter den Dinosaurier-Pflastern.
   chris: Aber unter die Säcke schaut er NIE. Wer sie anfasst, muss sie nämlich auch AUFRÄUMEN.
   lorenzo: Versteckt unter ARBEIT. Da hätte ich auch nie gesucht.`)}
  if(c==27){await card(27);await D(`alan: G'DAY, HERRSCHAFTEN! Wer von euch riecht hier nach BIER?
   chris: Das ist mein Aftershave.
   lorenzo: Meins auch. Wir teilen uns eine Flasche.
   alan: Ein KASTEN Bier! Und KEINER sagt dem Trainer Bescheid! In Australien ist das FAHNENFLUCHT!
   alan: Zur Strafe drei Übungen! PASSEN! TACKELN! GEDRÄNGE! Vorher geht hier KEINER duschen!
   lorenzo: Ich dusche auch gern ungeübt.`)}
  if(c==30){await card(30);await D(`chris: Sieben Uhr. Die Sonne ist so LAUT.
   lorenzo: Jemand hat meine Zunge gegen einen Teppich getauscht.
   chris: Eine Zigarette. Danach geht es uns besser.
   lorenzo: Hast du Feuer?
   chris: Nein. Du?
   lorenzo: Chris. Ich habe gestern Nacht versucht, eine Kerze mit einer GURKE anzuzünden.`)}
  if(c==32){await card(32);await D(`chris: Spieltag. Unser erstes Spiel zusammen.
   lorenzo: Und wir sitzen auf der BANK.
   chris: Die wichtigsten Spieler schont man.
   lorenzo: Wir werden seit vierzig Minuten geschont.
   alan: RUHE auf der Bank! Hier spielen ERWACHSENE!`)}},
 hs:[
  {id:'zurkabine',n:'Zur Kabine',r:[40,150,104,150],at:[100,354],dir:-1,d:'use',exit:1,look:'Das Vereinsheim. Unten Kabine, oben Clubhaus, überall Schimmel.',use:()=>S_().ch==32?D(`ich: Jetzt in die Kabine? Und wenn sie uns BRAUCHEN?`):go('kabine',100,356,1)},
  {id:'tore',n:'Rugbytor',r:[640,30,120,100],at:[690,352],d:'look',look:['Ein Tor in H-Form. H wie "Hilfe".','Man schießt oben drüber. Beim Fußball würde man dafür ausgelacht.']},
  ...wenn(26,[
   {id:'kasten',n:'Tackle-Säcke mit Geheimnis',r:[530,250,120,72],at:[560,364],d:'open',look:'Drei Tackle-Säcke. Wer sie bewegt, muss aufräumen. Das sicherste Bierversteck im ganzen Verein.',...alle(()=>RAEUME.platz.kasten()),items:{eisbeutel:()=>RAEUME.platz.kuehlen(),stollen:()=>RAEUME.platz.kasten()}},
   {a:'chris',at:[400,362],dir:1,d:'talk',look:'Chris. Bart, Bauch, breites Grinsen. Ich vertraue ihm sofort.',talk:()=>RAEUME.platz.chris26()},
   {a:'alan',at:[710,364],dir:1,d:'talk',look:'Alan, der Trainer. Australier. Cowboyhut, Lederjacke, kurze Hose. Oben Winter, unten Sommer.',talk:()=>RAEUME.platz.alan26(),items:{klemmbrett:()=>RAEUME.platz.ablenken()}}]),
  ...wenn(27,[
   {id:'ballh',n:'Platter Rugbyball',if:S=>!S.f.ball,r:[448,318,58,30],at:[480,372],d:'take',look:'Ein Rugbyball. So platt wie Lorenzos Motivation.',...alle(hol('ballplatt','ball',`ich: Er macht ein Geräusch wie Tante Gisela auf der Treppe.`,`ich: Habe ich schon.`))},
   {id:'sack',n:'Tackle-Sack',r:[170,170,66,156],at:[270,364],dir:-1,d:'use',look:S=>S.f.schild?'Jetzt trägt er ein Schild: "Fahrkartenkontrolle". Ich hasse ihn auch.':'Ein Tackle-Sack. Lorenzo sagt, er sehe traurig aus.',use:()=>RAEUME.platz.tackle(),items:{kontrollschild:()=>RAEUME.platz.tackle(1)}},
   {id:'maschine27',n:'Gedrängemaschine',r:[660,210,150,100],at:[640,366],dir:1,d:'use',look:S=>S.f.fett?'Gut geschmiert. Wie wir gestern.':'Eine Gedrängemaschine. Verrostet seit der Mondlandung.',use:()=>RAEUME.platz.gedraenge(),items:{vaseline:()=>RAEUME.platz.schmieren()}},
   {a:'lorenzo',at:[400,366],dir:-1,d:'talk',look:'Lorenzo in kurzen Hosen. Die Hose bereut es.',talk:()=>D(F().pass?`lorenzo: Ich bin ein NATURTALENT, Chris!`:`lorenzo: Wo ist vorne?
     chris: Egal. Man darf sowieso nur nach hinten passen.
     lorenzo: Endlich ein Sport, der mich versteht.`),items:{ballplatt:()=>D(`lorenzo: Das ist kein Ball. Das ist ein Pfannkuchen.`),ballvoll:()=>RAEUME.platz.passen(),kontrollschild:()=>D(`lorenzo: AAAAH! ... Mach das WEG!`)}},
   {a:'alan',at:[500,364],dir:1,d:'talk',look:'Alan. Er hat mal ein Känguru getackelt. Das Känguru spielt heute Schach.',talk:()=>RAEUME.platz.alan27()},
   {a:'schrank',at:[790,368],dir:1,d:'talk',look:'Man nennt ihn "Schrank". Zwei Türen, kein Licht.',talk:()=>D(`schrank: Ich drücke.
     chris: Und sonst so?
     schrank: Manchmal ziehe ich.`)}]),
  ...wenn(30,[
   {id:'thermos',n:'Alans Thermoskanne',r:[520,232,34,58],at:[530,360],d:'take',look:S=>S.f.kf?'Leer. Tut mir leid, Alan.':'Alans Thermoskanne. "Finger weg! A."',...alle(hol('kaffeebecher','kf',`ich: Kaffee. Schwarz wie meine Zukunft heute.`,`ich: Die Kanne ist leer. Alan wird es an unserem Atem merken.`))},
   {a:'lorenzo',at:[400,364],dir:-1,d:'talk',look:'Lorenzo. Er schläft mit offenen Augen. Eins davon ist zu.',talk:()=>D(F().wach?`lorenzo: Feuer, Chris. FEUER.`:`lorenzo: Nicht so schnell sprechen. Und nicht so ... Wörter.
     ich: Er braucht Kaffee. Sofort.`),items:{kaffeebecher:()=>RAEUME.platz.wecken(),feuerzeug:()=>RAEUME.platz.rauchen(),kippen:()=>D(`lorenzo: Ohne Feuer ist das nur ein trauriger Zahnstocher.`)}},
   {a:'schrank',at:[620,366],dir:1,d:'talk',look:'Der Schrank. Heute mit offenen Türen und Kopfschmerzen.',talk:()=>D(F().feuer?`schrank: Es sprudelt in mir.`:`chris: Hast du Feuer?
     schrank: Ja. Hast du was gegen Kopfweh?
     chris: Du warst doch gar nicht mit trinken.
     schrank: Ich bin gegen eine Tür gelaufen. Die Tür ist auch krankgeschrieben.`),items:{sprudel:()=>RAEUME.platz.schrank30(),aspirin:()=>D(`schrank: Trocken? Dann schäume ich. Gib das Wasser dazu.`),wasserbecher:()=>D(`schrank: Das ist nur Wasser. Wasser ist für Fische.`)}}]),
  ...wenn(32,[
   {id:'anzeige',n:'Spielstand',r:[330,80,150,70],at:[410,354],d:'look',look:S=>S.f.lrein?'Heim 12, Gast 14. Lorenzo ist drin, und wir liegen NUR zwei Punkte hinten!':'Heim 5, Gast 14. Noch nicht verloren. Nur schon ziemlich.'},
   {id:'tasche32',n:'Sporttasche',r:[216,276,86,46],at:[300,364],dir:-1,d:'open',look:'Unsere Sporttasche. Sie bewegt sich manchmal.',...alle(()=>RAEUME.platz.tasche())},
   {id:'wtafel',n:'Wechseltafel',if:S=>!S.f.wt,r:[600,270,44,50],at:[610,364],d:'take',look:'Die Wechseltafel. Mit drehbaren Nummern und großer Macht.',...alle(()=>RAEUME.platz.wechseltafel())},
   {id:'fans',n:'Publikum',r:[500,170,130,66],at:[560,354],d:'look',look:'Elf Zuschauer und ein Hund. Der Hund versteht als Einziger die Regeln.',talk:()=>D(`gegen: EIN-WECH-SELN! EIN-WECH-SELN!
     chris: Hörst du das, Lorenzo? Sie wollen UNS!
     gegen: Den HUND! Wechselt den HUND ein!`,{gegen:'Publikum'})},
   {a:'lorenzo',at:[460,366],dir:1,d:'talk',look:'Lorenzo. Er sitzt seit vierzig Minuten perfekt.',talk:()=>RAEUME.platz.klappe(),items:{mundschutz:()=>RAEUME.platz.mundl()}},
   {a:'schrank',at:[620,366],dir:1,d:'talk',look:'Der Schrank. Ein Scharnier klemmt.',talk:()=>D(F().schrankmued?`schrank: Schön kühl. Ich setze mich mal. Für immer.`:`schrank: Knie heiß. Knie dick. Knie macht "Pling".
     chris: Willst du dich nicht mal hinsetzen?
     schrank: Erst wenn es kalt ist. Sonst rostet es.`),items:{eisspray:()=>RAEUME.platz.schrank32()}},
   {a:'floh',at:[620,366],dir:1,d:'talk',look:'Der Floh. Einsfünfzig groß, hundertfünfzig Sachen schnell.',talk:()=>D(F().flohweg?`floh: Ich hab sie! Ich seh wieder alles! Leider auch den Spielstand!`:`floh: Chris! Ich hab meine Kontaktlinse verloren! Ich passe seit zehn Minuten zum SCHIEDSRICHTER!
     chris: Deine Nummer ist die 9. Mal sehen, was die Tafel sagt.`),items:{wechseltafel:()=>D(`floh: Ich seh nur einen hellen Fleck. Zeig das Alan.`)}},
   {a:'alan',at:[740,366],dir:1,d:'talk',look:'Alan. Er schreit seit vierzig Minuten, ohne einzuatmen. Sein Hut hat sich schon zweimal ergeben.',talk:()=>RAEUME.platz.alan32(),items:{wechseltafel:()=>RAEUME.platz.wechsel()}}])
 ],
 /* 26 */
 async chris26(){const f=F();if(f.auf)return D(`chris: Prost, Neuer!`);return D(!f.alanweg?`chris: Alan muss weg. Sonst trinkt er alles allein. Beim letzten Kasten blieb uns nur der Kasten.
    chris: Er liebt nur drei Dinge: Bier, Hütchen und sein KLEMMBRETT. Und das sucht er seit Tagen.`:!f.kalt?`chris: Alan ist weg! Jetzt muss das Bier kalt werden. In der Kabine ist eine Eisbox. Für Verletzte.
    lorenzo: Warmes Bier IST eine Verletzung.`:`chris: Kalt! Und jetzt auf damit. Der Öffner hängt leider an Alans Hut.
    chris: Manche hier öffnen Flaschen mit dem Schlüssel für die Stollen.`)},
 async alan26(){for(;;){const a=await choose([['Ich bin der Neue.',0],['Was muss man beim Rugby können?',1],['Ist hier Biertrinken erlaubt?',2],['Ich laufe mich mal warm. Dahinten.',3]]);
  if(a==0)await D(`alan: G'day, mate! Position?
    lorenzo: Meistens liegend.`);
  if(a==1)await D(`alan: LAUFEN! FALLEN! AUFSTEHEN!
    lorenzo: Zwei davon kann ich.`);
  if(a==2)await D(`alan: ERLAUBT? Mate, ich bin AUSTRALIER! Bier ist bei uns ein GRUNDNAHRUNGSMITTEL!
    lorenzo: Und die anderen?
    alan: Auch Bier. Aber KALT muss es sein! Warmes Bier ist ein VERBRECHEN!
    alan: Hast du etwa welches? Ich würde es ja aufschreiben. Wo ist mein KLEMMBRETT?`);
  if(a==3)return}},
 async ablenken(){const f=F();drop('klemmbrett');f.alanweg=1;sfx('ding');await D(`alan: MEIN KLEMMBRETT! Du hast es GEFUNDEN!
    lorenzo: Da steht "Hütchen zählen: 400 Stück".
    alan: BEI ALLEN HÜTCHEN! Das hätte ich fast VERGESSEN!`);await walk('alan',980,360);remove('alan');redraw();return D(`gegen: EINS! ZWEI! DREI! ... EINS!`,{gegen:'Alan (weit weg)'})},
 async kuehlen(){const f=F();if(!f.alanweg)return D(`ich: Nicht, solange Alan da ist. Ein Australier hört kaltes Bier auf hundert Meter.`);if(f.kalt)return;drop('eisbeutel');f.kalt=1;sfx('zug');redraw();return D(`lorenzo: Patient stabil. Temperatur fällt.
    chris: Sie sind ein guter Arzt, Doktor.`)},
 async kasten(){const f=F();if(!f.alanweg)return D(`alan: CRIKEY! Hat da gerade etwas GEKLIRRT?
    ich: Meine Knie. Alte Sportverletzung.
    ich: Wenn er das Bier findet, ist es weg. Er muss zuerst weg.`);if(!f.kalt)return D(`ich: Warmes Bier? Ich habe Prinzipien. Genau eins. Dieses.`);if(!has('stollen'))return D(`ich: Zu. Fest zu. Meine Zähne sagen Nein.`);
  drop('stollen');f.auf=1;sfx('plopp');await wait(300);sfx('prost');redraw();await D(`chris: *plopp* Willkommen im Verein, Lorenzo.
    lorenzo: Auf den Sport!
    chris: Auf den Teil DANACH!`);await wahlbis(['Warum spielst du Rugby?','Spielst du gut?','Noch eins?'],[`chris: Der Ball ist eiförmig. Keiner weiß, wohin er springt. Da fällt es nicht auf, dass ich es auch nicht weiß.`,`chris: Ich bin der beste Spieler in meinem Trikot.`,`chris: Ich wusste es. Seelenverwandte.`],2);
  Spiel.schwips(2);await card(0,'Elf Biere später');await D(`lorenzo: Chrisss. Wann fängt eigentlich das Training an?
    gegen: ... DREIHUNDERTNEUNUNDNEUNZIG! VIERHUNDERT! FERTIG!
    chris: ... Jetzt.`,{gegen:'Alan (kommt näher)'});return ch(27)},
 /* 27 */
 async alan27(){const f=F();if(f.pass&&f.tack&&f.schrum)return;return D(!f.pass?`alan: PASSEN! Mit einem VOLLEN Ball! Wer hat hier die Luft rausgelassen?
    chris: Die Pumpe liegt in der Kabine.`:!f.tack?`alan: TACKELN! Der Kleine soll den Sack UMHAUEN, nicht STREICHELN!
    chris: Er braucht ein Feindbild. Etwas, das er wirklich hasst ... Fahrkartenkontrolleure.`:`alan: GEDRÄNGE! An die Maschine!
    chris: Die quietscht nicht mal mehr, so rostig ist sie.
    alan: Dann SCHMIER sie!`)},
 async passen(){const f=F();if(f.pass)return;await D(`alan: Drei Pässe! LOS!`);await wahlbis(['Nach vorne passen.','Nach hinten passen.','Den Ball behalten.'],[`alan: VORPASS! Ist das hier HANDBALL?`,`lorenzo: Gefangen! Mit dem GESICHT!`,`alan: Er ist kein BABY! Gib ihn AB!`],1);sfx('treffer');Spiel.wackel('lorenzo');await wahlbis(['Hoch und weit.','Flach und fest.','Mit Drehung!'],[`lorenzo: Der ist jetzt auf dem Dach.`,`lorenzo: AU! Das war mein ... Mittelfeld!`,`lorenzo: Wie ein EI im WIRBELSTURM!`],2);drop('ballvoll');f.pass=1;sfx('ding');await D(`alan: ... Gut. Ich nehme das zurück, bevor ihr euch daran gewöhnt.`);return RAEUME.platz.fertig27()},
 async tackle(mit){const f=F();if(f.tack)return D(`ich: Der Sack hat genug. Er möchte seinen Anwalt sprechen.`);if(!mit)return D(`lorenzo: Ich kann ihn nicht umhauen. Er hat mir nichts getan.
    lorenzo: Wir haben uns UMARMT, Chris.`);drop('kontrollschild');f.schild=1;redraw();sfx('ding');await D(`chris: Lorenzo? Schau mal, was der Sack von Beruf ist.
    lorenzo: "Fahrkarten, bitte" ...
    lorenzo: DU! WEGEN DIR HABE ICH BRIEFE IM KELLER!`);await walk('lorenzo',600,366);await wait(300);await walk('lorenzo',240,356);sfx('stempel');f.tack=1;redraw();Spiel.wackel('lorenzo');await D(`alan: CRIKEY! ... Den will ich im TEAM.
    chris: Der Sack ist jetzt ein Teppich.`);return RAEUME.platz.fertig27()},
 async schmieren(){const f=F();if(f.fett)return;drop('vaseline');f.fett=1;sfx('quietsch');return D(`ich: Vaseline auf jedes Gelenk. Die Maschine seufzt vor Glück.`)},
 async gedraenge(){const f=F();if(f.schrum)return D(`ich: Nie wieder. Mein Nacken hat jetzt eine Gangschaltung.`);if(!f.fett)return D(`ich: *drück* ... Nichts. Festgerostet. Da muss etwas Fettiges ran.`);await D(`alan: Drei Kommandos! In der RICHTIGEN Reihenfolge! Das erste?`);await wahlbis(['Schieben!','Hocken!','Trinken!'],[`alan: SO entstehen Bandscheibenvorfälle!`,`schrank: Ich hocke.`,`alan: Das ist das VIERTE Kommando! Und das WICHTIGSTE!`],1);await D(`alan: Das zweite?`);await wahlbis(['Festhalten!','Loslassen!','Kitzeln!'],[`schrank: Ich halte dich, Chris.
    chris: Das ist mein Ohr.`,`schrank: Ich bin umgefallen.`,`schrank: Hihi.`],0);await D(`alan: Und JETZT?`);await wahlbis(['Danke sagen!','Weglaufen!','SCHIEBEN!'],[`alan: HÖFLICHKEIT gewinnt kein GEDRÄNGE!`,`alan: Die Maschine hat keine BEINE! Wovor läufst du WEG?`,`schrank: ICH DRÜCKE!`],2);f.schrum=1;sfx('zug');for(const w of['chris','schrank','lorenzo'])Spiel.wackel(w);await D(`chris: Sie bewegt sich! Sie fährt! Sie fährt auf den PARKPLATZ!
    alan: MEIN AUTO!`);sfx('stempel');return RAEUME.platz.fertig27()},
 async fertig27(){const f=F();if(!(f.pass&&f.tack&&f.schrum))return;await D(`alan: SCHLUSS FÜR HEUTE! Ab unter die Dusche! Ihr riecht wie eine BRAUEREI im SUMPF! Und das mit der Brauerei war ein LOB!
    lorenzo: Danke, Trainer!`);return ch(28)},
 /* 30 */
 async wecken(){const f=F();if(f.wach)return;drop('kaffeebecher');f.wach=1;sfx('schluck');return D(`lorenzo: *schlürf* ... Ich sehe Farben. Die meisten sind braun.
    lorenzo: Jetzt Feuer. Der Schrank hat immer Feuer.`)},
 async schrank30(){const f=F();if(f.feuer)return;drop('sprudel');f.feuer=1;sfx('schluck');give('feuerzeug');return D(`schrank: *gluck* ... Es prickelt im Knie.
    schrank: Hier. Feuer.`)},
 async rauchen(){const f=F();if(!f.wach)return D(`lorenzo: *schnarch* Nicht ... die Gurke ...
    ich: Erst Kaffee. Sonst zündet er sich den Bart an.`);drop('feuerzeug');drop('kippen');f.rauch=1;sfx('zug');Spiel.neu('lorenzo');Spiel.neu('chris');await D(`lorenzo: Aaaah. Frische Luft.
    chris: Und gleich gibt es FRÜHSTÜCK. Alan hat Rührei versprochen.
    lorenzo: Mit Speck.
    chris: Mit VIEL Speck.`);put('alan',980,356,-1);await walk('alan',560,356);await D(`alan: G'DAY, IHR SCHNAPSDROSSELN!
    chris: Psssst. Nicht so laut, Alan.
    alan: DAS IST MEINE FLÜSTERSTIMME!
    lorenzo: Wo ist das Rührei?
    alan: FRÜHSTÜCK FÄLLT AUS! Stattdessen: ZEHN KILOMETER LAUFEN! Das BIER steht im ZIEL!`);await wait(700);f.husten=1;sfx('auto');redraw();for(const w of['chris','lorenzo'])Spiel.wackel(w);await D(`chris: *HUST* *HUST* ZEHN?!
    lorenzo: *HUUUUUST* KILOMETER?!
    alan: Wo seid ihr? Ich sehe NICHTS mehr!
    lorenzo: *hust* Kann man auch zehn METER laufen?
    alan: Durch den WALD! Durch den SEE! Und wer Letzter wird, wäscht die TRIKOTS!
    chris: Durch den SEE?! *HUST*`);return ch(31)},
 /* 32 */
 async klappe(){const f=F();if(f.klappe)return D(f.mundl?`lorenzo: Iff bin bereiff!`:`lorenzo: Ohne Mundschutz lässt Alan mich nicht rein. Schau mal in die Tasche.`);
  await D(`lorenzo: Wenn ICH da reinkomme, ist das Spiel in fünf Minuten vorbei.
    chris: Bei mir in VIER.`);
  const R=[['Ich laufe so schnell, dass mein Schatten einen Tag später ankommt!','Ich habe deinen Schatten überholt. Er hat geweint.'],['Ich tackle drei Mann auf einmal! Mit dem Bart!','Mein Bart hat letztes Jahr allein gespielt. Und gewonnen.'],['Ich werfe den Ball so weit, dass er Porto braucht!','Ich habe ihn schon gefangen. Im Briefkasten.'],['Die Gegner zittern, wenn ich gähne!','Bei mir zittern sie, wenn ich schlafe. Ich schnarche in ihrer Kabine.']];
  let g=0,pool=[];while(g<3){if(!pool.length)pool=R.slice().sort(()=>Math.random()-.5);const q=pool.pop();await say('lorenzo',q[0]);const fa=R.filter(x=>x!==q).sort(()=>Math.random()-.5).slice(0,2);const a=await choose([[q[1],1],[fa[0][1],0],[fa[1][1],0],['Ich auch.',2]].sort(()=>Math.random()-.5));
   if(a==1){g++;sfx('treffer');Spiel.wackel('lorenzo');await D(g==1?`lorenzo: ... Nicht schlecht.`:g==2?`lorenzo: Das glaube ich dir sogar!`:`lorenzo: Chris, wir sind LEGENDEN!`)}else await D(a==2?`lorenzo: Das ist keine Angeberei. Das ist ein Echo.`:`lorenzo: Das passt überhaupt nicht zu meinem Spruch.`)}
  f.klappe=1;await D(`alan: Ihr zwei LEGENDEN habt noch keinen Meter gespielt!
    chris: Dann wechsle uns EIN!
    alan: Ohne Mundschutz? Und für WEN?`)},
 async tasche(){const f=F();if(!f.mg){f.mg=1;sfx('plopp');give('mundschutz');return D(`ich: Lorenzos Mundschutz. Er hat ihn als Seifenschale benutzt.`)}if(!f.es){f.es=1;sfx('zug');give('eisspray');return D(`ich: Eisspray! Kühlt Knie, Bier und Diskussionen.`)}return D(`ich: Der Rest ist eine Socke. Sie knurrt.`)},
 async mundl(){const f=F();if(!f.klappe)return D(`lorenzo: Gleich. Erst muss ich noch ein bisschen angeben. Rede mit mir!`);drop('mundschutz');f.mundl=1;sfx('schluck');return D(`lorenzo: Fpürft du daf, Chrif? Daf ift die MACHT!
    chris: Das ist Seife.`)},
 async schrank32(){const f=F();if(f.schrankmued)return;drop('eisspray');f.schrankmued=1;sfx('zug');return D(`schrank: *zisch* Oh. Schön. Ich will mich setzen, Trainer.
    chris: Hast du gehört, Alan? Er will sich SETZEN!`)},
 async alan32(){const f=F();if(f.lrein)return D(has('wechseltafel')?`alan: Was hast du da? Zeig mal die Tafel!`:`alan: Ich wechsle nur, wenn eine NUMMER auf der Tafel steht! Ordnung muss sein!
    chris: Und wo ist die Tafel?
    alan: Da vorne im GRAS!`);
  if(!f.klappe)return D(`alan: Setz dich zu deinem Freund und sei STILL!
    ich: Still? Mit Lorenzo? Das geht nicht. Ich muss mit ihm angeben.`);if(!f.mundl)return D(`alan: Ohne MUNDSCHUTZ kommt hier keiner rein!`);if(!f.schrankmued)return D(`alan: Für wen denn? Der Schrank STEHT doch noch!`);
  f.lrein=1;sfx('gong');await D(`alan: ... Na gut. Schrank RAUS! Lorenzo REIN!
    lorenzo: JAAAA! Halt mein BIER, Chris!
    chris: Du hast ein BIER auf der BANK?
    alan: Gib her. Ich halte es. PROFESSIONELL.`);walk('schrank',540,350);await walk('lorenzo',980,360);remove('lorenzo');await wait(400);sfx('stempel');await D(`gegen: LORENZO! LORENZO! Er hat DREI Mann umgerannt!
    gegen: Zwei davon waren von UNS!`,{gegen:'Publikum'});await D(`chris: Und ich? Jetzt sitze ich hier ALLEIN.
    chris: Der Floh sieht auch nicht gut aus. Beziehungsweise: Er sieht gar nichts.`)},
 async wechseltafel(){const f=F();if(!f.lrein)return D(`alan: PFOTEN WEG von der Tafel!
    ich: Später. Erst muss Lorenzo rein.`);f.wt=1;sfx('plopp');give('wechseltafel');redraw();return D(`ich: Die Wechseltafel. Welche Nummer stelle ich ein? Der Floh kennt seine.`)},
 async wechsel(){const f=F();if(!f.lrein)return;await D(`alan: Und WER soll raus?`);const a=await choose([['Nummer 1!',0],['Nummer 9!',1],['Nummer 99!',2]]);if(a!=1)return D(a==0?`alan: Die Eins sitzt schon! Das ist der SCHRANK!`:`alan: Neunundneunzig? Das ist das ALTER vom SCHIEDSRICHTER!`);drop('wechseltafel');f.flohweg=1;sfx('gong');await D(`alan: Der Floh RAUS! Chris ... seufz ... REIN!
    floh: Danke! Wo ist die Bank?
    schrank: Hier. Ich bin die Bank.
    chris: Jetzt wird GESCHICHTE geschrieben!
    alan: Schreib LESERLICH!`);await walk('chris',900,362);return ch(33)}
},
kabine:{musik:4,walk:[60,900,346,390],
 cast:S=>{switch(S.ch){case 28:return [{id:'floh',x:520,y:350,dir:1},{id:'schrank',x:240,y:350,dir:1}];case 30:return [{id:'prof',x:470,y:350,dir:-1}];default:return []}},
 async enter(){const f=F();if(S_().ch==28&&!f.i1){f.i1=1;await card(28);await D(`lorenzo: Alles tut weh. Sogar mein Schatten hinkt.
   floh: Beeilt euch! Chris steht schon in der Dusche und SCHREIT!
   lorenzo: Vor Freude?
   floh: Vor KÄLTE. Die Dusche will eine DUSCHMARKE.`)}},
 hs:[
  {id:'zumplatz',n:'Zum Platz',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:()=>S_().ch==28?D(`lorenzo: Raus? Alan zählt wieder Hütchen. Ich gehe duschen.`):go('platz',120,356,1)},
  {id:'zurdusche',n:'Zur Dusche',r:[812,54,118,250],at:[868,354],dir:1,d:'use',exit:1,look:'Die Dusche. Drei Köpfe, ein Strahl, null Hoffnung.',use:()=>S_().ch==28?go('dusche',110,350,1):D(S_().ch==30?`ich: Duschen? Dann wäre ich ja wach.`:`ich: Erst schwitzen, dann duschen. Oder gar nicht. Wie immer.`)},
  {id:'pinnk',n:'Aushang',r:[168,90,96,84],at:[216,354],d:'look',look:S=>S.ch==27&&!S.f.zt?'"Trikots waschen: Lorenzo." Schon am ersten Tag. Da ist noch ein leerer Zettel.':'"Regel 1: Alan hat recht. Regel 2: Siehe Regel 1, LAUTER."',...alle(()=>RAEUME.kabine.pinn())},
  {id:'spind',n:'Offener Spind',r:[300,90,74,186],at:[340,354],d:'open',look:'Ein Spind. Er riecht nach Sieg. Und nach Käse. Eher nach Käse.',...alle(()=>RAEUME.kabine.spind())},
  {id:'eisbox',n:'Eisbox',r:[590,222,110,74],at:[640,358],d:'open',look:'"Nur für Verletzte." Und für alles, was 0,5 Liter hat.',...alle(()=>RAEUME.kabine.eis())},
  {id:'medizin',n:'Erste-Hilfe-Schrank',r:[600,88,84,74],at:[640,354],d:'open',look:'Pflaster, Tape und ein Zettel: "Stell dich nicht so an. Alan."',...alle(()=>RAEUME.kabine.medizin())},
  {id:'waschbecken',n:'Waschbecken',r:[722,170,70,100],at:[750,356],d:'use',look:'Das Wasser hat eine eigene Farbe. Und eine eigene Meinung.',...alle(()=>RAEUME.kabine.becken())},
  {id:'bankk',n:'Bank mit Kram',r:[400,236,170,64],at:[480,360],d:'look',look:'Eine Holzbank. Darauf und darunter: das gesamte Vereinsvermögen.',...alle(()=>RAEUME.kabine.bank())},
  ...wenn(28,[
   {a:'floh',at:[590,364],dir:-1,d:'talk',look:'Der Floh. Er war schon duschen. Er passt unter einen einzelnen Tropfen.',talk:()=>D(F().marke?`floh: Singt was Schönes!`:`floh: Ich hatte eine Duschmarke. Der Schrank hat sie GEGESSEN. Er dachte, das ist Schokolade.
     floh: Im Spind liegen manchmal welche. In den SCHUHEN.`)},
   {a:'schrank',at:[310,364],dir:-1,d:'talk',look:'Der Schrank. Er trommelt mit den Fingern. Die Wand hat Risse.',talk:()=>D(F().trommel?`schrank: Bumm. Tschak. Ich fühle es.`:`schrank: Ich habe Rhythmus. Aber keine Trommel.
     lorenzo: Für ein gutes Duschduett braucht man einen Schlagzeuger!`),items:{putzeimer:()=>RAEUME.kabine.trommel()}}]),
  ...wenn(30,[{a:'prof',at:[400,364],dir:1,d:'talk',look:'Der Professor. Er spielt Rugby mit Brille und Fußnoten. Seit gestern Abend schaut er mir nicht mehr in die Augen.',talk:()=>D(`prof: Statistisch gesehen hilft gegen einen Kater nur, nicht zu trinken.
     chris: Und praktisch?
     prof: Eine Kopfschmerztablette, aufgelöst in Wasser.`)}])
 ],
 async pinn(){const f=F();if(S_().ch!=27)return D(`ich: Ich nehme nichts mit. Sonst muss ich es lesen.`);if(f.zt)return D(`ich: Der Rest ist Alans Handschrift. Sie schreit.`);f.zt=1;sfx('plopp');give('zettelk');return D(`ich: Ein leerer Zettel. Voller Möglichkeiten.`)},
 async spind(){const f=F(),c=S_().ch;
  if(c==26){if(f.kb)return D(`ich: Jetzt ist nur noch der Käse drin. Er schaut mich an.`);f.kb=1;sfx('plopp');give('klemmbrett');return D(`ich: Ein Klemmbrett! Es lag unter einem Käsebrot. Von letzter Saison.`)}
  if(c==27){if(f.pu)return D(`ich: Mehr fasse ich da drin nicht an.`);f.pu=1;sfx('plopp');give('pumpe');return D(`ich: Eine Ballpumpe! Und ein Käsebrot. Ich nehme die Pumpe.`)}
  if(c==28){if(f.marke)return D(`ich: In dem anderen Schuh wohnt etwas. Ich klopfe nicht an.`);f.marke=1;sfx('kasse');give('duschmarke');return D(`ich: Finger in den Schuh ... warm ... feucht ... eine DUSCHMARKE!`)}
  return D(`ich: Das Käsebrot hat jetzt Haare. Ziemlich viele.`)},
 async eis(){const f=F();if(S_().ch!=26)return D(`ich: Leer. Jemand hat das ganze Eis für Bier verbraucht. Unerhört.`);if(f.ei)return D(`ich: Ein Beutel reicht für einen Kasten. Reine Mathematik.`);f.ei=1;sfx('plopp');give('eisbeutel');return D(`ich: Ein Eisbeutel. Ich fühle mich plötzlich sehr verletzt.`)},
 async medizin(){const f=F(),c=S_().ch;
  if(c==27){if(f.vs)return D(`ich: Pflaster brauche ich erst nach dem Gedränge.`);f.vs=1;sfx('plopp');give('vaseline');return D(`ich: Vaseline. Rugbyspieler schmieren sich das auf die Ohren. Fragt nicht.`)}
  if(c==30){if(f.as)return D(`ich: Eine reicht. Für den Schrank vielleicht acht. Aber eine war da.`);f.as=1;sfx('plopp');give('aspirin');return D(`ich: Eine Kopfschmerztablette! Zum Auflösen.`)}
  return D(`ich: Nur Pflaster. Mit Dinosauriern. Alan hat auch weiche Seiten.`)},
 async becken(){const f=F(),c=S_().ch;if(c==30){if(has('wasserbecher')||has('sprudel')||f.feuer)return D(`ich: Mehr Wasser? Ich bin doch kein Aquarium.`);sfx('schluck');give('wasserbecher');return D(`ich: Ein Becher Wasser. Fast durchsichtig.`)}return D(`ich: Es kommt nur ein Geräusch heraus.`)},
 async bank(){const f=F(),c=S_().ch;
  if(c==26){if(f.st)return D(`ich: Ein Schlüssel reicht. Ich will ja nichts reparieren.`);f.st=1;sfx('plopp');give('stollen');return D(`ich: Ein Stollenschlüssel. Jemand hat "Prost" hineingeritzt.`)}
  if(c==27){if(f.fz)return D(`ich: Nur noch Schienbeinschoner. Sie kleben aneinander.`);f.fz=1;sfx('plopp');give('filzer');return D(`ich: Ein dicker Filzstift! Damit malt Alan sonst seine Augenbrauen nach.`)}
  if(c==28){if(!f.sh){f.sh=1;sfx('plopp');give('shampoo');return D(`ich: Shampoo! "Für Haar, Bart und Autolack." Sieht aus wie ein Mikrofon.`)}if(!f.pe){f.pe=1;sfx('plopp');give('putzeimer');return D(`ich: Ein Putzeimer aus Blech. Klingt gut, wenn man draufhaut.`)}}
  return D(`ich: Alles andere auf der Bank ist feucht. Warum ist es FEUCHT?`)},
 async trommel(){const f=F();drop('putzeimer');f.trommel=1;sfx('stempel');return D(`schrank: *BUMM* *TSCHAK* *BUMM*
    lorenzo: Perfekt! Du trommelst, wir singen! Bleib einfach hier und hau drauf!`)}
},
dusche:{musik:4,walk:[90,820,346,352],
 cast:S=>[{id:'chris',x:590,y:348,dir:-1}],
 async enter(){const f=F();if(f.i2)return;f.i2=1;await D(`chris: K-K-KALT! Lorenzo! Das ist kein Wasser, das ist GRÖNLAND!
   lorenzo: Ich komme! Ich habe schon mein Handtuch über die Wand gehängt!`)},
 hs:[
  {id:'zurueck',n:'Zur Kabine',r:[26,90,90,212],at:[100,350],dir:-1,d:'use',exit:1,use:()=>go('kabine',850,356,-1)},
  {id:'knopf',n:'Münzautomat der Dusche',r:[440,120,62,84],at:[470,350],d:'use',look:S=>S.f.warm?'Er schnurrt. 38 Grad.':'"Warmwasser: 1 Duschmarke. Kaltwasser: gratis und für immer."',use:()=>F().warm?D(`ich: Läuft. Heiß wie ein Vulkan mit Kalk.`):D(`ich: Er will eine Duschmarke. In den Schuhen im Spind sind manchmal welche.`),items:{duschmarke:()=>RAEUME.dusche.warm()}},
  {id:'quietschente',n:'Vereins-Ente',r:[690,196,46,36],at:[700,350],d:'look',look:'Eine Gummiente im Trikot. Sie hat die meisten Länderspiele von uns allen.',...alle(()=>{sfx('quietsch');return D(`ich: *quietsch* Die Tonart stimmt.`)})},
  {a:'chris',at:[510,350],dir:1,d:'talk',look:'Chris hinter der Trennwand. Man sieht nur Bart und Schaum. Mehr will auch keiner sehen.',talk:()=>RAEUME.dusche.singen(),items:{shampoo:()=>RAEUME.dusche.shampoo(),duschmarke:()=>D(`chris: Nicht MIR! Dem AUTOMATEN!`)}}
 ],
 async warm(){const f=F();drop('duschmarke');f.warm=1;sfx('kasse');await wait(300);sfx('zug');redraw();return D(`chris: Aaaaah! WARM! Ich spüre wieder meine ... meine Eltern!
    lorenzo: Dampf! Wie in der Sauna! Oder im DSCHUNGEL!`)},
 async shampoo(){const f=F();if(!f.warm)return D(`chris: Erst warmes Wasser! Bei der Kälte schäume ich nur vor WUT!`);drop('shampoo');f.schaum=1;sfx('quietsch');Spiel.neu('chris');Spiel.neu('lorenzo');return D(`chris: Schaum! Überall Schaum! Und die Flasche ist unser MIKROFON!`)},
 /* Mitten im Duett: Der Professor kommt mit Handtuch herein, staunt und geht wortlos */
 async besuch(){const f=F();f.noten=1;redraw();Spiel.singt(['chris','lorenzo'],1);Spiel.blick(330);put('prof',-50,344,1);await walk('prof',250,344);await wait(700);f.staunt=1;Spiel.neu('prof');sfx('plopp');await wait(2100);face('prof',-1);await wait(500);await walk('prof',-60,344);remove('prof');f.staunt=0;f.noten=0;Spiel.singt(['chris','lorenzo'],0);redraw()},
 async singen(){const f=F();if(!f.warm)return D(`chris: Ich s-s-singe nicht bei f-f-fünf Grad!
    lorenzo: Du singst doch schon. Sehr hoch.`);if(!f.schaum)return D(`chris: Zum Singen fehlt mir ein Mikrofon. Und Schaum. Alle großen Künstler haben Schaum.`);if(!f.trommel)return D(`chris: Uns fehlt noch der RHYTHMUS. Haben wir einen Trommler?
    lorenzo: Der Schrank hat Hände wie Bratpfannen!`);
  await D(`lorenzo: Chris? Kennst du den Song von KING LOUIE? Aus dem DSCHUNGELBUCH?
    chris: Ob ich ihn KENNE? Ich BIN er!
    lorenzo: Aber mit EIGENEM Text! Für uns!
    schrank: *BUMM* *TSCHAK* *BUMM*`);Spiel.musik(10);tanz(['chris','lorenzo'],4);
  await D(`chris: ♪ Mein Bart ist nass, mein Bauch ist rund, und Duschen ist ... ♪`);await wahlbis(['♪ ... gesund! ♪','♪ ... Tomate! ♪','♪ ... am Dienstag! ♪'],[`chris: JA! Du hast es im BLUT!`,`chris: Das ist ein Gemüse, kein Reim.`,`chris: Nichts reimt sich auf Dienstag.`],0);
  await D(`lorenzo: ♪ Schubidu, ich mach ein Tor, mit Shampoo hinter meinem ... ♪`);await wahlbis(['♪ ... Auto! ♪','♪ ... Ohr! ♪','♪ ... Steuerberater! ♪'],[`lorenzo: Warum steht dein Auto in der Dusche?`,`lorenzo: ♪ OHR! OHR! OHR! ♪`,`lorenzo: Der hat mich auch schon mal gewaschen.`],1);
  await RAEUME.dusche.besuch();await D(`chris: ♪ Wir sind zwei Affen, frisch und rein, ♪
    lorenzo: ♪ und einer davon braucht ein ... ♪`);await wahlbis(['♪ ... Klavier! ♪','♪ ... Handtuch! ♪','♪ ... Bananenbein! ♪'],[`chris: Das passt nicht durch die Tür.`,`chris: Stimmt. Aber es reimt sich nicht.`,`chris: Was ist das? Egal! GROSSARTIG!`],2);
  sfx('prost');await D(`schrank: *BUMM* *TSCHAK* *KRACH*
    floh: Er hat den Eimer DURCHGETROMMELT!
    alan: WER SINGT DA?! ... Und warum ist es so GUT?`,{schrank:'Schrank (aus der Kabine)',floh:'Floh (aus der Kabine)',alan:'Alan (vor der Tür)'});tanz(['chris','lorenzo'],0);Spiel.musik(4);
  await D(`lorenzo: War da vorhin jemand?
    chris: Nur der Dampf. Der hatte eine Brille auf.`);
  await D(`lorenzo: Du, Chris? Morgen ist wieder Training. Und meine letzte Bahn ist weg.
    chris: Schlaf bei mir! Corinna freut sich bestimmt!
    lorenzo: Wer ist Corinna?
    chris: Meine Freundin. Sie wohnt auch da. Sie ... freut sich bestimmt.`);return ch(29)}
},
cwohn:{musik:3,walk:[60,900,346,390],
 cast:S=>[...(S.f.ja&&S.f.bettda?[]:[{id:'corinna',x:620,y:350,dir:-1}]),{id:'lorenzo',x:330,y:352,dir:1}],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(29);await D(`chris: Schatz? Ich habe jemanden mitgebracht.
   corinna: Einen Hund?
   lorenzo: Hallo! Ich bin Lorenzo! Ich haare auch!
   corinna: ... Chris. Küche. Sofort.
   chris: Wir stehen im Wohnzimmer.
   corinna: Wie LANGE bleibt er?
   chris: Nur zwei Nächte.
   corinna: ZWEI?!`)},
 hs:[
  {id:'cflur',n:'Wohnungstür',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,look:'Die Wohnungstür. Corinna schaut abwechselnd auf sie und auf Lorenzo.',use:'Weglaufen? Das ist meine Wohnung. Zur Hälfte. Heute eher zu einem Drittel.'},
  {id:'zurckueche',n:'Zur Küche',r:[812,54,118,250],at:[868,354],dir:1,d:'use',exit:1,use:()=>go('ckueche',100,356,1)},
  {id:'cschrank',n:'Wäscheschrank',r:[170,86,104,208],at:[230,356],d:'open',look:'Der Wäscheschrank. Corinna faltet sogar die Putzlappen.',...alle(()=>RAEUME.cwohn.schrank())},
  {id:'csofa',n:'Sofa',r:[380,200,176,110],at:[470,364],d:'use',look:S=>S.f.bettda?'Lorenzos Bett für zwei Nächte. Es hat schon jetzt Bierflecken.':'Unser Sofa. Weiß. Ausgerechnet WEISS.',use:()=>RAEUME.cwohn.sofa(),items:{bettzeug:()=>RAEUME.cwohn.betten(),leisebier:()=>RAEUME.cwohn.trinken()}},
  {id:'cuhr',n:'Wanduhr',r:[430,76,60,60],at:[460,354],d:'look',look:S=>S.f.runden?'Die Zeiger drehen sich. Oder ich.':'Kurz nach zehn. Der Abend ist jung. Wir nicht.'},
  {id:'cbild',n:'Foto',r:[610,90,70,62],at:[640,354],d:'look',look:'Corinna und ich im Urlaub. Ich halte eine Bratwurst wie einen Pokal.'},
  {id:'corchidee',n:'Corinnas Orchidee',r:[706,196,60,96],at:[730,356],d:'look',look:'Corinnas Orchidee. Sie hat einen Namen, einen Ernährungsplan und mehr Rechte als ich.',use:'Ich atme sie nicht mal an.'},
  {a:'corinna',at:[550,364],dir:1,d:'talk',look:'Corinna. Sie verschränkt die Arme. Innerlich hat sie vier davon.',talk:()=>RAEUME.cwohn.corinna()},
  {a:'lorenzo',at:[400,366],dir:-1,d:'talk',look:'Lorenzo. Er versucht, möglichst klein zu wirken. Es misslingt in alle Richtungen.',talk:()=>D(!F().ja?`lorenzo: Ich glaube, sie mag mich.
     chris: Sie hat ein Kreuz in den Kalender gemacht. In zwei Tagen.`:!F().bettda?`lorenzo: Ich brauche nur eine Decke. Und ein Kissen. Und eine Gutenachtgeschichte.`:`lorenzo: Und jetzt? Schlafen?
     chris: Theoretisch ja.
     lorenzo: Und praktisch?
     chris: Praktisch steht in der Küche BIER. Aber leise! Wenn Corinna aufwacht, schlafe ich AUCH auf dem Sofa.`),items:{leisebier:()=>RAEUME.cwohn.trinken(),bierflaschen:()=>RAEUME.cwohn.laut()}}
 ],
 async schrank(){const f=F();if(!f.ja)return D(`corinna: Was suchst du da? Bettzeug? Haben wir das etwa schon ENTSCHIEDEN?`);if(!f.dk){f.dk=1;sfx('plopp');give('decke');return D(`ich: Eine Wolldecke. Mit Elchen. Lorenzo mag Elche.`)}if(!f.so){f.so=1;sfx('plopp');give('socken');return D(`ich: Dicke Wollsocken. Weich, warm, völlig lautlos.`)}return D(`ich: Den Rest lasse ich gefaltet. Ich hänge an meinem Leben.`)},
 async sofa(){const f=F();return D(!f.ja?`corinna: Er setzt sich NICHT auf das weiße Sofa.`:!f.bettda?`ich: Lorenzo braucht hier noch Bettzeug. Decke und Kissen.`:`ich: Ohne Bier setze ich mich nicht. Ich bin doch kein Tier.`)},
 async corinna(){const f=F();if(f.ja)return D(`corinna: Zwei Nächte. ZWEI. Ich habe einen Timer gestellt.`);
  await D(`corinna: Nenn mir EINEN guten Grund.
    chris: Darf ich drei nennen?`);
  const R=[['Er trägt SCHLAMM in die Wohnung!','Er zieht die Schuhe aus. Und notfalls die Füße.'],['Er wird den ganzen Kühlschrank LEER essen!','Dann musst du ihn nicht mehr abtauen.'],['Ihr werdet die ganze NACHT trinken!','Wir trinken nur, bis es hell wird. Danach ist es ja Tag.'],['Ich kenne ihn überhaupt NICHT!','Ich auch nicht. Aber er kennt alle Strophen von King Louie.']];
  let g=0,pool=[];while(g<3){if(!pool.length)pool=R.slice().sort(()=>Math.random()-.5);const q=pool.pop();await say('corinna',q[0]);const fa=R.filter(x=>x!==q).sort(()=>Math.random()-.5).slice(0,2);const a=await choose([[q[1],1],[fa[0][1],0],[fa[1][1],0],['Du hast heute schöne Haare.',2]].sort(()=>Math.random()-.5));
   if(a==1){g++;sfx('treffer');Spiel.wackel('corinna');await D(g==1?`corinna: ... Das ist kein Grund. Das ist eine Drohung.`:g==2?`corinna: ... Ich hasse es, dass das Sinn ergibt.`:`corinna: ... FEIN.`)}else await D(a==2?`corinna: Die hatte ich gestern auch schon.`:`corinna: Hörst du mir überhaupt ZU?`)}
  f.ja=1;return D(`corinna: ZWEI Nächte. Er schläft auf dem Sofa. Mit Decke DRUNTER. Und um Mitternacht ist RUHE.
    lorenzo: Du bist ein Engel, Corinna!
    corinna: Nein. Ich habe einen Kalender.`)},
 async betten(){const f=F();drop('bettzeug');f.bettda=1;sfx('plopp');redraw();await D(`lorenzo: Ein NEST!
    corinna: Ich gehe jetzt schlafen. Wenn ich auch nur EINE Flasche klirren höre ...
    chris: Du wirst nichts hören!`);await walk('corinna',60,356);remove('corinna')},
 async laut(){sfx('ding');return D(`ich: *klirr*
    gegen: CHRIS?!
    chris: Das war die ... Orchidee!
    ich: Die Flaschen müssen leiser werden. Etwas Weiches drumherum ...`,{gegen:'Corinna (aus dem Schlafzimmer)'})},
 async trinken(){const f=F();if(!f.bettda)return D(`corinna: Was hast du da in den SOCKEN?
    chris: Füße.
    ich: Erst muss Corinna schlafen. Und dafür braucht Lorenzo ein Bett.`);
  drop('leisebier');await D(`lorenzo: Bier in SOCKEN! Du bist ein GENIE!
    chris: *flüster* Prost.`);sfx('schluck');f.runden=1;await wahlbis(['*flüster* Auf Corinna!','AUF CORINNA!','*sing* ♪ Schubidu! ♪'],[`lorenzo: *flüster* Auf die geduldigste Frau der Welt!`,`gegen: ICH HÖRE EUCH!`,`gegen: ICH KENNE DAS LIED!`].map(x=>x),0);
  await card(0,'Ein Uhr');f.runden=3;Spiel.schwips(3);redraw();sfx('schluck');await D(`lorenzo: Chrisss. Warum heißt es eigentlich RUGBY?`);await wahlbis(['Weil "Aua" schon vergeben war.','Nach dem Erfinder. Herrn Rugby.','Pssst!'],[`lorenzo: *wein* Das ist sssoo schön.`,`lorenzo: Hatte er auch einen Bart?`,`lorenzo: PSSSST!
    chris: Du bist LAUTER als ich!`],0);
  await card(0,'Vier Uhr');f.runden=5;Spiel.schwips(5);redraw();sfx('schluck');await D(`chris: Weissst du, was du bissst, Lorenzo?
    lorenzo: Durssstig?
    chris: Mein BESSSTER Freund. Seit GESSSTERN.
    lorenzo: Ich zünde uns eine Kerze an. Hassst du Feuer?
    chris: Dasss issst eine GURKE.`);await card(0,'Sechs Uhr dreißig');sfx('alarm');await D(`gegen: *RIIIIIING*`,{gegen:'Wecker'});put('corinna',90,354,1);await walk('corinna',220,356);await D(`corinna: Guten Morgen. Warum tragen die Flaschen meine SOCKEN?
    chris: Ihnen war kalt.
    corinna: Ihr habt in dreißig Minuten TRAINING.
    lorenzo: ... Was ist Training?`);return ch(30)}
},
ckueche:{musik:3,walk:[60,900,346,390],cast:S=>[],
 hs:[
  {id:'zurueck',n:'Zum Wohnzimmer',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:()=>go('cwohn',860,356,-1)},
  {id:'ckuehl',n:'Corinnas Kühlschrank',r:[170,96,100,198],at:[240,356],d:'open',look:'Links Corinnas Seite: Salat, Joghurt, Ordnung. Rechts meine: Bier.',...alle(()=>RAEUME.ckueche.kuehl())},
  {id:'ctrockner',n:'Wäschetrockner',r:[330,196,96,98],at:[380,356],d:'open',look:'Der Trockner. Er ist noch warm.',...alle(hol('kissen','ki',`ich: Ein Kissen! Frisch, flauschig, warm. Zu gut für Lorenzo.`,`ich: Der Rest gehört Corinna. Alles gehört Corinna.`))},
  {id:'ckalender',n:'Kalender',r:[470,84,90,92],at:[510,354],d:'look',look:'Übermorgen ist rot eingekreist. "ER GEHT!!!" Mit drei Ausrufezeichen und einem Herz.'},
  {id:'cherd',n:'Herd',r:[600,196,110,98],at:[650,356],d:'look',look:'Der Herd. Ich darf ihn anschauen.',use:'Nach dem Vorfall mit dem Pudding? Nein.'}
 ],
 async kuehl(){const f=F();if(f.bi)return D(`ich: Nur noch Salat. Den hat Lorenzo höflich gegrüßt.`);if(!f.ja)return D(`ich: Erst muss Corinna Ja sagen. Bier hilft da gerade nicht.`);f.bi=1;sfx('plopp');give('bierflaschen');return D(`ich: Zwölf Flaschen. *klirr* *klirr* Sie sind LAUT. So wacht Corinna auf.`)}
},
wald:{musik:2,walk:[60,900,346,390],
 cast:S=>[...(S.f.lweg?[]:[{id:'lorenzo',x:290,y:350,dir:1}]),...(S.f.lweg?[{id:'prof',x:720,y:350,dir:-1}]:[])],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(31);await D(`chris: Kilometer eins. Ich sterbe.
   lorenzo: Geh ohne mich, Chris. Ich wohne jetzt hier. Auf diesem Baumstumpf.
   chris: Der Letzte wäscht die Trikots!
   lorenzo: Ich habe sie schon gerochen. Ich nehme die Schande.
   ich: Lorenzo läuft nur, wenn es am Ende etwas gibt. Etwas Kaltes. Mit Schaum.`)},
 hs:[
  {id:'zurstart',n:'Zurück zum Start',r:[0,120,70,190],at:[80,356],dir:-1,d:'use',exit:1,use:()=>D(`gegen: ICH SEHE DICH, CHRIS! FALSCHE RICHTUNG!`,{gegen:'Alan (mit Fernglas)'})},
  {id:'weiterlauf',n:'Weiter zum See',r:[870,110,80,200],at:[880,356],dir:1,d:'use',exit:1,use:()=>RAEUME.wald.weiter()},
  {id:'totholz',n:'Umgefallener Baum',r:[400,250,160,56],at:[470,360],d:'look',look:'Ein umgefallener Baum. Er hat vermutlich Alans Training mitgemacht.',...alle(()=>F().ast?D(`ich: Ein Ast reicht. Ich baue eine Angel, kein Floß.`):hol('ast','ast',`ich: Ein langer, biegsamer Ast. Wie eine Angelrute.`,``)())},
  {id:'flatter',n:'Absperrband',r:[570,180,90,60],at:[610,356],d:'take',look:'Rot-weißes Absperrband. "Strecke. Nicht abkürzen! Alan."',...alle(hol('band','bd',`ich: Ein Stück Band. Damit kann man etwas festbinden.`,`ich: Der Rest bleibt. Sonst läuft der Floh bis Dänemark.`))},
  {id:'wegweiser',n:'Wegweiser',r:[790,130,64,170],at:[800,360],d:'look',look:S=>S.f.weg?'"See: rechts." Stimmt wieder.':'"See: links. Rechts: auch links." Da hat jemand dran gedreht. Der Floh kichert im Gebüsch.',use:()=>RAEUME.wald.schild()},
  {a:'lorenzo',at:[370,364],dir:-1,d:'talk',look:'Lorenzo auf seinem neuen Zuhause.',talk:()=>D(`lorenzo: Weck mich, wenn der Sport vorbei ist.
     chris: Und wenn am Ziel ein Bier steht?
     lorenzo: Das Ziel ist weit weg. Das Bier müsste ... NÄHER sein. Vor meiner Nase.`),items:{bierangel:()=>RAEUME.wald.los(),bierdose:()=>D(`lorenzo: Oh, danke! *greift zu*
     chris: NEIN! Wenn du es HAST, läufst du ja nicht mehr!`)}},
  {a:'prof',at:[650,364],dir:1,d:'talk',look:'Der Professor. Er macht eine Pause für die Wissenschaft.',talk:()=>D(F().prof?`prof: Kalium! Faszinierend!`:`prof: Wadenkrampf. Akuter Kaliummangel. Ich stehe hier, bis mir jemand eine Banane bringt.
     chris: Du stehst mitten auf dem WEG.
     prof: Ich weiß. Im Verpflegungskorb am Baum müsste eine sein.`),items:{banane:()=>RAEUME.wald.prof()}},
  {id:'korb',n:'Verpflegungskorb',r:[110,238,76,60],at:[180,362],dir:-1,d:'open',look:'Alans Verpflegungskorb. Inhalt: Obst, Verachtung und ein Zettel: "Bier gibt es im ZIEL!"',...alle(hol('banane','ba',`ich: Eine Banane. King Louie wäre stolz.`,`ich: Nur noch Verachtung. Die lasse ich liegen.`))}
 ],
 async los(){const f=F();drop('bierangel');f.lweg=1;sfx('auto');await D(`lorenzo: ... Bier?
    chris: Hol es dir, Tiger.
    lorenzo: BIER! BIIIIIER! WARUM KOMMT ES NICHT NÄHER?!`);await walk('lorenzo',980,360);remove('lorenzo');put('prof',720,350,-1);await D(`gegen: WAR DAS EIN REH?
    chris: Das war mein bester Freund.
    chris: So. Und jetzt ich. Platz zwölf. Von zwölf.`,{gegen:'Floh (im Gebüsch)'})},
 async schild(){const f=F();if(f.weg)return D(`ich: Er stimmt jetzt. Finger weg.`);if(!f.lweg)return D(`ich: Erst muss Lorenzo loslaufen.`);await wahlbis(['Nach links drehen.','Nach rechts drehen.','Nach oben drehen.'],[`ich: Da geht es zur Autobahn. Verlockend. Aber nein.`,`ich: Rechts! Da glitzert auch Wasser.`,`ich: Da wohnt nur ein Eichhörnchen. Es zeigt mir einen Vogel.`],1);f.weg=1;sfx('quietsch');redraw();return D(`gegen: Menno!
    chris: Drei Leute sind falsch abgebogen. Platz neun!`,{gegen:'Floh (im Gebüsch)'})},
 async prof(){const f=F();if(f.prof)return;drop('banane');f.prof=1;sfx('schluck');await D(`prof: *mampf* Der Krampf löst sich! Ich trete zur Seite! Aus DANKBARKEIT!`);await walk('prof',600,348);return D(`chris: Platz acht! Ich bin ein GEPARD! Ein sehr langsamer!`)},
 async weiter(){const f=F();if(!f.lweg)return D(`ich: Ohne Lorenzo laufe ich nicht los. Er braucht einen Anreiz. Mit Schaum.`);if(!f.prof)return D(`prof: Hier geht es nicht weiter. Ich habe KRAMPF.`);if(!f.weg)return D(`ich: Wohin jetzt? Der Wegweiser ergibt keinen Sinn.`);return go('see',110,358,1)}
},
see:{musik:2,walk:[60,560,346,390],
 cast:S=>S.f.schwimmt?[]:[{id:'floh',x:380,y:350,dir:1}],
 async enter(){const f=F();if(f.i2)return;f.i2=1;await D(`chris: Der See. Er ist ... NASS.
   floh: Und elf Grad! Ich warte, bis er wärmer wird!
   chris: Wie lange?
   floh: Bis Juli!
   ich: Schwimmen. Ich kann eigentlich nur "Untergehen in Rückenlage".`)},
 hs:[
  {id:'zumwald',n:'Zurück in den Wald',r:[0,120,70,190],at:[80,356],dir:-1,d:'use',exit:1,use:()=>go('wald',860,356,-1)},
  {id:'rettung',n:'Rettungshütte',r:[110,130,130,166],at:[200,356],d:'open',look:'Die Hütte der Wasserwacht. Geschlossen. Das Wasser ist ihnen zu kalt.',...alle(()=>RAEUME.see.huette())},
  {id:'schilf',n:'Schilf',r:[500,210,60,96],at:[500,360],d:'look',look:'Schilf. Damit kann man unter Wasser atmen. In Filmen.',use:'Ich rauche genug komische Sachen.'},
  {id:'wasserh',n:'See',r:[580,220,370,130],at:[550,362],dir:1,d:'use',look:'Achthundert Meter Wasser. Am anderen Ufer: das Ziel. Und ein Punkt, der nach BIER schreit.',use:()=>RAEUME.see.schwimmen()},
  {a:'floh',at:[310,364],dir:1,d:'talk',look:'Der Floh. Bis zu den Knöcheln im Wasser. Bei ihm ist das fast die Hüfte.',talk:()=>D(`floh: In der Hütte sind Schwimmflügel! Für Kinder und Angsthasen!
     chris: Ich bin beides.`)}
 ],
 async huette(){const f=F();if(f.sf)return D(`ich: Nur noch ein Schwimmring in Einhornform. Für den Ernstfall.`);f.sf=1;sfx('plopp');give('schwimmfluegel');return D(`ich: Orange Schwimmflügel. "Bis 30 Kilo." Pro Arm, nehme ich an.`)},
 async anziehen(){const f=F();if(S_().scene!='see')return D(`ich: Im Trockenen? Ich habe auch meinen Stolz.`);drop('schwimmfluegel');f.fluegel=1;Spiel.neu('chris');sfx('quietsch');return D(`ich: *quietsch* Sie sitzen. Meine Arme werden lila.
    floh: Du siehst GEFÄHRLICH aus!`)},
 async schwimmen(){const f=F();if(!f.fluegel)return D(has('schwimmfluegel')?`ich: Erst die Schwimmflügel anziehen.`:`ich: Ohne Hilfe komme ich nur nach UNTEN. In der Hütte ist bestimmt etwas.`);
  await D(`chris: Für Lorenzo! Für die Ehre! Für ... *platsch* ... KAAAAALT!`);sfx('schluck');f.schwimmt=1;remove('chris');remove('floh');redraw();await wahlbis(['Schmetterling!','Hundepaddeln!','Brust raus!'],[`flohr: Der Schmetterling ERTRINKT!`,`flohr: Er paddelt! Er überholt EINEN! ZWEI!`,`flohr: Raus? Er ist ein U-BOOT!`],1);f.schwimmt=2;redraw();await wahlbis(['Wie eine Ente!','Wie ein Stein!','Wie King Louie!'],[`flohr: Er QUAKT! Die anderen drehen sich um! Er zieht VORBEI!`,`flohr: Nein! Nicht wie ein STEIN!`,`flohr: Affen schwimmen nicht, Chris!`],0);f.schwimmt=3;redraw();sfx('prost');await D(`chris: Halbzeit! Welcher Platz bin ich?
    gegen: FÜNFTER! Du bist FÜNFTER!
    chris: FÜNFTER?! Das muss ich FEIERN! Kurz auf den Rücken legen ...`,{gegen:'Floh (am Ufer)'});await wait(500);await D(`gegen: Entschuldigung, junger Mann. Aquagymnastik. Darf ich mal durch?`,{gegen:'Rentnerin'});await D(`gegen: Quak.`,{gegen:'Ente'});await D(`chris: Haben mich gerade eine OMA und eine ENTE überholt?!`);await go('ziel',90,360,1)}
},
ziel:{musik:4,walk:[60,900,346,390],cast:S=>[{id:'alan',x:690,y:350,dir:-1},{id:'lorenzo',x:560,y:352,dir:-1},{id:'prof',x:800,y:350,dir:-1}],
 async enter(){const f=F();if(f.i3)return;f.i3=1;await walk('chris',400,364);await D(`chris: *keuch* ... Bin ich ... *keuch* ... tot?
   alan: SIEBTER! Du bist SIEBTER, Chris!
   chris: Aber ich war FÜNFTER! In der MITTE!
   alan: Das Rennen endet aber am ENDE!
   chris: Und Lorenzo? Kommt er noch?
   lorenzo: Chris! Es ist WARM geworden, das Bier!
   chris: Lorenzo?! Du bist schon HIER?
   alan: Er hat GEWONNEN! Mit SECHZEHN MINUTEN Vorsprung! Er ist durch den See GELAUFEN!
   lorenzo: Da war ein SEE?
   prof: Physikalisch ist das unmöglich. Ich habe es dreimal nachgerechnet.
   alan: Samstag ist SPIEL. Ihr seid beide im KADER!
   lorenzo: Gibt es da Bier?
   alan: Mate. Ich bin AUSTRALIER. Natürlich gibt es BIER! DANACH! Und zwar KALT!
   chris: Dann gewinnen wir.`);return ch(32)},hs:[]},
feld:{musik:2,walk:[60,900,346,390],
 cast:S=>[...[1,2,3,4,5,6,7,8].map(i=>({id:'g'+i,x:250+i*72,y:i%2?350:376,dir:-1}))],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(33);await D(`gegen: Letzte Minute! Zwölf zu vierzehn! Der Ball kommt zu ... CHRIS?!
   alan: NICHT zu CHRIS!
   chris: ICH HABE IHN! Ich habe den BALL! ... Was mache ich jetzt?
   alan: LAUF!
   chris: Da stehen ACHT Leute!`,{gegen:'Stadionsprecher',alan:'Alan (am Spielfeldrand)'});await RAEUME.feld.lauf()},
 hs:[{id:'feldlauf',n:'Weiterlaufen',r:[200,120,700,260],at:[130,364],dir:1,d:'use',look:'Acht Verteidiger. Und ich habe gefrühstückt. Zum Glück nur Bier.',use:()=>RAEUME.feld.lauf()}],
 async lauf(){const f=F(),fall=async(a,x)=>{await walk('chris',x,364);sfx('stempel');tanz(a,3);await wait(250)};
  await wahlbis(['Stehen bleiben.','Antäuschen und links vorbei!','Nach dem Weg fragen.'],[`alan: LAUFEN, habe ich gesagt!`,`chris: Schau mal, eine MAUS!`,`sprecher: Da lang. Nein, warte!`].map(x=>x),1);await fall(['g1','g2'],420);await D(`sprecher: ZWEI Mann vorbei!`,{sprecher:'Stadionsprecher'});
  await wahlbis(['BAUCH VORAUS!','Rückwärts laufen!','Entschuldigung sagen!'],[`sprecher: Er PRALLT an ihm AB! An dem BAUCH!`,`alan: DAS ANDERE VORNE!`,`alan: DAS IST RUGBY, KEIN TANZTEE!`],0);await fall(['g3','g4'],565);await D(`sprecher: VIER! Was hat der gefrühstückt?
    chris: NICHTS! ALAN HAT ES GESTRICHEN!`,{sprecher:'Stadionsprecher'});
  await wahlbis(['King Louie singen!','Um Hilfe rufen!','Den Schuh binden!'],[`sprecher: Er SINGT! Die Verteidigung TANZT!`,`chris: HILFE! ... Es kommt keiner!`,`alan: JETZT?!`],0);await fall(['g5','g6'],710);await D(`sprecher: SECHS!`,{sprecher:'Stadionsprecher'});
  await wahlbis(['"Fahrkartenkontrolle!" rufen!','Aufgeben.','Hüpfen!'],[`sprecher: Zwei rennen WEG! ACHT! ACHT MANN! Er hat ALLE hinter sich gelassen!`,`alan: WIR GEBEN HIER NUR LEERE FLASCHEN AUF!`,`sprecher: Er hüpft! Warum HÜPFT er?`],0);walk('g7',990,350).then(()=>remove('g7'));walk('g8',990,380).then(()=>remove('g8'));await walk('chris',800,364);
  await D(`chris: Ich ... *keuch* ... kann ... *keuch* ... nicht mehr ... Ist da JEMAND?`);put('lorenzo',-40,370,1);await walk('lorenzo',690,372);await D(`lorenzo: ICH BIN DA, CHRIS! Als EINZIGER! Die anderen machen PAUSE!`);await wahlbis(['Zu Lorenzo passen! Nach HINTEN!','Nach vorne werfen!','Den Ball essen!'],[`chris: FANG, LORENZO!`,`alan: WAS HABE ICH EUCH BEIGEBRACHT?!`,`chris: Zäh.`],0);
  f.pass=1;Spiel.neu('chris');Spiel.neu('lorenzo');sfx('plopp');await D(`lorenzo: ICH HABE IHN! Noch FÜNF METER! Ich sehe die LINIE! Ich sehe das BIER!`);put('g7',1000,366,-1);put('g8',1010,378,-1);walk('g7',880,366);await walk('g8',900,378);await walk('lorenzo',830,372);sfx('stempel');sfx('treffer');tanz(['lorenzo'],3);await D(`sprecher: GESTOPPT! Lorenzo wird GESTOPPT! Einen METER vor der Linie!
    lorenzo: *mmpf* ... Ich rieche die Linie ...
    sprecher: Aber der Ball ist FREI! Da kommt ... der FLOH! Er sieht wieder! Er sieht den BALL!`,{sprecher:'Stadionsprecher'});tanz(['lorenzo'],0);put('floh',-40,360,1);await walk('floh',940,360);sfx('gong');await wait(300);sfx('prost');await D(`sprecher: VERSUCH! VERSUCH! SIEBZEHN ZU VIERZEHN! AUS! SIEG!
    chris: WIR HABEN GEWONNEN!
    lorenzo: Mit meinem GESICHT!
    alan: *schnief* Ich habe Heuschnupfen. Lasst mich.`,{sprecher:'Stadionsprecher',alan:'Alan (am Spielfeldrand)'});await go('clubhaus',110,360,1)}
},
clubhaus:{musik:5,walk:[60,900,346,390],
 cast:S=>[{id:'uschi',x:560,y:316,dir:-1},{id:'lorenzo',x:330,y:352,dir:1},{id:'alan',x:770,y:350,dir:-1},{id:'schrank',x:868,y:362,dir:-1}],
 async enter(){const f=F();if(f.i2)return;f.i2=1;await D(`lorenzo: DRITTE HALBZEIT!
   chris: Die einzige, die wir trainiert haben!
   uschi: Glückwunsch, Jungs! Schlechte Nachricht: Der Schrank hat gejubelt. Mit den Armen. Es gibt KEINE GLÄSER mehr.
   schrank: Klirr.`)},
 hs:[
  {id:'cltuer',n:'Ausgang',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:'Gehen? VOR dem Bier? Bin ich krank?'},
  {id:'vitrine',n:'Pokalvitrine',r:[164,84,130,110],at:[250,356],d:'open',look:S=>S.f.po?'Leer. Bis auf eine Urkunde: "Teilgenommen, 1987".':'Ein einziger Pokal. "Schönste Vereinsjacke 1991". Er fasst mindestens vier Liter.',...alle(hol('pokal','po',`ich: Der Pokal! Groß wie ein Eimer. Und innen wohnt eine Spinne.`,`ich: Mehr haben wir nie gewonnen.`))},
  {id:'cspuele',n:'Spülbecken',r:[690,196,74,50],at:[720,356],d:'use',look:'Ein Spülbecken. Der sauberste Ort im Verein.',use:'Meine Hände? Die sind heute historisch. Die wasche ich nicht.',items:{pokal:()=>RAEUME.clubhaus.spuelen()}},
  {id:'fass',n:'Bierfass',r:[420,196,70,60],at:[450,360],d:'use',look:S=>S.f.zapf?'Es läuft. Das Fass und mein Leben.':'Das Fass ist voll, aber der Hahn fehlt. Ein Zettel: "SIEGERBIER! Erst gewinnen! Alan."',use:()=>F().zapf?D(`ich: Uschi zapft. Ich trinke. Arbeitsteilung.`):D(`ich: Ohne Zapfhahn kommt nichts. Den hat Alan.`),items:{zapfhahn:()=>RAEUME.clubhaus.hahn()}},
  {id:'siegfoto',n:'Mannschaftsfoto',r:[330,80,100,70],at:[380,354],d:'look',look:'Unser Team. Lorenzo ist verschwommen. Er war gerade auf dem Weg zum Buffet.'},
  {a:'uschi',at:[560,362],d:'talk',look:'Uschi. Sie führt die Bar, die Kasse und die Mannschaft.',talk:()=>D(F().zapf?`uschi: Das Bier läuft! Jetzt noch etwas, wo ich es REINMACHEN kann.`:`uschi: Kein Glas, kein Hahn. Das ist Alans SIEGERBIER. Den Zapfhahn hat er selbst, "bis zum ersten Sieg". Das war vor elf Jahren. Seitdem trinkt er aus der Flasche.`),items:{pokal:()=>D(`uschi: Da wohnt eine SPINNE drin! Erst spülen!`),pokalsauber:()=>RAEUME.clubhaus.runde()}},
  {a:'alan',at:[700,364],dir:1,d:'talk',look:'Alan. Er lächelt unter dem Cowboyhut. Es sieht aus, als täte es weh.',talk:()=>RAEUME.clubhaus.alan()},
  {a:'schrank',at:[300,366],dir:-1,d:'talk',look:'Der Schrank. Stolz. Und voller Splitter.',talk:()=>D(`schrank: Ich habe gejubelt.
     chris: Das haben die Gläser auch gemerkt.`)},
  {a:'lorenzo',at:[400,366],dir:-1,d:'talk',look:'Lorenzo. Held des Tages. Gras im Bart, Glanz im Auge.',talk:()=>D(`lorenzo: Acht Mann, Chris! ACHT!
     chris: Und du warst da. Als Einziger.
     lorenzo: Ich dachte, du läufst zum BUFFET.`)}
 ],
 async spuelen(){drop('pokal');sfx('schluck');give('pokalsauber');return D(`ich: Schrubb, schrubb ... Die Spinne zieht in den Schrank. Den echten.`)},
 async alan(){const f=F();if(f.hahn)return D(`alan: Morgen um sieben: TRAINING!
    chris: Morgen ist SONNTAG.
    alan: ... Dann ACHT.`);await D(`alan: Ihr habt gewonnen, mates. Das ist ... ungewohnt.
    alan: Elf Jahre warte ich auf dieses BIER.`);await wahlbis(['Gib den Zapfhahn her!','Danke, Alan. Für alles.','Wann gibt es Frühstück?'],[`alan: SO redet man nicht mit seinem TRAINER!`,`alan: ... *schnief* ... Heuschnupfen. Schlimm dieses Jahr.`,`alan: FRÜHSTÜCK FÄLLT AUS!`],1);f.hahn=1;sfx('ding');give('zapfhahn');return D(`alan: Hier. Der Zapfhahn. Ich trage ihn seit elf Jahren am HERZEN.
    chris: Er ist warm.
    alan: Der HAHN darf das! Das BIER nicht!`)},
 async hahn(){const f=F();drop('zapfhahn');f.zapf=1;sfx('stempel');redraw();return D(`ich: Dreh ... klopf ... *ZISCH* ... ES LÄUFT!`)},
 async runde(){const f=F();if(!f.zapf)return D(`uschi: Sauber! Aber ohne Zapfhahn kann ich dir nur LUFT einschenken.`);drop('pokalsauber');sfx('schluck');await D(`uschi: Vier Liter! Für die HELDEN!
    lorenzo: Wer trinkt zuerst?`);await wahlbis(['Lorenzo! Er hat das Rennen gewonnen.','Ich! Acht Mann!','Beide gleichzeitig!'],[`lorenzo: Nein, DU! Acht Mann!`,`alan: Du hast NICHT getroffen!`,`lorenzo: Zwei Bärte, ein Pokal! Wie im MÄRCHEN!`],2);sfx('prost');tanz(['lorenzo','schrank','alan','chris']);await D(`schrank: Ich singe jetzt.
    chris: ♪ Wir sind zwei Affen, frisch und rein! ♪
    lorenzo: ♪ Und einer lief durch einen See hinein! ♪`);tanz(['lorenzo','schrank','alan','chris'],0);await card(0,'Sehr viele Pokale später');await D(`lorenzo: Chrisss? Dasss war die bessste Woche meinesss Lebensss.
    chris: Meiner auch. Und Corinna hat dich nur viermal angeschrien.
    lorenzo: Wir sssollten irgendwann mal ZUSAMMENZIEHEN!
    chris: Hahaha! Ja! Wasss soll da schon SCHIEFGEHEN?
    lorenzo: Hahaha!
    alan: ... Oh nein.`);await card(0,'Einige Zeit später');return ch(8)}
}
});
Object.assign(KOMBI,{
 'ballplatt+pumpe':async()=>{drop('ballplatt');drop('pumpe');for(let i=0;i<3;i++){sfx('zug');await wait(250)}give('ballvoll');await D(`ich: *pfft* *pfft* *pfft* Rund! Also ... so rund, wie er wird.`)},
 'filzer+zettelk':async()=>{drop('filzer');drop('zettelk');sfx('ding');give('kontrollschild');await D(`ich: "Fahrkarten, bitte!" Lorenzo wird AUSRASTEN.`)},
 'decke+kissen':async()=>{drop('decke');drop('kissen');sfx('plopp');give('bettzeug');await D(`ich: Decke plus Kissen gleich Gästebett. Ich bin Innenarchitekt.`)},
 'bierflaschen+socken':async()=>{drop('bierflaschen');drop('socken');sfx('plopp');give('leisebier');await D(`ich: Jede Flasche bekommt eine Socke. Kein Klirren mehr. Nur noch flauschiges Glück.`)},
 'aspirin+wasserbecher':async()=>{drop('aspirin');drop('wasserbecher');sfx('schluck');give('sprudel');await D(`ich: *sprudel* Das zischt lauter als mein Kopf.`)},
 'ast+band':async()=>{drop('ast');drop('band');sfx('plopp');give('rute');await D(`ich: Eine Angelrute! Jetzt fehlt nur der Köder.`)},
 'bierdose+rute':async()=>{drop('bierdose');drop('rute');sfx('ding');give('bierangel');await D(`ich: Eine Bierangel. Die Wissenschaft wird mir danken.`)},
 'band+bierdose':'Das Band hält. Aber es fehlt noch etwas Langes.',
 'ast+bierdose':'Die Dose rutscht ab. Ich brauche etwas zum Festbinden.'
});
Object.assign(SELBST,{
 schwimmfluegel:()=>RAEUME.see.anziehen(),
 shampoo:'Erst unter der Dusche. Trocken schäumt nur Alan.',
 vaseline:'Auf die Ohren? Noch habe ich zwei schöne.',
 bierdose:'Nein! Das ist Lorenzos Motivation. Und meine Selbstbeherrschung.',
 kaffeebecher:'Ein Schluck ... nein. Lorenzo braucht ihn dringender.',
 kippen:'Ohne Feuer? Dann kaue ich sie. Nein.',
 mundschutz:'Das ist Lorenzos. Er schmeckt nach Seife. Frag nicht, woher ich das weiß.',
 banane:'Ich bin mehr der flüssige Typ.',
 eisbeutel:'Aaah. Erfrischend. Aber das Bier braucht ihn mehr.'
});

function tippRG(S){const f=S.f,h=i=>S.inv.includes(i),zk='Durch die Tür links geht es in die Kabine.',zp='Zurück auf den Platz, durch die Tür links.',ka=S.scene=='kabine';
 switch(S.ch){
 case 26: if(!f.alanweg)return ['Alan ablenken',h('klemmbrett')?(ka?zp:'Gib Alan das Klemmbrett.'):ka?'Alans Klemmbrett liegt im Spind.':'Alan sucht sein Klemmbrett. Schau in der Kabine nach.'];if(!f.kalt)return ['Das Bier kühlen',h('eisbeutel')?(ka?zp:'Benutze den Eisbeutel mit den Tackle-Säcken.'):ka?'In der Eisbox liegt ein Eisbeutel.':zk];return ['Das Bier öffnen',h('stollen')?(ka?zp:'Benutze den Stollenschlüssel mit den Tackle-Säcken.'):ka?'Auf der Bank liegt ein Stollenschlüssel.':zk];
 case 27: if(!f.pass)return ['Das Passen üben',h('ballvoll')?'Gib Lorenzo den Ball. Und denk daran: nach hinten.':!f.ball?'Heb den platten Ball vom Platz auf.':h('pumpe')?'Benutze die Pumpe mit dem Ball.':ka?'Die Pumpe liegt im Spind.':zk];if(!f.tack)return ['Das Tackeln üben',h('kontrollschild')?'Häng das Schild an den Tackle-Sack.':h('filzer')&&h('zettelk')?'Beschrifte den Zettel mit dem Filzstift.':'Lorenzo hasst Fahrkartenkontrolleure. In der Kabine gibt es einen Zettel am Aushang und einen Filzstift auf der Bank.'];return ['Das Gedränge üben',f.fett?'An die Maschine: Hocken, Festhalten, Schieben.':h('vaseline')?'Schmier die Gedrängemaschine mit Vaseline.':'Im Erste-Hilfe-Schrank in der Kabine liegt Vaseline.'];
 case 28: if(!f.warm)return ['Warm duschen',h('duschmarke')?'Benutze die Duschmarke mit dem Automaten in der Dusche.':'Im Spind liegt eine Duschmarke. In einem Schuh.'];if(!f.schaum)return ['Das Duschduett vorbereiten',h('shampoo')?'Gib Chris das Shampoo.':'Auf der Bank in der Kabine liegt Shampoo.'];if(!f.trommel)return ['Das Duschduett vorbereiten',h('putzeimer')?'Gib dem Schrank den Eimer.':'Der Schrank braucht eine Trommel. Schau noch mal auf die Bank.'];return ['King Louie singen','Rede mit Chris in der Dusche und finde die Reime.'];
 case 29: if(!f.ja)return ['Corinna überzeugen','Rede mit Corinna und finde auf jeden Vorwurf die passende Antwort.'];if(!f.bettda)return ['Lorenzo ein Bett bauen',h('bettzeug')?'Leg das Bettzeug auf das Sofa.':h('decke')&&h('kissen')?'Benutze die Decke mit dem Kissen.':h('decke')?'Im Wäschetrockner in der Küche ist ein Kissen.':'Im Wäscheschrank liegt eine Decke.'];return ['Leise Bier trinken',h('leisebier')?'Gib Lorenzo das leise Bier.':!f.bi?'Im Kühlschrank in der Küche steht Bier.':h('socken')?'Zieh den Flaschen die Socken an.':'Die Flaschen klirren. Im Wäscheschrank liegt etwas Weiches.'];
 case 30: if(!f.wach)return ['Lorenzo aufwecken',h('kaffeebecher')?'Gib Lorenzo den Kaffee.':'Auf der Bank steht Alans Thermoskanne.'];return ['Feuer finden',h('feuerzeug')?'Gib Lorenzo Feuer.':h('sprudel')?'Gib dem Schrank das Sprudelwasser.':h('aspirin')&&h('wasserbecher')?'Löse die Tablette im Wasser auf.':'Der Schrank tauscht Feuer gegen eine Kopfschmerztablette. In der Kabine gibt es eine Tablette und Wasser.'];
 case 31: if(!f.lweg)return ['Lorenzo zum Laufen bringen',h('bierangel')?'Halte Lorenzo die Bierangel vor die Nase.':h('rute')?'Häng die Bierdose an die Rute.':'Bau eine Angel: Ast vom umgefallenen Baum, Absperrband, Bierdose.'];if(S.scene=='wald'){if(!f.prof)return ['Den Lauf überstehen',h('banane')?'Gib dem Professor die Banane.':'Der Professor braucht eine Banane. Links steht ein Korb.'];if(!f.weg)return ['Den Lauf überstehen','Dreh den Wegweiser wieder richtig.'];return ['Den Lauf überstehen','Weiter nach rechts zum See.']}return ['Durch den See schwimmen',f.fluegel?'Ab ins Wasser!':h('schwimmfluegel')?'Benutze die Schwimmflügel mit Chris selbst.':'In der Rettungshütte gibt es Schwimmflügel.'];
 case 32: if(!f.klappe)return ['Ordentlich angeben','Rede mit Lorenzo und übertrumpfe seine Sprüche.'];if(!f.lrein)return ['Lorenzo ins Spiel bringen',!f.mundl?(h('mundschutz')?'Gib Lorenzo den Mundschutz.':'In der Sporttasche liegt der Mundschutz.'):!f.schrankmued?(h('eisspray')?'Benutze das Eisspray mit dem Schrank.':'Schau noch mal in die Sporttasche.'):'Rede jetzt mit Alan.'];return ['Chris ins Spiel bringen',h('wechseltafel')?'Zeig Alan die Wechseltafel. Der Floh trägt die 9.':'Nimm die Wechseltafel aus dem Gras.'];
 default: if(S.scene=='feld')return ['Durch die Verteidigung brechen','Lauf einfach weiter!'];if(!f.zapf)return ['Den Sieg feiern',h('zapfhahn')?'Benutze den Zapfhahn mit dem Bierfass.':'Alan hütet den Zapfhahn für das Siegerbier. Sei nett zu ihm.'];return ['Den Sieg feiern',h('pokalsauber')?'Gib Uschi den sauberen Pokal.':h('pokal')?'Spül den Pokal im Spülbecken.':'Als Glas eignet sich der Pokal in der Vitrine.'];
 }}
