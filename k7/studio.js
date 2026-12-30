// Le studio : boite a rythmes 16 pas, basse acide, accords house et la voix de Tonin en instrument
self.STUDIO=(()=>{
const $=i=>document.getElementById(i),P=['kick','clap','hat','snare','perc','basse','synth','voix'],NOM={kick:'Grosse caisse',clap:'Clap',hat:'Charley',snare:'Caisse claire',perc:'Percu',basse:'Basse',synth:'Synthé',voix:'Tonin'},COUL={kick:'#ff5d73',clap:'#ff9f43',hat:'#ffd84d',snare:'#ff7ac6',perc:'#a6e34a',basse:'#3ddc97',synth:'#49c8ff',voix:'#c79bff'},MEL={basse:1,synth:1,voix:1};
const NB=['La','Do','Ré','Mi','Sol','La','Do','Ré'],NS=['La','Do','Ré','Mi','Fa','Sol','La','Do'],NV=[45,48,50,52,55,57,60,62],CT=['kick','basse','synth'],POT=['c','r','s','e','g'];
// un motif = pour chaque piste 16 caracteres : . = rien, 1-8 = hauteur (ou simple frappe) ; k = les timbres
const D={
 entrepot:{b:138,c:.36,r:.35,s:0,e:.55,g:.75,k:[1,0,0],p:{kick:'1...1...1...1...',clap:'............1...',hat:'..1...1...1...1.',snare:'.......1........',perc:'...2..2...2..2.2',basse:'..11..11..11..13',synth:'...1..1.......1.',voix:'................'}},
 techhouse:{b:127,c:.42,r:.45,s:.26,e:.28,g:.70,k:[0,2,3],p:{kick:'1...1...1...1...',clap:'....1.......1...',hat:'..1...1...1...11',snare:'..............1.',perc:'1..1..2...1..12.',basse:'..1..13..61..1.2',synth:'...1..1....4..4.',voix:'................'}},
 rave:{b:148,c:.62,r:.30,s:0,e:.35,g:.85,k:[2,3,1],p:{kick:'1...1...1...1...',clap:'....1.......1...',hat:'1.1.1.1.1.1.1.1.',snare:'..............11',perc:'................',basse:'.111.111.111.333',synth:'1.....1.4...3...',voix:'................'}},
 melodique:{b:123,c:.40,r:.40,s:.10,e:.60,g:.60,k:[0,0,2],p:{kick:'1...1...1...1...',clap:'....1.......1...',hat:'..1...1...1...1.',snare:'................',perc:'.....3.....3..3.',basse:'..1...1...5...4.',synth:'1..3..5.1..3..7.',voix:'................'}},
 acide:{b:134,c:.28,r:.85,s:.08,e:.45,g:.60,k:[0,1,0],p:{kick:'1...1...1...1...',clap:'....1.......1..1',hat:'..1...1...1...1.',snare:'................',perc:'......1.......1.',basse:'1161.3118.1.4163',synth:'................',voix:'................'}}};
const STY=[['Entrepôt','entrepot'],['House','techhouse'],['Rave','rave'],['Mélodique','melodique'],['Acide','acide']];
const vide=()=>Object.fromEntries(P.map(p=>[p,'.'.repeat(16)])),clone=o=>JSON.parse(JSON.stringify(o)),regl=s=>({b:s.b,c:s.c,r:s.r,s:s.s,e:s.e,g:s.g,k:[...s.k]});
let E={...regl(D.techhouse),t:'Bonne année, on danse avec Tonin',n:'',p:'',d:'',m:[{...clone(D.techhouse.p),voix:'1..3..4.5...4...'},vide(),vide(),vide()],i:0,ch:false};
const nom=(x,l)=>CHANT.propre(x??'').trim().slice(0,l),ok=o=>{if(!o||!Array.isArray(o.m)||o.m.length!==4)return false;o.g??=.6;o.k=[0,1,2].map(i=>Math.max(0,Math.min(i?3:2,o.k?.[i]|0)));o.t=CHANT.propre(o.t??'');o.n=nom(o.n,30);o.p=nom(o.p,18);o.d=nom(o.d,18);o.i=Math.max(0,Math.min(3,o.i|0));return o.m.every(m=>P.every(p=>typeof m[p]==='string'&&/^[.1-8]{16}$/.test(m[p])))&&['b',...POT].every(k=>Number.isFinite(o[k]))};
const lis=()=>{try{const o=JSON.parse(localStorage.getItem('tonin-studio')||'0');if(ok(o))E=o}catch{}};lis();
const garde=()=>{if(dem)return;try{localStorage.setItem('tonin-studio',JSON.stringify(E))}catch{}};
// le morceau, paroles comprises, tient dans le lien
const code=()=>[Math.round(E.b),...['c','r','s','e'].map(k=>Math.round(E[k]*99)),E.ch?1:0,E.i,Math.round(E.g*99),...E.k].join('-')+'_'+E.m.map(m=>P.map(p=>m[p].replace(/\.{16}/,'z').replace(/(\.+)/g,x=>x.length>2?String.fromCharCode(96+x.length):x)).join('~')).join('!')+'_'+[E.t,E.n,E.p,E.d].map(x=>encodeURIComponent(x||'').replace(/%20/g,'+')).join('_').replace(/_+$/,'');
const decode=s=>{try{const[a,b,...t]=s.split('_'),n=a.split('-').map(Number),m=b.split('!').map(x=>{const v=x.split('~');return Object.fromEntries(P.map((p,i)=>[p,v[i]==='z'?'.'.repeat(16):v[i].replace(/[a-p]/g,c=>'.'.repeat(c.charCodeAt(0)-96))]))}),o={b:Math.max(90,Math.min(160,n[0])),c:n[1]/99,r:n[2]/99,s:n[3]/99,e:n[4]/99,ch:!!n[5],i:n[6]|0,g:n[7]==null?.6:n[7]/99,k:n.slice(8,11),...Object.fromEntries(['t','n','p','d'].map((x,i)=>[x,(t[i]||'').replace(/\+/g,' ')])),m};if(ok(o))return o}catch{}return null};
let actif=false,joue=false,piste='voix',jouant=0,dem=null,avant=null;const coups={},file=[];
// ------ les sons ------
let syl=[],is=0,chanteF=0,fr0=0;
const ALLEZ=CHANT.texte('allez');const phrase=async()=>{const s=syl=CHANT.texte(E.t);is=0;if(voice.ctx)await CHANT.prepare([...s,...ALLEZ]);if(s===syl)dessine()};
const muet=p=>dem&&!dem.on.includes(p);
const note=(s,t,T)=>{const k=s%16;if(!SONS.init())return;const X=SONS.P;
  if(k===0){if(dem)regie(s/16,t,T);else if(s>0&&E.ch&&(s/16)%2===0)for(let q=1;q<5;q++){const i=(jouant+q)%4;if(P.some(p=>/[1-8]/.test(E.m[i][p]))){jouant=i;break}}X.bus(E,T);if(is>=syl.length)is=0;fr0=0}
  if(dem?.pousse){const d=dem.pousse;E.c=d[0]+(d[1]-d[0])*Math.min(1,(s-dem.s0)/d[2])}
  if(k%2)t+=E.s*T*.62;const M=E.m[jouant],ev=[];let mot=null;for(const p of P){const v=M[p][k];if(v==='.'||muet(p))continue;const n=+v-1;ev.push(p);
    if(p==='kick')X.kick(t,E.k[0],T,E);if(p==='clap')X.clap(t,E.k[0]);if(p==='hat')X.hat(t,k%4===2,k%4===2?.30:.20);if(p==='snare')X.snare(t,.55);if(p==='perc')X.perc(t,n%3);
    if(p==='basse'){let l=1;while(l<4&&M.basse[(k+l)%16]==='.')l++;const a=k>0&&M.basse[k-1]!=='.';X.basse([33,36,38,40,43,45,48,50][n],t,T*(l===1?1.02:Math.min(l,E.k[1]===2?1.5:2.4)*.92),E.k[1],E,a)}
    if(p==='synth')X.synth([57,60,62,64,65,67,69,72][n],[0,1,1,0,1,0,0,1][n],t,T,E.k[2],E);
    if(p==='voix'&&is<syl.length){let l=1;while(l<8&&M.voix[(k+l)%16]==='.')l++;const y=syl[is],f=440*Math.pow(2,(NV[n]-69)/12),r=CHANT.rendu(y,f,T*l*(y.fin?.86:.97),y.i?fr0:0);if(r){X.chant(r.b,t-r.lead,E);fr0=f;mot=[is,T*l]}is++}}
  if(dem?.roule&&k%2===0)X.snare(t,.12+.45*(s-dem.s0)/dem.roule);
  file.push([t,k,ev,jouant,mot,dem?.dit]);if(dem)dem.dit=null};
const lance=()=>{if(!voice.ctx||!SONS.init())return;joue=true;jouant=E.i;is=0;file.length=0;SONS.ouvre();MUS.compose(note,E.b);if(!syl.length)phrase();SQ.tiens('machine');dessine()};
const arrete=()=>{if(dem)finDemo();joue=false;MUS.joue(null);SONS.ferme();file.length=0;pas=-1;paroles(-1);SQ.tiens(actif?'machine':null);dessine()};
let pas=-1;
// ------ la demo : un morceau qui se construit piste par piste ------
const DEMO={...regl(D.entrepot),c:.22,t:'Bonne année, bonne santé, on danse dans la machine',i:0,ch:false,m:[
 {...clone(D.entrepot.p)},
 {...clone(D.entrepot.p),synth:'1..1..1.4..4..3.'},
 {...vide(),synth:'1.....1.4.....3.',voix:'1..3..4.5...4...'},
 {...clone(D.entrepot.p),clap:'....1.......1...',synth:'1..1..1.4..4..3.',voix:'5..5..6.8...6...'}]};
const SC=[[0,0,['kick'],'D’abord, la grosse caisse.','kick'],[4,0,['kick','hat','clap','perc'],'Les percussions.','hat'],[8,0,['kick','hat','clap','perc','snare','basse'],'La grosse basse.','basse',{pousse:[.20,.44,96]}],[14,1,['kick','hat','clap','perc','snare','basse','synth'],'Le synthé, filtre qui s’ouvre.','synth',{pousse:[.26,.62,96]}],
 [20,2,['synth','voix'],'Là, je chante.','voix',{pousse:[.30,.45,80],amb:'aquarium'}],[27,2,['synth'],'Attention…','synth',{monte:1,pousse:[.45,.95,16],amb:'nuit'}],[28,3,P,'','voix',{amb:'laser',crash:1,pousse:[.50,.50,1]}],[36,3,P,'','basse',{crash:1,pousse:[.50,.75,128]}],[44,3,P,'À toi de jouer !','kick',{fin:1}]];
function regie(m,t,T){const q=SC.find(x=>x[0]===m);if(!q)return;const o=q[5]||{};dem.on=q[2];jouant=E.i=q[1];dem.s0=m*16;dem.pousse=o.pousse||null;dem.roule=o.monte?16:0;dem.dit={x:q[3],p:q[4],amb:o.amb,fin:o.fin};if(o.crash)SONS.P.crash(t);if(o.monte)SONS.P.monte(t,T*15.5);if(q[4]==='voix'||m===28)is=0}
function demo(){if(dem){stopDemo();return}if(joue)arrete();dem={avant:clone(E),on:['kick'],pousse:null,roule:0};E=clone(DEMO);phrase();lance();amb('neon')}
// la main sur l'ecran arrete le scenario, mais le morceau continue ; « Annuler » rend le tien
const finDemo=()=>{if(!dem)return;avant=dem.avant;dem=null;garde()};
const stopDemo=()=>{const a=dem.avant;dem=null;arrete();E=a;avant=null;garde();phrase();dessine()};
const amb=a=>{if(self.JOUETS)JOUETS.amb=a};
const photo=()=>{if(dem)finDemo();else avant=clone(E)};
// ------ une melodie faite pour la phrase ------
const RY={1:['1...............'],2:['1.......1.......','1.....1.........'],3:['1.....1.....1...','1...1...1.......'],4:['1...1...1...1...','1..1..1...1.....','1.....1.1.....1.'],5:['1..1..1.1...1...','1...1.1.1...1...'],6:['1..1..1.1..1..1.','1.1.1...1.1.1...'],7:['1.1.1.1.1..1..1.','1..1.11.1..1..1.'],8:['1.1.1.1.1.1.1.1.']};
function melodie(){const n=Math.max(1,CHANT.texte(E.t).length),me=n<=8?n<=6?1:2:Math.ceil(n/6),k=Math.min(8,Math.ceil(n/me)),h=tire(RY[k]);let v=tire([1,3,4,5]);const d=tire([-1,1]);let j=0;
  E.m[E.i].voix=[...h].map(c=>{if(c==='.')return c;j++;if(j>1)v+=hasard()<.22?0:hasard()<.68?d*(j>k/2?-1:1):tire([-2,2,3]);if(j===k&&hasard()<.6)v=tire([1,1,4]);v=v<1?2:v>8?6:v;return v}).join('');is=0}
// ------ l'interface : des pastilles, rien derriere ------
const el=(t,c,x)=>{const e=document.createElement(t);if(t==='button')e.type='button';if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const BT=[['b','Tempo',90,160],['c','Filtre',0,1],['r','Résonance',0,1],['s','Groove',0,1],['e','Écho',0,1],['g','Basse',0,1]];
function monte(){const R=$('studio');if(R.firstChild)return;
  const a=el('div','rang pistes');for(const p of['voix','kick','clap','hat','snare','perc','basse','synth']){const b=el('button','',{kick:'Kick',snare:'Caisse'}[p]||NOM[p]);b.setAttribute('aria-label',NOM[p]);b.dataset.p=p;b.style.setProperty('--k',COUL[p]);b.onclick=()=>{const i=CT.indexOf(p);if(piste===p&&i>=0){photo();E.k[i]=(E.k[i]+1)%SONS.NOMS[p].length;garde();dis_(NOM[p]+' : '+SONS.NOMS[p][E.k[i]])}else{if(dem)finDemo();piste=p;if(i>=0&&!vues['t'+p]){vues['t'+p]=1;dis_('Retouche « '+NOM[p]+' » pour changer de son.')}}dessine();if(!joue)essaie(p,'1')};a.append(b)}
  const g=el('div','pas');g.setAttribute('role','group');for(let i=0;i<16;i++){const b=el('button');b.dataset.i=i;b.append(el('span'));g.append(b)}
  const k=el('div','rang potards');for(const[q,n,lo,hi]of BT){const b=el('div','potard');b.tabIndex=0;b.setAttribute('role','slider');b.setAttribute('aria-label',n);b.dataset.q=q;b.setAttribute('aria-valuemin',lo);b.setAttribute('aria-valuemax',hi);b.append(el('i'),el('small','',n));let y0=null,v0;const met=v=>{if(dem)finDemo();E[q]=Math.max(lo,Math.min(hi,v));if(q==='b'){E.b=Math.round(E.b);MUS.tempo(E.b)}garde();dessine()};
     b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);y0=e.clientY-e.clientX*.6;v0=E[q]};b.onpointermove=e=>{if(y0!=null)met(v0+(y0-(e.clientY-e.clientX*.6))/150*(hi-lo))};b.onpointerup=b.onpointercancel=()=>y0=null;b.onkeydown=e=>{const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(d){met(E[q]+d*(hi-lo)/(q==='b'?60:20));e.preventDefault()}};k.append(b)}
  const w=el('form','paroles');const ip=el('input');ip.id='chanson';ip.maxLength=90;ip.autocomplete='off';ip.enterKeyHint='done';ip.placeholder='Écris ce que je dois chanter';ip.setAttribute('aria-label','Paroles à chanter');ip.value=E.t;
  const pose=(neuf)=>{const t=CHANT.propre(ip.value).trim();if(!t){ip.focus();return}if(!neuf&&t===E.t&&/[1-8]/.test(E.m[E.i].voix))return;photo();E.t=t;piste='voix';melodie();garde();if(!joue)lance();phrase();dessine()};
  w.onsubmit=e=>{e.preventDefault();ip.blur();pose(false)};ip.onfocus=()=>{if(dem)finDemo()};const ml=el('button','rond');ml.setAttribute('aria-label','Autre mélodie');ml.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 7h3l9 10h4M4 17h3l3-3.4M13 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>';ml.onclick=()=>pose(true);const ch=el('button','rond');ch.type='submit';ch.setAttribute('aria-label','Chanter');ch.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';w.append(ml,ip,ch);
  const c=el('div','rang motifs');for(const[n,d]of STY){const b=el('button','',n);b.onclick=()=>{photo();E.m[E.i]={...clone(D[d].p),voix:E.m[E.i].voix};Object.assign(E,regl(D[d]));MUS.tempo(E.b);garde();if(!joue)lance();dessine()};c.append(b)}
  const sur=el('button','','Surprise');sur.onclick=()=>{photo();surprise();if(!joue)lance();dessine()};c.append(sur);const c2=el('div','rang motifs');for(let i=0;i<4;i++){const b=el('button','lettre','ABCD'[i]);b.dataset.m=i;b.setAttribute('aria-label','Motif '+'ABCD'[i]);b.onclick=()=>{if(dem)finDemo();E.i=i;if(!E.ch)jouant=i;garde();dessine()};c2.append(b)}
  const bch=el('button','','Enchaîner');bch.id='sch';bch.onclick=()=>{if(dem)finDemo();E.ch=!E.ch;if(!E.ch)jouant=E.i;garde();dessine()};c2.append(bch);
  const cp=el('button','','Dupliquer');cp.setAttribute('aria-label','Copier ce motif dans le suivant');cp.onclick=()=>{photo();const j=(E.i+1)%4;E.m[j]=clone(E.m[E.i]);E.i=j;if(!E.ch)jouant=j;garde();dessine()};c2.append(cp);const ef=el('button','','Vider');ef.setAttribute('aria-label','Vider ce motif');ef.onclick=()=>{photo();E.m[E.i]=vide();garde();dessine()};c2.append(ef);
  const t=el('div','rang transport');const f=el('button','rond');f.id='sfin';f.setAttribute('aria-label','Quitter le studio');f.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';f.onclick=()=>self.fermeStudio();const j=el('button','rond');j.id='sjoue';j.onclick=()=>joue?arrete():lance();const de=el('button','mot','Démo');de.id='sdemo';de.onclick=demo;const ez=el('button','mot','Effacer');ez.id='seff';ez.onclick=()=>{if(dem)finDemo();if(avant){E=avant;avant=null;MUS.tempo(E.b);jouant=E.i;phrase()}else{photo();E.m=[vide(),vide(),vide(),vide()];E.i=jouant=0;E.ch=false;dis_('Tout est effacé.')}garde();dessine()};const s=el('button','rond');s.id='spart';s.setAttribute('aria-label','Partager le morceau');s.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';s.onclick=partage;t.append(f,de,j,ez,s);
  R.append(w,a,g,k,c,c2,t);
  // les pas : toucher allume, glisser vers le haut ou le bas change la note, glisser de cote en peint plusieurs
  let d=null;const case_=e=>{const x=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.pas button');return x?+x.dataset.i:-1},ecris=(i,v)=>{const m=E.m[E.i];m[piste]=m[piste].slice(0,i)+v+m[piste].slice(i+1);garde();dessine()};
  g.onpointerdown=e=>{const i=case_(e);if(i<0)return;e.preventDefault();if(dem)finDemo();else avant=null;g.setPointerCapture(e.pointerId);const v=E.m[E.i][piste][i];d={i,y:e.clientY,x:e.clientX,v,n:v==='.'?(dern[piste]||'1'):v,on:v==='.',mv:0,peint:0,vu:new Set([i])};if(d.on){ecris(i,d.n);if(!joue)essaie(piste,d.n)}};
  g.onpointermove=e=>{if(!d)return;const dy=d.y-e.clientY,dx=e.clientX-d.x;if(!d.mv&&Math.hypot(dx,dy)>12){d.mv=1;d.peint=!MEL[piste]||Math.abs(dx)>Math.abs(dy)}if(!d.mv)return;
    if(d.peint){const i=case_(e);if(i>=0&&!d.vu.has(i)){d.vu.add(i);ecris(i,d.on?d.n:'.');if(d.vu.size===2&&!d.on)ecris(d.i,'.')}}else{const n=String(Math.max(1,Math.min(8,+d.n+Math.round(dy/15))));if(E.m[E.i][piste][d.i]!==n){ecris(d.i,n);dern[piste]=n;if(!joue)essaie(piste,n)}}};
  g.onpointerup=g.onpointercancel=()=>{if(d&&!d.mv&&!d.on)ecris(d.i,'.');d=null};
  g.onclick=e=>{if(e.detail===0){const b=e.target.closest('button');if(b){const i=+b.dataset.i;ecris(i,E.m[E.i][piste][i]==='.'?(dern[piste]||'1'):'.')}}}}
const dern={};
const essaie=(p,n)=>{if(!voice.ctx||!SONS.init())return;SONS.ouvre();const e0=E,j0=jouant,i0=is;E={...E,m:[{...vide(),[p]:n+'.'.repeat(15)}],ch:false};jouant=0;is=0;try{note(16,voice.ctx.currentTime+.02,60/e0.b/4)}finally{E=e0;jouant=j0;is=i0;file.length=0}};
const hasard=()=>Math.random(),tire=l=>l[hasard()*l.length|0];
function surprise(){const o=clone(D[tire(STY)[1]]),m=o.p,mut=(p,k)=>m[p]=[...m[p]].map(c=>c==='.'?(hasard()<k?tire(MEL[p]?['1','1','2','3','4','6']:p==='perc'?['1','2','3']:['1']):'.'):hasard()<.10?'.':MEL[p]&&hasard()<.45?tire(['1','1','2','3','4','5','6','8']):c).join('');
  mut('hat',.10);mut('perc',.12);mut('basse',.10);mut('synth',.06);if(hasard()<.4)m.snare='............1..1';m.voix=E.m[E.i].voix;E.m[E.i]=m;Object.assign(E,regl(o));E.c=.25+.45*hasard();E.e=.2+.4*hasard();E.g=.5+.45*hasard();E.b+=Math.round(hasard()*6-3);E.k=[o.k[0],hasard()<.5?o.k[1]:hasard()*4|0,hasard()*4|0];MUS.tempo(E.b);garde()}
// ------ envoyer : un nom sur l'etiquette, et la cassette part ------
const titre=()=>{const l=E.t.replace(/[!?.,]+/g,'').split(' ').filter(Boolean);let o='';for(const w of l){if((o+' '+w).length>22)break;o=(o+' '+w).trim()}return o?o[0].toUpperCase()+o.slice(1):'Sans titre'};
function partage(){const d=$('envoi');$('enom').value=E.n||titre();$('epour').value=E.p||'';$('eok').textContent=navigator.share?'Envoyer':'Copier le lien';d.hidden=false}
async function envoie(){photo();avant=null;E.n=nom($('enom').value,30)||titre();E.p=nom($('epour').value,18);E.d=nom(self.MOI?.(),18);garde();const u=location.href.split(/[?#]/)[0]+'#son='+code(),t=`« ${E.n} »${E.p?', pour toi '+E.p:''}. Un morceau joué et chanté par Tonin K7. Monte le son !`;
  try{if(navigator.share){await navigator.share({title:E.n,text:t,url:u});$('envoi').hidden=true;return}}catch(x){if(x.name==='AbortError')return}
  try{await navigator.clipboard.writeText(t+' '+u);$('envoi').hidden=true;dis_('Lien copié : colle-le dans un message.')}catch{$('elien').hidden=false;$('elien').value=u;$('elien').select()}}
$('envoi').addEventListener('submit',e=>{e.preventDefault();envoie()});$('enon').addEventListener('click',()=>$('envoi').hidden=true);$('envoi').addEventListener('click',e=>{if(e.target===$('envoi'))$('envoi').hidden=true});
let ecoute=false;const JO=j=>j?'<svg viewBox="0 0 24 24"><path d="M7 6h10v12H7z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>';
let td=0;const vues={};const dis_=t=>{$('aide').textContent=t;clearTimeout(td);td=setTimeout(()=>{if(actif)$('aide').textContent=''},5000)},aide=()=>piste==='voix'?'Écris une phrase : je la chante. Chaque case allumée chante une syllabe.':MEL[piste]?'Touche une case, puis glisse vers le haut pour changer de note.':'Touche les cases. Glisse pour en remplir plusieurs.';
function dessine(){const R=$('studio');if(ecoute){$('ejoue').innerHTML=JO(joue);$('ejoue').setAttribute('aria-label',joue?'Arrêter':'Réécouter');return}if(!actif||!R.firstChild)return;const m=E.m[E.i];
  R.querySelectorAll('.pistes button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.p===piste);b.classList.toggle('plein',/[1-8]/.test(m[b.dataset.p]))});
  R.querySelectorAll('.pas button').forEach((b,i)=>{const v=m[piste][i],on=v!=='.';b.setAttribute('aria-pressed',on);b.style.setProperty('--k',COUL[piste]);b.style.setProperty('--h',on?(MEL[piste]?20+(+v)*10:100)+'%':'0%');const n=on&&MEL[piste]?(piste==='synth'?NS:NB)[+v-1]:'';b.firstChild.textContent=n;b.setAttribute('aria-label',`Pas ${i+1}${on?', '+(n||'actif'):''}`);b.classList.toggle('ici',joue&&i===pas&&(!E.ch||jouant===E.i))});
  if(document.activeElement!==$('chanson'))$('chanson').value=E.t;$('sdemo').setAttribute('aria-pressed',!!dem);$('seff').textContent=avant?'Annuler':'Effacer';R.querySelectorAll('.potard').forEach(b=>{const q=BT.find(x=>x[0]===b.dataset.q),f=(E[q[0]]-q[2])/(q[3]-q[2]);b.style.setProperty('--a',-135+270*f+'deg');b.style.setProperty('--f',f);b.setAttribute('aria-valuenow',q[0]==='b'?E.b:Math.round(f*100)/100);b.lastChild.textContent=q[0]==='b'?E.b+' bpm':q[1]});
  R.querySelectorAll('.lettre').forEach((b,i)=>{b.setAttribute('aria-pressed',i===E.i);b.classList.toggle('plein',P.some(p=>/[1-8]/.test(E.m[i][p])));b.classList.toggle('ici',joue&&i===jouant)});$('sch').setAttribute('aria-pressed',E.ch);
  $('sjoue').setAttribute('aria-label',joue?'Arrêter':'Jouer');$('sjoue').innerHTML=JO(joue);if(dem)return;const fam=piste==='voix'?'v':MEL[piste]?'m':'r';if(!vues[fam]){vues[fam]=1;dis_(aide())}}
// les paroles defilent en sous-titre, la syllabe chantee s'allume
let tp=0;function paroles(i){const d=$('say');clearTimeout(tp);if(i<0){if(d.dataset.ch){delete d.dataset.ch;d.classList.add('fini')}return}d.dataset.ch=1;d.classList.remove('fini');let a=i,b=i;while(a>0&&i-a<7)a--;while(a>0&&syl[a].i)a--;while(b<syl.length-1&&(b-a<13||!syl[b].fin))b++;d.textContent='';for(let j=a;j<=b;j++){const e=el(j===i?'b':'em','',syl[j].x+(syl[j].fin?' ':''));d.append(e)}tp=setTimeout(()=>paroles(-1),1600)}
return{coups,get chante(){return voice.ctx&&voice.ctx.currentTime<chanteF},demo,get demoEn(){return !!dem},get actif(){return actif},get joue(){return joue},get pas(){return pas},code,
 // appele a chaque image : fait coincider les gestes avec le son
 image(dt){for(const p of P)coups[p]=Math.max(0,(coups[p]||0)-dt*5.5);if(!joue||!voice.ctx)return;const t=voice.ctx.currentTime;let ch=false;while(file.length&&file[0][0]<=t){const f=file.shift();pas=f[1];f[2].forEach(p=>coups[p]=1);if(f[4]){chanteF=f[0]+f[4][1]*.7;paroles(f[4][0])}const x=f[5];if(x){piste=x.p;if(x.amb)amb(x.amb);if(x.x)dis_(x.x);if(x.fin)finDemo();$('studio').querySelector?.(`.pistes [data-p=${piste}]`)?.scrollIntoView({inline:'center',block:'nearest'})}ch=true}if(ch&&actif)dessine()},
 ouvre(){if(ecoute){ecoute=false;E.n=E.p=E.d='';garde()}actif=true;monte();$('studio').hidden=false;SQ.tiens('machine');phrase();dessine()},
 ferme(){ecoute=false;if(dem)finDemo();actif=false;$('studio').hidden=true;$('aide').textContent='';if(joue){SQ.tiens('techno')}else SQ.tiens(null)},
 lance,arrete,coupe(){if(joue)arrete()},depuis(h){const m=/^#son=(.+)$/.exec(h);if(!m)return false;const o=decode(decodeURIComponent(m[1]));if(!o)return false;const a=localStorage.getItem('tonin-studio');E=o;try{const q=a&&JSON.parse(a);if(ok(q))avant=q}catch{}return{n:o.n||titre(),p:o.p,d:o.d}},
 // un morceau recu : il est deja derriere la machine, sans les commandes
 recoit(){ecoute=actif=true;SQ.tiens('machine');return phrase()},
 async allez(){if(!voice.ctx||!SONS.init())return;SONS.ouvre();const X=SONS.P,t=voice.ctx.currentTime+.08,h=n=>440*Math.pow(2,(n-69)/12),a=CHANT.rendu(ALLEZ[0],h(50),.24,0),b=CHANT.rendu(ALLEZ[1],h(57),1.75,h(50));X.monte(t,2);if(a)X.chant(a.b,t,E);if(b)X.chant(b.b,t+.27-b.lead,E);chanteF=t+1.95;const d=$('say');d.className='';d.dataset.ch=1;d.textContent='';d.append(el('b','','Alleeeeeez !'));await new Promise(r=>setTimeout(r,2060));X.crash(voice.ctx.currentTime+.06);delete d.dataset.ch;d.classList.add('fini')},
 titre}})();
