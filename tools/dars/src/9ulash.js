/* ULANISH: STUN + TURN (mobil internet uchun). PeerJS'ning o'z TURN manzillari (eu-0/us-0.turn.peerjs.com) endi mavjud emas,
   shuning uchun vaqtinchalik TURN paroli o'z serverimizdan (tools/tg-kirish/worker.js → /ice) olinadi. Server bo'lmasa — faqat STUN. */
const STUNS=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
let iceAt=0;Net.turn=false;
async function iceLoad(){if(KD_CONFIG.config&&!iceAt)return;if(iceAt&&Date.now()-iceAt<(Net.turn?144e5:3e4))return;iceAt=Date.now();let l=null;const api=KD_CONFIG.ice||(window.AT20_TG?.api?AT20_TG.api+'/ice':'');
 if(api)try{const r=await fetch(api,{method:'POST',body:'{}',signal:AbortSignal.timeout(5000)});if(r.ok){const a=(await r.json()).iceServers;if(Array.isArray(a)&&a.length)l=a}}catch(e){console.info('TURN olinmadi',e.message)}
 Net.turn=!!l;KD_CONFIG.config={...(KD_CONFIG.icePolicy?{iceTransportPolicy:KD_CONFIG.icePolicy}:{}),iceServers:l||STUNS}}
/* Ustoz: aloqa serveri bilan bog'lanish uzilib qolsa, yangi o'quvchilar xonani topa olmaydi — muntazam tiklab turamiz */
const reSig=()=>{const p=Net.peer;if(me.role==='host'&&!LK.on&&p&&!p.destroyed&&p.disconnected)try{p.reconnect()}catch{}};
setInterval(reSig,5000);addEventListener('online',reSig);document.addEventListener('visibilitychange',()=>document.hidden||reSig());
/* Ustoz: kirmoqchi bo'lib, internet to'sig'i sabab ulana olmaganlar ro'yxati */
Net.fail=new Map();
const _ocU=onConn;onConn=c=>{const cid=String(c.metadata?.cid||c.peer).slice(0,40),name=String(c.metadata?.name||'').trim().slice(0,40)||'Mehmon';
 const t=setTimeout(()=>{if(c.open)return;const f=Net.fail.get(cid)||{name,n:0};f.n++;f.name=name;f.at=Date.now();Net.fail.set(cid,f);if(f.n===1)toast(name+' ulana olmayapti — internetini almashtirsin',1);if(L.tab==='ppl')pane()},17000);
 c.on('open',()=>{clearTimeout(t);if(Net.fail.delete(cid)&&L.tab==='ppl')pane()});return _ocU(c)};
const _paneU=pane;pane=()=>{_paneU();if(!isHost()||L.tab!=='ppl'||!Net.fail.size)return;const w=L.sp?.querySelector('.pane.ppl');if(!w)return;
 w.prepend(h('div',{class:'ppw'},h('div',{class:'pph'},h('b',{},`Ulana olmayapti (${Net.fail.size})`)),...[...Net.fail.values()].map(f=>h('div',{class:'pp'},h('span',{class:'w'},f.name,h('small',{class:'mut',style:'display:block;font-size:13px'},f.n+' marta urindi'))))))};
