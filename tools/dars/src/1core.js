'use strict';
const $=(s,r=document)=>r.querySelector(s),ICONS=/*ICONS*/{};
function ic(n){const s=document.createElement('span');s.className='ic';s.setAttribute('aria-hidden','true');s.innerHTML=ICONS[n]||'';return s}
function h(t,p,...c){const e=document.createElement(t);for(const k in p||{}){const v=p[k];if(v==null||v===false)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='class')e.className=v;else if(k==='value')e.value=v;else if(k==='style')e.style.cssText=v;else e.setAttribute(k,v===true?'':v)}for(const x of c.flat(9))if(x!=null&&x!==false)e.append(x);return e}
const uid=()=>Math.random().toString(36).slice(2,10);
const lsg=(k,d)=>{try{return localStorage.getItem('kd_'+k)??d}catch{return d}},lss=(k,v)=>{try{localStorage.setItem('kd_'+k,v)}catch{}};
const ssg=k=>{try{return sessionStorage.getItem('kd_'+k)}catch{return null}},sss=(k,v)=>{try{v==null?sessionStorage.removeItem('kd_'+k):sessionStorage.setItem('kd_'+k,v)}catch{}};
function toast(t,e){const x=h('div',{class:'toast'+(e?' e':'')},t);$('#toasts').append(x);setTimeout(()=>x.remove(),e?6000:3200)}
function dlg(title,body,btns){const close=()=>ov.remove();const ov=h('div',{class:'ov',onkeydown:e=>{if(e.key==='Escape')close();e.stopPropagation()}},h('div',{class:'dlg',role:'dialog','aria-modal':'true','aria-label':title},h('h2',{},title),body,h('div',{class:'end'},(btns||[['Yopish']]).map(([t,f,c])=>h('button',{class:'btn '+(c||'s'),onclick:()=>{if(!f||f()!==false)close()}},t)))));$('#pops').append(ov);(ov.querySelector('input,textarea')||ov.querySelector('.end button:last-child'))?.focus();return{close,ov}}
function ask(title,ph,val,ok,multi){const i=h(multi?'textarea':'input',{class:'in',placeholder:ph,rows:3,value:val||''});const go=()=>{const v=i.value.trim();if(!v)return false;ok(v)};const d=dlg(title,i,[['Bekor'],['Tayyor',go,' ']]);if(!multi)i.addEventListener('keydown',e=>{if(e.key==='Enter'&&go()!==false)d.close()})}
function menu(at,items){document.querySelectorAll('.menu').forEach(m=>m.remove());const m=h('div',{class:'menu'},items.map(x=>x instanceof Node?x:x&&h('button',{onclick:()=>{m.remove();x[2]()}},ic(x[0]),x[1])));$('#pops').append(m);const r=at.getBoundingClientRect(),b=m.getBoundingClientRect();m.style.left=Math.max(6,Math.min(r.left,innerWidth-b.width-6))+'px';m.style.top=(r.bottom+b.height+6<innerHeight?r.bottom+4:Math.max(6,r.top-b.height-4))+'px';setTimeout(()=>addEventListener('pointerdown',function f(e){if(!m.contains(e.target)){m.remove();removeEventListener('pointerdown',f,true)}},true));return m}
function dl(blob,name){const u=URL.createObjectURL(blob),a=h('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
function pick(accept,f,multi){const i=h('input',{type:'file',accept,multiple:multi,style:'display:none'});i.onchange=()=>{i.files.length&&f(multi?[...i.files]:i.files[0]);i.remove()};document.body.append(i);i.click()}
const libs={};function lib(u){return libs[u]??=new Promise((ok,no)=>{const s=h('script',{src:u,crossorigin:'anonymous'});s.onload=ok;s.onerror=()=>{delete libs[u];no(Error('Kutubxona yuklanmadi — internetni tekshiring'))};document.head.append(s)})}
const CDN='https://cdn.jsdelivr.net/npm/';
const fname=x=>(state.topic||'Dars').replace(/[^\p{L}\p{N} _-]/gu,'').trim().replace(/\s+/g,'_')+'_'+new Date().toLocaleDateString('sv')+x;
const busy=async(t,f)=>{toast(t);try{await f()}catch(e){console.error(e);toast(e.message||'Xatolik yuz berdi',1)}};
const THEMES=[{n:'Oq',bg:'#ffffff',ink:'#0f1a33',a:'#1747b8',b:'#ff7a1a'},{n:'Doska',bg:'#174d3c',ink:'#ffffff',a:'#ffd84d',b:'#8fe3c0'},{n:'Osmon',bg:'#e4f1ff',ink:'#0b2545',a:'#1f6dff',b:'#ffb703'},{n:'Tun',bg:'#0d1730',ink:'#ffffff',a:'#8ab4ff',b:'#ff8f4a'},{n:'Anor',bg:'#fff5f3',ink:'#3b0a14',a:'#c1121f',b:'#2a9d8f'},{n:'Oq-qora',bg:'#ffffff',ink:'#000000',a:'#333333',b:'#777777'}];
const newPage=bg=>({id:uid(),bg:bg||'#ffffff',grid:'',objs:[]});
function fresh(){return{topic:'',view:'cam',board:{pages:[{...newPage(),grid:'katak'}],cur:0},slides:{pages:[newPage()],cur:0,theme:0},doc:'',sheet:{cells:{},fmt:{}},yt:null,chat:[],assets:{},poll:null,polls:[]}}
let state=fresh(),me={group:'',name:'',cid:ssg('cid')||uid(),role:null,perm:false,hand:false};sss('cid',me.cid);
const isHost=()=>me.role==='host';
/* saqlash */
const idb=(m,f)=>new Promise((ok,no)=>{const r=indexedDB.open('avtotest20-dars',1);r.onupgradeneeded=()=>r.result.createObjectStore('d');r.onerror=()=>no(r.error);r.onsuccess=()=>{const t=r.result.transaction('d',m),q=f(t.objectStore('d'));t.oncomplete=()=>{ok(q.result);r.result.close()};t.onerror=()=>no(t.error)}});
function packed(){const used=new Set;for(const k of['board','slides'])for(const p of state[k].pages)for(const o of p.objs)o.src&&used.add(o.src);const s={...state,chat:[],poll:null,yt:null,assets:{}};for(const a of used)if(state.assets[a])s.assets[a]=state.assets[a];return s}
let svT;function dirty(){if(!isHost())return;clearTimeout(svT);svT=setTimeout(()=>idb('readwrite',s=>s.put({t:Date.now(),s:packed()},'last')).catch(()=>{}),1500)}
function loadState(s){const f=fresh(),okP=k=>s?.[k]?.pages?.length?{...f[k],cur:0,theme:+s[k].theme||0,pages:s[k].pages.map(p=>({id:String(p.id),bg:cs(p.bg)||'#ffffff',grid:String(p.grid||''),objs:(p.objs||[]).map(cleanObj).filter(Boolean)}))}:f[k];f.topic=String(s.topic||'');f.board=okP('board');f.slides=okP('slides');f.doc=cleanHTML(String(s.doc||''));f.sheet={cells:{...s.sheet?.cells},fmt:{...s.sheet?.fmt}};for(const k in s.assets||{})if(okImg(s.assets[k]))f.assets[k]=s.assets[k];state=f}
/* tozalash: tarmoqdan kelgan narsaga ishonilmaydi */
const cs=c=>typeof c==='string'&&/^(#[0-9a-f]{3,8}|none|transparent)$/i.test(c)?c:null;
const okImg=u=>typeof u==='string'&&u.length<9e6&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(u);
const NUM=['x','y','w','h','w0','h0','rot','sw','op','fs','r','xr'],STR=['text','ff','align','expr','src','by','kind'],COL=['stroke','fill'],BOO=['bold','it'];
const TYPES=['pen','line','arrow','rect','ellipse','tri','star','text','img','graph'];
function cleanD(d){const o={};for(const k of NUM)if(k in d)o[k]=d[k]===null?null:Number.isFinite(+d[k])?Math.max(-9999,Math.min(9999,+d[k])):0;for(const k of STR)if(k in d)o[k]=d[k]===null?null:String(d[k]).slice(0,6000);for(const k of COL)if(k in d)o[k]=cs(d[k]);for(const k of BOO)if(k in d)o[k]=!!d[k];if(Array.isArray(d.pts))o.pts=d.pts.slice(0,40000).map(n=>+n||0);return o}
function cleanObj(o){if(!o||!TYPES.includes(o.type))return null;return{x:0,y:0,w:1,h:1,...cleanD(o),id:String(o.id).slice(0,20),type:o.type}}
const TAGS='P,DIV,BR,B,STRONG,I,EM,U,S,H1,H2,H3,UL,OL,LI,TABLE,THEAD,TBODY,TR,TD,TH,SPAN,FONT,SUB,SUP,BLOCKQUOTE'.split(',');
function cleanHTML(s){const d=new DOMParser().parseFromString(s,'text/html');(function w(n){for(const c of[...n.childNodes]){if(c.nodeType===3)continue;if(c.nodeType!==1){c.remove();continue}if(/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|SVG|MATH|TEMPLATE|NOSCRIPT|TITLE)$/i.test(c.tagName)){c.remove();continue}w(c);if(!TAGS.includes(c.tagName)){c.replaceWith(...c.childNodes);continue}const al=c.style.textAlign,co=c.style.color||c.getAttribute('color'),bg=c.style.backgroundColor,fw=c.style.fontWeight,cp=+c.getAttribute('colspan');for(const a of[...c.attributes])c.removeAttribute(a.name);if(/^(left|center|right|justify)$/.test(al))c.style.textAlign=al;if(co&&/^[#\w(), .]+$/.test(co))c.style.color=co;if(bg&&/^[#\w(), .]+$/.test(bg))c.style.backgroundColor=bg;if(fw==='bold'||+fw>=600)c.style.fontWeight='bold';if(cp>1&&cp<50)c.colSpan=cp}})(d.body);return d.body.innerHTML}
/* formulalar: grafik va jadval uchun bitta tahlilchi */
const FN={sin:Math.sin,cos:Math.cos,tan:Math.tan,tg:Math.tan,ctg:x=>1/Math.tan(x),cot:x=>1/Math.tan(x),asin:Math.asin,acos:Math.acos,atan:Math.atan,arcsin:Math.asin,arccos:Math.acos,arctg:Math.atan,sqrt:Math.sqrt,cbrt:Math.cbrt,abs:Math.abs,ln:Math.log,lg:Math.log10,log:(x,b)=>b===undefined?Math.log10(x):Math.log(x)/Math.log(b),exp:Math.exp,floor:Math.floor,ceil:Math.ceil,sign:Math.sign};
const flat=a=>a.flat(9),nums=a=>flat(a).filter(x=>typeof x==='number');
const SF={SUM:(...a)=>nums(a).reduce((s,x)=>s+x,0),AVERAGE:(...a)=>{const n=nums(a);if(!n.length)throw Error('#BO‘L/0');return SF.SUM(n)/n.length},MIN:(...a)=>nums(a).reduce((x,y)=>Math.min(x,y),Infinity),MAX:(...a)=>nums(a).reduce((x,y)=>Math.max(x,y),-Infinity),COUNT:(...a)=>nums(a).length,COUNTA:(...a)=>flat(a).filter(x=>x!=='').length,ROUND:(x,n=0)=>{const p=10**n;return Math.sign(x)*Math.round((Math.abs(x)+Number.EPSILON)*p)/p},POWER:(x,y)=>x**y,SQRT:Math.sqrt,ABS:Math.abs,PI:()=>Math.PI,COUNTIF:(r,c)=>{const m=/^(>=|<=|<>|>|<|=)?(.*)$/.exec(String(c)),v=m[2]!==''&&!isNaN(m[2])?+m[2]:m[2];return flat([r]).filter(x=>x!==''&&cmp(m[1]||'=',x,v)).length}};
SF["O'RTACHA"]=SF.AVERAGE;
function cmp(o,a,b){if(typeof a!==typeof b&&(o!=='='&&o!=='<>'))return false;if(typeof a==='string')a=a.toLowerCase();if(typeof b==='string')b=b.toLowerCase();return o==='='?a===b:o==='<>'?a!==b:o==='<'?a<b:o==='>'?a>b:o==='<='?a<=b:a>=b}
function compile(src,cell){
 let s=src;if(!cell)s=s.toLowerCase().replace(/^\s*(y|f\(x\))\s*=/,'').replace(/√/g,'sqrt').replace(/π/g,'pi').replace(/²/g,'^2').replace(/³/g,'^3').replace(/[·×]/g,'*').replace(/,/g,'.').replace(/;/g,',').replace(/\|([^|]+)\|/g,'abs($1)');s=s.replace(/[−–]/g,'-');
 const T=[],re=cell?/\s*(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+|"[^"]*"|\$?[A-Za-z]+\$?\d+:\$?[A-Za-z]+\$?\d+|\$?[A-Za-z']+\$?\d*|<=|>=|<>|[-+*/^(),;=<>&%])/y:/\s*(\d+\.?\d*|\.\d+|[a-z]+|[-+*/^(),])/y;
 for(let m;re.lastIndex<s.length&&s.slice(re.lastIndex).trim();){const at=re.lastIndex;m=re.exec(s);if(!m)throw Error('#XATO '+s.slice(at,at+5));T.push(m[1])}
 if(!cell)for(let i=0;i<T.length;i++)if(/^[a-z]+$/.test(T[i])&&!(T[i]in FN)&&!['x','pi','e'].includes(T[i])){const m=/^(x|pi|e|(?:arcsin|arccos|arctg|asin|acos|atan|sin|cos|tan|ctg|cot|tg|sqrt|cbrt|abs|ln|lg|log|exp))(.+)$/.exec(T[i]);if(!m)throw Error('Noma’lum: '+T[i]);T.splice(i,1,m[1],m[2])}
 let i=0;const pk=()=>T[i],eat=t=>{if(T[i]!==t)throw Error('#XATO');i++},N=v=>{if(v===''||v===undefined)return 0;if(typeof v!=='number')throw Error('#QIYMAT');return v};
 const bin=(next,ops)=>()=>{let l=next();while(ops[pk()]){const f=ops[T[i++]],a=l,b=next();l=E=>f(a(E),b(E))}return l};
 const prim=()=>{const t=T[i++];if(t===undefined)throw Error('#XATO');
  if(/^[\d.]/.test(t)){const v=+t;return()=>v}if(t[0]==='"'){const v=t.slice(1,-1);return()=>v}
  if(t==='('){const e=expr();eat(')');return e}
  if(cell){const u=t.replace(/\$/g,'').toUpperCase();if(u.includes(':'))return E=>E.range(u);if(pk()==='('){i++;const a=[];if(pk()!==')')for(;;){a.push(expr());if(pk()===','||pk()===';')i++;else break}eat(')');if(u==='IF'||u==='AGAR')return E=>a[0](E)?a[1](E):a[2]?a[2](E):'';const f=Object.hasOwn(SF,u)&&SF[u];if(!f)throw Error('#NOM');return E=>f(...a.map(x=>x(E)))}if(/^[A-Z]+\d+$/.test(u))return E=>E.cell(u);throw Error('#NOM')}
  if(t==='x')return E=>E;if(t==='pi')return()=>Math.PI;if(t==='e')return()=>Math.E;
  if(Object.hasOwn(FN,t)){const f=FN[t];let pw=null;if(pk()==='^'){i++;pw=prim()}let a;if(pk()==='('){i++;a=[expr()];while(pk()===','){i++;a.push(expr())}eat(')')}else{let q=pow();while(!/^(sqrt|cbrt)$/.test(t)&&pk()!==undefined&&/^([\d.]|x$|pi$)/.test(pk())){const l=q,r=pow();q=E=>l(E)*r(E)}a=[q]}const g=E=>f(...a.map(x=>x(E)));return pw?E=>g(E)**pw(E):g}
  throw Error('#XATO')};
 const post=()=>{let l=prim();while(cell&&pk()==='%'){i++;const a=l;l=E=>N(a(E))/100}return l};
 const pow=()=>{const l=post();if(pk()==='^'){i++;const r=un();return E=>N(l(E))**N(r(E))}return l};
 const un=()=>{if(pk()==='-'){i++;const a=un();return E=>-N(a(E))}if(pk()==='+'){i++;return un()}return pow()};
 const term=()=>{let l=un();for(;;){const t=pk(),a=l;if(t==='*'){i++;const b=un();l=E=>N(a(E))*N(b(E))}else if(t==='/'){i++;const b=un();l=E=>{const d=N(b(E));if(cell&&d===0)throw Error('#BO‘L/0');return N(a(E))/d}}else if(!cell&&t!==undefined&&/^[\d.a-z(]/.test(t)){const b=pow();l=E=>a(E)*b(E)}else return l}};
 const add=bin(term,{'+':(a,b)=>N(a)+N(b),'-':(a,b)=>N(a)-N(b)}),cat=cell?bin(add,{'&':(a,b)=>''+a+b}):add;
 const expr=cell?bin(cat,Object.fromEntries(['=','<>','<','>','<=','>='].map(o=>[o,(a,b)=>cmp(o,a,b)]))):cat;
 const r=expr();if(i<T.length)throw Error('#XATO');return r}
