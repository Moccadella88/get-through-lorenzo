/* Titelbild und Start */
const titelBild=()=>{document.querySelector('#titelbild').innerHTML=`<svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMax slice"><defs>${G2('z1','#2c1a5c','#ff7a4a')}</defs>`
 +R(0,0,960,600,'url(#z1)')+`<circle cx="480" cy="372" r="118" fill="#fff0b8"/>`
 +P('M0 400q130-70 260-30t240-20 220 10 240-40v300H0z','#7a2a62')+P('M0 440q200-50 420-10t540-24v200H0z','#4a1c4e')
 +P('M150 456V330h-18l-10-44h76l-10 44h-18v126z','#24103a')+R(126,294,68,20,'#ffe6a0')
 +`<g transform="rotate(-9 800 270)">${flieger(650,262,.5)}</g>`
 +P('M0 470H960V600H0Z','#241536')+P('M330 470H640L820 600H190Z','#ff9a5a','opacity=".28"')+P('M60 548h130l-14 16H34zM300 548h130l-6 16H288zM540 548h130l6 16H546zM780 548h130l22 16H796z','#ffd84a')
 +`<g transform="translate(640 560)">`+P('M-16 -128h-20M-18 -128L10 -18H100M4 -52h84','none','stroke="#dfe6ea" stroke-width="9" stroke-linecap="round"')+R(18,-92,76,58,'#b5652a',O)+P('M34 -92v58M78 -92v58','none','stroke="#5b3a20" stroke-width="5"')+`<circle cx="18" cy="-8" r="9" fill="#e8483f" ${O}/><circle cx="88" cy="-8" r="9" fill="#e8483f" ${O}/></g>`
 +`<g transform="translate(566 562) scale(1.12)">${dummy({...FIGUREN.lorenzo,id:'lorenzo'})}</g><g transform="translate(446 566) scale(1.18)">${dummy({...FIGUREN.chris,id:'chris'})}</g><g transform="translate(300 562) scale(1.2)">${dummy({...FIGUREN.griesgram,id:'griesgram'})}</g>`+P('M0 600V520l40-8 10 20h70l14 68zM960 600V500q-60 0-80 44l-60 12-10 44z',N)+'</svg>';
document.querySelector('#titelbild .peruecke')?.remove()};
titelBild();
/* Welche Fassung läuft hier? Auf GitHub Pages die Spielversion, sonst die Demo. */
const NUMMER='1.1',live=/\.github\.io$/.test(location.hostname),ver=document.querySelector('#version');
ver.innerHTML='<span></span> '+NUMMER;document.querySelector('#farbtipp').hidden=!/SamsungBrowser/.test(navigator.userAgent);ver.firstChild.dataset.de=live?'Spielversion':'Demoversion';
Spiel.init();
