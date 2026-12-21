/* Avtotest online — har mavzu uchun slaydlar (taqdimot).
   Qoida matni, belgilar, sahna chizmalari va test savollari texnikum1son.uz bazasidan; hayotiy vaziyat va esda saqlash — slayd-matn.js.
   Ochish: #/slayd/<mavzu-id>. Boshqarish: ← → , bo'sh joy, surish, F — to'liq ekran, Esc — chiqish. */
(function () {
  'use strict';
  var D = window.APPDATA, B = window.BANK, M = window.ATO_SLAYD_MATN || {}, T1 = window.ATO_T1 || 'https://texnikum1son.uz/';
  if (!D || !B) return;
  var cyr = function () { try { return localStorage.getItem('ato.cyr') === '1'; } catch (e) { return false; } };
  var TL = window.AT20_TIL && window.AT20_TIL.lang !== 'uz' ? window.AT20_TIL.t : null;
  function T(s) { s = String(s == null ? '' : s); if (TL) return TL(s); return cyr() && window.Translit ? window.Translit.toCyr(s) : s; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function H(s) { return esc(T(s)).replace(/\^\{?(\d+)\}?/g, '<sup>$1</sup>'); }
  function cut(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  var QS = {}; B.q.forEach(function (q) { (QS[q.t] = QS[q.t] || []).push(q); });
  var TOP = {}; B.topics.forEach(function (t, i) { TOP[t.id] = { no: i + 1, n: t.n, s: t.s }; });
  var BAND = {}; D.rules.forEach(function (c) { var cur = null; c.p.forEach(function (p) { if (p.n) { cur = BAND[p.n] = { n: p.n, t: p.t, sub: [] }; } else if (cur) cur.sub.push(p.t); }); });
  var SIGN = {}; D.signs.groups.forEach(function (g) { g.items.forEach(function (it) { SIGN[it.id] = it; }); });
  var MARK = {}; D.markings.groups.forEach(function (g) { g.items.forEach(function (it) { MARK[it.id] = it; }); });
  var GRP = { belgi1: '1', belgi2: '2', belgi3: '3', belgi4: '4', belgi5: '5', belgi6: '6', belgi7: '7' };

  function scene(q) { if (q && q.sc && window.YHQScene) { try { return window.YHQScene.render(q.sc); } catch (e) {} } return ''; }
  function qimg(q) { var s = scene(q); if (s) return s; return q && q.img ? '<img src="' + T1 + 'avtotest/' + esc(q.img) + '" alt="">' : ''; }
  function signImg(id) { var it = SIGN[id]; return it && it.img && it.img[0] ? '<img src="' + T1 + 'yhq/img/signs/' + esc(it.img[0]) + '" alt="">' : ''; }

  /* eng ko'p so'raladigan bandlar va belgilar */
  function topBands(id, n) { var f = {}; (QS[id] || []).forEach(function (q) { (q.r || []).forEach(function (r) { f[r] = (f[r] || 0) + 1; }); }); return Object.keys(f).filter(function (r) { return BAND[r]; }).sort(function (a, b) { return f[b] - f[a]; }).slice(0, n); }
  function topSigns(id, n) {
    var f = {}, order = []; (QS[id] || []).forEach(function (q) { var s = q.sn; if (s && SIGN[s]) { if (!f[s]) order.push(s); f[s] = (f[s] || 0) + 1; } });
    if (GRP[id]) D.signs.groups.filter(function (g) { return g.n === GRP[id]; }).forEach(function (g) { g.items.forEach(function (it) { if (!f[it.id] && it.img && it.img[0]) { f[it.id] = 0; order.push(it.id); } }); });
    return order.slice(0, n);
  }

  /* slaydlar ro'yxati */
  function build(id) {
    var t = TOP[id], m = M[id] || {}, qs = QS[id] || [], S = [];
    var pic = qs.filter(function (q) { return q.sc; })[0] || qs.filter(function (q) { return q.img && q.k === 'mc'; })[0];
    var sg = GRP[id] ? topSigns(id, 6) : [];
    var vis = sg.length ? '<div class="sl-sg">' + sg.map(signImg).join('') + '</div>' : pic ? '<div class="sl-fig">' + qimg(pic) + '</div>' : '<div class="sl-emo">' + (m.e || '🚗') + '</div>';
    S.push({ c: 'tit', bg: 'img/' + id + '.jpg', h: '<div class="sl-two"><div><div class="sl-kick">' + H(t.no + '-mavzu') + '</div><h1>' + (m.e ? '<span class="sl-e">' + m.e + ' </span>' : '') + H(t.n) + '</h1><p class="sl-chips"><span>' + H(qs.length + ' ta savol bazada') + '</span><span>' + H(t.s === 'b' ? 'Yoʻl belgilari va chiziqlari' : t.s === 'x' ? 'Qoʻshimcha mavzu' : 'Yoʻl harakati qoidalari') + '</span></p></div>' + vis + '</div>' });
    if (m.h) { var hp = m.h.split('|'); S.push({ c: 'hook', h: '<div class="sl-kick">🤔 ' + H('Hayotdan vaziyat') + '</div><h2>' + H(hp[0].trim()) + '</h2><div class="sl-ans" hidden><b>' + H('Javob:') + '</b> ' + H((hp[1] || '').trim()) + '</div><p class="sl-hint">' + H('Oʻylab koʻring, keyin bosing') + ' ▶</p>', rev: 1 }); }
    if (t.s === 'q') topBands(id, 3).forEach(function (n, i) {
      var b = BAND[n], sub = b.sub.slice(0, 6);
      S.push({ c: 'band', h: '<div class="sl-kick">📌 ' + H('Eng koʻp soʻraladigan qoida ' + (i + 1)) + '</div><h2><span class="sl-bn">' + H(n + '-band') + '</span> ' + H(cut(b.t, sub.length ? 220 : 420)) + '</h2>' + (sub.length ? '<ul>' + sub.map(function (s) { return '<li>' + H(cut(s, 150)) + '</li>'; }).join('') + '</ul>' + (b.sub.length > 6 ? '<p class="sl-more">' + H('… va yana ' + (b.sub.length - 6) + ' band — dars matnida') + '</p>' : '') : '') });
    });
    if (GRP[id]) { var all = topSigns(id, 24); for (var k = 0; k < all.length; k += 8) S.push({ c: 'signs', h: '<div class="sl-kick">🪧 ' + H('Belgilar' + (all.length > 8 ? ' (' + (k / 8 + 1) + '/' + Math.ceil(all.length / 8) + ')' : '')) + '</div><div class="sl-sgl">' + all.slice(k, k + 8).map(function (s) { return '<figure>' + signImg(s) + '<figcaption><b>' + H(s) + '</b> ' + H(cut(SIGN[s].name, 60)) + '</figcaption></figure>'; }).join('') + '</div>' }); }
    if (id === 'chiziq') { var ms = qs.filter(function (q) { return q.img; }).slice(0, 12).map(function (q) { return q.img.replace(/^.*\/|\.svg$/g, ''); }).filter(function (v, i, a) { return MARK[v] && a.indexOf(v) === i; }).slice(0, 6); S.push({ c: 'signs', h: '<div class="sl-kick">〰️ ' + H('Asosiy chiziqlar') + '</div><div class="sl-mk">' + ms.map(function (v) { return '<figure><img src="' + T1 + 'avtotest/img/markings/' + esc(v) + '.svg" alt=""><figcaption><b>' + H(v) + '</b> ' + H(cut(MARK[v].t, 90)) + '</figcaption></figure>'; }).join('') + '</div>' }); }
    if (t.s === 'x') { var seen = {}, fx = []; qs.forEach(function (q) { if (q.e && !seen[q.e] && fx.length < 5) { seen[q.e] = 1; fx.push(q.e); } }); S.push({ c: 'band', h: '<div class="sl-kick">📌 ' + H('Asosiy qoidalar') + '</div><ul class="sl-big">' + fx.map(function (e) { return '<li>' + H(cut(e, 170)) + '</li>'; }).join('') + '</ul>' }); }
    if (m.es) S.push({ c: 'mem', h: '<div class="sl-kick">🧠 ' + H('Esda saqlang') + '</div><ol class="sl-mem">' + m.es.map(function (e) { return '<li>' + H(e) + '</li>'; }).join('') + '</ol>' });
    if (m.x) S.push({ c: 'warn', h: '<div class="sl-kick">❌ ' + H('Koʻp uchraydigan xato') + '</div><h2>' + H(m.x) + '</h2>' });
    var pool = shuffle(qs.filter(function (q) { return q.sc || q.img; })).concat(shuffle(qs.filter(function (q) { return !q.sc && !q.img; })));
    pool.slice(0, 2).forEach(function (q, i) {
      var im = q.k === 'img4', f = im ? '' : qimg(q);
      S.push({ c: 'quiz', q: q, h: '<div class="sl-kick">📝 ' + H('Oʻzingizni sinang ' + (i + 1) + '/2') + '</div><div class="' + (f ? 'sl-two q' : '') + '"><div><h2>' + H(q.q) + '</h2><div class="sl-op' + (im ? ' im' : '') + '">' + q.o.map(function (o, k) { return '<button data-k="' + k + '"><b>' + 'ABCDEF'[k] + '</b>' + (im ? '<img src="' + T1 + 'avtotest/' + esc(o) + '" alt="">' : '<span>' + H(o) + '</span>') + '</button>'; }).join('') + '</div><p class="sl-ex" hidden>' + H(q.e || '') + '</p></div>' + (f ? '<div class="sl-fig">' + f + '</div>' : '') + '</div>' });
    });
    S.push({ c: 'end', h: '<div class="sl-emo sm">🏁</div><h1>' + H('Mavzu yakunlandi!') + '</h1><p class="sl-chips c"><span>' + H('Endi mavzu testini yeching — 90% va undan yuqori boʻlsa, mavzu oʻzlashtirilgan hisoblanadi.') + '</span></p><p class="sl-end"><a class="sl-btn a" href="#/test/' + esc(id) + '">📝 ' + H('Testni boshlash') + '</a><a class="sl-btn" href="#/dars/' + esc(id) + '">📖 ' + H('Dars matni') + '</a></p>' });
    return S;
  }

  /* ko'rsatuvchi */
  var el, S, i, id, x0;
  function close() { if (!el) return; if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); el.remove(); el = null; document.documentElement.style.overflow = ''; removeEventListener('keydown', key); }
  function draw() {
    var s = S[i], st = el.querySelector('.sl-stage');
    st.className = 'sl-stage sl-' + s.c; st.innerHTML = '<div class="sl-in">' + s.h + '</div>'; st.style.backgroundImage = ''; if (s.bg) { var bi = new Image(); bi.onload = function () { st.style.backgroundImage = 'linear-gradient(90deg,rgba(6,16,40,.92) 0%,rgba(6,16,40,.72) 45%,rgba(6,16,40,.15) 100%),url(' + s.bg + ')'; st.classList.add('sl-photo'); }; bi.src = s.bg; }
    el.querySelector('.sl-no').textContent = (i + 1) + ' / ' + S.length; el.querySelector('.sl-bar i').style.width = ((i + 1) / S.length * 100) + '%';
    el.querySelector('.sl-prev').disabled = i === 0; el.querySelector('.sl-next').disabled = i === S.length - 1;
    if (s.c === 'quiz') st.querySelectorAll('.sl-op button').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); if (st.querySelector('.sl-op.done')) return; var k = +b.dataset.k; st.querySelector('.sl-op').classList.add('done'); st.querySelectorAll('.sl-op button').forEach(function (x) { var kk = +x.dataset.k; if (kk === s.q.a) x.classList.add('ok'); else if (kk === k) x.classList.add('no'); }); st.querySelector('.sl-ex').hidden = false; }; });
    try { history.replaceState(null, '', '#/slayd/' + id + '/' + (i + 1)); } catch (e) {}
  }
  function go(d) { var s = S[i]; if (d > 0 && s.rev) { var a = el.querySelector('.sl-ans'); if (a && a.hidden) { a.hidden = false; var h = el.querySelector('.sl-hint'); if (h) h.hidden = true; return; } } var n = i + d; if (n < 0 || n >= S.length) return; i = n; draw(); }
  function key(e) { if (!el) return; var k = e.key; if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); go(1); } else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(-1); } else if (k === 'Escape' && !document.fullscreenElement) { location.hash = '#/dars/' + id; } else if (k === 'f' || k === 'F') full(); else if (k === 'Home') { i = 0; draw(); } else if (k === 'End') { i = S.length - 1; draw(); } }
  function full() { var f = document.fullscreenElement; (f ? document.exitFullscreen() : (el.requestFullscreen ? el.requestFullscreen() : Promise.reject())).catch(function () {}); }
  function open(tid, n) {
    if (!TOP[tid]) return false; close(); id = tid; S = build(tid); i = Math.max(0, Math.min(S.length - 1, (+n || 1) - 1));
    el = document.createElement('div'); el.className = 'sl-wrap'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', T(TOP[tid].n) + ' — slaydlar');
    el.innerHTML = '<div class="sl-top"><a class="sl-x" href="#/dars/' + esc(tid) + '" aria-label="' + H('Darsga qaytish') + '">✕</a><b>' + H(TOP[tid].no + '-mavzu. ' + TOP[tid].n) + '</b><span class="sl-sp"></span><span class="sl-no"></span><button class="sl-fs" type="button" aria-label="' + H('Toʻliq ekran') + '">⛶</button></div><div class="sl-view"><div class="sl-stage"></div></div><div class="sl-bot"><button class="sl-prev" type="button" aria-label="' + H('Oldingi') + '">◀</button><span class="sl-bar"><i></i></span><button class="sl-next" type="button" aria-label="' + H('Keyingi') + '">▶</button></div>';
    document.body.appendChild(el); document.documentElement.style.overflow = 'hidden';
    el.querySelector('.sl-prev').onclick = function () { go(-1); }; el.querySelector('.sl-next').onclick = function () { go(1); }; el.querySelector('.sl-fs').onclick = full;
    el.querySelector('.sl-view').onclick = function (e) { if (e.target.closest('a,button')) return; var r = this.getBoundingClientRect(); go(e.clientX < r.left + r.width * 0.3 ? -1 : 1); };
    el.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }, { passive: true });
    addEventListener('keydown', key); draw(); return true;
  }
  addEventListener('hashchange', function () { if (el && !/^#\/slayd\//.test(location.hash)) close(); });
  window.ATO_SLAYD = { open: open, close: close, build: build, cur: function () { return el ? id : null; }, idx: function () { return el ? i : -1; } };
})();
