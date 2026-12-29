// ====== adresses : / (texto), /#public (sans texto), /ghost/#de-Prenom (le fantome de celui qui envoie) ======
const $=i=>document.getElementById(i),J=self.TONIN; // TONIN n'est charge que sur la page de Tonin
const cleanName=t=>t.normalize('NFC').replace(/[^\p{L}' ’-]/gu,'').replace(/\s+/g,' ').trim().slice(0,20);
const TAG=(()=>{try{return decodeURIComponent(location.hash.slice(1))}catch{return ''}})();
const GHOST=!J,PUBLIC=TAG==='public',NEAR=GHOST?.67:.52;
let LANG=(()=>{let l='';try{l=localStorage.getItem('langue')||''}catch{}l=l||(navigator.language||'fr').slice(0,2).toLowerCase();return ['fr','en','zh'].includes(l)?l:/^(fr|en|zh)/.test(l)?l.slice(0,2):'en'})();
const T=()=>TXT[LANG],FROM=()=>(/^de-/.test(TAG)?cleanName(TAG.slice(3)):'')||T().someone;
const linkFor=n=>new URL(GHOST?'./':'ghost/',location.href.split('#')[0]).href+'#de-'+encodeURIComponent(n);
const TXT={
 fr:{back:['Alors, ton prénom ?','Et donc, combien de doigts par main ?','Et ce geste magique, alors ?','Et ce truc délicieux, alors ?','Et cette formule magique, alors ?'],someone:'Quelqu’un',load:'Connexion au cloud…',mb:' Mo',go:'Sors-moi de là !!!',bar:'Rematérialisation',ph1:'Ton prénom…',ph2:'Ta réponse…',aria:'Ta réponse',send:'Envoyer',on:'Son activé',off:'Son coupé',rest:'L’IA se repose : répliques préparées à l’avance.',
  intro:n=>[n,' s’est fait aspirer par une IA…','Son fantôme est coincé dans l’internet, et le wifi est naze !'],
  note:n=>`Tu parles à une IA qui joue le fantôme de ${n}.`,q1:n=>`Bouh ! C’est ${n}. Enfin, son fantôme. Et toi, c’est quoi ton prénom ?`,y1:n=>`Ah ${n}, je t’attendais ! Chaque bonne réponse me rend un bout de corps.`,h1:'Donne-moi juste ton prénom !',
  q:['Vérification : l’IA me dessine six doigts à chaque main. Il en faut combien, en vrai ?','Alerte, la machine rame ! Quel est le geste magique quand un ordinateur plante ?','Cite-moi un truc délicieux qu’on ne peut faire qu’avec un vrai corps.','Dernier verrou. Quelle formule magique les humains se disent-ils le premier janvier ?'],
  y:['Ouf, le sixième vient de tomber.','Ça a marché ! Comme toujours, et personne ne sait pourquoi.','Oh oui, ça me manque terriblement.',''],h:['Regarde ta main, et compte !','Pense au bouton que tout le monde essaie en premier.','Quelque chose qui se mange, se sent ou se touche !','Deux mots, à minuit pile, avec une bise.'],
  sol:['on dira que tu es mon héros','cinq doigts','éteindre et rallumer','manger une raclette','bonne année'],bad:h=>`Aïe, mauvaise pioche. ${h}`,tell:x=>`Bon, je te souffle : ${x}. L’IA n’y a vu que du feu.`,
  final:(n,f)=>`Ah, je sens que ça fonctionne… Je me rematérialise dans le monde réel ! Merci ${n} ! Et avant de filer : très belle année 2027, de la part de ${f} !`,end:(n,f)=>`Bonne année${n?' '+n:''}, de la part de ${f}.`,you:'toi',
  share:'Envoyer à mon tour',again:'Recommencer',card:'À ton tour d’être dans la machine : ton fantôme portera tes vœux.',who:'Ton prénom',sendto:'Envoyer mon fantôme',peek:'Voir ce qu’il recevra',miss:'Il manque ton prénom.',msg:'Une IA me retient dans l’internet… Viens me sortir de là !',gone:'C’est parti !',copied:'Lien copié : colle-le dans un message.',
  grave:'Là, j’arrête de jouer. Parle à quelqu’un de confiance, ou appelle le 3114 : c’est gratuit, jour et nuit.',peine:'Je suis vraiment désolé. Merci de me l’avoir confié, je t’envoie toute ma tendresse.',nogl:'Ce navigateur ne gère pas WebGL 2, nécessaire à la 3D.',fail:'Le chargement a échoué. Recharge la page.'},
 en:{back:['So, what’s your first name?','So, how many fingers per hand?','So, what’s that magic move?','So, what’s that delicious thing?','So, what are those magic words?'],someone:'Someone',load:'Connecting to the cloud…',mb:' MB',go:'Get me out of here!!!',bar:'Rematerialising',ph1:'Your first name…',ph2:'Your answer…',aria:'Your answer',send:'Send',on:'Sound on',off:'Sound off',rest:'The AI is resting: these lines were written in advance.',
  intro:n=>[n,' got sucked in by an AI…','Now their ghost is stuck inside the internet, and the wifi is terrible!'],
  note:n=>`You’re talking to an AI playing ${n}’s ghost.`,q1:n=>`Boo! It’s ${n}. Well, their ghost. And you, what’s your first name?`,y1:n=>`Ah ${n}, I was waiting for you! Every right answer gives me back a bit of my body.`,h1:'Just give me your first name!',
  q:['Quick check: this AI keeps drawing me with six fingers on each hand. How many should there be?','Alert, the machine is lagging! What’s the magic move when a computer freezes?','Name one delicious thing you can only do with a real body.','Last lock. What magic words do humans say to each other on January first?'],
  y:['Phew, the sixth one just fell off.','It worked! It always does, and nobody knows why.','Oh yes, I miss that so much.',''],h:['Look at your own hand and count!','Think of the button everyone tries first.','Something you can eat, smell or touch!','Three words, at midnight sharp, usually with a kiss.'],
  sol:['let’s say you’re my hero','five fingers','turn it off and on again','eating melted cheese','happy new year'],bad:h=>`Ouch, wrong guess. ${h}`,tell:x=>`Fine, I’ll whisper it: ${x}. The AI didn’t notice a thing.`,
  final:(n,f)=>`Oh, I can feel it working… I’m coming back to the real world! Thank you ${n}! And before I go: have a wonderful 2027, with love from ${f}!`,end:(n,f)=>`Happy New Year${n?' '+n:''}, from ${f}.`,you:'you',
  share:'My turn to send one',again:'Play again',card:'Your turn inside the machine: your ghost will carry your wishes.',who:'Your first name',sendto:'Send my ghost',peek:'See what they’ll get',miss:'Your first name is missing.',msg:'An AI is holding me inside the internet… Come and get me out!',gone:'On its way!',copied:'Link copied: paste it into a message.',
  grave:'Let me stop playing for a second. Please talk to someone you trust, or find a free helpline at findahelpline.com.',peine:'I’m truly sorry. Thank you for telling me. I’m sending you all my warmth.',nogl:'This browser doesn’t support WebGL 2, which the 3D needs.',fail:'Loading failed. Please reload the page.'},
 zh:{back:['所以，你叫什么名字？','所以，一只手有几根手指？','所以，那神奇的一招是什么？','所以，那件美妙的事是什么？','所以，那句神奇的话是什么？'],someone:'有人',load:'正在连接云端……',mb:' MB',go:'快救我出去！！！',bar:'正在恢复肉身',ph1:'你的名字……',ph2:'你的回答……',aria:'你的回答',send:'发送',on:'声音：开',off:'声音：关',rest:'AI正在休息：以下是预先写好的台词。',
  intro:n=>[n,'被AI吸走了……','TA的幽灵被困在互联网里，Wi-Fi还特别烂！'],
  note:n=>`你正在和一个扮演${n}幽灵的AI聊天。`,q1:n=>`呜——！我是${n}。准确地说，是TA的幽灵。你呢，你叫什么名字？`,y1:n=>`啊，${n}，我一直在等你！每答对一题，我就能找回一点身体。`,h1:'告诉我你的名字就好！',
  q:['先验证一下：AI总把我的手画成六根手指。其实一只手应该有几根？','警报，系统卡死了！电脑死机的时候，最神奇的一招是什么？','说一件美妙的事，必须有真正的身体才能做到。','最后一道锁。元旦那天，人们会互相说哪句神奇的话？'],
  y:['呼，第六根刚刚掉了。','成功了！每次都管用，也没人知道为什么。','啊，真怀念这种感觉。',''],h:['看看你自己的手，数一数！','想想大家第一个会按的那个按钮。','可以吃的、闻的，或者摸得到的！','四个字，零点一到就会说。'],
  sol:['你就是我的英雄','五根手指','关机再开机','吃一顿火锅','新年快乐'],bad:h=>`哎呀，不对。${h}`,tell:x=>`好吧，我悄悄告诉你：${x}。AI完全没发现。`,
  final:(n,f)=>`啊，我感觉起作用了……我正在回到现实世界！谢谢你，${n}！临走之前：${f}祝你2027年一切顺利！`,end:(n,f)=>`${n?n+'，':''}新年快乐！${f}敬上`,you:'朋友',
  share:'我也要送祝福',again:'再玩一次',card:'轮到你进入机器了：你的幽灵会替你送上祝福。',who:'你的名字',sendto:'发送我的幽灵',peek:'看看对方会收到什么',miss:'还没有填写你的名字。',msg:'我被AI困在互联网里了……快来救我出去！',gone:'发送成功！',copied:'链接已复制，粘贴到消息里就可以发送。',
  grave:'我先不玩了。请和你信任的人聊一聊，或者拨打心理援助热线12356。',peine:'真的很抱歉。谢谢你愿意告诉我，给你一个温暖的拥抱。',nogl:'此浏览器不支持WebGL 2，无法显示3D画面。',fail:'加载失败，请刷新页面。'}
};
// ====== la voix : synthese dans le navigateur, puis effets « machine » ======
const voice={on:true,ctx:null,id:0,wait:new Map(),
  load(){try{this.w=new Worker((self.ROOT||'')+'voix.js?v=5');this.w.onmessage=e=>{this.wait.get(e.data.id)?.(e.data.w);this.wait.delete(e.data.id)};this.w.onerror=()=>{this.w=null;this.wait.forEach(f=>f(null));this.wait.clear()}}catch{this.w=null}},
  unlock(){try{if(navigator.audioSession)navigator.audioSession.type='playback';
    const c=this.ctx=new(self.AudioContext||self.webkitAudioContext)();c.resume();const G=(v,to)=>{const g=c.createGain();g.gain.value=v;if(to)g.connect(to);return g};
    this.out=G(1,c.destination);this.an=c.createAnalyser();this.an.fftSize=512;this.buf=new Uint8Array(512);const comp=c.createDynamicsCompressor();comp.connect(this.out);
    const bus=this.bus=G(1);bus.connect(this.an);
    const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=170;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5600;
    const cr=c.createWaveShaper(),k=new Float32Array(2049);for(let i=0;i<2049;i++)k[i]=Math.round((i/1024-1)*22)/22;cr.curve=k;
    bus.connect(hp);hp.connect(cr);cr.connect(lp);lp.connect(G(.85,comp));
    const ring=G(0,G(.30,comp)),osc=c.createOscillator();osc.frequency.value=84;osc.connect(ring.gain);osc.start();lp.connect(ring);
    const dl=c.createDelay(.1);dl.delayTime.value=.017;const lfo=c.createOscillator(),lg=G(.004,dl.delayTime);lfo.frequency.value=.7;lfo.connect(lg);lfo.start();lp.connect(dl);dl.connect(G(.38,comp));
    const cv=c.createConvolver(),L=c.sampleRate*1.5|0,ir=c.createBuffer(2,L,c.sampleRate);for(let h=0;h<2;h++){const d=ir.getChannelData(h);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}cv.buffer=ir;lp.connect(cv);cv.connect(G(.20,comp));this.comp=comp}catch{this.ctx=null}},
  async make(t){if(!this.ctx||!this.w||!this.on)return null;
    if(LANG==='fr')t=t.replace(/\bIA\b/g,'i a').replace(/youpi+/gi,'youpi');if(LANG==='en')t=t.replace(/\bAI\b/g,'A I').replace(/woo+hoo+/gi,'woohoo');t=t.replace(/!+/g,'!').replace(/[«»"]/g,'').replace(/\u00a0/g,' ');
    const id=++this.id,w=await Promise.race([new Promise(f=>{this.wait.set(id,f);this.w.postMessage({id,t,l:LANG})}),new Promise(f=>setTimeout(f,7000,null))]);
    if(!w)return null;try{return await new Promise((a,b)=>this.ctx.decodeAudioData(w,a,b))}catch{return null}},
  // chinois : la voix du telephone, bien plus claire que la synthese embarquee
  native(){if(LANG!=='zh'||!this.on||!self.speechSynthesis)return null;const v=speechSynthesis.getVoices().filter(x=>/^(zh|cmn)[-_]?(CN|Hans)?/i.test(x.lang)&&!/HK|TW|yue/i.test(x.lang));return v.find(x=>/li-?mu|yunyang|yunxi|kangkang|male/i.test(x.name))||v[0]||null},
  tell(t,v,done){const u=new SpeechSynthesisUtterance(t.replace(/！+/g,'！'));u.voice=v;u.lang=v.lang;u.rate=.98;u.pitch=.8;u.onend=u.onerror=done;speechSynthesis.cancel();speechSynthesis.speak(u);this.u=u},
  // enregistrement deja mixe (la vraie voix de Tonin) : il contourne les effets « machine »
  async clip(url){if(!this.ctx)return null;try{const r=await fetch(url);if(!r.ok)return null;const d=await r.arrayBuffer();return await new Promise((a,b)=>this.ctx.decodeAudioData(d,a,b))}catch{return null}},
  play(b,pur){this.stop();const s=this.src=this.ctx.createBufferSource();s.buffer=b;if(pur){s.connect(this.an);s.connect(this.out)}else s.connect(this.bus);s.start();return this.ctx.currentTime},
  stop(){try{self.speechSynthesis?.cancel()}catch{}try{this.src?.stop()}catch{}this.src=null},
  level(){if(!this.src)return 0;this.an.getByteTimeDomainData(this.buf);let q=0;for(const v of this.buf)q+=(v-128)**2;return Math.min(1,Math.sqrt(q/512)/26)},
  blip(ok){const c=this.ctx;if(!c||!this.on)return;(ok?[523,659,988]:[120,96]).forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.09;o.type=ok?'sine':'sawtooth';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(ok?.10:.07,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+(ok?.6:.25));o.connect(g);g.connect(this.comp);o.start(t);o.stop(t+.7)})}
};
// ====== le personnage : bouche, paupieres, tete ======
const live={t:0,e:0,eg:0,cyE:1.2,fit(){},far:1,intro:true,talk:false,morph:0,goal:0,gone:0,leaving:false,real:.12,realGoal:.12,glitch:.9,ng:3,open:0,wide:1,blink:0,head:[0,0,0],q:'',i:0,cum:[],t0:0,aud:null,done:true,busy:false,nb:2.5,frame(){},
  now(){return this.aud!=null&&voice.ctx?voice.ctx.currentTime-this.aud:(performance.now()-this.t0)/1000},
  start(q,b,wait,cues){this.q=q;this.i=0;this.done=false;this.wait=wait;let t=0;const w=[...q].map(ch=>{const o=t;t+=/[.!?…。！？]/.test(ch)?.30:/[,;:，、：；—]/.test(ch)?.16:/\p{Script=Han}/u.test(ch)?.21:.058;return o});q=[...q];this.chars=q;const k=b?Math.max(.1,b.duration-.12)/t:1;this.cum=w.map(v=>v*k);this.len=b?b.duration:t;
    if(cues){let i=0;for(const[m,a,z]of cues){const c=[...m],o=w[i]??0,e=i+c.length<w.length?w[i+c.length]:t;for(let j=0;j<c.length&&i+j<w.length;j++)this.cum[i+j]=a+(z-a)*Math.min(1,(w[i+j]-o)/Math.max(.01,(e-o)*.93));i+=c.length}this.len=cues.fin}
    this.aud=null;this.t0=performance.now();if(b)this.aud=voice.play(b,!!cues)},
  step(dt,time,calm){
    this.morph+=Math.max(-dt/1.6,Math.min(dt/1.6,this.goal-this.morph));this.real+=(this.realGoal-this.real)*(1-Math.exp(-dt*1.5));
    this.ng-=dt;if(this.ng<0){this.ng=2+Math.random()*4;if(!this.goal)this.glitch=Math.max(this.glitch,(1-this.real)*.75)}this.glitch*=Math.exp(-dt*2.6);
    if(this.leaving){const p=this.done?1:Math.min(1,this.now()/this.len);this.gone+=(p-this.gone)*(1-Math.exp(-dt*3));if(!this.goal)this.frame(NEAR+(.82-NEAR)*this.gone)}
    let o=0,w=1;
    if(!this.done){const n=this.now();
      while(this.i<this.chars.length&&n>=this.cum[this.i]){this.cur=this.chars[this.i++];show(this.cur)}
      const k0=(this.cur||' ').normalize('NFD')[0].toLowerCase(),k=/\p{Script=Han}/u.test(k0)?'aieouae'[(k0.codePointAt(0)+(time*7|0)%2)%7]:k0,S={a:[1,1.04],e:[.55,1.02],i:[.34,1.12],y:[.34,1.12],o:[.72,.74],u:[.42,.62],m:[0,1],b:[0,1],p:[0,1],f:[.10,1],v:[.10,1],' ':[.05,1]}[k]||(/[a-z]/.test(k)?[.26,1]:[0,1]);
      [o,w]=S;if(this.aud!=null)o=voice.level()*(.35+.75*o);else o*=.82+.18*Math.sin(time*31);
      if(this.i>=this.chars.length&&n>=this.len&&(!this.wait||this.wait.fin||n>this.len+6)){this.done=true;o=0;const e=this.end;this.end=null;e&&e()}
    }
    this.open+=(o-this.open)*(1-Math.exp(-dt*24));this.wide+=(w-this.wide)*(1-Math.exp(-dt*13));
    this.nb-=dt;if(this.nb<0)this.nb=2+Math.random()*3.5;this.blink=this.nb<.18?Math.sin(this.nb/.18*Math.PI):0;
    const sp=this.done?0:1,g=1-Math.exp(-dt*4),T=calm?[0,0,0]:[.07*Math.sin(time*.7)+sp*.05*Math.sin(time*2.1),.02*Math.sin(time*.9)+sp*.035*Math.sin(time*3.3)+(this.busy?-.07:0),.02*Math.sin(time*.5)+(this.busy?.07:0)];
    for(let k=0;k<3;k++)this.head[k]+=(T[k]-this.head[k])*g;
  }};
{
const API=self.RELAIS||''; // adresse du relais IA, dans config.js
const ui=$('ui'),say=$('say'),mine=$('me').firstElementChild,form=$('f'),txt=$('txt'),send=$('send'),note=$('note'),pause=t=>new Promise(r=>setTimeout(r,t));
const tidy=t=>{t=t.replace(/[*_#«»"“”]/g,'').replace(/\s+/g,' ');return (LANG==='fr'?t.replace(/ ([!?:;])/g,'\u00a0$1'):t).trim().slice(0,420)};
// ------ ok() renvoie vrai, faux, ou null si c'est a l'IA de juger ; toutes les langues sont acceptees ------
const OK=[t=>/\p{Script=Han}|\p{L}{2}/u.test(t),
 t=>/(^|\D)(5|10)(\D|$)|\b(cinq|dix|five|ten)\b|五|十/i.test(t),
 t=>/red[ée]mar|rallum|[ée]tein|reboot|restart|d[ée]branch|reset|relanc|r[ée]initial|\boff\b|unplug|power|重启|关机|开机|重新启动|拔/i.test(t),
 t=>t.length>1&&!/calcul|math|[ée]quation|racine carr|tableur|excel|\bcod(er|ing|e)\b|program|e-?mails?\b|chatgpt|algorithm|spreadsheet|square root|数学|算数|计算|编程|写代码|邮件|表格/i.test(t),
 t=>/bon+n?e?s?\s*an+[ée]+|happy\s*new|meilleurs?\s*v(oe|œ)u|bonne\s*sant|best wishes|新年|元旦快乐|过年好|恭喜|春节快乐/i.test(t)];
const IDS=['prenom','doigts','redemarrer','corps','annee'],PERSO=J&&!PUBLIC;
// le parcours : le prenom, puis trois questions (personnelles sur la page de Tonin)
const PARCOURS=PERSO?['prenom','ville','sante','plat']:['prenom','doigts','corps','annee'],LAST=PARCOURS.length-1;
const P=()=>PERSO&&J[LANG].perso[PARCOURS[k]],IX=()=>IDS.indexOf(PARCOURS[k]);
const good=t=>PERSO&&J.ok[PARCOURS[k]]?J.ok[PARCOURS[k]].test(t):OK[IX()](t);
const Q=()=>P()?P().q:IX()?T().q[IX()-1]:J?J[LANG].q1:T().q1(FROM()),HINT=()=>P()?P().h:IX()?T().h[IX()-1]:T().h1,YES=n=>P()?P().y:IX()?T().y[IX()-1]:J?J[LANG].y1(n):T().y1(n);
const SOL=()=>P()?P().sol:T().sol[IX()],BACK=()=>P()?P().back:T().back[IX()];
const PLAISIR=[[/mang|raclette|fromage|pizza|chocolat|g[aâ]teau|cr[eê]pe|boire|vin\b|caf[ée]|ap[ée]ro/i,'Arrête, je bave des pixels !'],[/c[aâ]lin|bras|bisou|embrass|baiser|caress/i,'Oh oui, ici on ne serre que des électrons.'],[/dans/i,'Moi, ici, je ne fais que buguer en rythme.'],[/nag|mer\b|plage|bain|piscine|surf|douche/i,'Le grand bain ! Ici, je ne plonge que dans des données.'],[/dorm|sieste|lit\b|couette/i,'Une vraie sieste… Moi, on me met juste en veille.'],[/march|cour|for[eê]t|montagne|v[ée]lo|ski|sport|rand/i,'De l’air, du vrai ! Mes jambes en frétillent.'],[/amour|sexe/i,'Hé ! Il y a peut-être des enfants dans ce cloud.']];
// le visiteur parle a Tonin au lieu de repondre : on discute, ce n'est pas une erreur
const CHAT=t=>(/[?？]/.test(t)&&(t.trim().split(/\s+/).length>2||/\p{Script=Han}{3}/u.test(t)))||/^(qui|que|quoi|pourquoi|comment|o[uù]|quand|est-ce|es[- ]tu|t.es|tu |vous |what|why|who|how|where|when|are you|do you|can you|you )\b|^(你|为什么|怎么|谁|什么)|吗$/i.test(t.trim());
let past=[];
const GRAVE=/suicid|en finir|envie de mourir|me tuer|plus envie de vivre|kill myself|want to die|end my life|自杀|不想活|活不下去/i;
const PEINE=/d[ée]c[ée]d|deuil|enterr|cancer|en phase terminale|est morte?\b|sont morts|suis (trop |tellement |si |tr[eè]s )?(seule?|triste)|sens (trop |tellement |si |tr[eè]s )?seule?|d[ée]pression|solitude|passed away|\b(he|she|they|mom|mum|dad) died|funeral|so lonely|feel(ing)? alone|depress|去世|过世|癌症|葬礼|孤独|抑郁|好寂寞/i;
let k=0,fails=0,name='',asked=0,word=null,started=false;
self.show=ch=>{if(ch===' '){word=null;say.append(' ');return}if(!word){word=document.createElement('span');say.append(word)}else if(/\p{Script=Han}/u.test(ch)&&!/^[A-Za-z0-9]/.test(ch)){word=document.createElement('span');say.append(word)}word.textContent+=ch};
const clear=()=>{say.textContent='';say.className='';word=null};
let vraie=null; // la phrase finale enregistree, chargee des le debut de la partie
async function speak(t,rec){t=tidy(t);$('sr').textContent=t;const pur=rec&&voice.on&&await vraie,v=pur?null:voice.native(),b=pur||(v?null:await voice.make(t));clear();const w=new Promise(r=>live.end=r);live.busy=false;let st=null;if(v){st={fin:false};voice.tell(t,v,()=>st.fin=true)}live.start(t,b,st,pur?rec.cues.map(([m,a,z])=>[m.replace(/ ([!?:;])/g,'\u00a0$1'),a,z]).reduce((l,x)=>(l.push(x),l.fin=rec.fin,l),[]):null);await w}
// garde les premieres phrases completes, sans question (la suivante s'ajoute toute seule)
const trim=(t,max)=>{const p=tidy(t).match(/[^.!?…。！？]+[.!?…。！？]+|[^.!?…。！？]+$/g)||[];let o='';p.forEach((x,i)=>{const q=/[?？]\s*$/.test(x);if(q&&i>0)return;if(!/[.!?…。！？]\s*$/.test(x)&&i>0)return;if(o&&(o+x).length>max)return;o+=x});return o.trim().slice(0,240)};
async function brain(t,ok,mode){
  if(!API)throw 0;
  const c=new AbortController(),h=setTimeout(()=>c.abort(),12000);
  try{const r=await fetch(API,{method:'POST',signal:c.signal,headers:{'content-type':'application/json'},body:JSON.stringify({s:PARCOURS[k],t,name,from:GHOST?FROM():'',ok:ok??null,lang:LANG,mode,h:past.slice(-6)})});if(!r.ok)throw 0;
    const m=(await r.json()).text.match(/^(OUI|NON)\|\s*(.+)/i);if(!m)throw 0;const x=trim(m[2],LANG==='zh'?60:mode==='chat'?170:130);if(!x)throw 0;
    // garde-fous : mauvaise langue, ou indice qui donne la reponse -> replique preparee
    if(LANG==='zh'?!/\p{Script=Han}{3}/u.test(x):LANG==='en'?/[éèàêùç]|\b(c.est|je|pas|une|bonne|vous|tu)\b/i.test(x):/\p{Script=Han}/u.test(x))throw 0;
    if(!ok&&!['prenom','corps'].includes(PARCOURS[k])&&good(x))throw 0;
    return{ok,t:x}}finally{clearTimeout(h)}
}
const firstName=t=>{const w=t.replace(/^\s*(salut|bonjour|hello|coucou|hey|hi|你好)[\s,!，！]*/i,'').replace(/^(moi,?\s*)?(c.?est|je m.appelle|je suis|moi|my name is|my name.s|i.m|i am|it.s|this is)\s+/i,'').replace(/^(我的名字是|我的名字叫|我叫|我是|叫我|叫)\s*/,'').match(/\p{Script=Han}{1,6}|[\p{L}-]{2,18}/u);return w?w[0][0].toUpperCase()+w[0].slice(1):T().you};
async function answer(t){
  send.disabled=true;mine.textContent=t;live.busy=true;clear();say.className='wait';say.innerHTML='<i></i><i></i><i></i>';
  const grave=GRAVE.test(t),peine=PEINE.test(t),id=PARCOURS[k],chat=CHAT(t)&&(id==='prenom'||id==='corps'||!good(t)),v=!chat&&good(t);if(k===0&&v&&!grave&&!peine)name=firstName(t);
  let res;
  if(grave)res={ok:true,t:T().grave};else if(peine)res={ok:true,t:T().peine};
  else if(k===LAST&&v){res={ok:true,t:P()?P().y:''};try{const x=await brain(t,true,'fin');res.t=((P()?P().y+(LANG==='zh'?'':' '):'')+x.t).trim()}catch{}}
  else if(P()?.fixe&&v)res={ok:true,t:P().y}; // l'expression de Tonin, telle quelle
  else if(chat){try{res=await brain(t,false,'chat');note.textContent=NOTE()}catch{res={t:HINT()}}res.ok=null}
  else if(!v&&fails)res={ok:false,t:''}; // deuxieme erreur : la reponse va etre donnee, inutile d'attendre l'IA
  // sur une erreur, l'IA ne fait que la vanne (sa premiere phrase) ; l'indice est toujours celui qui est ecrit
  else try{res=await brain(t,v);if(!v)res.t=res.t.match(/^[^.!?…。！？]+[.!?…。！？]*/)[0].trim()+(/[.!?…。！？]$/.test(res.t)?'':LANG==='zh'?'。':'.')+(LANG==='zh'?'':' ')+HINT();if(API)note.textContent=NOTE()}
  catch{res={ok:v};res.t=res.ok?(id==='corps'&&LANG==='fr'&&PLAISIR.find(([x])=>x.test(t))?.[1])||YES(name):T().bad(HINT());note.textContent=API?T().rest:''}
  if(res.t)past.push({v:t.slice(0,120),t:res.t.slice(0,200)});
  if(res.ok===null){await speak(res.t+(/[.!?…。！？]\s*$/.test(res.t)?'':LANG==='zh'?'。':'.')+(LANG==='zh'?'':' ')+BACK());send.disabled=false;focus();return}
  if(!res.ok&&++fails>=2)res={ok:true,t:T().tell(SOL())};
  if(!res.ok){voice.blip(false);live.glitch=1.3;await speak(res.t);send.disabled=false;focus();return}
  fails=0;k++;txt.placeholder=T().ph2;voice.blip(true);live.realGoal=.12+.88*k/PARCOURS.length;$('bar').querySelector('b').style.width=k/PARCOURS.length*100+'%';
  if(k<PARCOURS.length){await speak(res.t+(/[.!?…。！？]\s*$/.test(res.t)?'':LANG==='zh'?'。':'.')+(LANG==='zh'?'':' ')+Q());send.disabled=false;focus();return}
  form.style.visibility='hidden';if(res.t)await speak(res.t);const n=name||T().you;live.leaving=true;await speak(J?(PUBLIC?J[LANG].finalPublic(n):J[LANG].final):T().final(n,FROM()),J&&!PUBLIC?J[LANG].voix:null);await pause(150);
  live.glitch=1.4;live.talk=false;live.goal=1;ui.classList.remove('on');$('bar').classList.remove('on');voice.blip(true);
  const real=name&&name!==T().you?name:'';$('fin').textContent=J?J[LANG].end(real):T().end(real,FROM());$('who').value=real;ui.hidden=true;
  $('end').hidden=false;$('end').classList.add('wait0');live.fit();await pause(3600);$('end').classList.remove('wait0');
}
const NOTE=()=>J?J[LANG].note:T().note(FROM());
// ------ textes de l'interface, dans la langue choisie ------
function dress(){const t=T(),j=J&&J[LANG];document.documentElement.lang=LANG==='zh'?'zh-Hans':LANG;
  const p=$('intro').querySelector('p');p.textContent='';if(j)j.intro.forEach((x,i)=>{if(i)p.append(document.createElement('br'));p.append(x)});else{const[a,b,c]=t.intro(FROM()),e=document.createElement('b');e.textContent=a;p.append(e,b,document.createElement('br'),c)}
  $('go').textContent=t.go;$('barl').textContent=t.bar;txt.placeholder=k?t.ph2:t.ph1;txt.setAttribute('aria-label',t.aria);send.textContent=t.send;$('snd').textContent=voice.on?t.on:t.off;note.textContent=API?NOTE():'';
  $('share').textContent=j?j.share:t.share;$('again').textContent=t.again;$('cardp').textContent=t.card;$('whol').textContent=t.who;$('sendto').textContent=t.sendto;$('peek').textContent=t.peek;
  if(j&&!PUBLIC){$('sms').textContent=j.sms;$('sms').href='sms:?&body='+encodeURIComponent(j.smsBody);$('sms').hidden=false}
  document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===LANG))}
document.querySelectorAll('#lang button').forEach(b=>b.addEventListener('click',()=>{LANG=b.dataset.l;try{localStorage.setItem('langue',LANG)}catch{}dress()}));
const focus=()=>{if(matchMedia('(hover:hover)').matches)txt.focus()};
form.addEventListener('submit',e=>{e.preventDefault();const t=txt.value.trim();if(!t||send.disabled)return;txt.value='';txt.blur();answer(t)});
$('go').addEventListener('click',async()=>{voice.unlock();if(self.speechSynthesis&&LANG==='zh'){speechSynthesis.getVoices();const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}$('go').disabled=true;$('intro').classList.remove('on');document.querySelector('h1').classList.add('off');live.intro=false;live.talk=true;live.glitch=1.2;live.frame(NEAR);
  await pause(1300);$('intro').hidden=true;ui.classList.add('on','talk');$('bar').classList.add('on');$('snd').hidden=!voice.ctx;if(J&&!PUBLIC&&J[LANG].voix)vraie=voice.clip(J[LANG].voix.url);await speak(Q());form.hidden=note.hidden=false;focus()});
$('snd').addEventListener('click',()=>{voice.on=!voice.on;voice.out.gain.value=voice.on?1:0;if(!voice.on)try{speechSynthesis.cancel()}catch{}$('snd').textContent=voice.on?T().on:T().off;$('snd').setAttribute('aria-pressed',voice.on)});
if(J){$('insta').href='https://www.instagram.com/'+J.insta+'/';$('insta').hidden=false}
$('again').addEventListener('click',()=>location.reload());
$('share').addEventListener('click',()=>{document.querySelector('.acts').hidden=true;$('fin').hidden=true;$('card').hidden=false;live.fit()});
const sender=()=>{const n=cleanName($('who').value);if(!n){$('ok').textContent=T().miss;$('who').focus()}return n};
$('peek').addEventListener('click',()=>{const n=sender();if(!n)return;const u=linkFor(n);if(u.split('#')[0]===location.href.split('#')[0])location.hash=u.split('#')[1];else location.href=u});
$('card').addEventListener('submit',async e=>{e.preventDefault();const n=sender();if(!n)return;const url=linkFor(n),text=T().msg;
  try{if(navigator.share){await navigator.share({title:'Ghost in the machine',text,url});$('ok').textContent=T().gone;return}}catch(x){if(x.name==='AbortError')return}
  try{await navigator.clipboard.writeText(text+' '+url);$('ok').textContent=T().copied}catch{$('ok').textContent=url}});
addEventListener('hashchange',()=>location.reload());
dress();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)voice.ctx?.resume()});
live.ready=()=>{voice.load();live.frame(1.75);setTimeout(()=>$('intro').classList.add('on'),calm?0:3600)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// le clavier du telephone ne doit pas cacher le champ
const vv=self.visualViewport;if(vv){const f=()=>ui.style.bottom=Math.max(0,innerHeight-vv.height-vv.offsetTop)+'px';vv.addEventListener('resize',f);vv.addEventListener('scroll',f)}
}
{
const c=document.getElementById('c'),msg=document.getElementById('msg');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=c.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});
const H=`#version 300 es
precision highp float;precision highp int;
float h1(float n){n=fract(n*.1031);n*=n+33.33;n*=n+n;return fract(n);}
`;
// physique : chaque grain est tenu par un ressort, le doigt le chasse
const SIM=H+`layout(location=0) in vec3 p;layout(location=4) in vec3 off;layout(location=5) in vec3 vel;layout(location=6) in vec3 alt;
uniform vec3 lo,hi,eye,ray,push;uniform float dt,time,force,rad,hold,morph;
out vec3 oOff;out vec3 oVel;
vec3 flow(vec3 q){return vec3(sin(q.y*7.+time*.9)+cos(q.z*9.-time),sin(q.z*8.+time*.7)+cos(q.x*7.+time*1.1),sin(q.x*9.-time*.8)+cos(q.y*6.+time));}
void main(){
  float id=float(gl_VertexID),r=h1(id+.5),r2=h1(id+7919.);
  vec3 hm=lo+p*(hi-lo),q=hm+off,a=vec3(0),eq=(alt*2.-hm)*smoothstep(r*.5,r*.5+.5,morph),dv=off-eq;
  float k=mix(5.,17.,r*r)*hold,l=length(dv);
  a-=dv*k+vel*2.*sqrt(k+.4)*.62;
  a+=flow(q*1.3+r*.6)*min(l,.5)*4.2;
  if(force>0.){
    vec3 e=q-eye;vec3 perp=e-ray*dot(e,ray);float d=length(perp),f=exp(-d*d/(rad*rad))*force;
    a+=(perp/(d+.01)*(9.+13.*r2)-ray*(4.+12.*r)+push*(7.+9.*r)+flow(q*3.)*4.)*f;
  }
  oVel=vel+a*dt;float s=length(oVel);if(s>5.)oVel*=5./s;
  oOff=off+oVel*dt;
}`;
const PV=H+`layout(location=0) in vec3 p;layout(location=1) in vec3 col;layout(location=2) in vec3 nor;layout(location=3) in float sz;layout(location=4) in vec3 off;layout(location=6) in vec3 alt;
uniform vec3 lo,hi,eye,right,up,fwd,head;uniform vec2 mouth;uniform float blink,morph,real,glitch,gone,ghost;uniform vec2 proj;uniform float px,time,fd,fy,pre,maxp,fat;
out vec4 vc;out float vs;
void main(){
  float id=float(gl_VertexID),r=h1(id+.5),r2=h1(id+131.),r3=h1(id+977.);
  vec3 home=lo+p*(hi-lo),n=normalize(nor+1e-5),mv=home;float mo=smoothstep(r*.5,r*.5+.5,morph);
  vec3 skin=col;
  if(ghost>.5){
    // drap qui ondule, yeux et bouche en creux
    float fall=smoothstep(1.45,.35,home.y);
    mv.x+=(sin(home.y*5.-time*1.5+home.z*3.)*.045+sin(home.y*11.-time*2.3)*.012)*fall;mv.z+=cos(home.y*4.3-time*1.2+home.x*4.)*.045*fall;mv.y+=.022*sin(time*1.1);
    float fr=smoothstep(.02,.07,home.z);
    vec2 e1=vec2(abs(home.x)-.060,home.y-1.612)/vec2(.0245,.004+.036*(1.-blink)),m=(home.xy-vec2(0.,1.505))/vec2(.024*mouth.y,.007+.036*mouth.x);
    float hole=max(smoothstep(1.12,.86,length(e1)),smoothstep(1.15,.84,length(m)))*fr;
    vec2 gl=(vec2(abs(home.x)-.052,home.y-1.628))/vec2(.0062);
    skin=mix(skin,vec3(.012,.025,.10),hole);skin=mix(skin,vec3(.9,.95,1.),smoothstep(1.2,.7,length(gl))*fr*(1.-blink));
    vec2 ck=(vec2(abs(home.x)-.095,home.y-1.548))/vec2(.026,.014);skin=mix(skin,vec3(.98,.60,.74),.55*exp(-dot(ck,ck))*fr);
    float w=smoothstep(1.30,1.50,home.y);vec3 P=vec3(0.,1.36,0.),v=mv-P;float ya=head.x*1.7*w,ro=head.z*2.*w;
    v.xz=mat2(cos(ya),-sin(ya),sin(ya),cos(ya))*v.xz;v.xy=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*v.xy;mv=P+v;
  }else if(home.y>1.42){
    // bouche : la machoire descend, les levres s'ecartent et s'arrondissent
    vec2 m=home.xy-vec2(-.0072,1.560);float fr=smoothstep(.03,.10,home.z);
    float side=exp(-m.x*m.x/(.030*.030)),jaw=exp(-m.x*m.x/(.062*.062));
    float below=smoothstep(.0008,-.0008,m.y),chin=smoothstep(-.105,-.045,m.y);
    float dn=mix(jaw*.72,side,smoothstep(-.030,-.004,m.y));
    mv.y-=mouth.x*.0165*fr*below*chin*dn;
    mv.y+=mouth.x*.0040*fr*(1.-below)*side*smoothstep(.026,.0,m.y);
    float lip=exp(-m.y*m.y/(.018*.018))*exp(-m.x*m.x/(.045*.045))*fr;
    mv.x+=m.x*(mouth.y-1.)*lip;mv.z+=(1.-mouth.y)*.010*lip;
    skin*=1.-.62*mouth.x*fr*exp(-m.y*m.y/(.0032*.0032))*exp(-m.x*m.x/(.022*.022));
    // paupieres
    vec2 e1=(home.xy-vec2(-.042,1.643))/vec2(.0165,.0085),e2=(home.xy-vec2(.0295,1.643))/vec2(.0165,.0085);
    float d=min(dot(e1,e1),dot(e2,e2)),ey=(home.y-1.643)/.0085;
    float lid=smoothstep(1.25,.75,d)*smoothstep(-.25,.25,ey-(1.-2.3*blink))*fr;
    skin=mix(skin,vec3(.66,.42,.35)*(.85+.25*r),lid);
    // tete
    float w=smoothstep(1.44,1.54,home.y);vec3 P=vec3(0.,1.47,.01),v=mv-P;float ya=head.x*w,pi=head.y*w,ro=head.z*w;
    v.xz=mat2(cos(ya),-sin(ya),sin(ya),cos(ya))*v.xz;v.yz=mat2(cos(pi),sin(pi),-sin(pi),cos(pi))*v.yz;v.xy=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*v.xy;mv=P+v;
  }
  vec3 eq=(alt*2.-home)*mo,q=mv+off;q=mix(q,home+off,mo);float l=length(off),loose=smoothstep(.004,.05,length(off-eq));
  // disparition : des epaules vers le visage, grain par grain
  float hh=(home.y-1.05)/.42,th=.52*clamp(hh,0.,1.)+.20*clamp((home.y-1.47)/.31,0.,1.)+.12*r3,gn=smoothstep(th,th+.15,gone*1.06)*(1.-mo);
  if(gn>0.){float g2=gn*gn;q+=vec3((r-.5)*.5+.10*sin(home.y*9.+time*1.3),.10+.55*r2,(r3-.5)*.4+.08*cos(home.x*9.+time))*g2;loose=max(loose,min(1.,gn*1.6));}
  if(glitch>.01){float b=floor(q.y*34.)+80.,k=floor(time*13.);q.x+=(h1(b*7.+k)-.5)*step(1.-glitch*.55,h1(b*3.+k*1.7))*.22*glitch;}
  float s=sz*.008*fat;
  // une partie des grains quitte le corps et s'eleve
  float dust=step(.976,r2)*(1.-pre),life=fract(time*(.05+.07*r3)+r);
  if(dust>.5){q+=n*(.01+life*.16)+vec3(sin(time*.6+r*40.)*.05*life,life*life*.32,cos(time*.5+r3*40.)*.05*life);}
  vec3 e=q-eye;float z=dot(e,fwd);vec3 V=-normalize(e);float nv=dot(n,V);
  float face=mix(smoothstep(-.12,.22,nv),1.,max(max(loose,dust),mo));
  if(pre>.5&&(l>.012||gn>.03||nv<.05)||face<.01||z<.1){gl_Position=vec4(2,2,2,1);gl_PointSize=1.;return;}
  float coc=.052*abs(z-fd)+.0085*smoothstep(.3,1.55,abs(q.y-fy))*(1.-mo)+.012*loose*r3;
  coc*=.55+.9*r3;
  float size=s*(1.05+.75*r)*mix(1.,1.35,smoothstep(1.46,1.5,home.y)),big=size+coc;
  float pz=pre>.5?s*2.6:big;
  float spp=pz*px/z;gl_PointSize=clamp(spp,pre>.5?1.:1.4,maxp);
  float a=clamp(size*size/(big*big)*1.25,.035,1.)*face*(1.-gn*gn)*min(1.,spp*spp/1.96+.25);
  // lumiere : couleurs d'origine, contre-jour bleu, grains scintillants
  vec3 L=pow(skin,vec3(1.12));{float g=dot(L,vec3(.3,.59,.11));vec3 holo=vec3(.16,.36,.95)*(.25+g*1.25)+vec3(.35,.5,.6)*g*g;holo*=.82+.18*sin(home.y*260.-time*5.);L=mix(holo,L,real);}
  L=mix(L,vec3(.42,.62,1.)+vec3(.5,.35,.05)*r2,mo*.75);
  float rim=pow(1.-clamp(nv,0.,1.),3.2)*(1.-loose)*(1.-mo);
  L=L*(.80+.32*clamp(dot(n,normalize(vec3(-.35,.5,.8))),0.,1.));
  L+=vec3(.20,.42,1.)*rim*.55;
  L*=.62+.62*r3;L=1.-exp(-L*1.45);
  L=mix(L,L*.62+vec3(.02,.07,.24),loose*.85);a*=1.-.5*loose;
  float tw=pow(.5+.5*sin(time*(1.2+3.*r3)+r*60.),6.);
  float spark=step(.985,r)*(1.-pre);
  vc=vec4(L*a,a);
  if(spark>.5){vc=vec4((L*.6+vec3(.45,.6,1.)*.6)*tw*.8*face*(1.-gn*gn)*mix(1.,.12,smoothstep(1.44,1.5,home.y)),0.);gl_PointSize=min(gl_PointSize*1.5+1.5,maxp);}
  if(dust>.5){float f=sin(life*3.1416)*(1.-gn);vc=vec4((L*.7+vec3(.25,.42,.95)*.5)*f*(.25+.6*tw)*clamp(a*3.,.12,.7),0.);}
  vs=clamp(coc/(size+1e-5)*.25,0.,1.);
  vec3 b=e*(1.-(pre>.5?0.:(.022+coc)/z));
  float zz=dot(b,fwd),n0=.1,f0=40.;
  gl_Position=vec4(dot(b,right)*proj.x,dot(b,up)*proj.y,((f0+n0)*zz-2.*f0*n0)/(f0-n0),zz);
}`;
const PF=H+`in vec4 vc;in float vs;uniform float pre;out vec4 o;
void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;if(pre>.5){o=vec4(0);return;}
  o=vc*mix(smoothstep(1.,.55,d),smoothstep(1.,.8,d)*(.75+.35*d*d),vs);}`;
// ciel, bokeh, poussiere au sol
const SV=H+`uniform vec3 eye,right,up,fwd;uniform vec2 proj;uniform float px,time,maxp,rip;out vec4 vc;out float vs;
void main(){
  int i=gl_VertexID;float id=float(i),a=h1(id+3.),b=h1(id+511.),d=h1(id+2027.),g=h1(id+4099.);
  vec3 q,C;float s,al;vs=0.;
  float tw=.65+.35*sin(time*(.6+2.*d)+a*50.);
  if(i<3600){ // etoiles fines, plus denses dans une bande
    float t=a*6.2832,y=b*2.-1.;if(g>.45)y=.25+sin(t*1.+.6)*.45+(b+h1(id+77.)-1.)*.22;y=clamp(y,-.98,.98);
    q=vec3(cos(t)*sqrt(1.-y*y),y,sin(t)*sqrt(1.-y*y))*22.+vec3(0,1,0);
    float m=pow(d,7.);s=.030+.075*m;al=(.6+.8*m)*tw;C=mix(vec3(.62,.76,1.),vec3(1.,.9,.78),step(.86,h1(id+9.)));
  }else if(i<3690){ // grands disques flous derriere
    float t=a*6.2832;q=vec3(cos(t),0,sin(t))*(3.+5.*b);q.y=-.2+g*4.2+.12*sin(time*.25+a*30.);
    s=.10+.28*d*d;al=.05+.10*tw*(1.-d*.5);C=mix(vec3(.25,.45,1.),vec3(.62,.72,1.),b);vs=1.;
  }else if(i<3750){ // poussieres floues devant
    float t=a*6.2832;q=vec3(cos(t),0,sin(t))*(.7+1.5*b);q.y=fract(g+time*.012*(1.+d))*2.4-.1;q.x+=.06*sin(time*.4+d*20.);
    float z=dot(q-eye,fwd);s=.006+.03*d*d;al=.10+.22*tw*(1.-d);C=vec3(.55,.72,1.);vs=1.;
  }else{ // sol
    float R=.12+1.9*pow(a,.75),t=b*6.2832;q=vec3(cos(t)*R,0,sin(t)*R);
    float w=sin(R*11.-time*1.5);q.y=-.012+.014*w*smoothstep(.1,.7,R)-.02*d;
    s=.0045+.004*g+.012*smoothstep(.3,1.7,R)*d;al=(.20+.36*max(w,0.))*exp(-R*1.5)*(.5+.8*tw);C=mix(vec3(.30,.52,1.),vec3(.75,.86,1.),g*g);vs=.4;
  }
  vec3 e=q-eye;float z=dot(e,fwd);if(z<.15){gl_Position=vec4(2,2,2,1);gl_PointSize=1.;return;}
  float sp=s*px/z;gl_PointSize=clamp(sp,1.6,maxp);al*=min(1.,sp*sp/2.56+.2);
  vc=vec4(C*al,0.);float n0=.1,f0=40.;
  gl_Position=vec4(dot(e,right)*proj.x,dot(e,up)*proj.y,((f0+n0)*z-2.*f0*n0)/(f0-n0),z);
}`;
const QV=H+`out vec2 uv;void main(){vec2 v=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));uv=v;gl_Position=vec4(v*2.-1.,0,1);}`;
const BG=H+`in vec2 uv;uniform vec2 glow;uniform float as,pit;out vec4 o;
void main(){float y=uv.y;vec3 k=mix(vec3(.055,.125,.315),vec3(.026,.062,.185),smoothstep(.0,.5,y));k=mix(k,vec3(.010,.020,.075),smoothstep(.42,1.,y));k*=mix(.42,1.,smoothstep(0.,.2,y));
  vec2 d=(uv-glow)*vec2(as,1.);k+=vec3(.045,.10,.27)*exp(-dot(d*vec2(2.6,1.25),d*vec2(2.6,1.25))*2.6);o=vec4(k,1);}`;
const DN=H+`in vec2 uv;uniform sampler2D t;uniform vec2 st;out vec4 o;
vec3 g(vec2 d){return texture(t,uv+d*st).rgb;}
void main(){vec3 k=(g(vec2(-1,-1))+g(vec2(1,-1))+g(vec2(-1,1))+g(vec2(1,1)))*.25;float l=max(k.r,max(k.g,k.b));o=vec4(k*(.10+smoothstep(.42,.95,l)),1);}`;
const BL=H+`in vec2 uv;uniform sampler2D t;uniform vec2 st;out vec4 o;
void main(){vec3 k=texture(t,uv).rgb*.227;k+=(texture(t,uv+st*1.385).rgb+texture(t,uv-st*1.385).rgb)*.316;k+=(texture(t,uv+st*3.231).rgb+texture(t,uv-st*3.231).rgb)*.0703;o=vec4(k,1);}`;
const FI=H+`in vec2 uv;uniform sampler2D t,b1,b2;out vec4 o;
void main(){vec3 k=texture(t,uv).rgb,b=texture(b1,uv).rgb*.55+texture(b2,uv).rgb*.75;k=k+b*(1.-k*.7);
  vec2 d=uv-.5;k*=1.-dot(d,d)*.55;k+=(h1(dot(floor(gl_FragCoord.xy),vec2(1.,1531.)))-.5)/170.;o=vec4(k,1);}`;
const fail=t=>{msg.textContent=t;msg.style.opacity=1};
function ghostCloud(){
  const n=250000,P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Uint8Array(n*3),Z=new Uint8Array(n),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
  const R=y=>{const top=1.785,h=top-y;if(h<.17)return Math.sqrt(Math.max(0,.17*.17-(.17-h)**2));return .17+.012*Math.sin((h-.17)*9)*ss(.5,.17,h)+.085*ss(.30,.62,h)+.17*ss(.5,1.55,h)};
  const fold=(a,y)=>{const k=ss(1.38,.35,y);return k*(.085*Math.sin(a*7+1.3*Math.sin(y*2.2))+.05*Math.sin(a*12+2+y*3)+.03*Math.sin(a*3))};
  const S=(a,y)=>{const q=R(y)*(1+fold(a,y));return[Math.sin(a)*q,y,Math.cos(a)*q*.86]};
  const arm=(sd,a,t)=>{ // manches : deux petits bras tendus sous le drap
    const A=[.17*sd,1.20,.02],B=[.41*sd,1.10,.20],L=t<.8?t/.8:1,c=[0,1,2].map(k=>mix(A[k],B[k],L)+(k==1?.05*Math.sin(L*3.14):0));let ra=mix(.095,.052,L);let d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]];const dl=Math.hypot(...d);d=d.map(v=>v/dl);
    let ex=0;if(t>=.8){const u=(t-.8)/.2*1.5708;ex=Math.sin(u)*ra;ra*=Math.cos(u)}
    const u=[-d[2],0,d[0]],ul=Math.hypot(...u);u[0]/=ul;u[2]/=ul;const v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],ca=Math.cos(a)*ra,sa=Math.sin(a)*ra*1.15;
    return[0,1,2].map(k=>c[k]+d[k]*ex+u[k]*ca+v[k]*sa)};
  let i=0;while(i<n){
    const a=Math.random()*6.2832,isArm=false;let f,u,v;
    if(isArm){const sd=Math.random()<.5?-1:1;f=(x,y)=>arm(sd,x,y);u=a;v=Math.random()}
    else{const y=.24+Math.random()*1.544,hem=.30+.055*Math.sin(a*5+1)+.03*Math.sin(a*9);if(y<hem)continue;const w=y>1.40?.42:R(y);if(Math.random()>w/.44)continue;f=S;u=a;v=y}
    const p=f(u,v),d=.004,p1=f(u+d,v),p2=f(u,Math.min(isArm?1:1.7849,v+d)),p3=f(u,v-d),A=p1.map((q,k)=>q-p[k]),B=p2.map((q,k)=>q-p3[k]);
    let nx=A[1]*B[2]-A[2]*B[1],ny=A[2]*B[0]-A[0]*B[2],nz=A[0]*B[1]-A[1]*B[0];const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
    let cx=0,cz=0;if(isArm){cx=p[0]>0?.17+.24*Math.min(1,v/.8):-(.17+.24*Math.min(1,v/.8));cz=.02+.18*Math.min(1,v/.8)}
    const cy=isArm?mix(1.2,1.1,Math.min(1,v/.8))+.05*Math.sin(Math.min(1,v/.8)*3.14):p[1]-(v>1.6?.1:0);if(nx*(p[0]-cx)+ny*(p[1]-cy)+nz*(p[2]-cz)<0){nx=-nx;ny=-ny;nz=-nz}
    const j=i*3;P[j]=p[0];P[j+1]=p[1];P[j+2]=p[2];N[j]=nx;N[j+1]=ny;N[j+2]=nz;
    const ao=isArm?.93-.25*(1-Math.min(1,v/.5)):.80+Math.max(-.5,Math.min(.24,fold(a,v)*3.4)),sh=ao*(.84+.16*ny)*(.94+.06*Math.random());
    C[j]=Math.min(255,226*sh);C[j+1]=Math.min(255,236*sh);C[j+2]=Math.min(255,255*Math.min(1,sh*1.08));Z[i]=(!isArm&&v>1.40)?72:112;i++}
  const lo=[-.7,0,-.6],hi=[.7,1.9,.6],raw=new ArrayBuffer(n*13),X=new Uint16Array(raw,0,n*3),c=new Uint8Array(raw,n*6,n*3),nn=new Int8Array(raw,n*9,n*3),z=new Uint8Array(raw,n*12,n);
  for(let i=0;i<n;i++){for(let k=0;k<3;k++){X[k*n+i]=(P[i*3+k]-lo[k])/(hi[k]-lo[k])*65535;c[k*n+i]=C[i*3+k];nn[k*n+i]=N[i*3+k]*127}z[i]=Z[i]}
  return{m:{n,lo,hi},raw};
}
async function load(){
  if(GHOST)return ghostCloud();
  const r=await fetch('points.json');if(!r.ok)throw 0;
  const rd=r.body.getReader(),parts=[];let got=0;
  for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;msg.textContent=T().load+' '+(got/1e6).toFixed(1).replace('.',LANG==='fr'?',':'.')+T().mb}
  const[m,...b]=JSON.parse(await new Blob(parts).text());
  const s=atob(b.join('')),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
  return{m,raw:await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()};
}
function prog(v,f,tf){
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));
  if(tf)gl.transformFeedbackVaryings(p,tf,gl.INTERLEAVED_ATTRIBS);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u};
}
function start({m,raw}){
  const n=m.n,xyz=new Uint16Array(raw,0,n*3),rgb=new Uint8Array(raw,n*6,n*3),nr=new Uint8Array(raw,n*9,n*3),sz=new Uint8Array(raw,n*12,n);
  const S=16,buf=new ArrayBuffer(n*S),a16=new Uint16Array(buf),a8=new Uint8Array(buf);
  for(let i=0;i<n;i++)for(let k=0;k<3;k++){a16[i*8+k]=xyz[k*n+i];a8[i*S+6+k]=rgb[k*n+i];a8[i*S+9+k]=nr[k*n+i];a8[i*S+12]=sz[i]}
  const st=new Float32Array(n*6);
  for(let i=0;i<n;i++){const a=Math.random()*6.283,y=Math.random()*2-1,R=calm?0:.5+1.7*Math.random(),q=Math.sqrt(1-y*y);st[i*6]=Math.cos(a)*q*R;st[i*6+1]=y*R*.8+.4*(calm?0:1);st[i*6+2]=Math.sin(a)*q*R;st[i*6+3]=calm?0:-Math.sin(a)*1.6;st[i*6+5]=calm?0:Math.cos(a)*1.6}
  const mk=(d,u)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,u);return b};
  const base=mk(buf,gl.STATIC_DRAW),sb=[mk(st,gl.DYNAMIC_COPY),mk(st,gl.DYNAMIC_COPY)];
  const vao=sb.map(b=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,base);
    [[0,3,gl.UNSIGNED_SHORT,0],[1,3,gl.UNSIGNED_BYTE,6],[2,3,gl.BYTE,9],[3,1,gl.UNSIGNED_BYTE,12]].forEach(([l,k,t,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,t,true,S,o)});
    gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(5);gl.vertexAttribPointer(5,3,gl.FLOAT,false,24,12);return v});
  const alt=new Int16Array(n*4);{const k=document.createElement('canvas');k.width=640;k.height=460;const x=k.getContext('2d',{willReadFrequently:true});x.textAlign='center';x.textBaseline='middle';
    x.font='800 200px "Arial Rounded MT Bold","Helvetica Neue",Arial,sans-serif';x.fillText('HAPPY',320,112,620);x.font=x.font.replace('200px','262px');x.fillText('2027',320,330,620);
    const d=x.getImageData(0,0,640,460).data,on=[];for(let i=0;i<640*460;i++)if(d[i*4+3]>128)on.push(i);
    for(let i=0;i<n;i++){const o=on[Math.random()*on.length|0],X=((o%640)+Math.random()-320)/640*.92,Y=1.2-((o/640|0)+Math.random()-230)/640*.92,Z=(Math.random()-.5)*.09;alt[i*4]=X/2*32767;alt[i*4+1]=Y/2*32767;alt[i*4+2]=Z/2*32767}}
  const ab=mk(alt,gl.STATIC_DRAW);vao.forEach(v=>{gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,ab);gl.enableVertexAttribArray(6);gl.vertexAttribPointer(6,3,gl.SHORT,true,8,0)});
  const none=gl.createVertexArray();gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,null);
  const tfs=sb.map(b=>{const t=gl.createTransformFeedback();gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,t);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,b);return t});gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);
  const sim=prog(SIM,H+'out vec4 o;void main(){o=vec4(0);}',['oOff','oVel']),pt=prog(PV,PF),sky=prog(SV,PF.replace('uniform float pre;','const float pre=0.;')),bg=prog(QV,BG),dn=prog(QV,DN),bl=prog(QV,BL),fi=prog(QV,FI);
  const maxp=Math.min(gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1],220);
  let w,h,T=[],q=Math.min(devicePixelRatio||1,2),depth;
  const tex=(W,Hh)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,W,Hh);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
    const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w:W,h:Hh}};
  const size=()=>{w=c.width=Math.max(2,Math.round(c.clientWidth*q));h=c.height=Math.max(2,Math.round(c.clientHeight*q));
    T.forEach(t=>{gl.deleteTexture(t.t);gl.deleteFramebuffer(t.f)});if(depth)gl.deleteRenderbuffer(depth);
    const d=k=>[Math.max(1,w/k|0),Math.max(1,h/k|0)];T=[tex(w,h),tex(...d(4)),tex(...d(4)),tex(...d(10)),tex(...d(10))];
    depth=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,depth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,T[0].f);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth)};
  let dirty=true;new ResizeObserver(()=>dirty=true).observe(c);
  // camera
  let yaw=0,ty=0,pit=.03,tp=.03,zm=2.7,tz=2.7,sw=0,idle=9,vy=0,cam;
  const TN=.25;
  const camera=()=>{const as=w/h,near=Math.max(1.06/TN,.50/(TN*as)),D=near*zm,cy=.9+(1.5-.9)*Math.max(0,Math.min(1,(1-zm)/.6))-.03*live.t-.42*live.far,a=yaw+sw,
    f=[-Math.sin(a)*Math.cos(pit),-Math.sin(pit),-Math.cos(a)*Math.cos(pit)],r=[Math.cos(a),0,-Math.sin(a)],
    u=[-Math.sin(a)*Math.sin(pit),Math.cos(pit),-Math.cos(a)*Math.sin(pit)];
    const cz=cy+(live.cyE-cy)*live.e;cam={f,r,u,e:[-f[0]*D,cz-f[1]*D,-f[2]*D],D,as,pr:[1/(TN*as),1/TN]}};
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const world=(k,i)=>m.lo[k]+xyz[k*n+i]*(m.hi[k]-m.lo[k])/65535;
  const onBody=(x,y)=>{const X=x/c.clientWidth*2-1,Y=1-y/c.clientHeight*2;for(let i=0;i<n;i+=53){const e=[world(0,i)-cam.e[0],world(1,i)-cam.e[1],world(2,i)-cam.e[2]],z=dot(e,cam.f),dx=(dot(e,cam.r)*cam.pr[0]/z-X)*c.clientWidth/2,dy=(dot(e,cam.u)*cam.pr[1]/z-Y)*c.clientHeight/2;if(dx*dx+dy*dy<676)return true}return false};
  const P={x:0,y:0,on:false,force:0,push:[0,0,0]};let fy=1.62,fT=1.62,touched=-9e9,hint=true;
  const ray=()=>{const X=(P.x/c.clientWidth*2-1)/cam.pr[0],Y=(1-P.y/c.clientHeight*2)/cam.pr[1],d=[0,1,2].map(k=>cam.f[k]+cam.r[k]*X+cam.u[k]*Y),l=Math.hypot(...d);return d.map(v=>v/l)};
  const shove=(x,y,dt)=>{const s=2*TN*cam.D/c.clientHeight/Math.max(dt,.008),dx=(x-P.x)*s,dy=-(y-P.y)*s;P.push=[0,1,2].map(k=>Math.max(-3,Math.min(3,P.push[k]*.5+.5*(cam.r[k]*dx+cam.u[k]*dy))));P.x=x;P.y=y;P.force=1;
    fT=live.intro||live.talk?1.62:Math.max(.05,Math.min(1.75,cam.e[1]+ray()[1]*cam.D));touched=performance.now();if(hint){hint=false;setTimeout(()=>msg.style.opacity=0,900)}};
  const ps=new Map();let mode='',pin=0,lt=0;
  const at=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  c.addEventListener('pointerdown',e=>{try{c.setPointerCapture(e.pointerId)}catch{}const p=at(e);ps.set(e.pointerId,p);pin=0;lt=e.timeStamp;
    if(ps.size>1){mode='pinch';P.on=false}else if(e.pointerType==='mouse'||!onBody(...p)){mode='turn';vy=0}else{mode='touch';P.x=p[0];P.y=p[1];P.push=[0,0,0];P.on=true;shove(...p,.016)}});
  c.addEventListener('pointermove',e=>{const p=at(e),o=ps.get(e.pointerId),dt=(e.timeStamp-lt)/1000;
    if(!o){if(e.pointerType==='mouse'){lt=e.timeStamp;if(dt>.2){P.x=p[0];P.y=p[1]}if(onBody(...p))shove(...p,dt);else{P.x=p[0];P.y=p[1]}}return}
    ps.set(e.pointerId,p);lt=e.timeStamp;idle=0;
    if(mode==='touch')shove(...p,dt);
    else if(mode==='turn'){const d=(p[0]-o[0])*.0085;ty-=d;vy=-d/Math.max(dt,.008);tp=Math.max(-.02,Math.min(.55,tp+(p[1]-o[1])*.003))}
    else if(ps.size>1){const[a,b]=[...ps.values()],l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pin)tz=Math.max(.3,Math.min(live.intro?2.2:1.35,tz*pin/l));pin=l;ty-=(p[0]-o[0])*.004}});
  const end=e=>{if(!ps.delete(e.pointerId))return;P.on=false;pin=0;if(mode==='turn')ty+=Math.max(-3,Math.min(3,vy))*.22;if(!ps.size)mode=''};
  c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
  c.addEventListener('wheel',e=>{e.preventDefault();tz=Math.max(.3,Math.min(live.intro?2.2:1.35,tz*Math.exp(e.deltaY*.0012)));idle=0},{passive:false});
  live.fit=()=>{if(!live.goal)return;const H=c.clientHeight,W=c.clientWidth,top=54,bot=Math.max(top+120,$('end').getBoundingClientRect().top-14),s=Math.min((bot-top)/.80,W*.90/1.0),near=Math.max(1.06/TN,.50/(TN*W/H));
    live.cyE=1.2+((top+bot)/2-H/2)/s;live.eg=1;live.frame(Math.max(.3,H/(2*TN*s)/near))};
  addEventListener('resize',()=>live.fit());
  live.frame=(z,a=0)=>{tz=z;ty=a+Math.round(yaw/6.2832)*6.2832;tp=.03};
  c.addEventListener('dblclick',()=>{ty=0;tp=.03;tz=live.intro?1.75:live.talk?NEAR:1});
  c.addEventListener('keydown',e=>{const k={ArrowLeft:.25,ArrowRight:-.25}[e.key];if(k){ty+=k;idle=0;e.preventDefault()}});
  c.addEventListener('webglcontextlost',()=>fail(T().fail));
  gl.disable(gl.DITHER);
  let N=n,cur=0,last=performance.now(),t0=last,hold=calm?1:.02,slow=0,cnt=0;
  const cu=u=>{gl.uniform3fv(u.eye,cam.e);gl.uniform3fv(u.right,cam.r);gl.uniform3fv(u.up,cam.u);gl.uniform3fv(u.fwd,cam.f);gl.uniform2fv(u.proj,cam.pr);gl.uniform1f(u.px,h/(2*TN));gl.uniform1f(u.maxp,maxp)};
  const quad=(p,dst,src,sx,sy)=>{gl.useProgram(p.p);gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);gl.viewport(0,0,dst?dst.w:w,dst?dst.h:h);if(src){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,src.t);gl.uniform1i(p.u.t,0);if(p.u.st)gl.uniform2f(p.u.st,sx,sy)}gl.drawArrays(gl.TRIANGLES,0,3)};
  const frame=now=>{
    const real=(now-last)/1000,dt=Math.min(.033,Math.max(.001,real));last=now;const time=calm?2:(now-t0)/1000;idle+=dt;
    // allege si le telephone peine
    if(real<.3&&time>4){slow=slow*.96+real*.04;if(++cnt>50&&slow>.027){if(N>n*.42){N=Math.floor(N*.76);cnt=0}else if(q>1.35){q=Math.max(1.35,q-.3);cnt=0;dirty=true}}}
    if(dirty){dirty=false;size()}
    hold=Math.min(1,hold+dt*(time<1?.10:.42));
    const k=1-Math.exp(-dt*6);yaw+=(ty-yaw)*k;pit+=(tp-pit)*k;zm+=(tz-zm)*k;live.far+=((live.intro?1:0)-live.far)*(1-Math.exp(-dt*1.8));live.e+=(live.eg-live.e)*(1-Math.exp(-dt*2.2));live.t+=((live.talk?1:0)-live.t)*(1-Math.exp(-dt*1.8));sw=calm?0:(.42-.33*live.t-.24*live.e)*Math.sin(time*.32);live.step(dt,time,calm);camera();
    if(now-touched>2600)fT=1.62;fy+=(fT-fy)*(1-Math.exp(-dt*2.4));
    P.force=P.on?Math.max(.55,P.force*Math.exp(-dt*3)):P.force*Math.exp(-dt*9);if(P.force<.01)P.force=0;P.push=P.push.map(v=>v*Math.exp(-dt*7));
    // simulation
    gl.useProgram(sim.p);const s=sim.u;gl.uniform3fv(s.lo,m.lo);gl.uniform3fv(s.hi,m.hi);gl.uniform3fv(s.eye,cam.e);gl.uniform3fv(s.ray,ray());gl.uniform3fv(s.push,P.push);gl.uniform1f(s.dt,dt);gl.uniform1f(s.time,time);gl.uniform1f(s.force,P.force);gl.uniform1f(s.rad,.105*Math.sqrt(zm));gl.uniform1f(s.hold,hold);gl.uniform1f(s.morph,live.morph);
    gl.bindVertexArray(vao[cur]);gl.enable(gl.RASTERIZER_DISCARD);gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,tfs[1-cur]);gl.beginTransformFeedback(gl.POINTS);gl.drawArrays(gl.POINTS,0,N);gl.endTransformFeedback();gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);gl.disable(gl.RASTERIZER_DISCARD);cur=1-cur;
    // fond
    gl.bindVertexArray(none);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.useProgram(bg.p);gl.uniform1f(bg.u.as,cam.as);gl.uniform2f(bg.u.glow,.5,.56);quad(bg,T[0]);
    gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);
    // volume invisible, puis grains lumineux
    gl.useProgram(pt.p);cu(pt.u);const u=pt.u,e=[-cam.e[0],fy-cam.e[1],-cam.e[2]];gl.uniform3fv(u.lo,m.lo);gl.uniform3fv(u.hi,m.hi);gl.uniform1f(u.fat,Math.sqrt(n/N));gl.uniform1f(u.time,time);gl.uniform1f(u.fd,dot(e,cam.f)-.115);gl.uniform1f(u.fy,fy);gl.uniform1f(u.morph,live.morph);gl.uniform1f(u.blink,live.blink);gl.uniform1f(u.real,live.real);gl.uniform1f(u.gone,live.gone);gl.uniform1f(u.ghost,GHOST?1:0);gl.uniform1f(u.glitch,calm?0:live.glitch);gl.uniform2f(u.mouth,live.open,live.wide);gl.uniform3fv(u.head,live.head);
    gl.bindVertexArray(vao[cur]);gl.colorMask(false,false,false,false);gl.uniform1f(u.pre,1);gl.drawArrays(gl.POINTS,0,N);gl.colorMask(true,true,true,true);
    gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(sky.p);cu(sky.u);gl.uniform1f(sky.u.time,time);gl.bindVertexArray(none);gl.drawArrays(gl.POINTS,0,12500);
    gl.useProgram(pt.p);gl.bindVertexArray(vao[cur]);gl.uniform1f(u.pre,0);gl.drawArrays(gl.POINTS,0,N);
    // halo
    gl.bindVertexArray(none);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
    const[A,B,C,D,E]=T;quad(dn,B,A,1/w,1/h);quad(bl,C,B,1/B.w,0);quad(bl,B,C,0,1/B.h);quad(bl,E,B,1/E.w,0);quad(bl,D,E,0,1/E.h);quad(bl,E,D,1.6/E.w,0);quad(bl,D,E,0,1.6/E.h);
    gl.useProgram(fi.p);gl.uniform1i(fi.u.b1,1);gl.uniform1i(fi.u.b2,2);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,B.t);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,D.t);quad(fi,null,A,0,0);
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);
    requestAnimationFrame(frame)};
  msg.style.opacity=0;live.ready();
  requestAnimationFrame(frame);
}
if(!gl)fail(T().nogl);
else load().then(start).catch(e=>{console.error(e);fail(T().fail)});
}