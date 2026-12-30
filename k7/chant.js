// Tonin chante : chaque mot est dit par la synthese, decoupe en syllabes, puis recale sur une note et une duree
self.CHANT=(()=>{
const U=['','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize'],D=['','','vingt','trente','quarante','cinquante','soixante','soixante','quatre-vingt','quatre-vingt'];
const lettres=n=>{if(n>9999)return String(n).split('').map(x=>lettres(+x)).join(' ');if(n===0)return'zéro';if(n>=1000)return(n>=2000?lettres(n/1000|0)+' ':'')+'mille'+(n%1000?' '+lettres(n%1000):'');if(n>=100)return(n>=200?U[n/100|0]+' ':'')+'cent'+(n%100?' '+lettres(n%100):'');if(n<17)return U[n];if(n<20)return'dix-'+U[n-10];const d=n/10|0,u=d===7||d===9?10+n%10:n%10;return D[d]+(u?(u===1&&d<8?' et ':'-')+lettres(u):'')};
const propre=t=>String(t).normalize('NFC').replace(/[’‘`]/g,"'").replace(/[^\p{Script=Latin}0-9 '!?,.\-]/gu,' ').replace(/\s+/g,' ').slice(0,90);
const V='aeiouyàâäéèêëîïôöùûüÿœæ';
// decoupe ecrite : « musique » → mu-sique
const coupe=m=>{let s=m.toLowerCase().replace(/qu/g,'q\u0001').replace(/g(u)(?=[eiéèêy])/g,'g\u0001'),g=[],re=new RegExp('['+V+']+','g'),x;while(x=re.exec(s)){let a=x.index,b=re.lastIndex,w=x[0],c=w.search(/[éè](?=[aoiu])|[aoeu](?=[ïéè])/);if(c>=0&&w.length>c+1&&!/^(ée|ées)$/.test(w)){g.push([a,a+c+1],[a+c+1,b])}else g.push([a,b])}
  if(g.length>1){const f=s.slice(g[g.length-1][0]);if(/^es?[!?.,]*$/.test(f)&&!new RegExp('['+V+']').test(s[g[g.length-1][0]-1]||''))g.pop()}
  if(g.length<2)return[m];const o=[];let d=0;for(let i=0;i<g.length-1;i++){const a=g[i][1],b=g[i+1][0],c=s.slice(a,b);let p=a+Math.max(0,c.length-1);if(c.length>1&&/(ch|ph|th|gn|[bcdfgptv][lr]|q\u0001|g\u0001)$/.test(c))p=a+c.length-2;o.push(m.slice(d,p));d=p}o.push(m.slice(d));return o};
const texte=t=>propre(t).replace(/\d+/g,n=>lettres(+n)).split(/[\s]+|-/).map(w=>w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,'')).filter(w=>w).flatMap(w=>{const s=coupe(w);return s.map((x,i)=>({m:({'à':'a','où':'ou','ô':'oh','y':'i'})[w.toLowerCase()]||w.toLowerCase(),i,n:s.length,x,fin:i===s.length-1}))});
// ------ analyse d'un mot ------
function analyse(b,n){const sr=b.sampleRate,a=b.getChannelData(0),H=sr*.005|0,N=a.length/H|0,e=new Float32Array(N);let mx=0;for(let i=0;i<N;i++){let s=0;for(let j=0;j<H;j++)s+=a[i*H+j]**2;e[i]=s/H}{const z=Float32Array.from(e);for(let i=0;i<N;i++){let s=0,k=0;for(let j=-3;j<=3;j++)if(z[i+j]!=null){s+=z[i+j];k++}e[i]=Math.sqrt(s/k);mx=Math.max(mx,e[i])}}
  let d=0,f=N-1;while(d<f&&e[d]<mx*.03)d++;while(f>d&&e[f]<mx*.03)f--;d=Math.max(0,d-1);f=Math.min(N,f+3);
  // hauteur par autocorrelation, tous les 5 ms
  const q=Math.max(1,Math.round(sr/11025)),r=sr/q,M=a.length/q|0,x=new Float32Array(M);for(let i=0;i<M;i++){let s=0;for(let j=0;j<q;j++)s+=a[i*q+j];x[i]=s/q}
  const p=new Float32Array(N),W=r*.024|0,l0=r/260|0,l1=r/62|0;for(let i=d;i<f;i++){if(e[i]<mx*.08)continue;const o=Math.max(0,Math.min(M-W-l1-1,(i*H/q|0)-(W>>1)));let bo=0,bl=0;const cs=[];for(let l=l0;l<=l1;l++){let s=0,u=0,v=0;for(let j=0;j<W;j++){const A=x[o+j],B=x[o+j+l];s+=A*B;u+=A*A;v+=B*B}const c=s/Math.sqrt(u*v+1e-9);cs.push(c);if(c>bo){bo=c;bl=l}}
    if(bo>.55){for(let k=0;k<cs.length;k++)if(cs[k]>bo*.93&&(k===0||cs[k]>=cs[k-1])&&(k===cs.length-1||cs[k]>=cs[k+1])){bl=k+l0;break}p[i]=bl*q}}
  for(let i=d+2;i<f-2;i++){const m=[p[i-2],p[i-1],p[i],p[i+1],p[i+2]].sort((A,B)=>A-B)[2];if(p[i]&&m&&Math.abs(p[i]/m-1)>.2)p[i]=m}
  // reperes de periode, cales sur les cretes
  const ep=[];let t=d*H;while(t<f*H){const P=p[Math.min(N-1,t/H|0)];if(P){let bi=t,bv=-9;const w=P*.32|0;for(let j=Math.max(0,t-w|0);j<Math.min(a.length,t+w);j++)if(a[j]>bv){bv=a[j];bi=j}if(ep.length&&bi-ep[ep.length-1][0]<P*.5)bi=t;ep.push([bi,P]);t=bi+P}else{ep.push([t|0,0]);t+=H}}
  // frontieres de syllabes : les creux d'energie, sans segments trop courts
  const K=f-d,lis=i=>{let s=0,k=0;for(let j=-2;j<=2;j++){const v=e[d+i+j];if(v!=null){s+=v*(p[d+i+j]?1:.35);k++}}return s/k/mx},mi=Math.max(6,Math.min(16,K/n*.45|0)),I=K/n;let co=[new Float64Array(K+1).fill(1e9)],fr=[];co[0][0]=0;
  for(let s=1;s<=n;s++){co[s]=new Float64Array(K+1).fill(1e9);fr[s]=new Int32Array(K+1);for(let j=s*mi;j<=K;j++){if(s===n&&j!==K)continue;const c=j===K?0:lis(j);for(let i=(s-1)*mi;i<=j-mi;i++){const v=co[s-1][i]+c+.10*((j-i)/I-1)**2;if(v<co[s][j]){co[s][j]=v;fr[s][j]=i}}}}
  const bo=[K];for(let s=n,j=K;s>0;s--){j=fr[s][j];bo.unshift(j)}
  const sy=[];for(let s=0;s<n;s++){const A=d+bo[s],Z=d+bo[s+1];let k=A,m=0;for(let i=A;i<Z;i++)if(p[i]&&e[i]>m){m=e[i];k=i}let u=k,v=k;while(u>A&&p[u-1]&&e[u-1]>m*.55)u--;while(v<Z-1&&p[v+1]&&e[v+1]>m*.5)v++;sy.push([A*H,u*H,(v+1)*H,Z*H])}
  return{a,sr,ep,sy}}
// ------ une syllabe, a la hauteur et a la duree voulues ------
function chante(w,i,f,dur,de){const{a,sr,ep,sy}=w,[A,u,v,Z]=sy[Math.min(i,sy.length-1)],T=Math.max(sr*.07,dur*sr),lead=Math.min(u-A,sr*.09),deb=u-lead,fi=Math.min(Z-v,Math.max(0,T*.30)),vo=Math.max(1,v-u),cv=Math.max(sr*.03,T-fi),L=lead+cv+fi|0,o=new Float32Array(L+sr*.03|0);
  const src=x=>x<lead?deb+x:x<lead+cv?(()=>{const q=(x-lead)/cv,k=Math.min(1,cv/vo);// attaque et fin a vitesse reelle, milieu etire
     const m=Math.min(.18,.18*k+.02);if(cv<=vo)return u+q*vo;return q<m?u+(x-lead)*Math.min(1,.18*vo/(m*cv)):q>1-m?v-(1-q)*cv*Math.min(1,.18*vo/(m*cv)):u+vo*(.18+.64*(q-m)/(1-2*m))})():v+(x-lead-cv);
  let x=0,e=0;const g0=de||f;while(x<L){const s=src(x);while(e<ep.length-1&&Math.abs(ep[e+1][0]-s)<=Math.abs(ep[e][0]-s))e++;while(e>0&&Math.abs(ep[e-1][0]-s)<Math.abs(ep[e][0]-s))e--;const[c,P]=ep[e];let h,g,cx=c;
    if(P){const t=Math.max(0,x-lead)/sr,k=Math.min(1,t/.045),fq=g0*Math.pow(f/g0,k)*(1+(t>.22?.011*Math.min(1,(t-.22)*5)*Math.sin(6.2832*5.6*t):0));h=sr/fq;g=Math.min(P,h*1.7)|0}else{h=sr*.005;g=h|0;cx=s|0}
    const am=P?Math.min(1.25,Math.sqrt(h/g)):1;for(let j=-g;j<g;j++){const y=(x|0)+j,z=cx+j;if(y>=0&&y<o.length&&z>=0&&z<a.length)o[y]+=a[z]*am*(.5+.5*Math.cos(3.14159*j/g))}x+=h}
  let m=0;for(const y of o)m=Math.max(m,Math.abs(y));const q=sr*.018|0,r=sr*.004|0;for(let j=0;j<o.length;j++)o[j]*=.85/(m||1)*Math.min(1,j/r,(o.length-j)/q);return{o,lead:lead/sr}}
const mots=new Map(),cache=new Map();let tour=0;
const prepare=async sy=>{const id=++tour;for(const s of sy){const k=s.m+'/'+s.n;if(mots.has(k))continue;let b=null;try{b=await voice.make(s.m)}catch{}if(b)try{mots.set(k,analyse(b,s.n))}catch{}if(id!==tour)return false}return true};
const rendu=(s,f,dur,de)=>{const w=mots.get(s.m+'/'+s.n);if(!w)return null;const k=[s.m,s.n,s.i,f.toFixed(1),dur.toFixed(3),(de||0).toFixed(1)].join();let r=cache.get(k);if(!r){const q=chante(w,s.i,f,dur,de),b=voice.ctx.createBuffer(1,q.o.length,w.sr);b.copyToChannel(q.o,0);r={b,lead:q.lead};if(cache.size>90)cache.delete(cache.keys().next().value);cache.set(k,r)}return r};
return{texte,propre,prepare,rendu,analyse,chante,pret:s=>mots.has(s.m+'/'+s.n)}})();
