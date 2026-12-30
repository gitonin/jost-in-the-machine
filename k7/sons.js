// Le son du studio : percussions calculees au demarrage, grosse basse, saturation, reverberation. Aucun fichier.
self.SONS=(()=>{
let c,sr,S={},B,duck,drum,rev,ech,ef,ecIn,drv,mas,fin,pret=false,der=null;
const hz=n=>440*Math.pow(2,(n-69)/12),G=(v,...to)=>{const g=c.createGain();g.gain.value=v;to.forEach(x=>x&&g.connect(x));return g},F=(ty,f,q,to)=>{const b=c.createBiquadFilter();b.type=ty;b.frequency.value=f;b.Q.value=q;if(to)b.connect(to);return b};
const sh=(k,to)=>{const s=c.createWaveShaper(),a=new Float32Array(2049);for(let i=0;i<2049;i++){const x=i/1024-1;a[i]=Math.tanh(x*k)/Math.tanh(k)}s.curve=a;s.oversample='2x';if(to)s.connect(to);return s};
const rend=(d,f)=>{const n=sr*d|0,b=c.createBuffer(1,n,sr),a=b.getChannelData(0);f(a,n);let m=0;for(const v of a)m=Math.max(m,Math.abs(v));const q=Math.min(n,sr*.004|0);for(let i=0;i<n;i++)a[i]*=.98/(m||1)*(i>n-q?(n-i)/q:1);return b};
// une grosse caisse : chute de hauteur, claquement, saturation
const caisse=(d,f0,ch,vit,queue,sat,clic)=>rend(d,a=>{let p=0,h=0,l=0;for(let i=0;i<a.length;i++){const t=i/sr,f=f0+ch*Math.exp(-t*vit)+ch*2.2*Math.exp(-t*260);p+=f/sr;const e=t<queue*.35?1:Math.exp(-(t-queue*.35)/(queue*.42)),w=Math.random()*2-1;h=w-l;l+=.25*(w-l);a[i]=Math.tanh(Math.sin(6.2832*p)*e*sat)+clic*h*Math.exp(-t*330)}});
const metal=(d,dec,bruit)=>rend(d,a=>{const fr=[2050,3075,4180,5235,6370,8240].map(f=>[f/sr,Math.random()]);let x1=0,y1=0,x2=0,y2=0;for(let i=0;i<a.length;i++){const t=i/sr;let v=0;for(const q of fr){q[1]+=q[0];v+=q[1]%1<.5?1:-1}v=v/6*(1-bruit)+(Math.random()*2-1)*bruit;const k=.42;let y=k*(y1+v-x1);x1=v;y1=y;let z=k*(y2+y-x2);x2=y;y2=z;a[i]=z*Math.exp(-t/dec)*Math.min(1,t*4000)}});
const clapB=(sec)=>rend(.42,a=>{let l=0,b=0;for(let i=0;i<a.length;i++){const t=i/sr;let e=0;for(const q of[0,.010,.021])if(t>=q)e=Math.max(e,Math.exp(-(t-q)*210));if(t>=.030)e=Math.max(e,Math.exp(-(t-.030)*(sec?26:15))*.85);const w=Math.random()*2-1;l+=.20*(w-l);const h=l;b+=.045*(h-b);a[i]=Math.tanh((h-b)*e*6)}});
const caisseC=()=>rend(.32,a=>{let p=0,l=0;for(let i=0;i<a.length;i++){const t=i/sr;p+=(178+150*Math.exp(-t*70))/sr;const w=Math.random()*2-1;l+=.35*(w-l);a[i]=Math.tanh(1.8*(Math.sin(6.2832*p)*Math.exp(-t*24)*.8+(w-l)*.75*Math.exp(-t*17)))}});
const percB=(f,d,m)=>rend(d*3,a=>{let p=0,q=0;for(let i=0;i<a.length;i++){const t=i/sr;p+=f*(1+.5*Math.exp(-t*55))/sr;q+=f*1.51/sr;a[i]=(Math.sin(6.2832*p+m*Math.sin(6.2832*q)*Math.exp(-t*40))+.25*(Math.random()*2-1)*Math.exp(-t*420))*Math.exp(-t/d)}});
function init(){if(pret||!voice.ctx)return pret;c=voice.ctx;sr=c.sampleRate;
  fin=G(.84,voice.out);const li=c.createDynamicsCompressor();li.threshold.value=-6;li.knee.value=5;li.ratio.value=8;li.attack.value=.002;li.release.value=.09;li.connect(fin);const sf=sh(1.25,li);mas=G(.46,sf);const hp=F('highpass',26,.7,mas);
  drum=G(1,hp);duck=G(1,hp);
  const cv=c.createConvolver(),L=sr*1.9|0,ir=c.createBuffer(2,L,sr);for(let h=0;h<2;h++){const d=ir.getChannelData(h);let l=0;for(let i=0;i<L;i++){const u=i/L,w=Math.random()*2-1;l+=(.65-.5*u)*(w-l);d[i]=l*Math.pow(1-u,2.6)*(i<sr*.012?0:1)}}cv.buffer=ir;const rh=F('highpass',240,.7,cv);rev=G(1,rh);cv.connect(G(.55,duck));
  ech=c.createDelay(1.2);ef=G(.48);ecIn=G(1,ech);const eh=F('highpass',420,.7),el=F('lowpass',4200,.7);ech.connect(eh);eh.connect(el);el.connect(ef);ef.connect(ech);el.connect(duck);el.connect(G(.25,rev));
  S.kick=[caisse(.42,47,210,34,.30,2.3,.55),caisse(.34,45,170,42,.22,2.6,.45),caisse(.46,50,330,27,.42,9,.8)];S.sub=caisse(.20,45,14,30,.13,2.0,0);
  S.hf=metal(.10,.022,.35);S.ho=metal(.42,.10,.45);S.clap=[clapB(0),clapB(1)];S.snare=caisseC();S.perc=[percB(410,.05,2.2),percB(255,.08,1.1),percB(1150,.018,3)];S.crash=metal(1.9,.55,.75);
  B=c.createBuffer(1,sr*2,sr);const d=B.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return pret=true}
const joue=(b,t,v,to,r=1,env)=>{const s=c.createBufferSource();s.buffer=b;s.playbackRate.value=r;const g=G(v,...[].concat(to));s.connect(g);s.start(Math.max(t,c.currentTime));if(env){g.gain.setValueAtTime(v,t+env);g.gain.linearRampToValueAtTime(0,t+env+.02)}return s};
const pompe=(t,f,d)=>{const g=duck.gain;g.setValueAtTime(f,t);g.setValueAtTime(f,t+.035);g.linearRampToValueAtTime(1,t+d)};
const env=(g,t,a,d,v,s=.0001)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(Math.max(.0001,s),t+a+d);g.gain.linearRampToValueAtTime(0,t+a+d+.015)};
const osc=(ty,f,t,e,to,dt=0)=>{const o=c.createOscillator();o.type=ty;o.frequency.setValueAtTime(f,t);o.detune.value=dt;o.connect(to);o.start(t);o.stop(e);return o};
const P={
 kick(t,k,T,E){joue(S.kick[k],t,k===2?.80:.92,drum);pompe(t,k===2?.05:.10,T*2.6);if(k===1)[1,2,3].forEach(i=>joue(S.sub,t+i*T,[0,.26,.38,.32][i]*(.6+.7*E.g),[drum],1))},
 clap(t,k){joue(S.clap[k===2?1:0],t,1.0,[drum,G(.20,rev)])},
 hat(t,o,v){joue(o?S.ho:S.hf,t,v*2.4,drum,1+.03*Math.random())},
 snare(t,v=.6){joue(S.snare,t,v*1.3,[drum,G(.14,rev)])},
 perc(t,i){joue(S.perc[i],t,.55,[drum,G(.12,rev),G(.18,ecIn)])},
 crash(t){joue(S.crash,t,.42,[drum,G(.3,rev)])},
 monte(t,d){const s=c.createBufferSource(),f=F('bandpass',300,1.6),g=G(0,duck,rev);s.buffer=B;s.loop=true;s.connect(f);f.connect(g);f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(7500,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.6,t+d);g.gain.linearRampToValueAtTime(0,t+d+.02);s.start(t);s.stop(t+d+.05)},
 // la grosse basse : un sous-grave pur, et un etage sature qui la rend audible sur un petit haut-parleur
 basse(n,t,d,k,E,lie){const f=hz(n),e=t+d+.08,cut=110+E.c*E.c*2600,q=1+E.r*15,sat=sh(2+E.g*5),out=G(.34+.14*E.g,duck),sb=G(0,duck);sat.connect(out);
   env(sb,t,.006,d,.22+.26*E.g,.10);osc('sine',f*(f>70?.5:1),t,e,sb);
   const g=G(0,sat);if(k===0){env(g,t,.005,d,.9,.35);const l=F('lowpass',cut,q*.35,g);l.frequency.setValueAtTime(cut*3.2,t);l.frequency.exponentialRampToValueAtTime(cut,t+d*.8);[-14,0,15].forEach(x=>osc('sawtooth',f,t,e,G(.36,l),x));return}
   if(k===1){env(g,t,.004,d,.95,.05);const l=F('lowpass',cut,2+E.r*21,g);l.frequency.setValueAtTime(cut*(lie?3:7),t);l.frequency.exponentialRampToValueAtTime(cut,t+d*.9);const o=osc('sawtooth',f*2,t,e,l);if(lie&&der)o.frequency.setValueAtTime(hz(der)*2,t),o.frequency.exponentialRampToValueAtTime(f*2,t+.05);der=n;return}
   if(k===2){env(g,t,.003,Math.min(d,.26),1,.02);const o=osc('sine',f*2,t,e,g),m=G(f*(3+9*E.c));m.gain.setValueAtTime(f*(4+16*E.c),t);m.gain.exponentialRampToValueAtTime(f*.4,t+.10+.12*E.r);osc('sine',f*4.01,t,e,m);m.connect(o.frequency);return}
   env(g,t,.008,d,1,.5);const l=F('lowpass',cut*.9,3,g);const v=G(cut*.7,l.frequency);osc('triangle',1/(d>.2?d/3:d),t,e,v);osc('square',f,t,e,G(.5,l),6);osc('sawtooth',f,t,e,G(.5,l),-9)},
 synth(n,maj,t,T,k,E){const cut=260+Math.pow(E.c,1.5)*6200,q=1+E.r*10,o=G(2.3,duck,G(.38,rev),G(E.e*.7,ecIn));const cr=maj?[0,4,7,11]:[0,3,7,10];
   if(k===0){const d=T*1.9,g=G(0,o),l=F('lowpass',cut,q,g);env(g,t,.003,d,.30);l.frequency.setValueAtTime(cut*2.4,t);l.frequency.exponentialRampToValueAtTime(Math.max(150,cut*.4),t+d);cr.forEach((x,i)=>{osc('sawtooth',hz(n+x),t,t+d+.1,G(.42,l),i%2?9:-9);osc('sawtooth',hz(n+x),t,t+d+.1,G(.30,l),i%2?-15:14)});return}
   if(k===1){const d=T*3.2,g=G(0,o),l=F('lowpass',cut*1.6,q*.5,g);env(g,t,.012,d,.30,.03);[-24,-9,0,11,23].forEach((x,i)=>{const s=osc(i%2?'square':'sawtooth',hz(n)*(i===2?.5:1),t,t+d+.1,G(.26,l),x);const f=hz(n)*(i===2?.5:1);s.frequency.setValueAtTime(f*1.5,t);s.frequency.exponentialRampToValueAtTime(f,t+.07)});return}
   if(k===2){[0,maj?4:3,7].forEach((x,i)=>{const s=t+i*T,d=T*1.6,g=G(0,o),l=F('lowpass',cut,q,g);env(g,s,.002,d,.36);l.frequency.setValueAtTime(cut*2.8,s);l.frequency.exponentialRampToValueAtTime(Math.max(180,cut*.35),s+d);osc('sawtooth',hz(n+x),s,s+d+.1,G(.5,l),7);osc('square',hz(n+x),s,s+d+.1,G(.35,l),-7)});return}
   const d=T*1.7,g=G(0,o);env(g,t,.003,d,.24,.06);cr.slice(0,3).forEach(x=>[[1,.5],[2,.34],[3,.20],[6,.06+.14*E.c]].forEach(([h,v])=>osc('sine',hz(n+x)*h,t,t+d+.1,G(v,g))))},
 chant(b,t,E){const h=F('highpass',130,.7),p=F('peaking',2900,1,h);p.gain.value=5;const o=G(1.25,mas,G(.22,rev),G(.12+E.e*.45,ecIn));h.connect(o);const s=c.createBufferSource();s.buffer=b;s.connect(p);s.start(Math.max(t,c.currentTime));
   // doublure legerement desaccordee
   const s2=c.createBufferSource(),d=c.createDelay(.05);d.delayTime.value=.018;s2.buffer=b;s2.playbackRate.value=1.006;s2.connect(d);d.connect(G(.32,h));s2.start(Math.max(t,c.currentTime))},
 bus(E,T){ech.delayTime.setTargetAtTime(Math.min(1.1,T*3),c.currentTime,.03);ef.gain.setTargetAtTime(.25+.4*E.e,c.currentTime,.03)},
 ouvre(){fin.gain.cancelScheduledValues(c.currentTime);fin.gain.setTargetAtTime(.84,c.currentTime,.01)},ferme(){if(pret){fin.gain.cancelScheduledValues(c.currentTime);fin.gain.setTargetAtTime(0,c.currentTime,.05)}},baisse(b){if(pret&&self.STUDIO.joue)fin.gain.setTargetAtTime(b?.25:.84,c.currentTime,.12)}};
return{init,P,ouvre:P.ouvre,ferme:P.ferme,baisse:P.baisse,NOMS:{kick:['Club','Entrepôt','Brutale'],basse:['Énorme','Acide','Rebond','Wobble'],synth:['Stab','Hoover','Arpège','Orgue']}}})();
