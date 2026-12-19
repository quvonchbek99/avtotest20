/* ILOVA BILAN BOG'LASH: ?g=<guruh id> bilan ochilsa, dars boshlanganda guruhga «Jonli dars» e'loni yoziladi, tugaganda o'chiriladi */
(()=>{const gid=new URLSearchParams(location.search).get('g');if(!gid||!/^[A-Za-z0-9]{1,40}$/.test(gid))return;
 const put=async live=>{try{const K=await window.kaAccount?.cloud();if(K?.setLive)await K.setLive(gid,live)}catch(e){console.warn('jonli e\'lon',e)}};
 const _hs=hostStart;hostStart=async(...a)=>{const r=await _hs(...a);put({code:Net.code,topic:String(state.topic||'').slice(0,120),name:me.name});return r};
 const _lv=leave;leave=(...a)=>{if(isHost())put(null);return _lv(...a)};
 addEventListener('pagehide',()=>{if(me.role==='host')put(null)});
 let k=0;setInterval(()=>{if(me.role==='host'&&Net.code&&++k%20===0)put({code:Net.code,topic:String(state.topic||'').slice(0,120),name:me.name})},30000);
})();
