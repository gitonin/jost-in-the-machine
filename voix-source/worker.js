const m=require('./mespeak-src/index.js');m.loadConfig(require('./mespeak-src/mespeak_config.json'));for(const v of[require('./fr.json'),require('./en.json'),require('./zh.json')])m.loadVoice(v);
const V={fr:['fr',158],en:['en/en',160],zh:['zh',140]};
const say=(t,l)=>{const[v,s]=V[l]||V.fr;return m.speak(t,{voice:v,variant:'m6',pitch:58,speed:s,wordgap:0,amplitude:100,rawdata:'ArrayBuffer'})};
if(typeof self!=='undefined'&&self.postMessage)self.onmessage=e=>{let w=null;try{w=say(e.data.t,e.data.l)}catch(x){}self.postMessage({id:e.data.id,w},w instanceof ArrayBuffer?[w]:[])};
else module.exports=say;
