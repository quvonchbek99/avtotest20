/* OVOZ SIFATI VA SHOVQIN KAMAYTIRISH
   rejimlar: std — brauzer filtrlari; kuchli — + past chastota filtri, shovqin darvozasi, kompressor; musiqa — filtrsiz, stereo, yuqori bitreyt */
const AMODES={std:'Oddiy (tavsiya)',kuchli:'Kuchli shovqin kamaytirish',musiqa:'Musiqa / asbob (filtrsiz)'};
const amode=()=>AMODES[lsg('amode','std')]?lsg('amode','std'):'std',abr=()=>+lsg('abr','0')||({std:32,kuchli:32,musiqa:128})[amode()];
window.OPUSX=()=>{const m=amode(),b=abr()*1e3;return m==='musiqa'?`stereo=1;sprop-stereo=1;maxaveragebitrate=${b}`:`usedtx=1;maxaveragebitrate=${b}`};
micC=()=>{const m=amode(),f=m!=='musiqa',d=lsg('mic','')?{deviceId:{ideal:lsg('mic','')}}:{};return{echoCancellation:f,noiseSuppression:f,autoGainControl:f,...(m==='kuchli'?{voiceIsolation:true}:{}),...(m==='musiqa'?{channelCount:{ideal:2},sampleRate:{ideal:48000}}:{channelCount:{ideal:1}}),...d}};
const GATE=`class G extends AudioWorkletProcessor{constructor(){super();this.e=0;this.g=1;this.h=0;this.nf=-60;this.port.onmessage=m=>this.thr=m.data;this.thr=0}
process(i,o){const x=i[0],y=o[0];if(!x||!x[0])return true;let s=0;for(const c of x)for(let k=0;k<c.length;k++)s+=c[k]*c[k];const db=10*Math.log10(s/(x.length*x[0].length)+1e-12);
if(db<this.nf+6)this.nf+=(db-this.nf)*0.02;else this.nf+=0.002;this.nf=Math.max(-90,Math.min(-30,this.nf));const th=this.thr||this.nf+10;
if(db>th)this.h=sampleRate*0.3;else this.h=Math.max(0,this.h-x[0].length);const want=this.h>0?1:0.08;
for(let c=0;c<y.length;c++){const a=x[c]||x[0],b=y[c];let g=this.g;for(let k=0;k<b.length;k++){g+=(want-g)*(want>g?0.02:0.0008);b[k]=a[k]*g}if(c===y.length-1)this.g=g}
this.port.postMessage?.call&&(currentFrame%9600<128)&&this.port.postMessage({db,nf:this.nf,open:this.h>0});return true}}registerProcessor('kd-gate',G)`;
let AU=null,AUlvl={db:-90,open:false};
async function chain(raw){const m=amode();if(m!=='kuchli')return raw;
 try{AU=AU||new AudioContext({latencyHint:'interactive'});if(AU.state!=='running')AU.resume().catch(()=>{});
  if(!AU.kdGate){await AU.audioWorklet.addModule(URL.createObjectURL(new Blob([GATE],{type:'text/javascript'})));AU.kdGate=1}
  const src=AU.createMediaStreamSource(new MediaStream([raw])),hp=AU.createBiquadFilter(),lp=AU.createBiquadFilter(),pk=AU.createBiquadFilter(),gate=new AudioWorkletNode(AU,'kd-gate'),cmp=AU.createDynamicsCompressor(),out=AU.createGain(),dst=AU.createMediaStreamDestination();
  hp.type='highpass';hp.frequency.value=110;hp.Q.value=.7;lp.type='lowpass';lp.frequency.value=9000;pk.type='peaking';pk.frequency.value=2800;pk.gain.value=3;pk.Q.value=1;
  cmp.threshold.value=-26;cmp.knee.value=12;cmp.ratio.value=4;cmp.attack.value=.004;cmp.release.value=.2;out.gain.value=1.25;
  gate.port.onmessage=e=>{AUlvl=e.data};const thr=+lsg('athr','0');if(thr)gate.port.postMessage(thr);
  src.connect(hp).connect(lp).connect(pk).connect(gate).connect(cmp).connect(out).connect(dst);
  const t=dst.stream.getAudioTracks()[0],st=t.stop.bind(t);t.stop=()=>{st();raw.stop();try{src.disconnect();gate.disconnect()}catch{}};t.kdRaw=raw;t.kdGate=gate;return t}
 catch(e){console.warn('gate',e);return raw}}
getMic=async()=>{if(locMic)return locMic;if(!navigator.mediaDevices)throw Error('https kerak');const raw=(await navigator.mediaDevices.getUserMedia({audio:micC()})).getAudioTracks()[0];try{raw.contentHint=amode()==='musiqa'?'music':'speech'}catch{}return locMic=await chain(raw)};
async function reMic(){const w=micOn;const t=locMic;locMic=null;t?.stop();if(w)await setMic(true);for(const p of Net.P?.values?.()||[])setAbr(p.call);setAbr(Net.main)}
function setAbr(c){const s=c?.peerConnection?.getSenders().find(x=>x.track?.kind==='audio');if(!s)return;try{const p=s.getParameters();if(!p.encodings?.length)return;p.encodings[0].maxBitrate=abr()*1e3;p.encodings[0].priority='high';p.encodings[0].networkPriority='high';s.setParameters(p).catch(()=>{})}catch{}}
setInterval(()=>{for(const p of Net.P?.values?.()||[])setAbr(p.call);setAbr(Net.main)},15e3);
window.audioUI=()=>{const lv=h('div',{class:'alv','aria-hidden':'true'},h('i',{})),info=h('p',{class:'mut',id:'ainfo'});
 const tick=()=>{if(!lv.isConnected)return;const t=locMic;let db=-90,open=null;if(t?.kdGate){db=AUlvl.db;open=AUlvl.open}else if(t){try{AU=AU||new AudioContext();if(!lv.an||lv.tr!==t){lv.an=AU.createAnalyser();lv.an.fftSize=512;AU.createMediaStreamSource(new MediaStream([t])).connect(lv.an);lv.tr=t}const a=new Float32Array(512);lv.an.getFloatTimeDomainData(a);db=10*Math.log10(a.reduce((s,v)=>s+v*v,0)/512+1e-12)}catch{}}
  lv.firstChild.style.width=Math.max(0,Math.min(100,(db+70)*1.6))+'%';lv.classList.toggle('shut',open===false);info.textContent=!t?'Mikrofon o‘chiq — sinash uchun yoqing.':open===false?'Shovqin to‘silmoqda (siz gapirmayapsiz).':open?'Ovozingiz uzatilmoqda.':'';requestAnimationFrame(tick)};setTimeout(tick,50);
 return h('div',{class:'abox'},h('label',{class:'f'},'Ovoz rejimi'),h('select',{class:'in',id:'amode',onchange:async e=>{lss('amode',e.target.value);lss('abr','');await reMic();toast('Ovoz rejimi: '+AMODES[amode()])}},Object.entries(AMODES).map(([v,n])=>h('option',{value:v,selected:v===amode()},n))),
  h('p',{class:'mut'},'«Kuchli» — ko‘cha, fen, klaviatura, odamlar shovqinini kesadi, siz gapirmaganda mikrofon jim turadi. «Musiqa» — garmoshka, qo‘shiq uchun: filtrsiz va stereo.'),
  h('label',{class:'f'},'Ovoz sifati (bitreyt)'),h('select',{class:'in',id:'abr',onchange:async e=>{lss('abr',e.target.value);await reMic()}},[['0','Avtomatik'],['16','Tejamkor — 16 kbit/s'],['32','Yaxshi — 32 kbit/s'],['64','Yuqori — 64 kbit/s'],['128','Studiya — 128 kbit/s']].map(([v,n])=>h('option',{value:v,selected:v===lsg('abr','0')},n))),
  amode()==='kuchli'?[h('label',{class:'f'},'Shovqin chegarasi'),h('select',{class:'in',id:'athr',onchange:async e=>{lss('athr',e.target.value);await reMic()}},[['0','Avtomatik (xonaga moslashadi)'],['-55','Past — tinch xona'],['-45','O‘rta'],['-35','Yuqori — juda shovqinli joy']].map(([v,n])=>h('option',{value:v,selected:v===lsg('athr','0')},n)))]:'',
  h('label',{class:'f'},'Mikrofon darajasi'),lv,info)};
(()=>{const s=document.createElement('style');s.textContent='.alv{height:12px;border-radius:8px;background:#e6ebf3;overflow:hidden}.alv i{display:block;height:100%;width:0;background:#1f9d55;transition:width .08s}.alv.shut i{background:#9aa5b8}.abox{border-top:1px solid #e6ebf3;margin-top:10px;padding-top:6px}';document.head.append(s)})();
const _smA=setMic;setMic=async on=>{await _smA(on);setTimeout(()=>{for(const p of Net.P?.values?.()||[])setAbr(p.call);setAbr(Net.main)},600)};
['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,()=>{if(AU&&AU.state!=='running')AU.resume().catch(()=>{})},{capture:true,passive:true}));
