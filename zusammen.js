/* STORY "Chris & Lorenzo leben zusammen": Kapitel 8 bis 16 (im Menü 1 bis 9), spielt nach dem Rugbytraining und vor der Hochzeit.
   Aufbau wie in geschichte.js. wenn(n, [...]) zeigt Hotspots nur in Kapitel n. */
const wenn=(n,l)=>l.map(h=>({...h,if:h.if?S=>S.ch===n&&!!h.if(S):S=>S.ch===n}));
const WG=(n,t,scene,ctrl,inv,x,y,dir,f={})=>({t,s:{scene,ctrl,inv,pos:{x,y,dir},f}});
KAPITEL.push(
 WG(8,'Der Einzug','haustuer','lorenzo',[],330,356,-1),
 WG(9,'Bewerbungsphase','wohn','lorenzo',[],560,362,-1),
 WG(10,'Nur drei Sachen','markt','chris',['einkaufszettel','pfand'],130,356,1,{duo:1}),
 WG(11,'Morgen muss ich arbeiten','wohn','chris',[],300,360,1),
 WG(12,'Heißes Eisen','buero','chris',[],300,358,1),
 WG(13,'Miriam räumt auf','flur','lorenzo',[],520,358,-1),
 WG(14,'Einmal über die Straße','schlaf','chris',[],330,360,1,{duo:1}),
 WG(15,'Warten auf Dennis','wohn','lorenzo',[],480,362,-1,{leer:1,nacht:1}),
 WG(16,'Was Dennis hinterließ','wohn','chris',[],300,360,1,{duo:1,leer:1}));
const stapel=(l,k)=>{const f=F();f[k]=((f[k]??-1)+1)%l.length;return D(l[f[k]])};
const nachbar=()=>stapel([`krause: Ich sehe alles. Ich höre alles. Ich schreibe alles auf.
  ich: Und wer liest das?
  krause: Meine Schwester. Dienstags.`,`krause: Früher war hier Ruhe. Da wohnte in Ihrer Wohnung eine Schildkröte.
  ich: Nur eine Schildkröte?
  krause: Sie zahlte pünktlich.`],'kr');

Object.assign(RAEUME,{
haustuer:{musik:2,walk:[60,900,346,390],
 cast:S=>S.ch==8?[{id:'krause',x:690,y:350,dir:-1}]:S.ch==14?[{id:'krause',x:330,y:348,dir:1},{id:'miriam',x:730,y:350,dir:-1}].concat(S.f.sofaDa&&!S.f.l3?[{id:'lorenzos',x:500,y:364,dir:1},{id:'bolle',x:640,y:372,dir:1},{id:'kruemel',x:700,y:380,dir:1}]:[]):S.ch==16&&!S.f.krweg?[{id:'krause',x:640,y:346,dir:-1}]:[],
 async enter(){const f=F(),c=S_().ch;
  if(c==8&&!f.i1){f.i1=1;await card(8);await D(`lorenzo: Da wären wir. Mein neues Zuhause!
    lorenzo: Ich habe nur das Nötigste dabei. Und das Unnötigste. Vor allem das Unnötigste.
    lorenzo: Corinna wohnt jetzt woanders. Chris sagt, es lag NICHT an mir. Er hat es dreimal gesagt.
    krause: Sperrmüll ist erst am Donnerstag!
    lorenzo: Das ist kein Sperrmüll. Das ist mein LEBEN!
    krause: Donnerstag.`)}
  if(c==16&&!f.i2){f.i2=1;await D(`chris: Der Container! Endlich.
    lorenzo: Warum sitzt Herr Krause daneben auf einem Klappstuhl?
    krause: Ich prüfe, ob richtig getrennt wird. Ich bin der TÜV des Mülls.`)}},
 hs:[
  {id:'altetuer',n:'Haustür',r:[112,150,82,150],at:[156,350],d:'use',exit:1,look:'Hausnummer 7. Vier Stockwerke, kein Aufzug, viele Meinungen.',use:()=>RAEUME.haustuer.rein(),items:{wschluessel:()=>RAEUME.haustuer.rein()}},
  {id:'neuetuer',n:'Haus gegenüber',r:[792,150,82,150],at:[800,352],dir:1,d:'use',exit:1,look:S=>S.ch>=14?'Unsere neue Wohnung. Mit Aufzug! Er ist kaputt, aber er ist DA.':'Das Haus gegenüber. Schicke Fenster. Da müsste man wohnen.',use:()=>RAEUME.haustuer.drueben()},
  {id:'ampel',n:'Fußgängerampel',r:[548,120,44,176],at:[540,352],dir:1,d:'use',look:S=>S.f.gruen?'Grün! Ich hätte nicht gedacht, dass ich das noch erlebe.':'Rot. Seit ich denken kann.',
   async use(){const f=F();if(f.gruen)return D(`ich: Grün. Bloß nicht mehr anfassen.`);sfx('tasten');await D(`ich: "Bitte warten."`);if(S_().ch!=14)return D(`ich: Ich warte jetzt schon so lange, dass der Knopf warm ist.`);await card(0,'Elf Minuten später');f.gruen=1;redraw();sfx('ding');await D(`lorenzo: GRÜN! Lauf, Chris! Das hält nur vier Sekunden!
     chris: Wir haben noch gar nichts in der Hand.
     krause: Ich schalte sie Ihnen auf Dauergrün. Ich habe einen Schlüssel. Fragen Sie nicht.`)}},
  {id:'baum',n:'Baum',r:[296,96,130,204],at:[370,352],d:'look',look:S=>S.ch==8&&S.f.wurf&&!S.f.auf?'Oben im Geäst glänzt der Schlüssel. Der Baum gibt ihn nicht freiwillig her.':'Ein Baum. Er steht hier und tut nichts. Ein Vorbild.',take:'Zu hoch. Und ich klettere nur auf Sofas.',use:'Ich schüttle ihn. Er schüttelt mich zurück.',
   items:{regenschirm:async()=>{const f=F();if(!f.wurf||f.schl)return D(`ich: Ich habe nichts gegen diesen Baum. Noch nicht.`);f.schl=1;sfx('stempel');await wait(300);sfx('kasse');give('wschluessel');redraw();await D(`ich: Stochern ... angeln ... und ... HAB IHN!
      krause: Das ist Baumfrevel!
      ich: Das ist Ernte.`)}}},
  ...wenn(8,[
   {id:'klingel',n:'Klingelschild',r:[204,186,34,60],at:[210,350],dir:-1,d:'use',look:'Vier Klingeln. "Krause", "Krause (privat)", "Chris" und "Bitte nicht klingeln".',
    async use(){const f=F();sfx('ring');if(f.wurf)return D(`gegen: Lorenzo, der Schlüssel hängt im BAUM! Ich bin am KOCHEN!`,{gegen:'Chris (Sprechanlage)'});f.wurf=1;await D(`gegen: Ja?
      ich: Ich bin's! Dein neuer Mitbewohner!
      gegen: Lorenzo! Der Türöffner ist kaputt. Ich werfe dir den Schlüssel runter!
      ich: Kannst du denn werfen?
      gegen: Ich spiele Dart!`,{gegen:'Chris (Sprechanlage)'});await wait(500);sfx('plopp');redraw();await D(`ich: ... Er hat den Baum getroffen.
      krause: Hundertachtzig.`)}},
   {id:'haufen',n:'Lorenzos Gepäck',if:S=>!S.f.haufen,r:[430,214,112,96],at:[440,356],dir:1,d:'look',look:'Mein ganzer Besitz: ein Regenschirm, ein Kaktus, eine Spielkonsole und ein Karton, auf dem "WICHTIG" steht.',use:()=>RAEUME.haustuer.packen(),take:()=>RAEUME.haustuer.packen(),open:'Im Karton ist etwas sehr Wichtiges. Ich weiß nur nicht mehr, was.'},
   {a:'krause',at:[620,358],dir:1,d:'talk',look:'Herr Krause, der Nachbar von unten. Er wohnt eigentlich am Fenster.',items:{regenschirm:()=>D(`krause: Es regnet nicht. Das habe ich heute schon dreimal notiert.`)},
    async talk(){for(;;){const a=await choose([['Ich ziehe hier ein!',0],['Können Sie mir beim Tragen helfen?',1],['Ist das hier eine ruhige Gegend?',2],['Schönen Tag noch!',3]]);
     if(a==0)await D(`krause: Zu Chris? Der ist ordentlich. Der grüßt. Was sagt er denn dazu?
       lorenzo: Er hat gesagt: "Von mir aus, für ein paar Wochen." Beim letzten Mal waren es ZWEI NÄCHTE. Ich steigere mich.
       krause: Das hat meine Frau 1974 auch gesagt.`);
     if(a==1)await D(`krause: Ich habe Rücken. Und Knie. Und Prinzipien.`);
     if(a==2)await D(`krause: Bis eben.`);
     if(a==3)return D(`krause: Das entscheide ich.`)}}}]),
  ...wenn(14,[
   {a:'krause',at:[410,360],dir:-1,d:'talk',look:'Herr Krause genießt unseren Umzug. Er hat einen Thermobecher dabei.',talk:()=>RAEUME.haustuer.brett(),items:{schraube:()=>D(`krause: Eine übrig? Dann fällt der Schrank am dritten Tag um. Ich notiere das.`)}},
   {a:'miriam',at:[660,360],dir:1,d:'talk',look:'Miriam mit der Liste. Die Liste hat eine Unterliste.',talk:()=>RAEUME.haustuer.miriam()},
   {id:'brett',n:'Rollbrett',if:S=>!S.f.brett,r:[250,296,62,26],at:[316,360],dir:-1,d:'take',look:'Ein Rollbrett. Es gehört Herrn Krause. Er hat es mit Namen, Adresse und Blutgruppe beschriftet.',take:()=>RAEUME.haustuer.brett(),use:()=>RAEUME.haustuer.brett()}]),
  ...wenn(16,[
   {id:'container',n:'Container',r:[410,214,176,94],at:[430,356],dir:1,d:'look',look:S=>'Ein Container. Groß genug für Dennis\' Vergangenheit.',use:()=>RAEUME.haustuer.wegwerfen(),open:'Er ist oben offen. Wie Lorenzo beim Reden.',items:{muellsack:()=>RAEUME.haustuer.wegwerfen(),becken:()=>RAEUME.haustuer.wegwerfen(),hantel:()=>RAEUME.haustuer.wegwerfen()}},
   {a:'krause',at:[560,358],dir:1,d:'talk',look:'Herr Krause bewacht den Container wie einen Goldschatz.',talk:()=>RAEUME.haustuer.krause16()}]),
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Mein Mitbewohner. Schweres Gepäck, leichter Sinn.',talk:()=>RAEUME.wohn.plausch()}
 ],
 async packen(){const f=F();if(!f.schirm){f.schirm=1;sfx('plopp');give('regenschirm');return D(`ich: Erst mal nur den Regenschirm. Der Rest braucht eine offene Tür.`)}
  if(!f.auf)return D(`ich: Ich nehme das doch nicht zweimal in die Hand! Erst die Tür aufschließen.`);
  f.haufen=1;sfx('plopp');give('karton');give('kaktus');give('konsole');redraw();await D(`ich: Karton unter den Arm, Kaktus unter den anderen ... AU ... Konsole zwischen die Zähne ...
   krause: Donnerstag wäre es umsonst gewesen.`)},
 async rein(){const f=F(),c=S_().ch;
  if(c==8){if(!f.auf){if(!has('wschluessel'))return D(`ich: Zu. Und der Türöffner summt nicht mal. Ich klingle besser.`);f.auf=1;sfx('tasten');await D(`ich: Schlüssel rein, drehen ... offen! Jetzt noch mein Leben hochtragen.`);return}
   if(!f.haufen)return D(`ich: Ohne mein Gepäck? Herr Krause schaut es schon so komisch an.`);return go('flur',90,356,1)}
  if(c==15&&!f.hinweg)f.hinweg=1;return go('flur',90,356,1)},
 async drueben(){const f=F(),c=S_().ch;if(c==14)return RAEUME.haustuer.ueber();if(c==15)return D(`ich: Zurück ins Bett? Schön wär's. Lorenzo braucht mich.`);if(c==16)return D(`ich: Drüben ist es ordentlich. Und Miriam will, dass das so bleibt. Erst hier fertig werden.`);return D(`ich: Ich wohne jetzt gegenüber. Aus dieser Richtung gesehen.`)},
 async miriam(){return stapel([`miriam: Matratze, Schrank, Sofa. In dieser Reihenfolge. Es gibt einen Plan.
   lorenzo: Ich hatte auch mal einen Plan.
   miriam: Und wo ist der jetzt?
   lorenzo: Auf dem Sofa.`,`chris: Warum nehmen wir eigentlich keinen Umzugswagen?
   miriam: Für VIERZIG METER?
   lorenzo: Ich hätte gern abgestimmt.`,`miriam: Die Hunde warten schon oben. Bolle bewacht das Bett, das noch nicht da ist.`],'mi')},
 async brett(){const f=F();if(f.brett)return nachbar();if(!f.l1)return D(`krause: Finger weg vom Rollbrett! Das ist kein Spielzeug. Das ist ein FAHRZEUG.`);
  await D(`chris: Herr Krause, dürfen wir Ihr Rollbrett leihen?
   krause: Was bekomme ich dafür?`);
  for(;;){const a=await choose([['Unsere ewige Dankbarkeit.',0],['Lorenzo zieht hier endgültig aus.',1],['Einen Kaktus.',2],['Ich überlege noch.',3]]);
   if(a==0)await D(`krause: Davon habe ich schon einen ganzen Keller.`);
   if(a==2)await D(`lorenzo: NICHT HERBERT!`);
   if(a==3)return;
   if(a==1){f.brett=1;await D(`krause: ... Endgültig?
      chris: Bis auf eine Nacht. Aber das weiß noch keiner.
      krause: Nehmen Sie das Brett. Nehmen Sie auch die Gurte. Nehmen Sie, was Sie WOLLEN!`);give('rollbrett');redraw();return}}},
 async ueber(){const f=F();
  const was=has('matratze')?1:has('schrankteile')?2:f.sofaDa&&!f.l3?3:0;
  if(!was)return D(f.l2?`miriam: Fehlt noch das Sofa!`:f.l1?`miriam: Fehlt noch der Kleiderschrank! Und das Sofa!`:`miriam: Mit leeren Händen? Zurück! Matratze, Schrank, Sofa!`);
  if(!f.gruen)return D(`miriam: Bei ROT? Vor den HUNDEN?
    chris: Ist ja gut. Ich drücke den Knopf.`);
  if(was==2&&!has('rollbrett'))return D(`lorenzo: Mein Rücken hat gerade gekündigt. Schriftlich.
    chris: Vierzig Meter mit einem Schrank auf dem Arm? Wir brauchen Rollen.`);
  if(was==1){f.l1=1;drop('matratze');await D(`lorenzo: Warte ... da kommt Wind ...
     chris: Halt sie fest!
     lorenzo: Ich halte sie nicht! Sie hält MICH! ICH FLIEEEGE!`);await wait(500);sfx('auto');await D(`krause: Zwei Meter vierzig. Landung unsauber.
     miriam: Die Matratze ist da. Lorenzo auch. In dieser Reihenfolge wichtig.`)}
  if(was==2){f.l2=1;drop('schrankteile');sfx('zug');await D(`chris: Vorsichtig schieben ... vorsichtig ...
     lorenzo: Chris? Hat das Ding eine Bremse?
     chris: Du BIST die Bremse!
     lorenzo: AAAAAAAH!`);sfx('stempel');await wait(400);await D(`miriam: Der Schrank ist jetzt oben. Wie hat er das ohne Aufzug geschafft?
     lorenzo: Schwung.`)}
  if(was==3){f.l3=1;await D(`chris: Letzte Fuhre! Bolle, Krümel ... ZIEHT!
     bolle: WUFF!`,{bolle:'Bolle'});sfx('zug');await D(`lorenzo: Ich fahre SOFA! Auf der STRASSE! Mit HUNDEN! Das ist der beste Tag meines Lebens!
     krause: Fahrzeug ohne Kennzeichen. Fahrer im Schlafanzug. Ich brauche ein neues Notizbuch.
     miriam: Alles da! Wir wohnen jetzt offiziell hier!
     chris: Und die alte Wohnung?
     miriam: Übernimmt ein gewisser Dennis. Er zahlt pünktlich, sagt er.`);await wait(600);await D(`lorenzo: Warum wird die Musik gerade so dramatisch?`);return ch(15)}
  redraw()},
 async krause16(){const f=F();if(!f.krause)f.krause=1;
  for(;;){const a=await choose([['Dürfen wir etwas in den Container werfen?',0],['Wollen Sie etwas davon behalten?',1],['Wir schauen uns noch um.',2]]);
   if(a==0)await D(`krause: Nur sortiert! Und ich entscheide, was sortiert ist!`);
   if(a==2)return;
   if(a==1){f.krweg=1;await D(`krause: Behalten? ICH?
      lorenzo: Da oben steht ein Heimtrainer. Kaum benutzt. Eigentlich gar nicht.
      krause: ... Ein Heimtrainer. Am FENSTER. Dann könnte ich Sport machen UND aufschreiben ...
      chris: Nehmen Sie ihn. Geschenk der alten Hausgemeinschaft.
      krause: Sie sind in Ordnung. Das notiere ich aber nicht.`);await walk('krause',150,352);remove('krause');return}}},
 async wegwerfen(){const f=F();if(!f.krweg)return D(`krause: HALT! Ist das Restmüll, Sperrmüll oder Beweismaterial?
    lorenzo: Ja.
    chris: So wird das nichts. Vielleicht kann man ihn mit etwas glücklich machen.`);
  let n=0;for(const [i,t] of [['muellsack',`chris: Tschüss, siebenundvierzig Pizzakartons!
     lorenzo: Einer hat gewinkt.`],['becken',`lorenzo: Mach es gut, Planschbecken. Wir hätten Freunde sein können.`],['hantel',`chris: Eins, zwei, UND ...`]])if(has(i)){drop(i);n++;f['w'+i]=1;sfx('stempel');await D(t)}
  if(!n)return D(`ich: Wir haben gerade nichts zum Wegwerfen in der Hand. Außer unserer Freizeit.`);
  if(f.wmuellsack&&f.wbecken&&f.whantel)await D(`chris: Das war der Rest! Jetzt nur noch die Wohnung vorzeigbar machen.`)}
},
flur:{musik:2,walk:[60,900,346,390],
 cast:S=>({8:[{id:'chris',x:470,y:350,dir:-1}],13:S.f.nacht?[{id:'bolle',x:430,y:356,dir:-1}]:[{id:'miriam',x:330,y:348,dir:1},{id:'bolle',x:610,y:354,dir:-1}]}[S.ch]||[]),
 async enter(){const f=F(),c=S_().ch;
  if(c==8&&!f.i2){f.i2=1;await D(`chris: LORENZO! Willkommen zu Hause!
    lorenzo: CHRIS! Ich habe nur das Nötigste mitgebracht!
    chris: Ist das ein KAKTUS?
    lorenzo: Das ist Herbert.
    chris: Du wohnst im Wohnzimmer. Rechts durch. Such dir für alles einen Platz. Und bitte nicht auf dem Boden!`)}
  if(c==12&&!f.i2){f.i2=1;await D(`chris: So. Zu Hause. Tee, Bett, Ruhe. *hust*
    chris: ... Moment. Ich höre keine Spülmaschine.
    chris: Und warum riecht es hier nach verbranntem Wohnzimmer?!`)}
  if(c==13&&!f.i1){f.i1=1;await card(13);sfx('ring');await D(`miriam: Hallo, ihr zwei! Ich bin da! Für immer!
    lorenzo: Für IMMER immer?
    bolle: WUFF!
    miriam: Das ist Bolle. Der andere liegt schon auf deinem Sofa. Er heißt Krümel.
    lorenzo: Auf MEINEM Sofa? Das ist mein Bett. Und mein Büro.
    miriam: Ab heute gibt es hier Regeln, Lorenzo. Schuhe ins Regal, Wäsche sortiert, Hund vom Sofa. DANN gibt es Abendessen.
    lorenzo: Chris? Hast du das gewusst?
    gegen: Ich falte gerade HANDTÜCHER, Lorenzo. Frag nicht!`,{gegen:'Chris (aus dem Schlafzimmer)'})}
 },
 hs:[
  {id:'raus',n:'Wohnungstür',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,look:'Die Wohnungstür. Von innen betrachtet die schönste Seite.',use:()=>RAEUME.flur.raus()},
  {id:'tkueche',n:'Zur Küche',r:[186,86,96,206],at:[236,350],d:'use',exit:1,use:()=>go('kueche',100,354,1)},
  {id:'tschlaf',n:'Zum Schlafzimmer',r:[326,86,96,206],at:[376,350],d:'use',exit:1,use:()=>RAEUME.flur.schlaf(),items:{oel:()=>RAEUME.flur.oel()}},
  {id:'kammer',n:'Besenkammer',r:[566,92,90,200],at:[612,352],d:'open',look:'Die Besenkammer. Hier verschwinden Dinge. Und manchmal Lorenzo.',open:()=>RAEUME.flur.kammer(),use:()=>RAEUME.flur.kammer(),take:()=>RAEUME.flur.kammer(),items:{karton:()=>RAEUME.flur.kammer()}},
  {id:'sicherung',n:'Sicherungskasten',r:[698,110,56,66],at:[720,350],d:'look',look:'Der Sicherungskasten. "Wohnzimmer", "Küche", "Rest". Die Macht über das Licht!',use:()=>RAEUME.flur.strom(),open:()=>RAEUME.flur.strom()},
  {id:'router',n:'Router',r:[470,122,62,40],at:[500,352],d:'look',look:()=>{F().wlan=1;return D(`ich: Der Router. Auf dem Aufkleber steht das Passwort: "Chris_ist_der_Beste_1".`)}},
  {id:'garderobe',n:'Garderobe',r:[442,172,110,124],at:[500,352],d:'look',look:S=>S.ch==13?(S.f.schuhe?'Alle Schuhe stehen paarweise. Es sieht aus wie bei Erwachsenen.':'Ein Schuhregal! Es war die ganze Zeit da, unter den Schuhen.'):'Jacken, Schuhe und ein Schal, der niemandem gehört.',items:{schuh:()=>RAEUME.flur.schuhe()},use:()=>S_().ch==14?RAEUME.flur.leinen():S_().ch==13?RAEUME.flur.schuhe():D(`ich: Meine Jacke hängt da gut. Endlich hat eine von uns Halt.`),take:()=>S_().ch==14?RAEUME.flur.leinen():D(`ich: Brauche ich gerade nicht. Es ist warm genug für schlechte Entscheidungen.`)},
  {id:'twohn',n:'Zum Wohnzimmer',r:[812,54,118,250],at:[868,354],dir:1,d:'use',exit:1,use:()=>go('wohn',90,356,1)},
  ...wenn(8,[{a:'chris',at:[400,358],dir:1,d:'talk',look:'Chris. Mein bester Freund. Seit heute auch mein Vermieter, irgendwie.',async talk(){for(;;){const a=await choose([['Wie lange darf ich bleiben?',0],['Was gibt es zu essen?',1],['Wo kommt mein Zeug hin?',2],['Ich richte mich ein.',3]]);
    if(a==0)await D(`chris: Ein paar Wochen. Bis du was Eigenes hast.
      lorenzo: Was heißt "ein paar"?
      chris: Mehr als zwei. Weniger als alle.`);
    if(a==1)await D(`chris: Nudeln. Mit Soße.
      lorenzo: Welche Soße?
      chris: Nudelwasser.`);
    if(a==2)await D(`chris: Kaktus ans Licht, Konsole an den Fernseher. Und der Karton ... was ist da eigentlich drin?
      lorenzo: Etwas Wichtiges.
      chris: Dann in die Besenkammer. Da liegt alles Wichtige.`);
    if(a==3)return D(`chris: Mein Haus ist dein Haus. Meine Zahnbürste nicht.`)}},items:{kaktus:()=>D(`chris: Nicht mir! Ans FENSTER! AU!`),karton:()=>D(`chris: Was klappert da drin?
      lorenzo: Meine Vergangenheit.`)}}]),
  ...wenn(13,[{a:'miriam',if:S=>!S.f.nacht,at:[410,358],dir:-1,d:'talk',look:'Miriam. Sie hat die Lage im Blick. Und die Lage hat Angst.',talk:()=>RAEUME.flur.miriam(),items:{schuh:()=>D(`miriam: Nicht mir. Ins REGAL.`),leckerli:()=>D(`miriam: Die sind für die Hunde, Lorenzo. Leg das zurück. Du kaust ja schon.`)}},
   {a:'bolle',at:[520,362],dir:1,d:'talk',look:S=>S.f.schuhda||S.f.nacht?'Bolle. Er heult gern mit. Bei allem.':'Bolle. Er hat meinen linken Schuh im Maul und Liebe in den Augen.',talk:()=>D(`lorenzo: Gibst du mir den Schuh? Bitte?
      bolle: Wmpf.
      lorenzo: Das war ein Nein mit Schuh im Mund.`),take:()=>D(`ich: Ich ziehe ... er zieht ... er gewinnt.`),items:{leckerli:async()=>{const f=F();if(f.schuhda)return D(`bolle: WUFF!
        ich: Du hattest schon eins. Ich auch.`);f.schuhda=1;drop('leckerli');sfx('plopp');give('schuh');await D(`bolle: WUFF! *schmatz*
        ich: Mein Schuh! Er ist jetzt ein Sommerschuh. Mit Belüftung.`)}}}])
  ,{a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Mein Mitbewohner. Schweres Gepäck, leichter Sinn.',talk:()=>RAEUME.wohn.plausch()}
 ],
 async raus(){const f=F(),c=S_().ch;
  if(c==8)return D(`ich: Raus? Ich bin doch gerade erst reingekommen. Nach nur einem Baum.`);
  if(c==9)return D(`ich: Draußen ist Wetter. Drinnen ist Level neunundneunzig.`);
  if(c==11)return D(f.muede?`ich: Bei Rafa schlafen? Der schnarcht wie ein Laubbläser. Nein.`:`ich: Ich kann doch nicht vor meinen eigenen Gästen fliehen. Noch nicht.`);
  if(c==12)return D(`ich: Zurück ins Büro? Eher bügle ich.`);
  if(c==13)return D(`ich: Flucht? Miriam hat die Schuhe gezählt.`);
  if(c==15&&S_().ctrl=='lorenzo')return D(`ich: Ich bleibe hier, bis Dennis kommt. Ich habe es Chris versprochen. Und ich habe den Rückweg vergessen.`);
  if(c==15)return D(`ich: Erst die Sache hier klären.`);
  if(c==14&&f.sofaDa&&!f.l3)await D(`lorenzo: Links ... rechts ... SCHRÄG! Sofas sind immer schräg!`);
  return go('haustuer',156,352,1)},
 async schlaf(){const f=F(),c=S_().ch;
  if(c==8)return D(`chris: Das ist MEIN Zimmer. Da drin gilt mein Recht.`);
  if(c==13)return D(f.nacht?`ich: Da gehe ich NICHT rein. Es gibt Dinge, die man nicht mehr ungesehen machen kann.`:`gegen: Nicht reinkommen! Ich habe hier ein SYSTEM!`,{gegen:'Chris (aus dem Schlafzimmer)'});
  if(c>=15)return D(`ich: Leer. Nur ein Abdruck im Teppich, wo das Bett stand. Und ein paar Erinnerungen, die Lorenzo nie hören wollte.`);
  return go('schlaf',100,356,1)},
 async kammer(){const f=F(),c=S_().ch;
  if(c==8){if(f.kammer)return D(`ich: Nein. Ich habe dem Bügelbrett einmal in die Augen gesehen. Das reicht.`);f.kammer=1;sfx('stempel');await D(`ich: Ich mache nur kurz auf und ...`);sfx('alarm');await D(`ich: AAAH! Bügelbrett! Staubsauger! ZELT!
     chris: Ach ja. Die ist voll.
     ich: Und wohin jetzt mit dem Karton?
     chris: Keine Ahnung. Mir fehlt übrigens immer noch ein Couchtisch.`);return}
  if(c==9){if(has('sauger')||f.saug)return D(`ich: Der Rest da drin will mich umbringen.`);if(!f.a1)return D(`ich: Da drin wohnt der Staubsauger. Wir haben uns gestritten.`);sfx('plopp');give('sauger');return D(`ich: Komm raus, du Rüsseltier. Heute darfst du laut sein.`)}
  if(c==11){if(f.chips||has('chips'))return D(`ich: Mehr Verstecke will ich gar nicht kennen.`);sfx('plopp');give('chips');return D(`ich: Hinter dem Zelt ... Lorenzos geheimer Chipsvorrat! Mit Zettel: "Gehört Chris nicht."`)}
  if(c==13){if(!f.nacht)return D(`ich: Miriam hat sie aufgeräumt. Man kann jetzt darin STEHEN. Unheimlich.`);return RAEUME.wohn.kammerschlaf()}
  if(c==14){if(has('gurt')||f.gurt)return D(`ich: Leer. Zum ersten Mal seit dem Einzug.`);sfx('plopp');give('gurt');return D(`ich: Ein Spanngurt! Genau das Richtige für alles, was schlabbert.
     lorenzo: Warum schaust du mich an?`)}
  if(c==16){if(!has('saecke')&&!f.saecke){f.saecke=1;sfx('plopp');give('saecke');give('zahnpasta');return D(`ich: Müllsäcke! Und eine Tube Zahnpasta. Dennis hatte sie noch nicht aufgemacht.
     lorenzo: Das erklärt so einiges.`)}return D(`ich: Leer. Diesmal wirklich. Ich habe ein Echo gehört.`)}
  return D(`ich: Da drin liegt alles, was wichtig ist. Also nichts, was ich jetzt brauche.`)},
 async strom(){const f=F(),c=S_().ch;
  if(c==11&&f.laut1&&!f.strom){f.strom=1;sfx('stempel');await D(`ich: "Wohnzimmer" ... KLICK.
     gegen: HEY! DIE MUSIK! DAS LICHT!
     ich: Stromausfall! Ganz schlimm! Kann man nichts machen! Gute Nacht!`,{gegen:'Stimmen aus dem Wohnzimmer'});return}
  if(c==9)return D(`ich: Den Strom abstellen? Da hängt meine KONSOLE dran!`);
  return D(`ich: Lieber nicht. Beim letzten Mal habe ich den Kühlschrank vom Nachbarn erwischt.`)},
 async miriam(){const f=F();for(;;){const a=await choose([['Was muss ich noch machen?',0],['Wie bekomme ich den Hund vom Sofa?',1],['Darf ich wenigstens abends zocken?',2],['Jawohl, Chefin.',3]]);
   if(a==0)await D(!f.schuhe?`miriam: Die Schuhe. Bolle hat sich einen davon ausgeliehen. Er nimmt nur Tauschgeschäfte an.`:!f.waesche?`miriam: Die Wäsche. Der Korb steht in der Küche. Schau vorher auf die Etiketten!`:`miriam: Krümel vom Sofa. Mit STIMME, Lorenzo. Nicht mit Diskussion.`);
   if(a==1){f.kommando=1;await D(`miriam: Er hört nur auf ein einziges Wort. "Körbchen!" Kurz, freundlich, bestimmt.
     lorenzo: Und wenn ich "Bitte, bitte" sage?
     miriam: Dann gehört ihm auch das Kissen.`)}
   if(a==2)await D(`miriam: Eine Stunde. Nach dem Abwasch.
     lorenzo: Hundestunden oder Menschenstunden?`);
   if(a==3)return D(`miriam: Er lernt schnell. Schneller als Chris.`)}},
 async schuhe(){const f=F();if(f.schuhe)return D(`ich: Ich fasse das nicht mehr an. Es ist zu schön.`);if(!has('schuh'))return D(`ich: Elf Schuhe. Das ist entweder ein Rätsel oder ein Hund.
     ich: Bolle hat den zwölften.`);drop('schuh');f.schuhe=1;sfx('ding');redraw();await D(`ich: Paarweise. Spitze nach vorn. Wer BIN ich?`);return RAEUME.wohn.fertig13()},
 async leinen(){const f=F();if(has('leinen')||f.sofaDa)return D(`ich: Leer. Nur der Schal hängt noch da. Er bleibt bei der Wohnung.`);if(!f.l2)return D(`ich: Zwei Hundeleinen. Wir gehen aber nicht Gassi, wir ziehen um. Noch.`);sfx('plopp');give('leinen');await D(`ich: Zwei Hundeleinen. Geprüft bis zwei Hunde.`)},
 async oel(){const f=F();if(!f.nacht||f.geoelt)return D(`ich: Ich öle nichts, was mich nicht darum bittet.`);f.geoelt=1;drop('oel');await D(`ich: Ich schiebe das Öl unter der Tür durch. Für das BETT! Das BETT quietscht!`);await wait(500);await D(`gegen: Oh! DANKE, Lorenzo!
   ich: Bitte sagt mir NICHT, wofür ihr es benutzt.`,{gegen:'Stimmen aus dem Schlafzimmer'})}
},
wohn:{musik:3,walk:[60,900,346,390],
 cast:S=>{const f=S.f;switch(S.ch){
  case 11:return f.schlafen?[]:[{id:'fabi',x:250,y:350,dir:1},{id:'florentin',x:520,y:346,dir:-1},{id:'phil',x:640,y:352,dir:-1},{id:'lorenzo',x:400,y:344,dir:1}];
  case 12:return [{id:'lorenzob',x:440,y:366,dir:1}];
  case 13:return f.nacht||f.sofa?[]:[{id:'kruemel',x:545,y:296,dir:-1}];
  case 14:return f.sofaDa?[]:[{id:'lorenzos',x:560,y:344,dir:-1}].slice(S.f.duo?1:0);
  case 15:return S.ctrl=='chris'?[{id:'lorenzo',x:560,y:352,dir:1},{id:'dennis',x:700,y:350,dir:-1}].concat(f.geklaert?[]:[{id:'polizistin',x:630,y:344,dir:-1}]).filter(a=>a.id!='dennis'||!f.geklaert):[];
  default:return []}},
 async enter(){const f=F(),c=S_().ch;
  if(c==9&&!f.i1){f.i1=1;await card(9);put('chris',300,352,1);await D(`chris: So, ich muss zur Arbeit. Hier ist die Liste für heute.
     lorenzo: Eine LISTE?
     chris: Staubsaugen. Abwaschen. Eine Bewerbung schreiben. EINE.
     lorenzo: Und danach?
     chris: Danach hast du einen Job, Lorenzo.
     lorenzo: So schnell geht das?`);await walk('chris',70,354);remove('chris');await wait(400);await D(`lorenzo: Staubsaugen. Abwaschen. Bewerben. Alles sehr wichtig.
     lorenzo: Aber der Endgegner wartet seit GESTERN. Es wäre unhöflich, ihn hängen zu lassen.`)}
  if(c==11&&!f.i1){f.i1=1;await card(11);await D(`fabi: CHRIS! Der Mann! Die Legende!
     chris: Fabi! Florentin! Phil! Schön, dass ihr da seid! Aber nur bis zehn, ich muss morgen arbeiten.
     florentin: Klar. Bis zehn.
     phil: Zehn UHR oder zehn BIER?
     lorenzo: Beides liegt nah beieinander!`)}
  if(c==11&&f.muede&&f.i1&&!f.strom&&f.laut1&&!f.i3){f.i3=1;await D(`chris: LEUTE! Es ist halb zwölf!
     fabi: Dann haben wir ja noch dreißig Minuten bis heute!`)}
  if(c==12&&!f.i3){f.i3=1;await D(`chris: LORENZO?!
     lorenzob: Chrisss! Du bisss ja schon da! Isch bügel!
     chris: Du sitzt auf dem BODEN. Und das Bügeleisen steht HEISS auf dem PARKETT!
     lorenzob: Das issst Bodenbügeln. Das machen die in Skandinavien.
     chris: Und was hast du da in der HAND?
     lorenzob: Wein! Aber der geht nich auf. Ich habsss mit dem Korkenzieher versucht. Dann mit den Zähnen. Dann mit Zureden.`);await wait(700);await D(`chris: ... Das ist die Flasche von meinem GROSSVATER.
     lorenzob: Der hat einen guten Geschmack!
     chris: Er hat sie 1961 im KELLER VERGRABEN! Sie hat zwei UMZÜGE und meine TANTE überlebt!
     chris: Ganz ruhig, Chris. Erst das Feuer. Dann der Wein. Dann der Mord.`)}
  if(c==15&&S_().ctrl=='lorenzo'&&!f.i1){f.i1=1;await card(15);await D(`lorenzo: So. Chris und Miriam schlafen drüben in der neuen Wohnung. Und ich halte hier die Stellung.
     lorenzo: Dennis zahlt seit drei Monaten keine Miete. Heute Nacht holt er sein Zeug. Und ich hole mir den SCHLÜSSEL.
     lorenzo: Seinen Laptop haben wir schon. Als Pfand. Der liegt drüben bei Chris.
     lorenzo: Jetzt nur noch wach bleiben. Wie schwer kann das ... *gähn*`)}
  if(c==16&&!f.i1){f.i1=1;await card(16);await D(`chris: Ach du meine Güte.
     lorenzo: Dennis hat ALLES dagelassen.
     chris: Pizzakartons, eine Hantelbank, ein aufgeblasenes PLANSCHBECKEN ... im vierten Stock!
     lorenzo: Ich fange an, ihn zu mögen.
     chris: Alles muss raus. Unten steht ein Container. Und um sechs ist Übergabe.`)}
  if(c==16&&f.i1)await RAEUME.wohn.fertig16();
  if(c==14&&f.l2&&!f.i5&&f.duo){f.i5=1;f.duo=0;await D(`lorenzo: Das Sofa ... mein Sofa ... ich muss mich kurz verabschieden.`);remove('lorenzo');put('lorenzos',560,344,-1);await D(`lorenzos: Ich stehe hier nicht mehr auf. Ich ziehe MIT dem Sofa um.
     chris: Lorenzo. Das sind hundertvierzig Kilo.
     lorenzos: Das ist LIEBE.`)}
  if(c==15&&S_().ctrl=='chris'&&!f.i6){f.i6=1;await D(`polizistin: Sie sind der Herr mit dem Laptop?
     chris: Ich bin der Herr mit dem Schlafmangel. Was ist passiert?
     lorenzo: Er wollte mich schubsen. Da bin ich ausgerutscht. Mit der Hand. In sein Gesicht.
     dennis: Er hat mir eine GELANGT!
     lorenzo: Eine! Es war EINE! Und du hast angefangen!
     polizistin: Beide setzen. Hier gibt es keine Stühle? Dann beide stehen.`)}},
 hs:[
  {id:'zurueck',n:'Zum Flur',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:()=>go('flur',860,356,-1)},
  {id:'fenster',n:'Balkonfenster',r:[694,76,102,212],at:[720,352],dir:1,d:'look',look:S=>S.f.nacht?'Draußen schläft die Stadt. Nur die Ampel ist noch wach. Rot natürlich.':'Der Balkon. Zwei Quadratmeter Freiheit mit Blick auf Herrn Krause.',use:()=>RAEUME.wohn.balkon(),open:()=>RAEUME.wohn.balkon(),items:{kaktus:async()=>{drop('kaktus');F().p1=1;sfx('plopp');redraw();await D(`ich: So, Herbert. Sonne, Aussicht, und unten schreibt jemand mit.`);return RAEUME.wohn.fertig8()},konsole:'Die Konsole braucht Strom, kein Licht. Wie ich.',hantel:'Aus dem vierten Stock? Herr Krause steht da unten. ... Nein. NEIN.'}},
  {id:'tv',n:'Fernseher',if:S=>!S.f.leer&&!(S.ch==14&&S.f.l2),r:[176,166,136,88],at:[250,352],d:'look',look:S=>S.ch==9?'"LEVEL 99. DER ENDGEGNER WARTET." Er tippt schon mit dem Fuß.':'Der Fernseher. Er hat uns alle großgezogen.',use:()=>S_().ch==9?RAEUME.wohn.zocken():D(`ich: Jetzt nicht. Es läuft sowieso nur Wetter.`),
   items:{konsole:async()=>{drop('konsole');F().p2=1;sfx('ding');redraw();await D(`ich: Anschließen ... und sie LEUCHTET. Zu Hause ist da, wo der Stecker reinpasst.`);return RAEUME.wohn.fertig8()},kaktus:'Herbert schaut nicht fern. Er liest.',batterien:()=>RAEUME.wohn.batt()}},
  {id:'steckdose',n:'Steckdose',r:[356,246,34,36],at:[380,352],d:'look',look:S=>S.ch==12&&!S.f.aus?'Da steckt das Bügeleisen drin. Noch.':'Eine Steckdose. Sie schaut mich erschrocken an.',use:()=>RAEUME.wohn.stecker(),take:()=>RAEUME.wohn.stecker(),items:{sauger:()=>RAEUME.wohn.saugen()}},
  {id:'sofa',n:'Sofa',if:S=>!S.f.leer&&!S.f.sofaDa,r:[436,206,226,112],at:[540,356],d:'use',look:S=>S.ch==9?'Das Sofa. Mein Arbeitsplatz.':'Das Sofa. Es hat die Form von Lorenzo angenommen.',use:()=>RAEUME.wohn.sofa(),take:()=>RAEUME.wohn.sofa()},
  ...wenn(8,[{id:'mitte',n:'Leere Stelle vor dem Sofa',if:S=>!S.f.p3,r:[330,322,180,44],at:[300,356],dir:1,d:'look',look:'Hier fehlt eindeutig ein Couchtisch. Etwas Eckiges. Etwas Wichtiges.',use:'Ich könnte mich hinknien und Couchtisch spielen. Aber dann kann ich nicht zocken.',
    items:{karton:async()=>{const f=F();if(!f.kammer)return D(`ich: Chris meinte, Wichtiges gehört in die Besenkammer. Ich probiere erst mal die.`);drop('karton');f.p3=1;sfx('stempel');redraw();await D(`ich: Karton hin, Füße hoch ... ein COUCHTISCH!
      ich: Ich wusste, dass da etwas Wichtiges drin ist. Es war ein Tisch!`);return RAEUME.wohn.fertig8()},kaktus:'Auf den Boden? Chris läuft nachts barfuß!',konsole:'Nicht auf den Boden! Hausregel eins. Von genau einer.'}}]),
  ...wenn(9,[{id:'telefonw',n:'Handy',r:[372,300,40,28],at:[400,360],d:'look',look:S=>S.f.ruf?'Es klingelt. Auf dem Display steht "CHRIS (Arbeit)". Das Foto schaut vorwurfsvoll.':'Mein Handy. Es liegt auf dem Karton und beobachtet mich.',use:()=>RAEUME.wohn.anruf9(),take:()=>RAEUME.wohn.anruf9(),talk:()=>RAEUME.wohn.anruf9()}]),
  ...wenn(11,[
   {a:'fabi',at:[320,360],dir:-1,d:'talk',look:'Fabi. Er hat die Playlist, die Boxen und kein Zeitgefühl.',talk:()=>RAEUME.wohn.gast('fabi'),items:{bierauf:()=>RAEUME.wohn.gib('fabi'),bierkasten:()=>D(`fabi: Zu! Das ist ja wie ein Geschenk mit Schloss!`),chips:()=>D(`fabi: Ich esse nichts Festes nach acht.`)}},
   {a:'florentin',at:[455,362],dir:1,d:'talk',look:'Florentin. Wenn er Hunger hat, singt er. Wenn er satt ist, auch.',talk:()=>RAEUME.wohn.gast('florentin'),items:{chips:()=>RAEUME.wohn.gib('florentin'),bierauf:()=>D(`florentin: Erst die Grundlage! CHIPS!`)}},
   {a:'phil',at:[710,362],dir:-1,d:'talk',look:'Phil. Er sucht seit einer Stunde nach WLAN. Und nach sich selbst.',talk:()=>RAEUME.wohn.gast('phil'),items:{bierauf:()=>D(`phil: Später. Ich habe NULL BALKEN, Chris!`),chips:()=>D(`phil: Damit bekomme ich fettige Finger auf dem Display.`)}},
   {a:'lorenzo',at:[340,364],dir:1,d:'talk',look:'Lorenzo. Gastgeber der Herzen. Mieter der Couch.',talk:()=>stapel([`chris: Musst du morgen nicht auch früh raus?
      lorenzo: Ich? Wofür?`,`lorenzo: Das ist der schönste Abend seit gestern!`,`chris: Kannst du sie nach Hause schicken?
      lorenzo: Chris. Sie SIND zu Hause. Emotional.`],'lo')}]),
  ...wenn(12,[
   {id:'eisen',n:S=>S.f.aus?'Bügeleisen (immer noch heiß)':'Heißes Bügeleisen',if:S=>!S.f.eisen,r:[534,326,70,40],at:[610,364],dir:-1,d:'look',look:'Es zischt. Das Parkett zischt zurück.',use:()=>RAEUME.wohn.eisen(),take:()=>RAEUME.wohn.eisen(),items:{topflappen:()=>RAEUME.wohn.eisen(1)}},
   {id:'fleck',n:'Brandfleck',if:S=>!!S.f.eisen,r:[534,340,70,26],at:[610,364],dir:-1,d:'look',look:'Ein Brandfleck in Form eines Bügeleisens. Wie ein Tatort, nur kleiner.',use:'Wegrubbeln? Das ist jetzt Teil der Wohnung. Und der Kaution.'},
   {a:'lorenzob',at:[340,362],dir:1,d:'talk',look:'Lorenzo sitzt im Schneidersitz auf dem Boden, umarmt Opas Flasche und ist sehr zufrieden mit sich.',talk:()=>RAEUME.wohn.suff(),take:()=>RAEUME.wohn.flasche(),items:{saft:()=>RAEUME.wohn.flasche(1),topflappen:()=>D(`lorenzob: Isss das ein Hut?`)}}]),
  ...wenn(13,[{a:'kruemel',at:[430,360],dir:1,d:'talk',look:'Krümel. Vierzig Zentimeter Hund auf zwei Metern Sofa. Er füllt es komplett aus.',take:'Er wird schwerer, wenn man ihn hochhebt. Das ist keine Physik, das ist Absicht.',talk:()=>RAEUME.wohn.kruemel(),items:{leckerli:()=>D(`kruemel: *schmatz*
      ich: Danke, dass du dich für Leckerli gar nicht bewegst.`)}}]),
  ...wenn(14,[{a:'lorenzos',at:[450,362],dir:1,d:'talk',look:'Lorenzo und das Sofa. Man sieht nicht mehr, wo der eine aufhört.',talk:()=>RAEUME.wohn.sofa(),take:()=>RAEUME.wohn.sofa(),items:{leinen:()=>RAEUME.wohn.sofa(1),gurt:()=>D(`lorenzos: Anschnallen? Vernünftig.`)}}]),
  ...wenn(15,[
   {id:'licht',n:'Lichtschalter',r:[136,186,30,40],at:[170,352],dir:-1,d:'use',look:'Ein Lichtschalter. An heißt: Lorenzo ist da. Aus heißt: Überraschung.',use:async()=>{const f=F();if(S_().ctrl=='chris')return D(`ich: Das Licht bleibt an. Ich will sehen, wer hier wen schubst.`);f.dunkel=f.dunkel?0:1;sfx('tasten');redraw();await D(f.dunkel?`ich: Aus. Dennis soll denken, hier ist keiner. Ich denke das auch gleich.`:`ich: An. Jetzt sieht jeder, dass ich hier lauere.`)}},
   {id:'stuhl',n:'Campingstuhl',r:[470,248,90,78],at:[450,358],dir:1,d:'use',look:'Ein Campingstuhl. Das letzte Möbelstück. Er hat einen Getränkehalter. Luxus.',take:'Der bleibt. Wenn ich ihn nehme, wohnt hier gar keiner mehr.',use:()=>S_().ctrl=='chris'?D(`ich: Sitzen? Dann schlafe ich ein. Und jemand anders zahlt den Schaden.`):RAEUME.wohn.warten()},
   {a:'polizistin',at:[570,362],dir:1,d:'talk',look:'Wachtmeisterin Blau. Sie hat heute schon drei Streits um Parkplätze und einen um einen Pudding geschlichtet.',talk:()=>RAEUME.wohn.schlichten(),items:{laptop:()=>RAEUME.wohn.schlichten()}},
   {a:'dennis',at:[770,362],dir:-1,d:'talk',look:'Dennis. Drei Monate Miete im Rückstand, aber eine sehr teure Mütze.',talk:()=>D(`dennis: Ich sage nichts ohne meinen Laptop!
      chris: Und ich sage nichts ohne meinen Schlaf.`),items:{laptop:()=>D(`polizistin: Moment! Das läuft über mich.`)}},
   {a:'lorenzo',if:S=>S.ctrl=='chris',at:[490,364],dir:1,d:'talk',look:'Lorenzo. Aufgewühlt, verstrubbelt, im Recht. Größtenteils.',talk:()=>D(F().geklaert?`lorenzo: Komm ans Fenster, Chris. Ich brauche Luft. Beziehungsweise das Gegenteil.`:`lorenzo: Ich habe VIER Stunden auf einem Campingstuhl gesessen, Chris. Mein Hintern hat ein Muster.
      chris: Hast du ihm wirklich eine verpasst?
      lorenzo: Meine Hand war müde und hat sich an ihm angelehnt.`)}]),
  ...wenn(16,[
   {id:'pizza',n:'Berg aus Pizzakartons',if:S=>!S.f.pizza,r:[176,190,130,130],at:[330,358],dir:-1,d:'look',look:'Siebenundvierzig Pizzakartons. Ganz unten beginnt die Jungsteinzeit.',use:()=>RAEUME.wohn.pizza(),take:()=>RAEUME.wohn.pizza(),open:'Da wohnt schon jemand drin. Ich habe Augen gesehen.',items:{saecke:()=>RAEUME.wohn.pizza()}},
   {id:'becken',n:'Planschbecken',if:S=>!S.f.becken,r:[350,270,190,66],at:[440,364],d:'look',look:'Ein Planschbecken. Aufgeblasen. Mit Palmenmuster und lauwarmem Rest.',use:()=>RAEUME.wohn.becken(),take:()=>RAEUME.wohn.becken(),items:{gabel:()=>RAEUME.wohn.becken(1)}},
   {id:'hantel',n:'Hantelbank',if:S=>!S.f.hantel,r:[560,232,124,92],at:[620,362],d:'look',look:'Eine Hantelbank. Der Preis klebt noch dran. Die Folie auch.',use:()=>RAEUME.wohn.hantel(),take:()=>RAEUME.wohn.hantel()},
   {id:'ordner',n:'Aktenordner',if:S=>!!S.f.pizza&&!S.f.ordner,r:[216,286,54,34],at:[290,362],dir:-1,d:'take',look:'Ein Ordner. Er lag unter den Kartons. Aufschrift: "Wichtig. Nie öffnen."',use:()=>RAEUME.wohn.ordner(),take:()=>RAEUME.wohn.ordner(),open:()=>RAEUME.wohn.ordner()},
   {id:'loch',n:S=>S.f.zu?'Frisch verputzte Stelle':'Loch in der Wand',r:[600,110,48,48],at:[620,352],d:'look',look:S=>S.f.zu?'Weiß, glatt und mit Pfefferminzaroma.':'Ein Loch in der Wand. Kopfhöhe. Größe: Ellenbogen. Oder Kaktus.',use:'Mein Finger passt rein. Jetzt passt er nicht mehr raus. ... Doch.',items:{zahnpasta:async()=>{drop('zahnpasta');F().zu=1;sfx('plopp');redraw();await D(`lorenzo: ZAHNPASTA? In die WAND?
       chris: Das ist deutsches Kulturgut. So wurden hier ganze Generationen von Kautionen gerettet.
       lorenzo: Und in sechs Monaten?
       chris: Hat die Wand keine Karies.`);return RAEUME.wohn.fertig16()}}}]),
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Mein Mitbewohner. Schweres Gepäck, leichter Sinn.',talk:()=>RAEUME.wohn.plausch()}
 ],
 plausch(){const c=S_().ch;return stapel(c==10?[`lorenzo: Brauchen wir ein Schlauchboot?
   chris: Wir wohnen im vierten Stock.
   lorenzo: Und wenn das Wasser SEHR hoch steigt?`,`lorenzo: Ich habe Hunger.
   chris: Du hast gerade gegessen.
   lorenzo: Das war Vergangenheits-Lorenzo.`]:c==14?[`lorenzo: Ich habe hier so viel erlebt. Vor allem Nachmittage.`,`chris: Du könntest auch etwas tragen.
   lorenzo: Ich trage Verantwortung. Für die Stimmung.`]:[`lorenzo: Dennis hatte ein Planschbecken, Chris. Wir hatten nie ein Planschbecken.`,`lorenzo: Hier stand das Sofa. Da habe ich meine besten Jahre verlegen.
   chris: Es waren acht Monate.`],'pl')},
 async balkon(){const f=F(),c=S_().ch;
  if(c==12){if(f.luft)return D(`ich: Offen. Der Rauch und ich atmen beide auf.`);f.luft=1;redraw();return D(`ich: Fenster auf! *hust* Raus mit dem Qualm!
    gegen: Ich habe das NOTIERT!`,{gegen:'Herr Krause (von unten)'})}
  if(c==15&&f.geklaert)return RAEUME.wohn.rauchen();
  if(c==11)return D(`ich: Frische Luft? Da draußen stehen Fabis Schuhe. Es gibt keine frische Luft.`);
  return D(`ich: Kurz lüften. ... Reicht.`)},
 /* 8 */
 async fertig8(){const f=F();if(!(f.p1&&f.p2&&f.p3))return;await wait(400);put('chris',90,354,1);await walk('chris',250,356);await D(`chris: Kaktus am Fenster, Konsole am Fernseher ... und WAS ist das?
   lorenzo: Unser neuer Couchtisch. Modell "Wichtig".
   chris: ... Der ist gar nicht schlecht.
   chris: Eine Sache noch. Der Mitbewohnervertrag. Nur drei Fragen.`);
  await D(`chris: Erstens: Wer macht den Abwasch?`);let a=await choose([['Der, der ihn sieht.',0],['Wir beide. Abwechselnd du.',1],['Abwasch? Ist das ein Fluss?',2]]);
  await D(a==0?`chris: Du hast gerade die Augen zugemacht.`:a==1?`chris: Ich notiere: "Beide".`:`chris: Wenn du nichts machst, wird es einer.`);
  await D(`chris: Zweitens: Was machst du, wenn ich morgens zur Arbeit muss?`);a=await choose([['Ich winke. Innerlich.',0],['Leise sein. Also schlafen.',1],['Bewerbungen schreiben!',2]]);
  await D(a==2?`chris: Das hast du sehr schnell gesagt.
     lorenzo: Ich habe es geübt.`:`chris: Ehrlich. Das macht mir mehr Angst als eine Lüge.`);
  await D(`chris: Drittens: Wie lange bleibst du?`);a=await choose([['Ein paar Wochen.',0],['Bis die Nudelsoße besser wird.',1],['Wie lange hast du denn Zeit?',2]]);
  await D(a==1?`chris: Also für immer.`:`chris: Ich spüre, wie die Zeit ihre Bedeutung verliert.`);sfx('stempel');await D(`chris: Willkommen zu Hause, Lorenzo.
   lorenzo: Zu Hause. Das klingt schön. Was gibt es morgen zu essen?`);return ch(9)},
 /* 9 */
 async batt(){const f=F();f.batt=1;drop('batterien');sfx('ding');await D(`ich: Batterien rein ... Controller LEBT! Chris kommt morgen eben ein bisschen später.`)},
 async zocken(){const f=F();
  if(!f.batt)return D(f.leerc?`ich: Der Controller ist tot. Ich brauche Batterien. Irgendetwas in dieser Wohnung tickt doch.`:(f.leerc=1,`ich: So, Endgegner. Du oder ich!
     ich: ... "Batterien leer." Er lacht. Der Endgegner LACHT.
     ich: Ich brauche neue. Irgendetwas in dieser Wohnung läuft bestimmt mit Batterien.`));
  if(f.ruf)return D(`ich: Ich kann so nicht spielen! Das Handy vibriert im Takt meiner Schuld!`);
  if(!f.a1){f.a1=1;f.ruf=1;await D(`ich: Ausweichen! Springen! Schild! Und jetzt der SPEZIAL...`);sfx('ring');redraw();return D(`ich: NEIN! Chris ruft an!
     ich: Wenn ich rangehe, muss es hier nach Arbeit KLINGEN.`)}
  if(!f.a2){f.a2=1;f.ruf=2;await D(`ich: Zweite Phase! Er hat jetzt DREI Köpfe! Und einer davon sieht aus wie Chris ...`);sfx('ring');redraw();return D(`ich: Eine Nachricht: "Schick mal ein Foto von der sauberen Küche."
     ich: Sauber. Küche. Zwei Wörter, die sich noch nie begegnet sind.`)}
  if(!f.a3){f.a3=1;f.ruf=3;await D(`ich: Letzte Phase! Ein Schlag noch! EIN ...`);sfx('ring');redraw();return D(`ich: "Bewerbungsfrist endet in zehn Minuten." Wer legt denn so was auf einen NACHMITTAG?
     ich: Der Laptop steht in der Küche. Zehn Minuten reichen. Mein Leben ist kurz erzählt.`)}
  await D(`ich: Jetzt aber. Keine Anrufe, keine Küche, keine Zukunft. Nur du und ich.`);sfx('treffer');await wait(400);sfx('treffer');await wait(400);await D(`ich: JAAAA! ENDGEGNER BESIEGT! ICH BIN DER KÖNIG DER ARBEIT!`);
  put('chris',-40,354,1);await walk('chris',260,356);await D(`chris: Bin wieder da! Du siehst ja völlig fertig aus.
   lorenzo: Es war ein harter Tag, Chris.
   chris: Du hast gesaugt, abgewaschen UND dich beworben? Ich bin stolz auf dich! Zur Belohnung mache ich Pizza. Ich heize schon mal den OFEN vor.`);await wait(700);await D(`lorenzo: ... Den Ofen?`);walk('chris',70,354);await wait(900);remove('chris');sfx('alarm');await D(`gegen: LORENZOOOO!`,{gegen:'Chris (aus der Küche)'});return ch(10)},
 async saugen(){const f=F();if(S_().ch!=9||f.saug)return D(`ich: Lieber nicht noch mal.`);drop('sauger');f.saug=1;sfx('auto');redraw();await D(`ich: Einstecken, anschalten, stehen lassen. Technisch gesehen SAUGT er.
   ich: Er hat gerade meine Socke gefressen. Es sieht sehr echt aus.`)},
 async anruf9(){const f=F();if(!f.ruf)return D(`ich: Niemand ruft an. Das ist der Klang von Freiheit.`);
  if(f.ruf==1){if(!f.saug)return D(`ich: Noch nicht! Hier ist es viel zu still. Es muss nach STAUBSAUGEN klingen.`);f.ruf=0;redraw();return D(`gegen: Lorenzo? Was ist das für ein Lärm?
     ich: ICH SAUGE! ES IST KAUM AUSZUHALTEN VOR SAUBERKEIT!
     gegen: Ich bin beeindruckt!
     ich: ICH AUCH!`,{gegen:'Chris (am Telefon)'})}
  return D(f.ruf==2?`ich: "Foto von der sauberen Küche." Dafür muss ich in die Küche. Und sie muss kurz sauber AUSSEHEN.`:`ich: "Bewerbungsfrist endet in zehn Minuten." Ab an den Laptop in der Küche.`)},
 /* 11 */
 async gast(w){const f=F();
  if(!f.muede){
   if(w=='fabi')return D(f.fabi?`fabi: Chris, du bist ein Ehrenmann! Lauter?
      chris: Leiser.
      fabi: Lauter! Alles klar!`:`fabi: Chris! Meine Kehle ist trocken wie dein Humor! Hast du ein Bier? Ein OFFENES?`);
   if(w=='florentin')return D(f.florentin?`florentin: Diese Chips schmecken nach Verrat. Köstlich.`:`florentin: Ich habe HUNGER, Chris. Wenn ich nichts esse, fange ich an zu singen.
      chris: Es ist nichts mehr da.
      florentin: Lorenzo hat gesagt, er hat einen geheimen Chipsvorrat. Hinter dem Zelt.
      lorenzo: FLORENTIN!`);
   if(f.phil)return D(`phil: Vier Balken. Ich habe geweint.`);
   if(!f.wlan)return D(`phil: Chris, wie ist euer WLAN-Passwort?
      chris: Das steht auf dem Router. Im Flur.
      phil: Im FLUR? Ohne WLAN finde ich da nie hin.`);
   await D(`phil: Und? Wie heißt das Passwort?`);const a=await choose([['"passwort123"',0],['"Chris_ist_der_Beste_1"',1],['"Lorenzo_zahlt_bald"',2]]);
   if(a!=1)return D(a==0?`phil: Falsch. Das war MEIN Passwort. Jetzt muss ich es ändern.`:`phil: Falsch. Und auch inhaltlich falsch.`);
   f.phil=1;sfx('ding');await D(`phil: "Chris ist der Beste" ... wer hat sich das ausgedacht?
      chris: ... Der Techniker.`);return RAEUME.wohn.satt()}
  if(f.strom&&f.laut2&&!f.still&&w=='florentin'){await D(`florentin: OHNE STROM! OHNE LICHT! A CAPPELLAAAA!
      chris: Ich brauche etwas, das sie freiwillig still macht ...`);const a=await choose([['Wer als Erster ein Geräusch macht, zahlt morgen das Bier.',1],['Ruhe, oder ich singe mit!',0],['Bitte. BITTE. Ich flehe euch an.',2]]);
   if(a==0)return D(`florentin: JAAA! Die zweite Stimme!
      chris: Das ging nach hinten los.`);if(a==2)return D(`florentin: "Ich flehe euch an" ... das ist ein guter REFRAIN!`);
   f.still=1;await D(`florentin: ...
      fabi: ...
      phil: ...`);return D(`lorenzo: Mmmmmpf.
      chris: Himmlisch. Gute Nacht.`)}
  if(f.still)return D(`gegen: ... *zeigt stumm auf den Mund*
     ich: Sie schweigen. Aber sie schweigen LAUT.`,{gegen:FIGUREN[w].name});
  if(!f.laut1)return D(`ich: Ich gehe jetzt ins Bett. Wirklich. Feiert leise weiter.
     fabi: LEISE! VERSTANDEN!`);
  if(!f.strom)return D(`fabi: Leiser? Klar! *dreht auf*
     chris: Das war die falsche Richtung!
     fabi: Der Knopf geht nur nach rechts!
     ich: Reden bringt nichts. Aber Musik braucht Strom ...`);
  return D(`phil: Es ist dunkel, es ist romantisch, Florentin holt schon Luft ...`)},
 async gib(w){const f=F();if(f[w])return D(`ich: Er hat schon. Und er hat genug.`);if(w=='fabi'){drop('bierauf');f.fabi=1;sfx('prost');await D(`fabi: Mit SCHAUM! Chris, ich widme dir das nächste Lied!
     chris: Bitte ein kurzes.`)}
  else{drop('chips');f.florentin=1;sfx('plopp');await D(`lorenzo: Meine CHIPS!
     florentin: UNSERE Chips, Lorenzo. *knusper*`)}return RAEUME.wohn.satt()},
 async satt(){const f=F();if(!(f.fabi&&f.florentin&&f.phil))return;f.muede=1;await wait(500);await D(`chris: *gähn* Leute, es war super. Aber ich muss morgen früh raus.
   lorenzo: Geh ruhig, Chris! Wir sind gleich auch still.
   fabi: Mucksmäuschenstill!
   phil: Wie laut sind denn Mäuse?`)},
 /* 12 */
 async stecker(){const f=F();if(S_().ch!=12)return D(`ich: Finger in die Dose? Mama hat dazu eine klare Meinung.`);if(f.aus)return D(`ich: Gezogen. Das Haus darf weiterleben.`);f.aus=1;sfx('plopp');redraw();await D(`ich: Stecker RAUS! So. Jetzt wird es wenigstens nicht mehr heißer.
   lorenzob: Och. Isch war doch noch gar nich fertig.
   chris: Mit dem HEMD oder mit dem HAUS?`)},
 async eisen(mit){const f=F();if(!f.aus)return D(`ich: Das Ding steht unter Strom! Erst den Stecker ziehen!`);if(!mit&&!has('topflappen'))return D(`ich: AU! HEISS! ... Natürlich heiß. Ich brauche etwas, womit ich es anfassen kann.
     lorenzob: Isch hab dir doch gesagt, dass es an isss.`);
  drop('topflappen');f.eisen=1;give('eisen');redraw();await D(`ich: Mit Topflappen geht es. Schön langsam hoch ...
   ich: Ein BRANDFLECK. In Bügeleisenform. Im PARKETT!
   lorenzob: Das isss Kunssst.
   chris: Das ist die KAUTION! Das Ding kommt in die Spüle. Sofort.`)},
 async suff(){const f=F();if(f.wein)return RAEUME.wohn.schimpfen();if(!f.eisen)return D(`lorenzob: Issst dir auch so warm?
     chris: Es ist das BÜGELEISEN! Erst das Bügeleisen!`);
  for(;;){const a=await choose([['Gib mir die Flasche, Lorenzo.',0],['Wie viel hast du getrunken?',1],['Weißt du, was diese Flasche bedeutet?',2],['Bleib sitzen. Fass nichts an.',3]]);
   if(a==0)await D(`lorenzob: Nein! Wir haben schon zu viel zusssammen durchgemacht!
      ich: Er klammert. Freiwillig gibt er sie nur für eine andere Flasche her.`);
   if(a==1)await D(`lorenzob: Nur ein kleinesss Bier.
      chris: Wie klein?
      lorenzob: Fünf.`);
   if(a==2)await D(`chris: Mein Großvater hat gesagt: "Mach sie auf, wenn etwas wirklich Großes passiert."
      lorenzob: Ich habe HEMDEN gebügelt, Chris!
      chris: Du hast EINEN ÄRMEL gebügelt! Und den Boden!`);
   if(a==3)return D(`lorenzob: Dasss kann ich.`)}},
 async flasche(mit){const f=F();if(f.wein)return D(`ich: Opas Wein ist in Sicherheit. Lorenzo noch nicht.`);if(!f.eisen)return D(`ich: Erst das Bügeleisen, dann der Wein. Opa hätte es andersherum gemacht.`);
  if(!mit)return D(`ich: Hngh ... lass ... LOS ...
     lorenzob: MEINSSS!
     ich: Wenn ich weiterziehe, geht sie kaputt. Ich muss tauschen. Gegen irgendeine andere Flasche.`);
  drop('saft');f.wein=1;sfx('plopp');give('wein');await D(`chris: Schau mal, Lorenzo. Ein ganz seltener Jahrgang. Und schon OFFEN.
   lorenzob: OFFEN? Du bissst ein GENIE!
   lorenzob: *gluck* ... Traubig. Im Abgang ... kindlich.
   chris: Ist gut für dich. Es ist TRAUBENSAFT.
   chris: Opa ... ich habe sie. Alles ist gut. Nur ein paar Zahnabdrücke im Korken.`);return RAEUME.wohn.schimpfen()},
 async schimpfen(){const f=F();if(f.schimpf)return D(`lorenzob: Isch sag nix mehr. Isch bin ein Möbelsstück.`);f.schimpf=1;await D(`chris: Jetzt hörst du mir mal zu, Lorenzo.`);
  const a=await choose([['Du hättest das ganze HAUS abfackeln können!',0],['Ich habe dich um EINE Sache gebeten!',1],['Das war das Einzige, was ich von Opa habe!',2]]);
  await D(a==0?`lorenzob: Aber isch hab doch danebengesessen.
     chris: Du warst das DRITTGEFÄHRLICHSTE in diesem Raum!`:a==1?`lorenzob: Sssag nichts! ... Spülmaschine?
     chris: SPÜLMASCHINE!
     lorenzob: Isch wusssste, esss war was mit Maschine.`:`lorenzob: ... Dasss wussste ich nich. Tut mir leid, Chrisss. Wirklich.
     chris: ... Schon gut. Sie ist ja noch zu.`);
  await D(`chris: So. Und jetzt mache ich die Spülmaschine SELBST. Mit neununddreißig Fieber!`)},
 /* 13 */
 async kruemel(){const f=F();const a=await choose([['Bitte, bitte?',0],['Wir könnten uns das Sofa TEILEN.',1],...(f.kommando?[['Körbchen!',3]]:[]),['Ich komme wieder.','x']]);
  if(a==0)return D(`kruemel: ...
     ich: Er hat mich ausgelacht. Ohne ein Geräusch.`);if(a==1)return D(`kruemel: Grrr.
     ich: Er verhandelt nicht. Miriam weiß bestimmt, auf was er hört.`);if(a!=3)return;
  f.sofa=1;await D(`kruemel: ... WUFF!`);await walk('kruemel',90,356);remove('kruemel');await D(`ich: Er GEHORCHT mir! Endlich jemand!`);return RAEUME.wohn.fertig13()},
 async fertig13(){const f=F();if(!(f.schuhe&&f.waesche&&f.sofa)||f.nacht)return;await wait(500);await D(`gegen: Lorenzo? Schuhe, Wäsche, Hund ... ALLES erledigt? Ich bin beeindruckt!
    lorenzo: Ich auch. Darf ich mich jetzt hinlegen?
    gegen: Erst wird gegessen. Dann wird geschlafen. Gute Nacht, Lorenzo!`,{gegen:'Miriam'});await card(0,'Kurz nach Mitternacht');f.nacht=1;await go('wohn',470,360,1);await D(`ich: So. Satt, geduscht, das Sofa gehört wieder mir. Endlich schlafen.`)},
 async sofa(mit){const f=F(),c=S_().ch;
  if(c==9)return RAEUME.wohn.zocken();
  if(c==8)return D(`ich: Mein Bett. Mein Esszimmer. Mein Büro. Hallo, Schatz.`);
  if(c==11)return D(`ich: Da sitzt schon die Jacke von Phil. Und irgendwo darunter Phil von letzter Woche.`);
  if(c==12)return D(`ich: Hinsetzen? Mein Mitbewohner bügelt gerade die WOHNUNG.`);
  if(c==14){if(f.duo)return D(`miriam: Erst die Matratze, dann der Schrank! Das Sofa kommt ZULETZT!`,{miriam:'Miriam (von draußen)'});
   if(!mit||!has('leinen'))return D(`chris: Hoch mit dir, Lorenzo!
      lorenzos: Ich bin ein Teil des Sofas. Trag mich.
      chris: Ich allein bekomme das nie von der Stelle. Ich bräuchte Zugtiere.
      lorenzos: Miriam hat doch zwei.`);
   drop('leinen');await D(`chris: Leinen dran ... BOLLE! KRÜMEL! LECKERLI!`);put('bolle',-60,356,1);put('kruemel',-90,362,1);walk('kruemel',380,364);await walk('bolle',430,356);await D(`bolle: WUFF!
      lorenzos: Moment. Was habt ihr vor? Warum bewegt sich die WAND?
      chris: Die Wand steht still, Lorenzo.`);f.sofaDa=1;f.duo=0;sfx('zug');return go('haustuer',650,360,1)}
  if(c!=13)return;
  if(!f.nacht)return D(`ich: Mein Sofa. Da liegt ein Hund. Auf meiner Seite. Beide Seiten sind meine Seite.`);
  f.ns=(f.ns||0)+1;
  if(f.ns==1){f.hoer=1;await D(`ich: Augen zu ... Schäfchen zählen ... eins ... zwei ...
     gegen: *quietsch* *quietsch* *quietsch*
     ich: ... Bauen die um diese Uhrzeit noch MÖBEL auf?
     gegen: OH, CHRIS!`,{gegen:'Geräusche aus dem Schlafzimmer'});await wait(500);return D(`ich: ... Das sind keine Möbel.`)}
  if(!f.geoelt)return D(`gegen: *quietsch* *quietsch* *QUIETSCH*
     ich: Dieses BETT! In der Küche steht bestimmt Öl. Ich gehe da nicht rein, aber vielleicht passt es unter der Tür durch.`,{gegen:'Geräusche aus dem Schlafzimmer'});
  if(!f.pappe)return D(`gegen: HIHIHI! JA! NOCH MAL!
     bolle: AUUUUUUUH!
     ich: Das Quietschen ist weg. Jetzt hört man den REST besser. Und der Hund singt mit.
     ich: Eierkartons! Wie im Tonstudio! Die müssen an die Wand!`,{gegen:'Geräusche aus dem Schlafzimmer',bolle:'Bolle'});
  return D(`ich: Hoffnungslos. Ich brauche einen Ort ohne Wände. Oder nur mit Wänden. Winzig, dunkel, voller Besen ...`)},
 async kammerschlaf(){const f=F();if(!f.pappe)return D(`ich: In der Besenkammer schlafen? SO verzweifelt bin ich noch nicht.`);await D(`ich: Dunkel. Eng. Ein Staubsauger zum Anlehnen. Und ... STILLE.
    bolle: Wuff?
    ich: Na komm rein. Aber du schnarchst leise.`);await card(0,'Am nächsten Morgen');await go('kueche',430,358,-1);put('chris',300,350,1);put('miriam',560,350,-1);await D(`chris: Guten Morgen, Lorenzo! Gut geschlafen?
    lorenzo: Mit einem Staubsauger im Arm und einem Hund im Gesicht.
    miriam: Wir haben gestern noch das Bett zusammengeschraubt.
    lorenzo: Bis VIER UHR?
    chris: Es ist ein sehr kompliziertes Bett.
    lorenzo: Und beim letzten Bauteil habt ihr APPLAUDIERT?
    miriam: ... Vielleicht brauchen wir eine größere Wohnung.
    lorenzo: Mit dickeren WÄNDEN!`);return ch(14)},
 /* 15 */
 async warten(){const f=F();if(!f.wach)return D(`ich: Ich setze mich kurz und ... *schnarch* ... HÄ? WAS? Nein! Ich brauche erst Kaffee.`);if(!f.dunkel)return D(`ich: Mit Licht an? Dann sieht er mich von der Straße aus und kommt gar nicht erst hoch. Licht aus!`);
  await D(`ich: So. Dunkel, wach, bereit. Jetzt warte ich.`);await card(0,'Vier Stunden später');sfx('tasten');await D(`lorenzo: ... Der Schlüssel im Schloss! Er kommt!`);put('dennis',-40,354,1);await walk('dennis',250,356);await D(`dennis: So, schnell rein, schnell raus, keiner merkt ...`);f.dunkel=0;sfx('stempel');redraw();await D(`lorenzo: GUTEN ABEND, DENNIS.
     dennis: AAAAH! Wer sind SIE denn?!
     lorenzo: Ich bin der Geist der unbezahlten Miete.`);
  const R=[['Ich habe die Miete längst überwiesen!','Komisch. Dann hat sie sich unterwegs wohl auch einen Nachmieter gesucht.'],
   ['Der Schlüssel gehört mir! Ich wohne hier!','Wohnen heißt zahlen. Ich habe das auch erst spät gelernt.'],
   ['Ich habe einen sehr guten Anwalt!','Schön. Dann kann der ja die Miete zahlen.'],
   ['Du siehst nicht mal aus wie ein Vermieter!','Und du nicht mal wie einer, der seine Mütze bezahlt hat.']];
  let g=0,pool=[];while(g<3){if(!pool.length)pool=R.slice().sort(()=>Math.random()-.5);const q=pool.pop();await say('dennis',q[0]);const fa=R.filter(x=>x!==q).sort(()=>Math.random()-.5).slice(0,2).map(x=>x[1]);const a=await choose([[q[1],1],[fa[0],0],[fa[1],0],['Schlüssel her!',2]].sort(()=>Math.random()-.5));
   if(a==1){g++;sfx('treffer');Spiel.wackel('dennis');await D(g==1?`dennis: ... Autsch.`:g==2?`dennis: Hey! Das ist persönlich!`:`dennis: Jetzt REICHT ES!`)}else await D(a==2?`dennis: Nö.`:`dennis: Hä? Das passt doch gar nicht.
      ich: Ich bin müde! Noch mal von vorn!`)}
  await D(`dennis: Geh mir aus dem Weg!
     lorenzo: Nicht schubsen! ICH HABE KAFFEE GETRUNKEN!`);f.wolke=1;redraw();remove('dennis');remove('lorenzo');for(let i=0;i<4;i++){sfx(i%2?'treffer':'stempel');await wait(420)}await D(`gegen: AUA! ... MEINE MÜTZE! ... HERBERT, HILF MIR!`,{gegen:'Staubwolke'});sfx('alarm');f.wolke=0;redraw();put('lorenzo',430,356,1);put('dennis',330,352,-1);put('polizistin',-40,350,1);await walk('polizistin',210,350);await D(`polizistin: POLIZEI! Auseinander! Ein Herr Krause hat uns angerufen. Er hat alles MITGESCHRIEBEN.
     dennis: Er hat mir eine gelangt!
     lorenzo: Er hat geschubst! Und er zahlt keine Miete! Und seine Mütze ist HÄSSLICH!
     dennis: Und sie haben meinen LAPTOP geklaut!
     lorenzo: Konfisziert! Als Pfand! Den hat Chris!
     polizistin: Wer ist Chris? Und wo ist Chris?`);await wait(500);await card(0,'Zur gleichen Zeit, gegenüber');
  const S=S_();S.ctrl='chris';S.inv=[];f.nacht=1;f.teil=2;await go('neu',300,360,1)},
 async schlichten(){const f=F();if(!has('laptop'))return D(`polizistin: Ohne den Laptop kommen wir hier nicht weiter.`);
  await D(`polizistin: Gut. Einer nach dem anderen. Sie haben den Laptop dieses Herrn. Warum?`);
  for(;;){const a=await choose([['Er hatte so schöne Aufkleber.',0],['Als Pfand. Er schuldet uns drei Monatsmieten.',1],['Welcher Laptop?',2]]);if(a==1)break;await D(a==0?`polizistin: Das notiere ich als "wirre Aussage".`:`polizistin: Der unter Ihrem Arm.
      chris: Ach, DER Laptop.`)}
  await D(`dennis: Drei Monate? Höchstens zweieinhalb!
     polizistin: Und Sie haben noch den Schlüssel zu einer Wohnung, die Sie nicht bezahlen?
     dennis: ... Wenn Sie das SO sagen, klingt es schlecht.
     polizistin: Ich frage jetzt alle: Was ist der Vorschlag?`);
  for(;;){const a=await choose([['Laptop gegen Schlüssel. Und alle gehen schlafen.',1],['Noch eine Runde, aber mit Regeln!',0],['Er behält den Schlüssel, wir behalten Lorenzo.',2]]);if(a==1)break;await D(a==0?`lorenzo: Ich wäre bereit!
      polizistin: Ich nicht.`:`lorenzo: Moment, was?`)}
  drop('laptop');sfx('kasse');give('wschluessel');await D(`polizistin: Tauschen. Gleichzeitig. Ich zähle bis drei.
     dennis: Hier ist euer blöder Schlüssel. Die Wohnung war sowieso zu laut.
     lorenzo: Zu LAUT? Du hättest mal die VORMIETER hören sollen.
     chris: Lorenzo.`);walk('dennis',60,354);await wait(600);await D(`polizistin: Und Sie, Herr Lorenzo: nächstes Mal mit WORTEN.
     lorenzo: Die hatte ich schon alle aufgebraucht.
     polizistin: Gute Nacht, die Herren.`);await walk('polizistin',60,352);remove('polizistin');remove('dennis');f.geklaert=1;await wait(500);await D(`lorenzo: ... Chris? Hast du noch eine Zigarette?
     chris: Eine. Für jeden eine halbe. Komm ans Fenster.`)},
 async rauchen(){const f=F();await walk('chris',690,356);walk('lorenzo',760,352);await wait(600);face('chris',1);f.rauch=1;redraw();await D(`lorenzo: *pffff*
     chris: *pffff*`);await wait(900);await D(`lorenzo: Danke, dass du gekommen bist.
     chris: Du hast angerufen. Dann komme ich. So ist das.
     lorenzo: Auch wenn ich mal im GEFÄNGNIS sitze?
     chris: Wie sollte DAS denn passieren?`);await wait(900);await D(`lorenzo: Schöne Nacht.
     chris: Die Ampel ist grün.
     lorenzo: Ist sie oft, wenn keiner rübermuss.`);await wait(700);return ch(16)},
 /* 16 */
 async pizza(){const f=F();if(!has('saecke'))return D(`ich: Mit bloßen Händen? Da leben KULTUREN drin. Ich brauche Müllsäcke.`);drop('saecke');f.pizza=1;sfx('plopp');give('muellsack');redraw();await D(`chris: Siebenundvierzig Kartons, ein Sack.
     lorenzo: In dem hier ist noch ein STÜCK.
     chris: Lorenzo, nein.
     lorenzo: ... Zu spät.
     chris: Moment. Da liegt ja noch ein Ordner drunter.`)},
 async becken(mit){const f=F();if(!mit)return D(`ich: Es passt nicht durch die Tür. Wie hat er es REINBEKOMMEN?
     lorenzo: Er hat es drinnen aufgeblasen. Mit Hoffnung.
     ich: Dann muss die Hoffnung eben wieder raus. Ich brauche etwas Spitzes.`);drop('gabel');f.becken=1;sfx('quietsch');redraw();give('becken');await D(`chris: Und ... PIKS.
     lorenzo: Pffffffffffffffffft. Es klingt wie meine Karriere.`)},
 async hantel(){const f=F();if(!f.hversuch){f.hversuch=1;return D(`chris: HNNNNGH! ... Keine Chance. Das müssen wir zu zweit machen.
     lorenzo: Ich habe Rücken.
     chris: Seit wann?
     lorenzo: Seit gerade.
     ich: Er braucht einen Anreiz. Noch mal.`)}
  const a=await choose([['Es ist gesund, Lorenzo.',0],['Danach gehen wir in die Schrumpelkammer. Ich zahle.',1],['Stell dir vor, es ist ein Bierfass.',2]]);
  if(a==0)return D(`lorenzo: Das hat Dennis auch gedacht. Schau, was aus ihm geworden ist.`);if(a==2)return D(`lorenzo: Dann TRAGE ich es nicht. Dann TRINKE ich es.`);
  f.hantel=1;sfx('treffer');give('hantel');redraw();await D(`lorenzo: *hebt sie mit einer Hand* Warum sagst du das nicht gleich?
     chris: ... Wie lange kannst du das schon?
     lorenzo: Es hat nie jemand gefragt.`)},
 async ordner(){const f=F();f.ordner=1;sfx('ding');redraw();await D(`chris: "Mahnung" ... "Zweite Mahnung" ... "Bitte, Dennis" ... und was ist DAS?
     lorenzo: Ein GUTSCHEIN! Eine Woche Sonne! Für EINE Person! Auf NIEMANDEN ausgestellt!
     chris: Den schicken wir Dennis hinterher.
     lorenzo: Hier klebt ein Zettel: "Wer das findet, darf es behalten. Ich hasse Sand. Dennis."
     lorenzo: Den HEBE ich mir auf! Für den Tag, an dem ich mal dringend RUHE brauche.`);give('gutschein');return RAEUME.wohn.fertig16()},
 async fertig16(){const f=F();if(!(f.wmuellsack&&f.wbecken&&f.whantel&&f.zu&&f.ordner))return;await wait(500);await D(`chris: Leer. Wirklich leer.
   lorenzo: Hallo, Echo!
   chris: Hier bist du eingezogen. Mit einem Kaktus und einem Karton.
   lorenzo: Was war eigentlich in dem Karton?
   chris: Ich habe beim Umzug reingeschaut. Da war ein Zettel drin: "Couchtisch kaufen".
   lorenzo: ... Ich bin meiner Zeit voraus.`);await wait(700);await D(`chris: So. Und jetzt in die Schrumpelkammer. Ich zahle, wie versprochen.
   lorenzo: Kommt Miriam auch mit?
   chris: Sie trinkt gerade nichts. Und sie isst seit Tagen nur saure Gurken. Sie will heute Abend etwas mit mir BESPRECHEN.
   lorenzo: Hast du etwas KAPUTT gemacht?
   chris: Ich glaube nicht. Was soll da schon Großes kommen?`);walk('lorenzo',100,354);await walk('chris',180,356);await card(0,'Ein paar Monate später');return ch(17)}
},
kueche:{musik:3,walk:[60,900,346,390],
 cast:S=>[],
 async enter(){const f=F();if(S_().ch==9&&!f.i4){f.i4=1;await D(`ich: Die Küche. Das Geschirr hat angefangen, eigene Entscheidungen zu treffen.`)}},
 hs:[
  {id:'zurueck',n:'Zum Flur',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:()=>go('flur',236,352,1)},
  {id:'kuehl',n:'Kühlschrank',r:[164,96,96,198],at:[230,352],d:'open',look:'Der Kühlschrank. Innen: Senf, Hoffnung und ein Joghurt mit Pelzmantel.',open:()=>RAEUME.kueche.kuehl(),use:()=>RAEUME.kueche.kuehl(),take:()=>RAEUME.kueche.kuehl()},
  {id:'kfenster',n:'Küchenfenster',r:[304,72,104,84],at:[356,352],d:'look',look:'Aussicht auf die Mülltonnen. Bei Sonnenuntergang fast romantisch.'},
  {id:'spuele',n:'Spüle',r:[296,186,104,46],at:[350,352],d:'look',look:S=>S.ch==9&&!S.f.geschirr?'Unter dem Geschirrberg müsste irgendwo die Spüle sein. So steht es in alten Karten.':'Die Spüle. Der Hahn tropft im Takt.',use:()=>RAEUME.kueche.spuele(),
   items:{eisen:async()=>{drop('eisen');F().gekuehlt=1;sfx('zug');await D(`ich: Ab ins Wasser. *ZISCHHHHH*
     ich: Gefahr gebannt. Und mein Fieber hat jetzt eine Sauna.`)},pulver:()=>RAEUME.kueche.kaffee(),geschirr:'Abwaschen? Mit WASSER? Und dann abtrocknen? So fängt es an, und plötzlich hat man eine Altersvorsorge.'}},
  {id:'schrank',n:'Küchenschränke',r:[430,76,224,74],at:[540,352],d:'open',look:'Die Oberschränke. Links Teller, rechts Tassen, in der Mitte Chaos.',open:()=>RAEUME.kueche.schrank(),use:()=>RAEUME.kueche.schrank(),take:()=>RAEUME.kueche.schrank()},
  {id:'ofen',n:'Backofen',r:[424,196,88,96],at:[468,352],d:'look',look:S=>S.ch==9&&S.f.versteckt?'Hinter der Scheibe stapelt sich das Geschirr. Man sieht es kaum. Man sieht es sehr.':'Der Backofen. Groß, dunkel und selten benutzt.',use:'Ich kann genau ein Gericht: Bestellen.',open:'Leer. Riecht nach Pizza von 2014.',
   items:{geschirr:async()=>{const f=F();drop('geschirr');f.versteckt=1;sfx('stempel');redraw();await D(`ich: Alles in den Ofen, Klappe zu ... und die Küche GLÄNZT!
     ich: Lächeln, Küche! *klick*`);sfx('ding');if(f.ruf==2)f.ruf=0;await D(`gegen: WOW! Lorenzo, ich bin sprachlos!
     ich: Bleib es. Bis Weihnachten.`,{gegen:'Nachricht von Chris'})}}},
  {id:'maschine',n:'Spülmaschine',r:[526,196,84,96],at:[568,352],d:'use',look:S=>S.ch==12?(S.f.voll?'Eingeräumt. Von mir. Krank.':'Offen. Leer. Unberührt. Genau so habe ich sie heute Morgen verlassen.'):'Die Spülmaschine. Lorenzo hält sie für einen zweiten Kühlschrank.',use:()=>RAEUME.kueche.maschine(),open:()=>RAEUME.kueche.maschine(),items:{teller:()=>RAEUME.kueche.raeumen(),tabs:()=>RAEUME.kueche.start(),geschirr:'Einräumen? Da gibt es REGELN. Chris hat ein Schaubild. Ich bin nicht qualifiziert.'}},
  {id:'ktisch',n:'Küchentisch',r:[672,232,190,96],at:[760,360],d:'look',look:'Der Küchentisch. Er wackelt nur, wenn man isst.'},
  ...wenn(9,[{id:'geschirr',n:'Geschirrberg',if:S=>!S.f.geschirr,r:[300,150,100,50],at:[350,352],d:'look',look:'Teller auf Tassen auf Töpfen. Ganz oben: ein Fähnchen. Jemand hat ihn bestiegen.',use:()=>RAEUME.kueche.berg(),take:()=>RAEUME.kueche.berg()},
   {id:'laptopk',n:'Laptop',r:[720,196,66,44],at:[750,360],d:'use',look:'Der Laptop. Geöffnet ist "Stellenanzeigen". Seit elf Tagen.',use:()=>RAEUME.kueche.bewerbung()}]),
  ...wenn(12,[{id:'tellerk',n:'Schmutziges Geschirr',if:S=>!S.f.teller,r:[690,196,120,44],at:[750,360],d:'look',look:'Das Geschirr von gestern. Und von vorgestern. Es trägt Schichten.',use:()=>RAEUME.kueche.teller(),take:()=>RAEUME.kueche.teller()},
   {id:'handschuh',n:'Topflappen',if:S=>!S.f.lappen,r:[404,158,34,36],at:[430,352],d:'take',look:'Topflappen. Mit Hühnermotiv. Von Tante Gisela.',use:()=>RAEUME.kueche.lappen(),take:()=>RAEUME.kueche.lappen()}]),
  ...wenn(13,[{id:'waesche',n:'Wäschekorb',if:S=>!S.f.nacht,r:[690,186,110,54],at:[740,360],d:'use',look:S=>S.f.waesche?'Gefaltet. GEFALTET! Ich habe Ecken gemacht!':'Ein Berg Wäsche. Er atmet.',use:()=>RAEUME.kueche.waesche(),take:()=>RAEUME.kueche.waesche()},
   {id:'wand',n:'Wand zum Schlafzimmer',if:S=>!!S.f.nacht,r:[820,90,110,190],at:[850,356],dir:1,d:'look',look:S=>S.f.pappe?'Zwölf Eierkartons. Man hört jetzt alles in STEREO.':'Dahinter liegt das Schlafzimmer. Die Wand ist dünn wie eine Ausrede.',use:()=>D(`ich: *klopf klopf* RUHE!
      gegen: *klopf klopf*
      ich: ... Sie dachten, ich mache MIT.`,{gegen:'Wand'}),items:{eierkartons:()=>RAEUME.kueche.pappe()}},
   {id:'leckerliglas',n:'Glas mit Leckerli',if:S=>!S.f.nacht,r:[616,164,34,34],at:[630,352],d:'take',look:'Hundeleckerli. "Mit Rind." Ehrlicher als meine letzte Tiefkühlpizza.',use:()=>RAEUME.kueche.leckerli(),take:()=>RAEUME.kueche.leckerli()}]),
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Mein Mitbewohner. Schweres Gepäck, leichter Sinn.',talk:()=>RAEUME.wohn.plausch()}
 ],
 async kuehl(){const f=F(),c=S_().ch;
  if(c==11){if(f.bier||has('bierkasten')||has('bierauf'))return D(`ich: Der Rest ist für Notfälle. Also für in zwanzig Minuten.`);f.bier=1;sfx('plopp');give('bierkasten');return D(`ich: Kaltes Bier! Jetzt fehlt nur noch ein Öffner.`)}
  if(c==12){if(f.wein||has('saft'))return D(`ich: Nur noch Senf. Und der Joghurt hat gerade gewinkt.`);sfx('plopp');give('saft');return D(`ich: Traubensaft in der Glasflasche. Rot, süß, völlig ungefährlich. Sieht im richtigen Licht fast aus wie Wein.`)}
  if(c==9)return D(`ich: Senf. Ich mag Senf. Aber nicht SO.`);
  if(c==13&&f.nacht){if(has('eierkartons')||f.pappe)return D(`ich: Zwölf Eier liegen jetzt ohne Haus da. Tut mir leid, Freunde.`);sfx('plopp');give('eierkartons');return D(`ich: Eierkartons! Miriam kauft Eier wie andere Leute Aktien.`)}
  if(c>=14)return D(`ich: Leer. Abgetaut. Der Joghurt ist allein ausgezogen.`);
  return D(`ich: Kein Grund, ihn aufzumachen. Ich mache ihn trotzdem auf. ... Kein Grund.`)},
 async spuele(){const f=F(),c=S_().ch;if(c==15&&has('pulver'))return RAEUME.kueche.kaffee();if(c==12&&!f.tabs&&f.wein){f.tabs=1;sfx('plopp');give('tabs');return D(`ich: Unter der Spüle ... Schwamm, Schwamm, TABS!`)}
  if(c==12)return D(`ich: Hände waschen. Zwanzig Sekunden. Ich bin krank, kein Unmensch.`);return D(`ich: Der Hahn tropft. Er macht das nicht für mich. Er macht das für sich.`)},
 async schrank(){const f=F(),c=S_().ch;
  if(c==11){if(!has('oeffner')&&!f.oeffner){f.oeffner=1;sfx('plopp');give('oeffner');return D(`ich: Ein Flaschenöffner. In der Schublade mit der Aufschrift "Kein Flaschenöffner". Danke, Lorenzo.`)}
   if(f.laut3&&!has('marsh')){sfx('plopp');give('marsh');return D(`ich: Marshmallows. Weich, formbar, schalldicht ... Ich habe eine sehr schlechte Idee.`)}return D(`ich: Teller, Tassen, Marshmallows. Alles, was der Mensch nicht braucht.`)}
  if(c==13&&f.nacht){if(has('oel')||f.geoelt)return D(`ich: Nur noch Essig. Das würde die Stimmung kippen.`);sfx('plopp');give('oel');return D(`ich: Olivenöl, extra vergine. Für das Bett. NUR für das Bett.`)}
  if(c==14){if(has('inbus')||f.schrankab)return D(`ich: Leer bis auf eine Tasse mit "Bester Mitbewohner". Keiner weiß, wem sie gehört.`);sfx('plopp');give('inbus');return D(`ich: Der heilige Inbusschlüssel! Älter als jedes Möbelstück, das er gebaut hat.`)}
  if(c==15){if(S_().ctrl!='lorenzo')return D(`ich: Dafür ist jetzt keine Zeit.`);if(has('pulver')||f.wach)return D(`ich: Sonst nur noch Staub. Und den trinke ich nicht. Noch nicht.`);sfx('plopp');give('pulver');return D(`ich: Kaffeepulver! Keine Maschine, kein Filter, keine Tasse. Aber PULVER!`)}
  if(c==16){if(has('gabel')||f.becken)return D(`ich: Dennis besaß genau eine Gabel. Das erklärt die Pizzakartons.`);sfx('plopp');give('gabel');return D(`ich: Eine einzige Gabel. Spitz und einsam.`)}
  return D(`ich: Teller, Tassen, ein Fondue-Set. Jeder hat ein Fondue-Set. Keiner weiß, warum.`)},
 async berg(){const f=F();if(f.ruf!=2)return D(`ich: Ich könnte abwaschen. Ich KÖNNTE auch fliegen, wenn ich Flügel hätte.`);f.geschirr=1;sfx('plopp');give('geschirr');redraw();await D(`ich: Alles auf einmal ... wackelt ... wackelt ... HAB ES!
    ich: Wohin damit? Irgendwohin, wo Chris nie nachschaut. Mit Tür.`)},
 async bewerbung(){const f=F();if(f.bew)return D(`ich: Abgeschickt. Jetzt liegt mein Schicksal bei der Personalabteilung.`);if(f.ruf!=3)return D(`ich: Elf offene Stellen. Und EIN offener Endgegner. Prioritäten!`);
  await D(`ich: "Sehr geehrte Damen und Herren." Guter Anfang. Hier könnte man eigentlich aufhören.
     ich: "Meine größte Stärke ist ..."`);let a=await choose([['"... Ausdauer. Ich habe elf Stunden am Stück gesessen."',0],['"... Teamfähigkeit. Mein Team ist auf Level 99."',1],['"... Ehrlichkeit. Ich habe diese Bewerbung nicht gewollt."',2]]);
  await D(a==0?`ich: Die suchen bestimmt jemanden, der sitzen kann.`:a==1?`ich: Und ich bin der HEILER. Das klingt sozial.`:`ich: Das wird sie überraschen.`);
  await D(`ich: "In fünf Jahren sehe ich mich ..."`);a=await choose([['"... auf demselben Sofa, aber größer."',0],['"... in Ihrem Büro. Liegend."',1],['"... immer noch auf eine Antwort warten."',2]]);
  sfx('ding');f.bew=1;f.ruf=0;await D(`ich: Gehaltsvorstellung: "Ja." Und ABGESCHICKT.
     ich: Was war das überhaupt für eine Stelle? ... "Matratzentester." WARTE, WAS?!`)},
 async teller(){const f=F();if(!f.wein)return D(`ich: Erst das Wohnzimmer retten. Dann das Geschirr. Dann mich.`);f.teller=1;sfx('plopp');give('teller');redraw();await D(`ich: Teller, Gläser, eine Pfanne. Und eine Gabel, die sich wehrt.`)},
 async lappen(){const f=F();f.lappen=1;sfx('plopp');give('topflappen');redraw();await D(`ich: Topflappen. Hitzebeständig bis 220 Grad. Hässlich bis unendlich.`)},
 async maschine(){const f=F(),c=S_().ch;if(c==9)return D(`ich: "Vorspülen, Eco, Intensiv, Glas" ... Ich wollte Geschirr spülen, kein Flugzeug landen.`);
  if(c==11)return D(`ich: Voll. Mit sauberem Geschirr. Seit Sonntag. Wir leben direkt aus der Maschine.`);
  if(c!=12)return D(`ich: Die lasse ich in Ruhe. Wir hatten eine schwere Zeit.`);
  if(f.voll)return has('tabs')?RAEUME.kueche.start():D(`ich: Ein Tab fehlt noch. Die liegen unter der Spüle.`);if(has('teller'))return RAEUME.kueche.raeumen();return D(`ich: EINE Sache. Ich habe ihn um EINE Sache gebeten.`)},
 async raeumen(){const f=F();if(f.voll)return;await D(`ich: Also. Was kommt nach unten?`);
  for(;;){const a=await choose([['Teller nach unten, Gläser nach oben, Pfanne von Hand.',1],['Alles rein, Tür zu, beten.',0],['Nach Farben sortieren.',2]]);if(a==1)break;await D(a==0?`ich: Nein. Das ist die Methode Lorenzo.`:`ich: Hübsch. Aber nass wird davon nur die Kunst.`)}
  drop('teller');f.voll=1;sfx('plopp');redraw();await D(`ich: Teller unten, Gläser oben. Eine Ordnung, für die es sich zu leben lohnt.
     ich: Jetzt noch ein Tab. Die müssten unter der Spüle sein.`)},
 async start(){const f=F();if(!f.voll)return D(`ich: Erst einräumen, dann der Tab. Ich habe das studiert.`);drop('tabs');sfx('tasten');await wait(400);sfx('zug');await D(`ich: Tab rein, Klappe zu, START.
     ich: Hörst du das, Lorenzo? DAS ist das Geräusch von EINER Sache!
     gegen: Isss dasss die Waschmaschine?`,{gegen:'Lorenzo (aus dem Wohnzimmer)'});if(!f.gekuehlt&&has('eisen'))await D(`ich: Und das Bügeleisen nehme ich mit ins Bett. Zur Sicherheit. Kalt ist es inzwischen.`);await wait(500);await D(`chris: Opas Wein kommt in den Tresor. Und wenn wirklich mal etwas Großes passiert, machen wir ihn auf.
     gegen: Ich habe ALLE Hemden gebügelt!
     chris: Etwas GROSSES, Lorenzo.`,{gegen:'Lorenzo (aus dem Wohnzimmer)'});return ch(13)},
 async waesche(){const f=F();if(f.waesche)return D(`ich: Ich fasse sie nicht mehr an. Sie ist jetzt ein Denkmal.`);await D(`ich: Also gut. Das rote T-Shirt von Chris. Wohin?`);
  let a=await choose([['Zu den weißen Handtüchern. Kontraste!',0],['Zur Buntwäsche.',1],['Aus dem Fenster.',2]]);if(a!=1)return D(a==0?`gegen: ICH HÖRE DAS, LORENZO!`:`gegen: Das war sein Lieblings-T-Shirt! Noch mal von vorn!`,{gegen:'Miriam (aus dem Flur)'});
  await D(`ich: Und Miriams Wollpullover. Auf dem Etikett ist ein Händchen in einer Schüssel.`);a=await choose([['Neunzig Grad. Sauber ist sauber.',0],['Suppe.',2],['Handwäsche. Kalt.',1]]);if(a!=1)return D(a==0?`gegen: Dann passt er danach KRÜMEL! Noch mal!`:`gegen: SUPPE?! Noch mal!`,{gegen:'Miriam (aus dem Flur)'});
  f.waesche=1;sfx('ding');redraw();await D(`ich: Bunt zu bunt, Wolle von Hand, Socken ... paarweise? Es gibt sie PAARWEISE?`);return RAEUME.wohn.fertig13()},
 async leckerli(){if(has('leckerli')||F().schuhda)return D(`ich: Eins reicht. Das zweite war für mich. Es war ... knusprig.`);sfx('plopp');give('leckerli');await D(`ich: Ein Leckerli. Tauschware für Verhandlungen auf Augenhöhe. Also sehr weit unten.`)},
 async pappe(){const f=F();if(!f.geoelt)return D(`ich: Erst mal das Quietschen loswerden. Dagegen hilft keine Pappe.`);drop('eierkartons');f.pappe=1;sfx('stempel');redraw();await D(`ich: Zwölf Kartons, professionell angeklebt mit Marmelade ... Ruhe?
     gegen: UND JETZT DU!
     ich: Es ist LAUTER! Ich habe einen KONZERTSAAL gebaut!
     ich: Ich gebe auf. Ich brauche den kleinsten Raum dieser Wohnung.`,{gegen:'Geräusche aus dem Schlafzimmer'})},
 async kaffee(){const f=F();if(!has('pulver'))return;drop('pulver');sfx('schluck');give('kaltkaffee');await D(`ich: Pulver in die Hand, kaltes Wasser drauf, umrühren mit dem Finger. Italien weint.
     ich: Jetzt muss ich es nur noch trinken. Oder kauen.`)}
},
schlaf:{musik:3,walk:[60,900,346,390],
 cast:S=>[],
 async enter(){const f=F();if(S_().ch==14&&!f.i1){f.i1=1;await card(14);await D(`chris: Umzugstag! Neue Wohnung, dickere Wände, direkt gegenüber.
    lorenzo: Und warum tragen wir alles zu FUSS?
    chris: Weil es VIERZIG METER sind, Lorenzo. Miriam steht unten mit der Liste.
    lorenzo: Ich habe Angst vor der Liste.
    chris: Matratze, Kleiderschrank, Sofa. Drei Fuhren. Wir schaffen das.`)}},
 hs:[
  {id:'zurueck',n:'Zum Flur',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:()=>go('flur',376,352,1)},
  {id:'kleider',n:'Kleiderschrank',if:S=>!S.f.schrankab,r:[166,76,140,222],at:[250,352],d:'look',look:'Mein Kleiderschrank. Drei Türen, zwei davon gehen auf, eine will nicht reden.',open:()=>S_().ch==9?D(`ich: Chris' Hemden. Alle gebügelt. Ich spüre eine Zukunft auf mich zukommen.`):D(`ich: Hemden, Hosen und ganz hinten ein halbes Kuhkostüm. Zu damit.`),use:()=>RAEUME.schlaf.zerlegen(),take:()=>RAEUME.schlaf.zerlegen(),items:{inbus:()=>RAEUME.schlaf.zerlegen()}},
  {id:'sfenster',n:'Fenster',r:[332,78,82,100],at:[376,352],d:'look',look:'Blick auf die Straße. Unten steht Herr Krause und schaut hoch. Wir winken beide nicht.'},
  {id:'bett',n:S=>S.ch==14?'Matratze':'Bett',if:S=>!S.f.mweg,r:[438,214,244,112],at:[430,358],dir:1,d:'use',look:S=>S.ch==14?'Die Matratze. Groß, schwer und weich in den Knien.':'Das Bett von Chris. Mit KISSENBEZUG. Wie bei Reichen.',use:()=>RAEUME.schlaf.bett(),take:()=>RAEUME.schlaf.bett(),items:{gurt:()=>RAEUME.schlaf.matratze()}},
  {id:'wecker',n:'Wecker',if:S=>S.ch!=14,r:[704,214,48,40],at:[690,360],d:'look',look:S=>S.ch==9&&S.f.wecker?'Er tickt nicht mehr. Er ruht in Frieden.':'Der Wecker. Der natürliche Feind des Menschen.',use:()=>RAEUME.schlaf.wecker(),take:()=>RAEUME.schlaf.wecker(),open:()=>RAEUME.schlaf.wecker()},
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Mein Mitbewohner. Schweres Gepäck, leichter Sinn.',talk:()=>RAEUME.wohn.plausch()}
 ],
 async wecker(){const f=F();if(S_().ch!=9)return D(`ich: 6:00 Uhr. In viel zu wenigen Stunden.`);if(f.wecker)return D(`ich: Er hat gegeben, was er hatte.`);if(!f.leerc)return D(`ich: Er tickt. Ich lasse ihn ticken. So bin ich.`);f.wecker=1;sfx('plopp');give('batterien');redraw();await D(`ich: Zwei Batterien! Danke, Wecker. Du stirbst für eine gute Sache.
     ich: Chris wird das nie merken. Zumindest nicht vor sechs Uhr. Und danach auch nicht. Das ist ja das Problem.`)},
 async bett(){const f=F(),c=S_().ch;
  if(c==9)return D(`ich: Chris hat gesagt: "Nie mein Bett." Er hat es aufgemalt.`);
  if(c==14)return RAEUME.schlaf.matratze();
  if(c!=11)return D(`ich: Schön wär's.`);
  if(!f.muede)return D(`ich: Ich habe Gäste! Erst sollen alle versorgt sein.`);
  f.nacht=1;redraw();
  if(!f.laut1){f.laut1=1;await D(`chris: Endlich. Decke hoch, Augen zu ...`);sfx('prost');await D(`gegen: UND JETZT ALLE! BUMM! BUMM! BUMM!
     chris: ... Der Bass massiert mir die Zähne.
     chris: Die Musik muss aus. Irgendwie.`,{gegen:'Fabi (durch die Wand)'});return}
  if(!f.strom)return D(`gegen: LAUTER! MEIN LIEBLINGSLIED!
     chris: Musik braucht Strom. Und Strom hat einen Kasten im Flur ...`,{gegen:'Fabi (durch die Wand)'});
  if(!f.laut2){f.laut2=1;await D(`chris: Stille. Wunderbare, dunkle ...
     gegen: OOOOOH, HOLDE NACHT! IN DREI STIMMEN!
     chris: Sie SINGEN. Florentin singt. Die Fensterscheiben singen mit.`,{gegen:'Florentin (durch die Wand)'});return}
  if(!f.still)return D(`gegen: STROPHE ELF!
     chris: Ich muss mit Florentin reden. Er ist der Kopf der Bande. Und der Kehlkopf.`,{gegen:'Florentin (durch die Wand)'});
  if(!f.laut3){f.laut3=1;await D(`chris: So still ... so schön ...`);sfx('stempel');await wait(300);sfx('stempel');await D(`gegen: RUHE DA OBEN! ES IST ZU LEISE! ICH KANN SO NICHT MITSCHREIBEN!
     chris: Das ist Herr Krause. Mit dem BESEN.
     chris: Ich brauche Ohrstöpsel. Irgendetwas Weiches. Aus dem Küchenschrank, egal was.`,{gegen:'Stimme von unten'});return}
  if(!f.stoepsel)return D(`gegen: *klopf* *klopf* *klopf*
     chris: Etwas Weiches für die Ohren. Im Küchenschrank war doch was.`,{gegen:'Stimme von unten'});
  await D(`chris: ...
     chris: Ich höre nichts. Ich rieche nur Vanille. Gute Nacht, Welt.`);f.schlafen=1;await card(0,'Viel zu wenig später');await D(`chris: Mmmh ... wie spät ist ... NEUN UHR?!
     chris: Warum hat der WECKER nicht geklingelt?
     chris: ... Da sind keine BATTERIEN drin. LORENZO!
     chris: *HATSCHI!* Und krank bin ich auch noch.`);return ch(12)},
 async matratze(){const f=F();if(S_().ch!=14)return;if(!has('gurt'))return D(`chris: Und HOCH ... sie knickt. Sie knickt ÜBERALL.
     lorenzo: Sie hat keine Lust. Ich verstehe sie.
     chris: Wir müssen sie zusammenbinden. Mit einem Gurt.`);f.mweg=1;drop('gurt');f.gurt=1;sfx('stempel');give('matratze');redraw();await D(`chris: Gurt rum, festziehen ... Eine Matratzenroulade!
     lorenzo: Da ist meine Hand mit drin.`)},
 async zerlegen(){const f=F();if(S_().ch==9)return D(`ich: Da drin wohnt die Verantwortung. Ich gehe nicht rein.`);if(S_().ch!=14)return D(`ich: Ich brauche keinen Pullover. Ich brauche SCHLAF.`);
  if(!f.l1)return D(`chris: Eins nach dem anderen. Miriam hat gesagt: Matratze zuerst.`);
  if(!has('inbus'))return D(`chris: Im Ganzen passt der nie durch die Tür. Er muss zerlegt werden.
     lorenzo: Ich könnte mich dagegenwerfen.
     chris: Mit WERKZEUG, Lorenzo. In der Küche müsste noch der Inbusschlüssel liegen.`);
  f.schrankab=1;drop('inbus');for(let i=0;i<3;i++){sfx('tasten');await wait(300)}give('schrankteile');give('schraube');redraw();await D(`chris: Fertig. Achtundvierzig Teile und eine Schraube übrig.
     lorenzo: Beim ABBAUEN? Wie kann beim ABBAUEN eine übrig bleiben?
     chris: Schwedische Magie.`)}
},
markt:{musik:3,walk:[60,900,346,390],
 cast:S=>S.f.kasse2?[]:[{id:'krause',x:560,y:346,dir:1}],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(10);await D(`chris: So. Drei Sachen. Milch, Klopapier, eine Gurke. Rein, raus, fertig.
    lorenzo: Und ein Schlauchboot.
    chris: DREI Sachen, Lorenzo. Du hattest gestern den OFEN voller GESCHIRR.
    lorenzo: Und es ist SAUBER geworden! Bei zweihundert Grad!`)},
 hs:[
  {id:'raus',n:'Ausgang',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,look:'Der Ausgang ist nur ein Eingang. Raus geht es über die Kasse. Wie im Leben.',use:()=>D(`chris: Ohne Klopapier gehe ich nicht nach Hause. Nie wieder.`)},
  {id:'autom',n:'Pfandautomat',r:[150,106,96,190],at:[200,352],d:'use',look:'Ein Pfandautomat. Er nimmt nur, wen er mag.',use:()=>RAEUME.markt.pfand(),items:{pfand:()=>RAEUME.markt.pfand()}},
  {id:'ewagen',n:'Einkaufswagen',if:S=>!S.f.ewagen,r:[262,214,104,100],at:[320,360],d:'use',look:'Einkaufswagen, aneinandergekettet. Pfand: ein Euro.',use:()=>RAEUME.markt.wagen(),take:()=>RAEUME.markt.wagen(),open:()=>RAEUME.markt.wagen(),items:{muenze:()=>RAEUME.markt.wagen()}},
  {id:'klop',n:'Klopapier',if:S=>!S.f.klop,r:[416,62,62,40],at:[446,352],d:'take',look:'Die letzte Packung Klopapier! Ganz oben. Von wem auch immer dort hingestellt. Vermutlich vom Teufel.',take:()=>RAEUME.markt.klopapier(),use:()=>RAEUME.markt.klopapier()},
  {id:'regal',n:'Regal mit Sonderangeboten',r:[384,108,126,186],at:[446,352],d:'look',look:['"Nur heute: Aufblasbarer Flamingo, 9,99."','Lorenzo steht schon sehr lange davor. Er flüstert mit ihm.']},
  {id:'milch',n:'Kühlregal mit Milch',r:[526,92,112,202],at:[590,352],d:'take',look:'Milch. Dreieinhalb Prozent. So viel wie mein Akku.',take:()=>RAEUME.markt.milch(),use:()=>RAEUME.markt.milch(),open:()=>RAEUME.markt.milch()},
  {id:'gemuese',n:'Gurken',r:[656,226,90,82],at:[700,358],d:'take',look:'Gurken. Auf dem Schild steht: "Gurke: Taste 47. Zucchini: Taste 74. Bitte NICHT verwechseln!"',take:()=>RAEUME.markt.gurke(),use:()=>RAEUME.markt.gurke()},
  {id:'waage',n:'Waage',r:[752,186,48,90],at:[776,356],d:'use',look:'Eine Gemüsewaage mit neunundneunzig Tasten. Für ein Gemüse.',use:()=>RAEUME.markt.wiegen(),items:{gurke:()=>RAEUME.markt.wiegen()}},
  {id:'kasse',n:'Zur Kasse',r:[816,54,118,250],at:[870,354],dir:1,d:'use',exit:1,use:()=>go('kassem',100,356,1)},
  {a:'krause',at:[490,360],dir:1,d:'talk',look:'Herr Krause steht vor der Milch und liest Haltbarkeitsdaten. Laut.',async talk(){for(;;){const a=await choose([['Dürfte ich kurz an die Milch?',0],['Was suchen Sie denn?',1],['Hinter Ihnen spielt ein Kind mit einem Ball!',2],['Ich komme wieder.','x']]);
    if(a==0)await D(`krause: Eine nach der anderen! Ich bin erst bei Februar.`);if(a==1)await D(`krause: Die mit dem längsten Datum. Ich will etwas, das mich überlebt.`);if(a==2)await D(`krause: Das notiere ich NACH der Milch.
       ich: Den bekommt nur etwas noch Wichtigeres hier weg. Zum Beispiel eine zweite Kasse.`);if(a=='x')return}}},
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Lorenzo im Supermarkt. Wie ein Kind im Bällebad, nur mit Bankkarte. Meiner.',talk:()=>F().klopv&&!F().klop?RAEUME.markt.hoch():RAEUME.wohn.plausch()}
 ],
 async pfand(){const f=F();if(!has('pfand'))return D(`ich: Er hat alles bekommen. Er sieht trotzdem unzufrieden aus.`);f.pf=(f.pf||0)+1;sfx('tasten');if(f.pf==1)return D(`ich: Flasche rein ... Flasche raus. "Bitte Boden zuerst."
     lorenzo: Das sage ich morgens auch immer.`);if(f.pf==2)return D(`ich: Boden zuerst ... "Bitte Etikett nach oben." Er SPIELT mit mir.`);
  drop('pfand');sfx('kasse');give('bon');await D(`ich: Etikett oben, Boden zuerst, dabei freundlich lächeln ... ER NIMMT SIE!
     ich: Ein Bon über genau einen Euro. Elf Minuten Arbeit.`)},
 async wagen(){const f=F();if(!has('muenze'))return D(`ich: Ein Euro Pfand. Und ich habe nur Karte und Pfandflaschen.`);drop('muenze');f.ewagen=1;sfx('kasse');redraw();await D(`lorenzo: ICH SCHIEBE!
     chris: Langsam!
     lorenzo: Er zieht nach links! Er hat CHARAKTER!`)},
 async braucht(){if(F().ewagen)return false;await D(`chris: Alles auf dem Arm? Beim letzten Mal lag ich unter den Konserven. Erst einen Wagen.`);return true},
 async milch(){const f=F();if(f.milch)return D(`ich: Milch haben wir. Zu viel Milch ist auch nur Käse mit Anlauf.`);if(!f.kasse2)return D(`krause: Nicht drängeln! Ich bin erst bei Februar!`);if(await RAEUME.markt.braucht())return;f.milch=1;sfx('plopp');await D(`chris: Milch. Eins von drei.
     lorenzo: Ich habe Kakao dazugelegt. Der war einsam.`)},
 async klopapier(){const f=F();if(await RAEUME.markt.braucht())return;f.klopv=1;return D(`chris: Hngh ... zu hoch! Mir fehlen genau EIN LORENZO.
     lorenzo: Ich habe Höhenangst.
     ich: Ich muss ihn überreden.`)},
 async hoch(){const f=F();const a=await choose([['Räuberleiter! Du nach oben!',0],['Von da oben sieht man das Tiefkühlregal.',1],['Es ist das LETZTE Klopapier, Lorenzo.',2]]);
  if(a==0)return D(`lorenzo: Warum nicht du nach oben?
     chris: Weil ich dich dann nie wieder sehe. Du würdest weggehen.`);if(a==2)return D(`lorenzo: Ich habe Servietten. Und Mut.
     chris: Ich leider nicht.`);
  f.klop=1;await D(`lorenzo: Wirklich? PIZZA auch?`);sfx('plopp');Spiel.wackel('chris');redraw();await D(`chris: Du ... stehst ... auf ... meinem ... OHR ...
     lorenzo: HAB ES! Und ich sehe Salami! UND VIER KÄSE!`)},
 async gurke(){const f=F();if(f.gurke||has('gurke'))return D(`ich: Eine Gurke. Auf der Liste steht EINE.`);if(await RAEUME.markt.braucht())return;sfx('plopp');give('gurke');await D(`ich: Eine Gurke. Krumm, aber ehrlich. Jetzt noch wiegen.`)},
 async wiegen(){const f=F();if(!has('gurke'))return D(`lorenzo: *steigt auf die Waage*
     chris: Runter da.
     lorenzo: Ich bin 389 Euro wert!`);const a=await choose([['74','z'],['47','ok'],['99','x'],['Ich schaue noch mal nach.','weg']]);if(a=='weg')return D(`ich: Die Nummer steht auf dem Schild bei den Gurken.`);sfx('tasten');await wait(400);if(a=='z')return D(`ich: "Zucchini." Nein! Das sind zwei völlig verschiedene Enttäuschungen!`);if(a=='x')return D(`ich: "Personalrabatt nur für Personal." Schade.`);
  drop('gurke');f.gurke=1;sfx('ding');await D(`chris: 47! Gurke, 312 Gramm. Etikett drauf, ab in den Wagen.
     lorenzo: Du bist so sexy, wenn du wiegst.`)}
},
kassem:{musik:3,walk:[60,900,346,390],
 cast:S=>[{id:'kassiererin',x:560,y:318,dir:-1}].concat(S.f.kasse2?[{id:'krause',x:800,y:350,dir:1}]:[]),
 async enter(){const f=F();if(f.i2)return;f.i2=1;await D(`kassiererin: Kasse zwei ist geschlossen. Kasse eins ist auch nur so ein Gefühl.`)},
 hs:[
  {id:'zurueck',n:'Zurück zu den Regalen',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:()=>go('markt',860,356,-1)},
  {id:'quengel',n:'Quengelware',r:[166,150,120,146],at:[230,354],d:'look',look:'Schokolade auf Augenhöhe von Kindern. Und von Lorenzo, wenn er sich anlehnt.',take:'Wenn ich jetzt etwas nehme, nimmt Lorenzo auch etwas. Es ist ein Naturgesetz.'},
  {id:'glocke',n:'Klingel "Zweite Kasse, bitte!"',r:[424,196,34,32],at:[400,356],dir:1,d:'use',look:'Eine Klingel. Man drückt sie, und irgendwo seufzt jemand.',use:()=>RAEUME.kassem.klingel()},
  {id:'band',n:'Kassenband',r:[300,226,210,60],at:[380,358],d:'use',look:'Das Kassenband. Hier wird man beurteilt.',use:()=>RAEUME.kassem.zahlen()},
  {a:'kassiererin',at:[470,358],dir:1,d:'talk',look:'Die Kassiererin. Sie scannt schneller, als ich denken kann.',talk:()=>RAEUME.kassem.reden(),items:{bon:()=>RAEUME.kassem.bon(),gurke:()=>D(`kassiererin: Nicht gewogen. Zurück ins Gemüse.`)}},
  {id:'ausgang',n:'Ausgang',r:[812,54,118,250],at:[866,356],dir:1,d:'use',exit:1,use:()=>D(`kassiererin: Erst zahlen, dann Freiheit.`)},
  {a:'krause',at:[730,360],dir:1,d:'talk',look:'Herr Krause wartet an Kasse zwei. Dort ist niemand. Er ist glücklich. Er ist ERSTER.',talk:()=>D(`krause: Nicht vordrängeln! Hier macht GLEICH jemand auf!`)},
  {a:'lorenzo',if:S=>S.f.duo,at:null,d:'talk',look:'Lorenzo im Supermarkt. Wie ein Kind im Bällebad, nur mit Bankkarte. Meiner.',talk:()=>RAEUME.wohn.plausch()}
 ],
 async klingel(){const f=F();sfx('gong');if(f.kasse2)return D(`kassiererin: Einmal reicht. Der Kollege ist auch nur ein Gerücht.`);f.kasse2=1;await wait(500);await D(`durchsage: Kasse ZWEI öffnet für Sie!
     krause: ICH WAR ERSTER!`,{krause:'Herr Krause (von weitem)'});put('krause',60,350,1);await walk('krause',800,350);await D(`kassiererin: Es kommt übrigens keiner.
     chris: Das weiß er. Es geht ihm um den Platz.`)},
 async bon(){drop('bon');sfx('kasse');give('muenze');await D(`kassiererin: Ein Euro Pfand. Möchten Sie spenden?
     chris: Ich brauche ihn für den Wagen.
     kassiererin: Das sagen die Reichen auch immer.`)},
 async reden(){const f=F();if(has('bon'))return RAEUME.kassem.bon();if(f.milch&&f.klop&&f.gurke)return RAEUME.kassem.zahlen();return D(f.ewagen?`kassiererin: Haben Sie alles?
     chris: Noch nicht. Aber Lorenzo hat schon zu viel.`:`kassiererin: Sammeln Sie Punkte?
     chris: Nein.
     kassiererin: Sammeln Sie irgendetwas?
     lorenzo: Erfahrungen!`)},
 async zahlen(){const f=F();if(!(f.milch&&f.klop&&f.gurke))return D(`chris: Moment. Die Liste: Milch, Klopapier, Gurke. Da fehlt noch was.`);
  await D(`kassiererin: Milch. Klopapier. Gurke. *piep* *piep* *piep*
     kassiererin: Vierzehn Tiefkühlpizzen. *piep* Ein aufblasbarer Flamingo. *piep* Ein ... Schlauchboot. *piep*
     chris: LORENZO!
     lorenzo: Die sind von alleine reingefallen!`);
  for(;;){const a=await choose([['Der Flamingo geht zurück.',0],['Alles zurück! ALLES! Außer der Liste!',1],['Zwei Pizzen, und wir reden nie wieder darüber.',2]]);
   if(a==0){await D(`lorenzo: Er heißt GÜNTER, Chris. Er hat schon einen NAMEN.
      kassiererin: Mit Namen kann ich ihn nicht zurücknehmen.`);continue}
   if(a==1){await D(`lorenzo: *Unterlippe zittert*
      kassiererin: Ich mache das seit zwanzig Jahren. Geben Sie ihm etwas, sonst weint er am Band.`);continue}
   break}
  await D(`lorenzo: Du bist der beste Mitbewohner der Welt.
     kassiererin: 19 Euro 47. Mit Karte?
     chris: Mit Reue.`);sfx('kasse');await wait(400);await D(`chris: Drei Sachen, Lorenzo. Es sollten DREI Sachen sein.
     lorenzo: Milch, Klopapier und Liebe. ... Oh. Wir haben die GURKE liegen lassen.`);return ch(11)}
},
buero:{musik:1,walk:[60,900,346,390],
 cast:S=>[{id:'chef',x:660,y:346,dir:-1}],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(12);await D(`chris: *HATSCHI!* Guten Morgen. *hust* Entschuldigung. *schnief*
     chef: Sie sind zu spät. Und Sie sind GRÜN.
     chris: Mein Mitbewohner hatte Gäste. Sie haben gesungen. Und dann geschwiegen. Beides sehr laut.
     chris: Ich muss nach Hause. Aber vorher rufe ich Lorenzo an. EINE Sache wird er ja schaffen.`)},
 hs:[
  {id:'tuerb',n:'Ausgang',r:[26,90,90,212],at:[80,354],dir:-1,d:'use',exit:1,use:()=>D(`chef: WOHIN?
     chris: Ich wollte nur ... die Tür streicheln.`)},
  {id:'telefonb',n:'Bürotelefon',r:[404,214,54,32],at:[430,358],d:'use',look:'Mein Bürotelefon. Es klingelt nur, wenn ich gerade esse.',use:()=>RAEUME.buero.anruf()},
  {id:'schreib',n:'Schreibtisch',r:[336,240,230,80],at:[430,358],d:'look',look:'Mein Schreibtisch. Der Stapel links ist dringend. Der Stapel rechts war mal dringend.'},
  {id:'kaffeeb',n:'Kaffeemaschine',r:[176,170,70,72],at:[230,352],d:'look',look:'Bürokaffee. Heiß wie die Sonne, dünn wie die Ausreden.',use:'Mit dieser Nase schmecke ich sowieso nur Temperatur.',items:{thermo:async()=>{const f=F();if(f.heiss)return D(`ich: Noch heißer, und ich gelte als Ofen.`);if(!f.gemessen)return D(`ich: Das Thermometer in den Kaffee? So weit bin ich noch nicht. Vielleicht reicht ja mein echtes Fieber.`);f.heiss=1;sfx('schluck');await D(`ich: Kurz eintauchen ... keiner schaut ...
      ich: 61 Grad. Das ist medizinisch gesehen Suppe.`)}}},
  {id:'kasten',n:'Erste-Hilfe-Kasten',r:[260,104,62,56],at:[290,352],d:'open',look:'Ein Erste-Hilfe-Kasten. Mit Pflastern, Gummibärchen und einem Thermometer.',open:()=>RAEUME.buero.kasten(),use:()=>RAEUME.buero.kasten(),take:()=>RAEUME.buero.kasten()},
  {id:'poster',n:'Motivationsposter',r:[430,78,120,90],at:[490,352],d:'look',look:['Ein Adler. Darunter steht: "Wer krank ist, hat nur zu viel Zeit."','Der Adler sieht auch nicht gesund aus.']},
  {a:'chef',at:[590,360],dir:1,d:'talk',look:'Mein Chef. Er war zuletzt 1998 krank. Es hat ihm nicht gefallen.',talk:()=>RAEUME.buero.chef(),items:{thermo:()=>RAEUME.buero.beweis()}}
 ],
 async anruf(){const f=F();if(f.anruf)return D(`ich: Ich habe ihm alles gesagt. EINE Sache. Was soll da schon passieren?`);sfx('ring');await wait(600);await D(`gegen: Hier Lorenzo, wer stört?
     chris: Ich bin's. Ich bin krank und komme früher heim. Du musst nur EINE Sache tun: Mach die SPÜLMASCHINE an.
     gegen: Verstanden. Bügeln.
     chris: SPÜL. MA. SCHI. NE.
     gegen: Ja, ja. Irgendwas mit Haushalt. Kein Problem! *plopp*
     chris: Was war das für ein Geräusch?
     gegen: Ein Bier. Ich meine: ein TIER. Ein Vogel.`,{gegen:'Lorenzo (am Telefon)'});f.anruf=1},
 async kasten(){if(has('thermo'))return D(`ich: Der Rest sind Pflaster. Gegen Lorenzo hilft kein Pflaster.`);sfx('plopp');give('thermo');await D(`ich: Ein Thermometer! Und die Gummibärchen sind schon weg. Montag.`)},
 async chef(){const f=F();if(has('thermo'))return RAEUME.buero.beweis();const a=await choose([['Ich bin krank. Ich möchte nach Hause.',0],['*HATSCHI!* Direkt in Ihre Richtung.',1],['Ich arbeite weiter.','x']]);if(a=='x')return;
  await D(a==0?`chef: Krank kann jeder sagen. Ich will ZAHLEN sehen.
     chris: Wie viel wollen Sie denn?
     chef: FIEBER, Chris. Ich will FIEBER sehen.`:`chef: Interessant. Das war fast ein Argument. Haben Sie Beweise?`)},
 async beweis(){const f=F();if(!f.gemessen){f.gemessen=1;return D(`chef: 38,2. Damit habe ich früher die Weihnachtsfeier organisiert.
     chef: Bei uns gilt man ab 39 als krank. Ab 40 als entschuldigt.
     ich: Ich brauche mehr Grad. Irgendwo in diesem Büro muss es doch etwas Heißes geben.`)}
  if(!f.heiss)return D(`chef: Immer noch 38,2. Strengen Sie sich mal an!`);if(!f.anruf)return D(`ich: Moment. Erst rufe ich Lorenzo an. Er soll die Spülmaschine anmachen, bevor ich heimkomme.`);
  drop('thermo');await D(`chef: Einundsechzig Komma ... EINUNDSECHZIG?!
     chris: Mir ist auch ein bisschen warm.
     chef: GEHEN SIE! Raus! Und fassen Sie NICHTS an, Sie sind ja BRENNBAR!
     chris: Lustig. Das Wort höre ich heute bestimmt nicht noch mal.`);return go('flur',90,356,1)}
},
neu:{musik:1,walk:[60,900,346,390],
 cast:S=>S.f.bolleweg?[{id:'kruemel2',x:700,y:352,dir:1}]:[{id:'bolle2',x:560,y:352,dir:-1},{id:'kruemel2',x:700,y:352,dir:1}],
 async enter(){const f=F();if(f.i7)return;f.i7=1;sfx('ring');await wait(300);await D(`chris: ... Hm? Wer ruft um VIER UHR MORGENS an?`)},
 hs:[
  {id:'handyn',n:'Handy',r:[418,220,36,26],at:[400,358],dir:1,d:'use',look:'Mein Handy. Es leuchtet wie ein schlechtes Gewissen.',use:()=>RAEUME.neu.anruf(),take:()=>RAEUME.neu.anruf()},
  {id:'bettn',n:'Bett mit Miriam',r:[150,212,250,106],at:[410,360],dir:-1,d:'look',look:'Miriam schläft. Wer sie um vier Uhr weckt, zieht auch gleich wieder um.',use:'Zurück ins Bett? Lorenzo sitzt mit der POLIZEI in einer leeren Wohnung. Leider.',talk:()=>D(`chris: *flüster* Miriam? Ich muss kurz rüber.
     gegen: Mmmh ... Lorenzo?
     chris: Lorenzo.
     gegen: ... Nimm die Leckerli mit ... in der Kiste ...`,{gegen:'Miriam (schläft halb)'})},
  {id:'kiste',n:'Umzugskiste',r:[448,248,84,72],at:[470,360],d:'open',look:'Eine Umzugskiste. Aufschrift: "Verschiedenes, Leckerli, Verschiedenes 2".',open:()=>RAEUME.neu.kiste(),use:()=>RAEUME.neu.kiste(),take:()=>RAEUME.neu.kiste()},
  {id:'fenstern',n:'Fenster',r:[604,76,110,110],at:[650,354],d:'look',look:'Drüben in der alten Wohnung brennt Licht. Man sieht drei Schatten. Einer fuchtelt. Das ist Lorenzo.'},
  {id:'laptopn',n:'Dennis\' Laptop',if:S=>!!S.f.bolleweg&&!S.f.laptop,r:[520,328,76,30],at:[500,362],dir:1,d:'take',look:'Der Laptop. Warm, leicht behaart, aber ganz.',use:()=>RAEUME.neu.laptop(),take:()=>RAEUME.neu.laptop()},
  {a:'bolle2',at:[470,362],dir:1,d:'look',look:'Bolle liegt auf Dennis\' Laptop. Er benutzt ihn als Heizkissen.',talk:()=>D(`chris: *flüster* Bolle. Runter. Bitte.
     bolle2: Grmpf.`),take:'Vierzig Kilo Hund, vier Uhr nachts, barfuß. Nein.',items:{leckerli:()=>RAEUME.neu.locken()}},
  {a:'kruemel2',at:[760,362],dir:-1,d:'look',look:S=>S.f.hose?'Krümel. Beraubt. Er wird das nicht vergessen.':'Krümel schläft auf meiner HOSE. Er hat sich eingerollt wie ein Gürtel.',talk:()=>RAEUME.neu.hose(),take:()=>RAEUME.neu.hose(),items:{leckerli:()=>D(`ich: Er schläft zu tief für Leckerli. Der hier braucht ein WORT.`)}},
  {id:'tuern',n:'Tür',r:[812,54,118,250],at:[866,354],dir:1,d:'use',exit:1,use:()=>RAEUME.neu.raus()}
 ],
 async anruf(){const f=F();if(f.anruf)return D(`ich: Aufgelegt. Sie hat "sofort" gesagt. In Großbuchstaben.`);f.anruf=1;await D(`gegen: Polizei, Wachtmeisterin Blau. Spreche ich mit Chris?
     chris: Kommt darauf an, was Lorenzo gemacht hat.
     gegen: Es gab eine Auseinandersetzung mit einem Herrn Dennis. Kommen Sie bitte herüber. Und bringen Sie den LAPTOP mit.
     lorenzo: CHRIS! ICH HABE GEWONNEN! GLAUBE ICH!
     gegen: Sofort, bitte.`,{gegen:'Polizei (am Telefon)',lorenzo:'Lorenzo (im Hintergrund)'});await D(`ich: Laptop, Hose, Schuhe. In dieser Reihenfolge. Und LEISE.`)},
 async kiste(){const f=F();if(has('leckerli')||f.bolleweg)return D(`ich: Jetzt nur noch "Verschiedenes 2". Da traue ich mich nicht ran.`);sfx('plopp');give('leckerli');await D(`ich: Leckerli! Zwischen "Verschiedenes" und "Verschiedenes 2".`)},
 async locken(){const f=F();drop('leckerli');f.bolleweg=1;sfx('plopp');remove('bolle2');put('bolle',560,352,1);walk('bolle',830,350);await wait(900);remove('bolle');redraw();await D(`chris: *flüster* Hol's dir! Ganz leise!
     bolle: WUFF!
     chris: LEISE!
     gegen: ... Lorenzo ...
     chris: Schlaf weiter. Alles gut.`,{gegen:'Miriam (schläft halb)',bolle:'Bolle'})},
 async laptop(){const f=F();f.laptop=1;sfx('ding');give('laptop');redraw();await D(`ich: Dennis' Laptop. Vierzig Grad warm. Voller Hundehaare. Wie versprochen: in gutem Zustand.`)},
 async hose(){const f=F();if(f.hose)return D(`kruemel2: Zzzz.`);const a=await choose([['Bitte. Ich habe keine Hose an.',0],['Körbchen!',1],['Dann gehe ich eben ohne.',2]]);if(a==0)return D(`kruemel2: Zzzz.
     ich: Diskutieren bringt nichts. Miriam benutzt immer dieses eine Wort ...`);if(a==2)return D(`ich: Zur Polizei? Ohne Hose? Davon gibt es schon genug Fotos.`);f.hose=1;sfx('plopp');await D(`kruemel2: ... *gähn* ... *rollt zur Seite*
     ich: Meine Hose! Etwas zerknittert. Wie ihr Besitzer.`)},
 async raus(){const f=F();if(!f.anruf)return D(`ich: Erst mal schauen, wer da überhaupt anruft.`);if(!f.laptop)return D(`ich: Ohne Laptop brauche ich da gar nicht aufzutauchen.`);if(!f.hose)return D(`ich: Stopp. HOSE. Der Rest der Welt trägt Hose.`);return go('haustuer',800,354,-1)}
}
});

Object.assign(KOMBI,{
 'bierkasten+oeffner':async()=>{drop('bierkasten');drop('oeffner');sfx('plopp');await wait(200);sfx('plopp');give('bierauf');await D(`ich: Plopp. Plopp. Plopp. Das schönste Geräusch des Feierabends.`)},
 'schraube+schrankteile':'Irgendwo hat sie gefehlt. Oder sie war schon immer zu viel. Wie Lorenzo.',
 'karton+kaktus':'Herbert auf dem Karton? Er sieht aus wie ein sehr kleiner Diktator.',
 'saft+wein':'Einer von beiden ist 1961 vergraben worden. Der andere kommt aus dem Angebot.'
});
Object.assign(SELBST,{
 marsh:async()=>{const f=F();if(!f.laut3)return D(`ich: Naschen? Später.`);f.stoepsel=1;drop('marsh');sfx('plopp');await D(`ich: Links einer, rechts einer ... Sie passen PERFEKT.
   ich: ... Hallo? HALLO? Ich höre mich nicht! WUNDERBAR!`)},
 kaltkaffee:async()=>{drop('kaltkaffee');F().wach=1;sfx('schluck');await D(`ich: *schluck* ... *kau* ...
   ich: WOAH! ICH KANN DIE ZEIT RIECHEN! ICH BIN SO WACH!`)},
 thermo:'38,2 Grad. Ich bin offiziell lauwarm.',
 leckerli:'... Knusprig. Ein Hauch von Rind. Das bleibt unter uns.',
 wein:'Aufmachen? Heute ist nichts Großes passiert. Nur etwas Heißes.',
 zahnpasta:'Meine Zähne sind sauber. Diese Wand nicht.',
 gutschein:'Er gilt für eine Person. Lorenzo hat ihn schon abgeleckt.',
 regenschirm:'Hier drin? Das bringt Unglück. Und ich bringe schon genug mit.',
 hantel:'Einmal heben ... und einmal stehen lassen.'
});

function tippWG(S){const f=S.f,h=i=>S.inv.includes(i),k=S.scene=='kueche';
 switch(S.ch){
 case 8: if(!f.auf){if(h('wschluessel'))return ['Ins Haus kommen','Benutze die Haustür. Der Schlüssel passt.'];if(!f.wurf)return ['Ins Haus kommen','Klingle bei Chris.'];return ['Den Schlüssel aus dem Baum holen',h('regenschirm')?'Benutze den Regenschirm mit dem Baum.':'In Lorenzos Gepäck steckt etwas Langes zum Angeln.']}
  if(!f.haufen)return ['Das Gepäck hochtragen','Nimm jetzt das restliche Gepäck.'];
  if(h('konsole'))return ['Für alles einen Platz finden','Die Konsole gehört an den Fernseher im Wohnzimmer.'];if(h('kaktus'))return ['Für alles einen Platz finden','Der Kaktus braucht Licht. Stell ihn ans Balkonfenster.'];
  return ['Für alles einen Platz finden',f.kammer?'Vor dem Sofa fehlt ein Couchtisch. Der Karton ist eckig genug.':'Probiere für den Karton zuerst die Besenkammer im Flur.'];
 case 9: if(!f.batt)return ['Den Endgegner besiegen',h('batterien')?'Benutze die Batterien mit dem Fernseher.':f.leerc?'Im Schlafzimmer tickt ein Wecker. Er braucht seine Batterien nicht so dringend.':'Setz dich aufs Sofa und spiel.'];
  if(f.ruf==1)return ['Chris beruhigen',f.saug?'Geh jetzt ans Handy.':h('sauger')?'Benutze den Staubsauger mit der Steckdose im Wohnzimmer.':'Der Staubsauger steht in der Besenkammer im Flur.'];
  if(f.ruf==2)return ['Eine saubere Küche vortäuschen',h('geschirr')?'Versteck das Geschirr im Backofen.':'Nimm den Geschirrberg in der Küche.'];
  if(f.ruf==3)return ['Die Bewerbung abschicken','Benutze den Laptop auf dem Küchentisch.'];return ['Den Endgegner besiegen','Zurück aufs Sofa und weiterspielen.'];
 case 10: if(!f.ewagen){if(h('muenze'))return ['Einen Einkaufswagen holen','Benutze den Euro mit den Einkaufswagen.'];if(h('bon'))return ['Einen Einkaufswagen holen','Die Kassiererin zahlt den Pfandbon aus.'];return ['Einen Einkaufswagen holen','Steck die Pfandflaschen in den Automaten. Notfalls mehrmals.']}
  if(!f.milch)return ['Milch, Klopapier, Gurke',f.kasse2?'Der Weg zur Milch ist frei.':'Herr Krause blockiert die Milch. An der Kasse gibt es eine Klingel für eine zweite Kasse.'];
  if(!f.klop)return ['Milch, Klopapier, Gurke',f.klopv?'Rede mit Lorenzo. Von oben sieht man das Tiefkühlregal.':'Das Klopapier liegt ganz oben im Regal. Versuch es zu nehmen.'];
  if(!f.gurke)return ['Milch, Klopapier, Gurke',h('gurke')?'Wiege die Gurke. Die Nummer steht auf dem Schild bei den Gurken: 47.':'Nimm eine Gurke aus der Gemüsekiste.'];return ['Bezahlen','Rede mit der Kassiererin.'];
 case 11: if(!f.muede){if(!f.fabi)return ['Die Gäste versorgen',h('bierauf')?'Gib Fabi das offene Bier.':h('bierkasten')&&h('oeffner')?'Benutze den Öffner mit dem Bier.':'Bier steht im Kühlschrank, ein Öffner liegt im Küchenschrank.'];if(!f.florentin)return ['Die Gäste versorgen',h('chips')?'Gib Florentin die Chips.':'Lorenzo versteckt Chips in der Besenkammer.'];return ['Die Gäste versorgen',f.wlan?'Sag Phil das WLAN-Passwort.':'Das WLAN-Passwort für Phil steht auf dem Router im Flur.']}
  if(!f.laut1)return ['Schlafen','Geh ins Schlafzimmer und leg dich ins Bett.'];if(!f.strom)return ['Schlafen','Schalte am Sicherungskasten im Flur das Wohnzimmer ab.'];if(!f.laut2)return ['Schlafen','Zurück ins Bett.'];if(!f.still)return ['Schlafen','Schlag Florentin ein Spiel vor: Wer zuerst ein Geräusch macht, zahlt.'];if(!f.laut3)return ['Schlafen','Zurück ins Bett.'];if(!f.stoepsel)return ['Schlafen',h('marsh')?'Benutze die Marshmallows mit Chris selbst.':'Im Küchenschrank gibt es Marshmallows. Sie sind weich und schalldicht.'];return ['Schlafen','Jetzt aber ins Bett.'];
 case 12: if(S.scene=='buero'){if(!f.anruf)return ['Krank nach Hause dürfen','Ruf Lorenzo mit dem Bürotelefon an.'];if(!h('thermo'))return ['Krank nach Hause dürfen','Der Chef will Beweise. Im Erste-Hilfe-Kasten liegt ein Thermometer.'];return ['Krank nach Hause dürfen',f.heiss||!f.gemessen?'Zeig dem Chef das Thermometer.':'Halte das Thermometer in den heißen Kaffee.']}
  if(!f.aus)return ['Den Brand verhindern','Zieh im Wohnzimmer den Stecker aus der Steckdose.'];if(!f.eisen)return ['Das heiße Bügeleisen wegräumen',h('topflappen')?'Benutze die Topflappen mit dem Bügeleisen.':'In der Küche hängen Topflappen.'];
  if(!f.wein)return ['Opas Wein retten',h('saft')?'Gib Lorenzo den Traubensaft.':'Lorenzo gibt die Flasche nur für eine andere her. Im Kühlschrank steht Traubensaft.'];
  if(!f.voll)return ['Die Spülmaschine anmachen',h('teller')?'Räum das Geschirr in die Spülmaschine.':'Das schmutzige Geschirr steht auf dem Küchentisch.'];return ['Die Spülmaschine anmachen',h('tabs')?'Benutze den Tab mit der Spülmaschine.':'Unter der Spüle liegen die Tabs.'];
 case 13: if(!f.nacht){if(!f.schuhe)return ['Miriams Liste abarbeiten',h('schuh')?'Stell den Schuh ins Regal an der Garderobe.':h('leckerli')?'Gib Bolle das Leckerli.':'Bolle hat einen Schuh. In der Küche steht ein Glas mit Leckerli zum Tauschen.'];if(!f.waesche)return ['Miriams Liste abarbeiten','Sortiere die Wäsche in der Küche: Bunt zu bunt, Wolle von Hand.'];return ['Miriams Liste abarbeiten',f.kommando?'Sag Krümel auf dem Sofa das Wort "Körbchen!".':'Frag Miriam, wie man den Hund vom Sofa bekommt.']}
  if(!f.hoer)return ['Endlich schlafen','Leg dich aufs Sofa.'];if(!f.geoelt)return ['Endlich schlafen',h('oel')?'Benutze das Öl mit der Schlafzimmertür im Flur.':'Das Bett quietscht. Im Küchenschrank steht Öl.'];if(!f.pappe)return ['Endlich schlafen',h('eierkartons')?'Benutze die Eierkartons mit der Küchenwand zum Schlafzimmer.':'Eierkartons dämpfen Schall. Schau in den Kühlschrank.'];return ['Endlich schlafen','Die Besenkammer im Flur ist klein, dunkel und still.'];
 case 14: if(!f.l1){if(h('matratze'))return ['Die Matratze umziehen',f.gruen?'Trag die Matratze zum Haus gegenüber.':'Drück unten auf der Straße den Knopf an der Ampel.'];return ['Die Matratze umziehen',h('gurt')?'Benutze den Spanngurt mit der Matratze.':'In der Besenkammer liegt ein Spanngurt.']}
  if(!f.l2){if(h('schrankteile'))return ['Den Kleiderschrank umziehen',h('rollbrett')?'Ab über die Straße damit.':'Leih dir das Rollbrett von Herrn Krause. Er freut sich, wenn Lorenzo auszieht.'];return ['Den Kleiderschrank umziehen',h('inbus')?'Benutze den Inbusschlüssel mit dem Kleiderschrank.':'Im Küchenschrank liegt der Inbusschlüssel.']}
  if(!f.sofaDa)return ['Das Sofa samt Lorenzo umziehen',f.duo?'Geh ins Wohnzimmer zum Sofa.':h('leinen')?'Benutze die Hundeleinen mit Lorenzo auf dem Sofa.':'Miriam hat zwei starke Hunde. An der Garderobe im Flur hängen die Leinen.'];return ['Das Sofa samt Lorenzo umziehen','Ab über die Straße zum Haus gegenüber.'];
 case 15: if(S.ctrl=='lorenzo'){if(!f.wach)return ['Wach bleiben',h('kaltkaffee')?'Benutze den Kaffee mit Lorenzo selbst.':h('pulver')?'Benutze das Kaffeepulver mit der Spüle.':'Im Küchenschrank steht noch Kaffeepulver.'];return ['Dennis erwischen',f.dunkel?'Setz dich auf den Campingstuhl und warte.':'Mach das Licht im Wohnzimmer aus.']}
  if(S.scene=='neu'){if(!f.anruf)return ['Ans Telefon gehen','Benutze das Handy.'];if(!f.laptop)return ['Den Laptop holen',f.bolleweg?'Nimm den Laptop.':h('leckerli')?'Gib Bolle das Leckerli.':'Bolle liegt auf dem Laptop. In der Umzugskiste sind Leckerli.'];if(!f.hose)return ['Eine Hose anziehen','Krümel hört auf ein Wort: "Körbchen!"'];return ['Lorenzo helfen','Geh durch die Tür und über die Straße.']}
  if(f.geklaert)return ['Durchatmen','Stell dich mit Lorenzo ans Balkonfenster.'];if(S.scene!='wohn')return ['Lorenzo helfen','Geh in die alte Wohnung und dort ins Wohnzimmer.'];return ['Den Streit schlichten','Rede mit der Polizistin. Laptop gegen Schlüssel.'];
 default: if(!f.pizza)return ['Die Wohnung ausräumen',h('saecke')?'Benutze die Müllsäcke mit den Pizzakartons.':'In der Besenkammer liegen Müllsäcke.'];if(!f.ordner)return ['Die Wohnung ausräumen','Unter den Pizzakartons lag ein Ordner. Schau hinein.'];if(!f.becken)return ['Die Wohnung ausräumen',h('gabel')?'Benutze die Gabel mit dem Planschbecken.':'Das Planschbecken muss platzen. Im Küchenschrank liegt eine Gabel.'];if(!f.hantel)return ['Die Wohnung ausräumen','Versuch die Hantelbank zu nehmen. Versprich Lorenzo danach die Schrumpelkammer.'];
  if(!f.krweg)return ['Alles in den Container werfen','Herr Krause bewacht unten den Container. Biete ihm etwas zum Behalten an.'];if(!(f.wmuellsack&&f.wbecken&&f.whantel))return ['Alles in den Container werfen','Benutze den Container auf der Straße.'];if(!f.zu)return ['Die Wohnung vorzeigbar machen','Benutze die Zahnpasta mit dem Loch in der Wohnzimmerwand.'];return ['Die Wohnung übergeben','Schau noch einmal ins Wohnzimmer.'];
 }}
