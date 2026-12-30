// Accessoires en points : gant, main, tarte, piano, boule a facettes, croix du marionnettiste, etoiles
self.ACC=(()=>{
const R=Math.random,L=[-.35,.75,.56],li=n=>.62+.46*Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2])+.35*Math.pow(Math.max(0,n[0]*-.2+n[1]*.6+n[2]*.77),18);
const mk=()=>({a:[],pt(p,n,c,s=.006,k=1){const l=k?li(n):1;this.a.push(p[0],p[1],p[2],Math.min(1.25,c[0]*l),Math.min(1.25,c[1]*l),Math.min(1.25,c[2]*l),s)},
 el(n,o,r,c,s){for(let i=0;i<n;i++){const z=R()*2-1,a=R()*6.2832,q=Math.sqrt(1-z*z),d=[q*Math.cos(a),z,q*Math.sin(a)],m=Math.hypot(d[0]/r[0],d[1]/r[1],d[2]/r[2]);this.pt([o[0]+d[0]*r[0],o[1]+d[1]*r[1],o[2]+d[2]*r[2]],[d[0]/r[0]/m,d[1]/r[1]/m,d[2]/r[2]/m],typeof c==='function'?c(d):c,s)}return this},
 bo(n,o,h,c,s){const S=[h[1]*h[2],h[0]*h[2],h[0]*h[1]],T=S[0]+S[1]+S[2];for(let i=0;i<n;i++){const u=R()*T,k=u<S[0]?0:u<S[0]+S[1]?1:2,g=R()<.5?-1:1,p=[(R()*2-1)*h[0],(R()*2-1)*h[1],(R()*2-1)*h[2]],m=[0,0,0];p[k]=g*h[k];m[k]=g;this.pt([o[0]+p[0],o[1]+p[1],o[2]+p[2]],m,typeof c==='function'?c(p,m):c,s)}return this},
 cy(n,o,r,h,c,s,ax=1){for(let i=0;i<n;i++){const a=R()*6.2832,cap=R()<r/(r+2*h),q=cap?Math.sqrt(R())*r:r,y=cap?(R()<.5?-h:h):(R()*2-1)*h,v=[q*Math.cos(a),y,q*Math.sin(a)],m=cap?[0,Math.sign(y),0]:[Math.cos(a),0,Math.sin(a)];const w=ax===1?x=>x:ax===0?x=>[x[1],x[0],x[2]]:x=>[x[0],x[2],x[1]];const p=w(v);this.pt([o[0]+p[0],o[1]+p[1],o[2]+p[2]],w(m),c,s)}return this}});
const rouge=[.92,.10,.13],B={
 gant:()=>mk().el(5200,[0,0,0],[.105,.095,.125],rouge,.0075).el(1500,[-.075,.045,.02],[.05,.045,.075],[.80,.07,.10],.007).cy(1500,[0,0,-.145],.062,.045,[.96,.94,.92],.0075,2).cy(400,[0,0,-.10],.066,.008,[.62,.05,.08],.007,2),
 tarte:()=>{const m=mk().cy(1500,[0,0,-.02],.135,.018,[.80,.55,.28],.0075,2).el(5200,[0,0,.012],[.125,.125,.055],d=>{const s=.92+.08*Math.sin(d[0]*30+d[1]*24);return[s,s*.97,s*.90]},.009);for(let i=0;i<10;i++){const a=i*.6283;m.el(170,[.10*Math.cos(a),.10*Math.sin(a),.03],[.026,.026,.026],[1,.97,.9],.007)}return m.el(320,[0,.0,.075],[.022,.022,.022],[.9,.05,.12],.006)},
 piano:()=>{const m=mk(),N=[.80,.78,.74],br=(p,n)=>{const g=n[1]>.5?.10+.16*Math.pow(Math.max(0,Math.sin(p[0]*4+p[2]*3)),6):0;return[N[0]+g,N[1]+g,N[2]+g*1.2]};
  // caisse : contour courbe extrude
  const C=[];for(let i=0;i<=60;i++){const u=i/60;let x,z;if(u<.25){x=-.72;z=.42-u/.25*1.05}else if(u<.55){const a=(u-.25)/.30*Math.PI;x=-.40-.32*Math.cos(a);z=-.63-.22*Math.sin(a)}else if(u<.85){const a=(u-.55)/.30;x=-.08+.80*a;z=-.63+.72*Math.pow(a,.7)-.10*Math.sin(a*3.14)}else{x=.72;z=.09+(u-.85)/.15*.33}C.push([x,z])}
  const inn=(x,z)=>{let k=false;for(let i=0,j=60;i<61;j=i++){const a=C[i],b=C[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])k=!k}return k};
  for(let i=0;i<6500;i++){const k=R()*60|0,u=R(),a=C[k],b=C[k+1],x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u,n=[a[1]-b[1],0,b[0]-a[0]],l=Math.hypot(...n)||1;m.pt([x,(R()-.5)*.24,z],[-n[0]/l,0,-n[2]/l],[.86,.83,.78],.021)}
  for(let i=0;i<9500;i++){const x=(R()*2-1)*.73,z=-.86+R()*1.28;if(inn(x,z)){const top=R()<.62;m.pt([x,top?.125:-.125,z],[0,top?1:-1,0],br([x,0,z],[0,top?1:0,0]),.021)}}
  // couvercle ouvert, clavier, pieds
  for(let i=0;i<5200;i++){const x=(R()*2-1)*.73,z=-.86+R()*1.0;if(inn(x,z)){const h=.70*(x+.73);m.pt([-.73+(x+.73)*.82,.14+h*.62,z],[.55,.80,.1],[.92,.89,.84],.021)}}
  m.bo(2600,[0,-.045,.50],[.70,.028,.085],[.80,.77,.72],.018);for(let i=0;i<4200;i++){const x=(R()*2-1)*.66,k=(x+.66)/1.32*36,f=k%1,q=Math.floor(k)%7,no=(q!==2&&q!==6)&&f>.68||(q!==3&&q!==0)&&f<.32,z=.425+R()*.15;m.pt([x,no&&z<.52?.004:-.012,z],[0,1,0],f<.05||f>.95?[.45,.45,.45]:no&&z<.52?[.05,.05,.06]:[.97,.95,.90],.0085)}
  for(const[x,z]of[[-.60,.34],[.60,.30],[-.38,-.66]])m.cy(700,[x,-.42,z],.035,.30,[.84,.81,.76],.017).el(120,[x,-.74,z],[.035,.035,.035],[.85,.68,.30],.009);return m},
 facettes:()=>{const m=mk();for(let i=0;i<5200;i++){const z=R()*2-1,a=R()*6.2832,q=Math.sqrt(1-z*z),la=Math.floor((Math.asin(z)/Math.PI+.5)*13),lo=Math.floor(a/6.2832*22*Math.max(.25,q)),h=Math.abs(Math.sin(la*12.9+lo*78.2)*43758.5)%1,e=Math.abs((((Math.asin(z)/Math.PI+.5)*13)%1)-.5)>.42;m.pt([q*Math.cos(a)*.17,z*.17,q*Math.sin(a)*.17],[0,0,1],e?[.10,.12,.2]:[.30+.9*h,.34+.9*h,.45+.9*h],.0085,0)}return m.cy(500,[0,.62,0],.004,.45,[.6,.65,.8],.005)},
 croix:()=>mk().bo(1500,[0,0,0],[.34,.013,.020],[.72,.47,.25],.007).bo(1200,[0,.022,0],[.020,.013,.24],[.80,.54,.30],.007),
 machine:()=>{const m=mk(),C=[.20,.17,.32],K=[[1,.36,.45],[1,.62,.26],[1,.85,.30],[.24,.86,.59],[.29,.78,1]];
  m.bo(12000,[0,0,0],[.46,.032,.17],(p,n)=>n[1]>.5&&p[2]<-.10?[.09,.07,.16]:C,.013);
  for(let i=0;i<16;i++)m.bo(190,[-.40+i*.0533,.038,.115],[.021,.008,.028],K[i>>2],.0062);
  for(let r=0;r<2;r++)for(let i=0;i<9;i++)m.cy(130,[-.38+i*.095,.05,-.02-.055*r],.015,.014,r?[.22,.20,.34]:[.95,.45,.30],.0055);
  m.bo(900,[.20,.036,-.135],[.20,.004,.022],[.15,.75,.70],.006);for(let i=0;i<18;i++)m.bo(60,[.02+i*.0212,.043,-.135],[.006,.002+.0*i,.004+.014*R()],[.55,1,.92],.005);
  for(const s of[-1,1]){for(let i=0;i<520;i++){const u=R();m.pt([s*(.36-.62*u)+(R()-.5)*.02,-.03-.90*u,(R()-.5)*.03],[0,0,1],[.55,.55,.62],.008,0)}m.bo(200,[s*.26,-.93,0],[.02,.012,.16],[.4,.4,.46],.008)}return m},
 diode:()=>mk().el(260,[0,0,0],[.020,.012,.024],[1,1,1],.012),
 etoile:()=>{const m=mk();for(let i=0;i<420;i++){const a=R()*6.2832,k=Math.abs(((a/6.2832*5)%1)-.5)*2,r=(.016+.030*k*k)*Math.sqrt(R());m.pt([Math.cos(a)*r,Math.sin(a)*r,0],[0,0,1],[1,.85,.25],.005,0)}return m}
};
// la grande main : la sienne, agrandie
const main=(m,xyz,rgb,oa,ob,n,J)=>{const a=mk(),W=J.poG,f=[J.poG[0]-J.coG[0],J.poG[1]-J.coG[1],J.poG[2]-J.coG[2]],l=Math.hypot(...f),y=f.map(v=>v/l);let x=[-y[0]*y[2],-y[1]*y[2],1-y[2]*y[2]];const lx=Math.hypot(...x);x=x.map(v=>v/lx);const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
 for(let i=0;i<n;i++)if(ob[i]===4||ob[i]===5){const p=[0,1,2].map(k=>m.lo[k]+xyz[k*n+i]*(m.hi[k]-m.lo[k])/65535-W[k]),d=v=>p[0]*v[0]+p[1]*v[1]+p[2]*v[2],c=[0,1,2].map(k=>Math.pow(rgb[k*n+i]/255,.8)*1.25);a.pt([d(x)*1.55,d(y)*1.55,d(z)*1.55],[0,0,1],[c[0]*1.05,c[1],c[2]*.95],.0052,0)}
 a.bo(1500,[0,-.02,0],[.058,.05,.045],[.25,.35,.85],.007);return a};
return{B,main,liste:[]}})();
