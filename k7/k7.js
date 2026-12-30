// Tonin K7 : la copie. Reveil par frottement, trois voeux par jour, memoire sur le telephone.
const $=i=>document.getElementById(i),R=self.K7,API=self.RELAIS||'',LIBRE=location.hash==='#test';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,pause=t=>new Promise(r=>setTimeout(r,t));
const jour=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let M={n:'',j:0,vu:'',voeux:0,h:[],sac:{}};try{M={...M,...JSON.parse(localStorage.getItem('tonin-k7')||'{}')}}catch{}
const garde=()=>{try{localStorage.setItem('tonin-k7',JSON.stringify(M))}catch{}};
const APP=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const say=$('say'),form=$('f'),txt=$('txt');
let word=null,occupe=true,demandeNom=false,nouveau=false;
self.show=ch=>{if(ch===' '){word=null;say.append(' ');return}if(!word){word=document.createElement('span');say.append(word)}word.textContent+=ch};
const clear=()=>{say.textContent='';say.className='';word=null};
const tidy=t=>t.replace(/[*_#«»"“”]/g,'').replace(/\s+/g,' ').replace(/ ([!?:;])/g,'\u00a0$1').trim().slice(0,320);
// une replique au hasard, sans repeter tant que la liste n'est pas epuisee
function pioche(cle,l){let s=(M.sac[cle]||[]).filter(i=>i<l.length);if(!s.length){s=l.map((_,i)=>i);if(s.length>1&&M.sac[cle+'!']!=null)s=s.filter(i=>i!==M.sac[cle+'!'])}const k=s.splice(Math.random()*s.length|0,1)[0];M.sac[cle]=s;M.sac[cle+'!']=k;garde();return l[k]}
const libre=()=>!SQ.tenu&&!SQ.PP&&JOUETS.mode!=='boule',geste=(...l)=>{if(libre())SQ.joue(l[Math.random()*l.length|0])};
let efface=0;
const mets=t=>t.replaceAll('{n}',M.n||'toi').replaceAll('{f}',R.faux[Math.random()*R.faux.length|0]);
async function dis(t,doux){t=tidy(mets(t));live.doux=!!doux;$('sr').textContent=t;voice.sag=!doux&&Math.random()<.22;clearTimeout(efface);MUS.baisse(true);const b=await voice.make(t);clear();const w=new Promise(r=>live.end=r);live.busy=false;live.start(t,b);await w;MUS.baisse(false);
  if(!demandeNom)efface=setTimeout(()=>say.classList.add('fini'),doux?9000:2600)}
// un jouet fait reagir la copie, si elle n'est pas deja en train de parler
self.replique=async k=>{if(occupe||!R.jouets[k])return;verrou(true);try{await dis(pioche('j'+k,R.jouets[k]))}finally{verrou(false)}};
const verrou=v=>{occupe=v;$('send').disabled=v;};
const reste=()=>LIBRE?9:Math.max(0,9-M.voeux);
function tableau(){txt.placeholder=demandeNom?'Ton prénom…':'Écris-moi…';txt.setAttribute('aria-label',demandeNom?'Ton prénom':'Ton message')}
const attente=()=>{live.busy=true;clear();say.className='wait';say.innerHTML='<i></i><i></i><i></i>'};
// ------ sujets graves : jamais de blague, jamais d'IA, jamais de voeu compte ------
const GRAVE=/suicid|en finir|(envie|veux|voudrais) (de )?mourir|me tuer|plus (envie|la force) de vivre|me faire du mal|me mutil|scarifi|dispara[iî]tre pour de bon|servir? [àa] rien de vivre/i;
const PEINE=/d[ée]c[ée]d|deuil|enterr|cancer|phase terminale|est morte?\b|sont morts|suis (trop |tellement |si |tr[eè]s |vraiment )?(seule?|triste|malheureu\w+)|sens (trop |tellement |si |tr[eè]s )?(seule?|mal)|vais (vraiment |tr[eè]s )?mal|vais pas bien|d[ée]prim|d[ée]pression|solitude|pleur|burn.?out|me (frappe|bat)\b|harcel|harc[èe]l|quitt[ée]e?\b|rupture|vir[ée]e?\b|licenci/i;
async function voeu(t){
  if(!API)throw 0;const c=new AbortController(),h=setTimeout(()=>c.abort(),12000);
  try{const r=await fetch(API,{method:'POST',signal:c.signal,headers:{'content-type':'application/json'},body:JSON.stringify({s:'k7',t,name:M.n,j:M.j,h:M.h.slice(-5)})});if(!r.ok)throw 0;
    const x=tidy((await r.json()).text||'').replace(/^(OUI|NON)\|\s*/i,'');
    if(x.length<8||/\p{Script=Han}|https?:|\b(the|and|you)\b/iu.test(x))throw 0;
    const p=x.match(/[^.!?…]+[.!?…]+/g);let o='';(p||[x+'.']).forEach(q=>{if((o+q).length<=230)o+=q});if(!o)throw 0;return o.trim()}finally{clearTimeout(h)}
}
const prenom=t=>{const w=t.normalize('NFC').replace(/^\s*(salut|bonjour|hello|coucou|hey)[\s,!]*/i,'').replace(/^(moi,?\s*)?(c.?est|je m.appelle|je suis|moi)\s+/i,'').match(/[\p{L}][\p{L}'’-]{1,17}/u);return w?w[0][0].toUpperCase()+w[0].slice(1):''};
async function recoit(t){
  if(occupe)return;verrou(true);attente();
  const dur=GRAVE.test(t)?R.grave:PEINE.test(t)?R.peine:null;
  if(dur){geste('calme');await dis(dur,true);if(demandeNom)demandeNom=true;verrou(false);tableau();return}
  if(demandeNom){const n=prenom(t);if(!n||/[?]/.test(t)){await dis(R.pasnom);verrou(false);return}
    M.n=n;demandeNom=false;garde();voice.blip(true);geste('pouce','bravo','coeur');txt.blur();ouvre(null);await dis(R.enchante);tableau();verrou(false);return}
  const od=R.ordres.find(([x])=>x.test(t));if(od){voice.blip(true);live.glitch=.6;if(od[1]==='debile'){danse('debile')}else geste(od[1]);self.derniereIA=false;await dis(pioche('o'+od[1],od[2]));tableau();verrou(false);return}
  const s=R.sujets.find(([x])=>x.test(t)),serieux=s&&s===R.sujets[R.sujets.length-1];let o,ia=false;geste('pense');
  if(serieux)o=pioche('s'+R.sujets.length,s[1]);else try{if(!reste())throw 0;o=await voeu(t);ia=true}catch{o=s?pioche('s'+R.sujets.indexOf(s),s[1]):pioche('vide',R.vide)}
  M.voeux++;M.h.push({v:t.slice(0,120),t:o.slice(0,200)});M.h=M.h.slice(-5);garde();voice.blip(true);live.glitch=.9;geste('toi','hausse','pouce','montre','muscle');
  await dis(o);self.derniereIA=ia;tableau();verrou(false);if($('f').hidden===false&&matchMedia('(hover:hover)').matches)txt.focus()}
form.addEventListener('submit',e=>{e.preventDefault();const t=txt.value.trim();if(!t||occupe)return;txt.value='';txt.blur();recoit(t)});
// ------ deux boutons : parler, ou la trousse ------
const ouvre=q=>{$('boutons').hidden=!!q;$('f').hidden=q!=='chat';$('trousse').hidden=q!=='trousse';$('ecoute').hidden=q!=='ecoute';self.panneau=q==='trousse'||q==='ecoute';requestAnimationFrame(()=>document.body.style.setProperty('--bas',$('bas').offsetHeight+14+'px'));if(q==='chat')txt.focus();else if(!q)$('bchat').focus({preventScroll:true})};
$('bchat').addEventListener('click',()=>ouvre('chat'));$('bout').addEventListener('click',()=>{onglet(tab);ouvre('trousse')});$('fchat').addEventListener('click',()=>{txt.blur();ouvre(null)});
const I=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const DANSE={disco:['disco','facettes'],techno:['techno','laser'],tecktonik:['electro','neon'],debile:['debile','couchant']};
const six=()=>{if(S67.on){S67.arrete();return}ouvre(null);$('boutons').hidden=true;clearTimeout(efface);clear();S67.fini=()=>{ouvre(null)};S67.lance()};
function danse(d){S67.arrete();STUDIO.coupe();if(JOUETS.mode)JOUETS.mode_(null);if(!d){SQ.tiens(null);MUS.joue(null);JOUETS.amb='nuit';return}const[m,a]=DANSE[d];MUS.joue(m);JOUETS.amb=a;SQ.tiens(d)}
const outil=m=>{if(SQ.tenu&&m!=='baffe'&&m!=='boxe'&&m!=='tarte'&&m!=='piano')SQ.tiens(null);return JOUETS.mode_(m)};
const AIDE={pantin:'Attrape une main, un pied ou la tête, et tire.',boule:'Presse-le bien fort. Il adore.',baffe:'Touche sa joue, ou balaie l’écran.',boxe:'Touche là où tu veux frapper.',tarte:'Touche-le pour servir le dessert.',piano:'Touche l’écran pour en lâcher un autre.'};
const TABS={
 danse:['Danse','M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-2.5-2.5M19 16a2.5 2.5 0 1 1-2.5-2.5',()=>[['6-7',null,six],...[['Débile','debile'],['Disco','disco'],['Techno','techno'],['Tecktonik','tecktonik'],['Stop','']].map(([n,d])=>[n,d?SQ.tenu===d:null,()=>{danse(SQ.tenu===d?'':d);if(d&&SQ.tenu)self.replique('danse')}])]],
 son:['Son','M4 10v4h3l5 4V6L7 10zM16 9.5a4 4 0 0 1 0 5M18.5 7a8 8 0 0 1 0 10',()=>[...[['Silence',null],['Disco','disco'],['Techno','techno'],['Électro','electro'],['Fanfare','debile']].map(([n,m])=>[n,MUS.style===m,()=>{STUDIO.coupe();MUS.joue(m)}]),[voice.on?'Couper sa voix':'Remettre sa voix',null,()=>{voice.on=!voice.on}],['Réglages',null,()=>feuille()]]],
 lumiere:['Lumière','M12 3v2M5 6l1.5 1.5M19 6l-1.5 1.5M9 17h6M10 20h4M8 14a5 5 0 1 1 8 0l-1 3H9z',()=>[['Nuit','nuit'],['Boule disco','facettes'],['Lasers','laser'],['Néon','neon'],['Coucher de soleil','couchant'],['Aquarium','aquarium']].map(([n,a])=>[n,JOUETS.amb===a,()=>JOUETS.amb=a])],
 pantin:['Pantin','M12 2v4M9 6h6M12 6a2 2 0 1 0 .01 0M12 10v6M6 5v6l6 1 6-1V5M12 16l-3 5M12 16l3 5',()=>[['Marionnette',JOUETS.mode==='pantin',()=>{if(outil('pantin'))self.replique('pantin')}],...(SQ.PP?[[SQ.PP.fil?'Couper les fils':'Raccrocher les fils',null,()=>{if(!JOUETS.fils())self.replique('fils')}]]:[]),['Boule anti-stress',JOUETS.mode==='boule',()=>{if(outil('boule'))self.replique('boule')}]]],
 defoule:['Défouloir','M7 11V7a2 2 0 0 1 4 0V6a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v6a6 6 0 0 1-6 6h-1a5 5 0 0 1-5-5zM8 21h10',()=>[['Baffe','baffe'],['Boxe','boxe'],['Tarte à la crème','tarte'],['Piano','piano']].map(([n,m])=>[n,JOUETS.mode===m,()=>outil(m)])],
};

const studio=()=>{if(JOUETS.mode)JOUETS.mode_(null);if(!STUDIO.joue)MUS.joue(null);JOUETS.amb='neon';$('trousse').classList.add('studio');STUDIO.ouvre();cale()};
self.fermeStudio=()=>{STUDIO.ferme();$('trousse').classList.remove('studio');onglet(tab);cale()};
const cale=()=>requestAnimationFrame(()=>document.body.style.setProperty('--bas',$('bas').offsetHeight+14+'px'));
$('ftrousse').addEventListener('click',()=>{MUS.bruits.clic();ouvre(null)});let tab='danse';
// un morceau recu par lien
const cadeau=STUDIO.depuis(location.hash);self.ETIQ=cadeau?.n;self.MOI=()=>M.n;addEventListener('hashchange',()=>{if(/^#son=/.test(location.hash))location.reload()});
async function offre(){verrou(true);JOUETS.amb='neon';const p=STUDIO.recoit();$('bas').hidden=false;ouvre('ecoute');$('ecoute').style.visibility='hidden';for(let i=0;i<60&&live.morph>.02;i++)await pause(100);await pause(500);await dis((cadeau.p?cadeau.p+', ce':'Ce')+' morceau est pour toi !');await Promise.race([p,pause(5000)]);await STUDIO.allez();JOUETS.amb='laser';STUDIO.lance();$('ecoute').style.visibility='';verrou(false)}
$('efin').addEventListener('click',()=>{STUDIO.arrete();STUDIO.ferme();JOUETS.amb='nuit';ouvre(null)});$('ejoue').addEventListener('click',()=>STUDIO.joue?STUDIO.arrete():STUDIO.lance());$('emoi').addEventListener('click',()=>{ouvre('trousse');onglet('danse');studio()});
function onglet(k){tab=k;const o=$('onglets'),x=o.scrollLeft;o.innerHTML='';const B=(n,d,on,f,c)=>{const b=document.createElement('button');b.type='button';if(c)b.className=c;else b.role='tab';if(on!=null)b.setAttribute('aria-selected',on);b.innerHTML='<i>'+I(d)+'</i>'+n;b.onclick=()=>{MUS.bruits.clic();f()};o.append(b)};
  B('Danse',TABS.danse[1],k==='danse',()=>onglet('danse'));B('Studio','M3 6h18v12H3zM7 6v6M11 6v6M15 6v6M19 12H5M6 15h.01M10 15h.01M14 15h.01M18 15h.01',null,studio,'st');for(const n of['son','lumiere','pantin','defoule'])B(TABS[n][0],TABS[n][1],n===k,()=>onglet(n));o.scrollLeft=x;choix()}
function choix(){const x=$('options').scrollLeft;$('options').innerHTML='';for(const[n,on,fn]of TABS[tab][2]()){const b=document.createElement('button');b.type='button';b.textContent=n;if(on!==null)b.setAttribute('aria-pressed',!!on);b.onclick=()=>{MUS.bruits.clic();fn();choix()};$('options').append(b)}$('options').scrollLeft=x;
  $('aide').textContent=(tab==='pantin'||tab==='defoule')&&JOUETS.mode?AIDE[JOUETS.mode]:'';document.body.style.setProperty('--bas',$('bas').offsetHeight+14+'px')}
SQ.tempo=()=>MUS.temps();
// ------ reveil : on frotte la cassette ------
let frot=0,reveil=false;
// iPhone : le son n'est permis que dans certains gestes (lever le doigt, toucher). On retente a chacun, tant qu'il ne tourne pas.
const etatSon=()=>{const s=$('snd');s.hidden=!voice.ctx||!reveil||voice.ok()};
const debloque=()=>{if(!voice.ctx){voice.unlock();if(voice.ctx)voice.ctx.addEventListener('statechange',()=>{voice.reprend();etatSon()})}if(voice.ctx&&!voice.ok()){try{voice.ctx.resume()?.then(()=>{voice.reprend();etatSon()},()=>{})}catch{}}etatSon()};
// 1. on lance la cassette : ce toucher ouvre le son, comme le bouton du jeu ; 2. on frotte
let lancee=false,bande=null;
function lance(){if(lancee||!pret)return;lancee=true;debloque();$('lance').hidden=true;if(cadeau)setTimeout(()=>{live.glitch=1.4;sort()},650);else $('frotte').hidden=$('jauge').hidden=$('go').hidden=false;live.glitch=1.1;cadre();
  const c=voice.ctx;if(!c)return;try{const t=c.currentTime+.02;[[t,150,.5],[t+.16,95,.6]].forEach(([a,f,v])=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f,a);o.frequency.exponentialRampToValueAtTime(45,a+.12);g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+.16);o.connect(g);g.connect(voice.comp);o.start(a);o.stop(a+.2)});
    // le bruit de bande qu'on entend en frottant
    const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(.6+.4*Math.sin(i/90));const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.Q.value=3;f.frequency.value=700;g.gain.value=0;s.connect(f);f.connect(g);g.connect(voice.comp);s.start();bande={s,f,g}}catch{}}
const gratte=d=>{if(!bande)return;const t=voice.ctx.currentTime;bande.f.frequency.setTargetAtTime(500+Math.min(d,60)*45,t,.02);bande.g.gain.cancelScheduledValues(t);bande.g.gain.setTargetAtTime(Math.min(.5,.08+d/70),t,.015);bande.g.gain.setTargetAtTime(0,t+.09,.05)};
$('lance').addEventListener('click',lance);$('c').addEventListener('click',lance);
live.frotte=d=>{if(reveil||!live.goal||!pret)return;if(!lancee){levees.push(lance);return}gratte(d);frot+=Math.min(d,60);$('jauge').firstElementChild.style.width=Math.min(100,frot/11)+'%';live.glitch=Math.max(live.glitch,Math.min(1.2,frot/900));if(frot>1100)sort()};
if(/iPhone|iPad|iPod/.test(navigator.userAgent))document.querySelector('meta[name=viewport]').content+=',maximum-scale=1'; // iPhone : pas de zoom force sur les champs, le pincement reste permis
let pret=false,leve=true,levees=[];
addEventListener('pointerdown',()=>leve=false,true);
for(const n of['pointerdown','touchstart','pointerup','touchend','mouseup','click','keydown'])addEventListener(n,()=>{if(pret)debloque()},{capture:true,passive:true});
// on attend touchend (et pas seulement pointerup) : c'est lui qui donne le droit au son
for(const n of['pointerup','touchend','touchcancel','pointercancel','click'])addEventListener(n,()=>{leve=true;setTimeout(()=>levees.splice(0).forEach(f=>f()),60)},{capture:true,passive:true});
async function sort(){
  if(reveil)return;reveil=true;live.glitch=1.4;live.goal=0;live.intro=false;live.talk=true;live.eg=0;live.frame(NEAR);$('intro').classList.remove('on');
  if(!leve&&!voice.ok())await Promise.race([new Promise(r=>levees.push(r)),pause(4000)]); // seulement si le son n'est pas deja ouvert
  setTimeout(()=>{try{bande?.s.stop()}catch{}bande=null},900);
  voice.blip(true);if(cadeau)SQ.tiens('machine');await pause(1500);$('intro').hidden=true;if(!cadeau)SQ.joue('salut');
  const j=jour(),hier=jour(new Date(Date.now()-864e5));nouveau=M.vu!==j;if(nouveau){M.j=M.vu===hier||!M.vu?M.j+1:1;M.voeux=0;M.vu=j}garde();
  demandeNom=!M.n&&!cadeau;tableau();etatSon();if(cadeau){offre();return}
  if(demandeNom)await dis(APP?R.transfert:R.premier);
  else await dis(nouveau?pioche('bonjour',R.bonjour)+' '+pioche('jour',R.jour):pioche('retour',R.retour));
  $('bas').hidden=false;verrou(false);tableau();ouvre(demandeNom?'chat':null)}
$('go').addEventListener('click',()=>{debloque();sort()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){voice.ctx?.resume();if(reveil&&M.vu&&M.vu!==jour())location.reload()}});
// ------ l'emporter : ecran d'accueil ------
let invite=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();invite=e});
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),DANS=/Instagram|FBAN|FBAV|Messenger|TikTok|Snapchat|Line\//i.test(UA);
const PART='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
function feuille(){
  const l=APP?[]:DANS?['Ouvre cette page dans '+(IOS?'Safari':'Chrome')+' : menu « … » en haut, puis « Ouvrir dans le navigateur ».','Reviens ensuite sur « L’emporter », je te guide.']
    :IOS?['Dans Safari, touche Partager '+PART+'. S’il est caché, il est dans le menu « … ».','Fais défiler, puis choisis « Sur l’écran d’accueil ».','Touche « Ajouter ». Ma cassette apparaît avec tes applis.']
    :invite?['Touche « Installer » juste en dessous.','Ma cassette apparaît avec tes applis.']:['Ouvre le menu « ⋮ » du navigateur.','Choisis « Ajouter à l’écran d’accueil » ou « Installer ».'];
  $('ftitre').textContent=APP?'Réglages de la cassette':'Mets-moi sur ton écran d’accueil';$('etapes').innerHTML=l.map(x=>`<li>${x}</li>`).join('');$('etapes').hidden=!l.length;$('installer').hidden=APP||DANS||!invite;$('copier').hidden=!DANS;$('oublie').textContent='Tout effacer';$('feuille').hidden=false;$('ferme').focus()}
const ferme=()=>{$('feuille').hidden=true};
$('ferme').addEventListener('click',ferme);$('feuille').addEventListener('click',e=>{if(e.target===$('feuille'))ferme()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('feuille').hidden)ferme()});
$('installer').addEventListener('click',async()=>{if(!invite)return;invite.prompt();await invite.userChoice;invite=null;ferme()});
$('copier').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);$('copier').textContent='Lien copié'}catch{$('copier').textContent=location.href}});
$('oublie').addEventListener('click',()=>{if($('oublie').textContent!=='Toucher encore pour confirmer'){$('oublie').textContent='Toucher encore pour confirmer';return}try{localStorage.removeItem('tonin-k7')}catch{}location.reload()});
// ------ demarrage : la cassette, au centre de l'ecran ------
const cadre=()=>{if(!live.goal)return;const c=$('c'),H=c.clientHeight,W=c.clientWidth,top=78,bot=Math.max(top+130,$('intro').getBoundingClientRect().top-14),s=Math.min((bot-top)/.70,W*.90/.92),near=Math.max(4.24,2/(W/H));
  live.cyE=1.2+((top+bot)/2-H/2)/s;live.eg=1;live.frame(Math.max(.3,H*2/s/near))};
live.ready=()=>{live.intro=true;live.real=.5;cadre();live.e=1;voice.load();if(cadeau){document.querySelector('#intro h1').textContent=cadeau.n;$('intro').classList.add('titre');$('histoire').textContent='Un morceau'+(cadeau.d?' de '+cadeau.d:'')+(cadeau.p?' pour '+cadeau.p:'')+', joué par Tonin.';$('lance').textContent='Écouter'}else if(M.n){$('histoire').textContent=`${M.n}, la copie dort encore.`}setTimeout(()=>{pret=true;$('intro').classList.add('on');cadre()},calm?0:1500)};
addEventListener('resize',cadre);
const vv=self.visualViewport;if(vv){const g=()=>$('bas').style.bottom=Math.max(0,innerHeight-vv.height-vv.offsetTop)+'px';vv.addEventListener('resize',g);vv.addEventListener('scroll',g)}
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
moteur();
