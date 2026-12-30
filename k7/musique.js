// Musique composee en direct dans le telephone : aucun fichier, aucun morceau emprunte.
self.MUS=(()=>{
const M={style:null,bpm:120};let c,G,D,nz,pas=0,t0=0,next=0,tim=0,duck;
const midi=n=>440*Math.pow(2,(n-69)/12),env=(g,t,a,d,v)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
const osc=(ty,f,t,d,v,to,a=.004)=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);env(g,t,a,d,v);o.connect(g);g.connect(to||G);o.start(t);o.stop(t+a+d+.05);return o};
const bruit=(t,d,v,ty,f,q=1,to)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=nz;b.type=ty;b.frequency.value=f;b.Q.value=q;env(g,t,.002,d,v);s.connect(b);b.connect(g);g.connect(to||G);s.start(t,Math.random());s.stop(t+d+.05)};
const kick=(t,v=.95,f=150)=>{const o=osc('sine',f,t,.26,v,D);o.frequency.exponentialRampToValueAtTime(44,t+.09);bruit(t,.012,.25,'highpass',3000,1,D);duck.gain.setValueAtTime(.35,t);duck.gain.linearRampToValueAtTime(1,t+.20)};
const clap=(t,v=.4)=>{[0,.011,.024].forEach(x=>bruit(t+x,.05,v,'bandpass',1500,1.2,D));bruit(t+.03,.16,v*.55,'bandpass',1700,.8,D)};
const hat=(t,o,v=.16)=>bruit(t,o?.13:.035,v,'highpass',7800,1,D);
const lead=(n,t,d,v,det=9,f=3200)=>{const b=c.createBiquadFilter();b.type='lowpass';b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(Math.max(300,f*.35),t+d);b.Q.value=2;b.connect(duck);[-det,0,det].forEach(x=>{const o=osc('sawtooth',midi(n),t,d,v/2.2,b);o.detune.value=x})};
const acide=(n,t,d,v,cut,sl)=>{const o=c.createOscillator(),b=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(midi(n),t);if(sl)o.frequency.exponentialRampToValueAtTime(midi(n+sl),t+d*.8);b.type='lowpass';b.Q.value=13;b.frequency.setValueAtTime(cut*3.2,t);b.frequency.exponentialRampToValueAtTime(cut,t+d*.9);env(g,t,.004,d,v);o.connect(b);b.connect(g);g.connect(duck);o.start(t);o.stop(t+d+.05)};
const ACC=[[57,60,64],[55,59,62],[53,57,60],[52,56,59]],BAS=[45,43,41,40];
const ST={
 disco:{bpm:118,n(s,t,T){const m=Math.floor(s/16),k=s%16,a=ACC[m%4],b=BAS[m%4];if(k%4===0)kick(t,.85);if(k===4||k===12)clap(t,.36);hat(t,k%4===2,k%4===2?.17:.06);if(k%2===0)osc('triangle',midi(b+(k%4===2?12:0)),t,T*1.6,.55,duck);if(k%8===6)osc('triangle',midi(b+7),t+T,T,.4,duck);
   if(k===3||k===6||k===11)a.forEach(n=>lead(n+12,t,.11,.07,6,4200));if(k===0&&m%2===0)a.forEach(n=>{const o=osc('sawtooth',midi(n+12),t,T*26,.022,duck,.35);o.detune.value=8});
   const r=[76,null,79,76,null,74,72,null,74,76,null,72,69,null,71,null];if(m%8>=4&&r[k])osc('square',midi(r[k]+(m%4===3?-1:0)),t,.13,.055,duck)}},
 techno:{bpm:130,n(s,t,T){const m=Math.floor(s/16),k=s%16,L=m%16;if(k%4===0&&!(L===15&&k>7))kick(t,1,165);if(k%4)osc('sine',midi(33),t,T*.9,.34,duck);if(k%4===2)hat(t,1,.17);if(L>3)hat(t,0,.06);if(L>7&&(k===4||k===12))clap(t,.3);
   const q=[33,33,45,33,36,33,33,48,33,33,45,31,33,43,33,36],cut=240+520*(.5+.5*Math.sin(s*.021));if(L>1)acide(q[k]+12,t,T*.85,.17,cut,k===7?-12:k===11?5:0);
   if(k===(m%2?10:3))[57,60,64].forEach(n=>[0,3*T,6*T].forEach((x,i)=>osc('sawtooth',midi(n+12),t+x,.09,.05/(i+1),duck)))}},
 electro:{bpm:134,n(s,t,T){const m=Math.floor(s/16),k=s%16,L=m%8,b=[45,45,41,43][m%4];if(k%4===0&&!(L===7&&k>=8))kick(t,.95);if(k===4||k===12)clap(t,.42);if(k%4===2){hat(t,1,.18);osc('sawtooth',midi(b-12),t,T*1.5,.30,duck);osc('square',midi(b),t,T*1.2,.13,duck)}
   if(L===7&&k>=8){bruit(t,.05,.10+.03*(k-8),'bandpass',1000+k*220,1,D);return}
   const r=[0,null,12,0,null,7,null,12,10,null,7,null,3,null,7,10],v=[0,3,null,7,null,10,7,null,12,null,10,7,null,3,null,5],x=(m%4<2?r:v)[k];if(x!=null)lead(b+24+x,t,T*1.1,.20,16,L>3?5200:2600)}},
 debile:{bpm:142,n(s,t,T){const m=Math.floor(s/16),k=s%16,ch=[[48,55,60],[43,50,59],[48,55,60],[41,53,57]][m%4];const tb=(n,v)=>{const b=c.createBiquadFilter();b.type='lowpass';b.frequency.value=480;b.connect(duck);osc('square',midi(n),t,.15,v,b)};
   if(k%8===0)tb(ch[0]-12,.7);if(k%8===4)tb(ch[1]-12,.6);if(k%4===0)kick(t,.5,120);if(k%8===4)clap(t,.25);if(k%4===2)ch.forEach(n=>osc('square',midi(n+12),t,.06,.05,duck));if(k%2===0)osc('square',k%4===2?845:562,t,.035,.05,D);
   const a=[72,null,76,null,79,null,76,72,74,null,71,null,67,null,null,null],b=[72,74,76,72,79,null,81,null,79,76,null,74,72,null,60,null],n=(m%2?b:a)[k];if(n){const o=osc('sawtooth',midi(n),t,T*1.5,.12,duck),l=c.createOscillator(),lg=c.createGain();l.frequency.value=7;lg.gain.value=9;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+T*2)}
   if(m%4===3&&k===14){const o=osc('sawtooth',190,t,.22,.35,duck);o.frequency.linearRampToValueAtTime(120,t+.2)}if(m%8===7&&k===8){const o=osc('sine',400,t,.42,.14,duck);o.frequency.exponentialRampToValueAtTime(1700,t+.4)}}}
};
const tic=()=>{if(!M.style)return;const T=60/M.bpm/4;if(c.currentTime-next>.02){const n=Math.ceil((c.currentTime-next)/T);pas+=n;next+=n*T}while(next<c.currentTime+.22){try{ST[M.style].n(pas,next,T)}catch{}pas++;next+=T}};
M.joue=s=>{if(!voice.ctx)return;c=voice.ctx;if(!G){G=c.createGain();G.gain.value=0;const cp=c.createDynamicsCompressor();cp.threshold.value=-14;G.connect(cp);cp.connect(voice.out);D=G;duck=c.createGain();duck.connect(G);nz=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  clearInterval(tim);if(!s||!ST[s]){M.style=null;G.gain.setTargetAtTime(0,c.currentTime,.08);return}
  M.style=s;M.bpm=ST[s].bpm;if(s!=='compo'&&eg)eg.gain.value=0;pas=0;next=c.currentTime+.06;t0=next;G.gain.cancelScheduledValues(c.currentTime);G.gain.setTargetAtTime(.42,c.currentTime,.03);tim=setInterval(tic,40);tic()};
const pret=()=>{const s=M.style;M.joue(s||null);return !!G};
// le studio : memes instruments, motif libre
let ec=null,eg=null,ef=null;
const accord=(n,t,d,v,cut,q,det)=>{const o=c.createOscillator(),o2=c.createOscillator(),b=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o2.type='square';o.frequency.value=o2.frequency.value=midi(n);o.detune.value=det+4;o2.detune.value=det-5;b.type='lowpass';b.Q.value=q;b.frequency.setValueAtTime(cut*1.5,t);b.frequency.exponentialRampToValueAtTime(Math.max(120,cut*.45),t+d);env(g,t,.006,d,v);o.connect(b);o2.connect(b);b.connect(g);g.connect(duck);if(eg)g.connect(eg);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05)};
const acid2=(n,t,d,v,cut,q,att)=>{const o=c.createOscillator(),b=c.createBiquadFilter(),b2=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=midi(n);b.type=b2.type='lowpass';b.Q.value=q;b2.Q.value=1;b2.frequency.value=5200;b.frequency.setValueAtTime(cut*(att?5:3),t);b.frequency.exponentialRampToValueAtTime(cut,t+d*.9);env(g,t,.004,d,v);o.connect(b);b.connect(b2);b2.connect(g);g.connect(duck);if(eg)g.connect(eg);o.start(t);o.stop(t+d+.05)};
const voix=(b,t)=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=1.5;s.connect(g);g.connect(voice.bus);if(eg){const x=c.createGain();x.gain.value=.5;s.connect(x);x.connect(eg)}s.start(t)};
M.compose=(n,b)=>{if(!voice.ctx)return;ST.compo={bpm:b,n};M.joue('compo')};
M.tempo=b=>{if(M.style!=='compo')return;ST.compo.bpm=M.bpm=b;t0=next-pas*15/b};
M.echo=v=>{if(!c||!duck)return;if(!ec){ec=c.createDelay(1);ef=c.createGain();eg=c.createGain();const h=c.createBiquadFilter();h.type='highpass';h.frequency.value=450;eg.connect(ec);ec.connect(h);h.connect(ef);ef.connect(ec);h.connect(duck);ef.gain.value=.45}ec.delayTime.setTargetAtTime(60/M.bpm*.75,c.currentTime,.05);eg.gain.setTargetAtTime(v*.8,c.currentTime,.05)};
Object.defineProperty(M,'outils',{get(){if(!voice.ctx)return null;if(!G)M.joue(null);if(!M.style)G.gain.setTargetAtTime(.42,c.currentTime,.01);M.echo(ec?eg.gain.value/.8:.3);return{kick,clap,hat,osc,bruit,D,acide:acid2,accord,voix}}});
M.baisse=b=>{self.SONS?.baisse(b);if(G&&M.style)G.gain.setTargetAtTime(b?.15:.42,c.currentTime,.12)};
// le temps en noires : cale sur la musique, sinon sur l'horloge
M.temps=()=>M.style&&voice.ok()?Math.max(0,c.currentTime-t0)*M.bpm/60:performance.now()/1000*M.bpm/60;
// ------ bruitages ------
const S=f=>(...a)=>{if(!voice.ctx||!voice.on)return;c=voice.ctx;if(!nz)M.joue(null);if(!nz)return;const K=G;G=voice.comp;try{f(M.quand>c.currentTime?M.quand:c.currentTime+.005,...a)}catch{}G=K};
const T=(ty,f,t,d,v,a)=>osc(ty,f,t,d,v,voice.comp,a),N=(t,d,v,ty,f,q)=>bruit(t,d,v,ty,f,q,voice.comp);
M.bruits={
 baffe:S(t=>{N(t,.05,1,'highpass',1800,1);N(t+.004,.14,.7,'bandpass',900,1.4);T('sine',210,t,.07,.5)}),
 poing:S(t=>{const o=T('sine',170,t,.20,1);o.frequency.exponentialRampToValueAtTime(48,t+.12);N(t,.06,.8,'lowpass',900,1);const b=T('triangle',880,t+.05,.5,.10);b.frequency.setValueAtTime(880,t+.05)}),
 siffle:S((t,d=.8)=>{const o=T('sine',1700,t,d,.16,.05);o.frequency.exponentialRampToValueAtTime(280,t+d)}),
 piano:S(t=>{[28,33,35,40,46,47,52,54,59,61,66,71,73,78].forEach((n,i)=>{T('triangle',midi(n),t+i*.004,2.6,.17);T('sawtooth',midi(n),t+i*.004,.5,.05)});N(t,.35,1,'lowpass',500,1);const o=T('sine',90,t,.5,1);o.frequency.exponentialRampToValueAtTime(28,t+.4);[.35,.5,.8,1.1].forEach((x,i)=>T('triangle',midi(76-i*5),t+x,.7,.08))}),
 ressort:S(t=>{const o=T('triangle',180,t,.6,.35),l=c.createOscillator(),g=c.createGain();l.frequency.setValueAtTime(26,t);l.frequency.linearRampToValueAtTime(9,t+.6);g.gain.value=90;l.connect(g);g.connect(o.frequency);l.start(t);l.stop(t+.7);o.frequency.exponentialRampToValueAtTime(420,t+.5)}),
 tarte:S(t=>{N(t,.22,1,'lowpass',700,2);N(t+.05,.35,.35,'bandpass',420,5);const o=T('sine',240,t,.2,.4);o.frequency.exponentialRampToValueAtTime(70,t+.2)}),
 couic:S((t,h=1)=>{const o=T('square',520*h,t,.16,.07,.015);o.frequency.exponentialRampToValueAtTime(1250*h,t+.08);o.frequency.exponentialRampToValueAtTime(600*h,t+.17)}),
 pouf:S(t=>{N(t,.25,.4,'lowpass',420,1)}),clic:S(t=>T('sine',900,t,.03,.08)),fil:S(t=>{const o=T('triangle',700,t,.3,.2);o.frequency.exponentialRampToValueAtTime(170,t+.3)})};
return M})();
