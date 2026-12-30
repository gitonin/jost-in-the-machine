// « 6-7 » : Tonin soupese le 6 et le 7, lache le 6, lance le 7 dans la date. 2026 devient 2027.
self.S67=(()=>{
const NT=.48,FIN=33,S=Math.sin,C=Math.cos,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,hz=n=>440*Math.pow(2,(n-69)/12);
// les pesees : [temps, main levee] ; G porte le 6, D le 7
const H=[];for(let i=0;i<4;i++)H.push([4+i,i%2]);for(let i=0;i<6;i++)H.push([8+i/2,i%2]);for(let i=0;i<8;i++)H.push([11+i/4,i%2]);for(let i=0;i<16;i++)H.push([20+i/2,i%2]);
const pese=b=>{let a=0,d=1,q=0;for(const[t,m]of H)if(b>=t-.12){a=q;q=m?-1:1;d=t}else break;if(b>=13&&b<19.5)return mix(-1,0,ss(13,13.25,b));if(b>=28)return 0;const n=H.find(x=>x[0]>d),l=n?Math.min(.5,(n[0]-d)*.8):.5;return mix(a,q,ss(-.12,l-.12,b-d))};
const SL=[-.405,-.135,.135,.405],Y0=2.15,COUL={2:[.62,.74,1],0:[.62,.74,1],6:[1,.24,.42],7:[.25,1,.55]};
// un chiffre en relief, fait de points
const chiffre=n=>()=>{const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d',{willReadFrequently:true});x.font='900 150px "Arial Rounded MT Bold","Helvetica Neue",Arial,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';x.fillText(n,64,118);const d=x.getImageData(0,0,128,128).data,on=(a,b)=>a>=0&&b>=0&&a<128&&b<128&&d[(b*128+a)*4+3]>128,F=[],T=[];for(let b=0;b<128;b++)for(let a=0;a<128;a++)if(on(a,b)){F.push([a,b]);const gx=on(a-2,b)-on(a+2,b),gy=on(a,b-2)-on(a,b+2);if(gx||gy)T.push([a,b,-gx,gy])}
  const o=[],c=COUL[n],R=Math.random,s=.31/112,pt=(a,b,z,l,g)=>o.push((a-64)*s,(64-b)*s,z,Math.min(1.25,c[0]*l+g),Math.min(1.25,c[1]*l+g),Math.min(1.25,c[2]*l+g),.0062);
  for(let i=0;i<4200;i++){const p=F[R()*F.length|0],a=p[0]+R(),b=p[1]+R(),av=R()<.8;pt(a,b,av?.035:-.035,av?.78+.30*(1-b/128):.35,av?.05:0)}
  for(let i=0;i<2600;i++){const p=T[R()*T.length|0],z=(R()*2-1)*.035;pt(p[0]+R(),p[1]+R(),z,.45+.45*cl(.4*p[3]-.2*p[2]+.4),z>.026?.35:0)}return{a:o}};
for(const n of[2,0,6,7])ACC.B['n'+n]=chiffre(n);
ACC.B.trou=()=>{const o=[];for(let i=0;i<700;i++){const u=Math.random();o.push((u-.5)*.19,-.155+(Math.random()-.5)*.018,(Math.random()-.5)*.05,.85,.92,1.2,.0062)}return{a:o}};
let on=false,t0=0,b=-1,file=[],fini=null,pq=[0,0,0],bouche=0;
const M=(p,ry,rz,s)=>{const a=C(ry),q=S(ry),c=C(rz),d=S(rz);return[a*c*s,d*s,-q*c*s,0,-a*d*s,c*s,q*d*s,0,q*s,0,a*s,0,p[0],p[1],p[2],1]};
// ------ la pose ------
const pose=(G,D)=>{const w=pese(b),l=ss(2.3,3.3,b)*(1-ss(28,28.6,b)),r=ss(3.2,4,b)*(1-ss(28,28.6,b)),lib=b>=16,h=S(Math.PI*b),bat=Math.pow(Math.abs(C(Math.PI*b)),2);
  if(b>=16&&b<19.6||b>=28){const e=ss(16,16.25,b),k=Math.abs(S(Math.PI*b)),f=b>=28?1:0;return{...G([-.33-.08*f,1.70+.10*k*e,.12],[-1,-.5,-.1]),...D([.33+.08*f,1.70+.10*k*e,.12],[1,-.5,-.1]),Gd:.1,Dd:.1,Gw:.5,Dw:-.5,r:[.02*h,-.09+.13*k,0],t:[-.08,.10*h,.05*h],te:[.12*h,f?.04:.14,.10*h],pG:[0,.10*k*(h>0?1:.35),0],pD:[0,.10*k*(h>0?.35:1),0],o:.35}}
  const lance=ss(14.7,15,b)*(1-ss(15.6,16,b)),tombe=ss(13.35,13.6,b)*(1-ss(14.2,14.8,b)),arme=ss(14.2,14.6,b)*(1-ss(14.7,14.9,b)),A=.155;
  let gy=mix(.93,1.17+A*w-.20*tombe,l),dy=mix(.93,1.17-A*w+.40*lance-.16*arme,r);const vif=b<13||lib?1:0,yaw=b<4?0:b<13?-.30*w:b<14.2?-.42*(1-ss(13.1,13.3,b)*0)*(b<14?1:0):b<16?.30:-.26*w;
  return{...G([mix(-.27,-.315,l),gy,mix(.10,.30,l)],[-.5,-1,-.3]),...D([mix(.27,.315,r),dy,mix(.10,.30,r)],[.5,-1,-.3]),Gw:mix(0,1.25,l)-1.5*tombe,Dw:-mix(0,1.25,r),Gd:.10,Dd:.10,Gh:[0,0,0],
   r:[(lib?.05:.022)*w*vif,-.015-.02*bat*vif-.05*arme+(lib?.03*bat:0),0],rr:[0,-.06*w*vif,-.03*w*vif],t:[b>13&&b<14.2?.12:.02,.05*w,.07*w*vif],te:[yaw,b<2.6?.16:b<4?-.06:b<13?.02:b<14.2?-.34:b<16?.20:.03,.10*w*vif+(b>14.1&&b<14.9?-.10:0)],pD:lib?[0,w>0?.05*bat:0,0]:[0,0,0],pG:lib?[0,w<0?.05*bat:0,0]:[0,0,0],o:.18}};
SQ.GE.sixsept={d:1/0,z:1,vif:2,f:()=>on?pose(SQ.G,SQ.D):{}};
// ------ le son : tout est place sur les temps, programme au fur et a mesure ------
const E={b:125,c:.50,r:.30,s:0,e:.35,g:.85},T=NT/4,V={};
function partition(){const X=SONS.P,L=[],p=(q,f)=>L.push([q,f]),W=(q,i,n,d,de)=>p(q,t=>{const s=V[i];if(!s)return;const r=CHANT.rendu(s,hz(n),d*NT,de?hz(de):0);if(r)X.chant(r.b,t-r.lead,E);L_.push([q,q+d*.8])});L_=[];
  W(0,'deux',52,.65);W(.75,'mille',52,.65);W(1.5,'vingt',57,1.1);p(0,t=>X.synth(57,0,t,T*2.4,3,E));p(1.5,t=>X.synth(60,1,t,T*3,3,E));p(2.4,()=>MUS.bruits.fil());p(3.5,t=>X.perc(t,1));p(4,t=>X.crash(t));
  for(let i=0;i<4;i++){const q=4+i;if(i%2){W(q,'se',55,.45);W(q+.5,'ven',57,.45,55)}else W(q,'six',50,.8)}
  for(let i=0;i<6;i++)i%2?W(8+i/2,'seve',57,.42):W(8+i/2,'six',50,.42);
  for(let i=0;i<9;i++)p(4+i,t=>X.kick(t,0,T,E));for(let i=0;i<14;i++)p(4.5+i*.5,t=>X.hat(t,i%2===0,.16));for(const[q,m]of H)if(q<13)p(q,t=>X.perc(t,m?0:1));
  for(let i=0;i<8;i++)p(4.5+i,t=>X.basse(33,t,T*1.6,0,E));for(let i=0;i<8;i++)p(11+i/4,t=>X.snare(t,.18+.06*i));p(9,t=>X.monte(t,NT*4));
  p(13.4,()=>MUS.bruits.siffle(.30));p(14.08,t=>{X.kick(t,1,T,E);MUS.bruits.pouf()});W(14.3,'deux',52,.4);W(14.65,'mille',52,.4);W(15.05,'vingt',57,.8);p(14.9,()=>MUS.bruits.siffle(.45));
  W(16,'sept',64,1.7);p(16,t=>X.crash(t));p(24,t=>X.crash(t));
  for(let i=0;i<15;i++){const q=16+i;p(q,t=>X.kick(t,2,T,E));p(q+.5,t=>X.hat(t,1,.26));p(q+.25,t=>X.hat(t,0,.14));p(q+.75,t=>X.hat(t,0,.14));if(i%2)p(q,t=>X.clap(t,0));const n=[33,33,36,31][(i>>2)&3];[.25,.5,.75].forEach(u=>p(q+u,t=>X.basse(n,t,T*1.02,3,E,u>.25)))}
  [[0,57],[.75,57],[1.5,60],[2.5,64],[3.25,62]].forEach(([u,n])=>{for(let k=0;k<4;k++)if(16+k*4+u<30.8)p(16+k*4+u,t=>X.synth(n+(k===3?-2:0),0,t,T,k%2,E))});
  W(18,'bonne',57,.7);W(18.75,'a',57,.7);W(19.5,'nnee',60,1.6,57);W(22,'bonne',57,.7);W(22.75,'san',60,.7);W(23.5,'te',62,1.4,60);W(26,'six',52,.8);W(27,'se',57,.45);W(27.5,'ven',60,.8,57);W(29,'bonne',57,.6);W(29.65,'a',60,.6);W(30.3,'nnee',64,2,60);
  p(31,t=>{X.crash(t);X.kick(t,1,T,E);X.synth(57,0,t,T*5,3,E)});return L.sort((a,b)=>a[0]-b[0])}
let L_=[];
const pretVoix=async()=>{const m=['deux','mille','vingt','sept','sixe','sève','sèvène','bonne','année','santé'].map(x=>[x,CHANT.texte(x)]);await CHANT.prepare(m.flatMap(x=>x[1]));const g=Object.fromEntries(m);Object.assign(V,{deux:g.deux[0],mille:g.mille[0],vingt:g.vingt[0],sept:g.sept[0],six:g.sixe[0],seve:g['sève'][0],se:g['sèvène'][0],ven:g['sèvène'][1],bonne:g.bonne[0],a:g['année'][0],nnee:g['année'][1],san:g['santé'][0],te:g['santé'][1]})};
const heure=()=>api.force!=null?api.force:t0<0?0:voice.ctx.currentTime-t0;
// ------ a chaque image ------
const COL=[[1,.25,.45],[1,.85,.25],[.25,1,.6],[.3,.75,1],[.8,.5,1]],conf=[];for(let i=0;i<640;i++){const h=k=>{const x=S(i*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)};conf.push([h(1),h(2),h(3),h(4),h(5),h(6)])}
let der=0,mot=-1;
function pas(dt,time){if(!on)return;const s=heure();b=s/NT;if(voice.ctx&&api.force==null){const c=voice.ctx.currentTime;while(file.length&&file[0][0]*NT+t0<c+.30){const[q,f]=file.shift();const t=q*NT+t0;if(t>c-.1){MUS.quand=t;f(Math.max(t,c+.005));MUS.quand=0}}}
  const A=ACC.liste,g=SQ.paume('G'),d=SQ.paume('D'),puls=b<16?0:Math.pow(1-b%1,2),ap=k=>ss(-.35+k*.55,.05+k*.55,b)||0,fin=1-ss(FIN-.9,FIN-.1,b);
  // la date
  [2,0,2].forEach((n,i)=>{const k=b<2.4?ss([0,.75,.75][i]-.3,[0,.75,.75][i]+.05,b+.32):1,e=Math.max(0,1-Math.abs(b-[0,.4,.75][i]))*(b<2?.10:0),z=(1+e+.13*puls+(b>16?.22*Math.exp(-(b-16)*3):0))*fin;if(k*z>.02)A.push({n:'n'+n,m:M([SL[i],Y0+.012*S(time*1.6+i)+(b>=16?.03*Math.abs(S(Math.PI*b+i*.5)):0),0],.12*S(time*1.1+i*.7),b>=16?.07*S(Math.PI*b+i):0,z*k)})});
  if(b>2.9&&b<16&&Math.floor(b*2)%2===0)A.push({n:'trou',m:M([SL[3],Y0,0],0,0,1)});
  const w=pese(b),pg=[g[0]-.01,g[1]+.185,g[2]+.03],pd=[d[0]+.045,d[1]+.185,d[2]+.03];
  // le 6 : dans la date, puis dans la main, puis par terre
  if(b<17){let p,z=1,r=0,y=0;if(b<2.4)p=[SL[3],Y0,0],r=b>1.9?.10*S(b*40):0;else if(b<3.5){const k=ss(2.4,3.5,b);p=[mix(SL[3],pg[0],k),mix(Y0,pg[1],k)+.10*S(k*Math.PI),mix(0,pg[2],k)+.35*S(k*Math.PI)];r=-6.2832*k;z=mix(1,.86,k)}
    else if(b<13.42)p=pg,z=.86*(1+.22*Math.max(0,w)*(b>3.9?1:0)),r=.12*w;
    else{const u=(b-13.42)*NT,tc=.32;if(u<tc)p=[pg0[0]-.10*u,pg0[1]-4.6*1.8*u*u*1.25,pg0[2]+.25*u],r=1.1*u/tc,y=0;else{const v=u-tc,bo=.13*Math.abs(S(v*9))*Math.exp(-v*5);p=[pg0[0]-.10*tc-.12*(1-Math.exp(-v*3)),.17+bo,pg0[2]+.10];r=1.1+.47*cl(v*4)}z=.86*(1-ss(15.6,16.4,b))}
    if(b<13.42)pg0=p.slice();if(z>.02)A.push({n:'n6',m:M(p,y+(b<2.4?.12*S(time*1.1+2.1):0),r,z)})}
  // le 7 : surgit dans la main, puis s'envole
  if(b>3.75){let p,z=.86*(1+.22*Math.max(0,-w)*(b<13?1:0)),r=.12*w,y=0;if(b<4.05)z*=ss(3.75,4,b)*1.12;if(b<15.0){p=pd;pd0=p.slice()}else if(b<16){const k=(b-15),e=k*k*(1.6-.6*k);p=[mix(pd0[0],SL[3],ss(0,1,k)),mix(pd0[1],Y0,k)+.42*S(k*Math.PI),mix(pd0[2],0,k)+.25*S(k*Math.PI)];y=12.566*k;z=mix(.86,1.05,k)}
    else p=[SL[3],Y0+.03*Math.abs(S(Math.PI*b+1.5)),0],r=.07*S(Math.PI*b+3),y=.12*S(time*1.1+2.1),z=(1.06+.16*puls+.5*Math.exp(-(b-16)*2.6))*fin;if(z>.02)A.push({n:'n7',m:M(p,y,r,z)})}
  // confettis
  if(b>=16){const u=(b-16)*NT,o=new Float32Array(conf.length*21);let i=0;for(const[a,c,e,f,h,j]of conf){const de=e<.55?0:f*5.5,v=u-de;if(v<0||v>7)continue;const x0=e<.55?SL[3]*.4:(a*2-1)*1.0,y0=e<.55?Y0:2.95,q=1-Math.exp(-v*2.6),x=x0+(e<.55?(a*2-1)*1.25*q:0)+.07*S(v*(2+3*h)+a*9),y=y0+(e<.55?(.2+c)*.75*q:0)-(.34+.22*h)*v*(e<.55?cl(v*1.4):1),z=(j*2-1)*.55+(e<.55?.3*q:0);if(y<.02)continue;const l=(.85+.55*Math.abs(S(v*(5+6*h)+c*6)))*fin,k=COL[(c*50|0)%5],t=v*(3+4*h)+a*6,ex=.014*C(t),ey=.010*S(t);for(let m=-1;m<2;m++){o.set([x+ex*m,y+ey*m,z,k[0]*l,k[1]*l,k[2]*l,.0115],i);i+=7}}live.fils=i?o.subarray(0,i):null}
  // lumiere
  const am=b<3.8?'nuit':b<13?'neon':b<16?'nuit':b<24?'laser':'neon';if(JOUETS.amb!==am)JOUETS.amb=am;live.lum[1]=b<4?.4:b<16?Math.pow(1-b%1,1.6)*.8+.2:.35+.65*puls;live.scene[3]=b;
  for(const[q,k]of[[4,.5],[16,.95],[24,.4]])if(der<q&&b>=q){live.glitch=k;if(q===16)live.boom=[0,1.2,.3,26],setTimeout(()=>live.boom=[0,0,0,0],50)}der=b;
  // la bouche suit les syllabes
  const cs=api.voix.find(v=>b>=v[0]-.05&&b<v[1]);bouche+=((cs?.35+.65*Math.abs(S((b-cs[0]+.12)*6)):0)-bouche)*(1-Math.exp(-dt*26));live.open=Math.max(live.open,bouche);
  // le texte
  const m=b<.0?-1:b<3.6?0:b<13?1:b<16?2:b<31.5?(b<18?3:4):4;if(m!==mot){mot=m;const e=document.getElementById('fete');e.className='m'+m;e.innerHTML=['','','','','<b>Bonne<br>année<i>!</i></b>'][m]||''}
  if(b>=FIN)arrete(true)}
let pg0=[0,1,0],pd0=[0,1,0];
async function lance(){if(on)return;api.occupe=true;STUDIO.coupe();MUS.joue(null);if(JOUETS.mode)JOUETS.mode_(null);if(voice.ctx&&SONS.init())await pretVoix();api.occupe=false;on=true;der=0;mot=-1;b=0;if(voice.ctx){SONS.ouvre();SONS.P.bus(E,T);file=partition();t0=voice.ctx.currentTime+.25}SQ.tiens('sixsept');document.getElementById('fete').hidden=false}
function arrete(f){if(!on)return;on=false;b=-1;file=[];if(!f)SONS.ferme();live.fils=null;const e=document.getElementById('fete');e.innerHTML='';e.hidden=true;SQ.tiens(null);JOUETS.amb='nuit';fini?.()}
const api={lance,arrete,pas,force:null,E,get on(){return on},get t0(){return t0},get b(){return b},set fini(f){fini=f},
 voix:[[0,.6],[.75,1.3],[1.5,2.5],...[4,6].map(q=>[q,q+.65]),...[5,7].map(q=>[q,q+.9]),...[0,1,2,3,4,5].map(i=>[8+i/2,8.36+i/2]),[14.3,14.6],[14.65,14.95],[15.05,15.8],[16,17.3],[18,18.6],[18.75,19.3],[19.5,20.8],[22,22.6],[22.75,23.3],[23.5,24.7],[26,26.6],[27,28.1],[29,29.5],[29.65,30.2],[30.3,32]],
 // pour filmer sans son : la scene suit l'horloge qu'on lui donne
 muet(){on=true;der=0;mot=-1;b=0;t0=0;SQ.tiens('sixsept');document.getElementById('fete').hidden=false}};
return api})();
