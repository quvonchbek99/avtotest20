/* avtotest20 — o'quvchi va o'qituvchi ilovasi (sayt va Telegram Mini App).
   Ma'lumotlar: ../hisob.js (window.kaCloud) orqali Firebase. Testlar ../kurs/ da ishlanadi (#/vazifa/<id>), jonli dars ../dars/ da. */
(function () {
  'use strict';
  var V = document.getElementById('v'), NAV = document.getElementById('nav'), M = window.AT20_MAVZU || { topics: [], tickets: 40 };
  var TG = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData ? window.Telegram.WebApp : null;
  var K = null, ST = null, D = null, loading = null;
  var LIVE_MS = 15 * 60000, OY = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];

  /* ---------- yordamchilar ---------- */
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(t) { var e = document.getElementById('toast'); e.textContent = t; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(function () { e.className = ''; }, 2600); }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function dstr(d) { d = d instanceof Date ? d : new Date(d); return p2(d.getDate()) + '.' + p2(d.getMonth() + 1) + '.' + d.getFullYear(); }
  function dtstr(d) { d = d instanceof Date ? d : new Date(d); return dstr(d) + ', ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function pct(c, t) { return t ? Math.round(c * 100 / t) : 0; }
  function me() { return window.kaAccount && window.kaAccount.me(); }
  function isT() { var s = ST || (D && D.st); return !!(s && (s.teacher || s.admin)); }
  function tname(id) { var t = M.topics.filter(function (x) { return x.id === id; })[0]; return t ? t.no + '-mavzu. ' + t.n : id; }
  function err(x) { console.warn(x); toast(x && x.code === 'permission-denied' ? 'Ruxsat yoʻq' : 'Xatolik: internetni tekshiring'); }
  function abs(u) { return new URL(u, location.href).href; }
  function openDars(u) { if (TG) TG.openLink(abs(u)); else location.href = u; }
  function copy(t) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('Nusxa olindi'); }, function () { prompt('Nusxa oling:', t); }); }
  function initials(n) { return (String(n || '?').trim()[0] || '?').toUpperCase(); }
  function seg(id, items, cur) { return '<div class="seg" id="' + id + '">' + items.map(function (x) { return '<button data-k="' + x[0] + '" class="' + (x[0] === cur ? 'on' : '') + '">' + E(x[1]) + '</button>'; }).join('') + '</div>'; }
  function onSeg(id, f) { var s = document.getElementById(id); if (s) s.onclick = function (e) { var b = e.target.closest('button'); if (b) f(b.getAttribute('data-k')); }; }
  function empty(ico, t) { return '<div class="empty"><div>' + ico + '</div><p>' + E(t) + '</p></div>'; }
  function busy(t) { V.innerHTML = '<p class="mut" style="padding:30px 0;text-align:center">' + E(t || 'Yuklanmoqda…') + '</p>'; }

  /* ---------- mavzu (yorug'/qorong'i) va Telegram ---------- */
  function theme() {
    var t = localStorage.getItem('at20.theme') || 'system', dark = t === 'dark' || (t === 'system' && (TG ? TG.colorScheme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches));
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (TG) { try { TG.setHeaderColor(dark ? '#0f1522' : '#eef2f8'); TG.setBackgroundColor(dark ? '#0f1522' : '#eef2f8'); } catch (e) {} }
  }
  if (TG) { TG.ready(); TG.expand(); TG.onEvent('themeChanged', theme); TG.BackButton.onClick(function () { history.length > 1 ? history.back() : (location.hash = '#/'); }); }
  theme(); matchMedia('(prefers-color-scheme: dark)').addEventListener && matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);

  /* ---------- ma'lumot ---------- */
  function cloud() { return K ? Promise.resolve(K) : window.kaAccount.cloud().then(function (k) { K = k; return k; }); }
  function loadAll(force) {
    if (D && !force) return Promise.resolve(D);
    if (loading && !force) return loading;
    loading = cloud().then(function (k) {
      if (!k) throw { code: 'sozlanmagan' };
      return window.kaAccount.status(force ? 0 : undefined).then(function (s) { ST = s; return k; });
    }).then(function (k) {
      var gP = isT() ? k.teacherGroups() : k.myGroups();
      return gP.then(function (all) {
        var groups = all.filter(function (g) { return !g.pending; }), pend = all.filter(function (g) { return g.pending; });
        var gids = groups.map(function (g) { return g.id; });
        return Promise.all([k.assignmentsFor(gids), k.attendanceFor(gids), isT() ? [] : k.myResults(), isT() ? [] : k.mySubmissions(), isT() ? { v: {} } : k.progress()]).then(function (r) {
          var myU = (me() || {}).cloud; if (!isT()) r[0] = r[0].filter(function (a) { return !a.to || !a.to.length || a.to.indexOf(myU) >= 0 || a.to.indexOf(ST && ST.uid) >= 0; });
          D = { uid: (me() || {}).cloud, st: ST, groups: groups, pend: pend, gids: gids, as: r[0].sort(function (a, b) { return (b.at || 0) - (a.at || 0); }), att: r[1], res: r[2], subs: r[3], prog: r[4] || { v: {} }, t: Date.now() };
          return D;
        });
      });
    });
    loading.then(function () { loading = null; }, function () { loading = null; });
    return loading;
  }
  function bestFor(aid) { var b = null; (D.res || []).forEach(function (r) { var m = /^a20v:([^:]+):/.exec(r.topic); if (m && m[1] === aid && !/\(xatolar\)$/.test(r.topic)) { var p = pct(r.correct, r.total); if (!b || p > b.p) b = { p: p, c: r.correct, t: r.total, at: r.at }; } }); return b; }
  function subFor(aid) { return (D.subs || []).filter(function (s) { return s.aid === aid; })[0] || null; }
  function notifCard() { if (!('Notification' in window) || TG) return ''; var p = Notification.permission; if (p === 'denied') return ''; return '<div class="card"><div class="row"><span style="font-size:26px">🔔</span><span class="tx" style="flex:1"><b>Bildirishnomalar</b><br><span class="mut sm">' + (p === 'granted' ? 'Yoqilgan: sayt ochiq turganda yangi vazifa va jonli dars haqida xabar beriladi.' : 'Yangi vazifa berilganda va dars boshlanganda xabar olish.') + '</span></span>' + (p === 'granted' ? '' : '<button class="btn p" id="nt">Yoqish</button>') + '</div></div>'; }
  function bindNotif() { var b = document.getElementById('nt'); if (b) b.onclick = function () { Notification.requestPermission().then(function (r) { if (r === 'granted') { toast('Bildirishnomalar yoqildi ✓'); watch(); } route(); }); }; }
  function notify(t, b, url) { toast(t); if (!('Notification' in window) || Notification.permission !== 'granted' || !document.hidden) return; try { var n = new Notification(t, { body: b || '', icon: '../logo.svg', tag: t }); n.onclick = function () { focus(); if (url) location.hash = url; n.close(); }; } catch (e) {} }
  function checkNew() { if (!D || isT()) return; var seen; try { seen = JSON.parse(localStorage.getItem('at20.seen') || 'null'); } catch (e) {} var ids = D.as.map(function (a) { return a.id; }), lv = liveGroups().map(function (g) { return g.live.code; });
    if (seen) { D.as.filter(function (a) { return seen.a.indexOf(a.id) < 0; }).slice(0, 3).forEach(function (a) { notify('🆕 Yangi ' + (a.type === 'hw' ? 'uy vazifa' : 'test') + ': ' + a.title, gname(a.gid), '#/' + (a.type === 'hw' ? 'uyvazifa' : 'testlar')); }); liveGroups().filter(function (g) { return (seen.l || []).indexOf(g.live.code) < 0; }).forEach(function (g) { notify('🔴 Jonli dars boshlandi', g.name + (g.live.topic ? ' · ' + g.live.topic : ''), '#/jonli'); }); }
    try { localStorage.setItem('at20.seen', JSON.stringify({ a: ids, l: lv })); } catch (e) {} }
  function watch() { if (watch.t || isT()) return; watch.t = setInterval(function () { if (!me() || isT()) return; if (document.hidden && !(('Notification' in window) && Notification.permission === 'granted')) return; loadAll(true).then(function () { checkNew(); var h = (location.hash || '#/'); if (!document.hidden && (h === '#/' || h === '#/jonli' || h === '#/testlar' || h === '#/uyvazifa') && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) route(); }, function () {}); }, 90000); }
  function liveGroups() { return (D.groups || []).filter(function (g) { return g.live && g.live.code && Date.now() - (g.live.at || 0) < LIVE_MS; }); }
  function gname(gid) { var g = (D.groups || []).filter(function (x) { return x.id === gid; })[0]; return g ? g.name : ''; }

  /* ---------- pastki menyu ---------- */
  var IC = { home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/>', test: '<path d="m9 11 3 3 9-9"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>', live: '<path d="m22 8-6 4 6 4z"/><rect x="2" y="6" width="14" height="12" rx="2"/>', hw: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h4"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>', book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>', task: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>' };
  function svg(k) { return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>'; }
  function nav(cur) {
    var items = isT() ? [['', 'users', 'Guruhlar'], ['kurs', 'book', 'Kurs'], ['jonli', 'live', 'Jonli dars', 'c'], ['vazifalar', 'task', 'Vazifalar'], ['profil', 'user', 'Profil']]
      : [['', 'home', 'Bosh sahifa'], ['testlar', 'test', 'Testlar'], ['jonli', 'live', 'Jonli dars', 'c'], ['uyvazifa', 'hw', 'Uy vazifa'], ['profil', 'user', 'Profil']];
    NAV.innerHTML = items.map(function (x) { return '<a href="#/' + x[0] + '" class="' + (x[3] || '') + (x[0] === cur ? ' on' : '') + '"' + (x[0] === cur ? ' aria-current="page"' : '') + '><span class="i" aria-hidden="true">' + svg(x[1]) + '</span>' + x[2] + '</a>'; }).join('');
    NAV.hidden = false;
  }

  /* ---------- kirish ---------- */
  function welcome(cfgYoq) {
    NAV.hidden = true;
    V.innerHTML = '<div style="text-align:right;padding:8px 2px 0" data-til-joy></div><div style="text-align:center;padding:24px 6px 10px"><img src="../logo.svg" width="96" height="96" alt=""><h1>avtotest20</h1><p class="mut">Yoʻl harakati qoidalari 2026: rasmli darslar, testlar, uy vazifa, davomat va jonli dars — bitta ilovada.</p></div>' +
      (cfgYoq ? '<div class="card"><b>Sayt sozlanmoqda.</b><p class="mut">Hisoblar tez orada ishlay boshlaydi.</p></div>' :
      '<div class="card"><button class="btn p w" id="in">Kirish</button><div style="height:10px"></div><button class="btn w" id="reg">Roʻyxatdan oʻtish</button><div style="height:10px"></div><button class="btn w" id="meh">👀 Roʻyxatdan oʻtmasdan kirish</button><p class="mut sm" style="text-align:center">Oʻqituvchilar ham shu yerda roʻyxatdan oʻtadi — administrator tasdiqlagach oʻqituvchi menyusi ochiladi.</p></div>') +
      '<div class="card"><h3>🎥 Jonli darsga loginsiz kirish</h3><p class="mut sm">Ustoz bergan 6 harfli xona kodini yozing — ismingizni kiritasiz, ustoz ruxsat bergach darsga qoʻshilasiz.</p><form id="gk" class="row"><input id="gkc" maxlength="6" placeholder="ABCDEF" autocapitalize="characters" style="flex:1;text-transform:uppercase;letter-spacing:3px"><button class="btn p">Kirish</button></form></div>' +
      '<a class="it" href="../kurs/"><span class="ico">🚗</span><span class="tx"><b>Kursni koʻrish</b><span>31 mavzu, rasmli darslar va slaydlar</span></span><span class="ch">›</span></a>';
    var a = document.getElementById('in'), b = document.getElementById('reg');
    if (a) a.onclick = function () { window.kaAccount.open('in'); };
    if (b) b.onclick = function () { window.kaAccount.open('reg'); };
    var mh = document.getElementById('meh'); if (mh) mh.onclick = function () { try { localStorage.setItem('at20.mehmon', '1'); } catch (e) {} guest(); };
    var gk = document.getElementById('gk'); if (gk) gk.onsubmit = function (e) { e.preventDefault(); var c = document.getElementById('gkc').value.trim().toUpperCase(); if (!/^[A-Z]{6}$/.test(c)) { toast('Kod 6 ta harf boʻladi'); return; } openDars('../dars/#' + c); };
  }

  var PLAY = /avtotest20-app\/\S+ play/.test(navigator.userAgent);
  /* ---------- MEHMON (hisobsiz) ---------- */
  function guest() {
    NAV.hidden = true;
    var L = window.AT20_DARAJA ? window.AT20_DARAJA.of(null) : null;
    V.innerHTML = '<div class="hi"><span class="av">👀</span><div><h1>Mehmon rejimi</h1><p>Natijalar faqat shu telefonda saqlanadi</p></div></div>' +
      (L ? '<div class="card">' + window.AT20_DARAJA.card(L) + '</div>' : '') +
      '<a class="it" href="../kurs/"><span class="ico">🚗</span><span class="tx"><b>Kurs — 31 mavzu</b><span>Video, kitob matni, kartochkalar va mavzu testlari</span></span><span class="ch">›</span></a>' +
      '<a class="it" href="../kurs/#/imtihon"><span class="ico">📝</span><span class="tx"><b>Imtihon (20 savol)</b><span>Haqiqiy imtihondek: 3-xatoda toʻxtaydi</span></span><span class="ch">›</span></a>' +
      '<a class="it" href="../kurs/#/xatolar"><span class="ico">❗</span><span class="tx"><b>Xatolarim</b><span>Xato qilgan savollarni qayta yechish</span></span><span class="ch">›</span></a>' +
      '<div class="card"><h3>🎥 Jonli darsga kod bilan kirish</h3><form id="gk" class="row"><input id="gkc" maxlength="6" placeholder="ABCDEF" autocapitalize="characters" style="flex:1;text-transform:uppercase;letter-spacing:3px"><button class="btn p">Kirish</button></form></div>' +
      '<a class="it" href="../qollab/"><span class="ico">❤️</span><span class="tx"><b>' + (PLAY ? 'Biz bilan' : 'Qoʻllab-quvvatlash') + '</b><span>' + (PLAY ? 'Ijtimoiy tarmoqlar · darajalar' : 'Click, Payme, karta · ijtimoiy tarmoqlar') + '</span></span><span class="ch">›</span></a>' +
      '<div class="card"><h3>Hisob ochsangiz</h3><p class="mut sm">Natijalaringiz hamma qurilmada saqlanadi, ustozga boradi, guruhga qoʻshilasiz va uy vazifa olasiz.</p><button class="btn p w" id="reg">Roʻyxatdan oʻtish</button><div style="height:8px"></div><button class="btn w" id="in">Kirish</button><div style="height:8px"></div><button class="btn w" id="out">Mehmon rejimidan chiqish</button></div>';
    document.getElementById('in').onclick = function () { window.kaAccount.open('in'); };
    document.getElementById('reg').onclick = function () { window.kaAccount.open('reg'); };
    document.getElementById('out').onclick = function () { try { localStorage.removeItem('at20.mehmon'); } catch (e) {} welcome(false); };
    document.getElementById('gk').onsubmit = function (e) { e.preventDefault(); var c = document.getElementById('gkc').value.trim().toUpperCase(); if (!/^[A-Z]{6}$/.test(c)) { toast('Kod 6 ta harf boʻladi'); return; } openDars('../dars/#' + c); };
  }

  /* ---------- O'QUVCHI: bosh sahifa ---------- */
  var period = localStorage.getItem('at20.period') || '30', calM = null;
  function inP(t) { if (!t) return period === 'all'; t = +new Date(t); return period === 'all' || Date.now() - t <= (+period) * 864e5; }
  function stats() {
    var u = me().cloud, a = { s: 0, n: 0 }, hw = { s: 0, n: 0 }, ts = [], vid = 0;
    D.att.forEach(function (x) { if (!x.marks || !(u in x.marks) || !inP(new Date(x.date))) return; a.n++; if (x.marks[u]) a.s++; });
    D.as.forEach(function (x) {
      if (!inP(x.at)) return;
      if (x.type === 'hw') { if (x.due && x.due > Date.now() && !subFor(x.id)) return; hw.n++; if (subFor(x.id)) hw.s++; }
      else { var b = bestFor(x.id); if (b) ts.push(b.p); else if (x.due && x.due < Date.now()) ts.push(0); }
    });
    Object.keys(D.prog.v || {}).forEach(function (k) { if (inP(D.prog.v[k])) vid++; });
    var o = { att: a.n ? pct(a.s, a.n) : null, hw: hw.n ? pct(hw.s, hw.n) : null, test: ts.length ? Math.round(ts.reduce(function (x, y) { return x + y; }, 0) / ts.length) : null, vid: pct(vid, M.topics.length || 31) };
    var v = [o.att, o.hw, o.test, o.vid].filter(function (x) { return x != null; });
    o.all = v.length ? Math.round(v.reduce(function (x, y) { return x + y; }, 0) / v.length) : 0;
    return o;
  }
  function ring(o) {
    var C = [['#0b5ed7', '#cfe0f7', o.att], ['#ffc20e', '#fde6bf', o.hw], ['#1f9d55', '#c9ecd6', o.test], ['#64b5f6', '#d9ecfc', o.vid]], R = 80, cx = 100, cy = 100, s = '';
    function pt(a) { var r = (a - 90) * Math.PI / 180; return [cx + R * Math.cos(r), cy + R * Math.sin(r)]; }
    function arc(a0, a1, col, w) { if (a1 - a0 < 0.5) return ''; var p = pt(a0), q = pt(a1); return '<path d="M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'A' + R + ' ' + R + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
    C.forEach(function (c, i) { var a0 = i * 90 + 8, a1 = i * 90 + 82; s += arc(a0, a1, c[1], 12); if (c[2]) s += arc(a0, a0 + (a1 - a0) * Math.min(100, c[2]) / 100, c[0], 18); });
    return '<div class="ring"><svg viewBox="0 0 200 200" role="img" aria-label="Umumiy natija ' + o.all + ' foiz">' + s + '</svg><b><span>' + o.all + '<span style="font-size:20px">%</span><small>umumiy</small></span></b></div>';
  }
  function topicBest(res) { var b = {}; (res || []).forEach(function (r) { var t = String(r.topic || ''); if (/\(xatolar\)$/.test(t)) return; var m = /(\d+)-mavzu/.exec(t); if (!m) return; var p = pct(r.correct, r.total); if (b[m[1]] == null || p > b[m[1]]) b[m[1]] = p; }); return b; }
  function goal(o) { var g = o.all < 70 ? 70 : o.all < 90 ? 90 : 100; if (o.all >= 100) return '<p class="goal">🎉 Maksimal natija!</p>'; var w = [['Davomat', o.att], ['Uy vazifa', o.hw], ['Testlar', o.test], ['Oʻqilgan mavzular', o.vid]].filter(function (x) { return x[1] != null; }).sort(function (a, b) { return a[1] - b[1]; })[0];
    return '<p class="goal">🎯 Keyingi maqsad: <b>' + g + '%</b>' + (w ? ' — eng koʻp yordam beradi: <b>' + w[0] + '</b> (' + w[1] + '%)' : '') + '</p>'; }
  function weak() { var b = topicBest(D.res), L = Object.keys(b).filter(function (k) { return b[k] < 90; }).sort(function (x, y) { return b[x] - b[y]; }).slice(0, 4);
    if (!L.length) return Object.keys(b).length ? '<div class="card"><h2>Zaif mavzular</h2><p class="mut">Ishlagan mavzularingizning hammasidan 90% va undan yuqori — barakalla! 💪</p></div>' : '';
    return '<div class="card"><h2>Zaif mavzular</h2><p class="mut sm">Testda 90% dan past chiqqan mavzular — qayta oʻqib, testni yana ishlang.</p>' + L.map(function (no) { var t = M.topics.filter(function (x) { return String(x.no) === no; })[0]; if (!t) return ''; return '<a class="it" href="../kurs/#/dars/' + encodeURIComponent(t.id) + '"><span class="ico r pc">' + b[no] + '%</span><span class="tx"><b>' + E(t.no + '. ' + t.n) + '</b><span>Darsni takrorlash va testni qayta ishlash</span></span><span class="ch">›</span></a>'; }).join('') + '</div>'; }
  function streakBest() { var a = activeDays(), best = 0, cur = 0; Object.keys(a).sort().forEach(function (k, i, arr) { var prev = i ? new Date(arr[i - 1]) : null; cur = prev && (new Date(k) - prev) / 864e5 === 1 ? cur + 1 : 1; best = Math.max(best, cur); }); return best; }
  function badges() { var r = (D.res || []).filter(function (x) { return !/\(xatolar\)$/.test(String(x.topic)); }), rd = Object.keys((D.prog && D.prog.v) || {}).length, sb = streakBest(), er = (M.exam && M.exam.err) || 2;
    var B = [['🚀', 'Birinchi test', r.length >= 1], ['🎯', '100% natija', r.some(function (x) { return x.total && x.correct === x.total; })], ['📖', '5 ta mavzu oʻqildi', rd >= 5], ['🎫', 'Bilet topshirildi', r.some(function (x) { return /Bilet/.test(x.topic) && x.total - x.correct <= er; })], ['🔥', '7 kun ketma-ket', sb >= 7], ['🏅', 'Hamma 31 mavzu', rd >= (M.topics.length || 31)], ['🏁', 'Yakuniy imtihon', r.some(function (x) { return /Yakuniy/.test(x.topic) && x.total - x.correct <= er; })]];
    var n = B.filter(function (x) { return x[2]; }).length;
    return '<div class="card"><div class="row"><h2 style="margin:0">Nishonlarim</h2><span class="sp"></span><span class="pill y">' + n + ' / ' + B.length + '</span></div><div class="bdgs">' + B.map(function (x) { return '<div class="bd' + (x[2] ? ' on' : '') + '" title="' + E(x[1]) + '"><span>' + x[0] + '</span><small>' + E(x[1]) + '</small></div>'; }).join('') + '</div></div>'; }
  function xatoN() { try { var n = JSON.parse(localStorage.getItem('ato.xato') || '[]').length; return n ? n + ' ta savolni qayta yechish' : 'Xato qilingan savollar'; } catch (e) { return 'Xato qilingan savollar'; } }
  function tile(col, v, t) { return '<div class="tile"><b><i style="background:' + col + '"></i>' + (v == null ? '—' : v + '%') + '</b><span>' + t + '</span></div>'; }
  function chart() {
    var r = (D.res || []).filter(function (x) { return x.at && !/\(xatolar\)$/.test(x.topic); }).sort(function (a, b) { return a.at - b.at; }).slice(-10);
    if (!r.length) return '<p class="mut sm">Hali test ishlanmagan.</p>';
    var w = 320, h = 130, bw = Math.min(28, (w - 20) / r.length - 6), s = '';
    r.forEach(function (x, i) { var p = pct(x.correct, x.total), bh = Math.max(3, p / 100 * (h - 24)), xx = 10 + i * ((w - 20) / r.length) + ((w - 20) / r.length - bw) / 2, col = p >= 80 ? '#1f9d55' : p >= 60 ? '#ffc20e' : '#d63a3a';
      var nm = String(x.topic).replace(/^a20v:[^:]+: /, '').replace(/^avtotestonline: ([A-Z]{6}: )?/, '');
      s += '<g><title>' + E(nm + ' — ' + p + '% · ' + dtstr(x.at)) + '</title><rect x="' + xx.toFixed(1) + '" y="' + (h - 14 - bh).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="5" fill="' + col + '"/><text x="' + (xx + bw / 2).toFixed(1) + '" y="' + (h - 18 - bh).toFixed(1) + '" font-size="10" text-anchor="middle" fill="currentColor">' + p + '</text></g>'; });
    var f = pct(r[r.length - 1].correct, r[r.length - 1].total) - pct(r[0].correct, r[0].total);
    return '<div class="row"><span class="mut sm">Oxirgi ' + r.length + ' ta test (foiz)</span><span class="sp"></span>' + (r.length > 1 ? '<span class="pill ' + (f >= 0 ? 'g' : 'r') + '">' + (f >= 0 ? '+' : '') + f + '%</span>' : '') + '</div><svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Test natijalari">' + s + '<line x1="6" x2="' + (w - 6) + '" y1="' + (h - 14) + '" y2="' + (h - 14) + '" stroke="currentColor" opacity=".2"/></svg>';
  }
  function activeDays() {
    var s = {}; function add(t) { if (t) s[iso(new Date(t))] = 1; }
    (D.res || []).forEach(function (r) { add(r.at); }); (D.subs || []).forEach(function (r) { add(r.at); }); Object.keys(D.prog.v || {}).forEach(function (k) { add(D.prog.v[k]); });
    return s;
  }
  function calendar() {
    var a = activeDays(), now = new Date(), m = calM || new Date(now.getFullYear(), now.getMonth(), 1), first = (m.getDay() + 6) % 7, n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), h = '', cnt = 0;
    ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'].forEach(function (d) { h += '<span>' + d + '</span>'; });
    for (var i = 0; i < first; i++) h += '<span></span>';
    for (var d = 1; d <= n; d++) { var k = iso(new Date(m.getFullYear(), m.getMonth(), d)), on = a[k]; if (on) cnt++; h += '<i class="' + (on ? 'on' : '') + (k === iso(now) ? ' td' : '') + '">' + d + '</i>'; }
    var st = 0, best = 0, cur = 0, x = new Date(now); while (a[iso(x)]) { st++; x.setDate(x.getDate() - 1); }
    Object.keys(a).sort().forEach(function (k, i, arr) { var prev = i ? new Date(arr[i - 1]) : null, dd = new Date(k); cur = prev && (dd - prev) / 864e5 === 1 ? cur + 1 : 1; best = Math.max(best, cur); });
    return '<div class="row"><button class="btn" id="cp" aria-label="Oldingi oy">‹</button><b>' + OY[m.getMonth()] + ' ' + m.getFullYear() + '</b><button class="btn" id="cn" aria-label="Keyingi oy">›</button><span class="sp"></span><span class="pill y">🏆 ' + st + ' kun ketma-ket</span></div><div class="cal" style="margin-top:10px">' + h + '</div><p class="mut sm">Bu oyda ' + cnt + ' faol kun · Eng uzun seriya: ' + best + ' kun</p>';
  }
  function liveBanner() { return liveGroups().map(function (g) { return '<a class="live" href="#" data-live="' + E(g.live.code) + '"><span class="dot"></span><span><b>Jonli dars boshlandi</b><span class="sm">' + E(g.name) + (g.live.topic ? ' · ' + E(g.live.topic) : '') + '</span></span><span class="go">Qoʻshilish</span></a>'; }).join(''); }
  function bindLive() { Array.prototype.forEach.call(V.querySelectorAll('[data-live]'), function (a) { a.onclick = function (e) { e.preventDefault(); openDars('../dars/#' + a.getAttribute('data-live')); }; }); }
  function missed() {
    var now = Date.now(), out = [];
    D.as.forEach(function (a) {
      var done = a.type === 'hw' ? subFor(a.id) : bestFor(a.id);
      if (done) return;
      out.push('<a class="it" href="' + (a.type === 'hw' ? '#/uy/' + a.id : '../kurs/#/vazifa/' + a.id) + '"><span class="ico ' + (a.due && a.due < now ? 'r' : 'y') + '">' + (a.type === 'hw' ? '📋' : '📝') + '</span><span class="tx"><b>' + E(a.title) + '</b><span>' + E(gname(a.gid)) + (a.due ? ' · ' + (a.due < now ? 'muddati oʻtdi ' : 'muddat: ') + dtstr(a.due) : '') + '</span></span><span class="ch">›</span></a>');
    });
    return out.slice(0, 6).join('');
  }
  function sHome() {
    nav('');
    var u = me(), o = stats(), g = D.groups.map(function (x) { return x.name; }).join(', ');
    var h = '<div class="hi"><span class="av">' + E(initials(u.name)) + '</span><div><h1>Salom, ' + E(String(u.name).split(' ')[0]) + ' 👋</h1><p>' + E(g || 'Guruhga qoʻshilmagansiz') + '</p></div></div>' + liveBanner() + (window.AT20_DARAJA ? '<a class="card" href="../qollab/" style="display:block;text-decoration:none;color:inherit">' + window.AT20_DARAJA.card(window.AT20_DARAJA.of(u)) + '</a>' : '');
    if (D.pend && D.pend.length) h += '<a class="it" href="#/profil"><span class="ico y">⏳</span><span class="tx"><b>Ustoz tasdiqlashini kuting</b><span>' + E(D.pend.map(function (g) { return g.name; }).join(', ')) + ' — ustoz qabul qilgach vazifalar ochiladi</span></span><span class="ch">›</span></a>';
    if (!D.groups.length && !(D.pend && D.pend.length)) h += '<a class="it" href="#/profil"><span class="ico y">🔑</span><span class="tx"><b>Guruhga qoʻshiling</b><span>Ustozingiz bergan 6 harfli kodni kiriting</span></span><span class="ch">›</span></a>';
    var s0 = ST || D.st; if (s0 && s0.rol === 'oqituvchi' && !isT()) h += '<div class="card"><b>Oʻqituvchi soʻrovingiz tasdiq kutmoqda.</b><p class="mut sm">Administrator tasdiqlagach, oʻqituvchi menyusi ochiladi.</p></div>';
    var rd = (D.prog && D.prog.v) || {}, nx = M.topics.filter(function (x) { return !rd[x.id]; })[0];
    if (nx) h += '<a class="nxt" href="../kurs/#/dars/' + encodeURIComponent(nx.id) + '" style="background-image:linear-gradient(180deg,#0000 35%,#06102ae6),url(../kurs/img/s/' + encodeURIComponent(nx.id) + '.jpg)"><span class="b">' + (Object.keys(rd).length ? 'Davom etish' : 'Boshlash') + ' · ' + nx.no + '-mavzu</span><b>' + E(nx.n) + '</b><small>' + Object.keys(rd).length + ' / ' + M.topics.length + ' mavzu oʻqildi · ' + nx.k + ' ta savol ▶</small></a>';
    else h += '<a class="it" href="../kurs/#/imtihon"><span class="ico g">🏁</span><span class="tx"><b>Hamma mavzular oʻqildi!</b><span>Endi yakuniy imtihonni topshiring</span></span><span class="ch">›</span></a>';
    h += '<div class="card"><h2>Mening natijam</h2>' + seg('per', [['7', '7 kun'], ['30', '30 kun'], ['all', 'Hammasi']], period) + '<div class="prog" style="margin-top:12px">' + ring(o) + '<div class="tiles">' +
      tile('#0b5ed7', o.att, 'Davomat') + tile('#ffc20e', o.hw, 'Uy vazifa') + tile('#1f9d55', o.test, 'Testlar') + tile('#64b5f6', o.vid, 'Oʻqilgan mavzular') + '</div></div><p class="mut sm" style="margin:10px 0 0">Umumiy foiz — davomat, uy vazifa, testlar va oʻqilgan mavzularning oʻrtachasi.</p>' + goal(o) + '</div><a class="it" href="#/statistika"><span class="ico g">📈</span><span class="tx"><b>Mening statistikam</b><span>31 mavzu, haftalik oʻsish, jonli dars javoblari</span></span><span class="ch">›</span></a>' + weak() + badges();
    h += '<div class="card"><h2>Natijalar</h2>' + chart() + '</div>';
    var ms = missed(); if (ms) h += '<h2>Bajarilmagan</h2>' + ms;
    h += '<div class="card"><h2>Faollik</h2><div id="calw">' + calendar() + '</div></div>';
    h += '<a class="it" href="../kurs/"><span class="ico g">🚗</span><span class="tx"><b>Mavzular, biletlar va imtihon</b><span>31 mavzu, slaydlar, biletlar, yakuniy imtihon</span></span><span class="ch">›</span></a>';
    V.innerHTML = h; bindLive();
    onSeg('per', function (k) { period = k; localStorage.setItem('at20.period', k); sHome(); });
    function cb() { var p = document.getElementById('cp'), n = document.getElementById('cn'), now = new Date(), m = calM || new Date(now.getFullYear(), now.getMonth(), 1);
      p.onclick = function () { calM = new Date(m.getFullYear(), m.getMonth() - 1, 1); document.getElementById('calw').innerHTML = calendar(); cb(); };
      n.onclick = function () { calM = new Date(m.getFullYear(), m.getMonth() + 1, 1); document.getElementById('calw').innerHTML = calendar(); cb(); }; }
    cb();
  }

  /* ---------- O'QUVCHI: testlar va uy vazifa ---------- */
  var tab = { t: 'faol', h: 'faol' };
  function sTests() {
    nav('testlar');
    var now = Date.now(), L = D.as.filter(function (a) { return a.type === 'test'; }), act = [], his = [];
    L.forEach(function (a) { var b = bestFor(a.id); if (!b && (!a.due || a.due > now)) act.push(a); else his.push(a); });
    var cur = tab.t === 'faol' ? act : his;
    var h = '<h1>Testlar</h1>' + seg('tt', [['faol', 'Faol (' + act.length + ')'], ['tarix', 'Tarix']], tab.t) + '<div style="height:12px"></div>';
    h += cur.length ? cur.map(function (a) { var b = bestFor(a.id);
      return '<a class="it" href="../kurs/#/vazifa/' + a.id + '"><span class="ico ' + (b ? (b.p >= 80 ? 'g' : 'y') : a.due && a.due < now ? 'r' : '') + '">📝</span><span class="tx"><b>' + E(a.title) + '</b><span>' + E(gname(a.gid)) + (a.due ? ' · ' + (a.due < now ? 'muddati oʻtdi' : 'muddat: ' + dtstr(a.due)) : '') + '</span></span>' + (b ? '<span class="pill ' + (b.p >= 80 ? 'g' : b.p >= 60 ? 'y' : 'r') + '">' + b.p + '%</span>' : a.due && a.due < now ? '<span class="pill r">0%</span>' : '<span class="ch">›</span>') + '</a>'; }).join('')
      : empty('🗂️', tab.t === 'faol' ? 'Hozircha faol test yoʻq. Mustaqil mashq qilish uchun mavzularni oching.' : 'Tarix boʻsh.');
    h += '<h2>Mustaqil mashq</h2><div class="qa big"><a href="../kurs/#/bilet/' + (1 + Math.floor(Math.random() * (M.tickets || 40))) + '"><span>🎫</span><b>Tasodifiy bilet</b><small>20 savol, haqiqiy imtihondek</small></a><a href="../kurs/#/imtihon"><span>🏁</span><b>Yakuniy imtihon</b><small>Xatolar chegarasi bilan</small></a><a href="../kurs/#/xatolar"><span>❗</span><b>Xatolarim</b><small>' + xatoN() + '</small></a><a href="../kurs/"><span>📚</span><b>31 mavzu</b><small>Darslar va biletlar</small></a></div>';
    V.innerHTML = h; onSeg('tt', function (k) { tab.t = k; sTests(); });
  }
  function sHw() {
    nav('uyvazifa');
    var now = Date.now(), L = D.as.filter(function (a) { return a.type === 'hw'; }), act = [], his = [];
    L.forEach(function (a) { var s = subFor(a.id); if (!s && (!a.due || a.due > now)) act.push(a); else his.push(a); });
    var cur = tab.h === 'faol' ? act : his;
    var h = '<h1>Uy vazifa</h1>' + seg('ht', [['faol', 'Faol (' + act.length + ')'], ['tarix', 'Tarix']], tab.h) + '<div style="height:12px"></div>';
    h += cur.length ? cur.map(function (a) { var s = subFor(a.id);
      return '<a class="it" href="#/uy/' + a.id + '"><span class="ico ' + (s ? 'g' : a.due && a.due < now ? 'r' : 'y') + '">📋</span><span class="tx"><b>' + E(a.title) + '</b><span>' + E(gname(a.gid)) + (a.due ? ' · muddat: ' + dtstr(a.due) : '') + '</span></span>' + (s && s.grade ? '<span class="pill g">' + s.grade + '</span>' : s ? '<span class="pill">Yuborildi</span>' : a.due && a.due < now ? '<span class="pill r">Topshirilmadi</span>' : '<span class="ch">›</span>') + '</a>'; }).join('')
      : empty('📭', tab.h === 'faol' ? 'Hozircha uy vazifa yoʻq.' : 'Tarix boʻsh.');
    V.innerHTML = h; onSeg('ht', function (k) { tab.h = k; sHw(); });
  }
  function sHwOne(aid) {
    nav('uyvazifa');
    var a = D.as.filter(function (x) { return x.id === aid; })[0]; if (!a) { V.innerHTML = empty('❓', 'Vazifa topilmadi'); return; }
    var s = subFor(aid), late = a.due && a.due < Date.now();
    V.innerHTML = '<a class="back" href="#/uyvazifa">← Uy vazifa</a><h1>' + E(a.title) + '</h1><p class="mut sm">' + E(gname(a.gid)) + (a.due ? ' · muddat: ' + dtstr(a.due) : '') + '</p>' +
      '<div class="card" style="white-space:pre-wrap">' + E(a.text || '—') + '</div>' +
      (s && s.grade ? '<div class="card"><b>Baho: <span class="pill g">' + s.grade + '</span></b>' + (s.note ? '<p>' + E(s.note) + '</p>' : '') + (s.voice && /^data:audio\//.test(s.voice) ? '<p class="mut sm" style="margin-bottom:4px">🎙 Ustozning ovozli izohi:</p><audio controls preload="none" src="' + s.voice + '"></audio>' : '') + '</div>' : '') +
      '<div class="card"><label class="l" for="ans">Javobingiz</label><textarea id="ans" maxlength="4000"' + (late ? ' disabled' : '') + '>' + E(s ? s.text : '') + '</textarea>' +
      (late ? '<p class="mut sm">Muddat tugagan — javobni oʻzgartirib boʻlmaydi.</p>' : '<button class="btn p w" id="snd" style="margin-top:10px">' + (s ? 'Qayta yuborish' : 'Yuborish') + '</button>' + (s && s.grade ? '<p class="mut sm">Qayta yuborsangiz, baho qaytadan qoʻyiladi.</p>' : '')) + '</div>';
    var b = document.getElementById('snd'); if (b) b.onclick = function () {
      var t = document.getElementById('ans').value.trim(); if (t.length < 2) { toast('Javobni yozing'); return; }
      b.disabled = true; K.submit(a, t).then(function () { toast('Yuborildi ✓'); return loadAll(true); }).then(function () { location.hash = '#/uyvazifa'; }, function (x) { b.disabled = false; err(x); });
    };
  }

  /* ---------- jonli dars ---------- */
  function sLive() {
    nav('jonli');
    var h = '<h1>Jonli dars</h1>';
    if (isT()) {
      h += '<p class="mut">Guruhni tanlab darsni boshlang — shu guruh oʻquvchilarida «Jonli dars boshlandi» tugmasi chiqadi.</p>';
      h += D.groups.length ? D.groups.map(function (g) { var on = g.live && Date.now() - (g.live.at || 0) < LIVE_MS;
        return '<div class="it"><span class="ico ' + (on ? 'r' : '') + '">🎥</span><span class="tx"><b>' + E(g.name) + '</b><span>' + (on ? '🔴 Hozir efirda · kod ' + E(g.live.code) : 'Dars yoʻq') + '</span></span><button class="btn p" data-st="' + g.id + '">' + (on ? 'Qaytish' : 'Boshlash') + '</button></div>'; }).join('')
        : empty('👥', 'Avval guruh oching (Guruhlar boʻlimi).');
      h += '<div class="card"><p class="mut sm">Xonada: kamera, mikrofon, elektron doska, slayd, ekran ulashish, test va soʻrovnoma. 30 kishigacha barqaror ishlaydi.</p><a class="btn w" href="#" id="free">Guruhsiz dars ochish</a></div>';
      V.innerHTML = h;
      Array.prototype.forEach.call(V.querySelectorAll('[data-st]'), function (b) { b.onclick = function () { openDars('../dars/?g=' + encodeURIComponent(b.getAttribute('data-st'))); }; });
      document.getElementById('free').onclick = function (e) { e.preventDefault(); openDars('../dars/'); };
      return;
    }
    var lg = liveGroups();
    h += lg.length ? liveBanner() : empty('📡', 'Hozir jonli dars yoʻq. Ustoz darsni boshlaganda shu yerda «Qoʻshilish» tugmasi chiqadi.') + notifCard();
    var nx0 = M.topics.filter(function (x) { return !((D.prog && D.prog.v) || {})[x.id]; })[0];
    if (!lg.length && nx0) h += '<a class="nxt" href="../kurs/#/dars/' + encodeURIComponent(nx0.id) + '" style="background-image:linear-gradient(180deg,#0000 35%,#06102ae6),url(../kurs/img/s/' + encodeURIComponent(nx0.id) + '.jpg)"><span class="b">Dars kutilayotganda · ' + nx0.no + '-mavzu</span><b>' + E(nx0.n) + '</b><small>Mavzuni oldindan oʻqib qoʻying ▶</small></a>';
    h += '<div class="card"><h3>Kod bilan kirish</h3><p class="mut sm">Ustoz xona kodini aytgan boʻlsa:</p><form id="kf" class="row"><input id="kc" maxlength="6" placeholder="ABCDEF" autocapitalize="characters" style="flex:1;text-transform:uppercase;letter-spacing:3px"><button class="btn p">Kirish</button></form></div>';
    h += '<a class="it" href="../kurs/"><span class="ico g">📚</span><span class="tx"><b>Mavzular va slaydlar</b><span>Jonli darsdan oldin takrorlang — 31 mavzu</span></span><span class="ch">›</span></a>';
    V.innerHTML = h; bindLive(); bindNotif();
    document.getElementById('kf').onsubmit = function (e) { e.preventDefault(); var c = document.getElementById('kc').value.trim().toUpperCase(); if (!/^[A-Z]{6}$/.test(c)) { toast('Kod 6 ta harf boʻladi'); return; } openDars('../dars/#' + c); };
  }

  /* ---------- profil ---------- */
  function sProfile() {
    nav('profil');
    var u = me(), th = localStorage.getItem('at20.theme') || 'system';
    var h = '<div class="card" style="text-align:center"><div class="av" style="width:84px;height:84px;font-size:36px;margin:0 auto 8px">' + E(initials(u.name)) + '</div><h2 style="margin:0">' + E(u.name) + ' <button class="btn" id="ed" style="min-height:34px;padding:4px 10px;font-size:14px" aria-label="Ismni oʻzgartirish">✏️</button></h2><p class="mut">Login: ' + E(u.login) + ' · ' + (isT() ? ((ST || D.st).admin ? 'Administrator' : 'Oʻqituvchi') : u.rol === 'oqituvchi' ? 'Oʻqituvchi (tasdiq kutilmoqda)' : 'Oʻquvchi') + '</p></div>';
    if (!isT()) {
      h += (D.pend && D.pend.length ? '<h2>Tasdiq kutilmoqda</h2>' + D.pend.map(function (g) { return '<div class="it"><span class="ico y">⏳</span><span class="tx"><b>' + E(g.name) + '</b><span>Ustoz ' + E(g.tname || '') + ' tasdiqlashi kerak</span></span><button class="btn bad" data-lv="' + g.id + '">Bekor</button></div>'; }).join('') : '') + '<h2>Guruhlarim</h2>' + (D.groups.length ? D.groups.map(function (g) { return '<div class="it"><span class="ico">👥</span><span class="tx"><b>' + E(g.name) + '</b><span>Ustoz: ' + E(g.tname || '—') + '</span></span><button class="btn bad" data-lv="' + g.id + '">Chiqish</button></div>'; }).join('') : '<p class="mut">Hali guruhga qoʻshilmagansiz.</p>');
      h += '<div class="card"><h3>Guruhga qoʻshilish</h3><form id="jf" class="row"><input id="jc" maxlength="6" placeholder="Kod: ABCDEF" autocapitalize="characters" style="flex:1;text-transform:uppercase;letter-spacing:3px"><button class="btn p">Qoʻshilish</button></form></div>';
    } else { h += '<div class="qa"><a href="#/oquvchilar"><span>🎓</span>Oʻquvchilar</a><a href="#/natijalar"><span>📊</span>Natijalar</a><a href="#/vazifalar"><span>📝</span>Vazifalar</a><a href="../tahlil/"><span>🧑‍🏫</span>Tahlil</a></div>'; }
    if (isT() && (ST || D.st || {}).admin) h += '<a class="it" href="../admin.html"><span class="ico y">🛡️</span><span class="tx"><b>Oʻqituvchilarni tasdiqlash</b><span>Administrator sahifasi</span></span><span class="ch">›</span></a>';
    h += '<a class="it" href="#" id="sec"><span class="ico">🔐</span><span class="tx"><b>Hisob xavfsizligi</b><span>Pochta va Telegram bogʻlash — login yoki parolni unutsangiz tiklash uchun</span></span><span class="ch">›</span></a>';
    h += '<a class="it" href="../qollab/"><span class="ico">❤️</span><span class="tx"><b>' + (PLAY ? 'Biz bilan' : 'Qoʻllab-quvvatlash') + '</b><span>' + (PLAY ? 'Ijtimoiy tarmoqlar · darajalar' : 'Click, Payme, karta · ijtimoiy tarmoqlar · darajalar') + '</span></span><span class="ch">›</span></a>';
    h += '<a class="it" href="../maxfiylik/"><span class="ico">🛡️</span><span class="tx"><b>Maxfiylik siyosati</b><span>Qanday maʼlumot saqlanadi, hisobni oʻchirish</span></span><span class="ch">›</span></a>';
    var cy = localStorage.getItem('ato.cyr') === '1';
    h += '<div class="card"><h3>🌐 Ilova tili</h3><div data-til-joy></div><p class="mut sm" style="margin-bottom:0">Tarjima norasmiy: rasmiy matn — oʻzbek tilida.</p></div>';
    if (!window.AT20_TIL || AT20_TIL.lang === 'uz') h += '<div class="card"><h3>Kurs yozuvi</h3><p class="mut sm">Darslar, slaydlar va testlar qaysi alifboda chiqsin.</p>' + seg('al', [['lat', 'Lotin'], ['cyr', 'Кирилл']], cy ? 'cyr' : 'lat') + '</div>';
    var FAQ = isT() ? [['Oʻquvchilarni qanday qoʻshaman?', 'Guruh oching → 6 harfli kodni yoki «Havola»ni oʻquvchilarga yuboring. Kirgan oʻquvchi «Qoʻshilish soʻrovlari»da chiqadi — «✓ Qabul»ni bosing.'], ['Test yoki uy vazifa qanday beriladi?', 'Vazifalar → «＋ Yangi». Test turi, mavzu va muddatni tanlab «Guruhga yuborish»ni bosing.'], ['Jonli darsni qanday boshlayman?', 'Pastdagi katta «Jonli dars» tugmasi → guruh yonidagi «Boshlash». Guruh oʻquvchilarida «Jonli dars boshlandi» chiqadi.'], ['Uy vazifaga ovozli izoh', 'Vazifani oching → oʻquvchi javobi ostidagi 🎙 tugmasini bosib 60 soniyagacha gapiring, keyin «Saqlash».']]
      : [['Guruhga qanday qoʻshilaman?', 'Ustozingiz bergan 6 harfli kodni Profil → «Guruhga qoʻshilish»ga yozing. Ustoz tasdiqlagach vazifalar ochiladi.'], ['Jonli darsga qanday kiraman?', 'Ustoz darsni boshlaganda Bosh sahifada «Jonli dars boshlandi» chiqadi — bosing. Yoki «Jonli dars» boʻlimida xona kodini yozing.'], ['Xatolarimni qanday qayta yechaman?', 'Testlar → «Xatolarim». Toʻgʻri javob bergan savolingiz roʻyxatdan oʻchadi.'], ['Internet sekin boʻlsa?', 'Ilova bir marta ochilgan sahifa va rasmlarni telefonda saqlab qoladi — keyin internet sust boʻlsa ham darslar ochiladi.']];
    var INAPP = /avtotest20-app\//.test(navigator.userAgent);
    h += INAPP ? '<a class="it" href="app://update"><span class="ico y">🔄</span><span class="tx"><b>Yangilanish</b><span>Ilova versiyasini tekshirish</span></span><span class="ch">›</span></a><a class="it" href="app://about"><span class="ico">ℹ️</span><span class="tx"><b>Ilova haqida</b><span>Versiya, yaratuvchi</span></span><span class="ch">›</span></a>'
      : '<a class="it" href="../ilova/avtotest20.apk" download><span class="ico g">📱</span><span class="tx"><b>Android ilovani yuklab olish</b><span>APK fayl · internet sekin boʻlsa ham ishlaydi</span></span><span class="ch">›</span></a>';
    h += '<div class="card"><h3>Yordam</h3>' + FAQ.map(function (q) { return '<details class="faq"><summary>' + E(q[0]) + '</summary><p class="mut">' + E(q[1]) + '</p></details>'; }).join('') + '</div>';
    h += '<div class="card"><h3>Koʻrinish</h3>' + seg('th', [['light', '☀️ Yorugʻ'], ['dark', '🌙 Qorongʻi'], ['system', '💻 Tizim']], th) + '</div>';
    h += '<a class="it" href="../kurs/"><span class="ico g">🚗</span><span class="tx"><b>Kurs</b><span>Mavzular, slaydlar, biletlar</span></span><span class="ch">›</span></a>';
    h += '<button class="btn bad w" id="out">Hisobdan chiqish</button><p class="mut sm" style="text-align:center;margin-top:16px">avtotest20 · ' + (TG ? 'Telegram ilovasi' : 'sayt') + '<br>Yaratuvchi: <b>MIIRUZ</b></p>';
    V.innerHTML = h;
    onSeg('th', function (k) { localStorage.setItem('at20.theme', k); theme(); sProfile(); });
    onSeg('al', function (k) { localStorage.setItem('ato.cyr', k === 'cyr' ? '1' : '0'); toast(k === 'cyr' ? 'Kurs kirill yozuvida ochiladi' : 'Kurs lotin yozuvida ochiladi'); sProfile(); });
    var sec = document.getElementById('sec'); if (sec) sec.onclick = function (e) { e.preventDefault(); window.kaAccount.open(); };
    document.getElementById('ed').onclick = function () {
      var n = prompt('Ism va familiya (oʻquvchilar va ustoz shu ismni koʻradi):', u.name); if (n == null) return; n = n.trim().replace(/\s+/g, ' ');
      if (n.length < 3) { toast('Ism kamida 3 harf'); return; }
      var g = isT() ? (u.group || '') : prompt('Guruh (ixtiyoriy):', u.group || ''); if (g == null) g = u.group || '';
      K.updateProfile(n, g.trim()).then(function () { toast('Saqlandi ✓'); D = null; route(); }, err);
    };
    document.getElementById('out').onclick = function () { if (!confirm('Hisobdan chiqasizmi?')) return; window.kaAccount.logout().then(function () { D = null; ST = null; location.hash = '#/'; route(); }); };
    Array.prototype.forEach.call(V.querySelectorAll('[data-lv]'), function (b) { b.onclick = function () { if (!confirm('Guruhdan chiqasizmi?')) return; K.leaveGroup(b.getAttribute('data-lv')).then(function () { return loadAll(true); }).then(sProfile, err); }; });
    var jf = document.getElementById('jf'); if (jf) jf.onsubmit = function (e) { e.preventDefault(); join(document.getElementById('jc').value); };
  }
  function join(code) {
    code = String(code || '').trim().toUpperCase(); if (!/^[A-Z]{6}$/.test(code)) { toast('Kod 6 ta harf boʻladi'); return; }
    busy('Guruh qidirilmoqda…');
    K.groupByCode(code).then(function (g) {
      if (!g) { toast('Bunday kodli guruh topilmadi'); location.hash = '#/profil'; return; }
      if ((D.pend || []).some(function (x) { return x.id === g.id; })) { toast('Soʻrov yuborilgan — ustoz tasdiqlashini kuting'); location.hash = '#/profil'; return; }
      if (D.gids.indexOf(g.id) >= 0) { toast('Siz allaqachon shu guruhdasiz'); location.hash = '#/'; return; }
      return K.joinGroup(g.id).then(function () { toast('«' + g.name + '» guruhiga soʻrov yuborildi. Ustoz tasdiqlagach ochiladi ⏳'); return loadAll(true); }).then(function () { location.hash = '#/profil'; });
    }).catch(function (x) { err(x); location.hash = '#/profil'; });
  }

  /* ---------- O'QITUVCHI: guruhlar ---------- */
  var mc = {};
  function members(gid, force) { if (mc[gid] && !force) return Promise.resolve(mc[gid]); return K.members(gid).then(function (m) { m.sort(function (a, b) { return String(a.name).localeCompare(b.name); }); mc[gid] = m; return m; }); }
  function invite(g) { return location.origin + location.pathname + '#/kod/' + g.code; }
  function tGroups() {
    nav('');
    var u = me(), h = '<div class="hi"><span class="av">' + E(initials(u.name)) + '</span><div><h1>Salom, ' + E(String(u.name).split(' ')[0]) + ' 👋</h1><p>Oʻqituvchi · ' + D.groups.length + ' ta guruh</p></div></div>' +
      '<div class="qs"><div><b id="qsN">…</b><span>oʻquvchi</span></div><div><b>' + D.as.filter(function (a) { return !a.due || a.due > Date.now(); }).length + '</b><span>faol vazifa</span></div><div><b id="qsU">…</b><span>tekshirish kerak</span></div></div>' +
      '<div class="qa"><a href="#/jonli"><span>🎥</span>Jonli dars</a><a href="#/yangi"><span>📝</span>Vazifa berish</a><a href="#/natijalar"><span>📊</span>Natijalar</a><a href="#" id="qng"><span>➕</span>Yangi guruh</a></div><h2>Guruhlarim</h2>';
    h += '<a class="it" href="../tahlil/" style="border:2px solid #ffd24d"><span class="ico y">🧑‍🏫</span><span class="tx"><b>Avtotest tahlili</b><span>Savol + belgilar izohi + ovozli oʻqish — darsda doskaga chiqaring</span></span><span class="ch">›</span></a>';
    h += '<a class="it" href="#/statistika"><span class="ico g">📈</span><span class="tx"><b>Statistika</b><span>Faollik, oʻrtacha natija, qiyin mavzular, eʼtibor kerak oʻquvchilar</span></span><span class="ch">›</span></a>';
    h += D.groups.length ? D.groups.map(function (g) { return '<a class="it" href="#/g/' + g.id + '"><span class="ico">👥</span><span class="tx"><b>' + E(g.name) + '</b><span>Kod: <b style="display:inline;letter-spacing:2px">' + E(g.code) + '</b> · <span data-mn="' + g.id + '">…</span></span></span><span class="ch">›</span></a>'; }).join('') : empty('👥', 'Hali guruh yoʻq. Birinchi guruhingizni oching.');
    h += '<a class="it" href="#/natijalar"><span class="ico g">📊</span><span class="tx"><b>Natijalar</b><span>Guruhlar boʻyicha davomat, test va uy vazifa jadvali</span></span><span class="ch">›</span></a><div class="card"><h3>Yangi guruh</h3><form id="gf" class="row"><input id="gn" maxlength="40" placeholder="Masalan: 03-25 YHQ" style="flex:1" required><button class="btn p">＋ Ochish</button></form><p class="mut sm">Guruh ochilgach 6 harfli kod chiqadi — oʻquvchilar shu kod yoki havola bilan qoʻshiladi.</p></div>';
    V.innerHTML = h;
    var nSt = 0, nDone = 0;
    if (!D.groups.length) { var q0 = document.getElementById('qsN'); if (q0) q0.textContent = '0'; }
    D.groups.forEach(function (g) { members(g.id).then(function (m) { nSt += m.filter(function (x) { return x.ok !== false; }).length; if (++nDone === D.groups.length) { var q = document.getElementById('qsN'); if (q) q.textContent = nSt; } }, function () {}); });
    var hw = D.as.filter(function (a) { return a.type === 'hw'; });
    Promise.all(hw.map(function (a) { return K.submissionsFor(a.id).catch(function () { return []; }); })).then(function (L) { var n = 0; L.forEach(function (s) { s.forEach(function (x) { if (x.grade == null) n++; }); }); var q = document.getElementById('qsU'); if (q) { q.textContent = n; if (n) q.parentNode.classList.add('warn'); } });
    D.groups.forEach(function (g) { members(g.id).then(function (m) { var e = V.querySelector('[data-mn="' + g.id + '"]'), p = m.filter(function (x) { return x.ok === false; }).length; if (e) e.innerHTML = (m.length - p) + ' oʻquvchi' + (p ? ' · <b style="display:inline;color:#c2410c">' + p + ' ta soʻrov</b>' : ''); }, function () {}); });
    var qng = document.getElementById('qng'); if (qng) qng.onclick = function (e) { e.preventDefault(); var f = document.getElementById('gn'); f.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(function () { f.focus(); }, 350); };
    document.getElementById('gf').onsubmit = function (e) { e.preventDefault(); var n = document.getElementById('gn').value.trim(); if (n.length < 2) return;
      K.createGroup(n).then(function (r) { toast('Guruh ochildi · kod ' + r.code); return loadAll(true).then(function () { location.hash = '#/g/' + r.id; }); }, err); };
  }
  var gtab = 'azo';
  function tGroup(gid, t) {
    nav(''); if (t) gtab = t;
    var g = D.groups.filter(function (x) { return x.id === gid; })[0]; if (!g) { V.innerHTML = empty('❓', 'Guruh topilmadi'); return; }
    var h = '<a class="back" href="#/">← Guruhlar</a><h1>' + E(g.name) + '</h1><div class="card"><div class="row"><span class="mut">Qoʻshilish kodi</span><span class="sp"></span><span class="code">' + E(g.code) + '</span></div><div class="row" style="margin-top:10px"><button class="btn" id="cl">🔗 Havola</button><a class="btn" target="_blank" rel="noopener" href="https://t.me/share/url?url=' + encodeURIComponent(invite(g)) + '&text=' + encodeURIComponent('«' + g.name + '» guruhiga qoʻshiling. Kod: ' + g.code) + '">✈️ Telegram</a></div></div>' +
      seg('gt', [['azo', 'Aʼzolar'], ['dav', 'Davomat'], ['nat', 'Natijalar']], gtab) + '<div id="gb" style="margin-top:12px"><p class="mut">Yuklanmoqda…</p></div><details class="dz"><summary>⚙️ Guruh sozlamalari</summary><p class="mut sm">Guruh oʻchirilsa, oʻquvchilar undan chiqariladi. Vazifalar va natijalar saqlanib qoladi.</p><button class="btn bad w" id="gd">🗑 Guruhni oʻchirish</button></details>';
    V.innerHTML = h;
    document.getElementById('cl').onclick = function () { copy(invite(g)); };
    document.getElementById('gd').onclick = function () { var nm = prompt('Tasdiqlash uchun guruh nomini yozing: ' + g.name); if (nm == null) return; if (nm.trim().toLowerCase() !== String(g.name).trim().toLowerCase()) return toast('Nom mos kelmadi — guruh oʻchirilmadi'); K.deleteGroup(gid).then(function () { return loadAll(true); }).then(function () { location.hash = '#/'; }, err); };
    onSeg('gt', function (k) { tGroup(gid, k); });
    var B = document.getElementById('gb');
    members(gid, true).then(function (all) {
      var pd = all.filter(function (x) { return x.ok === false; }), m = all.filter(function (x) { return x.ok !== false; });
      var hs = location.hash; clearTimeout(window.__gpoll); window.__gpoll = setTimeout(function poll() { if (location.hash !== hs) return; var a = document.activeElement; if (document.querySelector('.mdl') || (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName))) { window.__gpoll = setTimeout(poll, 20000); return; } members(gid, true).then(function (n) { if (location.hash !== hs) return; var np = n.filter(function (x) { return x.ok === false; }).length; if (np !== pd.length || n.length !== all.length) { if (np > pd.length) toast('Yangi qoʻshilish soʻrovi'); tGroup(gid); } else window.__gpoll = setTimeout(poll, 20000); }, function () { window.__gpoll = setTimeout(poll, 20000); }); }, 20000);
      if (gtab === 'azo') {
        B.innerHTML = (pd.length ? '<div class="card"><div class="row"><h3 style="margin:0">Qoʻshilish soʻrovlari (' + pd.length + ')</h3><span class="sp"></span>' + (pd.length > 1 ? '<button class="btn p" id="okall">Hammasini qabul qilish</button>' : '') + '</div>' + pd.map(function (x) { return '<div class="it"><span class="ico y">' + E(initials(x.name)) + '</span><span class="tx"><b>' + E(x.name) + '</b><span>' + E(x.group || '') + '</span></span><button class="btn p" data-ok="' + x.id + '">✓ Qabul</button><button class="btn bad" data-rm="' + x.id + '" aria-label="Rad etish">✕</button></div>'; }).join('') + '</div>' : '') + (m.length ? m.map(function (x) { return '<div class="it"><span class="ico">' + E(initials(x.name)) + '</span><span class="tx"><b>' + E(x.name) + '</b><span>' + E(x.group || '') + '</span></span><button class="btn bad" data-rm="' + x.id + '" aria-label="Chiqarish">✕</button></div>'; }).join('') : (pd.length ? '' : empty('🙋', 'Hali hech kim qoʻshilmagan. Kodni oʻquvchilarga yuboring.')));
        Array.prototype.forEach.call(B.querySelectorAll('[data-ok]'), function (b) { b.onclick = function () { b.disabled = true; K.approveMember(gid, b.getAttribute('data-ok')).then(function () { toast('Qabul qilindi ✓'); tGroup(gid); }, err); }; });
        var oa = document.getElementById('okall'); if (oa) oa.onclick = function () { oa.disabled = true; Promise.all(pd.map(function (x) { return K.approveMember(gid, x.id); })).then(function () { toast('Hammasi qabul qilindi ✓'); tGroup(gid); }, err); };
        Array.prototype.forEach.call(B.querySelectorAll('[data-rm]'), function (b) { b.onclick = function () { if (!confirm('Oʻquvchi guruhdan chiqarilsinmi?')) return; K.removeMember(gid, b.getAttribute('data-rm')).then(function () { tGroup(gid); }, err); }; });
      } else if (gtab === 'dav') attendance(g, m, B);
      else table(g, m, B);
    }, function (x) { B.innerHTML = ''; err(x); });
  }
  function attendance(g, m, B) {
    var day = attendance.day || iso(new Date()), rec = D.att.filter(function (a) { return a.gid === g.id && a.date === day; })[0];
    var hist = D.att.filter(function (a) { return a.gid === g.id; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    if (!m.length) { B.innerHTML = empty('🙋', 'Guruhda oʻquvchi yoʻq.'); return; }
    B.innerHTML = '<div class="card"><div class="row"><label for="dd" class="mut">Sana</label><input type="date" id="dd" value="' + day + '" style="flex:1"></div>' +
      m.map(function (x) { var on = rec ? !!(rec.marks || {})[x.id] : true; return '<label class="chk"><input type="checkbox" data-u="' + x.id + '"' + (on ? ' checked' : '') + '><span>' + E(x.name) + '</span></label>'; }).join('') +
      '<button class="btn p w" id="as" style="margin-top:12px">' + (rec ? 'Davomatni yangilash' : 'Davomatni saqlash') + '</button><p class="mut sm">Belgi bor — keldi, belgisiz — NB.</p></div>' +
      (hist.length ? '<div class="card"><h3>Oldingi davomatlar</h3><table><tr><th>Sana</th><th>Keldi</th><th>NB</th></tr>' + hist.slice(0, 30).map(function (a) { var v = Object.keys(a.marks || {}), k = v.filter(function (u) { return a.marks[u]; }).length; return '<tr><td>' + E(a.date.split('-').reverse().join('.')) + '</td><td>' + k + '</td><td>' + (v.length - k) + '</td></tr>'; }).join('') + '</table></div>' : '');
    document.getElementById('dd').onchange = function () { attendance.day = this.value; attendance(g, m, B); };
    document.getElementById('as').onclick = function () { var b = this, mk = {}; Array.prototype.forEach.call(B.querySelectorAll('[data-u]'), function (c) { mk[c.getAttribute('data-u')] = c.checked ? 1 : 0; });
      b.disabled = true; K.saveAttendance(g.id, day, mk).then(function () { toast('Davomat saqlandi ✓'); return loadAll(true); }).then(function () { tGroup(g.id, 'dav'); }, function (x) { b.disabled = false; err(x); }); };
  }
  function table(g, m, B) {
    var as = D.as.filter(function (a) { return a.gid === g.id; }).slice(0, 12).reverse();
    if (!m.length) { B.innerHTML = empty('🙋', 'Guruhda oʻquvchi yoʻq.'); return; }
    B.innerHTML = '<p class="mut">Natijalar yuklanmoqda…</p>';
    Promise.all(as.map(function (a) { return a.type === 'test' ? K.resultsFor(a.id).catch(function () { return []; }) : K.submissionsFor(a.id).catch(function () { return []; }); })).then(function (R) {
      var att = D.att.filter(function (a) { return a.gid === g.id; });
      var h = '<div class="card tw"><table><tr><th>Oʻquvchi</th><th title="Davomat">Dav.</th>' + as.map(function (a, i) { return '<th title="' + E(a.title) + '">' + (a.type === 'hw' ? '📋' : '📝') + (i + 1) + '</th>'; }).join('') + '</tr>';
      m.forEach(function (x) {
        var ak = att.filter(function (a) { return a.marks && x.id in a.marks; }), ap = ak.length ? pct(ak.filter(function (a) { return a.marks[x.id]; }).length, ak.length) : null;
        h += '<tr><td>' + E(x.name) + '</td><td><span class="pill ' + (ap == null ? '' : ap >= 70 ? 'g' : 'r') + '">' + (ap == null ? '—' : ap + '%') + '</span></td>';
        as.forEach(function (a, i) {
          if (a.type === 'hw') { var s = R[i].filter(function (s) { return s.uid === x.id; })[0]; h += '<td>' + (s ? (s.grade ? '<b>' + s.grade + '</b>' : '✓') : '—') + '</td>'; }
          else { var b = null; R[i].forEach(function (r) { if (r.name === x.name && !/\(xatolar\)$/.test(r.topic)) { var p = pct(r.correct, r.total); if (b == null || p > b) b = p; } }); h += '<td>' + (b == null ? '—' : '<span class="pill ' + (b >= 80 ? 'g' : b >= 60 ? 'y' : 'r') + '">' + b + '</span>') + '</td>'; }
        });
        h += '</tr>';
      });
      h += '</table></div>' + (as.length ? '<p class="mut sm">' + as.map(function (a, i) { return (a.type === 'hw' ? '📋' : '📝') + (i + 1) + ' — ' + E(a.title); }).join('<br>') + '</p>' : '<p class="mut">Bu guruhga hali vazifa berilmagan.</p>');
      B.innerHTML = h;
    }, function (x) { B.innerHTML = ''; err(x); });
  }

  /* ---------- O'QITUVCHI: vazifalar ---------- */
  function tTasks() {
    nav('vazifalar');
    var now = Date.now(), h = '<div class="row"><h1 style="margin:6px 0 14px">Vazifalar</h1><span class="sp"></span><a class="btn p" href="#/yangi">＋ Yangi</a></div>';
    h += D.as.length ? D.as.map(function (a) { return '<a class="it" href="#/v/' + a.id + '"><span class="ico ' + (a.type === 'hw' ? 'y' : '') + '">' + (a.type === 'hw' ? '📋' : '📝') + '</span><span class="tx"><b>' + E(a.title) + '</b><span>' + E(gname(a.gid)) + (a.due ? ' · ' + (a.due < now ? 'tugadi ' : 'muddat ') + dtstr(a.due) : ' · muddatsiz') + '</span></span><span class="ch">›</span></a>'; }).join('')
      : empty('📝', 'Hali vazifa berilmagan. «Yangi» tugmasini bosing.');
    V.innerHTML = h;
    D.as.forEach(function (a) { (a.type === 'hw' ? K.submissionsFor(a.id) : K.resultsFor(a.id)).then(function (L) { var el = V.querySelector('a[href="#/v/' + a.id + '"] .tx > span'); if (!el) return; var u = {}, ng = 0; L.forEach(function (x) { u[x.uid || x.by || x.name] = 1; if (a.type === 'hw' && x.grade == null) ng++; }); el.innerHTML += ' · <b style="display:inline">' + Object.keys(u).length + ' topshirdi</b>' + (ng ? ' · <b style="display:inline;color:#c2410c">' + ng + ' ta tekshirilmagan</b>' : ''); }, function () {}); });
  }
  function tNew(pre) {
    nav('vazifalar');
    if (!D.groups.length) { V.innerHTML = '<a class="back" href="#/vazifalar">← Vazifalar</a>' + empty('👥', 'Avval guruh oching.'); return; }
    var dd = new Date(Date.now() + 7 * 864e5); dd.setHours(23, 59, 0, 0);
    var h = '<a class="back" href="#/vazifalar">← Vazifalar</a><h1>Yangi vazifa</h1><div class="card">' + seg('ty', [['test', '📝 Test'], ['hw', '📋 Uy vazifa']], 'test') +
      '<label class="l" for="vg">Guruh</label><select id="vg">' + D.groups.map(function (g) { return '<option value="' + g.id + '">' + E(g.name) + '</option>'; }).join('') + '</select>' +
      '<div id="tb"><label class="l" for="vm">Test turi</label><select id="vm"><option value="topic">Mavzu testi (20 savol)</option><option value="bilet">Bilet (' + M.exam.n + ' savol, ' + M.exam.min + ' daqiqa)</option><option value="imtihon">Yakuniy imtihon (aralash)</option><option value="tanla">✋ Savollarni oʻzim tanlayman</option></select>' +
      '<div id="vq" hidden><div class="row" style="margin-top:8px"><select id="vqt" style="flex:1"><option value="">Mavzu tanlang…</option>' + M.topics.map(function (t) { return '<option value="' + t.id + '">' + E(t.no + '. ' + t.n) + '</option>'; }).join('') + '</select><input id="vqs" placeholder="Qidirish…" style="flex:1"></div>' +
      '<p class="sm"><b id="vqn">0</b> ta savol tanlandi · <a href="#" id="vqc">tozalash</a> · <a href="../tahlil/">Tahlil sahifasidan tanlash →</a></p><div id="vql" style="max-height:46vh;overflow:auto;border:1px solid #dfe5f0;border-radius:12px;padding:4px 8px"></div></div>' +
      '<div id="vt"><label class="l" for="vtp">Mavzu</label><select id="vtp">' + M.topics.map(function (t) { return '<option value="' + t.id + '">' + E(t.no + '. ' + t.n) + ' (' + t.k + ' savol)</option>'; }).join('') + '</select></div>' +
      '<div id="vb" hidden><label class="l" for="vbn">Bilet raqami</label><select id="vbn">' + Array.apply(null, Array(M.tickets)).map(function (_, i) { return '<option>' + (i + 1) + '</option>'; }).join('') + '</select></div></div>' +
      '<label class="l" for="vn">Sarlavha</label><input id="vn" maxlength="120">' +
      '<label class="l" for="vw">Kimga</label><select id="vw"><option value="all">Butun guruhga (hammaga bir xil savollar)</option><option value="sel">Tanlangan oʻquvchilarga</option></select><div id="vwl" hidden style="margin-top:6px"></div>' +
      '<div id="hb" hidden><label class="l" for="vx">Topshiriq matni</label><textarea id="vx" maxlength="4000" placeholder="Masalan: 12-mavzuni oʻqing va 3 ta savolga javob yozing…"></textarea></div>' +
      '<label class="l" for="vd">Muddat</label><input type="datetime-local" id="vd" value="' + iso(dd) + 'T23:59">' +
      '<button class="btn p w" id="vs" style="margin-top:14px">Guruhga yuborish</button></div>';
    V.innerHTML = h;
    var type = 'test', $ = function (i) { return document.getElementById(i); };
    function auto() { if ($('vn').dataset.ed) return; var m = $('vm').value; $('vn').value = type === 'hw' ? '' : m === 'topic' ? tname($('vtp').value) : m === 'bilet' ? $('vbn').value + '-bilet' : m === 'tanla' ? 'Tanlangan savollar testi' : 'Yakuniy imtihon'; }
    $('vn').oninput = function () { this.dataset.ed = 1; };
    onSeg('ty', function (k) { type = k; Array.prototype.forEach.call($('ty').children, function (b) { b.className = b.getAttribute('data-k') === k ? 'on' : ''; }); $('tb').hidden = k !== 'test'; $('hb').hidden = k !== 'hw'; $('vn').dataset.ed = ''; auto(); if (k === 'hw') $('vn').placeholder = 'Masalan: 12-mavzu boʻyicha uy vazifa'; });
    var SEL = []; try { SEL = JSON.parse(localStorage.getItem('at20.sel') || '[]'); } catch (e) {}
    function selSave() { localStorage.setItem('at20.sel', JSON.stringify(SEL)); $('vqn').textContent = SEL.length; }
    function bank() { if (window.BANK) return Promise.resolve(window.BANK); return new Promise(function (ok, no) { var sc = document.createElement('script'); sc.src = 'https://texnikum1son.uz/avtotest/data/bank.js'; sc.onload = function () { ok(window.BANK); }; sc.onerror = no; document.head.appendChild(sc); }); }
    function qlist() {
      var L = $('vql'); L.innerHTML = '<p class="mut">Savollar yuklanmoqda…</p>';
      bank().then(function (B) {
        var t = $('vqt').value, f = $('vqs').value.trim().toLowerCase(), Q = B.q.filter(function (q) { return (!t || q.t === t) && (!f || q.q.toLowerCase().indexOf(f) >= 0); });
        if (!t && !f) Q = SEL.map(function (id) { return B.q.filter(function (q) { return q.id === id; })[0]; }).filter(Boolean);
        L.innerHTML = Q.length ? Q.slice(0, 300).map(function (q) { return '<label style="display:flex;gap:8px;padding:7px 0;border-bottom:1px solid #e6ebf3;align-items:flex-start"><input type="checkbox" data-q="' + q.id + '"' + (SEL.indexOf(q.id) >= 0 ? ' checked' : '') + ' style="margin-top:4px"><span>' + E(q.q) + (q.img || q.sc ? ' 🖼️' : '') + '</span></label>'; }).join('') : '<p class="mut">' + (t || f ? 'Savol topilmadi' : 'Mavzu tanlang yoki qidiring. Tanlanganlar shu yerda koʻrinadi.') + '</p>';
        Array.prototype.forEach.call(L.querySelectorAll('[data-q]'), function (c) { c.onchange = function () { var id = c.getAttribute('data-q'), i = SEL.indexOf(id); if (c.checked && i < 0) { if (SEL.length >= 100) { c.checked = false; toast('Koʻpi bilan 100 ta savol'); return; } SEL.push(id); } if (!c.checked && i >= 0) SEL.splice(i, 1); selSave(); }; });
      }, function () { L.innerHTML = '<p class="mut">Savollar bazasi yuklanmadi. Internetni tekshiring.</p>'; });
    }
    $('vqt').onchange = qlist; $('vqs').oninput = function () { clearTimeout(qlist.t); qlist.t = setTimeout(qlist, 300); };
    $('vqc').onclick = function (e) { e.preventDefault(); SEL = []; selSave(); qlist(); };
    $('vm').onchange = function () { $('vt').hidden = this.value !== 'topic'; $('vb').hidden = this.value !== 'bilet'; $('vq').hidden = this.value !== 'tanla'; if (this.value === 'tanla') { selSave(); qlist(); } auto(); };
    function who() { var W = $('vwl'); W.hidden = $('vw').value !== 'sel'; if (W.hidden) return; W.innerHTML = '<p class="mut sm">Yuklanmoqda…</p>';
      members($('vg').value).then(function (m) { m = m.filter(function (x) { return x.ok !== false; }); W.innerHTML = m.length ? m.map(function (x) { return '<label style="display:flex;gap:8px;padding:4px 0"><input type="checkbox" data-u="' + x.id + '" checked> ' + E(x.name) + '</label>'; }).join('') : '<p class="mut sm">Guruhda oʻquvchi yoʻq</p>'; }, function () { W.innerHTML = ''; }); }
    $('vw').onchange = who; $('vg').onchange = who;
    if (pre && M.topics.some(function (x) { return x.id === pre; })) $('vtp').value = pre;
    if (pre === 'tanla') { $('vm').value = 'tanla'; $('vm').onchange(); }
    $('vtp').onchange = auto; $('vbn').onchange = auto; auto();
    $('vs').onclick = function () {
      var t = $('vn').value.trim(), due = $('vd').value ? +new Date($('vd').value) : 0, b = this;
      if (t.length < 2) { toast('Sarlavhani yozing'); return; }
      if (type === 'hw' && $('vx').value.trim().length < 3) { toast('Topshiriq matnini yozing'); return; }
      var md = type === 'test' ? $('vm').value : '', to = [];
      if (md === 'tanla' && !SEL.length) { toast('Kamida 1 ta savol tanlang'); return; }
      if ($('vw').value === 'sel') { to = Array.prototype.filter.call($('vwl').querySelectorAll('[data-u]'), function (c) { return c.checked; }).map(function (c) { return c.getAttribute('data-u'); }); if (!to.length) { toast('Kamida 1 ta oʻquvchini belgilang'); return; } }
      b.disabled = true;
      K.createAssignment({ gid: $('vg').value, type: type, mode: md, ids: md === 'tanla' ? SEL : [], to: to, topic: $('vtp').value, bilet: +$('vbn').value, title: t, text: $('vx').value.trim(), due: due })
        .then(function () { if (md === 'tanla') { SEL = []; localStorage.removeItem('at20.sel'); } toast('Vazifa yuborildi ✓'); return loadAll(true); }).then(function () { location.hash = '#/vazifalar'; }, function (x) { b.disabled = false; err(x); });
    };
  }
  function tTask(aid) {
    nav('vazifalar');
    var a = D.as.filter(function (x) { return x.id === aid; })[0]; if (!a) { V.innerHTML = empty('❓', 'Vazifa topilmadi'); return; }
    var h = '<a class="back" href="#/vazifalar">← Vazifalar</a><h1>' + E(a.title) + '</h1><p class="mut sm">' + E(gname(a.gid)) + ' · ' + (a.type === 'hw' ? 'Uy vazifa' : 'Test') + (a.due ? ' · muddat ' + dtstr(a.due) : '') + '</p>' +
      (a.type === 'hw' ? '<div class="card" style="white-space:pre-wrap">' + E(a.text) + '</div>' : '') + '<div id="tr"><p class="mut">Yuklanmoqda…</p></div><button class="btn bad w" id="td">Vazifani oʻchirish</button>';
    V.innerHTML = h;
    document.getElementById('td').onclick = function () { if (!confirm('Vazifa oʻchirilsinmi?')) return; K.deleteAssignment(aid).then(function () { return loadAll(true); }).then(function () { location.hash = '#/vazifalar'; }, err); };
    var B = document.getElementById('tr');
    Promise.all([members(a.gid).then(function (m) { return m.filter(function (x) { return x.ok !== false && (!a.to || !a.to.length || a.to.indexOf(x.id) >= 0); }); }), a.type === 'hw' ? K.submissionsFor(aid) : K.resultsFor(aid)]).then(function (r) {
      var m = r[0], L = r[1];
      if (a.type === 'test') {
        var best = {}; L.forEach(function (x) { if (/\(xatolar\)$/.test(x.topic)) return; var p = pct(x.correct, x.total); if (!best[x.name] || p > best[x.name].p) best[x.name] = { p: p, c: x.correct, t: x.total, at: x.at }; });
        var done = m.filter(function (x) { return best[x.name]; }).length;
        B.innerHTML = '<div class="card"><b>Bajardi: ' + done + ' / ' + m.length + '</b><table style="margin-top:8px"><tr><th>Oʻquvchi</th><th>Natija</th><th>Vaqt</th></tr>' + m.map(function (x) { var b = best[x.name]; return '<tr><td>' + E(x.name) + '</td><td>' + (b ? '<span class="pill ' + (b.p >= 80 ? 'g' : b.p >= 60 ? 'y' : 'r') + '">' + b.c + '/' + b.t + ' · ' + b.p + '%</span>' : '<span class="mut">—</span>') + '</td><td class="mut sm">' + (b && b.at ? dtstr(b.at) : '') + '</td></tr>'; }).join('') + '</table></div>';
      } else {
        var by = {}; L.forEach(function (s) { by[s.uid] = s; });
        B.innerHTML = '<p><b>Topshirdi: ' + L.length + ' / ' + m.length + '</b></p>' + m.map(function (x) { var s = by[x.id];
          return '<div class="card"><div class="row"><b>' + E(x.name) + '</b><span class="sp"></span>' + (s ? '<span class="mut sm">' + (s.at ? dtstr(s.at) : '') + '</span>' : '<span class="pill r">Topshirmadi</span>') + '</div>' +
            (s ? '<p style="white-space:pre-wrap">' + E(s.text) + '</p><div class="row"><select data-g="' + s.id + '" style="width:auto">' + ['', 5, 4, 3, 2].map(function (v) { return '<option value="' + v + '"' + (String(s.grade || '') === String(v) ? ' selected' : '') + '>' + (v || 'Baho') + '</option>'; }).join('') + '</select><input data-n="' + s.id + '" placeholder="Izoh (ixtiyoriy)" value="' + E(s.note || '') + '" style="flex:1"><button class="btn" data-mic="' + s.id + '" aria-label="Ovozli izoh yozish">🎙</button><button class="btn p" data-sv="' + s.id + '">Saqlash</button></div><div data-vp="' + s.id + '">' + (s.voice ? '<audio controls preload="none" src="' + s.voice + '"></audio>' : '') + '</div>' : '') + '</div>'; }).join('');
        Array.prototype.forEach.call(B.querySelectorAll('[data-mic]'), function (b) { b.onclick = function () { recVoice(b.getAttribute('data-mic'), b, B.querySelector('[data-vp="' + b.getAttribute('data-mic') + '"]')); }; });
        Array.prototype.forEach.call(B.querySelectorAll('[data-sv]'), function (b) { b.onclick = function () { var id = b.getAttribute('data-sv'), g = +B.querySelector('[data-g="' + id + '"]').value; if (!g) { toast('Bahoni tanlang'); return; }
          b.disabled = true; K.grade(id, g, B.querySelector('[data-n="' + id + '"]').value, VOICE[id]).then(function () { b.disabled = false; toast('Baho saqlandi ✓'); }, function (x) { b.disabled = false; err(x); }); }; });
      }
    }, function (x) { B.innerHTML = ''; err(x); });
  }
  /* ---------- O'QITUVCHI: kurs (31 mavzu bo'yicha dars o'tish) ---------- */
  function tCourse(open) {
    nav('kurs');
    var h = '<h1>Kurs: YHQ 2026</h1><a class="it" href="#/oquvchilar"><span class="ico g">🎓</span><span class="tx"><b>Kursdagi barcha oʻquvchilar</b><span>Roʻyxatdan oʻtganlar, test natijalari, oʻqigan mavzulari, faolligi</span></span><span class="ch">›</span></a><p class="mut">31 mavzu. Har mavzu uchun: rasmli dars, slaydlar (darsda ekranga chiqarish uchun), guruhga test berish va shu mavzuda jonli dars.</p>' +
      '<div class="card"><label class="l" for="cq" style="margin-top:0">Mavzu qidirish</label><input id="cq" placeholder="masalan: chorraha, belgi, tezlik…" type="search"></div><div id="cl">';
    M.topics.forEach(function (x) {
      var on = open === x.id;
      h += '<div class="card" data-tp="' + E(x.id) + '" data-q="' + E((x.no + ' ' + x.n).toLowerCase()) + '" style="padding:12px 14px"><button class="it" data-op="' + E(x.id) + '" style="box-shadow:none;margin:0;padding:4px 0;background:none" aria-expanded="' + on + '"><span class="ico th" style="background-image:url(../kurs/img/s/' + encodeURIComponent(x.id) + '.jpg)"><b>' + x.no + '</b></span><span class="tx"><b>' + E(x.n) + '</b><span>' + x.k + ' ta savol</span></span><span class="ch">' + (on ? '⌄' : '›') + '</span></button>' +
        '<div class="row" style="margin-top:10px' + (on ? '' : ';display:none') + '" data-ac="' + E(x.id) + '">' +
        '<a class="btn" href="../kurs/#/dars/' + encodeURIComponent(x.id) + '">📖 Dars</a>' +
        '<a class="btn" href="../kurs/#/slayd/' + encodeURIComponent(x.id) + '/1">🖥️ Slaydlar</a>' +
        '<a class="btn" href="#/yangi/' + encodeURIComponent(x.id) + '">📝 Test berish</a>' +
        '<button class="btn p" data-lv="' + E(x.id) + '">🎥 Jonli dars</button></div></div>';
    });
    h += '</div>';
    V.innerHTML = h;
    var cl = document.getElementById('cl');
    cl.onclick = function (e) {
      var o = e.target.closest('[data-op]'), l = e.target.closest('[data-lv]');
      if (o) { var id = o.getAttribute('data-op'), r = cl.querySelector('[data-ac="' + id + '"]'), sh = r.style.display === 'none'; r.style.display = sh ? '' : 'none'; o.setAttribute('aria-expanded', sh); o.querySelector('.ch').textContent = sh ? '⌄' : '›'; return; }
      if (l) { var tp = M.topics.filter(function (x) { return x.id === l.getAttribute('data-lv'); })[0], nm = tp ? tp.no + '-mavzu. ' + tp.n : '';
        if (!D.groups.length) { if (confirm('Guruhingiz yoʻq. Guruhsiz dars ochilsinmi?')) openDars('../dars/?t=' + encodeURIComponent(nm)); return; }
        var g = D.groups.length === 1 ? D.groups[0] : null;
        if (!g) { var s = prompt('Qaysi guruh uchun? Raqamini yozing:\n' + D.groups.map(function (x, i) { return (i + 1) + ') ' + x.name; }).join('\n'), '1'); if (s == null) return; g = D.groups[(+s || 1) - 1]; if (!g) { toast('Notoʻgʻri raqam'); return; } }
        openDars('../dars/?g=' + encodeURIComponent(g.id) + '&t=' + encodeURIComponent(nm)); }
    };
    document.getElementById('cq').oninput = function () { var q = this.value.trim().toLowerCase(); Array.prototype.forEach.call(cl.children, function (c) { c.style.display = !q || c.getAttribute('data-q').indexOf(q) >= 0 ? '' : 'none'; }); };
    if (open) { var c = cl.querySelector('[data-tp="' + open + '"]'); if (c) c.scrollIntoView({ block: 'center' }); }
  }
  /* ---------- O'QITUVCHI: kursdagi barcha o'quvchilar ---------- */
  var stSort = 'name';
  function tStudents() {
    nav('kurs'); busy('Oʻquvchilar yuklanmoqda…');
    K.allStudents().then(function (r) {
      var us = r[0], res = r[1], pr = {}, now = Date.now();
      r[2].forEach(function (p) { pr[p.id] = p.v || {}; });
      var rows = us.map(function (u) {
        var my = res.filter(function (x) { return x.uid === u.id && !/\(xatolar\)$/.test(x.topic); }), sum = 0, last = 0, done = {};
        my.forEach(function (x) { sum += pct(x.correct, x.total); var a = x.at ? +x.at : 0; if (a > last) last = a; done[x.topic] = 1; });
        var v = pr[u.id] || {}, vn = Object.keys(v).length; Object.keys(v).forEach(function (k) { if (v[k] > last) last = v[k]; });
        return { res: my, rv: v, u: u, n: my.length, avg: my.length ? Math.round(sum / my.length) : null, top: Object.keys(done).length, vid: vn, last: last };
      });
      var S = { name: function (a, b) { return String(a.u.name).localeCompare(b.u.name); }, avg: function (a, b) { return (b.avg == null ? -1 : b.avg) - (a.avg == null ? -1 : a.avg); }, last: function (a, b) { return b.last - a.last; }, vid: function (a, b) { return b.vid - a.vid; } };
      rows.sort(S[stSort]);
      var act = rows.filter(function (x) { return x.last && now - x.last < 7 * 864e5; }).length;
      var h = '<a class="back" href="#/kurs">← Kurs</a><h1>Kursdagi oʻquvchilar</h1>' +
        '<div class="tiles" style="grid-template-columns:repeat(3,1fr);margin-bottom:12px"><div class="tile"><b>' + rows.length + '</b><span>roʻyxatdan oʻtgan</span></div><div class="tile"><b>' + act + '</b><span>oxirgi 7 kunda faol</span></div><div class="tile"><b>' + rows.filter(function (x) { return x.n; }).length + '</b><span>test ishlagan</span></div></div>' +
        '<div class="card"><input id="sq" type="search" placeholder="Ism yoki guruh boʻyicha qidirish" style="margin-bottom:10px">' + seg('ss', [['name', 'Ism'], ['avg', 'Natija'], ['last', 'Faollik'], ['vid', 'Mavzu']], stSort) + '</div>';
      h += rows.length ? '<div class="card tw"><table id="stt" class="rt"><tr><th>#</th><th>Oʻquvchi</th><th>Guruh</th><th title="Ishlangan testlar">Test</th><th title="Oʻrtacha foiz">Oʻrt.</th><th title="Oʻqilgan mavzular (31 tadan)">Mavzu</th><th>Oxirgi faollik</th></tr>' +
        rows.map(function (x, i) { return '<tr data-q="' + E((x.u.name + ' ' + (x.u.group || '') + ' ' + (x.u.login || '')).toLowerCase()) + '"><td class="nn">' + (i + 1) + '</td><td class="nm"><b>' + E(x.u.name) + '</b>' + (x.u.login ? ' <span class="mut sm">' + E(x.u.login) + '</span>' : '') + '</td><td data-l="Guruh">' + E(x.u.group || '—') + '</td><td data-l="Test">' + x.n + (x.top ? ' <span class="mut sm">(' + x.top + ' xil)</span>' : '') + '</td><td data-l="Oʻrtacha">' + (x.avg == null ? '—' : '<span class="pill ' + (x.avg >= 80 ? 'g' : x.avg >= 60 ? 'y' : 'r') + '">' + x.avg + '%</span>') + '</td><td data-l="Mavzu">' + x.vid + '/31</td><td class="sm" data-l="Faollik">' + (x.last ? dtstr(x.last) : '<span class="mut">—</span>') + '</td></tr>'; }).join('') + '</table></div>'
        : empty('🙋', 'Hali hech kim roʻyxatdan oʻtmagan.');
      V.innerHTML = h;
      Array.prototype.forEach.call(V.querySelectorAll('#stt tr[data-q]'), function (tr, i) { tr.style.cursor = 'pointer'; tr.title = 'Batafsil'; tr.onclick = function () { stDetail(rows[i]); }; });
      onSeg('ss', function (k) { stSort = k; tStudents(); });
      document.getElementById('sq').oninput = function () { var q = this.value.trim().toLowerCase(); Array.prototype.forEach.call(V.querySelectorAll('#stt tr[data-q]'), function (tr) { tr.style.display = !q || tr.getAttribute('data-q').indexOf(q) >= 0 ? '' : 'none'; }); };
    }, function (x) { V.innerHTML = '<a class="back" href="#/kurs">← Kurs</a>' + empty('⚠️', 'Roʻyxat yuklanmadi.'); err(x); });
  }
  function modal(title, body) { var o = document.createElement('div'); o.className = 'mdl'; o.innerHTML = '<div class="mdb" role="dialog" aria-modal="true" aria-label="' + E(title) + '"><div class="row"><h2 style="margin:0">' + E(title) + '</h2><span class="sp"></span><button class="btn" data-x aria-label="Yopish">✕</button></div>' + body + '</div>'; document.body.appendChild(o); function cl() { o.remove(); removeEventListener('keydown', ek); } function ek(e) { if (e.key === 'Escape') cl(); } addEventListener('keydown', ek); o.onclick = function (e) { if (e.target === o || e.target.closest('[data-x]')) cl(); }; addEventListener('hashchange', cl, { once: true }); return o; }
  function stDetail(x) {
    var b = topicBest(x.res), ks = Object.keys(b).sort(function (p, q) { return b[p] - b[q]; }), rs = x.res.slice().sort(function (p, q) { return (q.at || 0) - (p.at || 0); }).slice(0, 15);
    var h = '<p class="mut">' + E(x.u.group || '—') + (x.u.login ? ' · login: ' + E(x.u.login) : '') + '</p><div class="tiles" style="grid-template-columns:repeat(3,1fr);margin:8px 0 12px"><div class="tile"><b>' + x.n + '</b><span>test</span></div><div class="tile"><b>' + (x.avg == null ? '—' : x.avg + '%') + '</b><span>oʻrtacha</span></div><div class="tile"><b>' + x.vid + '/31</b><span>mavzu oʻqildi</span></div></div>';
    h += '<h3>Mavzular boʻyicha eng yaxshi natija</h3>' + (ks.length ? '<div class="tb2">' + ks.map(function (no) { var t = M.topics.filter(function (y) { return String(y.no) === no; })[0]; return '<div class="row" style="padding:4px 0;border-bottom:1px solid var(--line)"><span>' + E(no + '. ' + (t ? t.n : '')) + '</span><span class="sp"></span><span class="pill ' + (b[no] >= 90 ? 'g' : b[no] >= 60 ? 'y' : 'r') + '">' + b[no] + '%</span></div>'; }).join('') + '</div><p class="mut sm">' + ks.filter(function (k) { return b[k] < 90; }).length + ' ta mavzu 90% dan past — shularga vazifa berish mumkin.</p>' : '<p class="mut">Hali mavzu testi ishlanmagan.</p>');
    h += '<h3 style="margin-top:14px">Oxirgi testlar</h3>' + (rs.length ? rs.map(function (r) { var p = pct(r.correct, r.total), nm = String(r.topic).replace(/^a20v:[^:]+: /, '').replace(/^avtotestonline: ([A-Z]{6}: )?/, ''); return '<div class="row" style="padding:4px 0;border-bottom:1px solid var(--line)"><span class="sm">' + E(nm) + '<br><span class="mut">' + (r.at ? dtstr(r.at) : '') + '</span></span><span class="sp"></span><span class="pill ' + (p >= 90 ? 'g' : p >= 60 ? 'y' : 'r') + '">' + r.correct + '/' + r.total + '</span></div>'; }).join('') : '<p class="mut">Test yoʻq.</p>');
    modal(x.u.name, h);
  }
  var VOICE = {};
  function recVoice(id, btn, box) {
    if (recVoice.r) { recVoice.r.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('Bu brauzer ovoz yozishni qoʻllamaydi'); return; }
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (st) {
      var mt = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4'].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0], ch = [], t0 = Date.now();
      var r = recVoice.r = new MediaRecorder(st, mt ? { mimeType: mt, audioBitsPerSecond: 24000 } : { audioBitsPerSecond: 24000 });
      r.ondataavailable = function (e) { if (e.data.size) ch.push(e.data); };
      r.onstop = function () { clearInterval(recVoice.t); clearTimeout(recVoice.k); recVoice.r = null; st.getTracks().forEach(function (t) { t.stop(); }); btn.textContent = '🎙'; btn.classList.remove('rec');
        var bl = new Blob(ch, { type: r.mimeType || mt || 'audio/webm' }); if (bl.size > 280000) { toast('Juda uzun — 60 soniyagacha yozing'); return; }
        var fr = new FileReader(); fr.onload = function () { VOICE[id] = fr.result; box.innerHTML = '<audio controls src="' + fr.result + '"></audio><span class="mut sm"> «Saqlash»ni bosing — oʻquvchi eshitadi</span>'; }; fr.readAsDataURL(bl); };
      r.start(); btn.classList.add('rec'); recVoice.t = setInterval(function () { btn.textContent = '⏹ ' + Math.round((Date.now() - t0) / 1000) + 's'; }, 500); recVoice.k = setTimeout(function () { if (r.state === 'recording') r.stop(); }, 60000);
    }, function () { toast('Mikrofonga ruxsat berilmadi'); });
  }
  function tResults() {
    nav('natijalar');
    V.innerHTML = '<h1>Natijalar</h1><p class="mut">Guruhni tanlang — har oʻquvchining davomati, test va uy vazifa natijalari bitta jadvalda.</p>' +
      (D.groups.length ? D.groups.map(function (g) { return '<a class="it" href="#/g/' + g.id + '/nat"><span class="ico g">📊</span><span class="tx"><b>' + E(g.name) + '</b><span>' + D.as.filter(function (a) { return a.gid === g.id; }).length + ' ta vazifa</span></span><span class="ch">›</span></a>'; }).join('') : empty('👥', 'Avval guruh oching.'));
  }

  /* ---------- STATISTIKA (o'qituvchi va o'quvchi) ---------- */
  var sP = '30', sG = 'all', sC = null;
  function sIn(t) { return sP === 'all' || (t && Date.now() - +new Date(t) <= +sP * 864e5); }
  function sTile(v, t) { return '<div class="tile"><b>' + v + '</b><span>' + t + '</span></div>'; }
  function sReal(r) { return !/\(xatolar\)$/.test(String(r.topic)); }
  function sAvg(L) { return L.length ? Math.round(L.reduce(function (a, r) { return a + pct(r.correct, r.total); }, 0) / L.length) : null; }
  function sPill(p) { return p == null ? '<span class="mut">—</span>' : '<span class="pill ' + (p >= 80 ? 'g' : p >= 60 ? 'y' : 'r') + '">' + p + '%</span>'; }
  function sName(t) { return String(t).replace(/^a20v:[^:]+: /, '').replace(/^avtotestonline: ([A-Z]{6}: )?/, ''); }
  function sDays(res) { /* oxirgi 14 kun: kuniga nechta test */
    var n = 14, c = [], i, d, k, m = {}, w = 336, hh = 130, mx = 1;
    res.forEach(function (r) { if (r.at) { k = iso(new Date(r.at)); m[k] = (m[k] || 0) + 1; } });
    for (i = n - 1; i >= 0; i--) { d = new Date(); d.setDate(d.getDate() - i); c.push([d, m[iso(d)] || 0]); mx = Math.max(mx, m[iso(d)] || 0); }
    return '<svg class="chart" viewBox="0 0 ' + w + ' ' + hh + '" role="img" aria-label="Oxirgi 14 kundagi testlar">' + c.map(function (x, j) { var bh = x[1] ? Math.max(4, x[1] / mx * 88) : 2, xx = j * 24 + 3;
      return '<g><title>' + dstr(x[0]) + ' — ' + x[1] + ' ta test</title><rect x="' + xx + '" y="' + (110 - bh) + '" width="18" height="' + bh + '" rx="4" fill="#0b5ed7" opacity="' + (x[1] ? 1 : .25) + '"/>' + (x[1] ? '<text x="' + (xx + 9) + '" y="' + (105 - bh) + '" font-size="10" text-anchor="middle" fill="currentColor">' + x[1] + '</text>' : '') + '<text x="' + (xx + 9) + '" y="124" font-size="10" text-anchor="middle" fill="currentColor" opacity=".7">' + x[0].getDate() + '</text></g>'; }).join('') + '</svg>';
  }
  function sTopics(res) { /* mavzu bo'yicha o'rtacha: {no:{p,n}} */
    var b = {}; res.forEach(function (r) { var m = /(\d+)-mavzu/.exec(r.topic); if (!m) return; (b[m[1]] = b[m[1]] || []).push(r); });
    return Object.keys(b).map(function (no) { var t = M.topics.filter(function (x) { return String(x.no) === no; })[0]; return { no: no, t: t, p: sAvg(b[no]), n: b[no].length }; }).filter(function (x) { return x.t; });
  }
  function sBind(f) { onSeg('sp', function (k) { sP = k; f(); }); }
  var SEG = [['7', '7 kun'], ['30', '30 kun'], ['all', 'Hammasi']];
  function tStat() {
    nav(''); if (!sC) busy('Statistika yuklanmoqda…');
    var get = sC && Date.now() - sC.t < 3e5 ? Promise.resolve(sC) : Promise.all([K.allStudents(), Promise.all(D.groups.map(function (g) { return members(g.id).catch(function () { return []; }); }))]).then(function (r) { return sC = { t: Date.now(), us: r[0][0], res: r[0][1].filter(sReal), pr: r[0][2], mem: r[1] }; });
    get.then(function (c) {
      if (location.hash !== '#/statistika') return;
      var ids = null, now = Date.now(), pv = {}; c.pr.forEach(function (p) { pv[p.id] = p.v || {}; });
      function idsOf(i) { var o = {}; (c.mem[i] || []).forEach(function (x) { if (x.ok !== false) o[x.id] = 1; }); return o; }
      D.groups.forEach(function (g, i) { if (g.id === sG) ids = idsOf(i); });
      var us = c.us.filter(function (u) { return !ids || ids[u.id]; }), by = {}; c.res.forEach(function (r) { (by[r.uid] = by[r.uid] || []).push(r); });
      var rows = us.map(function (u) { var all = by[u.id] || [], my = all.filter(function (r) { return sIn(r.at); }), v = pv[u.id] || {}, last = 0; all.forEach(function (r) { last = Math.max(last, r.at ? +r.at : 0); }); Object.keys(v).forEach(function (k) { last = Math.max(last, +v[k] || 0); });
        return { u: u, res: all, rv: v, n: my.length, all: all.length, avg: sAvg(my), vid: Object.keys(v).length, last: last, my: my }; });
      var R = [].concat.apply([], rows.map(function (x) { return x.my; })), act = rows.filter(function (x) { return x.last && now - x.last < 7 * 864e5; }).length;
      var top = rows.filter(function (x) { return x.n; }).sort(function (a, b) { return b.avg - a.avg || b.n - a.n; }).slice(0, 5);
      var bad = rows.filter(function (x) { return !x.last || now - x.last > 7 * 864e5 || (x.avg != null && x.avg < 60); }).sort(function (a, b) { return a.last - b.last; });
      var hard = sTopics(R).sort(function (a, b) { return a.p - b.p; }).slice(0, 5);
      var line = function (x, s) { return '<button class="it" data-u="' + E(x.u.id) + '" style="width:100%;text-align:left"><span class="ico">' + E(initials(x.u.name)) + '</span><span class="tx"><b>' + E(x.u.name) + '</b><span>' + s + '</span></span>' + sPill(x.avg) + '</button>'; };
      V.innerHTML = '<a class="back" href="#/">← Bosh sahifa</a><h1>Statistika</h1>' + seg('sp', SEG, sP) +
        (D.groups.length ? '<label class="l" for="sg">Guruh</label><select id="sg"><option value="all">Hamma oʻquvchilar</option>' + D.groups.map(function (g) { return '<option value="' + E(g.id) + '"' + (g.id === sG ? ' selected' : '') + '>' + E(g.name) + '</option>'; }).join('') + '</select>' : '') +
        '<div class="tiles" style="grid-template-columns:1fr 1fr;margin:12px 0">' + sTile(rows.length, 'oʻquvchi') + sTile(act, 'oxirgi 7 kunda faol') + sTile(R.length, 'ishlangan test') + sTile(R.length ? sAvg(R) + '%' : '—', 'oʻrtacha natija') + '</div>' +
        '<div class="card"><h2>Oxirgi 14 kundagi testlar</h2>' + sDays([].concat.apply([], rows.map(function (x) { return x.res; }))) + '</div>' +
        (D.groups.length > 1 && !ids ? '<div class="card tw"><h2>Guruhlar</h2><table><tr><th>Guruh</th><th>Oʻquvchi</th><th>Test</th><th>Oʻrtacha</th></tr>' + D.groups.map(function (g, i) { var o = idsOf(i), L = R.filter(function (r) { return o[r.uid]; }); return '<tr><td>' + E(g.name) + '</td><td>' + Object.keys(o).length + '</td><td>' + L.length + '</td><td>' + sPill(sAvg(L)) + '</td></tr>'; }).join('') + '</table></div>' : '') +
        '<div class="card"><h2>Eng qiyin mavzular</h2>' + (hard.length ? hard.map(function (x) { return '<a class="it" href="#/yangi/' + encodeURIComponent(x.t.id) + '"><span class="tx"><b>' + E(x.no + '. ' + x.t.n) + '</b><span>' + x.n + ' ta test · bosib, shu mavzudan vazifa bering</span></span>' + sPill(x.p) + '</a>'; }).join('') : '<p class="mut">Bu davrda mavzu testi ishlanmagan.</p>') + '</div>' +
        '<div class="card"><h2>Eng yaxshi natijalar</h2>' + (top.length ? top.map(function (x) { return line(x, x.n + ' ta test · ' + x.vid + '/31 mavzu'); }).join('') : '<p class="mut">Bu davrda test ishlanmagan.</p>') + '</div>' +
        '<div class="card"><h2>Eʼtibor kerak (' + bad.length + ')</h2><p class="mut sm">7 kundan beri kirmagan yoki oʻrtachasi 60% dan past.</p>' + (bad.length ? bad.slice(0, 15).map(function (x) { return line(x, x.last ? 'Oxirgi faollik: ' + dstr(x.last) : 'Hali boshlamagan'); }).join('') : '<p class="mut">Hamma faol 👍</p>') + '</div>' +
        '<a class="it" href="#/oquvchilar"><span class="ico g">🎓</span><span class="tx"><b>Hamma oʻquvchilar jadvali</b></span><span class="ch">›</span></a>';
      sBind(tStat); var s = document.getElementById('sg'); if (s) s.onchange = function () { sG = s.value; tStat(); };
      Array.prototype.forEach.call(V.querySelectorAll('[data-u]'), function (b) { b.onclick = function () { var x = rows.filter(function (y) { return y.u.id === b.getAttribute('data-u'); })[0], a = {}; Object.keys(x).forEach(function (k) { a[k] = x[k]; }); a.n = x.all; a.avg = sAvg(x.res); stDetail(a); }; });
    }, function (x) { V.innerHTML = '<a class="back" href="#/">← Bosh sahifa</a>' + empty('⚠️', 'Statistika yuklanmadi.'); err(x); });
  }
  function sStat() {
    nav('');
    var all = (D.res || []).filter(sReal), R = all.filter(function (r) { return sIn(r.at); }), q = 0, ok = 0, best = null, b = topicBest(all), rd = (D.prog && D.prog.v) || {};
    R.forEach(function (r) { q += r.total; ok += r.correct; best = Math.max(best || 0, pct(r.correct, r.total)); });
    var wk = function (a, z) { return sAvg(all.filter(function (r) { var d = r.at ? (Date.now() - r.at) / 864e5 : 1e9; return d >= a && d < z; })); }, w1 = wk(0, 7), w0 = wk(7, 14);
    var lv = R.filter(function (r) { return /^Jonli dars: /.test(r.topic); }), lt = all.filter(function (r) { return r.at; }).sort(function (x, y) { return y.at - x.at; }).slice(0, 10);
    V.innerHTML = '<a class="back" href="#/">← Bosh sahifa</a><h1>Mening statistikam</h1>' + seg('sp', SEG, sP) +
      '<div class="tiles" style="grid-template-columns:1fr 1fr;margin:12px 0">' + sTile(R.length, 'ishlangan test') + sTile(R.length ? sAvg(R) + '%' : '—', 'oʻrtacha natija') + sTile(best == null ? '—' : best + '%', 'eng yaxshi natija') + sTile(ok + ' / ' + q, 'toʻgʻri javob') + sTile(Object.keys(rd).length + '/' + (M.topics.length || 31), 'oʻqilgan mavzu') + sTile(streakBest() + ' kun', 'eng uzun seriya') + '</div>' +
      (w1 != null && w0 != null ? '<div class="card"><div class="row"><span>Bu hafta <b>' + w1 + '%</b>, oldingi hafta <b>' + w0 + '%</b></span><span class="sp"></span><span class="pill ' + (w1 >= w0 ? 'g' : 'r') + '">' + (w1 >= w0 ? '+' : '') + (w1 - w0) + '%</span></div></div>' : '') +
      '<div class="card"><h2>Oxirgi 14 kundagi testlar</h2>' + sDays(all) + '</div>' +
      (lv.length ? '<div class="card"><h2>Jonli darsdagi javoblar</h2>' + lv.slice().sort(function (x, y) { return (y.at || 0) - (x.at || 0); }).slice(0, 8).map(function (r) { return '<div class="row" style="padding:6px 0"><span>' + E(r.topic.slice(12)) + (r.at ? '<br><span class="mut sm">' + dstr(r.at) + '</span>' : '') + '</span><span class="sp"></span><b>' + r.correct + ' / ' + r.total + '</b></div>'; }).join('') + '</div>' : '') +
      '<div class="card"><h2>31 mavzu boʻyicha natijam</h2><p class="mut sm">Har mavzudagi eng yaxshi test natijasi. Mavzuni bosib, qayta ishlang.</p>' + M.topics.map(function (t) { var p = b[t.no]; return '<a class="row" style="padding:8px 0;border-bottom:1px solid var(--line);text-decoration:none;color:inherit;flex-wrap:nowrap" href="../kurs/#/dars/' + encodeURIComponent(t.id) + '"><span style="flex:1">' + E(t.no + '. ' + t.n) + '</span>' + sPill(p) + '</a>'; }).join('') + '</div>' +
      '<div class="card"><h2>Oxirgi testlar</h2>' + (lt.length ? lt.map(function (r) { return '<div class="row" style="padding:6px 0;flex-wrap:nowrap"><span style="flex:1">' + E(sName(r.topic)) + '<br><span class="mut sm">' + dtstr(r.at) + '</span></span>' + sPill(pct(r.correct, r.total)) + '</div>'; }).join('') : '<p class="mut">Hali test ishlanmagan.</p>') + '</div>';
    sBind(sStat);
  }

  /* ---------- yo'nalish ---------- */
  function route() {
    var p = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    if (TG) { if (p[0]) TG.BackButton.show(); else TG.BackButton.hide(); }
    if (!window.kaAccount) { V.innerHTML = empty('⚠️', 'Sahifa toʻliq yuklanmadi. Qayta oching.'); return; }
    if (!window.AT20_FIREBASE) return welcome(true);
    if (!me()) { if (p[0] === 'kod' && p[1]) try { sessionStorage.setItem('at20.kod', p[1]); } catch (e) {} return localStorage.getItem('at20.mehmon') === '1' ? guest() : welcome(false); }
    if (!D) busy();
    loadAll(!!(D && Date.now() - D.t > 20000)).then(function () {
      var kod = p[0] === 'kod' ? p[1] : (function () { try { var k = sessionStorage.getItem('at20.kod'); sessionStorage.removeItem('at20.kod'); return k; } catch (e) { return null; } })();
      if (kod && !isT()) return join(kod);
      if (!isT()) { checkNew(); watch(); }
      if (isT()) {
        if (p[0] === 'g' && p[1]) return tGroup(p[1], p[2] === 'nat' ? 'nat' : undefined);
        if (p[0] === 'vazifalar') return tTasks(); if (p[0] === 'yangi') return tNew(p[1]); if (p[0] === 'kurs') return tCourse(p[1]); if (p[0] === 'oquvchilar') return tStudents(); if (p[0] === 'statistika') return tStat(); if (p[0] === 'v' && p[1]) return tTask(p[1]);
        if (p[0] === 'natijalar') return tResults(); if (p[0] === 'jonli') return sLive(); if (p[0] === 'profil') return sProfile();
        return tGroups();
      }
      if (p[0] === 'statistika') return sStat(); if (p[0] === 'testlar') return sTests(); if (p[0] === 'uyvazifa') return sHw(); if (p[0] === 'uy' && p[1]) return sHwOne(p[1]);
      if (p[0] === 'jonli') return sLive(); if (p[0] === 'profil') return sProfile();
      sHome();
    }, function (x) {
      if (x && x.code === 'sozlanmagan') return welcome(true);
      console.warn(x); V.innerHTML = empty('📶', 'Maʼlumot yuklanmadi. Internetni tekshirib, qayta urining.') + '<button class="btn p w" onclick="location.reload()">Qayta urinish</button>';
    });
  }
  addEventListener('hashchange', route);
  addEventListener('ka-acc', function () { var u = me(); if (!u || !D || D.uid !== u.cloud) { D = null; ST = null; loading = null; mc = {}; } route(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && D && Date.now() - D.t > 60000) loadAll(true).then(route, function () {}); });
  route();
})();
