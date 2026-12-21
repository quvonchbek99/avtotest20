const fs=require('fs');global.window=global;require('/tmp/d/yhq_data_data.js');require('/tmp/d/avtotest_data_bank.js');const D=APPDATA;
const map=JSON.parse(fs.readFileSync('ru1.json'));
map['oʻt oʻchirgich — oʻt oʻchirish vositasini chiqarish hisobiga yongin manbasini oʻchirish uchun moʻljallangan, qoʻlda yongʻin oʻchogʻiga yetkaziladigan va ishga tushiriladigan, olib yuriladigan yoki koʻchma harakatlanuvchi qurilma, shu jumladan, oʻt oʻchirish aerozoli generatori;']='огнетушитель — переносное или передвижное устройство, предназначенное для тушения очага пожара за счет выпуска огнетушащего вещества, вручную доставляемое к очагу пожара и приводимое в действие, в том числе генератор огнетушащего аэрозоля;';
for(const k in map)if(/^sochiluvchan \(qadoq/.test(k))map[k]=map[k].replace(/;$/,'.')+' При этом тент должен перекрывать борт с каждой стороны не менее чем на 200±50 мм и крепиться фиксирующими приспособлениями;';
const P=fs.readFileSync('lex_ru.p.txt','utf8').split('\n').map(x=>x.replace(/\s+([,.;:])/g,'$1'));
const seg=(a,b)=>P.slice(P.findIndex(x=>x.startsWith(a)),b?P.findIndex(x=>x.startsWith(b)):undefined);
const A1=P.slice(733,1065),A2=P.slice(1065,1129),A3=P.slice(1129,1247),A4=P.slice(1247,1273);
// belgilar
const S={};let cur=null;
const NN=/^((?:\d+\.\d+(?:\.\d+)*)(?:\s?[,—–-]\s?\d+\.\d+(?:\.\d+)*)*)\.?\s*«([^»]+(?:«[^»]*»[^»]*)?)»\.?\s*(.*)$/;
for(const x of A1){const m=x.match(NN);if(m){cur=m[1].split(/[\s,—–-]+/)[0].replace(/\.$/,'');S[cur]={name:m[2],d:m[3]?[m[3]]:[]}}else if(cur)S[cur].d.push(x)}
let ok=0,b=[];const items=[];D.signs.groups.forEach(g=>{map[g.title]={1:'Предупреждающие знаки',2:'Знаки приоритета',3:'Запрещающие знаки',4:'Предписывающие знаки',5:'Информационно-указательные знаки',6:'Знаки сервиса',7:'Знаки дополнительной информации'}[g.n];items.push(...g.items)});
for(const it of items){const q=S[it.id]||S[it.nums[0]];if(!q){b.push([it.id,it.name,it.d]);continue}
 map[it.name]=q.name;const d=[...q.d];if(it.d.length==d.length)it.d.forEach((t,i)=>map[t]=d[i]);else if(it.d.length)b.push([it.id,'D',it.d,d]);ok++}
console.log('belgi',ok,'/',items.length,'muammo',b.length,'ru',Object.keys(S).length);
if(process.argv[2]=='s'){b.forEach(x=>console.log(JSON.stringify(x)));D.signs.groups.forEach(g=>console.log(g.n,JSON.stringify(g.intro)));console.log(JSON.stringify(D.signs.extra).slice(0,3500));}
if(process.argv[2]=='m'){console.log(A2.join('\n'));console.log(JSON.stringify(D.markings))}
// 3-ilova
const T3=A3.filter(x=>/^\d+(\.\d+)*\.?\s/.test(x)).map(x=>x.replace(/^(\d+(?:\.\d+)*)\.?\s+/,'$1|').split('|'));
const M3={};T3.forEach(([n,...t])=>M3[n]=t.join('|'));let miss=[];
D.il3.items.forEach(it=>{if(it.h){const n=(it.h.match(/^\d+/)||[])[0];if(M3[n])map[it.h]=n+'. '+M3[n];else miss.push(it)}else if(it.n&&M3[it.n])map[it.t]=M3[it.n];else miss.push(it)});
console.log('il3',D.il3.items.length,'topilmadi',miss.length,JSON.stringify(miss).slice(0,1500));
if(process.argv[2]=='4'){console.log(A4.join('\n'));console.log(JSON.stringify(D.il4));A3.filter(x=>!/^\d+(\.\d+)*\.?\s/.test(x)).forEach(x=>console.log('A3 ',x))}
fs.writeFileSync('ru2.json',JSON.stringify(map,null,1));
// qolgan matnlar
global.document={};const w=t=>t.split(/\s+/).length;
// --- chiziqlar
const A2b=A2.slice(1);const L={};let half=1;const intro=[],outro={1:[],2:[]};
for(const x of A2b){if(/^2\. Вертикал/.test(x)){half=2;continue}if(/^1\. Горизонт/.test(x))continue;
 const m=x.match(/^([12]\.\d+(?:\.\d+)*)(?:\s?—\s?[12]\.\d+(?:\.\d+)*)?\s*((?:\([^)]*\))?)\s*(?:—|:)?\s*(.*)$/);
 if(m&&m[1][0]==half)L[m[1]]={note:m[2].replace(/^\(|\)$/g,''),t:m[3]};else outro[half].push(x)}
const mb=[];D.markings.groups.forEach((g,gi)=>{map[g.title]=gi?'Вертикальная разметка':'Горизонтальная разметка';
 g.items.forEach(it=>{const q=L[it.id]||L[it.nums[0]];if(!q)return mb.push(it);let t=q.t;const mm=t.match(/^\(([^)]*)\)\s*—\s*(.*)$/);if(mm){q.note=mm[1];t=mm[2]}map[it.t]=t;if(it.note)map[it.note]=q.note||'?';if(it.note&&!q.note)mb.push([it.note,it.id])});
 const all=[...g.intro,...(g.outro||[])];if(all.length==outro[gi+1].length)all.forEach((t,i)=>map[t]=outro[gi+1][i]);else mb.push(['io',gi,all.length,outro[gi+1].length,all,outro[gi+1]])});
console.log('chiziq muammo',mb.length);if(process.argv[2]=='mm')console.log(JSON.stringify(mb,null,1));
// --- belgi guruh kirishlari
const gi={1:'Предупреждающие знаки инф',2:'Знаки приоритета у',3:'Запрещающие знаки вв',4:'Предписывающие знаки в',5:'Информационно-указательные знаки в',6:'Знаки сервиса инф',7:'Знаки дополнительной информации '};
const Pq=A1.filter(x=>x.length>60);D.signs.groups.forEach(g=>{const r=Pq.find(x=>x.startsWith(gi[g.n]));if(r)map[g.intro[0]]=r;else console.log('kirish yoq',g.n)});
if(process.argv[2]=='s2'){A1.forEach((x,i)=>{if(!NN.test(x))console.log(i,x)});b.forEach(x=>console.log('U',x[0],JSON.stringify(x[2]&&Array.isArray(x[2])?x[2]:x[1])));console.log(JSON.stringify(D.signs.extra.map(e=>[e.title,e.p])))}
// --- il3 raqamsizlar
const seq=[];{let c='';for(const x of A3.slice(2)){const m=x.match(/^(\d+(?:\.\d+)*)\.?\s+(.*)/);if(m)c=m[1];else(seq[c]=seq[c]||[]).push(x)}}
{let c='',k=0;const un={};for(const it of D.il3.items){if(it.h){c=(it.h.match(/^\d+/)||[''])[0]}else if(it.n)c=it.n;else(un[c]=un[c]||[]).push(it)}
 const bad3=[];for(const c in un){const u=un[c].filter(x=>!x.table),r=(seq[c]||[]).filter(x=>!/^Категория транспортного средства Допуст/.test(x));if(u.length==r.length)u.forEach((x,i)=>map[x.t||x.note||x.h]=r[i].replace(/^Примечание\./,'Примечание:'));else bad3.push([c,u.length,r.length,u,r])}
 console.log('il3 muammo',bad3.length);if(process.argv[2]=='i3')console.log(JSON.stringify(bad3,null,1))}
map[D.il3.title]='Условия, при которых запрещается эксплуатация транспортных средств';map[D.il4.title]='Знаки опасности';
{const g=A4.slice(2,20);D.il4.grid.forEach((x,i)=>map[x.t]=g[i]);if(process.argv[2]=='i4')D.il4.grid.forEach((x,i)=>console.log(x.t,'=>',g[i]))}
// --- jarimalar
{const mj=fs.readFileSync('mjk.txt','utf8').split('\n').map(x=>x.split('\t')[1]).slice(3400);const art={};let c=null;
 for(const x of mj){const m=x.match(/^Статья (\d+)\s*(?:\^\{(\d+)\.?\})?\s*\.?\s*(.*)$/);if(m){c=m[2]?m[1]+'^{'+m[2]+'}':m[1];if(!art[c])art[c]={t:m[3],p:[]};else c=null;continue}
  if(/^Глава/.test(x)){c=null;continue}if(c&&!/^(Неофициальный|См\.|LexUZ|Комментарий|\()/i.test(x))art[c].p.push(x)}
 const jb=[];D.fines.forEach(f=>{const a=art[f.n];if(!a)return jb.push([f.n]);map[f.title]=a.t;
  const off=a.p.filter(x=>/[,—-]\s*$/.test(x)),sa=a.p.filter(x=>/^влеч/.test(x));
  if(off.length==f.parts.length&&sa.length==f.parts.length){f.parts.forEach((p,i)=>{map[p.off]=off[i].replace(/\s*[,—-]+\s*$/,'');map[p.sanc]=map[p.sanc]&&map[p.sanc]!=sa[i]?map[p.sanc]:sa[i]});}else jb.push([f.n,f.parts.length,off.length,sa.length,f.parts.map(p=>[p.off,p.sanc]),a.p]);
  (f.notes||[]).forEach((n,i)=>{const r=a.p.filter(x=>!/[,—-]\s*$/.test(x)&&!/^влеч/.test(x));if(r.length)map[n]=r[r.length-1];else jb.push([f.n,'izoh'])})});
 console.log('jarima muammo',jb.length,jb.map(x=>x.slice(0,4).join('/')).join(' '));if(process.argv[2]=='j')console.log(JSON.stringify(jb,null,1).slice(0,15000));
 if(process.argv[2]=='js'){const s=new Set;D.fines.forEach(f=>f.parts.forEach(p=>s.add(p.sanc+' => '+map[p.sanc])));console.log([...s].join('\n'))}}
fs.writeFileSync('ru2.json',JSON.stringify(map,null,1));
{const ID={};items.forEach(it=>ID[it.id]=it);const f=(id,arr)=>{const d=ID[id].d;if(d.length!=arr.length)console.log('SANA FARQ',id,d.length,arr.length,process.argv[2]=='x'?JSON.stringify(d):'');d.forEach((t,i)=>{if(arr[i]!=null)map[t]=typeof arr[i]=='number'?A1[arr[i]]:arr[i]})};const nm=(id,t)=>map[ID[id].name]=t;
f('1.35',[49,50,51,52,53]);f('2.7',['Узкий участок дороги, при движении по которому водитель пользуется приоритетом по отношению к встречным транспортным средствам.']);
nm('3.35','На территории экологической зоны запрещено движение автотранспортных средств, имеющих «среднюю» и «вредную» экологические категории');f('3.35',[110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125]);
nm('4.9.1','Направление движения транспортных средств с опасными грузами');f('4.9.1',['Движение транспортных средств, оборудованных опознавательными знаками «Опасный груз», разрешается только в направлении, указанном на знаке: 4.9.1 — прямо, 4.9.2 — налево, 4.9.3 — направо.']);
f('5.8.6',['Конец участка средней полосы, предназначенной для движения в данном направлении на трехполосной дороге.']);nm('5.8.7','Направление движения по полосам');f('5.8.7',['Если на знаке 5.8.7 изображен знак, запрещающий движение каким-либо транспортным средствам, то движение этих транспортных средств по соответствующей полосе запрещается.',174]);
nm('5.15.2','Надземная автомобильная стоянка');nm('5.15.3','Подземная автомобильная стоянка');nm('5.15.4','Автомобильная стоянка с электрической зарядкой');f('5.20.4',['Применяется для обозначения направления поворота и разворота транспортных средств под землей или над землей на участках дорог, не пересекающихся на одном уровне.']);nm('5.20.5','Площадка обслуживания');f('5.48',['Применяется вместе с дорожными знаками 5.16.1 — 5.16.2.']);
Object.entries({'6.3.2':'Многофункциональная автозаправочная станция','6.3.3':'Станция для подзарядки электромобилей','6.17':'Отдел внутренних дел','6.18':'Радиосвязь','6.19':'Соборная мечеть','6.20':'Церковь','6.21':'Молитвенная комната','6.22':'Железнодорожный вокзал','6.23':'Аэропорт','6.24':'Базар','6.25':'Туристский информационный центр','6.26':'Заповедник','6.27':'Живописное место','6.28':'Памятник архитектуры','7.1.3':'Расстояние до объекта','7.22.1':'Препятствие'}).forEach(([k,v])=>nm(k,v));
f('7.1.2',['Вне населенного пункта указывает расстояние от знака 2.4 до перекрестка в случае, если непосредственно перед перекрестком установлен знак 2.5.']);f('7.1.3',['Указывает расстояние до объекта, находящегося в стороне от дороги.']);f('7.21',['Указывает, что транспортные средства, остановившиеся в зоне действия дорожных знаков 3.27 — 3.30, подвергаются принудительной эвакуации.']);f('7.22.1',['Устанавливается для обеспечения своевременного обнаружения препятствия издалека. Устанавливается с дорожными знаками 4.2.1 — 4.2.3.']);
map[D.signs.groups[3].intro[0]]=A1[127];const e=D.signs.extra;map[e[0].title]='Временные дорожные знаки';map[e[0].p[0]]=A1[309];map[e[0].p[1]]=A1[310].replace('1,8 ','1.8, ');map[e[1].title]='Светофоры';map[e[2].title]='Опознавательные знаки транспортных средств';map[e[2].p[0]]='Опознавательные знаки, устанавливаемые на транспортных средствах в соответствии с пунктом 176 Правил.';
map[D.markings.groups[1].intro[0]]='Вертикальная разметка в виде сочетания черных и белых полос (желто-черных, красно-белых) на дорожных сооружениях и элементах оборудования дорог показывает их габариты и служит средством зрительного ориентирования.';
map['7. Transport vositasi konstruksiyasining boshqa tarkibiy qismlari.']='7. Прочие элементы конструкции транспортных средств.';
const mj=fs.readFileSync('mjk.txt','utf8').split('\n').map(x=>x.split('\t')[1]).slice(3400);const fd=re=>(mj.find(x=>re.test(x))||'YOQ').replace(/\s*[,—-]+\s*$/,'');
const F=n=>D.fines.find(x=>x.n==n);map[F('128').parts[0].off]=fd(/^Вождение водителями транспортных средств по тротуарам/);map[F('138').parts[0].off]=fd(/^Неподчинение пешеходов/);
const o138=[/^Нахождение граждан на проезжей/,/^Нарушение правил дорожного движения лицами, указанными/,/^Высовывание/,/^Управление средствами индивид/,/^Нарушение правил дорожного движения лицом, управляющим скутером/];o138.forEach((r,i)=>map[F('138').parts[i+1].off]=fd(r));
const sc={'uchdan bir qismi miqdorida':'влечет административное предупреждение или наложение штрафа в размере одной третьей базовой расчетной величины.'};map[F('138').parts[0].sanc]=sc['uchdan bir qismi miqdorida'];map[F('138').parts[4].sanc]='влечет наложение штрафа в сумме одной второй базовой расчетной величины.';map[F('138').parts[5].sanc]='влечет наложение штрафа в сумме трех базовых расчетных величин.';
}
for(const k in map)if(map[k]==null||k=='undefined')delete map[k];
fs.writeFileSync('ru2.json',JSON.stringify(map,null,1));
const st=(o,s)=>{if(typeof o=='string'){if(/[a-zʻʼ]{2}/.test(o)&&!/\.svg|lex\.uz|^\d{4}-|^[a-z0-9_.-]+$/.test(o))s.add(o)}else if(o&&typeof o=='object')Object.values(o).forEach(v=>st(v,s));return s};
const wc=a=>a.join(' ').split(/\s+/).length;const lf=(n,o)=>{const a=[...st(o,new Set)].filter(x=>!map[x]);console.log('QOLDI',n,a.length,wc(a));return a};
const l1=lf('APPDATA',{...D,meta:0});if(process.argv[2]=='l')l1.forEach(x=>console.log('  ',x));
const pats={};BANK.q.forEach(q=>{const p=q.q.replace(/[«“].*[»”]/,'«»').replace(/[\d.^{}]+/g,'#');pats[p]=(pats[p]||0)+1});
console.log(Object.entries(pats).sort((a,b)=>b[1]-a[1]).slice(0,25));
lf('q',BANK.q.map(q=>q.q));lf('o',BANK.q.map(q=>q.o));lf('e',BANK.q.map(q=>q.e));lf('q-nosign',BANK.q.filter(q=>!q.sn&&!q.mn&&!q.art));
