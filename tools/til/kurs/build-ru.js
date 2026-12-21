const fs=require('fs');global.window=global;require('/tmp/d/yhq_data_data.js');require('/tmp/d/avtotest_data_bank.js');const D=APPDATA;
const map=JSON.parse(fs.readFileSync('ru2.json')),Q=require('./qol.js');Object.assign(map,Q.m);
const all=new Set;(function w(o){if(typeof o=='string')all.add(o);else if(o&&typeof o=='object')Object.values(o).forEach(w)})({...D,meta:0});
for(const t of all)if(!map[t]){const b=t.replace(/[;.]$/,'');if(map[b])map[t]=map[b]+t.slice(b.length);else for(const p in Q.p)if(t.startsWith(p))map[t]=Q.p[p]}
const miss=[...all].filter(x=>/[a-zʻʼ]{3}/.test(x)&&!/\.svg|\.jpg|lex\.uz|^\d{4}-/.test(x)&&!map[x]&&/[A-Za-z]{3}/.test(x));
// il4 jadval
const T4={'QURUQ MODDALAR QOʻLLANSIN, SUV QOʻLLANMASIN!':'ПРИМЕНЯТЬ СУХИЕ ВЕЩЕСТВА, ВОДУ НЕ ПРИМЕНЯТЬ!','KICHIK SUV OQIMLARI QOʻLLANSIN!':'ПРИМЕНЯТЬ ВОДЯНЫЕ СТРУИ!','SOCHMA SUV YOKI INGICHKA OQIM QOʻLLANSIN!':'ПРИМЕНЯТЬ РАСПЫЛЕННУЮ ВОДУ ИЛИ ТОНКИЕ СТРУИ!','KOʻPIK QOʻLLANSIN!':'ПРИМЕНЯТЬ ПЕНУ!','OQOVA SUVGA MODDALAR TUSHISHINING OLDI OLINSIN!':'ПРЕДОТВРАТИТЬ ПОПАДАНИЕ ВЕЩЕСТВ В СТОЧНЫЕ ВОДЫ!','NAFAS OLISH APPARATI VA HIMOYALOVCHI QOʻLQOPLAR QOʻLLANSIN!':'ДЫХАТЕЛЬНЫЙ АППАРАТ И ЗАЩИТНЫЕ ПЕРЧАТКИ!','AVTOTRANSPORT VOSITALARINING BELGILARI':'ОБОЗНАЧЕНИЕ АВТОТРАНСПОРТНЫХ СРЕДСТВ'};Object.assign(map,T4);
// belgi nomi
const byId={};D.signs.groups.forEach(g=>g.items.forEach(i=>i.nums.concat(i.id).forEach(n=>byId[n]=i)));
const nmiss=new Set,name=n=>{if(map[n])return map[n];const m=n.match(/^(.*?) \(([^()]*)\)$/);if(m&&map[m[1]]&&Q.var_[m[2]])return map[m[1]]+' ('+Q.var_[m[2]]+')';nmiss.add(n);return null};
const BH={'BHMning bir baravari miqdorida jarima':'штраф в размере 1 БРВ'};
const num={'bir':1,'ikki':2,'uch':3,'besh':5,'yetti':7,'toʻqqiz':9,'oʻn':10,'oʻn besh':15,'yigirma':20,'oʻttiz':30,'qirq':40,'ellik':50};
const jaz=o=>{let m;const n=x=>num[x];
 if(m=o.match(/^BHMning ([^\s]+(?: besh)?) baravari miqdorida jarima$/)){if(n(m[1]))return 'штраф в размере '+n(m[1])+' БРВ'}
 const X={'BHMning ikkidan bir baravari miqdorida jarima':'штраф в размере 1/2 БРВ','BHMning ikkidan bir qismi miqdorida jarima':'штраф в размере 1/2 БРВ','BHMning ikkidan bir qismidan bir baravarigacha miqdorda jarima':'штраф от 1/2 до 1 БРВ','BHMning bir baravaridan uch baravarigacha miqdorda jarima':'штраф от 1 до 3 БРВ',
 'maʼmuriy ogohlantirishga yoki BHMning ikkidan bir qismi miqdorida jarima':'административное предупреждение или штраф в размере 1/2 БРВ',
 'ana shu moddalar va ashyolarni haqini toʻlash sharti bilan olib qoʻyib yoki olib qoʻymay yoxud musodara qilib yoki musodara qilmay, BHMning bir baravaridan ikki baravarigacha miqdorda jarima':'штраф от 1 до 2 БРВ с возмездным изъятием или без изъятия либо с конфискацией или без конфискации этих веществ и предметов',
 'fuqarolarga BHMning bir baravari, mansabdor shaxslarga esa — ikki baravari miqdorida jarima':'штраф: гражданам — 1 БРВ, должностным лицам — 2 БРВ','fuqarolarga BHMning ikki baravari, mansabdor shaxslarga esa uch baravari miqdorida jarima':'штраф: гражданам — 2 БРВ, должностным лицам — 3 БРВ','fuqarolarga BHMning besh baravari miqdorida, mansabdor shaxslarga esa oʻn baravari miqdorida jarima':'штраф: гражданам — 5 БРВ, должностным лицам — 10 БРВ',
 'ana shu qurilmalarni musodara qilib, fuqarolarga BHMning bir baravaridan uch baravarigacha, mansabdor shaxslarga esa — uch baravaridan besh baravarigacha miqdorda jarima':'штраф с конфискацией этих устройств: гражданам — от 1 до 3 БРВ, должностным лицам — от 3 до 5 БРВ',
 'transport vositalarini boshqarish huquqidan uch yil muddatga mahrum qilib, BHMning qirq baravari miqdorida jarima':'штраф в размере 40 БРВ с лишением права управления транспортными средствами на 3 года','transport vositalarini boshqarish huquqidan uch yil muddatga mahrum qilib, BHMning oʻttiz baravari miqdorida jarima':'штраф в размере 30 БРВ с лишением права управления транспортными средствами на 3 года','transport vositalarini boshqarish huquqidan ikki yildan uch yilgacha muddatga mahrum qilib, BHMning oʻttiz baravari miqdorida jarima':'штраф в размере 30 БРВ с лишением права управления транспортными средствами на срок от 2 до 3 лет',
 'BHMning oʻttiz baravari miqdorida jarima solishga yoki transport vositalarini boshqarish huquqidan uch yil muddatga mahrum etishga yoxud oʻn besh sutkagacha muddatga maʼmuriy':'штраф в размере 30 БРВ, или лишение права управления на 3 года, или административный арест до 15 суток'};if(X[o])return X[o];
 if(m=o.match(/^maʼmuriy ogohlantirishga yoki BHMning (\S+) baravari miqdorida jarima$/))if(n(m[1]))return 'административное предупреждение или штраф в размере '+n(m[1])+' БРВ';return null};
const qm=new Set;let done=0;const QD={};
const trunc=(uz,ru)=>/…$/.test(uz)&&ru.length>uz.length*1.25?ru.slice(0,Math.round(uz.length*1.2)).replace(/\s+\S*$/,'')+'…':ru;
const offs={};D.fines.forEach(f=>f.parts.forEach(p=>offs[p.off]=map[p.off]));
for(const q of BANK.q.filter(q=>q.sn||q.mn||q.art)){const r={};let ok=true;const set=(k,v)=>{if(v)r[k]=v;else{ok=false;qm.add(q.id+' :: '+k.slice(0,160))}};
 if(q.sn){const m=q.q.match(/^«(.*)» belgisini toping$/);const N=m?name(m[1]):null;set(q.q,m?(N&&'Найдите знак «'+N+'»'):map[q.q]);
  if(q.k!='img4')q.o.forEach(o=>set(o,name(o)));
  const e=q.e.match(/^([\d.]+) — «(.*?)»\.(?:\s(.*))?$/s);const it=byId[q.sn];if(e&&it){const en=name(e[2]);let d='';if(e[3]){const u=it.d.join(' '),R=it.d.map(x=>map[x]).join(' ');d=u.startsWith(e[3].replace(/…$/,'').trim())?trunc(e[3],R):(map[e[3]]||null)}set(q.e,en&&d!==null?e[1]+' — «'+en+'».'+(d?' '+d:''):null)}else set(q.e,null)}
 else if(q.mn){const m=q.q.match(/^Qaysi rasmda «(.*)» koʻrsatilgan\?$/);set(q.q,m?(map[m[1]]&&'На каком рисунке показана разметка: «'+map[m[1]]+'»?'):map[q.q]);if(q.k!='img4')q.o.forEach(o=>set(o,map[o]));
  const e=q.e.match(/^([\d.]+) chizigʻi: (.*)$/s);let v=null;if(e){v=map[e[2]];if(!v){const k=Object.keys(map).find(k=>k.startsWith(e[2].replace(/…$/,'').trim()));v=k&&trunc(e[2],map[k])}}set(q.e,v&&'Разметка '+e[1]+': '+v)}
 else{const m=q.q.match(/^(.*) — qanday jazo nazarda tutilgan\?$/s);let o=m&&map[m[1]];if(m&&!o){const k=Object.keys(offs).find(k=>k.startsWith(m[1].replace(/…$/,'').trim()));o=k&&trunc(m[1],offs[k])}set(q.q,o&&o+' — какое наказание предусмотрено?');q.o.forEach(x=>set(x,jaz(x)));const e=q.e.match(/kodeks, (.*)-modda\.$/);set(q.e,e&&'Кодекс об административной ответственности, статья '+e[1]+'.')}
 if(ok)done++;Object.assign(QD,r)}
console.log('savol toʻliq',done,'xato',qm.size,'nom yoq',nmiss.size,'APPDATA qoldi',miss.length);
[...qm].slice(0,40).forEach(x=>console.log(' q',x));[...nmiss].forEach(x=>console.log(' n',x));miss.filter(x=>!map[x]).forEach(x=>console.log(' a',x.slice(0,150)));
// atamalar bo'laklari
const tkey=t=>t.replace(/\s*\(bundan buyon[^)]*\)\s*$/,'');let on=false;D.rules[0].p.forEach(p=>{if(p.n)on=p.n=='6';const i=p.t.indexOf(' — ');if(on&&!p.n&&i>0&&i<120&&/^[a-zʻʼ‘’'-]/.test(p.t)){const r=map[p.t],j=r.indexOf(' — ');if(j<0)return console.log('atama?',p.t.slice(0,60));const a=tkey(p.t.slice(0,i)),b=r.slice(0,j);QD[a]=b;QD[a.toUpperCase()]=b.toUpperCase();QD[p.t.slice(i+3)]=r.slice(j+3)}});
D.fines.forEach(f=>{QD['MJtK '+f.n+'-modda']='КоАО, статья '+f.n});
const out={};const nk=s=>s.replace(/[ʻʼ‘’`']/g,"'").replace(/\s+/g,' ').trim();for(const o of[map,QD])for(const k in o)if(o[k]&&o[k]!='?')out[nk(k)]=o[k].trim();
fs.writeFileSync('ru-kurs.json',JSON.stringify(out));console.log('kalit',Object.keys(out).length,'bayt',Buffer.byteLength(JSON.stringify(out)));
