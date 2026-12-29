const m=require('./mespeak-src/index.js');m.loadConfig(require('./mespeak-src/mespeak_config.json'));m.loadVoice(require('./fr.json'));m.loadVoice(require('./en.json'));
const say=t=>m.speak(t,{voice:'fr',variant:'m6',pitch:58,speed:158,wordgap:0,amplitude:100,rawdata:'ArrayBuffer'});
if(typeof self!=='undefined'&&self.postMessage)self.onmessage=e=>{let w=null;try{w=say(e.data.t)}catch(x){}self.postMessage({id:e.data.id,w},w instanceof ArrayBuffer?[w]:[])};
else module.exports=say;
