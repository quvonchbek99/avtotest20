const fs=require('fs');global.window=global;require('/tmp/d/yhq_data_data.js');require('/tmp/d/avtotest_data_bank.js');const D=APPDATA;
const P=fs.readFileSync('lex_ru.p.txt','utf8').split('\n').map(x=>x.replace(/\s+([,.;:])/g,'$1'));
const map=JSON.parse(fs.readFileSync('ru-rules.json'));
const key=n=>String(n).replace(/[\^{}]/g,m=>m=='^'?'-':'');
// 6,8,43,92,169,174
const s=27,e=733,ru={};let cur=null,last=0;
for(const x of P.slice(s,e)){if(/^Глава \d+/.test(x)){cur=null;continue}const m=x.match(/^(\d+(?:\s?[-‑]\s?\d+|\s\d)?)\s?\.\s*(.*)$/);
 if(m){const n=parseInt(m[1]);if(n>=last&&n<=last+2){cur=m[1].replace(/\s?[-‑]\s?|\s/,'-');last=n;ru[cur]=[m[2]];continue}}if(cur)ru[cur].push(x)}
const U=n=>{for(const r of D.rules){const o=[];let on=false;for(const p of r.p){if(p.n)on=key(p.n)==n;if(on)o.push(p.t)}if(o.length)return o}};
const put=(n,pairs)=>{const u=U(n);pairs.forEach(([i,j])=>{map[u[i]]=typeof j=='number'?ru[n][j]:j})};
const rg=(a,b,d)=>Array.from({length:b-a+1},(_,i)=>[a+i,a+i+d]);
put('6',[...rg(0,32,0),...rg(34,76,-1),...rg(78,86,-2),
 [33,'маломерные мототранспортные средства — транспортные средства с двигателем внутреннего сгорания рабочим объемом до 25 см^{3} и максимальной конструктивной скоростью не более 25 км/ч или с номинальной мощностью до 0,25 кВт;'],
 ]);
put('8',[[0,0],[1,'«A1» — мопеды и скутеры, а также маломерные мототранспортные средства с максимальной конструктивной скоростью не более 25 км/ч, с двигателем внутреннего сгорания рабочим объемом до 25 см^{3} или номинальной мощностью до 0,25 кВт (за исключением индивидуальных средств передвижения);'],[2,'«A» — мотоциклы, электромотоциклы;'],...rg(3,10,-1)]);
const k43=ru['43'][0].split('В случае если');put('43',[[0,k43[0].trim()],[1,'В случае если'+k43[1]],[2,1]]);
put('92',[...rg(0,4,0),[5,'стоянка или оставление грузовых автомобилей в ночное время на краю дороги в положении, создающем опасность для других участников дорожного движения;'],[6,5]]);
const k169=ru['169'][0].split('При взаимном');put('169',[[0,k169[0].trim()],[1,'При взаимном'+k169[1]]]);
put('174',[[0,0],[1,1],[2,'Перевозчик обязан застраховать свою гражданскую ответственность за вред, причиненный жизни, здоровью и (или) имуществу пассажиров.']]);
if(process.argv[2]=='6'){const u=U('6');for(const i of [33,77])console.log(u[i]);for(const i of [32,34,48,49,57,63,72,76,78,86])console.log(u[i].slice(0,50),'=>',(map[u[i]]||'').slice(0,50))}
// boblar
const ch=P.filter((x,i)=>i>=27&&i<733&&/^Глава/.test(x)).map(x=>x.replace(/^Глава [\d ]+\.?\s*/,''));console.log('boblar',ch.length,D.rules.length);
if(ch.length==D.rules.length)D.rules.forEach((r,i)=>map[r.title]=ch[i]);
// raqam tekshiruvi
const num=t=>[...new Set((t.replace(/(\d) (?=\d{3})/g,'$1').match(/\d+(?:[.,]\d+)*/g)||[]).map(x=>x.replace(/[.,]$/,'')))].sort().join(' ');
let mm=[];for(const k in map)if(num(k)!=num(map[k]))mm.push([k,map[k]]);
console.log('raqam farqi',mm.length);if(process.argv[2]=='n')mm.forEach(([a,b])=>console.log('U '+a+'\nR '+b+'\n'));
fs.writeFileSync('ru1.json',JSON.stringify(map,null,1));
