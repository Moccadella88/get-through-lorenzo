const {chromium,devices}=require('playwright');
const mode=process.argv[2]||'desktop',lang=process.argv[3]||'de',nur=+process.argv[4]||0;
const V={desktop:{viewport:{width:1280,height:800}},hoch:{viewport:{width:390,height:760},hasTouch:true,isMobile:true,deviceScaleFactor:2},quer:{viewport:{width:844,height:390},hasTouch:true,isMobile:true}}[mode];
// Schritte: [verb|null, hotspot] | ['i',item,hotspot] | ['k',item,item] | ['ich',item] | c: Antworten
const L=[
 [null,'zoll'],['talk','stempel',['gesicht','form','ende']],['take','formulare'],[null,'zurueck'],
 ['take','kaugummi'],['take','putz'],['k','kaugummi','franse'],['i','salzstange','schlaefer'],['k','stift','formular',['1']],['ich','peruecke'],[null,'zoll'],['i','formularvoll','stempel'],
 {ch:2},['use','telefon'],['talk','griesgram',['gut','ja']],['use','telefon'],['i','bierdeckel','lampe'],['use','telefon'],
 {ch:3},[null,'taxi'],['use','auto'],['open','auto'],[null,'schild'],['talk','schaffner',['2','3']],[null,'weg'],[null,'toni'],[null,'schild'],['i','muenze','automat'],[null,'weg'],['i','kaffee','toni'],
 {ch:4},[null,'tuer',['w','x']],['i','ausweis','sperling'],['k','ausweis','duftbaum'],['i','duftausweis','sperling'],['i','karte','leser'],[null,'zurueck'],['i','karte','atm1'],[null,'shops'],['talk','gerda',['2','3']],[null,'atm'],[null,'zurueck'],['use','mikro',['1']],['look','tafel'],[null,'shops'],['i','karte','atm',['x']],['i','karte','atm',['ok']],[null,'zurueck'],[null,'sicher'],['i','geld','sperling'],
 {ch:5},['talk','griesgram',['1','1','1']],['i','geld','griesgram'],['talk','lorenzo'],['i','bierdeckel','griesgram'],['i','stift','kissen'],['i','bierdeckel','griesgram'],
 {ch:6},[null,'zurueck'],[null,'ausgang'],[null,'gepaeck'],['take','koffer'],['take','wagen'],['talk','gerda'],['i','peruecke','gerda'],['i','muenze','wagen'],[null,'zurueck'],[null,'ausgang',['1','2']],
 {ch:7},['use','bier'],['use','bier'],['use','bier'],['use','bier'],['talk','lorenzo'],['use','bier'],'ende'];
(async()=>{const b=await chromium.launch(),c=await b.newContext(V),p=await c.newPage();await p.addInitScript(l=>{if(!localStorage.getItem('lorenzo-demo-1l'))localStorage.setItem('lorenzo-demo-1l',l)},lang);const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));
 await p.goto('http://127.0.0.1:8123/index.html');await p.waitForTimeout(900);const shot=n=>p.screenshot({path:`tests/bilder/${mode}-${lang}-${nur}-${n}.png`});await shot('00titel');
 const tap=(x,y)=>V.hasTouch?p.touchscreen.tap(x,y):p.mouse.click(x,y), click=s=>V.hasTouch?p.tap(s):p.click(s);
 await click('#neu');await p.waitForTimeout(500);await shot('01karte');await p.waitForTimeout(3200);await shot('02rede');
 const frei=async(cs=[])=>{for(let i=0;i<900;i++){const s=await p.evaluate(()=>({b:Spiel.test.busy(),w:Spiel.test.wahl(),e:!document.querySelector('#abspann').hidden,wv:[...document.querySelectorAll('#wahl button')].map(x=>x.dataset.v)}));
   if(s.e)return 'ende';if(s.w&&s.wv.length){const v=cs.shift();if(v==null)throw Error('Unerwartete Wahl '+s.wv);await p.evaluate(v=>{const x=[...document.querySelectorAll('#wahl button')].find(b=>b.dataset.v===v);if(!x)throw Error('fehlt '+v);x.scrollIntoView();x.click()},v)}
   else if(s.b)await p.evaluate(()=>Spiel.test.skip());else return;await p.waitForTimeout(25)}throw Error('hängt')};
 const hs=async id=>{const q=await p.evaluate(id=>{const T=Spiel.test,h=T.spots().find(h=>(h.id||h.a)===id);if(!h)return null;const[x,y,w,g]=T.rect(h);T.pan(x+w/2);return [x,y,w,g]},id);if(!q)throw Error('kein Hotspot '+id+' in '+await p.evaluate(()=>Spiel.S.scene));await p.waitForTimeout(60);
   // Punkt suchen, der wirklich diesen Hotspot trifft
   const z=await p.evaluate(([x,y,w,g])=>Spiel.test.schirm(x+w/2,y+g*.3),q);await tap(...z)};
 let ch=1,sc='',n=2;try{await frei();if(nur){await p.evaluate(n=>{document.querySelector('#b-menue').click();document.querySelectorAll('#kapitel2 button')[n-1].click()},nur);await p.waitForTimeout(400);await frei();const a=nur==1?0:L.findIndex(x=>x.ch==nur),e=nur==7?L.length:L.findIndex(x=>x.ch==nur+1)+1;L.splice(e);L.splice(0,a)}
 for(const s of L){ if(s==='ende'){const r=await p.evaluate(()=>!document.querySelector('#abspann').hidden);console.log('ABSPANN',r);await shot('99ende');continue}
  if(s.ch){const g=await p.evaluate(()=>Spiel.S.ch);if(g!==s.ch)throw Error(`Kapitel ${g} statt ${s.ch}`);console.log('Kapitel',g);continue}
  const now=await p.evaluate(()=>Spiel.S.ch+Spiel.S.scene);if(now!==sc){sc=now;await p.waitForTimeout(350);await shot(String(++n).padStart(2,'0')+now)}
  const vor=await p.evaluate(()=>JSON.stringify([Spiel.S.inv,Spiel.S.f,Spiel.S.scene]));
  let cs=[...(s.find(Array.isArray)||[])];
  if(s[0]=='i'){await click(`#inv [data-i=${s[1]}]`);await hs(s[2])}else if(s[0]=='k'){await click(`#inv [data-i=${s[1]}]`);await click(`#inv [data-i=${s[2]}]`)}
  else if(s[0]=='ich'){await click(`#inv [data-i=${s[1]}]`);const z=await p.evaluate(()=>{const S=Spiel.S;Spiel.test.pan(S.pos.x);return Spiel.test.schirm(S.pos.x,S.pos.y-90)});await tap(...z)}
  else{if(s[0])await click(`#verben [data-v=${s[0]}]`);await hs(s[1])}
  for(let i=0;i<120&&!(await p.evaluate(()=>Spiel.test.busy()));i++)await p.waitForTimeout(40);
  await frei(cs);const nach=await p.evaluate(()=>JSON.stringify([Spiel.S.inv,Spiel.S.f,Spiel.S.scene]));console.log(vor===nach?'  =':'  +',JSON.stringify(s));
 }}catch(e){console.log('FEHLER',e.message);await shot('fehler')}
 console.log('JS-Fehler:',errs.filter(e=>!/404/.test(e)));console.log('Ohne Uebersetzung:',await p.evaluate(()=>{for(const r in RAEUME)for(const h of RAEUME[r].hs){for(const k of['n','look','take','use','open','talk'])if(typeof h[k]=='string')tr(h[k]);else if(Array.isArray(h[k]))h[k].forEach(tr);for(const i in h.items||{})if(typeof h.items[i]=='string')tr(h.items[i])}for(const k in DINGE){tr(DINGE[k].n);if(typeof DINGE[k].look=='string')tr(DINGE[k].look)}for(const l of Object.values(FLOSKELN))l.forEach(tr);return[...FEHLT]}));const o=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);console.log('Überlauf',o);await b.close()})();
