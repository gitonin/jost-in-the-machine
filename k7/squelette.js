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
 danse:{d:6.4,z:1.05,f:t=>{const a=S(t*5.2),b=S(t*2.6);return{r:[.055*b,-.045+.028*Math.abs(a),0],rr:[0,.18*b,.06*b],t:[.03*a,-.22*b,-.09*b],...G([-.30-.05*a,1.36+.17*b,.24],[-1,-.6,0]),...D([.30-.05*a,1.36-.17*b,.24],[1,-.6,0]),Gd:1.6,Dd:1.6,te:[.10*b,.06*Math.abs(a),.10*b],o:.2}}},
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
const REPOS=['poche','regarde','long','hanches','etire','accroupi','pense','montre','danse','poche','hausse','croise'];
const PARLE=['toi','hausse','montre','long','regarde'];
let v1,v2,geste='poche',t=0,sac=[],libre=0,mode='',ordre=null;
const joue=(n,suite)=>{if(!GE[n]||geste===n&&t<GE[n].d*.6)return;geste=n;t=0;libre=0;ordre=suite||null};
function pas(dt,time,o){ // o : parle, doux, calme, cache
  if(!J)return;t+=dt;const g=GE[geste];
  if(t>g.d){if(ordre)joue(ordre);else if(o.doux)joue('calme');else if(geste!=='poche'&&!libre){const p=geste;geste='poche';t=0;libre=1.5+Math.random()*2.5}
    else{libre-=dt;if(libre<0&&o.parle&&!o.doux){geste=PARLE[Math.random()*PARLE.length|0];t=0;libre=0}else if(libre<0&&!o.parle&&!o.calme){if(!sac.length)sac=REPOS.slice().sort(()=>Math.random()-.5);let n=sac.pop();if(n==='poche'&&sac.length)n=sac.pop();geste=n;t=0;libre=0}}}
  const G_=GE[geste],p=vec(o.calme&&geste!=='calme'?{}:G_.f(t));
  // il respire et se balance un peu, toujours
  p[C.r]+=.010*S(time*.62);p[C.r+1]-=.004+.004*S(time*1.5);p[C.t]+=.012*S(time*1.5);p[C.t+2]+=.012*S(time*.62);p[C.te+2]-=.014*S(time*.62);
  if(o.parle){p[C.te]+=.05*S(time*2.3);p[C.te+1]+=.03*S(time*3.7);p[C.t+1]+=.03*S(time*1.9)}
  const k=1-Math.exp(-dt*11);if(!v1){v1=p.slice();v2=p.slice()}for(let i=0;i<NP;i++){v1[i]+=(p[i]-v1[i])*k;v2[i]+=(v1[i]-v2[i])*k}
  os(v2)}
return{B,mains,GE,joue,pas,init(j){J=j;const n=(a,b)=>V.n(V.s(J[b],J[a]));R0={Gu:n('epG','coG'),Gf:n('coG','poG'),Du:n('epD','coD'),Df:n('coD','poD')};for(const s of'GD'){const f=R0[s+'f'];R0[s+'l']=V.n(V.s([0,0,1],V.k(f,f[2])))}v1=null;pas(.001,0,{})},
 get geste(){return geste},get cadre(){return GE[geste].z},tete(){const v=v2;return[v[C.te],v[C.te+1],v[C.te+2]]},ou:(i,p)=>V.a(mv(W[i].R,p),W[i].t),W,force(n,x){geste=n;t=x;v1=vec(GE[n].f(x));v2=v1.slice();os(v2)}};
})();
