// Le studio : boite a rythmes 16 pas, basse acide, accords house et la voix de Tonin en instrument
self.STUDIO=(()=>{
const $=i=>document.getElementById(i),P=['kick','clap','hat','snare','perc','basse','synth','voix'],NOM={kick:'Grosse caisse',clap:'Clap',hat:'Charley',snare:'Caisse claire',perc:'Percu',basse:'Basse',synth:'Synthé',voix:'Tonin'},COUL={kick:'#ff5d73',clap:'#ff9f43',hat:'#ffd84d',snare:'#ff7ac6',perc:'#a6e34a',basse:'#3ddc97',synth:'#49c8ff',voix:'#c79bff'},MEL={basse:1,synth:1,voix:1};
const MOTS=['Tonin','Santé','Encore','Techno','Oh','Hé','Ah','Pouet'],NB=['La','Do','Ré','Mi','Sol','La','Do','Ré'],NS=['La','Do','Ré','Mi','Fa','Sol','La','Do'];
// un motif = pour chaque piste 16 caracteres : . = rien, 1-8 = hauteur (ou simple frappe)
const D={techno:{b:132,c:.42,r:.62,s:.0,e:.35,p:{kick:'1...1...1...1...',clap:'....1.......1...',hat:'..1...1...1...1.',snare:'...............1',perc:'...1..1....1..1.',basse:'.11.3.1.61.1.4.2',synth:'..1.......3.....',voix:'................'}},
 house:{b:122,c:.62,r:.25,s:.30,e:.30,p:{kick:'1...1...1...1...',clap:'....1.......1...',hat:'..1...1...1...11',snare:'................',perc:'1..1..1...1..1..',basse:'1..1..3...1..5.4',synth:'1..1..1...4..4..',voix:'..............5.'}},
 acide:{b:128,c:.30,r:.88,s:.10,e:.42,p:{kick:'1...1...1...1...',clap:'....1.......1..1',hat:'1.1.1.1.1.1.1.1.',snare:'................',perc:'......1.......1.',basse:'1161.3118.1.4163',synth:'................',voix:'4...............'}}};
const vide=()=>Object.fromEntries(P.map(p=>[p,'.'.repeat(16)])),clone=o=>JSON.parse(JSON.stringify(o));
let E={b:122,c:.62,r:.25,s:.3,e:.3,m:[clone(D.house.p),vide(),vide(),vide()],i:0,ch:false};
const ok=o=>o&&Array.isArray(o.m)&&o.m.length===4&&o.m.every(m=>P.every(p=>typeof m[p]==='string'&&/^[.1-8]{16}$/.test(m[p])))&&['b','c','r','s','e'].every(k=>Number.isFinite(o[k]));
const lis=()=>{try{const o=JSON.parse(localStorage.getItem('tonin-studio')||'0');if(ok(o))E=o}catch{}};lis();
const garde=()=>{try{localStorage.setItem('tonin-studio',JSON.stringify(E))}catch{}};
// le morceau tient dans le lien
const code=()=>[Math.round(E.b),...['c','r','s','e'].map(k=>Math.round(E[k]*99)),E.ch?1:0,E.i].join('-')+'_'+E.m.map(m=>P.map(p=>m[p].replace(/\.{16}/,'z').replace(/(\.+)/g,x=>x.length>2?String.fromCharCode(96+x.length):x)).join('~')).join('!');
const decode=s=>{try{const[a,b]=s.split('_'),n=a.split('-').map(Number),m=b.split('!').map(x=>{const v=x.split('~');return Object.fromEntries(P.map((p,i)=>[p,v[i]==='z'?'.'.repeat(16):v[i].replace(/[a-p]/g,c=>'.'.repeat(c.charCodeAt(0)-96))]))}),o={b:Math.max(90,Math.min(150,n[0])),c:n[1]/99,r:n[2]/99,s:n[3]/99,e:n[4]/99,ch:!!n[5],i:Math.max(0,Math.min(3,n[6]|0)),m};if(ok(o))return o}catch{}return null};
let actif=false,joue=false,piste='kick',jouant=0;const coups={},file=[],sons=[];
// ------ les sons ------
const note=(s,t,T)=>{const X=MUS.outils,m=E.m[jouant],k=s%16;if(k===0&&s>0&&E.ch&&(s/16)%2===0){for(let q=1;q<5;q++){const i=(jouant+q)%4;if(P.some(p=>/[1-8]/.test(E.m[i][p]))){jouant=i;break}}}
  if(k%2)t+=E.s*T*.62;const M=E.m[jouant],ev=[];for(const p of P){const v=M[p][k];if(v==='.')continue;const n=+v-1;ev.push(p);
    if(p==='kick')X.kick(t,1,158);if(p==='clap')X.clap(t,.42);if(p==='hat')X.hat(t,k%4===2,k%4===2?.19:.11);
    if(p==='snare'){X.osc('triangle',205,t,.11,.32,X.D);X.bruit(t,.16,.34,'highpass',1700,.8,X.D)}
    if(p==='perc'){const o=X.osc('sine',k%8<4?430:320,t,.15,.38,X.D);o.frequency.exponentialRampToValueAtTime(k%8<4?250:190,t+.12)}
    if(p==='basse'){const f=[33,36,38,40,43,45,48,50][n],a=k>0&&M.basse[k-1]!=='.';X.acide(f,t,T*(M.basse[(k+1)%16]!=='.'?1.05:.8),.30,90+Math.pow(E.c,2)*1900,2+E.r*20,a?0:1)}
    if(p==='synth'){const r=[57,60,62,64,65,67,69,72][n],q=[0,1,1,0,1,0,0,1][n]?[0,4,7,11]:[0,3,7,10];q.forEach((d,i)=>X.accord(r+d,t,T*1.7,.075,260+Math.pow(E.c,1.6)*5200,1+E.r*9,(i-1.5)*5))}
    if(p==='voix'&&sons[n])X.voix(sons[n],t)}
  if(ev.length||k%4===0)file.push([t,k,ev,jouant]);else file.push([t,k,[],jouant])};
const lance=()=>{if(!voice.ctx)return;joue=true;jouant=E.i;file.length=0;MUS.compose(note,E.b,()=>E.e);SQ.tiens('machine');dessine()};
const arrete=()=>{joue=false;MUS.joue(null);file.length=0;pas=-1;SQ.tiens(actif?'machine':null);dessine()};
let pas=-1,charge=false;
const voixDe=async()=>{if(charge)return;charge=true;for(let i=0;i<8;i++){const b=await voice.make(MOTS[i]+' !');if(b)sons[i]=b}};
// ------ l'interface : des pastilles, rien derriere ------
const el=(t,c,x)=>{const e=document.createElement(t);if(t==='button')e.type='button';if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const BT=[['b','Tempo',90,150],['c','Filtre',0,1],['r','Résonance',0,1],['s','Groove',0,1],['e','Écho',0,1]];
function monte(){const R=$('studio');if(R.firstChild)return;
  const a=el('div','rang pistes');for(const p of P){const b=el('button','',NOM[p]);b.dataset.p=p;b.style.setProperty('--k',COUL[p]);b.onclick=()=>{piste=p;dessine();if(!joue)essaie(p,'1')};a.append(b)}
  const g=el('div','pas');g.setAttribute('role','group');for(let i=0;i<16;i++){const b=el('button');b.dataset.i=i;b.append(el('span'));g.append(b)}
  const k=el('div','rang potards');for(const[q,n,lo,hi]of BT){const b=el('div','potard');b.tabIndex=0;b.setAttribute('role','slider');b.setAttribute('aria-label',n);b.dataset.q=q;b.setAttribute('aria-valuemin',lo);b.setAttribute('aria-valuemax',hi);b.append(el('i'),el('small','',n));let y0=null,v0;const met=v=>{E[q]=Math.max(lo,Math.min(hi,v));if(q==='b'){E.b=Math.round(E.b);MUS.tempo(E.b)}MUS.echo(E.e);garde();dessine()};
     b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);y0=e.clientY-e.clientX*.6;v0=E[q]};b.onpointermove=e=>{if(y0!=null)met(v0+(y0-(e.clientY-e.clientX*.6))/150*(hi-lo))};b.onpointerup=b.onpointercancel=()=>y0=null;b.onkeydown=e=>{const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(d){met(E[q]+d*(hi-lo)/(q==='b'?60:20));e.preventDefault()}};k.append(b)}
  const c=el('div','rang motifs');for(let i=0;i<4;i++){const b=el('button','lettre','ABCD'[i]);b.dataset.m=i;b.setAttribute('aria-label','Motif '+'ABCD'[i]);b.onclick=()=>{E.i=i;if(!E.ch)jouant=i;garde();dessine()};c.append(b)}
  const bch=el('button','','Enchaîner');bch.id='sch';bch.onclick=()=>{E.ch=!E.ch;if(!E.ch)jouant=E.i;garde();dessine()};c.append(bch);
  for(const[n,d]of[['Techno','techno'],['House','house'],['Acide','acide']]){const b=el('button','',n);b.onclick=()=>{const s=D[d];E.m[E.i]=clone(s.p);Object.assign(E,{b:s.b,c:s.c,r:s.r,s:s.s,e:s.e});MUS.tempo(E.b);MUS.echo(E.e);garde();if(!joue)lance();dessine()};c.append(b)}
  const sur=el('button','','Surprise');sur.onclick=()=>{surprise();if(!joue)lance();dessine()};c.append(sur);const cp=el('button','','Copier vers le suivant');cp.onclick=()=>{const j=(E.i+1)%4;E.m[j]=clone(E.m[E.i]);E.i=j;if(!E.ch)jouant=j;garde();dessine()};c.append(cp);const ef=el('button','','Vider');ef.onclick=()=>{E.m[E.i]=vide();garde();dessine()};c.append(ef);
  const t=el('div','rang transport');const f=el('button','rond');f.id='sfin';f.setAttribute('aria-label','Quitter le studio');f.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';f.onclick=()=>self.fermeStudio();const j=el('button','rond');j.id='sjoue';j.onclick=()=>joue?arrete():lance();const s=el('button','rond');s.id='spart';s.setAttribute('aria-label','Partager le morceau');s.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';s.onclick=partage;t.append(f,j,s);
  R.append(a,g,k,c,t);
  // les pas : toucher allume, glisser vers le haut ou le bas change la note, glisser de cote en peint plusieurs
  let d=null;const case_=e=>{const x=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.pas button');return x?+x.dataset.i:-1},ecris=(i,v)=>{const m=E.m[E.i];m[piste]=m[piste].slice(0,i)+v+m[piste].slice(i+1);garde();dessine()};
  g.onpointerdown=e=>{const i=case_(e);if(i<0)return;e.preventDefault();g.setPointerCapture(e.pointerId);const v=E.m[E.i][piste][i];d={i,y:e.clientY,x:e.clientX,v,n:v==='.'?(dern[piste]||'1'):v,on:v==='.',mv:0,peint:0,vu:new Set([i])};if(d.on){ecris(i,d.n);if(!joue)essaie(piste,d.n)}};
  g.onpointermove=e=>{if(!d)return;const dy=d.y-e.clientY,dx=e.clientX-d.x;if(!d.mv&&Math.hypot(dx,dy)>12){d.mv=1;d.peint=!MEL[piste]||Math.abs(dx)>Math.abs(dy)}if(!d.mv)return;
    if(d.peint){const i=case_(e);if(i>=0&&!d.vu.has(i)){d.vu.add(i);ecris(i,d.on?d.n:'.');if(d.vu.size===2&&!d.on)ecris(d.i,'.')}}else{const n=String(Math.max(1,Math.min(8,+d.n+Math.round(dy/15))));if(E.m[E.i][piste][d.i]!==n){ecris(d.i,n);dern[piste]=n;if(!joue)essaie(piste,n)}}};
  g.onpointerup=g.onpointercancel=()=>{if(d&&!d.mv&&!d.on)ecris(d.i,'.');d=null};
  g.onclick=e=>{if(e.detail===0){const b=e.target.closest('button');if(b){const i=+b.dataset.i;ecris(i,E.m[E.i][piste][i]==='.'?(dern[piste]||'1'):'.')}}}}
const dern={};
const essaie=(p,n)=>{const X=MUS.outils;if(!X)return;const S=E,M0=S.m[S.i],j0=jouant;const q=vide();q[p]=n+'.'.repeat(15);const sv=E.m[E.i],ch=E.ch;E.m[E.i]=q;E.ch=false;jouant=E.i;try{note(0,voice.ctx.currentTime+.01,60/E.b/4)}finally{E.m[E.i]=sv;E.ch=ch;jouant=j0}};
const hasard=()=>Math.random(),tire=l=>l[hasard()*l.length|0];
function surprise(){const s=clone(D[tire(['techno','house','acide'])]),m=s.p,mut=(p,k)=>m[p]=[...m[p]].map(c=>c==='.'?(hasard()<k?tire(MEL[p]?['1','1','2','3','4','6']:['1']):'.'):hasard()<.10?'.':MEL[p]&&hasard()<.45?tire(['1','1','2','3','4','5','6','8']):c).join('');
  mut('hat',.12);mut('perc',.12);mut('basse',.10);mut('synth',.05);if(hasard()<.4)m.snare='............1..1';m.voix='.'.repeat(16);if(hasard()<.75){const i=tire([0,4,8,12,14]);m.voix='.'.repeat(i)+(1+(hasard()*8|0))+'.'.repeat(15-i)}
  E.m[E.i]=m;E.c=.25+.5*hasard();E.r=s.r;E.s=s.s;E.e=.2+.3*hasard();E.b=s.b+Math.round(hasard()*6-3);MUS.tempo(E.b);MUS.echo(E.e);garde()}
async function partage(){const u=location.href.split(/[?#]/)[0]+'#son='+code(),t='J’ai fait un morceau avec Tonin K7. Écoute ça !';try{if(navigator.share){await navigator.share({title:'Tonin K7',text:t,url:u});return}}catch(x){if(x.name==='AbortError')return}try{await navigator.clipboard.writeText(t+' '+u);dis_('Lien copié : colle-le dans un message.')}catch{dis_(u)}}
let td=0;const vues={};const dis_=t=>{$('aide').textContent=t;clearTimeout(td);td=setTimeout(()=>{if(actif)$('aide').textContent=''},5000)},aide=()=>piste==='voix'?'Touche une case, puis glisse vers le haut pour changer de mot.':MEL[piste]?'Touche une case, puis glisse vers le haut pour changer de note.':'Touche les cases. Glisse pour en remplir plusieurs.';
function dessine(){const R=$('studio');if(!actif||!R.firstChild)return;const m=E.m[E.i];
  R.querySelectorAll('.pistes button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.p===piste);b.classList.toggle('plein',/[1-8]/.test(m[b.dataset.p]))});
  R.querySelectorAll('.pas button').forEach((b,i)=>{const v=m[piste][i],on=v!=='.';b.setAttribute('aria-pressed',on);b.style.setProperty('--k',COUL[piste]);b.style.setProperty('--h',on?(MEL[piste]?20+(+v)*10:100)+'%':'0%');const n=on&&MEL[piste]?(piste==='voix'?MOTS:piste==='basse'?NB:NS)[+v-1]:'';b.firstChild.textContent=n;b.setAttribute('aria-label',`Pas ${i+1}${on?', '+(n||'actif'):''}`);b.classList.toggle('ici',joue&&i===pas&&(!E.ch||jouant===E.i))});
  R.querySelectorAll('.potard').forEach(b=>{const q=BT.find(x=>x[0]===b.dataset.q),f=(E[q[0]]-q[2])/(q[3]-q[2]);b.style.setProperty('--a',-135+270*f+'deg');b.style.setProperty('--f',f);b.setAttribute('aria-valuenow',q[0]==='b'?E.b:Math.round(f*100)/100);b.lastChild.textContent=q[0]==='b'?E.b+' bpm':q[1]});
  R.querySelectorAll('.lettre').forEach((b,i)=>{b.setAttribute('aria-pressed',i===E.i);b.classList.toggle('plein',P.some(p=>/[1-8]/.test(E.m[i][p])));b.classList.toggle('ici',joue&&i===jouant)});$('sch').setAttribute('aria-pressed',E.ch);
  $('sjoue').setAttribute('aria-label',joue?'Arrêter':'Jouer');$('sjoue').innerHTML=joue?'<svg viewBox="0 0 24 24"><path d="M7 6h10v12H7z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>';const fam=piste==='voix'?'v':MEL[piste]?'m':'r';if(!vues[fam]){vues[fam]=1;dis_(aide())}}
return{coups,get actif(){return actif},get joue(){return joue},get pas(){return pas},code,
 // appele a chaque image : fait coincider les gestes avec le son
 image(dt){for(const p of P)coups[p]=Math.max(0,(coups[p]||0)-dt*5.5);if(!joue||!voice.ctx)return;const t=voice.ctx.currentTime;let ch=false;while(file.length&&file[0][0]<=t){const f=file.shift();pas=f[1];f[2].forEach(p=>coups[p]=1);ch=true}if(ch&&actif)dessine()},
 ouvre(){actif=true;monte();$('studio').hidden=false;SQ.tiens('machine');voixDe();dessine()},
 ferme(){actif=false;$('studio').hidden=true;$('aide').textContent='';if(joue){SQ.tiens('techno')}else SQ.tiens(null)},
 lance,arrete,coupe(){if(joue)arrete()},depuis(h){const m=/^#son=(.+)$/.exec(h);if(!m)return false;const o=decode(decodeURIComponent(m[1]));if(!o)return false;E=o;garde();return true}}})();
