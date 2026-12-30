// Tonin K7 : la copie. Reveil par frottement, trois voeux par jour, memoire sur le telephone.
const $=i=>document.getElementById(i),R=self.K7,API=self.RELAIS||'',LIBRE=location.hash==='#test';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,pause=t=>new Promise(r=>setTimeout(r,t));
const jour=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let M={n:'',j:0,vu:'',voeux:0,h:[],sac:{}};try{M={...M,...JSON.parse(localStorage.getItem('tonin-k7')||'{}')}}catch{}
const garde=()=>{try{localStorage.setItem('tonin-k7',JSON.stringify(M))}catch{}};
const APP=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const say=$('say'),mine=$('me').firstElementChild,form=$('f'),txt=$('txt');
let word=null,occupe=true,demandeNom=false,nouveau=false;
self.show=ch=>{if(ch===' '){word=null;say.append(' ');return}if(!word){word=document.createElement('span');say.append(word)}word.textContent+=ch};
const clear=()=>{say.textContent='';say.className='';word=null};
const tidy=t=>t.replace(/[*_#«»"“”]/g,'').replace(/\s+/g,' ').replace(/ ([!?:;])/g,'\u00a0$1').trim().slice(0,320);
// une replique au hasard, sans repeter tant que la liste n'est pas epuisee
function pioche(cle,l){let s=(M.sac[cle]||[]).filter(i=>i<l.length);if(!s.length){s=l.map((_,i)=>i);if(s.length>1&&M.sac[cle+'!']!=null)s=s.filter(i=>i!==M.sac[cle+'!'])}const k=s.splice(Math.random()*s.length|0,1)[0];M.sac[cle]=s;M.sac[cle+'!']=k;garde();return l[k]}
const geste=(...l)=>SQ.joue(l[Math.random()*l.length|0]);
const mets=t=>t.replaceAll('{n}',M.n||'toi').replaceAll('{f}',R.faux[Math.random()*R.faux.length|0]);
async function dis(t,doux){t=tidy(mets(t));live.doux=!!doux;$('sr').textContent=t;voice.sag=!doux&&Math.random()<.22;const b=await voice.make(t);clear();const w=new Promise(r=>live.end=r);live.busy=false;live.start(t,b);await w}
const verrou=v=>{occupe=v;$('send').disabled=v;document.querySelectorAll('#cmd button').forEach(b=>b.disabled=v)};
const reste=()=>LIBRE?3:Math.max(0,3-M.voeux);
function tableau(){$('etat').textContent='LECTURE ▸';$('jours').textContent='JOUR '+Math.max(1,M.j);const r=reste();
  txt.placeholder=demandeNom?'Ton prénom…':r?(LIBRE?'Fais un vœu (test)…':`Fais un vœu (${r})…`):'Vœux épuisés';txt.setAttribute('aria-label',demandeNom?'Ton prénom':'Ton vœu');
  $('cmd').hidden=demandeNom;$('bas').hidden=demandeNom;$('note').textContent='Copie virtuelle : des bêtises, pas des vérités.'+(self.derniereIA?' Réponse écrite par une IA.':'')}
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
  if(occupe)return;verrou(true);mine.textContent=t;attente();
  const dur=GRAVE.test(t)?R.grave:PEINE.test(t)?R.peine:null;
  if(dur){SQ.joue('calme');await dis(dur,true);if(demandeNom)demandeNom=true;verrou(false);tableau();return}
  if(demandeNom){const n=prenom(t);if(!n||/[?]/.test(t)){await dis(R.pasnom);verrou(false);return}
    M.n=n;demandeNom=false;garde();voice.blip(true);geste('pouce','bravo','coeur');await dis(R.enchante);tableau();verrou(false);return}
  const od=R.ordres.find(([x])=>x.test(t));if(od){voice.blip(true);live.glitch=.6;SQ.joue(od[1]);self.derniereIA=false;await dis(pioche('o'+od[1],od[2]));tableau();verrou(false);return}
  if(!reste()){geste('hausse');await dis(pioche('fini',R.fini));verrou(false);return}
  const s=R.sujets.find(([x])=>x.test(t)),serieux=s&&s===R.sujets[R.sujets.length-1];let o,ia=false;SQ.joue('pense');
  if(serieux)o=pioche('s'+R.sujets.length,s[1]);else try{o=await voeu(t);ia=true}catch{o=s?pioche('s'+R.sujets.indexOf(s),s[1]):pioche('vide',R.vide)}
  M.voeux++;M.h.push({v:t.slice(0,120),t:o.slice(0,200)});M.h=M.h.slice(-5);garde();voice.blip(true);live.glitch=.9;geste('toi','hausse','pouce','montre','muscle');
  await dis(o);self.derniereIA=ia;tableau();verrou(false)}
form.addEventListener('submit',e=>{e.preventDefault();const t=txt.value.trim();if(!t||occupe)return;txt.value='';txt.blur();recoit(t)});
$('cmd').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||occupe)return;verrou(true);mine.textContent='';live.glitch=.7;self.derniereIA=false;tableau();geste(...{motive:['muscle','saute','toi','bravo'],rire:['rigole','danse','hausse'],flemme:['accroupi','etire'],compli:['coeur','bisou','pouce','bravo']}[b.dataset.c]);await dis(pioche(b.dataset.c,R[b.dataset.c]));verrou(false)});
// ------ reveil : on frotte la cassette ------
let frot=0,reveil=false;
// iPhone : le son n'est permis que dans certains gestes (lever le doigt, toucher). On retente a chacun, tant qu'il ne tourne pas.
const etatSon=()=>{const s=$('snd');s.hidden=!voice.ctx||!reveil;s.textContent=!voice.on?'Son coupé':voice.ok()?'Son activé':'Touche pour le son'};
const debloque=()=>{if(!voice.ctx){voice.unlock();if(voice.ctx)voice.ctx.addEventListener('statechange',()=>{voice.reprend();etatSon()})}if(voice.ctx&&!voice.ok()){try{voice.ctx.resume()?.then(()=>{voice.reprend();etatSon()},()=>{})}catch{}}etatSon()};
// 1. on lance la cassette : ce toucher ouvre le son, comme le bouton du jeu ; 2. on frotte
let lancee=false,bande=null;
function lance(){if(lancee||!pret)return;lancee=true;debloque();$('lance').hidden=true;$('frotte').hidden=$('jauge').hidden=$('go').hidden=false;$('etat').textContent='LECTURE ▸';live.glitch=1.1;cadre();
  const c=voice.ctx;if(!c)return;try{const t=c.currentTime+.02;[[t,150,.5],[t+.16,95,.6]].forEach(([a,f,v])=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f,a);o.frequency.exponentialRampToValueAtTime(45,a+.12);g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+.16);o.connect(g);g.connect(voice.comp);o.start(a);o.stop(a+.2)});
    // le bruit de bande qu'on entend en frottant
    const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(.6+.4*Math.sin(i/90));const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.Q.value=3;f.frequency.value=700;g.gain.value=0;s.connect(f);f.connect(g);g.connect(voice.comp);s.start();bande={s,f,g}}catch{}}
const gratte=d=>{if(!bande)return;const t=voice.ctx.currentTime;bande.f.frequency.setTargetAtTime(500+Math.min(d,60)*45,t,.02);bande.g.gain.cancelScheduledValues(t);bande.g.gain.setTargetAtTime(Math.min(.5,.08+d/70),t,.015);bande.g.gain.setTargetAtTime(0,t+.09,.05)};
$('lance').addEventListener('click',lance);$('c').addEventListener('click',lance);
live.frotte=d=>{if(reveil||!live.goal||!pret)return;if(!lancee){levees.push(lance);return}gratte(d);frot+=Math.min(d,60);$('jauge').firstElementChild.style.width=Math.min(100,frot/11)+'%';live.glitch=Math.max(live.glitch,Math.min(1.2,frot/900));if(frot>1100)sort()};
let pret=false,leve=true,levees=[];
addEventListener('pointerdown',()=>leve=false,true);
for(const n of['pointerdown','touchstart','pointerup','touchend','mouseup','click','keydown'])addEventListener(n,()=>{if(pret)debloque()},{capture:true,passive:true});
// on attend touchend (et pas seulement pointerup) : c'est lui qui donne le droit au son
for(const n of['pointerup','touchend','touchcancel','pointercancel','click'])addEventListener(n,()=>{leve=true;setTimeout(()=>levees.splice(0).forEach(f=>f()),60)},{capture:true,passive:true});
async function sort(){
  if(reveil)return;reveil=true;live.glitch=1.4;live.goal=0;live.intro=false;live.talk=true;live.eg=0;live.frame(NEAR);$('intro').classList.remove('on');
  if(!leve&&!voice.ok())await Promise.race([new Promise(r=>levees.push(r)),pause(4000)]); // seulement si le son n'est pas deja ouvert
  setTimeout(()=>{try{bande?.s.stop()}catch{}bande=null},900);
  voice.blip(true);await pause(1500);$('intro').hidden=true;$('ui').classList.add('on','talk');SQ.joue('salut');
  const j=jour(),hier=jour(new Date(Date.now()-864e5));nouveau=M.vu!==j;if(nouveau){M.j=M.vu===hier||!M.vu?M.j+1:1;M.voeux=0;M.vu=j}garde();
  demandeNom=!M.n;tableau();etatSon();
  if(demandeNom)await dis(APP?R.transfert:R.premier);
  else await dis(nouveau?pioche('bonjour',R.bonjour)+' '+pioche('jour',R.jour):pioche('retour',R.retour));
  form.hidden=false;verrou(false);tableau()}
$('go').addEventListener('click',()=>{debloque();sort()});
$('snd').addEventListener('click',()=>{if(voice.on&&$('snd').textContent==='Touche pour le son')return;voice.on=!voice.on;if(voice.out)voice.out.gain.value=voice.on?1:0;etatSon();$('snd').setAttribute('aria-pressed',voice.on)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){voice.ctx?.resume();if(reveil&&M.vu&&M.vu!==jour())location.reload()}});
// ------ l'emporter : ecran d'accueil ------
let invite=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();invite=e});
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),DANS=/Instagram|FBAN|FBAV|Messenger|TikTok|Snapchat|Line\//i.test(UA);
const PART='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
if(APP)$('garde').textContent='Réglages';
$('garde').addEventListener('click',()=>{
  const l=APP?[]:DANS?['Ouvre cette page dans '+(IOS?'Safari':'Chrome')+' : menu « … » en haut, puis « Ouvrir dans le navigateur ».','Reviens ensuite sur « L’emporter », je te guide.']
    :IOS?['Dans Safari, touche Partager '+PART+'. S’il est caché, il est dans le menu « … ».','Fais défiler, puis choisis « Sur l’écran d’accueil ».','Touche « Ajouter ». Ma cassette apparaît avec tes applis.']
    :invite?['Touche « Installer » juste en dessous.','Ma cassette apparaît avec tes applis.']:['Ouvre le menu « ⋮ » du navigateur.','Choisis « Ajouter à l’écran d’accueil » ou « Installer ».'];
  $('ftitre').textContent=APP?'Réglages de la cassette':'Mets-moi sur ton écran d’accueil';$('etapes').innerHTML=l.map(x=>`<li>${x}</li>`).join('');$('etapes').hidden=!l.length;$('installer').hidden=APP||DANS||!invite;$('copier').hidden=!DANS;$('oublie').textContent='Tout effacer';$('feuille').hidden=false;$('ferme').focus()});
const ferme=()=>{$('feuille').hidden=true;$('garde').focus()};
$('ferme').addEventListener('click',ferme);$('feuille').addEventListener('click',e=>{if(e.target===$('feuille'))ferme()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('feuille').hidden)ferme()});
$('installer').addEventListener('click',async()=>{if(!invite)return;invite.prompt();await invite.userChoice;invite=null;ferme()});
$('copier').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);$('copier').textContent='Lien copié'}catch{$('copier').textContent=location.href}});
$('oublie').addEventListener('click',()=>{if($('oublie').textContent!=='Toucher encore pour confirmer'){$('oublie').textContent='Toucher encore pour confirmer';return}try{localStorage.removeItem('tonin-k7')}catch{}location.reload()});
// ------ demarrage : la cassette, au centre de l'ecran ------
const cadre=()=>{if(!live.goal)return;const c=$('c'),H=c.clientHeight,W=c.clientWidth,top=78,bot=Math.max(top+130,$('intro').getBoundingClientRect().top-14),s=Math.min((bot-top)/.70,W*.90/.92),near=Math.max(4.24,2/(W/H));
  live.cyE=1.2+((top+bot)/2-H/2)/s;live.eg=1;live.frame(Math.max(.3,H*2/s/near))};
live.ready=()=>{live.intro=true;live.real=.5;cadre();live.e=1;voice.load();$('jours').textContent=M.j?'JOUR '+M.j:'';if(M.n){$('histoire').textContent=`${M.n}, la copie dort encore.`}setTimeout(()=>{pret=true;$('intro').classList.add('on');cadre()},calm?0:1500)};
addEventListener('resize',cadre);
const vv=self.visualViewport;if(vv){const f=()=>$('ui').style.bottom=Math.max(0,innerHeight-vv.height-vv.offsetTop)+'px';vv.addEventListener('resize',f);vv.addEventListener('scroll',f)}
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
moteur();
