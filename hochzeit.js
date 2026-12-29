/* STORY "Chris und Miriams Hochzeit": Kapitel 17 bis 25 (im Menü 1 bis 9), spielt nach der WG und vor dem Flughafen. */
KAPITEL.push(
 WG(17,'Zwei Ringe, eine Liste','planung','chris',[],300,360,1),
 WG(18,'Nur die Familie','saal','chris',[],330,362,1),
 WG(19,'Alle neune','kegel','lorenzo',[],130,360,1),
 WG(20,'Everybody','saal','lorenzo',[],820,362,-1,{gips:1}),
 WG(21,'Der Hochzeitstanz','saal','chris',[],400,362,1),
 WG(22,'Alle außer Miriam','saal','miriam',['schale'],560,362,-1),
 WG(23,'Das letzte Lied','saal','chris',[],420,362,1),
 WG(24,'Einer fegt immer','saal','chris',[],420,362,1),
 WG(25,'Der Weg zum Bett','hotel','chris',[],130,360,1));
const hol=(i,k,t,z)=>async()=>{const f=F();if(f[k])return D(z);f[k]=1;sfx('plopp');give(i);redraw();return D(t)};
const alle=fn=>({use:fn,take:fn,open:fn});
const wahlbis=async(l,antw,ok)=>{for(;;){const a=await choose(l.map((x,i)=>[x,i]));await D(antw[a]);if(a==ok)return}};
const tanz=(l,an=1)=>Spiel.tanz(l,an);

Object.assign(RAEUME,{
planung:{musik:3,walk:[60,900,346,390],
 cast:S=>[{id:'miriam',x:640,y:350,dir:-1}].concat(S.f.cat==1?[{id:'caterer',x:790,y:352,dir:-1}]:[]),
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(17);await D(`miriam: Chris. Wir müssen reden.
   chris: Was habe ich gemacht?
   miriam: Das hier. *zeigt auf ihren Bauch*
   chris: ... Ach ja! Unser Baby!
   miriam: Es kommt in vier Monaten. Und vorher wird GEHEIRATET. Ich habe eine Liste.
   chris: Location, Caterer, Musik, Gäste. Vier Punkte. Wie schwer kann das sein?
   miriam: Du hast mal für DREI Sachen vier Stunden im Supermarkt verbracht.`)},
 hs:[
  {id:'raus',n:'Zur Besichtigung',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,look:'Die Tür nach draußen. Dahinter warten Kostenvoranschläge.',use:()=>F().termin?go('saal',90,356,1):D(`ich: Wohin denn? Erst brauchen wir einen Termin bei einer Location.`)},
  {id:'kuehl',n:'Kühlschrank',r:[166,96,96,198],at:[230,354],d:'open',look:'Seit Miriam schwanger ist, besteht er zu neunzig Prozent aus Gurken.',...alle(hol('gurkenglas','gg',`ich: Ein Glas saure Gurken. Das vierte. Von heute.`,`ich: Die anderen drei Gläser sind für die Nacht.`))},
  {id:'pinn',n:'Pinnwand mit Prospekten',r:[322,78,160,108],at:[400,354],d:'use',look:'Drei Prospekte für drei Locations. Einer ist vergoldet, einer ist ehrlich, einer ist von Herrn Krause.',...alle(()=>RAEUME.planung.pinn())},
  {id:'telefonp',n:'Unser Telefon',r:[398,214,48,30],at:[420,362],d:'use',look:'Das Telefon. Heute mein wichtigstes Werkzeug.',...alle(()=>RAEUME.planung.anruf())},
  {id:'liste',n:'Miriams Hochzeitsliste',r:[470,210,60,34],at:[500,362],d:'look',look:S=>S.f.loc&&S.f.cat>1&&S.f.mus?'Location, Caterer, Musik: alles abgehakt. Bleibt nur die Gästeliste. Mit einem dicken roten Fragezeichen.':'"1. Location. 2. Caterer. 3. Musik. 4. Gäste." Darunter: "5. Chris wachhalten."'},
  {id:'schubl',n:'Kommode',r:[694,216,100,80],at:[740,356],d:'open',look:'Die Kommode. Oben Kerzen, unten Krabbeldecken, in der Mitte Geheimnisse.',...alle(hol('schoko','sg',`ich: Schokolade! Miriams Geheimversteck. Ich habe das nie gesehen.`,`ich: Mehr nehme ich nicht. Ich möchte die Hochzeit noch erleben.`))},
  {id:'anlage',n:'Stereoanlage',r:[706,176,76,38],at:[740,356],d:'use',look:'Unsere Stereoanlage. Auf dem Stapel daneben: drei Demo-CDs.',...alle(()=>RAEUME.planung.anhoeren())},
  {a:'miriam',at:[560,362],dir:1,d:'talk',look:'Miriam. Schwanger, wunderschön und bewaffnet mit einem Textmarker.',talk:()=>RAEUME.planung.miriam(),items:{gurkenglas:()=>D(`miriam: Gurken! ... Nein, warte. Da fehlt etwas. Etwas Süßes.`),schoko:()=>D(`miriam: Woher hast du DIE? ... Egal. Da fehlt etwas Saures.`),gurkenschoko:()=>D(`miriam: *mampf* Oh. OH. Das ist es! Das muss aufs BUFFET!
    chris: Ich sage es dem Caterer. Er wird weinen.`)}},
  ...wenn(17,[{a:'caterer',at:[710,364],dir:1,d:'talk',look:'Herr Häppchen. Er serviert Portionen, die man nur mit Lupe findet.',talk:()=>D(`caterer: Ich schlage ein Schäumchen an Nichts vor. Neunzig Euro pro Person.
     miriam: Und was ist das GERICHT?
     caterer: Das war es schon.
     ich: Ich muss ihm zeigen, was Miriam wirklich essen will.`),items:{gurkenglas:()=>D(`caterer: Eine Gurke? Allein? Wie traurig.`),schoko:()=>D(`caterer: Schokolade. Ich habe gegähnt, bevor Sie sie ausgepackt haben.`),gurkenschoko:()=>RAEUME.planung.caterer()}}])
 ],
 async pinn(){const f=F();if(f.prospekt)return D(`ich: Das Schützenhaus ist es. Saal, Kegelbahn, Parkplatz. Mehr Romantik passt nicht auf einen Bierdeckel.`);
  await D(`ich: Drei Angebote. Welches nehmen wir?`);await wahlbis(['Schloss Protzenstein. Mit Schwänen und Schwanengebühr.','Krauses Partykeller. Bitte die Schuhe ausziehen.','Das Schützenhaus. Mit Tanzfläche und Kegelbahn.'],[`miriam: Achttausend Euro? Dafür kann ich die Schwäne ADOPTIEREN.`,`miriam: Er schreibt mit, wer mit wem tanzt. Nein.`,`miriam: Eine Kegelbahn? Auf einer Hochzeit?
    chris: Was soll da schon passieren?`],2);f.prospekt=1;sfx('ding');await D(`miriam: Na gut. Ruf an. Und handle!`)},
 async anruf(){const f=F();
  if(!f.prospekt)return D(`ich: Wen soll ich anrufen? Erst mal die Prospekte an der Pinnwand anschauen.`);
  if(!f.termin){sfx('ring');await wait(500);await D(`saalfeld: Schützenhaus, Saalfeld. Wir sind bis 2031 ausgebucht.`,{saalfeld:'Frau Saalfeld (am Telefon)'});await wahlbis(['Meine Frau ist schwanger. 2031 geht das Kind zur Schule.','Und wenn ich ganz lieb frage?','Dann nehmen wir das Schloss.'],[`saalfeld: ... Schwanger? Ach, wie SCHÖN! Kommen Sie vorbei, ich finde einen Samstag!`,`saalfeld: Dann sage ich ganz lieb Nein.`,`saalfeld: Grüßen Sie die Schwäne. Der linke beißt.`],0);f.termin=1;return D(`ich: Wir haben einen Besichtigungstermin! Also los.`)}
  if(!f.loc)return D(`ich: Frau Saalfeld wartet schon. Zur Tür raus und hin.`);
  if(!f.cat){f.cat=1;sfx('ring');await wait(500);await D(`chris: Hallo, Herr Häppchen? Wir brauchen Essen. Für eine Hochzeit.
    gegen: Ich bin bereits unterwegs. Ich habe Ihren Hunger GESPÜRT.`,{gegen:'Herr Häppchen (am Telefon)'});put('caterer',90,352,1);await walk('caterer',790,352);return D(`caterer: Guten Tag. Ich koche nicht. Ich ERZÄHLE mit Zutaten.
    miriam: Ich will einfach etwas, das schmeckt. Sauer. Und süß. Gleichzeitig.`)}
  return D(`ich: Alle angerufen, die ich anrufen wollte. Und zwei, die ich nicht anrufen wollte.`)},
 async caterer(){const f=F();drop('gurkenschoko');f.cat=2;sfx('ding');await D(`caterer: Saure Gurke ... in SCHOKOLADE? Das ist barbarisch. Das ist ... *kau* ... das ist GENIAL!
   miriam: Davon zweihundert Stück. Und für die anderen normale Schnitzel.
   caterer: Ich nenne es "Trimester an Kakao".`);await walk('caterer',90,352);remove('caterer');return RAEUME.planung.stand()},
 async anhoeren(){const f=F();if(!f.loc)return D(`ich: Erst die Location. Musik ohne Saal ist nur Lärm.`);if(f.mus)return D(`ich: DJ Rüdiger ist gebucht. Seine CD läuft mir nach.`);
  await D(`ich: Drei Demo-CDs. Mal reinhören.`);await wahlbis(['"Dudelsack für Fortgeschrittene"','"DJ Rüdiger: Hits, Hits, Hüfte"','"Zwölf Stunden Panflöte"'],[`miriam: Das Baby hat gerade nach dem AUSGANG getreten.`,`miriam: Oh! Das Baby TANZT!
    chris: Und meine Hüfte hat gerade etwas gemacht, das ich nicht erlaubt habe.`,`miriam: Ich bin nach drei Sekunden eingeschlafen. Und wieder aufgewacht. Es lief immer noch.`],1);f.mus=1;sfx('ding');await D(`miriam: Und für unseren Hochzeitstanz habe ich eine IDEE. *flüster flüster* Salsa *flüster*
    chris: Das ist verrückt. Das verraten wir KEINEM.`);return RAEUME.planung.stand()},
 async stand(){const f=F();if(f.loc&&f.cat==2&&f.mus)await D(`miriam: Location, Caterer, Musik. Bleibt die Gästeliste. Komm mal her, Chris.`)},
 async miriam(){const f=F();
  if(!f.loc)return D(`miriam: Punkt eins: die Location. Es muss getanzt werden können. Und es darf nicht nach Schützenverein riechen.
    chris: Zwei Wünsche. Ich schaffe einen.`);
  if(f.cat!=2)return D(f.cat?`miriam: Ich will etwas Saures. Und etwas Süßes. In EINEM Bissen.`:`miriam: Jetzt der Caterer. Ruf Herrn Häppchen an. Ich habe Hunger für zwei.`);
  if(!f.mus)return D(`miriam: Die Musik fehlt noch. Hör dir die CDs an der Anlage an.`);
  await D(`miriam: So. Die Gästeliste. Tobi, Jens, Rene, Ingo, Hachi, Robin, Dennis ...
    chris: DENNIS?!
    miriam: Der ANDERE Dennis.
    miriam: ... Ronny, Phil, Fabi. Fertig.
    chris: Da fehlt Lorenzo.
    miriam: Da fehlt Lorenzo NICHT.`);
  const R=[['Er hat in unserer Wohnung den FUSSBODEN gebügelt!','Und seitdem hatte der Boden keine einzige Falte mehr.'],['Er hatte beim Rugby BIER auf der Auswechselbank!','Und dann haben wir GEWONNEN. Ohne ihn wären wir nüchtern und Verlierer.'],['Er wird das ganze Bier austrinken!','Dann bleibt für die Verwandtschaft weniger. Denk an Tante Gisela.'],['Er wird irgendetwas KAPUTT machen!','Höchstens sich selbst.']];
  let g=0,pool=[];while(g<3){if(!pool.length)pool=R.slice().sort(()=>Math.random()-.5);const q=pool.pop();await say('miriam',q[0]);const fa=R.filter(x=>x!==q).sort(()=>Math.random()-.5).slice(0,2);const a=await choose([[q[1],1],[fa[0][1],0],[fa[1][1],0],['Bitte?',2]].sort(()=>Math.random()-.5));
   if(a==1){g++;sfx('treffer');Spiel.wackel('miriam');await D(g==1?`miriam: ... Hm. Das zählt nicht.`:g==2?`miriam: Hör auf, recht zu haben!`:`miriam: ... Mist.`)}else await D(a==2?`miriam: Nein. Aber süß.`:`miriam: Das war die Antwort auf eine ganz andere Frage.`)}
  await D(`chris: Miriam. Er hat mit mir auf dem Balkon geraucht, als alles leer war. Er ist mein bester Freund.
    miriam: ... Na GUT. Er kommt.
    chris: JA!
    miriam: Aber erst, wenn die Tanzfläche eröffnet ist! Das Essen ist nur für die FAMILIE!
    chris: Er wird es verstehen.
    miriam: Er wird um Punkt acht vor der Tür stehen und kauen.`);return ch(18)}
},
saal:{musik:3,walk:[60,900,346,390],
 cast:S=>{const f=S.f,dj={id:'dj',x:495,y:302,dir:1};switch(S.ch){
  case 17:return [{id:'saalfeld',x:560,y:350,dir:-1}];
  case 18:return [dj,{id:'gisela',x:240,y:350,dir:1},{id:'papa',x:350,y:348,dir:1},{id:'miriam',x:600,y:352,dir:-1}];
  case 20:return [dj,{id:'chris',x:610,y:350,dir:1},{id:'miriam',x:700,y:352,dir:-1},{id:'gisela',x:150,y:350,dir:1},{id:'hachi',x:365,y:348,dir:1},{id:'tobi',x:435,y:350,dir:-1}];
  case 21:return [dj,{id:'miriam',x:590,y:354,dir:-1},{id:'lorenzo',x:260,y:350,dir:1},{id:'gisela',x:700,y:350,dir:-1}];
  case 22:return [dj,{id:'chris',x:440,y:352,dir:1},{id:'lorenzo',x:350,y:352,dir:1},{id:'ronny',x:220,y:350,dir:1},{id:'tobi',x:660,y:350,dir:1}];
  case 23:return [dj,{id:'fabi',x:560,y:352,dir:-1},{id:'phil',x:765,y:352,dir:-1},{id:'miriam',x:330,y:350,dir:1},{id:'lorenzo',x:230,y:352,dir:1}];
  case 24:return [{id:'miriam',x:560,y:350,dir:-1},{id:'lorenzo',x:300,y:352,dir:1},{id:'gisela',x:200,y:350,dir:1},{id:'phil',x:660,y:352,dir:-1},{id:'fabi',x:750,y:352,dir:-1}];
  default:return []}},
 async enter(){const f=F(),c=S_().ch;
  if(c==17&&!f.i2){f.i2=1;await D(`saalfeld: Willkommen im Schützenhaus! Hier wurde 1974 zuletzt renoviert. Und gelacht.
    chris: Es ist ... rustikal.`)}
  if(c==18&&!f.i1){f.i1=1;await card(18);await D(`miriam: Wir sind VERHEIRATET, Chris!
    chris: Ich habe "Ja" gesagt und nur einmal geweint!
    miriam: Dreimal. Und du hast dem Standesbeamten ein Trinkgeld gegeben.
    gisela: Und jetzt meine REDE!
    chris: Oh nein. Tante Gisela. Solange sie redet, gibt es keine Tanzfläche. Und ohne Tanzfläche keinen Lorenzo.`)}
  if(c==20&&!f.i1){f.i1=1;await card(20);await D(`chris: LORENZO! Du gehörst ins KRANKENHAUS!
    lorenzo: Später! Eine Hochzeit hat man nur einmal!
    chris: Es ist MEINE Hochzeit.
    lorenzo: Und mein Knöchel. Wir hatten eine ABMACHUNG, Chris. Unser Lied.
    chris: ... "Everybody". Von den Backstreet Boys.
    lorenzo: Die ganze Choreografie. Wie damals im Wohnzimmer.
    miriam: Auf EINEM Bein?
    lorenzo: Ich habe sie mir auf zwei Beinen auch nie merken können.`)}
  if(c==21&&!f.i1){f.i1=1;await card(21);await D(`miriam: Gleich ist unser Hochzeitstanz. Ist alles bereit für ... du weißt schon?
    chris: Die Salsa-Gruppe wartet im Abstellraum. Zu dritt. Neben dem Wischmopp.
    miriam: Keiner darf etwas merken. Vor allem nicht Gisela. Die erzählt es sofort weiter.
    chris: Licht, geheime CD, Zeichen. Drei Sachen. Diesmal wirklich.`)}
  if(c==22&&!f.i1){f.i1=1;await card(22);f.runden=4;await D(`miriam: Kurz vor Mitternacht. Ich ziehe Bilanz.
    chris: MIRIAM! Du bissst die schönste Frau in diesem ... diesem ... wie heißt das Ding mit den Wänden?
    miriam: Saal, Chris.
    lorenzo: SAAL! Sie weiß einfach ALLES!
    miriam: Hundert Gäste. Neunundneunzig betrunken. Und ich. Mit Traubensaft.
    miriam: Keiner von denen fährt heute noch Auto. Ich sammle jetzt die Schlüssel ein.`)}
  if(c==23&&!f.i1){f.i1=1;await card(23);await D(`chris: Es wird leerer. Die Ersten suchen schon ihre Jacken. Und ihre Beine.
    miriam: Halt! Vorher noch das Lied! Fabi und Phil haben extra eins GESCHRIEBEN!
    phil: Meine Stimme ist weg.
    fabi: Und meine E-Saite auch.
    lorenzo: Dann singe ich!
    chris: Wir reparieren euch. SOFORT.`)}
  if(c==24&&!f.i1){f.i1=1;await card(24);await D(`miriam: Halb vier. Alle, die noch stehen können, helfen beim Aufräumen!
    lorenzo: Ich kann nur zur Hälfte stehen.
    miriam: Dann hilfst du zur Hälfte.
    chris: Tante Gisela, Phil, Fabi, Lorenzo. Jeder bekommt eine Aufgabe. Und das passende Werkzeug.
    miriam: Chris? Wo ist eigentlich dein EHERING?
    chris: Der ist ... *schluck* ... in Sicherheit.`)}
  if(c==22&&f.schl3&&!f.i8)await RAEUME.saal.wein0()},
 hs:[
  {id:'zumfoyer',n:'Zum Foyer',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:()=>RAEUME.saal.links()},
  {id:'zurkegel',n:'Zur Kegelbahn',r:[812,54,118,250],at:[868,354],dir:1,d:'use',exit:1,look:'Die Kegelbahn. Man hört es rumpeln. Und jemanden fluchen.',use:()=>RAEUME.saal.rechts()},
  {id:'kugel',n:'Discokugel',r:[458,30,48,56],at:[480,354],d:'look',look:S=>S.f.kugel?'Sie dreht sich. Tausend kleine Lichter, und jedes hat Lorenzo schon einmal erschreckt.':'Eine Discokugel. Sie hängt da seit 1974 und hat alles gesehen.'},
  {id:'schalter',n:'Lichtpult',r:[356,170,34,46],at:[374,352],d:'use',look:'Zwei Schalter: "Hell" und "Schmusig".',...alle(()=>RAEUME.saal.licht())},
  {id:'pult',n:'DJ-Pult',r:[420,222,152,78],at:[495,356],d:'look',look:'Das DJ-Pult. Zwei Plattenteller, ein Laptop und ein Schild: "Keine Panflöte."',use:()=>RAEUME.saal.dj(),items:{salsacd:()=>RAEUME.saal.salsacd(),wunschok:()=>RAEUME.saal.wunsch()}},
  {id:'buffet',n:'Buffet',if:S=>S.ch>17,r:[612,222,82,82],at:[640,354],d:'look',look:S=>S.ch>=23?'Das Buffet nach der Schlacht. Nur die Schokogurken haben überlebt.':S.ctrl=='miriam'?'Schnitzel, Salate, Schokogurken. Es waren zweihundert. Ich sage nichts.':'Schnitzel, Salate und zweihundert Schokogurken. Miriam hat schon neunzig.',...alle(()=>RAEUME.saal.buffet())},
  {id:'torte',n:'Hochzeitstorte',if:S=>S.ch>17&&S.ch<24,r:[700,132,84,96],at:[740,354],d:'look',look:S=>S.f.torte||S.ch>18?'Die Torte. Angeschnitten. Lorenzo hatte das oberste Stockwerk.':'Drei Stockwerke Torte. Oben stehen wir. Ich bin aus Marzipan und sehe zehn Kilo leichter aus.',...alle(()=>RAEUME.saal.torte()),items:{messer:()=>RAEUME.saal.torte(1)}},
  {id:'tisch',n:'Gästetisch',if:S=>S.ch>17,r:[164,232,176,92],at:[300,360],dir:-1,d:'look',look:'Der Gästetisch. Kerzen, Servietten und Tischkarten in Schönschrift.',...alle(()=>RAEUME.saal.tisch())},
  ...wenn(17,[{id:'boden',n:'Tanzfläche',r:[330,310,280,40],at:[450,364],d:'look',look:'Parkett. Alt, aber eben. Auf diesem Boden wird niemals jemand bügeln.',use:()=>RAEUME.saal.probe()},
   {a:'saalfeld',at:[470,360],dir:1,d:'talk',look:'Frau Saalfeld. Sie vermietet diesen Saal seit vierzig Jahren und hat jede Polonaise überlebt.',talk:()=>RAEUME.saal.mieten()}]),
  ...wenn(18,[
   {a:'gisela',at:[300,362],dir:-1,d:'talk',look:'Tante Gisela. Von ihr stammen die Topflappen mit den Hühnern. Und eine Rede mit siebenundvierzig Seiten.',talk:()=>RAEUME.saal.gisela18(),items:{taschentuch:()=>D(`gisela: Ich weine erst auf Seite dreißig.`),brille:()=>RAEUME.saal.gisela18(1)}},
   {a:'papa',at:[420,362],dir:-1,d:'talk',look:'Miriams Vater. Ein Baum von einem Mann. Der Baum weint seit dem Standesamt.',talk:()=>D(F().papa?`papa: Pass gut auf sie auf, Junge. Sonst komme ich mit dem Traktor.`:`papa: *SCHNIEF* Mein kleines Mädchen ...
     chris: Er sitzt auf dem Tortenmesser. Und er steht erst auf, wenn er etwas zum Schnäuzen hat.`),items:{taschentuch:()=>RAEUME.saal.papa()}},
   {a:'miriam',at:[530,362],dir:1,d:'talk',look:'Miriam. Meine FRAU. Ich sage das jetzt den ganzen Abend.',talk:()=>D(F().rede?`miriam: Die Torte noch, dann kann getanzt werden!`:`miriam: Gisela ist erst auf Seite vier. Da geht es noch um deine Geburt.
     chris: Ohne ihre Brille könnte sie nicht weiterlesen.
     miriam: Chris! ... Sie legt sie beim Schnitzel immer auf den Tisch.`)},
   {a:'dj',at:[495,358],d:'talk',look:'DJ Rüdiger. Er trägt seine Sonnenbrille auch nachts.',talk:()=>RAEUME.saal.dj()}]),
  ...wenn(20,[
   {a:'dj',at:[495,358],d:'talk',look:'DJ Rüdiger. Er nimmt Musikwünsche an. Schriftlich. In dreifacher Ausfertigung.',talk:()=>RAEUME.saal.dj(),items:{wunsch:()=>D(`dj: Da fehlt die Unterschrift der BRAUT. Ohne Braut kein Boygroup-Block.`),wunschok:()=>RAEUME.saal.wunsch()}},
   {a:'chris',at:[540,362],dir:1,d:'talk',look:'Chris. Verheiratet, glücklich, leicht aufgelöst.',talk:()=>D(F().tanzbar?`chris: Bereit, wenn du es bist!`:`chris: Rüdiger spielt es nur mit Wunschzettel. Und Miriam muss unterschreiben.
     lorenzo: Ist sie noch böse auf mich?
     chris: Sie ist Miriam.`)},
   {a:'miriam',at:[770,364],dir:-1,d:'talk',look:'Miriam. Ihr Blick sagt: "Hinsetzen." Ihr Bauch sagt: "Tanzen!"',talk:()=>RAEUME.saal.miriam20(),items:{wunsch:()=>RAEUME.saal.miriam20(1),schokogurke:()=>RAEUME.saal.miriam20(2)}},
   {a:'gisela',at:[225,362],dir:-1,d:'talk',look:'Tante Gisela. Seit heute Abend auch Orthopädin.',talk:()=>D(`gisela: Der Kochlöffel hält! Aber nicht hüpfen, Junge!
     lorenzo: Ich hüpfe nicht. Ich SCHWEBE.`)},
   {a:'hachi',at:[300,362],dir:-1,d:'talk',look:'Hachi. Er hat sich eine Krawatte um den Kopf gebunden. Es ist halb neun.',talk:()=>D(F().kruecke?`hachi: Der Besen steht dir besser als mir!`:`hachi: Du humpelst ja! Nimm den Besen da am Tisch. Ich tanze schon den ganzen Abend mit ihm.`)},
   {a:'tobi',at:[505,362],dir:-1,d:'talk',look:'Tobi. Er wartet seit einer Stunde auf Rock.',talk:()=>D(`tobi: Everybody? EVERYBODY? ... Ich hole mein Handy. Das muss man FILMEN.`)}]),
  ...wenn(21,[
   {a:'dj',at:[495,358],d:'talk',look:'DJ Rüdiger. Er hat den Walzer schon aufgelegt.',talk:()=>RAEUME.saal.dj(),items:{salsacd:()=>RAEUME.saal.salsacd()}},
   {a:'miriam',at:[520,364],dir:1,d:'talk',look:'Miriam. Meine FRAU. Sie sieht aus, als hätte sie ein Geheimnis. Und ein Baby.',talk:()=>RAEUME.saal.hochzeitstanz()},
   {a:'lorenzo',at:[330,364],dir:-1,d:'talk',look:'Lorenzo. Ein Bein in Servietten, das Herz auf der Tanzfläche.',talk:()=>D(`lorenzo: Warum tuschelt ihr die ganze Zeit?
     chris: Wir ... sprechen über Steuern.
     lorenzo: ROMANTISCH.`),items:{rose:()=>D(`lorenzo: Für MICH? Chris, du bist verheiratet!`)}},
   {a:'gisela',at:[770,364],dir:-1,d:'talk',look:'Tante Gisela. Ihre Ohren sind besser als jedes Mikrofon.',talk:()=>RAEUME.saal.gisela21(),items:{schokogurke:()=>RAEUME.saal.gisela21(1)}}]),
  ...wenn(22,[
   {a:'chris',at:[500,364],dir:-1,d:'talk',look:'Mein Mann. Er versucht gerade, einer Kerze die Hand zu geben.',talk:()=>RAEUME.saal.chris22(),items:{wasser:()=>D(`chris: Wasser? Ist das das Zeug, mit dem man DUSCHT?
     miriam: Trinken.
     chris: Jawohl, Frau Ehefrau.`),korkenzieher:()=>RAEUME.saal.wein()}},
   {a:'lorenzo',at:[290,364],dir:1,d:'talk',look:'Lorenzo. Er hat eine Weinflasche im Arm. Ich kenne diese Flasche.',talk:()=>RAEUME.saal.lorenzo22(),items:{korkenzieher:()=>RAEUME.saal.wein(),wasser:()=>D(`lorenzo: Ich trinke nichts, worin Fische WOHNEN.`)}},
   {a:'ronny',at:[280,366],dir:-1,d:'talk',look:'Ronny. Er schläft im Stehen. Wie ein Pferd. Nur mit Fliege.',talk:()=>D(F().schl2?`ronny: Ich bin WACH! Ich bin so was von wach! Wo bin ich?`:`ronny: *schnarch* ... Autoschlüssel ... *schnarch* ... meiner ...
     miriam: Der wacht nur mit kaltem Wasser auf.`),items:{wasser:()=>RAEUME.saal.ronny()}},
   {a:'tobi',at:[590,364],dir:1,d:'talk',look:'Tobi. Er erklärt der Torte gerade Fußball.',talk:()=>RAEUME.saal.tobi22()},
   {a:'dj',at:[495,358],d:'talk',look:'DJ Rüdiger. Auch er hat die Bowle gefunden.',talk:()=>RAEUME.saal.dj()}]),
  ...wenn(23,[
   {a:'fabi',at:[500,364],dir:1,d:'talk',look:'Fabi. Gitarrist. In der alten Wohnung hat er damals nur die Anlage gespielt.',talk:()=>D(F().saite?`fabi: Gestimmt! Sie klingt jetzt ein bisschen nach Angeln.`:`fabi: Die E-Saite ist gerissen. Mitten im Solo. Ich brauche irgendetwas Dünnes, Stabiles.
     chris: An den Luftballons im Foyer hängt Nylonschnur ...`),items:{schnur:()=>RAEUME.saal.saite()}},
   {a:'phil',at:[690,364],dir:1,d:'talk',look:'Phil. Sänger. Klingt gerade wie ein Gartentor.',talk:()=>D(F().stimme?`phil: Mimimimi! MIMIMI! Sie ist WIEDER DA!`:`phil: *krächz* Ich habe bei "Everybody" mitgesungen. ALLE Stimmen.
     chris: Tee mit Honig. Das hilft sogar Gartentoren.`),items:{honigtee:()=>RAEUME.saal.stimme(),tee:()=>D(`phil: *krächz* Da fehlt Honig.`)}},
   {a:'miriam',at:[390,364],dir:-1,d:'talk',look:'Miriam. Hellwach. Sie ist die Einzige, die sich morgen an alles erinnern wird.',talk:()=>RAEUME.saal.lied()},
   {a:'lorenzo',at:[290,364],dir:-1,d:'talk',look:'Lorenzo. Er schaut Dennis im Foyer böse an. Durch die Wand.',talk:()=>D(`lorenzo: Chris! DENNIS ist hier!
     chris: Das ist der ANDERE Dennis.
     lorenzo: Das sagen sie ALLE.`)},
   {a:'dj',at:[495,358],d:'talk',look:'DJ Rüdiger. Er packt schon die Panflöten-Verbotsschilder ein.',talk:()=>RAEUME.saal.dj()}]),
  ...wenn(24,[
   {id:'konfetti',n:'Konfetti',if:S=>!S.f.gefegt,r:[380,330,190,40],at:[470,372],d:'look',look:'Konfetti. Es wird uns alle überleben.',use:'Einzeln aufheben? Dann ist das Kind in der Schule, bis ich fertig bin.'},
   {id:'girlande',n:'Girlande',if:S=>!S.f.girlande,r:[170,56,230,46],at:[290,354],d:'look',look:'Die Girlande. Sie hängt so hoch, dass Rüdiger beim Aufhängen Höhenluft bekam.',...alle(()=>D(`ich: Zu hoch. Dafür braucht man eine Leiter. Und jemanden, der schwindelfrei ist.`))},
   {a:'lorenzo',at:[370,364],dir:-1,d:'talk',look:'Lorenzo. Er stützt sich auf alles, was nicht wegläuft.',talk:()=>D(F().gefegt?`lorenzo: Ich bin ein HAUSMANN, Chris!`:`lorenzo: Ich würde ja helfen. Aber ich brauche beide Hände für die Krücke. Und ich habe gar keine Krücke mehr.
     ich: Eine Krücke, mit der man fegen kann ...`),items:{besen:()=>RAEUME.saal.fegen()}},
   {a:'phil',at:[720,364],dir:-1,d:'talk',look:'Phil. Er summt noch. Wahrscheinlich bis Donnerstag.',talk:()=>D(F().muell?`phil: Der Müll ist draußen. Ich habe ihm etwas vorgesungen.`:`phil: Ich trage den Müll raus! Hast du Säcke?`),items:{saecke:()=>RAEUME.saal.muell()}},
   {a:'fabi',at:[690,364],dir:1,d:'talk',look:'Fabi. Als Gitarrist hat er keine Angst vor hohen Tönen. Und hohen Leitern.',talk:()=>D(F().girlande?`fabi: Von da oben sieht man Lorenzos Haarwirbel!`:`fabi: Gib mir etwas zum Klettern!`),items:{leiter:()=>RAEUME.saal.girlande()}},
   {a:'gisela',at:[270,364],dir:-1,d:'talk',look:'Tante Gisela. Sie wartet auf ein Stichwort. Zum Putzen oder zum Reden.',talk:()=>D(F().gewischt?`gisela: Blitzblank! Soll ich jetzt noch die letzten dreiundvierzig Seiten vorlesen?`:`gisela: Gib mir einen Lappen, und ich bringe diesen Tisch in die Fünfzigerjahre zurück!`),items:{lappen:()=>RAEUME.saal.wischen()}},
   {a:'miriam',at:[490,364],dir:1,d:'talk',look:'Miriam. Sie leitet das Aufräumen mit einem Finger. Es genügt.',talk:()=>D(F().ring?`miriam: Er glänzt ja richtig! Hast du ihn poliert?
     chris: ... Mit Kegelbahnöl.`:`miriam: Der Ring, Chris. Wo hattest du ihn zuletzt?
     chris: Beim ... Kegeln? Ich habe Lorenzo gezeigt, wie man die Kugel hält.
     miriam: Dann such in den KUGELN.`),items:{ehering:()=>RAEUME.saal.ring()}}])
 ],
 async links(){const f=F(),c=S_().ch;if(c==17)return f.loc?go('planung',100,356,1):D(`saalfeld: Schon weg? Sie haben ja noch gar nicht unterschrieben!`);return go('foyer',860,356,-1)},
 async rechts(){const c=S_().ch;if(c==17)return D(`saalfeld: Die Kegelbahn zeige ich Ihnen am großen Tag. Sie ist frisch geölt. ZU frisch.`);if(c==18)return D(`ich: Kegeln? Erst wird getanzt!`);if(c==20)return D(`lorenzo: Nie wieder. Diese Bahn und ich haben uns auseinandergelebt.`);if(c==21)return D(`ich: Jetzt nicht. Gleich ist unser Tanz.`);return go('kegel',90,356,1)},
 async probe(){const f=F();f.probe=1;tanz(['chris']);await D(`ich: Kurz probetanzen ... links, rechts, Drehung ...
    saalfeld: Der Boden hält. Die Hose auch?
    ich: Knapp.`);tanz(['chris'],0)},
 async mieten(){const f=F();if(f.loc)return D(`saalfeld: Der Samstag gehört Ihnen! Und dem Baby!`);
  if(!f.probe)return D(`saalfeld: Testen Sie ruhig die Tanzfläche! Wer hier heiraten will, muss einmal drübertanzen. Tradition.`);
  await D(`saalfeld: Zweitausend Euro. Mit Kegelbahn.`);await wahlbis(['Tausend. Und wir putzen hinterher selbst.','Dreitausend!','Kann man auch mit Schokogurken zahlen?'],[`saalfeld: Selbst putzen? ABGEMACHT!
    chris: Das war zu leicht. Das werde ich bereuen.`,`saalfeld: Sie verhandeln in die falsche Richtung, junger Mann.`,`saalfeld: Ich weiß nicht, was das ist, und ich möchte es auch nicht wissen.`],0);f.loc=1;sfx('kasse');await D(`ich: Location: abgehakt! Zurück zu Miriam.`)},
 async licht(){const f=F(),c=S_().ch;if(c==21){f.kugel=f.kugel?0:1;sfx('tasten');redraw();return D(f.kugel?`ich: Licht auf "Schmusig". Die Kugel dreht sich. Perfekt.`:`ich: Wieder hell. Man sieht jetzt jeden Fleck auf meinem Hemd.`)}
  if(c==17)return D(`saalfeld: Nicht anfassen! Der Schalter ist älter als Sie.`);return D(`ich: Das Licht passt gerade. Es verzeiht viel.`)},
 async buffet(){const f=F(),c=S_().ch;
  if(c==20||c==21){if(has('schokogurke')||f.gurkeweg)return D(`ich: Eine reicht. Der Geschmack verfolgt einen bis in die Träume.`);sfx('plopp');give('schokogurke');return D(`ich: Eine Schokogurke. Sie glänzt. Sie riecht. Sie hat Fans.`)}
  if(c==22){if(has('wasser')||f.schl2)return D(`ich: Wasser steht hier genug. Es hat ja keiner angerührt.`);sfx('plopp');give('wasser');return D(`ich: Eine Karaffe Wasser. Das einzige volle Gefäß in diesem Saal.`)}
  if(c==23){if(has('tee')||has('honigtee')||f.stimme)return D(`ich: Der Tee reicht. Phil soll singen, nicht schwimmen.`);sfx('plopp');give('tee');return D(`ich: Pfefferminztee. Er stand hinter dem Schnitzel und hatte Angst.`)}
  if(c==24)return D(`ich: Das Buffet hat der Caterer schon abgeholt. Er hat dabei leise "Trimester" geflüstert.`);
  return D(`ich: Ein Schnitzel im Stehen. Als Bräutigam darf man das.`)},
 async tisch(){const f=F(),c=S_().ch;
  if(c==18){if(!f.brille){f.brille=1;sfx('plopp');give('brille');return D(`ich: Giselas Lesebrille! Ganz zufällig in meiner Jackentasche verschwunden.`)}if(!f.tuch){f.tuch=1;sfx('plopp');give('taschentuch');return D(`ich: Eine Stoffserviette. Groß genug für einen weinenden Schwiegervater.`)}return D(`ich: Den Rest lasse ich liegen. Es sind ja nur Gabeln.`)}
  if(c==20){if(f.kruecke)return D(`ich: Ein Besen reicht. Ich bin ja kein Hexenverein.`);f.kruecke=1;sfx('plopp');give('besen');Spiel.neu('lorenzo');redraw();return D(`ich: Ein Besen! Oben Krücke, unten Tanzpartner.`)}
  if(c==21){if(has('rose')||f.zeichen)return D(`ich: Die anderen Rosen bleiben. Sonst fragt Gisela.`);sfx('plopp');give('rose');return D(`ich: Eine rote Rose aus der Tischdeko. Das ist das Zeichen für die Salsa-Gruppe.`)}
  if(c==24)return D(f.gewischt?`ich: Man kann sich darin spiegeln. Ich sehe müde aus.`:`ich: Der Tisch klebt. Ich klebe jetzt auch.`);
  return D(`ich: Kerzen, Krümel, Konfetti. Die drei K der Hochzeit.`)},
 async dj(){const f=F(),c=S_().ch;
  if(c==18)return D(f.torte?`dj: Ein Wort von dir, und ich mache die Tanzfläche auf!`:`dj: Solange da vorne jemand REDET, lege ich nichts auf. Berufsehre.`);
  if(c==20){if(has('wunschok'))return RAEUME.saal.wunsch();if(has('wunsch'))return D(`dj: Da fehlt die Unterschrift der BRAUT.`);sfx('stempel');give('wunsch');return D(`lorenzo: Einmal "Everybody", bitte. Backstreet Boys. LAUT.
    dj: Boygroups nur mit Wunschzettel. Und die Braut muss unterschreiben. Hausregel seit dem Vorfall mit der Polonaise.`)}
  if(c==21)return D(f.cd?`dj: Alles klar. Erst Walzer, dann ... *zwinker*`:`dj: Der Walzer liegt bereit. Soll danach noch was kommen?
    chris: Vielleicht. Ich muss erst etwas aus dem Abstellraum holen.`);
  if(c==22)return D(`dj: Ich habe dir die ... die runde Musik aufgelegt.
    miriam: Das ist ein TELLER, Rüdiger. Mit Schnitzel.`);
  return D(`dj: Schöne Hochzeit! Nur drei Verletzte! Mein Rekord!`)},
 /* 18 */
 async gisela18(){const f=F();if(f.rede)return D(`gisela: Den Rest erzähle ich euch zur Taufe!`);
  if(!f.brille)return D(`gisela: "Seite vier. Chris kam mit sehr großen Ohren zur Welt ..."
    chris: Noch dreiundvierzig Seiten. Lorenzo verhungert draußen.
    ich: Ihre Lesebrille liegt auf dem Tisch ...`);
  await D(`gisela: "Seite fünf ..." Wo ist denn meine BRILLE?
    chris: Keine Ahnung! So ein Pech! Was machen wir denn jetzt?`);await wahlbis(['Ich lese für dich vor, Tante Gisela.','Du kannst es doch auswendig!','Rede vorbei! Tanzen!'],[`gisela: Wie lieb! Hier, mein Junge.
    chris: "Seite fünf bis siebenundvierzig: Ich hab euch lieb. Ende."
    gisela: ... Das ist die beste Rede, die ich je geschrieben habe!`,`gisela: Natürlich! Also, von VORNE ...
    chris: NEIN!`,`gisela: Unterbrich mich nicht! Jetzt muss ich von VORNE anfangen!`],0);f.rede=1;drop('brille');sfx('prost');await D(`chris: Hier, deine Brille. Sie lag ... in mir drin.`)},
 async papa(){const f=F();if(f.papa)return;f.papa=1;drop('taschentuch');sfx('auto');await D(`papa: *TRÖÖÖÖÖT*
    chris: Die Lampen haben gewackelt.
    papa: Danke, Junge. Hier, das Tortenmesser. Ich hatte es zur Sicherheit.`);give('messer')},
 async torte(mit){const f=F(),c=S_().ch;if(c!=18)return D(`ich: Ich habe schon drei Stück. Eins davon sogar gegessen.`);if(f.torte)return D(`ich: Schon angeschnitten. Die Marzipan-Miriam hat mich verdeckt.`);if(!has('messer'))return D(`ich: Mit den Händen? Miriam schaut. Ich brauche das Tortenmesser. Das hat ihr Vater.`);if(!f.rede)return D(`miriam: Erst Giselas Rede, dann die Torte! Sonst fängt sie mit vollem Mund noch mal an.`);
  drop('messer');f.torte=1;sfx('prost');redraw();await D(`miriam: Meine Hand ist oben!
    chris: Das ist sie immer.
    papa: *SCHNIEF*
    chris: Und jetzt ... RÜDIGER! DIE TANZFLÄCHE IST ERÖFFNET!`);f.kugel=1;Spiel.musik(5);redraw();tanz(['gisela','papa','miriam','chris']);await wait(1500);sfx('stempel');put('lorenzo',90,356,1);await D(`lorenzo: HAT JEMAND "TANZFLÄCHE" GESAGT?!`);tanz(['gisela','papa','miriam','chris'],0);await walk('lorenzo',300,366);await D(`chris: LORENZO! Seit wann stehst du da draußen?
    lorenzo: Seit der Vorspeise. Ich habe durchs Fenster mitgegessen. In Gedanken.
    miriam: Hallo, Lorenzo. Schön, dass du da bist. Wirklich. Fass nichts an.
    lorenzo: Ich habe euch etwas mitgebracht: einen Ableger von HERBERT!
    miriam: ... Oh. Der ist ja süß.
    lorenzo: Und was ist das für eine Tür da rechts?
    chris: Die Kegelbahn.
    lorenzo: DIE WAS?
    miriam: Oh nein.`);return ch(19)},
 /* 20 */
 async miriam20(was){const f=F();if(f.unter)return D(`miriam: Ein Lied. EINS. Danach Bein hoch.`);if(was==2&&!f.gurkeweg){f.gurkeweg=1;drop('schokogurke');sfx('schluck');return D(`miriam: *mampf* ... Na gut. Jetzt bin ich milde gestimmt. Was willst du?`)}
  if(!has('wunsch'))return D(`miriam: Setz dich hin, Lorenzo. Mit gebrochenem Knöchel tanzt man nicht.
    lorenzo: Man tanzt IMMER.`);
  if(!f.gurkeweg)return D(`miriam: Unterschreiben? Mit leerem Magen unterschreibe ich gar nichts. Und das Baby auch nicht.
    ich: Das Buffet hat Schokogurken ...`);
  if(!f.kruecke)return D(`miriam: Und worauf willst du dich stützen? Auf Chris? Der steht selbst kaum noch. Erst eine Krücke!`);
  drop('wunsch');give('wunschok');f.unter=1;sfx('stempel');await D(`miriam: "Genehmigt. Aber NUR die Arme. Miriam."
    lorenzo: Du bist die beste Ehefrau, die Chris je hatte!`)},
 async wunsch(){const f=F();if(!has('wunschok'))return;drop('wunschok');f.tanzbar=1;await D(`dj: Unterschrift, Stempel, Schokofleck. Alles da.
    dj: MEINE DAMEN UND HERREN! Der Bräutigam! Und der Mann mit dem Kochlöffel am Bein!`);await walk('chris',560,364);walk('lorenzo',430,366);await wait(900);face('lorenzo',1);face('chris',1);f.kugel=1;redraw();Spiel.musik(5);tanz(['chris','lorenzo','tobi','hachi','gisela']);
  await D(`tobi: Es geht LOS! Ich filme!
    chris: Mach mir einfach nach, Lorenzo!`);
  for(const [t,l,ok] of [[`chris: ARME HOCH!`,['Arme hoch!','Bein hoch!','Hose hoch!'],0],[`chris: Zombie-Hände nach LINKS!`,['Zombie-Hände nach rechts!','Zombie-Hände nach links!','Echter Zombie!'],1],[`chris: Drehung! Auf dem GUTEN Bein!`,['Drehung auf dem gebrochenen Bein!','Drehung auf Chris!','Drehung auf dem Besen!'],2],[`chris: Und jetzt die POSE!`,['Ernst schauen wie auf einem Poster von 1997!','Hinsetzen.','Winken.'],0]]){for(;;){await D(t);const a=await choose(l.map((x,i)=>[x,i]));if(a==ok){sfx('treffer');Spiel.wackel('lorenzo');break}await D(`lorenzo: AUA! Falsch! Falsch und SCHMERZHAFT!
     hachi: NOCH MAL VON VORN!`)}}
  sfx('prost');await D(`gisela: WIE IM FERNSEHEN!
    miriam: ... Das war das Schönste, was ich je mit einem Kochlöffel gesehen habe.
    lorenzo: Chris?
    chris: Ja?
    lorenzo: Ich spüre mein Bein nicht mehr.
    chris: Das ist die LIEBE.
    lorenzo: Es ist der KNÖCHEL.`);tanz(['chris','lorenzo','tobi','hachi','gisela'],0);return ch(21)},
 /* 21 */
 async gisela21(mit){const f=F();if(f.ruhig)return D(`gisela: *kau* Mmpf! *kau*
    chris: Perfekt. Das beschäftigt sie eine Weile.`);if(!mit)return D(`gisela: Was habt ihr denn VOR? Warum steht im Abstellraum ein Mann mit RÜSCHEN?
    chris: Das ist ... der Klempner.
    ich: Sie darf nichts verraten. Am besten bekommt sie etwas zu kauen.`);drop('schokogurke');f.gurkeweg=1;f.ruhig=1;sfx('schluck');await D(`gisela: Oh, eine Praline! *kau* ... *kau* ... Warum KNACKT die?`)},
 async salsacd(){const f=F();if(!has('salsacd'))return;drop('salsacd');f.cd=1;sfx('ding');await D(`chris: *flüster* Nach dem Walzer. Auf mein Zeichen.
    dj: *flüster* Ist das ... SALSA? Ich wusste, dass dieser Tag kommt.`)},
 async hochzeitstanz(){const f=F();const fehlt=!f.cd?1:!f.zeichen?2:!f.ruhig?3:!f.kugel?4:0;if(fehlt)return D(fehlt==1?`miriam: Hat Rüdiger schon die geheime CD? Carmen hat sie. Im Abstellraum im Foyer.`:fehlt==2?`miriam: Die Salsa-Gruppe braucht noch ein Zeichen! Bring Carmen eine Rose vom Tisch.`:fehlt==3?`miriam: Gisela schaut so. Lenk sie ab, bevor sie etwas ausplaudert!`:`miriam: Das Licht, Chris! Mach es schmusig!`);
  await D(`chris: Darf ich bitten, Frau Ehefrau?
    miriam: Tritt mir nicht aufs Kleid, Herr Ehemann.`);await walk('chris',480,366);walk('miriam',540,366);await wait(300);face('chris',1);face('miriam',-1);Spiel.musik(6);tanz(['chris','miriam'],2);
  await wahlbis(['Eins, zwei, drei. Eins, zwei, drei.','Eins, zwei, zwölf!','Ich führe!'],[`miriam: Du kannst ja WALZER!
    chris: Drei Monate geübt. Mit einem Staubsauger.`,`miriam: Autsch. Das war mein Zeh.`,`miriam: Nein.
    chris: Nein.`],0);
  await D(`gisela: Ach, ist das SCHÖN!
    lorenzo: *schnief* Ich habe etwas im Auge. Beide Augen.
    miriam: *flüster* Jetzt?
    chris: *flüster* Jetzt.`);await wahlbis(['Die Rose in die Luft werfen!','Noch eine Runde Walzer.'],[`chris: OLÉ!`,`miriam: *flüster* CHRIS. JETZT.`],0);sfx('alarm');Spiel.musik(7);put('carmen',-40,360,1);put('salsa1',-90,350,1);put('salsa2',1000,352,-1);walk('salsa1',220,352);walk('salsa2',800,354);await walk('carmen',380,370);await D(`carmen: ¡STOPP! Wer hat hier WALZER bestellt?!
    gisela: ÜBERFALL!
    lorenzo: Lasst sie in RUHE! Ich habe einen KOCHLÖFFEL!
    miriam: Keine Angst, Lorenzo. Das war GEPLANT!
    carmen: ¡Música, maestro!`);tanz(['carmen','salsa1','salsa2','gisela','lorenzo','chris','miriam']);
  await D(`carmen: Bräutigam! Zeig, was du hast!`);await wahlbis(['Hüfte links, Hüfte rechts, HÜFTE ÜBERALL!','Der Roboter.','Der sterbende Schwan.'],[`carmen: ¡Dios mío! Diese HÜFTE!
    dj: Hits, Hits, HÜFTE!`,`carmen: Hat er einen Kurzschluss?`,`carmen: Der linke beißt.
    chris: Woher kennt sie das Schloss?`],0);sfx('prost');await wait(800);await D(`lorenzo: Ihr habt euren EIGENEN Hochzeitstanz überfallen lassen?
    miriam: Ich wollte, dass es keiner vergisst.
    chris: Ich liebe diese Frau.
    carmen: Und jetzt: ¡BOWLE FÜR ALLE!`);tanz(['carmen','salsa1','salsa2','gisela','lorenzo','chris','miriam'],0);return ch(22)},
 /* 22 */
 async tobi22(){const f=F();if(f.schl1)return D(`tobi: Die Torte sagt, es war ABSEITS.`);await D(`miriam: Tobi, gib mir deinen Autoschlüssel.
    tobi: Ich bin ... völlig ... *hicks* ... fahrtüchtig!`);await wahlbis(['Dann sag dreimal "Schokogurkensalat".','Bitte sei vernünftig.','Du bist mit dem Bus gekommen, Tobi.'],[`tobi: Schogogu... Gurkoscho... Schurkenlasat ...
    miriam: Schlüssel.
    tobi: ... Na gut.`,`tobi: Vernünftig? Ich habe eine KRAWATTE an!`,`tobi: Dann fahre ich eben den BUS!`],0);f.schl1=1;sfx('kasse');return RAEUME.saal.schluessel()},
 async ronny(){const f=F();if(f.schl2)return;drop('wasser');f.schl2=1;sfx('schluck');await D(`ronny: WAAAAH! TSUNAMI!
    miriam: Guten Morgen, Ronny. Autoschlüssel, bitte.
    ronny: Nehmen Sie alles! Aber tun Sie der Torte nichts!`);sfx('kasse');return RAEUME.saal.schluessel()},
 async schluessel(){const f=F();const n=(f.schl1?1:0)+(f.schl2?1:0)+(f.schl3?1:0);if(n<3)return D(n==1?`ich: Ein Schlüssel in der Schale. Fehlen noch zwei. Einer davon kegelt.`:`ich: Zwei Schlüssel in der Schale. Fehlt noch einer.`);sfx('ding');await D(`ich: Alle Schlüssel in der Schale. Keiner fährt. Ich rufe nachher Taxis.`);if(S_().scene=='saal')return RAEUME.saal.wein0()},
 async wein0(){const f=F();if(f.i8)return;f.i8=1;await D(`chris: MIRIAM! Komm schnell! Es issst etwas GROSSES passiert!
    miriam: Was denn?
    chris: Wir haben GEHEIRATET!
    lorenzo: Und darum machen wir jetzt OPAS WEIN auf! Jahrgang 1961!
    chris: Er hat gesagt: "Mach sie auf, wenn etwas wirklich Großes passiert."
    lorenzo: Aber sie geht nicht auf. SCHON WIEDER nicht.`)},
 async chris22(){const f=F();if(!f.i8)return D(`chris: Miriam! Weißt du, wer heute geheiratet hat?
    miriam: Wir, Chris.
    chris: WIR? *weint*`);if(has('korkenzieher'))return RAEUME.saal.wein();return D(`chris: Wir brauchen den Korkenzieher. Der issst weg. Lorenzo hatte ihn zuletzt.`)},
 async lorenzo22(){const f=F();if(!f.i8)return D(`lorenzo: Diese Flasche und ich haben noch eine Rechnung offen.
    miriam: Stell sie hin. Vorsichtig. Erst sammle ich die Schlüssel ein.`);if(has('korkenzieher'))return RAEUME.saal.wein();f.fragk=1;return D(`miriam: Lorenzo. Wo ist der Korkenzieher?
    lorenzo: Ich habe ihn in Sicherheit gebracht. Vor MIR. In der Bowle.
    miriam: Natürlich.
    lorenzo: Die große Schüssel. Im Foyer.`)},
 async wein(){const f=F();if(!has('korkenzieher'))return;await D(`lorenzo: Gib her! Ich kann dasss! Hnnnnngh!
    chris: Lass mich! HNNNNGH!
    lorenzo: Zusammen! HNNNNNNNNGH!
    miriam: ... Darf ich mal?`);drop('korkenzieher');f.wein=1;Spiel.neu('lorenzo');sfx('plopp');await wait(400);await D(`miriam: *plopp*
    chris: ...
    lorenzo: ... Ich habe sie VORGELOCKERT!
    chris: Auf Opa! Auf die Liebe! Auf das BABY!`);sfx('prost');await D(`chris: *schluck* ... Opa?
    lorenzo: *schluck* ... Das schmeckt wie ein alter TEPPICH.
    chris: Es ist ESSIG. Seit fünfzig Jahren ESSIG!
    miriam: Und ich habe Traubensaft. Von LETZTER Woche. Möchte jemand?
    lorenzo: ... Ein sehr guter Jahrgang.
    chris: Da klebt ein Zettel unter der Flasche. "Es ging nie um den Wein. Dein Opa."
    chris: ... *weint* ...
    lorenzo: ... *weint lauter* ...
    miriam: Und ich bin NÜCHTERN und weine auch. Das sind die Hormone.`);return ch(23)},
 /* 23 */
 async saite(){const f=F();drop('schnur');f.saite=1;sfx('ding');await D(`fabi: Nylonschnur! Moment ... *pling* ... *plong* ...
    fabi: Sie hält! Und wenn sie reißt, fliegt sie in den Himmel!`)},
 async stimme(){const f=F();drop('honigtee');f.stimme=1;sfx('schluck');await D(`phil: *schluck* ... *räusper* ... MIIII!
    lorenzo: Ein ENGEL!
    phil: Das war erst das Einatmen.`)},
 async lied(){const f=F();if(!f.saite||!f.stimme)return D(`miriam: Fabi braucht eine Saite, und Phil braucht eine Stimme. Und ich brauche einen Stuhl.`);if(!f.gaeste)return D(`miriam: Hol erst die Jungs aus dem Foyer! Tobi, Jens und Rene streiten sich noch um die Jacken!`);
  await D(`miriam: Alle da? Dann los!`);const G=['tobi','jens','rene','ingo','hachi','robin','dennis2','ronny'];G.forEach((g,i)=>put(g,[120,170,390,440,730,780,830,880][i],[348,362,348,360,348,364,350,364][i],i<4?1:-1));put('chris',300,378,1);f.kugel=1;redraw();await D(`fabi: Eins, zwei, drei ...`);Spiel.musik(8);tanz(['fabi','phil']);
  await D(`phil: ♪ Da stand ein Mann mit langem Haar, der nie allein im Leben war ... ♪
    phil: ♪ Dann kam Miriam herein, mit zwei Hunden, groß und ... ♪
    fabi: Den Reim haben wir nicht fertig! Chris!`);await wahlbis(['... klein!','... Schnitzel!','... Bielefeld!'],[`phil: ♪ ... KLEIN! ♪ Ja!`,`phil: Das reimt sich nur auf dich.`,`phil: Das gibt es nicht. Und es reimt sich nicht.`],0);
  await D(`phil: ♪ Er trug die Matratze, sie trug die Last, und Lorenzo blieb als Dauergast! ♪
    lorenzo: ICH KOMME DRIN VOR!
    phil: ♪ Jetzt sind sie zu zweit, und bald zu ... ♪`);await wahlbis(['... spät!','... dritt! Und alle singen mit!','... vierzig!'],[`miriam: CHRIS.`,`phil: ♪ ... zu DRITT! Und ALLE singen mit! ♪`,`miriam: VIERZIG?!`],1);tanz(G);await D(`tobi: ♪ La la la, Miriam und Chris! ♪
    jens: ♪ Weil das hier die wahre Liebe ist! ♪
    dennis2: ♪ Und ich bin NICHT der andere Dennis! ♪
    lorenzo: *schnief* ... Ich glaube dir.`);sfx('prost');await wait(500);tanz([...G,'fabi','phil'],0);await D(`rene: So. Das Taxi ist da.
    ingo: Macht's gut, ihr zwei! Ihr drei!
    robin: Schönste Hochzeit seit immer!
    hachi: Darf ich den Besen behalten?
    ronny: Wer hat meine Hose nass gemacht?`);G.forEach((g,i)=>setTimeout(()=>walk(g,60,356).then(()=>remove(g)),i*180));await wait(2600);G.forEach(remove);await D(`chris: Auf einmal ist es so still.
    miriam: Schön still.
    lorenzo: Und so DRECKIG.
    chris: ... "Wir putzen selbst." Das habe ICH gesagt, oder?`);return ch(24)},
 /* 24 */
 async fegen(){const f=F();drop('besen');f.gefegt=1;Spiel.neu('lorenzo');await D(`lorenzo: Eine Krücke mit HAAREN!
    chris: Lauf einfach ein bisschen herum, Lorenzo.`);await walk('lorenzo',560,374);await walk('lorenzo',300,366);sfx('ding');redraw();await D(`lorenzo: Warte mal ... habe ich gerade GEFEGT?
    miriam: Ich habe ein Foto gemacht.`);return RAEUME.saal.fertig()},
 async muell(){const f=F();drop('saecke');f.muell=1;sfx('plopp');redraw();await D(`phil: ♪ Müll, Müll, du riechst so toll ... ♪
    chris: Seine Stimme ist sehr wieder da.`);return RAEUME.saal.fertig()},
 async girlande(){const f=F();drop('leiter');f.girlande=1;sfx('zug');redraw();await D(`fabi: Hab sie! ... Hui. Und jetzt hat sie MICH.
    chris: Du siehst aus wie ein Weihnachtsbaum.`);return RAEUME.saal.fertig()},
 async wischen(){const f=F();drop('lappen');f.gewischt=1;sfx('quietsch');redraw();await D(`gisela: Weg da! Jetzt wird GESCHRUBBT!
    chris: Der Tisch war gar nicht braun?`);return RAEUME.saal.fertig()},
 async ring(){const f=F();drop('ehering');f.ring=1;sfx('ding');await D(`chris: Hier! Siehst du? In Sicherheit!
    miriam: Er riecht nach Kegelbahn.
    chris: Unsere Liebe hat viele Facetten.
    miriam: Steck ihn an. Und wenn du ihn noch mal verlierst, wohnst du bei Lorenzo.
    lorenzo: ICH HABE PLATZ!`);return RAEUME.saal.fertig()},
 async fertig(){const f=F();if(!(f.gefegt&&f.muell&&f.girlande&&f.gewischt&&f.ring))return;await wait(500);await D(`miriam: Sauber. Sogar die Discokugel.
    chris: Danke, Leute. Ihr seid die Besten.
    lorenzo: Ihr müsst jetzt ins HOTEL! Los, los! Das Zimmer wartet!
    chris: Warum grinst du so?
    fabi: Nur so.
    phil: Wir waren heute Nachmittag NICHT in eurem Zimmer.
    miriam: ... Oh nein.`);return ch(25)}
},
foyer:{musik:3,walk:[60,900,346,390],
 cast:S=>{switch(S.ch){
  case 21:return S.f.auf?[{id:'carmen',x:690,y:352,dir:-1}]:[];
  case 22:return [{id:'ingo',x:420,y:350,dir:1},{id:'hachi',x:640,y:350,dir:-1}];
  case 23:return S.f.gaeste?[]:[{id:'tobi',x:400,y:350,dir:-1},{id:'jens',x:480,y:352,dir:-1},{id:'rene',x:560,y:350,dir:-1},{id:'dennis2',x:780,y:350,dir:-1}];
  default:return []}},
 async enter(){const f=F();if(S_().ch==23&&!f.i2){f.i2=1;await D(`tobi: Das ist MEINE Jacke!
   jens: Nein, MEINE!
   rene: Ihr habt beide MEINE an!
   dennis2: Hallo. Ich bin Dennis. Der andere.`)}},
 hs:[
  {id:'draussen',n:'Ausgang',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,look:'Draußen steht das Hochzeitsauto. Mit dreißig Dosen hinten dran.',use:()=>D(`ich: Von der eigenen Hochzeit läuft man nicht weg.`)},
  {id:'garderobeh',n:'Garderobe',r:[166,108,200,186],at:[280,356],d:'look',look:S=>S.ch==23&&!S.f.gaeste?'Drei Jacken sind noch da: eine mit Fußballschal, eine mit Kochbuch in der Tasche, eine mit Glitzer.':'Hundert Jacken. Neunundneunzig davon sind schwarz.',...alle(()=>RAEUME.foyer.jacken())},
  {id:'gaestebuch',n:'Gästebuch',r:[420,218,100,86],at:[466,356],d:'look',look:['"Alles Gute! Tobi." "Tolles Schnitzel! Jens." "Ich war das nicht! Lorenzo." "Nächstes Mal ZEHN KILOMETER vor der Torte! Alan."','Auf der letzten Seite steht: "Ich habe alles mitgeschrieben. Krause."']},
  {id:'ballons',n:'Luftballons',r:[540,60,130,130],at:[600,354],d:'look',look:'Herzballons an dünner Nylonschnur. Sehr stabil. Ein Kind ist fast abgehoben.',...alle(()=>RAEUME.foyer.ballons())},
  {id:'geschenke',n:'Geschenketisch',r:[556,206,130,96],at:[616,356],d:'look',look:'Vier Toaster, drei Fondue-Sets und ein Umschlag von Herrn Krause: "Gutschein für einmal Nicht-Mitschreiben."',...alle(()=>RAEUME.foyer.geschenke())},
  {id:'abstell',n:'Abstellraum',r:[706,92,86,202],at:[748,354],d:'open',look:'Der Abstellraum. Dahinter riecht es nach Putzmittel und Leidenschaft.',...alle(()=>RAEUME.foyer.abstell()),items:{rose:()=>RAEUME.foyer.carmen(1)}},
  {id:'zumsaal',n:'Zum Saal',r:[812,54,118,250],at:[868,354],dir:1,d:'use',exit:1,use:()=>go('saal',90,356,1)},
  {id:'bowle',n:'Bowle',if:S=>S.ch==22,r:[430,176,80,46],at:[466,356],d:'look',look:'Die Bowle. Früher waren da mal Früchte drin. Jetzt ist es ein Ökosystem.',...alle(()=>RAEUME.foyer.bowle()),items:{kelle:()=>RAEUME.foyer.bowle(1)}},
  ...wenn(21,[{a:'carmen',at:[620,364],dir:1,d:'talk',look:'Carmen. Sie leitet die Salsa-Gruppe "Fuego Bottrop".',talk:()=>RAEUME.foyer.carmen(),items:{rose:()=>RAEUME.foyer.carmen(1),schokogurke:()=>D(`carmen: Das ist das Mutigste, was ich je gerochen habe.`)}}]),
  ...wenn(22,[{a:'ingo',at:[350,364],dir:1,d:'talk',look:'Ingo. Er bewacht die Bowle. Von innen.',talk:()=>D(F().ingo?`ingo: Die Kelle war sowieso nur Deko.`:`ingo: Halt! Wer an die Bowle will, muss an MIR vorbei!
     miriam: Ingo, deine Mutter ist am Telefon.
     ingo: MAMA?! Ich habe nur EIN Bier getrunken!`).then(()=>{if(!F().ingo){F().ingo=1;give('kelle');return D(`miriam: Er hat die Kelle fallen lassen. Wie praktisch.`)}})},
   {a:'hachi',at:[710,364],dir:-1,d:'talk',look:'Hachi. Die Krawatte sitzt jetzt am Knie.',talk:()=>D(`hachi: Ich bin zu Fuß da! Schau! *zeigt auf seine Füße* Beide!
     miriam: Vorbildlich, Hachi.`)}]),
  ...wenn(23,[
   {a:'tobi',at:[340,364],dir:1,d:'talk',look:'Tobi. Den ganzen Abend hat er über Fußball geredet.',talk:()=>D(`tobi: Meine Jacke erkenne ich sofort! Wenn sie nicht so verschwommen wäre!`),items:{jacke1:()=>RAEUME.foyer.gib('tobi',1),jacke2:()=>RAEUME.foyer.falsch('tobi'),jacke3:()=>RAEUME.foyer.falsch('tobi')}},
   {a:'jens',at:[540,366],dir:-1,d:'talk',look:'Jens. Er hat den Caterer dreimal nach dem Schnitzelrezept gefragt.',talk:()=>D(`jens: Die Panade, Chris! Hast du die PANADE geschmeckt?`),items:{jacke2:()=>RAEUME.foyer.gib('jens',2),jacke1:()=>RAEUME.foyer.falsch('jens'),jacke3:()=>RAEUME.foyer.falsch('jens')}},
   {a:'rene',at:[620,364],dir:-1,d:'talk',look:'Rene. Er hat mit der Salsa-Gruppe getanzt und glitzert immer noch.',talk:()=>D(`rene: Ich war heute Abend ein FEUERWERK, Chris.`),items:{jacke3:()=>RAEUME.foyer.gib('rene',3),jacke1:()=>RAEUME.foyer.falsch('rene'),jacke2:()=>RAEUME.foyer.falsch('rene')}},
   {a:'dennis2',at:[720,364],dir:1,d:'talk',look:'Dennis. Der ANDERE Dennis. Er zahlt seine Miete am Ersten. Immer.',talk:()=>D(`dennis2: Euer Trauzeuge hat mich gefragt, ob ich einen Laptop vermisse.
     chris: Das ist eine lange Geschichte.
     dennis2: Er hat dabei die Fäuste gehoben.`)}])
 ],
 async jacken(){const f=F(),c=S_().ch;if(c!=23||f.jk)return D(`ich: Ich lasse sie hängen. Sie haben auch gefeiert.`);f.jk=1;sfx('plopp');give('jacke1');give('jacke2');give('jacke3');return D(`ich: Die letzten drei Jacken. Eine mit Fußballschal, eine mit Kochbuch, eine mit Glitzer. Wem gehört welche?`)},
 async falsch(w){return D(`gegen: Die kneift. Und sie riecht nicht nach mir.`,{gegen:FIGUREN[w].name})},
 async gib(w,n){const f=F();drop('jacke'+n);f['j'+n]=1;sfx('ding');await D(n==1?`tobi: Mein SCHAL! Mein Verein! Meine Jacke!`:n==2?`jens: Mein Kochbuch! Kapitel vier: Panade!`:`rene: Sie glitzert! Wie MEINE SEELE!`);if(f.j1&&f.j2&&f.j3){f.gaeste=1;await D(`chris: Alle angezogen? Dann noch mal alle in den Saal! Es gibt ein LIED!
    dennis2: Darf ich auch?
    chris: Natürlich, Dennis.`);for(const g of['tobi','jens','rene','dennis2'])walk(g,860,352).then(()=>remove(g));await wait(1500)}},
 async ballons(){const f=F(),c=S_().ch;if(c==23){if(has('schnur')||f.saite)return D(`ich: Der Rest bleibt dran. Sonst gibt es Ärger mit der Flugsicherung.`);sfx('plopp');give('schnur');return D(`ich: Ein Stück Nylonschnur. Ein Herz weniger, eine E-Saite mehr.`)}return D(`ich: Hübsch. Und sie quietschen, wenn man sie anfasst. Wie Gisela.`)},
 async geschenke(){const f=F(),c=S_().ch;if(c==23){if(has('honig')||has('honigtee')||f.stimme)return D(`ich: Die Toaster packen wir morgen aus. Alle vier.`);sfx('plopp');give('honig');return D(`ich: Ein Glas Honig! Von Miriams Vater. Auf dem Etikett weint eine Biene.`)}return D(`ich: Ausgepackt wird morgen. So lange tue ich überrascht.`)},
 async abstell(){const f=F(),c=S_().ch;
  if(c==21){if(f.auf)return RAEUME.foyer.carmen();f.auf=1;sfx('stempel');put('carmen',690,352,-1);redraw();return D(`carmen: ¡Por fin! Wir stehen seit zwei Stunden neben einem WISCHMOPP!
    chris: Leise! Tante Gisela hat Ohren!
    carmen: Señor, wir sind eine SALSA-GRUPPE. Wir haben kein "leise".`)}
  if(c==24){if(f.kram)return D(`ich: Jetzt ist nur noch der Wischmopp drin. Er vermisst Carmen.`);f.kram=1;sfx('plopp');for(const i of['besen','saecke','leiter','lappen'])give(i);return D(`ich: Besen, Müllsäcke, Leiter, Lappen. Für jeden etwas.`)}
  return D(`ich: Abgeschlossen. Dahinter kichert jemand auf Spanisch. Oder es ist der Mopp.`)},
 async carmen(rose){const f=F();if(!f.auf)return RAEUME.foyer.abstell();if(rose&&has('rose')){drop('rose');f.zeichen=1;sfx('ding');return D(`carmen: Eine ROSE! Wenn du die zweite wirfst, stürmen wir den Saal!
    chris: Es gibt eine zweite?
    carmen: Im Haar deiner Frau, Señor.`)}
  if(!f.cd&&!has('salsacd')){sfx('plopp');give('salsacd');await D(`carmen: Hier, die CD für den DJ. Aber wir brauchen noch ein ZEICHEN. Etwas mit Drama. Etwas Rotes.
    chris: Ketchup?
    carmen: ... Eine ROSE, Señor.`);return}
  return D(f.zeichen?`carmen: Wir sind bereit. Unsere Hüften sind geladen.`:`carmen: Eine Rose, Señor. Auf den Tischen stehen welche.`)},
 async bowle(mit){const f=F();if(f.korken)return D(`ich: Mehr hole ich da nicht raus. Da unten hat etwas geblinzelt.`);if(!has('kelle'))return D(`ich: Mit der Hand da rein? In DIESEM Kleid? Ich brauche die Kelle. Die hat Ingo.`);if(!f.fragk)return D(`ich: Eine Kelle Bowle? Für mich nur zum Anschauen. Das Baby fährt mit.`);drop('kelle');f.korken=1;sfx('schluck');give('korkenzieher');await D(`ich: Eine Erdbeere ... noch eine Erdbeere ... eine KRAWATTE ... und der Korkenzieher!`)}
},
kegel:{musik:2,walk:[60,900,346,390],
 cast:S=>{switch(S.ch){case 19:return S.f.bruch?[{id:'robin',x:850,y:356,dir:-1},{id:'gisela',x:560,y:352,dir:-1}]:[{id:'robin',x:850,y:356,dir:-1},{id:'chris',x:270,y:350,dir:1}];case 22:return S.f.schl3?[{id:'robin',x:300,y:350,dir:1}]:[{id:'robin',x:300,y:350,dir:1},{id:'rene',x:640,y:352,dir:-1}];default:return []}},
 async enter(){const f=F();if(S_().ch==19&&!f.i1){f.i1=1;await card(19);await D(`lorenzo: EINE KEGELBAHN! AUF EINER HOCHZEIT! Chris, das ist der schönste Tag DEINES Lebens!
    chris: Eine Runde. Dann zurück auf die Tanzfläche. Wir haben noch unser Lied.
    robin: Moment! Wer kegeln will, braucht eine Kugel, saubere Finger und eine Bahn, die FUNKTIONIERT.
    lorenzo: Ich habe nichts davon. Das hat mich noch nie aufgehalten.`)}},
 hs:[
  {id:'zurueck',n:'Zum Saal',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:()=>S_().ch==19?D(`lorenzo: Ich gehe hier nicht weg, bevor alle neune gefallen sind.`):go('saal',860,356,-1)},
  {id:'tafelk',n:'Ergebnistafel',r:[166,82,130,96],at:[230,354],d:'look',look:S=>S.ch>19?'"Lorenzo: 9 Kegel, 1 Knöchel." Neuer Bahnrekord.':'"Robin 7, Jens 6, Tante Gisela 9." Gisela hat das Feld dreimal unterstrichen.'},
  {id:'bahn',n:'Kegelbahn',r:[340,130,240,170],at:[460,362],d:'use',look:S=>S.ch==19&&!S.f.frei?'Die Kegel hängen kreuz und quer in den Seilen. Einer schaut mich an.':'Neun Kegel. Eine Bahn. Frisch geölt. ZU frisch.',use:()=>RAEUME.kegel.werfen(),items:{kegelkugel:()=>RAEUME.kegel.werfen(),queue:()=>RAEUME.kegel.entwirren()}},
  {id:'ruecklauf',n:'Kugelrücklauf',r:[606,232,116,72],at:[660,358],d:'use',look:S=>S.ch==24?'Sechs Kugeln. In einem der Löcher glitzert etwas.':'Der Kugelrücklauf. Er spuckt Kugeln aus wie Trainer Alan Befehle.',...alle(()=>RAEUME.kegel.kugel()),items:{zahnstocher:()=>RAEUME.kegel.ring()}},
  {id:'hebel',n:'Hebel der Kegelmaschine',r:[596,96,56,82],at:[620,354],d:'use',look:'"Kegel aufstellen." Darunter: "Nur mit Gefühl."',...alle(()=>RAEUME.kegel.hebel())},
  {id:'staender',n:'Billardqueues',r:[738,100,54,150],at:[740,354],dir:1,d:'take',look:'Drei Billardqueues. Der Billardtisch wurde 1988 gestohlen. Die Queues warten noch.',...alle(()=>RAEUME.kegel.queue())},
  {id:'tresen',n:'Kleiner Tresen',r:[160,218,140,82],at:[240,358],d:'look',look:'Ein Tresen mit Servietten, Zahnstochern und einer Schale Erdnüsse von 1993.',...alle(()=>RAEUME.kegel.tresen())},
  ...wenn(19,[{a:'robin',at:[785,366],dir:1,d:'talk',look:'Robin. Heute Abend Kegelkönig. Mit Krone aus Bierdeckeln.',talk:()=>RAEUME.kegel.robin()},
   {a:'chris',at:[340,364],dir:-1,d:'talk',look:'Chris im Anzug. Er sieht aus wie ein Erwachsener.',talk:()=>D(`lorenzo: Zeig mir, wie man die Kugel hält!
     chris: So. Finger rein, locker schwingen, LOSLASSEN. Das Loslassen ist wichtig.
     lorenzo: Loslassen war noch nie meine Stärke.`)},
   {a:'gisela',at:[480,366],dir:1,d:'talk',look:'Tante Gisela. Sie war 1962 zwei Wochen Krankenschwester. Bis zum Vorfall.',talk:()=>RAEUME.kegel.schiene(),items:{servietten:()=>RAEUME.kegel.schiene(),loeffelh:()=>RAEUME.kegel.schiene()}}]),
  ...wenn(22,[{a:'rene',at:[570,364],dir:1,d:'talk',look:'Rene. Er kegelt. Mit einer Melone.',talk:()=>RAEUME.kegel.rene()},{a:'robin',at:[360,364],dir:-1,d:'talk',look:'Robin. Die Bierdeckelkrone ist verrutscht. Er regiert trotzdem.',talk:()=>D(`robin: Ich fahre nicht. Ich lasse mich TRAGEN. Ich bin König.`)}])
 ],
 async robin(){const f=F();for(;;){const a=await choose([['Was brauche ich zum Kegeln?',0],['Wer hat dich zum König gemacht?',1],['Ich werde dich schlagen!',2],['Bis gleich, Majestät.',3]]);
  if(a==0)await D(!f.frei?`robin: Erst mal müssen die Kegel frei sein. Die Seile sind verknotet. Da muss man mit etwas LANGEM ran.`:!f.steht?`robin: Jetzt den Hebel. Mit GEFÜHL!`:!f.sauber?`robin: Zeig mal deine Finger. Schokogurke? Damit fasst du MEINE Kugeln nicht an! Wisch sie ab.`:`robin: Kugel nehmen, werfen, weinen. In dieser Reihenfolge.`);
  if(a==1)await D(`robin: Die Demokratie. Ich war der Einzige im Raum.`);if(a==2)await D(`robin: Tante Gisela hat neun. Schlag erst mal DIE.`);if(a==3)return}},
 async queue(){const f=F();if(S_().ch!=19)return D(`ich: Kein Tisch, kein Billard. Die Queues tun mir leid.`);if(has('queue')||f.frei)return D(`ich: Einer reicht. Ich bin ja kein Mikadospieler.`);sfx('plopp');give('queue');return D(`ich: Lang, dünn und arbeitslos. Wir verstehen uns.`)},
 async entwirren(){const f=F();if(S_().ch!=19||f.frei)return;drop('queue');f.frei=1;for(let i=0;i<3;i++){sfx('tasten');await wait(300)}redraw();await D(`ich: Stochern ... wie damals beim Schlüssel im Baum ... und FREI!
    robin: Der Mann hat eine Gabe.`)},
 async hebel(){const f=F();if(S_().ch!=19)return D(`ich: Ausgeschaltet. Zur Sicherheit aller Knöchel.`);if(!f.frei)return D(`ich: Es knirscht. Die Seile sind noch verknotet.`);if(f.steht)return D(`ich: Die stehen. Neun kleine Opfer.`);await wahlbis(['Mit Gewalt!','Mit Gefühl.','Mit dem Hintern.'],[`robin: GEFÜHL, habe ich gesagt!`,`lorenzo: Komm, Kleiner ... ganz langsam ... JA!`,`robin: Das habe ich nicht gesehen. Das habe ich NICHT gesehen.`],1);f.steht=1;sfx('zug');redraw();await D(`ich: Alle neune stehen!`)},
 async tresen(){const f=F(),c=S_().ch;
  if(c==19){if(f.bruch){if(!has('servietten')&&!f.hatserv){f.hatserv=1;give('servietten')}if(!has('loeffelh')&&!f.hatloeff){f.hatloeff=1;give('loeffelh');sfx('plopp');return D(`lorenzo: Kriechen ... kriechen ... Servietten! Und ein Kochlöffel!`)}return D(`ich: Die Erdnüsse helfen jetzt auch nicht mehr.`)}
   if(f.sauber)return D(`ich: Saubere Finger! Zum ersten Mal seit Sonntag.`);f.sauber=1;sfx('quietsch');return D(`ich: Serviette. Rubbel, rubbel. Schokogurke ab, Selbstvertrauen dran.`)}
  if(c==24){if(has('zahnstocher')||f.ringda)return D(`ich: Ein Zahnstocher reicht für einen Ring.`);sfx('plopp');give('zahnstocher');return D(`ich: Ein Zahnstocher. Klein, spitz, unterschätzt.`)}
  return D(`ich: Eine Erdnuss von 1993? Nein danke. Wir sind zu zweit.`)},
 async kugel(){const f=F(),c=S_().ch;
  if(c==24){if(f.ringda)return D(`ich: Nur noch Kugeln. Rund und unschuldig.`);if(has('zahnstocher'))return RAEUME.kegel.ring();return D(`ich: Da, im dritten Loch! Mein RING! Aber mein Finger ist zu dick. Ich brauche etwas Dünnes.`)}
  if(c!=19||f.bruch)return D(`ich: Lieber nicht. Die Kugeln haben heute schon genug angerichtet.`);if(has('kegelkugel'))return D(`ich: Ich habe schon eine. Zwei wären Übermut.`);if(!f.sauber)return D(`robin: FINGER WEG! Da klebt SCHOKOLADE dran! Und ... Gurke?`);sfx('stempel');give('kegelkugel');return D(`ich: Uff. Schwer. Sie heißt ab jetzt Brunhilde.`)},
 async werfen(){const f=F();if(S_().ch!=19||f.bruch)return D(`ich: Nein. Einfach nein.`);if(!f.frei)return D(`ich: Die Kegel hängen in den Seilen wie ich nach Weihnachten. Da muss etwas Langes ran.`);if(!f.steht)return D(`ich: Frei sind sie. Aber sie stehen noch nicht. Da ist ein Hebel.`);if(!has('kegelkugel'))return D(`ich: Ohne Kugel? Dann müsste ich mich selbst werfen.`);
  f.wurf=(f.wurf||0)+1;
  if(f.wurf==1){await choose([['Ganz locker aus der Hüfte.',0],['Mit geschlossenen Augen.',1],['Rückwärts!',2]]);sfx('zug');await wait(500);return D(`robin: RINNE! Null!
    chris: Das war die Bahn nebenan, Lorenzo. Es GIBT keine Bahn nebenan.
    lorenzo: Ich habe mich nur warmgemacht!`)}
  if(f.wurf==2){await choose([['Diesmal mit Anlauf.',0],['Diesmal mit Gebet.',1]]);sfx('zug');await wait(500);sfx('stempel');return D(`robin: Einer! EIN Kegel! Und der ist freiwillig umgefallen!
    lorenzo: Beim nächsten Mal hole ich ALLE. Mit dem WIRBELSTURM.
    chris: Bitte nicht den Wirbelsturm.`)}
  await choose([['DER WIRBELSTURM!',0],['Brunhilde, lass mich nicht im Stich!',1]]);await D(`lorenzo: Und DREHUNG ... und DREHUNG ... und ...`);for(let i=0;i<3;i++){face('lorenzo',-1);await wait(130);face('lorenzo',1);await wait(130)}
  drop('kegelkugel');sfx('zug');await wait(300);sfx('treffer');await wait(150);sfx('stempel');f.bruch=1;f.gefallen=1;f.gips0=1;redraw();await wait(300);await D(`gegen: KNACKS.
    robin: ALLE NEUNE! ALLE NEUNE!
    lorenzo: JAAAA! ... AUUUUU! ... JAAAA! ... AUUUUU!
    chris: Lorenzo? Warum zeigt dein Fuß nach HINTEN?
    lorenzo: Er wollte nachsehen, ob jemand guckt.`,{gegen:'Knöchel'});walk('chris',80,354).then(()=>remove('chris'));await wait(300);await D(`gegen: TANTE GISELA! WIR BRAUCHEN DICH!`,{gegen:'Chris'});put('gisela',90,352,1);await walk('gisela',560,352);face('gisela',-1);remove('chris');await D(`gisela: Lasst mich durch! Ich war zwei Wochen Krankenschwester!
    gisela: Der Knöchel ist gebrochen. Ich brauche etwas Hartes und etwas Weiches. Vom Tresen!`)},
 async schiene(){const f=F();if(!has('servietten')||!has('loeffelh'))return D(`gisela: Etwas Hartes und etwas Weiches, Junge! Da drüben am Tresen!
    lorenzo: Ich hole mir meine Schiene SELBST?`);drop('servietten');drop('loeffelh');f.gips=1;sfx('quietsch');remove('lorenzo');put('lorenzo',430,364,1);await D(`gisela: Kochlöffel dran, Servietten drum, Schleife drauf. FERTIG!
    lorenzo: Da steht "Chris und Miriam" drauf.
    gisela: Es ist eine HOCHZEITSSCHIENE.
    robin: Soll ich den Krankenwagen rufen?
    lorenzo: NEIN! Erst kommt unser LIED!`);return ch(20)},
 async rene(){const f=F();if(f.schl3)return;await D(`miriam: Rene, das ist eine Melone.
    rene: Das issst Brunhilde die ZWEITE!`);await wahlbis(['Autoschlüssel gegen eine echte Kugel.','Die Melone ist fürs Buffet.','Wie viele Finger halte ich hoch?'],[`rene: Eine ECHTE? Abgemacht!
    miriam: Hier ist sie. Bitte nicht den Wirbelsturm.`,`rene: Sie WOLLTE zu mir!`,`rene: Ja.`],0);f.schl3=1;sfx('kasse');await D(`rene: Ich gehe jetzt nach draußen. Zu den Sternen. Zu Fuß.`);await walk('rene',80,354);remove('rene');return RAEUME.saal.schluessel()},
 async ring(){const f=F();if(f.ringda||S_().ch!=24)return;drop('zahnstocher');f.ringda=1;sfx('plopp');give('ehering');await D(`ich: Angeln ... stochern ... HAB IHN! Lorenzo hat mir doch etwas beigebracht.
    ich: Miriam darf nie erfahren, dass er in Brunhilde steckte.`)}
},
hotel:{musik:1,walk:[60,900,346,390],
 cast:S=>[{id:'miriam',x:210,y:352,dir:1}],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(25);await D(`chris: So, Frau Ehefrau. Unser Hotelzimmer. Unsere Hochzeitsnacht.
   miriam: Trägst du mich über die Schwelle?
   chris: Uns drei? HNNNGH ... geschafft! Und jetzt ... LICHT!`);sfx('tasten');await wait(500);await D(`miriam: ...
   chris: ...
   miriam: Wo ist das BETT?
   chris: Hinter zweihundert Bechern Wasser, einer Wand aus Luftballons und ... ist das KLOPAPIER?
   miriam: Da hängt ein Zettel. "Viel Spaß! Fabi, Phil und Lorenzo. PS: Es tickt."
   chris: ES TICKT?!`)},
 hs:[
  {id:'tuerh',n:'Zimmertür',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,look:S=>S.f.schildda?'Draußen hängt "Bitte nicht stören". Drinnen auch, sicherheitshalber.':'Die Zimmertür. Innen hängt ein Schild: "Bitte nicht stören".',...alle(()=>RAEUME.hotel.schild())},
  {id:'badtuer',n:'Zum Badezimmer',r:[250,88,92,204],at:[296,352],d:'use',exit:1,use:()=>go('bad',100,356,1)},
  {id:'becher',n:'Zweihundert Becher Wasser',if:S=>!S.f.becher,r:[352,318,170,54],at:[320,364],dir:1,d:'look',look:'Zweihundert Plastikbecher, randvoll. Auf einem steht: "Nicht umwerfen! Phil."',...alle(()=>D(`ich: Einzeln austrinken? Dann verbringe ich die Hochzeitsnacht auf dem Klo.
     miriam: Du brauchst etwas, wo alles REINPASST.`)),items:{eimer:()=>RAEUME.hotel.becher()}},
  {id:'ballonwand',n:'Wand aus Luftballons',if:S=>!S.f.ballons,r:[470,96,124,226],at:S=>S.f.becher?[440,362]:[320,364],dir:1,d:'look',look:'Hundert Luftballons. Auf jedem ist Lorenzos Gesicht. Er zwinkert.',...alle(()=>D(`ich: *quietsch* Sie geben nicht nach. Ich brauche etwas Spitzes.
     miriam: Ich hätte eine Brosche. Von Tante Gisela. Mit einem Huhn.`)),items:{brosche:()=>RAEUME.hotel.platzen()}},
  {id:'klopapier',n:'Klopapier-Spinnennetz',if:S=>!S.f.netz,r:[600,150,214,170],at:S=>S.f.ballons?[590,364]:S.f.becher?[440,362]:[320,364],dir:1,d:'look',look:'Das ganze Bett ist in Klopapier eingewickelt. Vierlagig. Sie haben sich nicht lumpen lassen.',...alle(()=>D(`ich: Reißfest. Natürlich. Ausgerechnet DAS ist reißfest. Ich brauche eine Schere.`)),items:{schere:()=>RAEUME.hotel.netz()}},
  {id:'betth',n:'Bett',if:S=>!!S.f.netz,r:[600,196,220,126],at:[590,364],dir:1,d:'use',look:'Das Bett. Es existiert WIRKLICH.',use:()=>RAEUME.hotel.bett()},
  {id:'bild',n:'Gemälde',r:[384,78,80,64],at:S=>S.f.becher?[420,358]:[320,364],d:'look',look:'Ein röhrender Hirsch. Hinter ihm tickt es nicht. Ich habe gelauscht.'},
  {id:'minibar',n:'Minibar',r:[154,222,80,76],at:[200,356],d:'open',look:'Die Minibar. Eine Erdnuss: neun Euro.',...alle(()=>RAEUME.hotel.minibar())},
  {a:'miriam',at:[290,364],dir:-1,d:'talk',look:'Miriam. Meine FRAU. Müde, glücklich, barfuß. Und sehr entschlossen, dieses Bett zu erreichen.',talk:()=>RAEUME.hotel.miriam()}
 ],
 async schild(){const f=F();if(f.schildda)return D(`ich: Zu. Und das bleibt so bis Mittag.`);f.schildda=1;sfx('tasten');await D(`ich: "Bitte nicht stören." Raus damit.
   gegen: Nacht, ihr drei! *kicher*
   chris: LORENZO?! Bist du im Zimmer NEBENAN?
   gegen: Es war das letzte freie! Mit Knöchel-Rabatt!`,{gegen:'Lorenzo (auf dem Flur)'})},
 async minibar(){const f=F();if(!f.eimer){f.eimer=1;sfx('plopp');give('eimer');return D(`ich: Ein Sektkühler. Groß genug für viel Wasser. Oder einen kleinen Lorenzo.`)}return D(`ich: Neun Euro für eine Erdnuss? Da nehme ich lieber die von 1993.`)},
 async miriam(){const f=F();if(!f.brosche&&f.becher){f.brosche=1;sfx('plopp');give('brosche');return D(`miriam: Hier, die Brosche. Das Huhn hat einen sehr spitzen Schnabel.
     chris: Danke, Tante Gisela.`)}
  return D(!f.becher?`miriam: Erst die Becher! Ich will nicht im Hochzeitskleid schwimmen.`:!f.ballons?`miriam: Lass Lorenzo platzen. Hundertmal.`:!f.netz?`miriam: Im Bad liegt bestimmt eine Nagelschere.`:!f.ticken?`miriam: Hörst du das? Es TICKT immer noch. Es kommt aus dem Bad.`:!f.schildda?`miriam: Häng noch das Schild raus. Ich will heute KEINEN mehr sehen. Außer dir.`:`miriam: Chris? Der Weg ist frei.`)},
 async becher(){const f=F();f.gang=(f.gang||0)+1;drop('eimer');give('eimervoll');sfx('schluck');if(f.gang==1){f.halb=1;redraw();return D(`ich: Hundert Becher. Der Kühler ist VOLL. Irgendwo muss das Wasser hin.`)}f.becher=1;redraw();await D(`ich: Und die anderen hundert ... GESCHAFFT!
    miriam: Im letzten schwimmt ein Goldfisch!
    chris: Aus GUMMI, Miriam.`)},
 async platzen(){const f=F();if(!f.becher)return D(`ich: Ich komme nicht ran. Dazwischen stehen noch Becher.`);drop('brosche');f.ballons=1;for(let i=0;i<7;i++){sfx(i%2?'plopp':'stempel');await wait(170)}redraw();await D(`chris: PENG! PENG! PENG! Das tut GUT!
    miriam: Lass mich auch mal! PENG!
    gegen: Alles in Ordnung bei euch?
    miriam: BESTENS, Lorenzo!`,{gegen:'Lorenzo (durch die Wand)'})},
 async netz(){const f=F();if(!f.ballons)return D(`ich: Da komme ich noch nicht hin. Lorenzos Gesicht ist im Weg. Hundertmal.`);drop('schere');f.netz=1;sfx('quietsch');redraw();await D(`chris: Schnipp ... schnapp ... noch eine Lage ... und da ist es: ein BETT!
    miriam: Mit Rosenblättern. In Herzform. Das ist ... eigentlich richtig süß von ihnen.
    chris: Und es sind genug Rollen für die nächsten zwei Jahre.`)},
 async bett(){const f=F();if(!f.ticken)return D(`miriam: Nicht bei diesem TICKEN! Das kommt aus dem Bad.`);if(!f.schildda)return D(`miriam: Erst das Schild an die Tür. Ich kenne unsere Freunde.`);
  await walk('chris',560,366);walk('miriam',500,364);await wait(1200);face('chris',-1);face('miriam',1);await D(`chris: So. Der Weg ist frei.
    miriam: Zwei Stunden. Für vier Meter.
    chris: Bereust du etwas?
    miriam: Nur die Kegelbahn.
    chris: Ich liebe dich, Frau Ehefrau.
    miriam: Ich dich auch, Herr Ehemann. Und jetzt mach das LICHT aus.`);sfx('tasten');f.dunkel=1;remove('chris');remove('miriam');redraw();await wait(1200);await D(`gegen: *quietsch* *quietsch* *quietsch*`,{gegen:'Das Bett'});await wait(500);await D(`gegen: *klopf klopf* RUHE DA DRÜBEN! ICH HABE EINEN KNÖCHEL!
    gegen: ... Hat jemand ÖL?`,{gegen:'Lorenzo (durch die Wand)'});await wait(900);await card(0,'Vier Monate später');await D(`gegen: WÄÄÄÄÄH!`,{gegen:'Jemand Neues'});await D(`gegen: Darf ich ihm Kegeln beibringen?`,{gegen:'Lorenzo'});await D(`gegen: NEIN!`,{gegen:'Chris und Miriam'});await D(`gegen: WÄÄÄÄÄÄÄÄÄH!`,{gegen:'Jemand Neues'});await D(`lorenzo: Er ist LAUTER als Trainer Alan! Ich habe seit drei Wochen nicht geschlafen!
    miriam: Du wohnst hier gar nicht, Lorenzo.
    lorenzo: Ich HELFE! ... Moment. RUHE. Ich brauche RUHE. Der GUTSCHEIN!
    chris: Eine Woche Sonne? Ganz allein?
    lorenzo: Was soll da schon schiefgehen?
    chris: Ruf an, wenn du wieder da bist. Ich sitze in der Schrumpelkammer.
    miriam: EINEN Abend, Chris. EINEN.`);await card(0,'Eine Woche Sonne später');return ch(1)}
},
bad:{musik:1,walk:[60,900,346,390],cast:S=>[],
 async enter(){const f=F();if(f.i2)return;f.i2=1;await D(`ich: Das Badezimmer. *tick* *tick* *tick* Hier wird es LAUTER.`)},
 hs:[
  {id:'zurueck',n:'Zum Zimmer',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:()=>go('hotel',290,356,1)},
  {id:'spiegel',n:'Spiegel',r:[212,74,110,96],at:[266,354],d:'look',look:'Ich sehe verheiratet aus. Um die Augen herum.'},
  {id:'waschtisch',n:'Waschtisch',r:[196,196,144,98],at:[266,354],d:'open',look:'Ein Waschtisch mit Schublade. Darin: Nähzeug, Seife, Hoffnung.',...alle(hol('schere','sch',`ich: Eine Nagelschere! Klein, aber sie hat noch Träume.`,`ich: Die Duschhauben lasse ich hier. Noch.`))},
  {id:'wanne',n:'Badewanne',r:[390,212,236,88],at:[490,358],d:'look',look:'Eine Badewanne mit Löwenfüßen. Da passt viel Wasser rein.',use:'Baden? Später. Erst muss ich mir ein Bett erkämpfen.',items:{eimervoll:async()=>{const f=F();drop('eimervoll');sfx('zug');if(!f.becher){give('eimer');return D(`ich: *platsch* Und zurück für die zweite Hälfte.`)}return D(`ich: *platsch* Alle zweihundert. Der Gummifisch darf bleiben.`)}}},
  {id:'spuelk',n:'Toilettenspülkasten',r:[676,150,84,70],at:[700,356],d:'open',look:S=>S.f.ticken?'Es tickt nicht mehr. Stille im Kasten.':'Aus dem Spülkasten kommt ein Ticken. *tick* *tick*',...alle(()=>RAEUME.bad.wecker())}
 ],
 async wecker(){const f=F();if(f.ticken)return D(`ich: Leer. Nur noch Wasser und Triumph.`);f.fund=1;await D(`ich: Ein WECKER! In einer Plastiktüte! Gestellt auf VIER UHR DREISSIG!`);await wahlbis(['Ins Wasser werfen.','Die Batterien rausnehmen.','Auf Mittag stellen.'],[`ich: Er tickt WEITER. Unter Wasser. Er ist wasserdicht.`,`ich: Batterien raus. Das hat Lorenzo damals mit MEINEM Wecker gemacht. Jetzt sind wir quitt.`,`ich: Der Knopf klemmt. Jemand hat Kaugummi hineingedrückt.`],1);f.ticken=1;sfx('ding')}
}
});
Object.assign(KOMBI,{
 'gurkenglas+schoko':async()=>{drop('gurkenglas');drop('schoko');sfx('plopp');give('gurkenschoko');await D(`ich: Gurke in Schokolade tunken ... trocknen lassen ... Was habe ich GETAN?`)},
 'honig+tee':async()=>{drop('honig');drop('tee');sfx('schluck');give('honigtee');await D(`ich: Honig rein, umrühren mit einer Schokogurke. Fertig ist der Zaubertrank.`)},
 'loeffelh+servietten':'Das muss Gisela machen. Ich bin der Patient.'
});
Object.assign(SELBST,{
 schokogurke:'Knackig, süß, sauer, falsch. Ich nehme noch eine.',
 besen:'Er passt mir unter den Arm wie angegossen.',
 rose:'Zwischen die Zähne? Autsch. Dornen.',
 wasser:'Ich habe schon drei Gläser. Das Baby spielt darin Tauchen.',
 honigtee:'Nicht für mich. Meine Stimme ist nur innerlich kaputt.',
 kegelkugel:'Kopfball? Nein. Ich habe Prinzipien. Zwei.',
 brosche:'Autsch. Das Huhn hat gepickt.'
});

function tippHZ(S){const f=S.f,h=i=>S.inv.includes(i);
 switch(S.ch){
 case 17: if(!f.loc){if(!f.prospekt)return ['Eine Location finden','Schau dir die Prospekte an der Pinnwand an.'];if(!f.termin)return ['Eine Location finden','Ruf im Schützenhaus an und erzähl vom Baby.'];return ['Eine Location finden',S.scene!='saal'?'Geh zur Besichtigung durch die Tür links.':f.probe?'Verhandle mit Frau Saalfeld. Biete an, selbst zu putzen.':'Teste erst die Tanzfläche.']}
  if(f.cat!=2)return ['Den Caterer überzeugen',S.scene=='saal'?'Zurück nach Hause, durch die Tür links.':!f.cat?'Ruf den Caterer an.':h('gurkenschoko')?'Gib dem Caterer die Schokogurke.':'Miriam will sauer und süß: Gurken aus dem Kühlschrank und Schokolade aus der Kommode, miteinander benutzt.'];
  if(!f.mus)return ['Die Musik aussuchen','Hör dir die CDs an der Stereoanlage an.'];return ['Lorenzo auf die Gästeliste bringen','Rede mit Miriam und finde auf jeden Einwand die passende Antwort.'];
 case 18: if(!f.rede)return ['Die Tanzfläche eröffnen',f.brille?'Rede jetzt mit Tante Gisela und lies für sie vor.':'Ohne Lesebrille kann Gisela nicht weiterlesen. Schau auf den Gästetisch.'];if(h('messer'))return ['Die Torte anschneiden','Benutze das Messer mit der Torte.'];return ['Die Torte anschneiden',h('taschentuch')?'Gib Miriams Vater die Serviette.':'Miriams Vater hat das Messer und braucht etwas zum Schnäuzen. Auf dem Tisch liegen Servietten.'];
 case 19: if(f.bruch)return ['Den Knöchel schienen',h('loeffelh')?'Gib Tante Gisela Kochlöffel und Servietten.':'Hol etwas Hartes und etwas Weiches vom kleinen Tresen.'];if(!f.frei)return ['Alle neune treffen',h('queue')?'Benutze den Billardqueue mit der Kegelbahn.':'Die Seile sind verknotet. Rechts stehen lange Billardqueues.'];if(!f.steht)return ['Alle neune treffen','Zieh den Hebel. Mit Gefühl.'];if(!f.sauber)return ['Alle neune treffen','Wisch dir am Tresen die Finger ab.'];return ['Alle neune treffen',h('kegelkugel')?'Wirf die Kugel auf die Bahn. Notfalls mehrmals.':'Nimm eine Kugel aus dem Rücklauf.'];
 case 20: if(h('wunschok'))return ['Mit Chris zu "Everybody" tanzen','Gib DJ Rüdiger den unterschriebenen Wunschzettel. Dann mach nach, was Chris ruft.'];if(!h('wunsch'))return ['Mit Chris zu "Everybody" tanzen','Wünsch dir das Lied bei DJ Rüdiger.'];if(!f.gurkeweg)return ['Miriams Unterschrift bekommen',h('schokogurke')?'Gib Miriam die Schokogurke.':'Miriam ist hungrig. Am Buffet gibt es Schokogurken.'];return ['Miriams Unterschrift bekommen',f.kruecke?'Gib Miriam den Wunschzettel.':'Lorenzo braucht eine Krücke. Am Gästetisch lehnt ein Besen.'];
 case 21: if(!f.cd)return ['Den Salsa-Überfall vorbereiten',h('salsacd')?'Gib DJ Rüdiger die geheime CD.':'Die Salsa-Gruppe wartet im Abstellraum im Foyer.'];if(!f.zeichen)return ['Den Salsa-Überfall vorbereiten',h('rose')?'Bring Carmen die Rose.':'Carmen will eine Rose. Auf dem Gästetisch stehen welche.'];if(!f.ruhig)return ['Den Salsa-Überfall vorbereiten',h('schokogurke')?'Gib Tante Gisela die Schokogurke.':'Tante Gisela braucht etwas zu kauen. Schau am Buffet.'];if(!f.kugel)return ['Den Salsa-Überfall vorbereiten','Stell am Lichtpult das Licht auf "Schmusig".'];return ['Den Hochzeitstanz tanzen','Fordere Miriam zum Tanz auf.'];
 case 22: if(!f.schl1)return ['Die Autoschlüssel einsammeln','Rede mit Tobi. Lass ihn etwas Schwieriges aussprechen.'];if(!f.schl2)return ['Die Autoschlüssel einsammeln',h('wasser')?'Gib Ronny das Wasser.':'Ronny wacht nur mit kaltem Wasser auf. Am Buffet steht welches.'];if(!f.schl3)return ['Die Autoschlüssel einsammeln','Rene kegelt mit einer Melone. Biete ihm eine echte Kugel an.'];if(h('korkenzieher'))return ['Opas Wein öffnen','Benutze den Korkenzieher mit Lorenzo und der Flasche.'];if(!f.fragk)return ['Opas Wein öffnen','Frag Lorenzo im Saal, wo der Korkenzieher ist.'];return ['Opas Wein öffnen',h('kelle')?'Fisch mit der Kelle in der Bowle im Foyer.':'Der Korkenzieher liegt in der Bowle im Foyer. Ingo hat die Kelle.'];
 case 23: if(!f.saite)return ['Das Hochzeitslied retten',h('schnur')?'Gib Fabi die Nylonschnur.':'Fabi braucht eine Saite. An den Ballons im Foyer hängt Nylonschnur.'];if(!f.stimme)return ['Das Hochzeitslied retten',h('honigtee')?'Gib Phil den Honigtee.':'Phil braucht Tee vom Buffet mit Honig vom Geschenketisch im Foyer.'];if(!f.gaeste)return ['Die Gäste zusammenholen',f.jk?'Fußballschal für Tobi, Kochbuch für Jens, Glitzer für Rene.':'Nimm die letzten Jacken von der Garderobe im Foyer.'];return ['Das Hochzeitslied hören','Rede mit Miriam im Saal.'];
 case 24: if(!f.kram)return ['Den Saal aufräumen','Im Abstellraum im Foyer liegt Werkzeug.'];if(!f.gefegt||!f.muell||!f.girlande||!f.gewischt)return ['Den Saal aufräumen','Lorenzo bekommt den Besen, Phil die Säcke, Fabi die Leiter, Gisela den Lappen.'];if(h('ehering'))return ['Den Ehering finden','Zeig Miriam den Ring.'];return ['Den Ehering finden',h('zahnstocher')?'Benutze den Zahnstocher mit dem Kugelrücklauf.':'Der Ring steckt in einer Kegelkugel. Auf dem kleinen Tresen liegen Zahnstocher.'];
 default: if(!f.becher)return ['Den Weg zum Bett freimachen',h('eimervoll')?'Schütte das Wasser im Bad in die Wanne.':h('eimer')?'Benutze den Sektkühler mit den Bechern.':'In der Minibar steht ein Sektkühler.'];if(!f.ballons)return ['Den Weg zum Bett freimachen',h('brosche')?'Benutze die Brosche mit den Luftballons.':'Frag Miriam nach der Brosche.'];if(!f.netz)return ['Den Weg zum Bett freimachen',h('schere')?'Benutze die Nagelschere mit dem Klopapier.':'Im Waschtisch im Bad liegt eine Nagelschere.'];if(!f.ticken)return ['Das Ticken abstellen','Öffne den Spülkasten im Bad und nimm die Batterien heraus.'];if(!f.schildda)return ['Ungestört sein','Häng das Schild an die Zimmertür.'];return ['Die Hochzeitsnacht','Der Weg zum Bett ist frei.'];
 }}
