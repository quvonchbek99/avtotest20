// izoh -> rasmiy ruscha band
const fs=require('fs');global.window=global;require('/tmp/d/yhq_data_data.js');require('/tmp/d/avtotest_data_bank.js');
const out=JSON.parse(fs.readFileSync('ru-kurs.json'));const nk=s=>s.replace(/[ʻʼ‘’`']/g,"'").replace(/\s+/g,' ').trim();
const B={};let c;APPDATA.rules.forEach(r=>r.p.forEach(p=>{if(p.n){c=p.n.replace(/[\^{}]/g,m=>m=='^'?'-':'');B[c]=[]}B[c].push(nk(p.t))}));
const tok=s=>new Set((s.toLowerCase().match(/[a-z']{3,}|\d+(?:[.,]\d+)*/g)||[]).map(x=>/\d/.test(x)?x:x.slice(0,5)));
const E={},low=[];
for(const q of BANK.q){if(q.sn||q.mn||q.art)continue;const e=nk(q.e);if(out[e]||E[e])continue;const m=e.match(/^(?:Qoidalarning )?(\d+(?:\^\{?\d+\}?)?)-band(?:iga ko'ra)?:? (.*)$/);let best=null;
 if(m){const n=m[1].replace(/\^\{?(\d+)\}?/,'-$1');const T=tok(m[2]+' '+nk(q.o[q.a]||''));const ps=B[n]||[];ps.forEach((p,i)=>{const P=tok(p);let k=0;T.forEach(x=>P.has(x)&&k++);const T1=tok(m[2]);let k1=0;T1.forEach(x=>P.has(x)&&k1++);const s=k1/T1.size;const s2=2*k1/(T1.size+Math.min(P.size,T1.size*2));if(!best||s2>best.s2)best={s,s2,p,i,n,head:ps[0],hn:ps.length}});
  if(best){let r=out[best.p];if(best.i>0&&/[:]$/.test(best.head)&&n!='6'&&!/^[А-Я]/.test(r))r=out[best.head]+' '+r;best.r='Пункт '+m[1].replace(/\^\{?(\d+)\}?/,'^{$1}')+': '+r.replace(/;$/,'.')}}
 if(best&&best.s>=.62&&best.r.length<650)E[e]=best.r;else low.push([q.id,e,best&&best.s.toFixed(2),best&&best.r.length])}
fs.writeFileSync('ru-expl.json',JSON.stringify(E,null,1));console.log('avto',Object.keys(E).length,'qolda',low.length,low.reduce((a,x)=>a+x[1].length,0));
if(process.argv[2]){Object.entries(E).filter((_,i)=>i%23==0).forEach(x=>console.log(x[0].slice(0,220),'\n  =>',x[1].slice(0,300)))}
