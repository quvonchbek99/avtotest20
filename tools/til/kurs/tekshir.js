// berilgan til uchun barcha kurs matnini lugʻat orqali tekshirish
const fs=require('fs'),L=process.argv[2],R='/home/claude/avtotest20/';
const store={'at20.til':L};
global.window=global;global.localStorage={getItem:k=>store[k]||null,setItem(){}};
const el=()=>({setAttribute(){},appendChild(){},style:{},classList:{add(){},remove(){}}});
global.document={documentElement:{lang:'',setAttribute(){},classList:{add(){}}},readyState:'loading',addEventListener(){},createElement:el,head:el(),body:null,querySelectorAll:()=>[],querySelector:()=>null,write(){},currentScript:null};
global.location={search:'',href:'',pathname:'/'};Object.defineProperty(global,'navigator',{value:{language:'uz'},configurable:true});global.MutationObserver=function(){this.observe=()=>{}};
const run=f=>(0,eval)(fs.readFileSync(f,'utf8'));
try{run(R+'til/'+L+'.js')}catch(e){console.log(e.message)}
run(R+'til.js');run(R+'til/'+L+'-kurs.js');
run('/tmp/d/yhq_data_data.js');run('/tmp/d/avtotest_data_bank.js');
const t=AT20_TIL.t;console.log(AT20_TIL.lang,['0,5 BHM','3 – 5 BHM','10 BHM','5 / 10 BHM','125-modda · Qancha jarima?'].map(t));
const miss=[];const lat=s=>L==='en'?/[ʻʼ]|\b(va|uchun|bilan|emas|kerak|yoki)\b/.test(s):/[a-zʻʼ]{4}/.test(s)&&!/[а-я]/.test(s);
const c=(w,s)=>{if(!/^img\/|\.svg$/.test(s)&&typeof s==='string'&&s.trim()){const r=t(s);if(r===s?/[A-Za-z]{3}/.test(s):lat(r))miss.push(w+': '+s)}};
const B=window.BANK,qs=Array.isArray(B)?B:(B.q||B.questions||B.savollar||Object.values(B).find(Array.isArray));
console.log('savol',qs.length,Object.keys(qs[0]).join());
const walk=(w,o,skip)=>{if(typeof o==='string')c(w,o);else if(Array.isArray(o))o.forEach(x=>walk(w,x,skip));else if(o&&typeof o==='object')for(const k in o)if(!skip.includes(k))walk(w+'.'+k,o[k],skip)};
walk('q',qs,['id','img','t','topic','mavzu','src','cat','g','k','scene','sc','anim','kind','n','lvl','tag','tags','refs','ref','type','band','d','images']);
walk('app',{r:APPDATA.rules,s:APPDATA.signs,m:APPDATA.markings,f:APPDATA.fines},['id','img','n','nums','bhm','refs','k']);
console.log('tarjimasiz',miss.length);miss.slice(0,+process.argv[3]||40).forEach(m=>console.log(m.slice(0,200)));
const S=new Set;APPDATA.fines.forEach(f=>f.parts.forEach(p=>{if(p.bhm&&p.bhm.length)S.add(p.bhm.map(r=>r.map(x=>String(x).replace('.',',')).join(' – ')+' BHM').join(' / '))}));
console.log('BHM',[...S].filter(s=>t(s)===s));
