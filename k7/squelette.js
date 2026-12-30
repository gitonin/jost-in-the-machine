// Le squelette de la copie : 16 os, des poses, des gestes, et une camera qui se promene quand il ne se passe rien.
self.SQ=(()=>{
const V={s:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],a:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],k:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l:a=>Math.hypot(...a)};V.n=a=>V.k(a,1/(V.l(a)||1));
const I=[1,0,0,0,1,0,0,0,1],mm=(a,b)=>{const o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o[i*3+j]=a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j];return o},mv=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]],mt=m=>[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]];
const ax=(a,t)=>{const[x,y,z]=V.n(a),c=Math.cos(t),s=Math.sin(t),q=1-c;return[c+x*x*q,x*y*q-z*s,x*z*q+y*s,y*x*q+z*s,c+y*y*q,y*z*q-x*s,z*x*q-y*s,z*y*q+x*s,c+z*z*q]};
const mini=(u,v,tw)=>{const c=V.x(u,v),s=V.l(c),R=s<1e-5?I:ax(c,Math.atan2(s,V.d(u,v)));return tw?mm(R,ax(u,tw)):R},eul=(x,y,z)=>mm(ax([0,1,0],y),mm(ax([1,0,0],x),ax([0,0,1],z)));
let J=null,R0;const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
// une pose = un vecteur de nombres : r bassin, rr rotation bassin, t torse, te tete, bras (u haut, f avant-bras, w torsion, h main, d doigts), p pieds, o genoux ouverts
const C={r:0,rr:3,t:6,te:9,Gu:12,Gf:15,Gw:18,Gh:19,Gd:22,Du:23,Df:26,Dw:29,Dh:30,Dd:33,pG:34,pD:37,o:40},NP=41,L={Gw:1,Gd:1,Dw:1,Dd:1,o:1};
const vec=p=>{const v=new Float32Array(NP);v.set(R0.Gu,C.Gu);v.set(R0.Gf,C.Gf);v.set(R0.Du,C.Du);v.set(R0.Df,C.Df);v[C.o]=.05;for(const k in p)if(k in C){if(L[k])v[C[k]]=p[k];else{const q=/^[GD][uf]$/.test(k)?V.n(p[k]):p[k];v.set(q,C[k])}}return v};
// le poignet va ou on veut : m = position du poignet dans le repere du torse, c = direction du coude
const ik=(s,m,c)=>{const S=J['ep'+s],a=V.l(V.s(J['co'+s],S)),b=V.l(V.s(J['po'+s],J['co'+s]));let v=V.s(m,S),d=Math.min(V.l(v),(a+b)*.998);v=V.n(v);let q=V.n(c);q=V.n(V.s(q,V.k(v,V.d(q,v))));const k=(a*a+d*d-b*b)/(2*a*d),E=V.a(V.a(S,V.k(v,a*k)),V.k(q,a*Math.sqrt(Math.max(0,1-k*k)))),W=V.a(S,V.k(v,d));return{[s+'u']:V.n(V.s(E,S)),[s+'f']:V.n(V.s(W,E))}};
const G=(m,c)=>ik('G',m,c||[-.6,-1,0]),D=(m,c)=>ik('D',m,c||[.6,-1,0]);
const B=new Float32Array(256),W=[];
function os(v){
  const g=(k,n=3)=>Array.from(v.subarray(C[k],C[k]+n)),put=(i,R,j,p)=>{const t=V.s(p,mv(R,j));W[i]={R,t};B.set([R[0],R[3],R[6],0,R[1],R[4],R[7],0,R[2],R[5],R[8],0,t[0],t[1],t[2],1],i*16)},at=(i,n)=>V.a(mv(W[i].R,J[n]),W[i].t);
  const Rr=eul(...g('rr'));put(0,Rr,J.bas,V.a(J.bas,g('r')));const Rc=mm(Rr,eul(...g('t')));put(1,Rc,J.dos,at(0,'dos'));
  for(const[s,k]of[['G',2],['D',6]]){const u=V.n(g(s+'u')),f=V.n(g(s+'f')),Ru=mm(Rc,mini(R0[s+'u'],u,0));put(k,Ru,J['ep'+s],at(1,'ep'+s));const Rf=mm(Rc,mini(R0[s+'f'],f,v[C[s+'w']]));put(k+1,Rf,J['co'+s],at(k,'co'+s));
    const Rh=mm(Rf,eul(...g(s+'h')));put(k+2,Rh,J['po'+s],at(k+1,'po'+s));put(k+3,mm(Rh,ax(R0[s+'l'],(s==='G'?-1:1)*v[C[s+'d']])),J['do'+s],at(k+2,'do'+s));
    mains[s==='G'?0:1]=ss(.12,.42,V.l(V.s(u,R0[s+'u']))+V.l(V.s(f,R0[s+'f'])))}
  for(const[s,k,q]of[['G',10,-1],['D',13,1]]){const H=at(0,'ha'+s),A=V.a(J['ch'+s],g('p'+s)),t0=V.s(J['ge'+s],J['ha'+s]),b0=V.s(J['ch'+s],J['ge'+s]),a=V.l(t0),b=V.l(b0);let w=V.s(A,H);const d=Math.min(V.l(w),(a+b)*.9995);w=V.n(w);let p=V.n([q*v[C.o],0,1]);p=V.n(V.s(p,V.k(w,V.d(p,w))));const c=(a*a+d*d-b*b)/(2*a*d),K=V.a(V.a(H,V.k(w,a*c)),V.k(p,a*Math.sqrt(Math.max(0,1-c*c)))),Z=V.a(H,V.k(w,d));
    put(k,mini(V.n(t0),V.n(V.s(K,H)),0),J['ha'+s],H);put(k+1,mini(V.n(b0),V.n(V.s(Z,K)),0),J['ge'+s],K);put(k+2,I,J['ch'+s],Z)}
}
const mains=[0,0],S=Math.sin;
// ====== le repertoire. z = cadrage conseille ; f(t) = la pose a l'instant t ======
const GE={
 salut:{d:3.4,z:.86,f:t=>({Gu:[-.62,-.35,.40],Gf:[-.12+.34*S(t*8.5),1,.30],Gw:1.35,t:[0,0,.05],te:[.06,0,-.07],rr:[0,0,.02],r:[.02,0,0]})},
 hausse:{d:2.6,z:.92,f:t=>({...G([-.40,1.17,.24],[-.4,-1,-.3]),...D([.40,1.17,.24],[.4,-1,-.3]),Gw:.95,Dw:-.95,t:[-.05,0,0],te:[0,-.04,.14*S(t*2)]})},
 accroupi:{d:7,z:.98,bas:1,f:t=>({r:[.01*S(t),-.47+.01*S(t*1.6),-.17],rr:[.28,0,0],t:[.10,0,0],o:.55,Gu:[-.22,-.70,.70],Gf:[.10,-.50,1],Du:[.22,-.70,.70],Df:[-.10,-.50,1],te:[.25*S(t*.8),-.28,.06*S(t*1.1)]})},
 hanches:{d:6,z:.88,f:t=>({Gu:[-.78,-.82,-.20],Gf:[.74,-.74,.30],Du:[.78,-.82,-.20],Df:[-.74,-.74,.30],t:[-.03,.08*S(t*.7),0],te:[.16*S(t*.7),0,0],r:[.02*S(t*.7),0,0]})},
 muscle:{d:3.6,z:.92,f:t=>{const k=.12*Math.max(0,S(t*5));return{Gu:[-1,.06,.10],Gf:[.12+k,1,.04],Du:[1,.06,.10],Df:[-.12-k,1,.04],Gd:1.75,Dd:1.75,Gw:-.4,Dw:.4,t:[-.06,.10*S(t*1.7),0],te:[-.2*S(t*1.7),.03,0]}}},
 toi:{d:2.8,z:.80,f:t=>({...G([-.13,1.36+.012*S(t*9),.40],[-1,-.8,0]),Gd:.12,Gw:.9,t:[.07,.16,0],te:[-.04,-.05,.06],r:[0,0,.02]})},
 pouce:{d:2.8,z:.80,f:t=>({...G([-.23,1.33+.01*S(t*7),.27],[-.7,-1,-.2]),Gd:1.9,Gw:.15,t:[.02,.06,0],te:[.05,-.06,.10]})},
 rigole:{d:3.6,z:.92,f:t=>{const k=Math.abs(S(t*7.5));return{r:[0,-.07-.015*k,-.07],rr:[.20,0,0],t:[.26+.05*k,0,0],Gu:[-.30,-1,.34],Gf:[.10,-1,.30],Du:[.30,-1,.34],Df:[-.10,-1,.30],te:[.06*S(t*2),-.30+.09*k,.08*S(t*3)]}}},
 pense:{d:5,z:.66,f:t=>({...G([-.075,1.355,.185],[-.5,-1,.25]),Gd:1.1,Gh:[0,0,0],...D([-.10,1.13,.215],[1,-.6,0]),Dd:.3,te:[-.12+.05*S(t*.9),.05,.10],t:[.02,-.05,0]})},
 croise:{d:7,z:.80,f:t=>({...G([.02,1.24,.225],[-1,-.5,.2]),...D([-.02,1.22,.245],[1,-.5,.2]),Gw:.2,Dw:-.2,te:[.14*S(t*.8),.02,.05*S(t*.6)],r:[.012*S(t*.8),0,0]})},
 coeur:{d:3.2,z:.78,f:t=>({...G([-.085,1.27,.215+.012*S(t*6)],[-1,-.6,.1]),...D([.075,1.22,.235+.012*S(t*6)],[1,-.6,.1]),Gw:.2,Dw:-.2,t:[.05,0,0],te:[.0,-.10,.10*S(t*1.4)]})},
 bravo:{d:3.4,z:.84,f:t=>{const k=.105+.085*Math.abs(S(t*8));return{...G([-k,1.22,.27],[-1,-1,-.2]),...D([k,1.22,.27],[1,-1,-.2]),Gh:[0,0,0],t:[-.02,0,0],te:[.05*S(t*2),-.03,.05*S(t*3)]}}},
 machine:{d:1/0,z:.9,vif:2,f:t=>{const S_=self.STUDIO,q=S_?S_.coups:{},v=k=>q[k]||0,b=S_&&S_.joue?tempo(t):t*.5,h=S(Math.PI*b),j=S_&&S_.joue?1:0,a=Math.max(v('kick'),v('snare')*.8),c_=Math.max(v('clap'),v('perc')*.7),pi=((S_?S_.pas:0)%8)/8;
   return{...G([-.20+.10*pi*j,1.12-.055*a+.03*(1-a)*j,.36],[-1,-.6,-.3]),...D([.20+.05*S(t*1.7),1.12-.055*c_+.03*(1-c_)*j,.36+.03*v('basse')],[1,-.6,-.3]),Gw:.5,Dw:-.5,Gd:.45,Dd:.45,r:[.035*h*j,-.02-.028*a,-.02],rr:[0,.06*h*j,0],t:[.10+.05*v('kick'),-.07*h*j,.04*h*j],te:[.14*S(t*.7)+.08*h*j,-.24-.16*v('kick')+.30*v('voix')+.05*j*Math.abs(h),.09*h*j],pD:[0,j*.05*Math.max(0,h),0],o:.2}}},
 disco:{d:1/0,z:1.08,vif:1,f:t=>{const b=tempo(t),h=S(Math.PI*b),q=Math.floor(b)%16,on=b%1<.62;let a;
   if(q<8){const up=Math.floor(b)%2===0;a=up?{Gu:[-.62,.95,.30],Gf:[-.62,.95,.22]}:{Gu:[.35,-.75,.62],Gf:[.75,-.72,.45]};a={...a,Gw:.6,Gd:.15,Du:[.78,-.82,-.20],Df:[-.74,-.74,.30],te:[up?-.30:.22,up?.16:-.12,.05*h]}}
   else{const w=2*Math.PI*b*2;a={...G([-.10,1.27+.075*S(w),.27+.07*Math.cos(w)],[-1,-.5,0]),...D([.10,1.27-.075*S(w),.27-.07*Math.cos(w)],[1,-.5,0]),Gd:1.6,Dd:1.6,te:[.16*h,.02,.14*h]}}
   return{...a,r:[.07*h,-.035-.02*Math.abs(h),0],rr:[0,.16*h,.10*h],t:[0,-.20*h,-.13*h],pG:[0,h>.2?.055*h:0,0],pD:[0,h<-.2?-.055*h:0,0],o:.25}}},
 techno:{d:1/0,z:1.08,vif:1,f:t=>{const b=tempo(t),k=Math.pow(Math.abs(S(Math.PI*b)),.7),g=Math.floor(b)%2,m=Math.floor(b/8)%2,P=.17*k;
   return{r:[.03*S(Math.PI*b/2),-.075+.055*k,0],t:[.12-.10*k,.10*S(Math.PI*b),0],te:[.12*S(Math.PI*b/2),-.34*(1-k)+.06,0],
    ...(m?{...G([-.27,1.50+P,.13],[-1,-.7,-.2]),...D([.27,1.50+P,.13],[1,-.7,-.2])}:{...G([-.27,g?1.55+P:1.14,.18],[-1,-.8,-.2]),...D([.27,g?1.14:1.55+P,.18],[1,-.8,-.2])}),Gd:1.85,Dd:1.85,pG:[0,g?.15*k:0,g?.05*k:0],pD:[0,g?0:.15*k,g?0:.05*k],o:.3}}},
 tecktonik:{d:1/0,z:1.05,vif:2,f:t=>{const b=tempo(t),w=2*Math.PI*b,m=Math.floor(b/4)%4,h=S(Math.PI*b),c=Math.cos,cote=m===3;let a;
   if(m===0||m===2)a={Gu:[-.92,.30+.18*S(w),.25],Gf:[.75*c(w),.85*S(w)+.25,.35],Du:[.92,.30-.18*S(w),.25],Df:[.75*c(w+Math.PI)*-1,.85*S(w+Math.PI)+.25,.35]};
   else{const A={Gu:[-.75,.75,.05],Gf:[.75,.10+.5*S(w),-.35]},B={Du:[.80,.05+.35*S(w),.40],Df:[-.35*c(w)-.35,.9*S(w),.55]};a=cote?{Gu:[-B.Du[0],B.Du[1],B.Du[2]],Gf:[-B.Df[0],B.Df[1],B.Df[2]],Du:[-A.Gu[0],A.Gu[1],A.Gu[2]],Df:[-A.Gf[0],A.Gf[1],A.Gf[2]]}:{...A,...B}}
   return{...a,r:[.055*h,-.085+.03*Math.abs(h),0],rr:[0,.30*h,0],t:[.04,-.42*h,.10*h],te:[.25*h,-.05,.12*h],pG:[-.04*h,h>0?.07*h:0,.05*h],pD:[-.04*h,h<0?-.07*h:0,-.05*h],o:.45}}},
 debile:{d:1/0,z:1.10,vif:2,f:t=>{const b=tempo(t),m=Math.floor(b/8)%4,h=S(Math.PI*b),a=Math.abs(h),w=S(2*Math.PI*b);
   if(m===0)return{...G([-.17,1.27,.10],[-1,.15+.95*w,-.1]),...D([.17,1.27,.10],[1,.15+.95*w,-.1]),Gd:1.2,Dd:1.2,r:[0,-.17-.05*a,-.06],rr:[.16,.22*h,0],t:[.12,0,0],te:[.12*h,-.10+.16*w,.0],o:.75};
   if(m===1)return{r:[.10*h,-.20,-.13],rr:[.36,.55*h,.10*h],t:[.10,-.45*h,0],Gu:[-.30,-1,.40],Gf:[.10,-1,.25],Du:[.30,-1,.40],Df:[-.10,-1,.25],te:[-.30*h,-.42,.30*h],o:.6};
   if(m===2)return{...G([-.12,1.74+.02*w,.02],[-1,.1,.2]),...D([.12,1.74+.02*w,.02],[1,.1,.2]),Gd:.9*a,Dd:.9*a,r:[.09*h,-.10*a,0],rr:[0,0,.16*h],t:[0,.10*w,-.22*h],te:[.22*w,.05,.30*h],pG:[0,h>0?.16*h:0,0],pD:[0,h<0?-.16*h:0,0],o:.8};
   return{Gu:[-.9,.2+.7*h,.2],Gf:[-.6,.6*w,.5],Du:[.9,.2-.7*h,.2],Df:[.6,-.6*w,.5],r:[0,-.05+.05*a,-.02],rr:[.0,.2*h,0],t:[.10,-.2*h,0],te:[.1*w,.14,.24*h],pG:[0,h>0?.30*h:0,h>0?.20*h:0],pD:[0,h<0?-.30*h:0,h<0?-.20*h:0],o:.15}}},
 saute:{d:2.6,z:1.05,f:t=>{const u=(t-.35)%1.05,h=u>0&&u<.52&&t<2.4?Math.sin(u/.52*Math.PI)*.17:0,c=h?0:.10;return{r:[0,h-c,0],pG:[0,h*.92,-h*.25],pD:[0,h*.92,-h*.25],Gu:h?[-.7,.75,.15]:[-.45,-.9,-.2],Gf:h?[-.15,1,.10]:[-.15,-1,.35],Du:h?[.7,.75,.15]:[.45,-.9,-.2],Df:h?[.15,1,.10]:[.15,-1,.35],Gd:1.7,Dd:1.7,te:[0,h?.12:-.05,0],o:.2}}},
 etire:{d:4.6,z:1.0,f:t=>({Gu:[-.38,1,.02],Gf:[.42,1,.05],Du:[.38,1,.02],Df:[-.42,1,.05],r:[0,.0,0],rr:[-.03,0,0],t:[-.10,0,.13*S(t*1.3)],te:[0,.16,.10*S(t*1.3)]})},
 bisou:{d:3,z:.70,f:t=>{const k=ss(1.2,1.9,t);return{...G([-.05-.16*k,1.40-.02*k,.20+.18*k],[-.8,-1,.1]),Gw:1.0*k,Gd:.5*(1-k),t:[.05*k,0,0],te:[.06,-.03,.08]}}},
 regarde:{d:5,z:.95,f:t=>({te:[.62*S(t*1.25),.04*S(t*2),.05*S(t*1.25)],t:[0,.22*S(t*1.25-.35),0],r:[.02*S(t*1.25),0,0]})},
 montre:{d:3.4,z:.80,f:t=>({...D([.05,1.24,.27],[1,-.6,0]),Dw:-.5,te:[.20,-.34,-.05],t:[.05,.08,0]})},
 calme:{d:9,z:.60,f:t=>({...G([.035,1.03,.235],[-1,-.6,0]),...D([-.035,1.05,.255],[1,-.6,0]),Gd:.35,Dd:.35,te:[0,-.07,.05],t:[.03,0,0]})},
 long:{d:7,z:1.0,f:t=>({Gu:[-.12,-1,.02+.05*S(t*.9)],Gf:[-.05,-1,.20],Du:[.12,-1,.02-.05*S(t*.9)],Df:[.05,-1,.20],te:[.15*S(t*.6),0,0]})},
 poche:{d:5,z:.7,f:t=>({te:[.10*S(t*.7),0,.03*S(t)]})}
};
// au repos : une suite de petites choses, sans jamais deux fois la meme d'affilee
const REPOS=['poche','regarde','long','hanches','etire','accroupi','pense','montre','poche','hausse','croise'];
const PARLE=['toi','hausse','montre','long','regarde'];
let tempo=t=>t*2,tenu=null,libreP=null;
// chocs : des ressorts ajoutes a la pose (tete, torse, bassin)
const X={te:[0,0,0],t:[0,0,0],r:[0,0,0]},Xv={te:[0,0,0],t:[0,0,0],r:[0,0,0]},Xk={te:[95,5.2],t:[80,6.5],r:[70,8]};
const choc=o=>{for(const k in o)for(let i=0;i<3;i++)Xv[k][i]+=o[k][i]};
let v1,v2,geste='poche',t=0,sac=[],libre=0,mode='',ordre=null;
const joue=(n,suite)=>{if(!GE[n]||libreP||geste===n&&t<GE[n].d*.6)return;geste=n;t=0;libre=0;ordre=suite||null};
function pas(dt,time,o){ // o : parle, doux, calme, cache
  if(!J)return;t+=dt;for(const k in X)for(let i=0;i<3;i++){Xv[k][i]+=(-X[k][i]*Xk[k][0]-Xv[k][i]*Xk[k][1])*dt;X[k][i]+=Xv[k][i]*dt}
  if(libreP)return;const g=GE[geste];
  if(tenu&&!o.doux&&geste!==tenu&&(t>g.d||geste==='poche')){geste=tenu;t=0}
  if(t>g.d){if(ordre)joue(ordre);else if(o.doux)joue('calme');else if(geste!=='poche'&&!libre){const p=geste;geste='poche';t=0;libre=1.5+Math.random()*2.5}
    else{libre-=dt;if(libre<0&&o.parle&&!o.doux){geste=PARLE[Math.random()*PARLE.length|0];t=0;libre=0}else if(libre<0&&!o.parle&&!o.calme){if(!sac.length)sac=REPOS.slice().sort(()=>Math.random()-.5);let n=sac.pop();if(n==='poche'&&sac.length)n=sac.pop();geste=n;t=0;libre=0}}}
  const G_=GE[geste],p=vec(o.calme&&geste!=='calme'?{}:G_.f(t));
  // il respire et se balance un peu, toujours
  p[C.r]+=.010*S(time*.62);p[C.r+1]-=.004+.004*S(time*1.5);p[C.t]+=.012*S(time*1.5);p[C.t+2]+=.012*S(time*.62);p[C.te+2]-=.014*S(time*.62);
  if(o.parle){p[C.te]+=.05*S(time*2.3);p[C.te+1]+=.03*S(time*3.7);p[C.t+1]+=.03*S(time*1.9)}
  const k=1-Math.exp(-dt*(G_.vif===2?38:G_.vif?26:11));if(!v1){v1=p.slice();v2=p.slice()}for(let i=0;i<NP;i++){v1[i]+=(p[i]-v1[i])*k;v2[i]+=(v1[i]-v2[i])*k}
  const f=v2.slice();for(const k in X)for(let i=0;i<3;i++)f[C[k]+i]+=X[k][i];for(let i=0;i<3;i++)f[C.t+i]=Math.max(-.9,Math.min(.9,f[C.t+i]));vf=f;os(f)}
let vf=null;
// ====== le pantin : des points relies par des tiges, suspendus a des fils ======
const PN=['tete','cou','dos','epG','epD','coG','coD','poG','poD','haG','haD','geG','geD','chG','chD'],PL=[['tete','cou'],['cou','epG'],['cou','epD'],['epG','epD'],['cou','dos'],['epG','dos'],['epD','dos'],['tete','epG'],['tete','epD'],['dos','haG'],['dos','haD'],['haG','haD'],['epG','haG'],['epD','haD'],['epG','haD'],['epD','haG'],['epG','coG'],['epD','coD'],['coG','poG'],['coD','poD'],['haG','geG'],['haD','geD'],['geG','chG'],['geD','chD']];
let PP=null;const FILS={tete:[0,2.55,.02],poG:[-.42,2.55,.22],poD:[.42,2.55,.22],geG:[-.2,2.55,.36],geD:[.2,2.55,.36]};
const pantin=on=>{if(!on){libreP=null;PP=null;if(vf){v1=v2.slice()}return}
  const w=(b,j)=>V.a(mv(W[b].R,j),W[b].t),R={tete:[1,[0,1.70,.03]],cou:[1,[0,1.48,-.01]],dos:[1,J.dos],epG:[1,J.epG],epD:[1,J.epD],coG:[2,J.coG],coD:[6,J.coD],poG:[3,J.poG],poD:[7,J.poD],haG:[0,J.haG],haD:[0,J.haD],geG:[10,J.geG],geD:[13,J.geD],chG:[11,J.chG],chD:[14,J.chD]};
  PP={p:{},o:{},rest:{},fil:1,pris:null};for(const n of PN){PP.p[n]=w(...R[n]);PP.o[n]=PP.p[n].slice();PP.rest[n]=R[n][1]}PP.l=PL.map(([a,b])=>[a,b,V.l(V.s(PP.rest[a],PP.rest[b]))]);
  PP.lf={tete:.80,poG:1.12,poD:1.12,geG:1.86,geD:1.86};libreP=PP};
function pasPantin(dt,time){if(!PP)return;const h=dt/3,sol=.07;for(let k=0;k<3;k++){
  for(const n of PN){const p=PP.p[n],o=PP.o[n];for(let i=0;i<3;i++){const v=(p[i]-o[i])*(PP.fil?.992:.985);o[i]=p[i];p[i]+=v+(i===1?-6.5*h*h:0)}if(p[1]<sol){p[1]=sol;o[0]+=(p[0]-o[0])*.25;o[2]+=(p[2]-o[2])*.25}}
  for(let q=0;q<7;q++){for(const[a,b,l]of PP.l){const A=PP.p[a],Q=PP.p[b],d=V.s(Q,A),n=V.l(d)||1e-6,e=(n-l)/n*.5;for(let i=0;i<3;i++){A[i]+=d[i]*e;Q[i]-=d[i]*e}}
    // coudes et genoux ne se retournent pas
    for(const s of'GD'){const H=PP.p['ha'+s],K=PP.p['ge'+s],A=PP.p['ch'+s];const z=(H[2]+A[2])/2;if(K[2]<z-.01)K[2]+=(z-K[2])*.4;const c=PP.p['tete'],o=PP.p['cou'];if(c[1]<o[1]+.05&&PP.fil)c[1]+=.02}
    if(PP.fil)for(const f in FILS){const a=FILS[f],n=PP.p[f],A=[a[0]+.05*S(time*1.1),a[1]+(f==='tete'?0:.10*S(time*2.1+(f[2]==='G'?0:3.1)+(f[0]==='g'?1.6:0))),a[2]],d=V.s(n,A),l=V.l(d),m=PP.lf[f];if(l>m)for(let i=0;i<3;i++)n[i]-=d[i]*(l-m)/l*(f==='tete'?.9:.55)}
    if(PP.pris){const n=PP.p[PP.pris.n];for(let i=0;i<3;i++)n[i]+=(PP.pris.a[i]-n[i])*.55}}}
  const p=PP.p,base=(x,y)=>{const Y=V.n(y),Z=V.n(V.x(x,Y)),X_=V.x(Y,Z);return[X_[0],Y[0],Z[0],X_[1],Y[1],Z[1],X_[2],Y[2],Z[2]]},mil=(a,b)=>V.k(V.a(p[a],p[b]),.5);
  const Rc=base(V.s(p.epD,p.epG),V.s(p.cou,p.dos)),Rp=base(V.s(p.haD,p.haG),V.s(p.dos,mil('haG','haD'))),put=(i,R,j,q)=>{const t=V.s(q,mv(R,j));W[i]={R,t};B.set([R[0],R[3],R[6],0,R[1],R[4],R[7],0,R[2],R[5],R[8],0,t[0],t[1],t[2],1],i*16)},dir=(R,a,b,r0)=>mm(R,mini(r0,mv(mt(R),V.n(V.s(p[b],p[a]))),0));
  put(0,Rp,J.bas,V.k(V.a(V.a(p.haG,p.haD),V.a(p.dos,p.dos)),.25));put(1,Rc,V.k(V.a(J.epG,J.epD),.5),mil('epG','epD'));
  for(const[s,k]of[['G',2],['D',6]]){const Ru=dir(Rc,'ep'+s,'co'+s,R0[s+'u']),Rf=dir(Rc,'co'+s,'po'+s,R0[s+'f']);put(k,Ru,J['ep'+s],p['ep'+s]);put(k+1,Rf,J['co'+s],p['co'+s]);put(k+2,Rf,J['po'+s],p['po'+s]);put(k+3,Rf,J['do'+s],V.a(mv(W[k+2].R,J['do'+s]),W[k+2].t));mains[s==='G'?0:1]=1}
  for(const[s,k]of[['G',10],['D',13]]){const t0=V.n(V.s(J['ge'+s],J['ha'+s])),b0=V.n(V.s(J['ch'+s],J['ge'+s])),Rt=dir(Rp,'ha'+s,'ge'+s,t0),Rb=dir(Rp,'ge'+s,'ch'+s,b0);put(k,Rt,J['ha'+s],p['ha'+s]);put(k+1,Rb,J['ge'+s],p['ge'+s]);put(k+2,Rb,J['ch'+s],p['ch'+s])}
  const u=mv(mt(Rc),V.n(V.s(p.tete,p.cou)));PP.te=[X.te[0],Math.max(-.7,Math.min(.7,X.te[1]-Math.asin(Math.max(-1,Math.min(1,u[2]-.18))))),Math.max(-.8,Math.min(.8,X.te[2]-Math.asin(Math.max(-1,Math.min(1,u[0])))))]}
return{G,D,paume:s=>{const i=s==='G'?4:8;return V.a(mv(W[i].R,J['do'+s]),W[i].t)},choc,pantin,pasPantin,get PP(){return PP},FILS,tiens(n){tenu=n;if(n){geste=n;t=0;ordre=null}else if(GE[geste].d===1/0){geste='poche';t=0;libre=1.5}},get tenu(){return tenu},set tempo(f){tempo=f},B,mains,GE,joue,pas,init(j){J=j;const n=(a,b)=>V.n(V.s(J[b],J[a]));R0={Gu:n('epG','coG'),Gf:n('coG','poG'),Du:n('epD','coD'),Df:n('coD','poD')};for(const s of'GD'){const f=R0[s+'f'];R0[s+'l']=V.n(V.s([0,0,1],V.k(f,f[2])))}v1=null;pas(.001,0,{})},
 get geste(){return geste},get cadre(){return GE[geste].z},tete(){if(PP&&PP.te)return PP.te;const v=vf||v2;return[v[C.te],v[C.te+1],v[C.te+2]]},ou:(i,p)=>V.a(mv(W[i].R,p),W[i].t),W,force(n,x){geste=n;t=x;v1=vec(GE[n].f(x));v2=v1.slice();os(v2)}};
})();
