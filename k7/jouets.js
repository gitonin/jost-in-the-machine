// La trousse a outils : lumieres, danses, pantin, boule anti-stress, defouloir
self.JOUETS=(()=>{
const S=Math.sin,Co=Math.cos,mix=(a,b,k)=>a+(b-a)*k,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),E=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
const mat=(p,x,y,z,s=1)=>[x[0]*s,x[1]*s,x[2]*s,0,y[0]*s,y[1]*s,y[2]*s,0,z[0]*s,z[1]*s,z[2]*s,0,p[0],p[1],p[2],1];
const n3=v=>{const l=Math.hypot(...v)||1;return v.map(q=>q/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],eul=(y,x,z)=>{const a=Co(y),b=S(y),c=Co(x),d=S(x),e=Co(z),f=S(z);return[[a*e+b*d*f,c*f,-b*e+a*d*f],[-a*f+b*d*e,c*e,b*f+a*d*e],[b*c,-d,a*c]]};
// ====== ambiances : couleurs A et B, fond bas et haut, [melange, _, facettes], [dalles, lasers, eau] ======
const AMB={nuit:{A:[.3,.5,1],B:[.4,.4,1],a:[.05,.12,.31],b:[.01,.02,.08],l:[0,0],s:[0,0,0]},
 facettes:{A:[1,.22,.62],B:[.22,.55,1],a:[.13,.04,.20],b:[.02,.01,.06],l:[.62,1],s:[1,0,0]},
 laser:{A:[.10,1,.40],B:[.12,.45,1],a:[.01,.06,.07],b:[.0,.01,.03],l:[.72,0],s:[0,1,0]},
 neon:{A:[1,.06,.55],B:[.0,.85,1],a:[.20,.02,.20],b:[.01,.03,.12],l:[.80,0],s:[.45,0,0]},
 couchant:{A:[1,.50,.14],B:[.95,.22,.42],a:[.82,.30,.12],b:[.13,.05,.26],l:[.62,0],s:[0,0,0]},
 aquarium:{A:[.15,.95,.85],B:[.10,.40,1],a:[.01,.22,.28],b:[.0,.05,.15],l:[.66,0],s:[0,0,1]}};
let amb='nuit',mode=null,douleur=0,coups=0,dernier=0,etoiles=0,anim=[],sq=[1,0],cib=1,rebond=[.8,0],presse=0,dent=[0,0],dDir=[0,0,1],jj=[0,0],jDir=[1,0,0],cremeT=99,lacet=0,vl=0,boomT=0,bouche=0,prisZ=0,glis=null;
const son=k=>MUS.bruits[k],dire=k=>self.replique?.(k),boom=(p,f)=>{live.boom=[...p,f];boomT=.05},tete=()=>SQ.ou(1,[-.004,1.62,.06]);
// cadrage : le personnage entier au-dessus du panneau, quelle que soit la forme de l'ecran
const cadre=(bas,haut,p,fixe)=>{const c=document.getElementById('c'),H=c.clientHeight,W=c.clientWidth,ob=self.panneau?(document.getElementById('bas').offsetHeight+34)/H:.03,vis=(haut-bas)/(1-ob-.05),near=Math.max(4.24,2/(W/H));return{fixe,z:Math.max(vis,1.5/(W/H)*.5)/(near*.5),y:haut+vis*.05-vis/2,p}};
const vue=()=>{const f=SQ.PP&&!SQ.PP.fil;live.vue=self.S67?.on?cadre(.24,2.60,.02,1):mode==='pantin'?(f?cadre(-.05,1.75,.12,1):cadre(-.05,2.66,.04,1)):mode==='boule'?cadre(.30,1.42,.06,1):mode==='piano'?cadre(-.05,1.95,.17,1):mode?cadre(.72,1.92,.03,1):self.STUDIO&&STUDIO.actif?cadre(.80,1.86,.10,1):SQ.tenu?{...cadre(-.05,2.12,.04,0)}:self.panneau?cadre(-.05,1.92,.03,1):null};
const cible=(x,y)=>{const v=live.vise(x,y),d=q=>{const w=[0,1,2].map(i=>q[i]-v.o[i]),t=w[0]*v.d[0]+w[1]*v.d[1]+w[2]*v.d[2];return{t,e:Math.hypot(...[0,1,2].map(i=>w[i]-v.d[i]*t)),p:[0,1,2].map(i=>v.o[i]+v.d[i]*t),q}};
  const Z=[['tete',tete(),.17],['torse',SQ.ou(1,[0,1.25,.13]),.24],['ventre',SQ.ou(0,[0,.98,.13]),.22],['jambes',SQ.ou(0,[0,.70,.05]),.30]].map(([n,p,r])=>({n,r,...d(p)}));let b=Z[0];for(const z of Z)if(z.e/z.r<b.e/b.r)b=z;const k=Math.min(1,b.r*.62/Math.max(.001,b.e));return{z:b.n,rate:b.e>b.r*2.6,p:[0,1,2].map(i=>b.q[i]+(b.p[i]-b.q[i])*k),v}};
const touche=(f)=>{const t=performance.now();coups=t-dernier<2600?coups+1:1;dernier=t;douleur=.35+f*.25;bouche=.5;live.glitch=Math.max(live.glitch,.5*f);if(coups>=4){etoiles=3.2;coups=0;dire('sonne')}};
// ------ les coups ------
const frappe={
 baffe(c,sens){const h=tete(),s=sens||(c.p[0]>h[0]?-1:1);SQ.joue('long');anim.push({t:0,d:.62,f(t){const k=cl(t/.17),x=t<.17?mix(-s*.95,-s*.10,k*k):mix(-s*.10,s*.85,cl((t-.17)/.24)),a=t<.36?1:1-cl((t-.36)/.2);
   const Y=n3([S(s*(.25-.7*(x*s)))*.8,1,.0]),Z=[-s,0,.15],X_=n3(cr(Y,n3(Z))),Zz=cr(X_,Y);if(t>=.17&&!this.ok){this.ok=1;son('baffe')();SQ.choc({te:[s*13,1.2,s*3.5],t:[.2,s*2.2,-s*1.1],r:[s*.30,0,0]});jj[1]=s*26;jDir=[1,-.15,-.10];boom([h[0]-s*.07,h[1]-.05,h[2]+.08],60);touche(1);if(Math.random()<.45)dire('baffe')}
   return{n:'main',m:mat([h[0]+x,h[1]-.20-.10*Math.abs(x),h[2]+.10],X_,Y,Zz),a}}})},
 boxe(c){const D=c.v.d,O=[0,1,2].map(i=>c.p[i]-D[i]*1.25+c.v.r[i]*(c.p[0]>0?.35:-.35)-c.v.u[i]*.25),z=c.z;SQ.joue('long');anim.push({t:0,d:.52,f(t){const k=t<.13?Math.pow(t/.13,2.2):1-cl((t-.19)/.30),p=[0,1,2].map(i=>mix(O[i],c.p[i]-D[i]*.09,k)),Z=n3(D),X_=n3(cr([0,1,0],Z)),Y=cr(Z,X_);
   if(t>=.13&&!this.ok){this.ok=1;son('poing')();const y=(c.p[0]-tete()[0])*5;if(z==='tete'){SQ.choc({te:[-y*9,9,y*4],t:[-2.6,-y*2,0],r:[0,0,-.55]});jj[1]=20;jDir=[-y*.6,.1,-.9]}else SQ.choc(z==='jambes'?{r:[-y*.8,-.9,-.5],t:[2.4,0,y]}:{t:[4.2,-y*3,0],te:[0,-5,0],r:[0,-.25,-.95]});boom(c.p,75);touche(1.2);if(Math.random()<.4)dire('boxe')}
   return{n:'gant',m:mat(p,X_,Y,Z,1+.12*k),a:t>.40?1-cl((t-.40)/.12):1}}})},
 tarte(c){const h=tete(),D=n3([0,1,2].map(i=>h[i]-c.v.o[i]*.5-[0,.7,0][i])),O=[0,1,2].map(i=>c.v.o[i]*.62+[0,.0,0][i]-c.v.u[i]*.35);son('siffle')(.45);SQ.joue('long');anim.push({t:0,d:.50,f(t){const k=t/.44,p=[0,1,2].map(i=>mix(O[i],[h[0],h[1],h[2]+.11][i],k)+(i===1?.35*S(k*Math.PI):0)),[X_,Y,Z]=eul(0,-.5*(1-k),t*9*(1-k));
   if(k>=1&&!this.ok){this.ok=1;this.t=9;son('tarte')();cremeT=0;SQ.choc({te:[0,8,1.5],t:[-1.8,0,0],r:[0,0,-.35]});boom([h[0],h[1],h[2]+.12],32);touche(.8);dire('tarte');return null}
   return{n:'tarte',m:mat(p,X_,Y,Z.map(v=>-v))}}})},
 piano(){if(anim.some(a=>a.piano))return;son('siffle')(.95);const[X_,Y,Z]=eul(-.78,.10,.05),s=.98;let b=0;anim.push({piano:1,t:0,d:4.4,f(t){const y0=3.9,yf=.205,tc=.98;let y=t<tc?y0-(y0-yf)*Math.pow(t/tc,2.4):yf+.16*Math.abs(S((t-tc)*8))*Math.exp(-(t-tc)*5);const bas=y-.15*s;
   if(t<2.75){if(bas<1.80){cib=cl(bas/1.80,.045,1);sq[0]=Math.min(sq[0],cib);sq[1]=0}}
   if(t>tc*.93&&!this.ok){this.ok=1;son('piano')();live.glitch=1.4;boom([0,.25,.1],210);douleur=2.2}
   if(t>2.6&&!this.p){this.p=1;son('pouf')();boom([0,.3,0],120)}if(t>2.75&&!b){b=1;cib=1;sq[1]=4;son('ressort')();etoiles=3.4;setTimeout(()=>dire('piano'),700)}
   const e=t>2.6?cl((t-2.6)/.32):0;if(e>=1){this.t=99;return null}
   return{n:'piano',m:mat([0,y+e*.9,.02],X_,Y,Z,s*(1-.25*e)),a:1-e}}})}
};
// ------ le doigt ------
live.outil=(q,x,y,ts)=>{
  if(!mode||live.goal)return false;
  if(mode==='pantin'){const P=SQ.PP;if(!P)return false;const v=live.vise(x,y);if(q==='bas'){let b=null,m=.24;for(const n in P.p){const w=P.p[n].map((c,i)=>c-v.o[i]),t=w[0]*v.d[0]+w[1]*v.d[1]+w[2]*v.d[2],e=Math.hypot(...w.map((c,i)=>c-v.d[i]*t));if(e<m){m=e;b=n;prisZ=t}}if(!b)return false;P.pris={n:b,a:P.p[b].slice()};douleur=0;son('fil')()}
    if(q!=='haut'&&P.pris){P.pris.a=v.o.map((c,i)=>c+v.d[i]*prisZ);P.pris.a[1]=Math.max(.08,P.pris.a[1])}if(q==='haut')P.pris=null;return true}
  if(mode==='boule'){const v=live.vise(x,y);if(q==='bas'){presse=1;son('couic')(.8+.35*Math.random());glis=[x,y];bouche=.6}if(q==='haut'){if(presse){son('couic')(1.25+.4*Math.random());rebond[1]=2.1+dent[0]*2.4;dent[1]-=3;if(Math.random()<.3)dire('boule')}presse=0;glis=null}
    else{const c=[0,live.boule[0],0],w=v.o.map((o,i)=>o-c[i]),b=w[0]*v.d[0]+w[1]*v.d[1]+w[2]*v.d[2],k=w[0]**2+w[1]**2+w[2]**2-.40**2,h=b*b-k,t=-b-Math.sqrt(Math.max(0,h));dDir=n3(v.o.map((o,i)=>o+v.d[i]*t-c[i]));if(glis){vl+=(x-glis[0])*.012;glis=[x,y]}}return true}
  if(q==='bas'){glis={x,y,t:ts,f:0};if(mode!=='baffe'){if(mode==='piano')frappe.piano();else{const c=cible(x,y);if(c.rate)return false;frappe[mode](c)}glis.f=1}return true}
  if(q==='va'&&glis&&!glis.f&&Math.abs(x-glis.x)>26){glis.f=1;frappe.baffe(cible(x,y),x>glis.x?1:-1)}
  if(q==='haut'){if(glis&&!glis.f)frappe.baffe(cible(glis.x,glis.y));glis=null}return true};
// ------ a chaque image ------
const L={A:[.3,.5,1],B:[.4,.4,1],a:[.05,.12,.31],b:[.01,.02,.08],l:[0,0],s:[0,0,0]};let bw=0,ch=0,sm=0;
live.jeu=(dt,time)=>{const T=AMB[amb],k=1-Math.exp(-dt*3.2);for(const q in L)for(let i=0;i<L[q].length;i++)L[q][i]+=(T[q][i]-L[q][i])*k;
  const b=MUS.temps(),pu=MUS.style?Math.pow(1-b%1,1.6):.45+.12*S(time*1.3);live.lA=L.A;live.lB=L.B;live.fondA=L.a;live.fondB=L.b;live.lum=[L.l[0],pu,L.l[1],0];live.scene=[...L.s,MUS.style?b:time*.8];
  ACC.liste.length=0;if(L.l[1]>.03){const y=1.98+(1-L.l[1])*1.2,a=time*.45,c=Co(a),s=S(a);live.balA=[.42,y,-.55];ACC.liste.push({n:'facettes',m:mat([.42,y,-.55],[c,0,-s],[0,1,0],[s,0,c],1.15)})}
  if(self.STUDIO){STUDIO.image(dt);sm+=((STUDIO.actif?1:0)-sm)*(1-Math.exp(-dt*5));if(sm>.02){const y=.955-.6*(1-sm),[X_,Y,Z]=eul(0,.62,0);ACC.liste.push({n:'machine',m:mat([0,y,.33],X_,Y,Z,1),a:sm});if(STUDIO.joue&&STUDIO.pas>=0){const x=-.40+STUDIO.pas*.0533;ACC.liste.push({n:'diode',m:mat([0,1,2].map(i=>[0,y,.33][i]+X_[i]*x+Y[i]*.056+Z[i]*.115),X_,Y,Z,1)})}if(STUDIO.chante)bouche=Math.max(bouche,.2)}}
  // coups en cours
  anim=anim.filter(a=>{a.t+=dt;const r=a.t<a.d+.001?a.f(a.t):null;if(r)ACC.liste.push(r);return a.t<a.d});
  if(boomT>0){boomT-=dt;if(boomT<=0)live.boom=[0,0,0,0]}
  // ecrasement elastique
  const f=(cib-sq[0])*150-sq[1]*9;if(!(cib<1)){sq[1]+=f*dt;sq[0]+=sq[1]*dt;sq[0]=cl(sq[0],.04,1.12)}const y=sq[0];live.defo=[y<1?1+(1-y)*.95:1/Math.sqrt(y),y,0,.02];
  jj[1]+=(-jj[0]*420-jj[1]*11)*dt;jj[0]+=jj[1]*dt;live.joue=[...jDir,cl(jj[0]*.055,-.06,.06)];
  if(cremeT<14){cremeT+=dt;live.creme=[cremeT<7?1:1-cl((cremeT-7)/5),cl((cremeT-1.2)/9)]}else live.creme=[0,0];
  if(douleur>0){douleur-=dt;live.blink=1}if(bouche>0){bouche-=dt;live.open=Math.max(live.open,.9*cl(bouche*4))}
  // etoiles
  if(etoiles>0){etoiles-=dt;const h=tete(),e=mode==='boule'?[0,live.boule[0]-.2,0]:h;for(let i=0;i<5;i++){const a=time*3.4+i*1.2566;ACC.liste.push({n:'etoile',m:mat([e[0]+.20*Co(a),e[1]*sq[0]+.19+.02*S(time*5+i),e[2]+.17*S(a)],[1,0,0],[0,1,0],[0,0,1],cl(etoiles*2)),a:1})}}
  // boule anti-stress
  bw+=((mode==='boule'?1:0)-bw)*(1-Math.exp(-dt*5));if(bw<.002)bw=0;const cd=presse?.44:0;dent[1]+=((cd-dent[0])*(presse?260:190)-dent[1]*(presse?22:9))*dt;dent[0]=cl(dent[0]+dent[1]*dt,-.18,.5);if(presse){live.blink=Math.max(live.blink,cl(dent[0]*2.4));live.open=Math.max(live.open,dent[0]*1.6)}
  rebond[1]-=9.5*dt;rebond[0]+=rebond[1]*dt;if(rebond[0]<.72){if(rebond[1]<-1.4){rebond[1]*=-.52;dent[1]+=2.2;if(mode==='boule'&&!presse)son('pouf')()}else{rebond[1]=0}rebond[0]=.72}
  vl*=Math.exp(-dt*2.2);lacet+=vl*dt*6;if(!presse)lacet-=S(lacet)*dt*.9;live.boule=[rebond[0],lacet+.10*S(time*.8),0,bw*bw*(3-2*bw)];live.dent=[...dDir,dent[0]];
  // pantin
  if(SQ.PP){SQ.pasPantin(Math.min(dt,.033),time);const P=SQ.PP;if(P.fil){const c=[0,2.58,.18],[X_,Y,Z]=eul(.10*S(time*.7),.10*S(time*2.1),.12*S(time*1.1));ACC.liste.push({n:'croix',m:mat(c,X_,Y,Z,1.35)});const o=new Float32Array(5*56*7);let i=0;for(const n in SQ.FILS){const A=SQ.FILS[n],q=P.p[n],a=[A[0]+.05*S(time*1.1),2.58,A[2]],lache=Math.max(0,P.lf[n]-Math.hypot(...a.map((v,j)=>v-q[j])))*.5;for(let j=0;j<56;j++){const u=j/55;o.set([mix(a[0],q[0],u),mix(a[1],n==='tete'?q[1]+.07:q[1],u)-lache*S(u*Math.PI),mix(a[2],q[2],u)+lache*.4*S(u*Math.PI),.95,.90,.80,.0042],i);i+=7}}live.fils=o}else live.fils=null}else live.fils=null;
  ch+=((self.panneau?-.05:0)-ch)*(1-Math.exp(-dt*4));live.haut=ch;vue();self.S67?.pas(dt,time)};
return{AMB,get amb(){return amb},set amb(a){if(AMB[a])amb=a},get mode(){return mode},
 mode_(m){if(mode===m)m=null;if(mode==='pantin')SQ.pantin(false);presse=0;mode=m;cib=1;if(m==='pantin'){SQ.pantin(true);son('fil')()}if(m==='boule'){rebond=[1.5,0];dent=[0,0];lacet=0;son('ressort')()}if(m==='piano')frappe.piano();return m},
 fils(){if(!SQ.PP)return;SQ.PP.fil=SQ.PP.fil?0:1;if(!SQ.PP.fil)for(const n of['tete','cou','epG','epD'])SQ.PP.o[n][0]-=.035,SQ.PP.o[n][2]+=.012;son(SQ.PP.fil?'ressort':'fil')();return SQ.PP.fil},frappe};
})();
