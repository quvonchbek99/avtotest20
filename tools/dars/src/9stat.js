/* DARS STATISTIKASI: ustozga — hamma o'quvchi bo'yicha, o'quvchiga — o'ziniki. Dars tugagach ham ko'rsatiladi */
const MY={ask:0,ans:0,ok:0,ids:new Set()};
function myStat(m,k){if(m.ok==null||MY.ids.has(m.id))return;MY.ids.add(m.id);MY.ask++;if(m.mine!=null)MY.ans++;if(k)MY.ok++}
const stMin=ms=>Math.max(0,Math.round(ms/6e4)),stP=(a,b)=>b?Math.round(a*100/b):null;
const stT=(v,t)=>h('div',{class:'stt'},h('b',{},v),h('span',{},t));
function stRows(){return Object.entries(Net.log).map(([cid,g])=>({cid,name:g.name,grp:g.g||'',min:stMin(g.ms+(g.at?Date.now()-g.at:0)),n:g.n,ok:g.ok,p:stP(g.ok,g.n),on:!!g.at})).sort((a,b)=>(b.p??-1)-(a.p??-1)||b.min-a.min||a.name.localeCompare(b.name))}
function statBox(){if(me.role==='stu'||!me.role&&L.wasStu){const p=stP(MY.ok,MY.ans);return h('div',{class:'stb'},h('div',{class:'stg'},stT(stMin(Date.now()-t0)+' daq','darsda'),stT(MY.ans+' / '+MY.ask,'savolga javob'),stT(MY.ok,'to‘g‘ri'),stT(p==null?'—':p+'%','natija')),MY.ask?'':h('p',{class:'mut'},'Bu darsda hali baholanadigan savol berilmadi.'))}
 const R=stRows(),sn=R.reduce((a,r)=>a+r.n,0),so=R.reduce((a,r)=>a+r.ok,0),p=stP(so,sn),av=R.length?Math.round(R.reduce((a,r)=>a+r.min,0)/R.length):0;
 return h('div',{class:'stb'},h('div',{class:'stg'},stT(R.length,'jami kirgan'),stT(R.filter(r=>r.on).length,'hozir darsda'),stT(av+' daq','o‘rtacha vaqt'),stT(p==null?'—':p+'%','to‘g‘ri javob')),
  R.length?h('div',{class:'qtw'},h('table',{class:'qt'},h('thead',{},h('tr',{},...['O‘quvchi','Daqiqa','Javob','To‘g‘ri','Natija'].map(x=>h('th',{},x)))),h('tbody',{},R.map(r=>h('tr',{},h('td',{},(r.on?'🟢 ':'')+r.name,r.grp?h('small',{class:'mut',style:'display:block'},r.grp):''),h('td',{},r.min),h('td',{},r.n+' / '+(Net.asked||0)),h('td',{},r.ok),h('td',{class:r.p==null?'':r.p>=60?'g':'r'},r.p==null?'—':r.p+'%')))))):h('p',{class:'mut'},'Hali hech kim kirmagan.'),
  Net.fail?.size?h('p',{class:'mut'},'Ulana olmaganlar: '+[...Net.fail.values()].map(f=>f.name).join(', ')):'')}
const showStat=()=>dlg(isHost()?'Dars statistikasi':'Mening statistikam',statBox());
const _barT=bar;bar=()=>{_barT();const b=$('#bar');if(!me.role||!b||b.querySelector('.stbtn'))return;const x=h('button',{class:'stbtn','aria-label':'Statistika',onclick:showStat},ic('chart-column'),'Statistika'),e=b.querySelector('.end');e?b.insertBefore(x,e):b.append(x)};
const _lvT=leave;leave=msg=>{const r=me.role,inn=me.in;L.wasStu=r==='stu';for(const g of Object.values(Net.log))if(g.at){g.ms+=Date.now()-g.at;g.at=0}
 /* hisob bilan kirgan o'quvchining savollardagi natijasi umumiy statistikaga ham yoziladi */
 if(L.wasStu&&inn&&!me.guest&&MY.ans)window.kaAccount?.cloud?.().then(K=>K?.sendResult?.('Jonli dars: '+String(state.topic||'savollar').replace(/-mavzu/,' mavzu').slice(0,90),MY.ok,MY.ans)).catch(()=>{});
 const v=_lvT(msg);if(r&&inn&&(L.wasStu||Object.keys(Net.log).length)){const bx=$('#lobby>.r');bx?.querySelector('h1')?.after(h('h2',{style:'margin:0 0 8px;font-size:20px'},L.wasStu?'Mening statistikam':'Dars statistikasi'),statBox(),h('div',{style:'height:14px'}))}me.in=false;return v};
(()=>{const s=document.createElement('style');s.textContent='.stg{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px;margin-bottom:12px}.stt{background:#eef3fb;color:#16213a;border-radius:12px;padding:10px;text-align:center}.stt b{display:block;font-size:20px}.stt span{font-size:13px;color:#4d5a75}.stb{text-align:left}';document.head.append(s)})();
