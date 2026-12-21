const fs=require('fs');global.window=global;require('/tmp/d/yhq_data_data.js');const D=APPDATA;
const P=fs.readFileSync('lex_ru.p.txt','utf8').split('\n');
let s=P.findIndex(x=>/^Глава 1\. /.test(x)); let e=P.findIndex((x,i)=>i>s&&/^ПРИЛОЖЕНИЕ № 1/i.test(x));
console.log('range',s,e);
const key=n=>String(n).replace(/[\^{}]/g,m=>m=='^'?'-':'');
// ru bandlar
const ru={};let cur=null,last=0;
for(const x of P.slice(s,e)){ if(/^Глава \d+/.test(x)){cur=null;continue}
 const m=x.match(/^(\d+(?:\s?[-‑]\s?\d+|\s\d)?)\s?\.\s*(.*)$/);
 if(m){const n=parseInt(m[1]);if(n>=last&&n<=last+2){cur=m[1].replace(/\s?[-‑]\s?|\s/,'-');last=n;ru[cur]=[m[2]];continue}}
 if(cur)ru[cur].push(x)}
const map={};let ok=0,bad=[];
for(const r of D.rules){let g=null,gs=[];for(const p of r.p){if(p.n){g={n:key(p.n),t:[]};gs.push(g)}if(!g){g={n:'?'+r.n,t:[]};gs.push(g)}g.t.push(p.t)}
 for(const g of gs){const q=ru[g.n];if(q&&q.length==g.t.length){g.t.forEach((t,i)=>map[t]=q[i]);ok+=g.t.length}else bad.push([g.n,g.t.length,q?q.length:-1])}}
console.log('ok',ok,'bad',JSON.stringify(bad));console.log(Object.keys(ru).join(' '));
fs.writeFileSync('ru-rules.json',JSON.stringify(map,null,1));
if(process.argv[2]){for(const [n] of bad){for(const r of D.rules){let on=false,k=0;for(const p of r.p){if(p.n)on=key(p.n)==n;if(on)console.log('U',n,k++,p.t.slice(0,n=='6'?45:400))}}ru[n].forEach((x,i)=>console.log('R',n,i,x.slice(0,n=='6'?45:400)))}}
