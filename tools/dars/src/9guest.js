/* MEHMON (loginsiz) KIRISH: ustoz ruxsat berguncha kutish xonasi */
Net.wait=new Map();
Net.okCid=new Set();
const _ocG=onConn;onConn=c=>{const guest=!!c.metadata?.guest,cid=String(c.metadata?.cid||c.peer).slice(0,40);
 const name=String(c.metadata?.name||'').trim().slice(0,40)||(guest?'Mehmon':'Oʻquvchi'),grp=String(c.metadata?.g||'').trim().slice(0,20),w={c,name,grp,guest,cid,at:Date.now()};
 if(!guest&&(!SS.sask||Net.okCid.has(cid)))return _ocG(c);
 const onOpen=()=>{if(guest&&!SS.gok){send(c,{t:'no',m:'Bu darsga faqat hisob bilan kiriladi. Avval roʻyxatdan oʻting.'});setTimeout(()=>c.close(),800);return}
  if(Net.ban.has(cid)){send(c,{t:'no',m:'Ustoz sizni darsdan chiqargan.'});setTimeout(()=>c.close(),800);return}
  if(guest&&SS.gauto)return admitG(c.peer,w);Net.wait.set(c.peer,w);send(c,{t:'wait'});toast(name+(guest?' (mehmon)':'')+' darsga kirmoqchi — ruxsat bering');waitDraw()};
 w.onOpen=onOpen;c.on('open',onOpen);c.on('close',()=>{if(Net.wait.delete(c.peer))waitDraw()})};
function admitG(id,w){w=w||Net.wait.get(id);if(!w)return;Net.wait.delete(id);if(!w.guest)Net.okCid.add(w.cid);w.c.off?.('open',w.onOpen);_ocG(w.c);if(w.c.open)w.c.emit('open');const p=Net.P.get(id);if(p&&w.guest){p.grp='Mehmon';p.guest=true}people();waitDraw()}
function rejectG(id){const w=Net.wait.get(id);if(!w)return;Net.wait.delete(id);send(w.c,{t:'no',m:'Ustoz ruxsat bermadi.'});setTimeout(()=>w.c.close(),800);waitDraw()}
function waitDraw(){let b=$('#gwait');if(!Net.wait.size){b?.remove();return}if(!b){b=h('div',{id:'gwait',role:'region','aria-label':'Kirish uchun kutayotganlar'});document.body.append(b)}
 b.replaceChildren(h('div',{class:'gwh'},h('b',{},'Kutayotganlar ('+Net.wait.size+')'),Net.wait.size>1?h('button',{class:'btn s',onclick:()=>[...Net.wait.keys()].forEach(k=>admitG(k))},'Hammasiga ruxsat'):''),
  ...[...Net.wait.entries()].map(([id,w])=>h('div',{class:'gwr'},h('span',{class:'grow'},h('b',{},w.name),h('small',{},w.guest?'mehmon · loginsiz':'hisob bilan'+(w.grp?' · '+w.grp:''))),h('button',{class:'btn ok','aria-label':w.name+' ga ruxsat',onclick:()=>admitG(id)},'✓ Ruxsat'),h('button',{class:'btn s','aria-label':w.name+' ni rad etish',onclick:()=>rejectG(id)},'✕'))))}
const _vfG=verify;verify=async p=>{if(String(p.cid).startsWith('g-')){p.grp='Mehmon';p.guest=true;return}return _vfG(p)};
(()=>{const s=document.createElement('style');s.textContent='#gwait{position:fixed;right:14px;bottom:96px;z-index:60;background:#fff;color:#16213a;border-radius:16px;box-shadow:0 10px 30px #0004;padding:12px;width:min(340px,calc(100vw - 28px));max-height:50vh;overflow:auto}#gwait .gwh{display:flex;align-items:center;gap:8px;justify-content:space-between;margin-bottom:6px}#gwait .gwr{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid #e6ebf3}#gwait .gwr small{display:block;color:#64708a}#gwait .btn.ok{background:#1f9d55;color:#fff}.guestbox h3{margin:6px 0 2px}';document.head.append(s)})();
