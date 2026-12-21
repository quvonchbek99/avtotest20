/* Avtotest online — YHQ 2026 kursi.
   Dars matnlari va savollar texnikum1son.uz dan olinadi (yhq/data/data.js, avtotest/data/bank.js) —
   u yerda yangilansa, kurs ham o'zi yangilanadi. Hisob va natijalar: avtotest20 hisobi (../hisob.js, alohida Firebase). */
(function () {
  'use strict';
  var D = window.APPDATA, B = window.BANK, T1 = window.ATO_T1 || 'https://texnikum1son.uz/';
  var V = document.getElementById('v'), VID = window.ATO_VIDEO || {};
  var KURS = 'avtotestonline', USTOZ = 'Axmad ustoz';
  if (!D || !B) { V.innerHTML = '<div class="card c"><h3>Kurs maʼlumotlari yuklanmadi</h3><p class="mut">Internetni tekshirib, sahifani yangilang.</p><button class="btn p" onclick="location.reload()">Qayta yuklash</button></div>'; return; }
  if (window.YHQScene) window.YHQScene.setBase(T1 + 'avtotest/img/signs/');

  /* ---------- yordamchilar ---------- */
  var cyr = false; try { cyr = localStorage.getItem('ato.cyr') === '1'; } catch (e) {}
  var TL = window.AT20_TIL && window.AT20_TIL.lang !== 'uz' ? window.AT20_TIL.t : null;
  function T(s) { s = String(s == null ? '' : s); if (TL) return TL(s); return cyr && window.Translit ? window.Translit.toCyr(s) : s; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function H(s) { return esc(T(s)).replace(/\^\{?(\d+)\}?/g, '<sup>$1</sup>'); }
  function toast(t) { var e = document.getElementById('toast'); e.textContent = T(t); e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(function () { e.className = ''; }, 2600); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function pick(a, n) { return shuffle(a).slice(0, n); }
  function seeded(seed, fn) { // bir xil vazifa — hamma o'quvchiga bir xil savollar
    var h = 2166136261; String(seed).split('').forEach(function (c) { h = Math.imul(h ^ c.charCodeAt(0), 16777619); });
    var r = Math.random; Math.random = function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    try { return fn(); } finally { Math.random = r; }
  }
  function pct(c, t) { return t ? Math.round(c * 100 / t) : 0; }
  function when(d) { if (!d) return ''; var p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(d.getDate()) + '.' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }

  /* ---------- kurs tuzilishi ---------- */
  var BOB = { umumiy: ['1'], haydovchi: ['2', '3'], piyoda: ['4', '5'], maxsus: ['6'], svetofor: ['7'], ishora: ['8'], manyovr: ['9'], joylashuv: ['10'], tezlik: ['11'], quvish: ['12'], toxtash: ['13'],
    chorraha: ['14', '15', '16'], piyodaotish: ['17', '17^{1}'], temiryol: ['18'], magistral: ['19', '20', '21'], yonalishli: ['22'], chiroqlar: ['23'], shatak: ['24'], tashish: ['25', '26', '27'], velosiped: ['28'], texnik: ['29'] };
  var BOLIM = { q: 'Yoʻl harakati qoidalari', b: 'Yoʻl belgilari va chiziqlari', x: 'Qoʻshimcha mavzular' };
  var QID = {}, BYT = {}; B.q.forEach(function (q) { QID[q.id] = q; (BYT[q.t] = BYT[q.t] || []).push(q.id); });
  var LS = B.topics.map(function (t, i) { return { id: t.id, no: i + 1, n: t.n, s: t.s, ids: BYT[t.id] || [] }; });
  var LID = {}; LS.forEach(function (l) { LID[l.id] = l; });
  var RULE = {}; D.rules.forEach(function (r) { RULE[r.n] = r; });
  var OTISH = 90; // mavzu testidan o'tish foizi

  /* ---------- hisob va saqlash ---------- */
  function me() { try { return window.kaAccount && window.kaAccount.me(); } catch (e) { return null; } }
  function skey() { var u = me(); return 'ato.v1.' + (u ? (u.cloud || (u.name + '|' + (u.group || ''))) : 'mehmon'); }
  function load() { try { return JSON.parse(localStorage.getItem(skey())) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(skey(), JSON.stringify(s)); } catch (e) {} }
  function best(kind, id) { var s = load(); return (s[kind] || {})[id] || null; }
  function record(kind, id, c, t, nomi) {
    var s = load(); s[kind] = s[kind] || {}; var o = s[kind][id];
    if (!o || pct(c, t) >= pct(o.c, o.t)) s[kind][id] = { c: c, t: t, at: Date.now() };
    s.son = (s.son || 0) + 1; save(s);
    var u = me(); if (!u || !u.cloud || !window.kaAccount.cloud) return;
    var kd = s.kod && /^[A-Z]{6}$/.test(s.kod) ? s.kod + ': ' : '';
    window.kaAccount.cloud().then(function (K) { return K && K.sendResult(/^a20v:/.test(nomi) ? nomi : KURS + ': ' + kd + nomi, c, t); }).then(function (ok) { if (ok === false) toast('Natija ustozga yuborilmadi — internetni tekshiring'); }, function () {});
  }
  var ST = null; function status() { if (!me() || !window.kaAccount.status) return Promise.resolve(null); return window.kaAccount.status().then(function (s) { ST = s; return s; }, function () { return null; }); }
  function isUstoz() { return !!(ST && (ST.teacher || ST.admin)); }

  function ukey() { var u = me(); return 'ato.ustoz.' + (u ? (u.cloud || u.name) : ''); }
  function guruhlar() { try { return JSON.parse(localStorage.getItem(ukey())) || []; } catch (e) { return []; } }
  function guruhSaqla(g) { try { localStorage.setItem(ukey(), JSON.stringify(g)); } catch (e) {} }
  function yangiKod() { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ', k = ''; for (var i = 0; i < 6; i++) k += a[Math.floor(Math.random() * a.length)]; return k; }
  function havola(g) { return location.origin + location.pathname + '#/guruh/' + g.kod + '/' + encodeURIComponent(g.nom); }
  function nusxa(x) { (navigator.clipboard ? navigator.clipboard.writeText(x) : Promise.reject()).then(function () { toast('Havoladan nusxa olindi'); }, function () { var i = document.getElementById('gn'); if (i) { i.value = x; i.select(); } toast('Havola maydonga yozildi — nusxalang'); }); }
  function qoshil(kod, nom) {
    kod = String(kod || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 6); nom = String(nom || '').slice(0, 40);
    if (kod.length !== 6) { toast('Kod 6 ta lotin harfidan iborat boʻladi'); return home(); }
    V.innerHTML = '<div class="card c"><h3>' + H('Guruhga qoʻshilish') + '</h3><p>' + H((nom ? '«' + nom + '» guruhi' : 'Guruh') + ' · kod: ' + kod) + '</p><p class="mut">' + H('Qoʻshilsangiz, test natijalaringiz shu guruh ustoziga koʻrinadi.') + '</p><div class="row" style="justify-content:center"><button class="btn p" id="ha">' + H('Qoʻshilish') + '</button><a class="btn" href="#/">' + H('Bekor qilish') + '</a></div></div>';
    document.getElementById('ha').onclick = function () { var s = load(); s.kod = kod; s.kodNom = nom; save(s); toast('Guruhga qoʻshildingiz'); location.hash = '#/'; };
  }

  /* ---------- bosh sahifa ---------- */
  function home() {
    var u = me(), g = !u && mehmon(), done = 0, tried = 0;
    LS.forEach(function (l) { var b = best('m', l.id); if (b) { tried++; if (pct(b.c, b.t) >= OTISH) done++; } });
    var ex = best('i', 'yakuniy'), h = '';
    h += '<div class="card hero"><h1>' + H('Avtotest online') + '</h1><p>' + H('Yoʻl harakati qoidalari 2026 boʻyicha toʻliq kurs: ' + LS.length + ' ta mavzu, ' + B.q.length + ' ta savol, ' + B.tickets.length + ' ta bilet va yakuniy imtihon. Ustoz: ' + USTOZ + '.') + '</p>';
    if (u || g) {
      if (window.AT20_DARAJA) h += window.AT20_DARAJA.card(window.AT20_DARAJA.of(u), T);
      h += '<div class="bar"><i style="width:' + pct(done, LS.length) + '%"></i></div><div class="stats"><div><b>' + done + ' / ' + LS.length + '</b>' + H('mavzu oʻzlashtirildi') + '</div><div><b>' + tried + '</b>' + H('mavzu boshlangan') + '</div><div><b>' + (ex ? pct(ex.c, ex.t) + '%' : '—') + '</b>' + H('yakuniy imtihon') + '</div></div>';
      var nx = LS.filter(function (l) { var b = best('m', l.id); return !b || pct(b.c, b.t) < OTISH; })[0];
      h += '<div class="row">' + (nx ? '<a class="btn a" href="#/dars/' + nx.id + '">' + H((tried ? 'Davom etish: ' : 'Boshlash: ') + nx.no + '-mavzu') + ' ▶</a>' : '<a class="btn a" href="#/imtihon">' + H('Yakuniy imtihon') + ' ▶</a>') +
        (isUstoz() ? '<a class="btn" href="#/natijalar">📊 ' + H('Natijalar va guruh ochish') + '</a>' : '') + '</div>';
      var sg = load();
      h += sg.kod ? '<p style="font-size:14px">👥 ' + H('Guruhingiz: ' + (sg.kodNom || sg.kod) + ' (kod ' + sg.kod + ')') + ' · <a href="#" id="gch" style="color:#fff">' + H('guruhdan chiqish') + '</a></p>'
        : (isUstoz() ? '' : '<form id="gk" class="row" style="margin-top:12px"><input id="gki" maxlength="6" placeholder="' + esc(T('Ustoz bergan kod')) + '" style="text-transform:uppercase;width:170px" autocomplete="off"><button class="btn s">' + H('Guruhga qoʻshilish') + '</button></form>');
      if (g) h += '<p style="font-size:14px">👀 ' + H('Mehmon rejimi: natijalar faqat shu qurilmada saqlanadi.') + ' <a href="#" id="kir" style="color:#fff">' + H('Hisob ochish') + '</a></p>';
      else if (!u.cloud) h += '<p style="font-size:14px">' + H('Diqqat: hisobingiz faqat shu qurilmada. Natijalaringiz ustozga borishi uchun parolli hisob bilan kiring.') + '</p>';
    } else {
      h += '<div class="row"><button class="btn a" id="kir">' + H('Kirish yoki hisob ochish') + '</button><button class="btn s" id="meh">👀 ' + H('Roʻyxatdan oʻtmasdan boshlash') + '</button></div><p style="font-size:14px">' + H('Kurs bepul. Hisob ochsangiz natijalaringiz saqlanadi va ustoz ularni koʻrib boradi; hisobsiz ham oʻqish mumkin.') + '</p>';
    }
    h += '</div>';
    h += '<div class="kvid"><video controls playsinline preload="none" poster="video/poster.jpg" src="video/avtotest20-kurs.mp4"></video><p class="mut">' + H('🎬 Kurs bilan tanishuv — 1 daqiqa') + '</p></div>';
    ['q', 'b', 'x'].forEach(function (s) {
    h += '<h2>' + H(BOLIM[s]) + '</h2><div class="list">';
      LS.filter(function (l) { return l.s === s; }).forEach(function (l) {
        var b = best('m', l.id), p = b ? pct(b.c, b.t) : null, k = p == null ? '' : p >= OTISH ? ' ok' : ' try';
        h += '<a class="ls' + k + '" href="#/dars/' + l.id + '"><span class="im"><img loading="lazy" alt="" src="img/s/' + l.id + '.jpg" onerror="this.parentNode.classList.add(\'no\');this.remove()"></span><span class="n">' + (p != null && p >= OTISH ? '✓' : l.no) + '</span><span class="t"><b>' + H(l.n) + '</b><small>' + H(l.ids.length + ' ta savol') + '</small></span><span class="pc">' + (p == null ? '' : p + '%') + '</span></a>';
      });
      h += '</div>';
    });
    var xn = xatolar().length; if (xn) h += '<a class="card xcard" href="#/xatolar"><b>❗ ' + H('Xatolarim') + ' — ' + xn + ' ' + H('ta savol') + '</b><span class="mut">' + H('Avval xato qilgan savollaringizni qayta yeching. Toʻgʻri javob bersangiz, roʻyxatdan oʻchadi.') + '</span></a>';
    h += '<h2>' + H('Imtihon biletlari') + '</h2><p class="mut">' + H('Har biletda ' + B.exam.n + ' ta savol. Koʻpi bilan ' + B.exam.err + ' ta xato qilish mumkin.') + '</p><div class="tk">';
    B.tickets.forEach(function (t, i) { var b = best('b', i + 1), k = !b ? '' : (b.t - b.c) <= B.exam.err ? ' class="ok"' : ' class="try"'; h += '<a' + k + ' href="#/bilet/' + (i + 1) + '"><small>' + H('Bilet') + '</small><b>' + (i + 1) + '</b><i>' + (!b ? H('20 savol') : (b.c + '/' + b.t)) + '</i></a>'; });
    h += '</div><h2>' + H('Yakuniy imtihon') + '</h2><div class="card"><p style="margin-top:0">' + H(B.exam.n + ' ta savol, ' + B.exam.min + ' daqiqa. ' + (B.exam.err + 1) + '-xatoda imtihon toʻxtaydi — haqiqiy imtihondagidek.') + '</p><a class="btn p" href="#/imtihon">' + H('Imtihonni boshlash') + '</a>' + (ex ? ' <span class="mut">' + H('Eng yaxshi natija: ' + ex.c + ' / ' + ex.t) + '</span>' : '') + '</div>';
    V.innerHTML = h;
    var gk = document.getElementById('gk'); if (gk) gk.onsubmit = function (e) { e.preventDefault(); location.hash = '#/guruh/' + document.getElementById('gki').value.toUpperCase().replace(/[^A-Z]/g, ''); };
    var gch = document.getElementById('gch'); if (gch) gch.onclick = function (e) { e.preventDefault(); var s = load(); delete s.kod; delete s.kodNom; save(s); toast('Guruhdan chiqdingiz'); home(); };
    var k = document.getElementById('kir'); if (k) k.onclick = function () { window.kaAccount ? window.kaAccount.open() : toast('Hisob tizimi yuklanmadi'); };
    var mh = document.getElementById('meh'); if (mh) mh.onclick = function () { try { localStorage.setItem('at20.mehmon', '1'); } catch (e) {} home(); };
  }

  /* ---------- dars (nazariya) ---------- */
  function hl(h) { if (cyr || TL) return h; return h.replace(/(^|[\s(«“,])(\d+(?:[.,]\d+)?(?:\s?[–-]\s?\d+(?:[.,]\d+)?)?)(\s?(?:metr|kilometr|kilovatt|kVt|sm<sup>3<\/sup>|daqiqa|soat|kg|tonna|yosh|nafar))/g, '$1<mark class="n">$2$3</mark>').replace(/(^|[\s,(])(soʻzsiz bajarishlari shart|taqiqlanadi|mumkin emas|hisoblanmaydi|tenglashtiriladi|qoidabuzarlik deb eʼtirof etilmaydi|shart|majbur)(?=[\s.,;:)]|$)/g, '$1<mark class="k">$2</mark>'); }
  function para(p) { return '<p class="pt' + (p.n ? '' : ' sub') + '">' + (p.n ? '<b class="bn">' + H(p.n) + '.</b> ' : '') + hl(H(p.t)) + '</p>'; }
  function chapter(n) {
    var r = RULE[n]; if (!r) return '';
    var blocks = [], cur = null; r.p.forEach(function (p) { if (p.n || !cur) { cur = [p]; blocks.push(cur); } else cur.push(p); });
    var h = '<div class="ch"><h3>' + H(r.n + '-bob. ' + r.title) + '</h3>';
    blocks.forEach(function (b) {
      if (b.length > 9) h += para(b[0]) + '<details class="more"><summary>' + H('Toʻliq koʻrsatish (' + (b.length - 1) + ' ta band)') + '</summary>' + b.slice(1).map(para).join('') + '</details>';
      else h += b.map(para).join('');
    });
    return h + '</div>';
  }
  function signs(n) {
    var g = D.signs.groups.filter(function (x) { return x.n === n; })[0]; if (!g) return '';
    return (g.intro || []).map(function (t) { return '<p>' + H(t) + '</p>'; }).join('') + '<div class="sg">' + g.items.map(function (it) {
      return '<figure>' + (it.img || []).map(function (f) { return '<img loading="lazy" src="' + T1 + 'yhq/img/signs/' + esc(f) + '" alt="">'; }).join(' ') + '<figcaption><b>' + H(it.nums.join(', ')) + '</b> ' + H(it.name) + (it.d && it.d.length ? '<small>' + it.d.map(H).join(' ') + '</small>' : '') + '</figcaption></figure>';
    }).join('') + '</div>';
  }
  function markings() {
    return D.markings.groups.map(function (g) {
      return '<div class="ch"><h3>' + H(g.title) + '</h3>' + (g.intro || []).map(function (t) { return '<p>' + H(t) + '</p>'; }).join('') + g.items.map(function (it) {
        return '<div class="mk"><img loading="lazy" src="' + T1 + 'yhq/img/markings/' + esc(it.id) + '.svg" alt="" onerror="this.style.visibility=\'hidden\'"><div><b>' + H(it.nums.join(', ')) + '</b> — ' + H(it.t) + (it.note ? '<br><small class="mut">' + H(it.note) + '</small>' : '') + '</div></div>';
      }).join('') + '</div>';
    }).join('');
  }
  function fines() {
    return '<p>' + H('Bazaviy hisoblash miqdori (BHM): ' + String(D.meta.bhm).replace(/\B(?=(\d{3})+$)/g, ' ') + ' soʻm (' + D.meta.bhmDate + ').') + '</p>' + D.fines.map(function (f) {
      return '<div class="ch"><h3>' + H(f.n + '-modda. ' + f.title) + '</h3>' + f.parts.map(function (p) { return '<div class="fine">' + H(p.off) + '<em>' + H(p.sanc) + '</em></div>'; }).join('') + '</div>';
    }).join('');
  }
  function facts(l) { // nazariya matni yo'q mavzular: savollar izohidan asosiy qoidalar
    var seen = {}, out = [];
    l.ids.forEach(function (id) { var e = QID[id].e; if (e && !seen[e]) { seen[e] = 1; out.push(e); } });
    return '<p>' + H('Bu mavzuning asosiy qoidalari:') + '</p>' + out.map(function (e) { return '<p class="pt">• ' + H(e) + '</p>'; }).join('');
  }
  function theory(l) {
    if (window.YODLA && window.YODLA[l.id]) return yodla(l);
    if (BOB[l.id]) {
      var h = BOB[l.id].map(chapter).join('');
      if (l.id === 'texnik' && D.il3) h += '<div class="ch"><h3>' + H(D.il3.title) + '</h3>' + D.il3.items.map(function (it) { return it.h ? '<p class="pt"><b>' + H(it.h) + '</b></p>' : it.t ? '<p class="pt sub">' + (it.n ? '<b>' + H(it.n) + '</b> ' : '') + H(it.t) + '</p>' : ''; }).join('') + '</div>';
      return h;
    }
    if (/^belgi\d$/.test(l.id)) return signs(l.id.slice(5));
    if (l.id === 'chiziq') return markings();
    if (l.id === 'jarima') return fines();
    return facts(l);
  }
  function video(v) {
    if (v.drive) return '<div class="vid"><iframe src="https://drive.google.com/file/d/' + esc(v.drive) + '/preview" title="Video dars" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe></div>';
    if (v.yt) return '<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.yt) + '?rel=0" title="Video dars" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>';
    return '<div class="vid"><video controls preload="metadata" playsinline src="' + esc(v.src) + '"></video></div>';
  }
  /* ---------- eslab qolish rejimi (YODLA) ---------- */
  function tkey(t) { return String(t).replace(/\s*\(bundan buyon[^)]*\)\s*$/, ''); }
  function ymode(l) { return l.id === 'umumiy' ? 'atama' : BOB[l.id] ? 'band' : /^belgi\d$/.test(l.id) ? 'belgi' : l.id === 'chiziq' ? 'chiziq' : l.id === 'jarima' ? 'jarima' : 'fakt'; }
  function yterms(l) {
    var Y = window.YODLA[l.id], out = { bands: [], cards: [], byT: {} }, cur = null;
    BOB[l.id].forEach(function (n) { var r = RULE[n]; if (!r) return; r.p.forEach(function (p) {
      var i = p.t.indexOf(' — '), term = i > 0 && i < 120 && !p.n && /^[a-zʻʼ‘’'-]/.test(p.t) ? p.t.slice(0, i) : null;
      if (term && out.bands.length && out.bands[out.bands.length - 1].n === '6') { cur = { t: tkey(term), raw: term, d: p.t.slice(i + 3), more: [] }; out.cards.push(cur); out.byT[cur.t] = cur; return; }
      if (cur && !p.n) { cur.more.push(p.t); return; }
      if (p.n || !out.bands.length) { cur = null; out.bands.push({ n: p.n || '', ps: [p] }); } else out.bands[out.bands.length - 1].ps.push(p);
    }); });
    out.cards.forEach(function (c) { c.q = (Y.qisqa || {})[c.t] || ''; });
    return out;
  }
  function ybands(l) { var bs = [], by = {}; BOB[l.id].forEach(function (n) { var r = RULE[n]; if (!r) return; r.p.forEach(function (p) { if (p.n || !bs.length) { var b = { n: p.n || ('_' + n), bob: r, ps: [p] }; bs.push(b); by[b.n] = b; } else bs[bs.length - 1].ps.push(p); }); }); return { list: bs, by: by }; }
  function bandHtml(b, Y) { var t = (Y.bandlar || {})[b.n]; return (t ? '<h3 class="bh"><span>' + H(b.n) + '</span>' + H(t) + '</h3>' : '') + b.ps.map(para).join(''); }
  function ycard(c) { return '<div class="tm" id="t-' + esc(c.t.replace(/\W+/g, '_')) + '"><b class="tw">' + H(c.t.toUpperCase()) + '</b>' + (c.q ? '<span class="gist">' + H('Qisqasi: ') + '<b>' + H(c.q) + '</b></span>' : '') + '<p>' + hl(H(c.d)) + '</p>' + c.more.map(function (m) { return '<p class="sub">' + hl(H(m)) + '</p>'; }).join('') + '</div>'; }
  function signImg(f) { return '<img loading="lazy" src="' + T1 + 'yhq/img/signs/' + esc(f) + '" alt="">'; }
  function short(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s; }
  function bhmText(p) { var b = p.bhm; if (!b || !b.length) return short(T(p.sanc), 80); return b.map(function (r) { return r.map(function (x) { return String(x).replace('.', ','); }).join(' – ') + ' BHM'; }).join(' / '); }
  function ycards(l) {
    var Y = window.YODLA[l.id], m = ymode(l), out = [];
    if (m === 'atama') yterms(l).cards.forEach(function (c) { out.push({ k: c.t, f: '<span class="kt">' + H(c.t.toUpperCase()) + '</span><span class="mut">' + H('Maʼnosini eslang, keyin bosing') + '</span>', b: '<span class="kt">' + H(c.t.toUpperCase()) + '</span><span class="gist"><b>' + H(c.q) + '</b></span><span class="kd">' + hl(H(c.d)) + '</span>', tq: '<span class="mut">' + H('Qaysi atama?') + '</span><span class="kd">' + hl(H(c.d)) + '</span>', ta: c.t.toUpperCase(), g: c.q, raw: c.t }); });
    else if (m === 'belgi') { var g = D.signs.groups.filter(function (x) { return x.n === l.id.slice(5); })[0]; (g ? g.items : []).forEach(function (it) { if (!it.img || !it.img.length) return; var im = '<span class="kimg">' + it.img.slice(0, 2).map(signImg).join('') + '</span>'; out.push({ k: it.id, f: im + '<span class="mut">' + H('Bu qaysi belgi? Eslang, keyin bosing') + '</span>', b: im + '<span class="kt">' + H(it.nums.join(', ') + ' ' + it.name) + '</span>' + (it.d && it.d.length ? '<span class="kd">' + H(short(it.d.map(T).join(' '), 260)) + '</span>' : ''), tq: im + '<span class="mut">' + H('Bu qaysi belgi?') + '</span>', ta: it.name, g: it.nums.join(', ') + ' — ' + it.name + (it.d && it.d.length ? '. ' + short(it.d[0], 140) : '') }); }); }
    else if (m === 'chiziq') D.markings.groups.forEach(function (g) { g.items.forEach(function (it) { var im = '<span class="kimg"><img loading="lazy" src="' + T1 + 'yhq/img/markings/' + esc(it.id) + '.svg" alt=""></span>'; out.push({ k: it.id, f: im + '<span class="mut">' + H('Bu chiziq nimani bildiradi?') + '</span>', b: im + '<span class="kt">' + H(it.nums.join(', ')) + '</span><span class="kd">' + H(it.t) + '</span>', tq: im + '<span class="mut">' + H('Bu chiziq nimani bildiradi?') + '</span>', ta: short(T(it.t), 90), g: it.nums.join(', ') + ' — ' + short(it.t, 160) }); }); });
    else if (m === 'jarima') D.fines.forEach(function (f) { f.parts.forEach(function (p, i) { out.push({ k: f.n + '.' + i, f: '<span class="mut">' + H(f.n + '-modda · Qancha jarima?') + '</span><span class="kd">' + H(short(T(p.off), 240)) + '</span>', b: '<span class="kt">' + H(bhmText(p)) + '</span><span class="kd">' + H(p.sanc) + '</span>', tq: '<span class="mut">' + H(f.n + '-modda · Qancha jarima?') + '</span><span class="kd">' + H(short(T(p.off), 240)) + '</span>', ta: bhmText(p), g: p.sanc }); }); });
    (Y.kartalar || []).forEach(function (c, i) { out.push({ k: 'q' + i, f: '<span class="mut">' + H('Savol') + '</span><span class="kq">' + H(c[0]) + '</span>', b: '<span class="kq">' + H(c[0]) + '</span><span class="gist"><b>' + H(c[1]) + '</b></span>' + (c[2] ? '<span class="kd">' + H(c[2]) + '</span>' : ''), tq: '<span class="mut">' + H('Savol') + '</span><span class="kq">' + H(c[0]) + '</span>', ta: c[1], g: c[2] || c[1] }); });
    var seen = {}; return out.filter(function (c) { if (seen[c.ta + '|' + c.k]) return false; seen[c.ta + '|' + c.k] = 1; return true; });
  }
  function yodla(l) {
    var Y = window.YODLA[l.id], m = ymode(l), h = '', secs = [];
    if (m === 'atama') { secs.push(['bandlar', '📜', '1–5-bandlar: asosiy qoidalar']); Y.guruhlar.forEach(function (g) { secs.push(['g-' + g.id, g.ico, g.n + ' (' + g.t.length + ')']); }); }
    else if (m === 'band' && Y.guruhlar) Y.guruhlar.forEach(function (g, i) { secs.push(['g' + i, g.ico, g.n]); });
    else if (m === 'band') secs.push(['g0', '📜', 'Kitob matni']);
    else secs.push(['matn', '📜', m === 'belgi' ? 'Belgilar' : m === 'chiziq' ? 'Yoʻl chiziqlari' : m === 'jarima' ? 'Jarimalar jadvali' : 'Asosiy qoidalar']);
    var stops = secs.concat(Y.raqamlar ? [['raqam', '🔢', 'Raqamlarni eslab qoling']] : []).concat(Y.juftlar && Y.juftlar.length ? [['juft', '⚖️', 'Adashtirmang']] : []).concat([['usul', '🧠', 'Eslab qolish usullari'], ['karta', '🃏', 'Kartochkalar'], ['test', '🏁', 'Mavzu testi']]);
    h += '<nav class="ymap card" aria-label="' + esc(T('Dars yoʻl xaritasi')) + '"><h2>' + H('🗺️ Dars yoʻl xaritasi') + '</h2><p class="mut">' + H('Darsni shu yoʻl boʻylab oʻting: bekatni bossangiz, oʻsha joyga oʻtadi.') + '</p><ol class="road">' + stops.map(function (s, i) { return '<li><a href="#" data-go="' + s[0] + '"><span class="st">' + s[1] + '</span><span class="sn">' + (i + 1) + '</span><span class="sl">' + H(s[2]) + '</span></a></li>'; }).join('') + '</ol></nav>';
    if ((window.TVID || {})[l.id]) h += '<section class="card ytv"><h2>' + H('🎬 Mavzu videosi') + '</h2><video controls playsinline preload="none" poster="video/t/' + l.id + '.jpg" src="video/t/' + l.id + '.mp4"></video><p class="mut">' + H('8 soniyalik qisqa sahna: mavzuning asosiy gʻoyasini koʻz oldingizga keltiring.') + '</p></section>';
    if (Y.goya) h += '<section class="card"><h2>' + H('💡 Asosiy gʻoyalar') + '</h2><div class="goya">' + Y.goya.map(function (g) { return '<div><span>' + g[0] + '</span><b>' + H(g[1]) + '</b><p>' + H(g[2]) + '</p></div>'; }).join('') + '</div></section>';
    if (m === 'atama') {
      var X = yterms(l), used = {};
      h += '<section class="card" id="y-bandlar"><h2>' + H('📜 Kitob matni: 1–6-bandlar') + '</h2>' + X.bands.map(function (b) { return (b.n && Y.bandlar[b.n] ? '<h3 class="bh"><span>' + H(b.n) + '</span>' + H(Y.bandlar[b.n]) + '</h3>' : '') + b.ps.map(para).join(''); }).join('') + '</section>';
      Y.guruhlar.forEach(function (g) { h += '<section class="card" id="y-g-' + g.id + '"><h2>' + g.ico + ' ' + H(g.n) + '</h2><div class="tms">' + g.t.map(function (t) { var c = X.byT[t]; if (!c) return ''; used[t] = 1; return ycard(c); }).join('') + '</div></section>'; });
      var rest = X.cards.filter(function (c) { return !used[c.t]; }); if (rest.length) h += '<section class="card"><h2>' + H('Boshqa atamalar') + '</h2><div class="tms">' + rest.map(ycard).join('') + '</div></section>';
    } else if (m === 'band') {
      var Bd = ybands(l), done = {};
      (Y.guruhlar || [{ ico: '📜', n: 'Kitob matni', b: Bd.list.map(function (b) { return b.n; }) }]).forEach(function (g, i) { h += '<section class="card" id="y-g' + i + '"><h2>' + g.ico + ' ' + H(g.n) + '</h2>' + g.b.map(function (n) { var b = Bd.by[n]; if (!b) return ''; done[n] = 1; return bandHtml(b, Y); }).join('') + '</section>'; });
      var left = Bd.list.filter(function (b) { return !done[b.n]; }); if (left.length) h += '<section class="card"><h2>' + H('📜 Kitob matni (davomi)') + '</h2>' + left.map(function (b) { return bandHtml(b, Y); }).join('') + '</section>';
      if (l.id === 'texnik' && D.il3) h += '<section class="card"><h2>' + H(D.il3.title) + '</h2>' + D.il3.items.map(function (it) { return it.h ? '<p class="pt"><b>' + H(it.h) + '</b></p>' : it.t ? '<p class="pt sub">' + (it.n ? '<b>' + H(it.n) + '</b> ' : '') + hl(H(it.t)) + '</p>' : ''; }).join('') + '</section>';
    } else h += '<section class="card" id="y-matn"><h2>' + H('📜 ' + stops[0][2]) + '</h2>' + (m === 'belgi' ? signs(l.id.slice(5)) : m === 'chiziq' ? markings() : m === 'jarima' ? fines() : facts(l)) + '</section>';
    var Rq = Y.raqamlar;
    if (Rq) h += '<section class="card" id="y-raqam"><h2>' + H('🔢 Raqamlarni eslab qoling') + '</h2>' + (Rq.eslatma ? '<p class="mut">' + H(Rq.eslatma) + '</p>' : '') + (Rq.zina ? '<div class="zina">' + Rq.zina.map(function (z, i) { return '<div style="--i:' + i + '"><span>' + z[0] + '</span><b>' + H(z[1]) + '</b><small>' + H(z[2]) + '</small><em>' + H(z[3]) + '</em></div>'; }).join('') + '</div>' : '') + (Rq.boshqa ? '<table class="rq">' + Rq.boshqa.map(function (r) { return '<tr><th>' + H(r[0]) + '</th><td><b>' + H(r[1]) + '</b>' + (r[2] ? '<br><span class="mut">' + H(r[2]) + '</span>' : '') + '</td></tr>'; }).join('') + '</table>' : '') + '</section>';
    if (Y.juftlar && Y.juftlar.length) h += '<section class="card" id="y-juft"><h2>' + H('⚖️ Adashtirmang') + '</h2><p class="mut">' + H('Imtihonda eng koʻp chalkashtiriladigan juftliklar.') + '</p>' + Y.juftlar.map(function (j) { var q = Y.qisqa || {}; return '<div class="jf"><div><b>' + H(j[0].toUpperCase()) + '</b>' + (q[j[0]] ? '<span>' + H(q[j[0]]) + '</span>' : '') + '</div><i>≠</i><div><b>' + H(j[1].toUpperCase()) + '</b>' + (q[j[1]] ? '<span>' + H(q[j[1]]) + '</span>' : '') + '</div><p>👉 ' + H(j[2]) + '</p></div>'; }).join('') + '</section>';
    var U = m === 'atama' ? ['Yoʻl xaritasi: avval umumiy rasmni koʻring — atamalar 8 ta guruhga boʻlingan.', 'Kalit soʻz: har atama KATTA harfda, yonida «Qisqasi» — avval shuni yodlang, keyin toʻliq matnni oʻqing.', 'Raqamlar zinapoyasi: 25 va 50 chegaralarini bir marta tushunsangiz, 6 ta transport turini adashtirmaysiz.']
      : m === 'belgi' || m === 'chiziq' ? ['Shakl va rang mantigʻi: avval guruhning umumiy belgisini (shakli, rangi) yodlang — har bir belgini alohida emas.', 'Rasm → nom: kartochkada belgini koʻrib, nomini ovoz chiqarib ayting, keyin tekshiring.', 'Raqam bilan bogʻlang: belgi raqami guruhni bildiradi — birinchi raqam guruh raqami.']
      : ['Yoʻl xaritasi: avval boʻlimlar tartibini koʻring — mavzu nechta qismdan iboratini bilasiz.', 'Kalit soʻz: har band boshida qisqa sarlavha — avval sarlavhalarni yodlang, keyin toʻliq matnni oʻqing.', 'Raqamlar: sariq bilan ajratilgan raqamlar jadvalda yigʻilgan — ularni alohida takrorlang.'];
    U = U.concat(['Adashtirmang: oʻxshash qoidalarni yonma-yon solishtiring.', 'Hikoya usuli: quyidagi hikoyani oʻqing — qoidalar bitta manzara boʻlib esda qoladi.', 'Kartochkalar va oraliq takrorlash: bugun, ertaga, 3 kundan keyin va bir haftadan keyin takrorlang.', 'Oʻzingizni tekshiring: mavzu testini ishlang, xatolar «Xatolarim»ga tushadi.', 'Boshqaga tushuntiring: pastdagi savollarni doʻstingizga 1 daqiqada tushuntirib bering.']);
    h += '<section class="card" id="y-usul"><h2>' + H('🧠 Eslab qolish usullari') + '</h2><ol class="usul">' + U.map(function (u) { return '<li>' + H(u) + '</li>'; }).join('') + '</ol>' + (Y.hikoya ? '<div class="hik"><b>' + H('📖 Yoʻl hikoyasi') + '</b><p>' + H(Y.hikoya) + '</p></div>' : '') + (Y.tushuntir ? '<div class="hik"><b>' + H('🗣️ Doʻstingizga tushuntiring') + '</b><ul>' + Y.tushuntir.map(function (t) { return '<li>' + H(t) + '</li>'; }).join('') + '</ul></div>' : '') + '</section>';
    h += '<section class="card" id="y-karta"><h2>' + H('🃏 Kartochkalar') + '</h2><p class="mut">' + H('Bilganingiz kamroq, bilmaganingiz koʻproq chiqadi. Natija shu telefonda saqlanadi.') + '</p><div class="seg" id="km"><button class="on" data-k="v">' + H('Varaqlash') + '</button><button data-k="t">' + H(m === 'atama' ? 'Atamani top' : 'Javobni top') + '</button></div><div id="kbox"></div></section>';
    return h;
  }
  function yodlaBind(l) {
    var C = ycards(l), key = 'ato.karta.' + l.id, S = {}, mode = 'v', DAY = 864e5, IV = [0, 1, 3, 7];
    try { S = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
    function save() { try { localStorage.setItem(key, JSON.stringify(S)); } catch (e) {} }
    function st(k) { return S[k] || { b: 0, d: 0 }; }
    function mark(k, ok) { var s = st(k); s.b = ok ? Math.min(3, s.b + 1) : 0; s.d = Date.now() + IV[s.b] * DAY; S[k] = s; save(); }
    function due() { var now = Date.now(); return C.filter(function (c) { return st(c.k).d <= now; }).sort(function (a, b) { return st(a.k).b - st(b.k).b || Math.random() - .5; }); }
    function head() { var n = C.length, k = C.filter(function (c) { return st(c.k).b >= 3; }).length, d = due().length; return '<div class="kh"><span class="pill g">' + H('Yodlangan: ' + k + ' / ' + n) + '</span><span class="pill y">' + H('Bugun takrorlash: ' + d) + '</span></div><div class="kp"><i style="width:' + pct(k, n) + '%"></i></div>'; }
    var K = document.getElementById('kbox'), Y = window.YODLA[l.id];
    function draw() {
      var q = due(); if (!q.length) { K.innerHTML = head() + '<div class="kc done"><b>' + H('Barakalla! Bugungi kartochkalar tugadi 🎉') + '</b><p class="mut">' + H('Ertaga qayting — takrorlash vaqti kelganlari yana chiqadi.') + '</p><button class="btn" id="kr">' + H('Hammasini qaytadan') + '</button></div>'; document.getElementById('kr').onclick = function () { S = {}; save(); draw(); }; return; }
      var c = q[0];
      if (mode === 'v') {
        K.innerHTML = head() + '<button class="kc" id="kf" aria-label="' + esc(T('Kartochkani aylantirish')) + '">' + c.f + '</button><div class="row kb" hidden id="kb"><button class="btn bad" data-a="0">' + H('✗ Bilmadim') + '</button><button class="btn ok" data-a="1">' + H('✓ Bildim') + '</button></div>';
        document.getElementById('kf').onclick = function () { this.classList.add('back'); this.innerHTML = c.b; document.getElementById('kb').hidden = false; };
        Array.prototype.forEach.call(K.querySelectorAll('[data-a]'), function (b) { b.onclick = function () { mark(c.k, b.getAttribute('data-a') === '1'); draw(); }; });
      } else {
        var pool = shuffle(C.filter(function (x) { return x.ta !== c.ta; })), opts = [], seenA = {};
        pool.forEach(function (x) { if (opts.length < 3 && !seenA[x.ta]) { seenA[x.ta] = 1; opts.push(x); } }); opts.push(c); opts = shuffle(opts);
        K.innerHTML = head() + '<div class="kc q">' + c.tq + '</div><div class="ko">' + opts.map(function (o, i) { return '<button class="btn" data-o="' + i + '">' + H(o.ta) + '</button>'; }).join('') + '</div><div id="kx"></div>';
        Array.prototype.forEach.call(K.querySelectorAll('[data-o]'), function (b) { b.onclick = function () {
          var o = opts[+b.getAttribute('data-o')], ok = o === c; mark(c.k, ok);
          Array.prototype.forEach.call(K.querySelectorAll('[data-o]'), function (x) { x.disabled = true; if (opts[+x.getAttribute('data-o')] === c) x.classList.add('ok'); }); if (!ok) b.classList.add('bad');
          var jf = (Y.juftlar || []).filter(function (j) { return c.raw && (j[0] === c.raw || j[1] === c.raw); })[0];
          document.getElementById('kx').innerHTML = '<div class="kx ' + (ok ? 'g' : 'r') + '"><b>' + H(ok ? '✓ Toʻgʻri!' : '✗ Notoʻgʻri. Toʻgʻri javob: ' + c.ta) + '</b>' + (ok ? '' : '<p>' + H('🧭 Yoʻl-yoʻriq: ') + '<b>' + H(c.g) + '</b></p>' + (o.g && o.g !== c.g ? '<p class="mut">' + H('Siz tanlagan «' + o.ta + '» — ' + o.g) + '</p>' : '') + (jf ? '<p>👉 ' + H(jf[2]) + '</p>' : '')) + '<button class="btn p" id="kn">' + H('Keyingisi') + '</button></div>';
          document.getElementById('kn').onclick = draw; }; });
      }
    }
    Array.prototype.forEach.call(document.querySelectorAll('#km button'), function (b) { b.onclick = function () { mode = b.getAttribute('data-k'); Array.prototype.forEach.call(document.querySelectorAll('#km button'), function (x) { x.className = x === b ? 'on' : ''; }); draw(); }; });
    draw();
    Array.prototype.forEach.call(document.querySelectorAll('[data-go]'), function (a) { a.onclick = function (e) { e.preventDefault(); var g = a.getAttribute('data-go'); if (g === 'test') { location.hash = '#/test/' + l.id; return; } var el = document.getElementById('y-' + g); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(function () { var r = el.getBoundingClientRect().top; if (Math.abs(r - 70) > 40) el.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 700); } }; });
  }
  function lesson(id) {
    var l = LID[id]; if (!l) return home();
    var b = best('m', id), i = LS.indexOf(l), pr = LS[i - 1], nx = LS[i + 1];
    var h = '<p><a href="#/">← ' + H('Mavzular') + '</a></p><h1>' + H(l.no + '-mavzu. ' + l.n) + '</h1>' +
      '<div class="row"><a class="btn a" href="#/slayd/' + id + '">🖥️ ' + H('Slaydlar') + '</a><a class="btn p" href="#/test/' + id + '">📝 ' + H('Mavzu testi (' + Math.min(20, l.ids.length) + ' savol)') + '</a>' + (l.ids.length > 20 ? '<a class="btn" href="#/test/' + id + '/hammasi">' + H('Barcha ' + l.ids.length + ' savol') + '</a>' : '') +
      (b ? '<span class="mut">' + H('Eng yaxshi natija: ' + b.c + ' / ' + b.t + ' (' + pct(b.c, b.t) + '%)') + '</span>' : '') + '</div>';
    h = '<p><a href="#/">← ' + H('Mavzular') + '</a></p><div class="lhero"><img src="img/' + id + '.jpg" alt="" onerror="this.parentNode.classList.add(\'no\');this.remove()"><div class="lhx"><span>' + H(l.no + '-mavzu · ' + BOLIM[l.s]) + '</span><h1>' + H(l.n) + '</h1></div></div>' + h.replace(/^<p>.*?<\/p><h1>.*?<\/h1>/, '');
    var Y = window.YODLA && window.YODLA[l.id];
    h += (Y ? theory(l) : '<div class="card">' + theory(l) + '</div>') + '<div class="row">' + (pr ? '<a class="btn" href="#/dars/' + pr.id + '">← ' + H(pr.no + '-mavzu') + '</a>' : '') + '<a class="btn p" href="#/test/' + id + '">📝 ' + H('Testni boshlash') + '</a>' + (nx ? '<a class="btn" href="#/dars/' + nx.id + '">' + H(nx.no + '-mavzu') + ' →</a>' : '') + '</div>';
    V.innerHTML = h; scrollTo(0, 0); if (Y) yodlaBind(l);
    var lh = V.querySelector('.lhero img'); if (lh) lh.parentNode.onclick = function () { var o = document.createElement('div'); o.className = 'imgfull'; o.innerHTML = '<img alt="" src="' + lh.src + '">'; o.onclick = function () { o.remove(); }; document.body.appendChild(o); };
    clearTimeout(lesson.t); if (me()) lesson.t = setTimeout(function () { if (location.hash === '#/dars/' + id && window.kaAccount.cloud) window.kaAccount.cloud().then(function (K) { return K && K.markVideo && K.markVideo(id); }).catch(function () {}); }, 20000);
  }

  /* ---------- ilovadagi vazifa (o'qituvchi bergan test) ---------- */
  function vazifa(aid) {
    V.innerHTML = '<p class="mut">' + H('Vazifa yuklanmoqda…') + '</p>';
    window.kaAccount.cloud().then(function (K) { return K && K.assignment(aid); }).then(function (a) {
      if (!a || a.type !== 'test') { V.innerHTML = '<div class="card c"><h3>' + H('Vazifa topilmadi') + '</h3><a class="btn" href="../app/">' + H('Ilovaga qaytish') + '</a></div>'; return; }
      if (a.due && Date.now() > a.due) { V.innerHTML = '<div class="card c"><h3>' + H('Vazifa muddati tugagan') + '</h3><a class="btn" href="../app/#/testlar">' + H('Ilovaga qaytish') + '</a></div>'; return; }
      var nomi = 'a20v:' + a.id + ': ' + a.title, o;
      if (a.ids && a.ids.length) o = { ids: a.ids.filter(function (id) { return QID[id]; }), err: a.mode === 'imtihon' ? B.exam.err : undefined };
      else if (a.mode === 'bilet' && B.tickets[a.bilet - 1]) o = { ids: B.tickets[a.bilet - 1].filter(function (id) { return QID[id]; }), err: B.exam.err, min: B.exam.min };
      else if (a.mode === 'imtihon') o = { ids: seeded(a.id, examIds), err: B.exam.err, stop: true, min: B.exam.min };
      else { var l = LID[a.topic]; if (!l) { V.innerHTML = '<p>' + H('Mavzu topilmadi') + '</p>'; return; } o = { ids: seeded(a.id, function () { return pick(l.ids, 20); }) }; }
      if (!o.ids.length) { V.innerHTML = '<div class="card c"><h3>' + H('Vazifadagi savollar topilmadi') + '</h3></div>'; return; }
      o.title = a.title; o.kind = 'v'; o.key = a.id; o.nomi = nomi; o.back = '../app/#/testlar';
      start(o);
    }, function () { V.innerHTML = '<div class="card c"><h3>' + H('Internet yoʻq yoki sekin') + '</h3><button class="btn p" onclick="location.reload()">' + H('Qayta urinish') + '</button></div>'; });
  }

  /* ---------- test ---------- */
  var run = null, tick = null;
  function examIds() {
    var pool = { rule: [], sign: [], chiziq: BYT.chiziq || [], texnik: BYT.texnik || [], tibbiy: BYT.tibbiy || [] };
    LS.forEach(function (l) { if (l.s === 'q' && l.id !== 'texnik') pool.rule = pool.rule.concat(l.ids); if (/^belgi/.test(l.id)) pool.sign = pool.sign.concat(l.ids); });
    var out = []; (B.exam.mix || [['rule', B.exam.n]]).forEach(function (m) { out = out.concat(pick(pool[m[0]] || pool.rule, m[1])); });
    return shuffle(out).slice(0, B.exam.n);
  }
  function start(o) { clearInterval(tick); run = o; run.i = 0; run.ans = []; run.ok = 0; run.bad = 0; run.done = false; if (o.min) { run.end = Date.now() + o.min * 60000; tick = setInterval(clock, 1000); } quest(); }
  function clock() {
    if (!run || run.done) return clearInterval(tick);
    var left = Math.max(0, Math.round((run.end - Date.now()) / 1000)), e = document.getElementById('tm');
    if (e) e.textContent = Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2);
    if (!left) { toast('Vaqt tugadi'); finish(); }
  }
  function fig(q) {
    if (q.sc && window.YHQScene) { try { return '<div class="qfig">' + window.YHQScene.render(q.sc) + '</div>'; } catch (e) { return ''; } }
    if (q.img) return '<div class="qfig"><img src="' + T1 + 'avtotest/' + esc(q.img) + '" alt=""></div>';
    return '';
  }
  function quest() {
    var q = QID[run.ids[run.i]], a = run.ans[run.i], im = q.k === 'img4';
    var h = '<div class="card"><div class="qh"><b>' + H(run.title) + '</b><span class="pg"><i style="width:' + pct(run.i + (a != null ? 1 : 0), run.ids.length) + '%"></i></span><span>' + (run.i + 1) + ' / ' + run.ids.length + '</span>' +
      (run.err != null ? '<span class="er">' + H('Xato: ' + run.bad + ' / ' + run.err) + '</span>' : '') + (run.min ? '<span class="tm" id="tm"></span>' : '') + '</div>' +
      '<p class="q">' + H(q.q) + '</p>' + fig(q) + '<div class="op' + (im ? ' im' : '') + '">' + q.o.map(function (o, k) {
        var c = a == null ? '' : k === q.a ? ' class="ok"' : k === a ? ' class="no"' : '';
        return '<button data-k="' + k + '"' + c + (a != null ? ' disabled' : '') + '><span class="k">' + 'ABCDEF'[k] + '</span>' + (im ? '<img src="' + T1 + 'avtotest/' + esc(o) + '" alt="' + 'ABCDEF'[k] + '">' : '<span>' + H(o) + '</span>') + '</button>';
      }).join('') + '</div>';
    if (a != null) h += '<div class="ex"><b>' + H(a === q.a ? 'Toʻgʻri!' : 'Notoʻgʻri.') + '</b> ' + H(q.e || '') + '</div><div class="row"><button class="btn p" id="nx">' + H(run.i + 1 < run.ids.length ? 'Keyingi savol' : 'Natijani koʻrish') + ' →</button></div>';
    h += '</div><p class="c"><button class="btn s" id="qt">' + H('Testni toʻxtatish') + '</button></p>';
    V.innerHTML = h; if (run.min) clock();
    Array.prototype.forEach.call(V.querySelectorAll('.op button'), function (b) { b.onclick = function () { answer(+b.getAttribute('data-k')); }; });
    var nx = document.getElementById('nx'); if (nx) { nx.onclick = next; nx.focus(); }
    document.getElementById('qt').onclick = function () { if (run.ans.length && !confirm(T('Test toʻxtatilsinmi? Natija saqlanmaydi.'))) return; clearInterval(tick); run = null; location.hash = '#/'; route(); };
    scrollTo(0, 0);
  }
  function answer(k) {
    if (!run || run.ans[run.i] != null) return;
    var q = QID[run.ids[run.i]]; run.ans[run.i] = k; if (k === q.a) run.ok++; else run.bad++;
    if (run.err != null && run.stop && run.bad > run.err) { quest(); toast((run.err + 1) + '-xato — imtihon toʻxtatildi'); return setTimeout(finish, 1600); }
    quest();
  }
  function next() { if (run.i + 1 < run.ids.length) { run.i++; quest(); } else finish(); }
  function finish() {
    if (!run || run.done) return; run.done = true; clearInterval(tick);
    var t = run.ids.length, c = run.ok, p = pct(c, t), ok = run.err != null ? (t - c) <= run.err && run.ans.length === t : p >= OTISH;
    record(run.kind, run.key, c, t, run.nomi);
    var wrong = run.ids.filter(function (id, i) { return run.ans[i] != null && run.ans[i] !== QID[id].a; });
    try { var XS = JSON.parse(localStorage.getItem('ato.xato') || '[]'); run.ids.forEach(function (id, i) { if (run.ans[i] == null) return; var j = XS.indexOf(id); if (run.ans[i] !== QID[id].a) { if (j < 0) XS.push(id); } else if (j >= 0) XS.splice(j, 1); }); localStorage.setItem('ato.xato', JSON.stringify(XS.slice(-400))); } catch (e) {}
    var h = '<div class="card c"><h3>' + H(run.title) + '</h3><div class="res ' + (ok ? 'ok' : 'no') + '">' + c + ' / ' + t + '</div><p><b>' + H(ok ? 'Oʻtdingiz! Barakalla.' : run.err != null ? 'Oʻtmadingiz — ' + B.exam.err + ' tadan koʻp xato.' : 'Hali oʻtmadingiz — ' + OTISH + '% kerak. Darsni qayta oʻqib, yana urinib koʻring.') + '</b></p>' +
      '<p class="mut">' + H(me() && me().cloud ? 'Natijangiz saqlandi va ustozga yuborildi.' : 'Natija shu qurilmada saqlandi.') + '</p><div class="row" style="justify-content:center">' +
      (wrong.length ? '<button class="btn a" id="xt">' + H('Xatolar ustida ishlash (' + wrong.length + ')') + '</button>' : '') + '<button class="btn" id="qy">' + H('Qayta ishlash') + '</button>' + (run.back ? '<a class="btn" href="' + run.back + '">' + H('Darsga qaytish') + '</a>' : '') + '<a class="btn p" href="#/">' + H('Mavzular') + '</a></div></div>';
    if (wrong.length) h += '<div class="card"><h3>' + H('Xato javoblar') + '</h3>' + wrong.map(function (id) { var q = QID[id]; return '<div class="fine"><b>' + H(q.q) + '</b>' + (q.k === 'img4' ? '' : '<br>' + H('Toʻgʻri javob: ' + q.o[q.a])) + '<br><span class="mut">' + H(q.e || '') + '</span></div>'; }).join('') + '</div>';
    var r = run; V.innerHTML = h; scrollTo(0, 0);
    var xt = document.getElementById('xt'); if (xt) xt.onclick = function () { start({ title: 'Xatolar ustida ishlash', ids: wrong, kind: 'x', key: r.key, nomi: r.nomi + ' (xatolar)', back: r.back }); };
    document.getElementById('qy').onclick = function () { route(); };
  }

  /* ---------- ustoz: o'quvchilar natijalari ---------- */
  var natT = null;
  function natijalar() {
    if (!isUstoz()) { V.innerHTML = '<div class="card c"><h3>' + H('Bu boʻlim faqat ustozlar uchun') + '</h3><a class="btn p" href="#/">' + H('Mavzular') + '</a></div>'; return; }
    V.innerHTML = '<p class="noprint"><a href="#/">← ' + H('Mavzular') + '</a></p><h1>' + H('Oʻquvchilar natijalari') + '</h1><div class="card noprint" id="gc"></div><div class="row noprint"><select id="kg"></select><select id="gr"><option value="">' + H('Barcha guruhlar') + '</option></select><input type="search" id="qs" placeholder="' + esc(T('Ism boʻyicha qidirish')) + '"><button class="btn" id="yn">↻ ' + H('Yangilash') + '</button><button class="btn" onclick="print()">🖨 ' + H('Chop etish') + '</button><span class="mut" id="vq"></span></div><div id="nt" class="card"><p class="mut">' + H('Yuklanmoqda…') + '</p></div><div id="od"></div>';
    var rows = [], G = document.getElementById('gr'), Q = document.getElementById('qs'), KG = document.getElementById('kg');
    function ajrat(r) { var x = String(r.topic).slice(KURS.length + 1), m = /^ ?([A-Z]{6}): (.*)$/.exec(x); return m ? { kod: m[1], tp: m[2] } : { kod: '', tp: x.replace(/^ /, '') }; }
    function gcDraw() {
      var gs = guruhlar(), cur = KG.value || '*';
      document.getElementById('gc').innerHTML = '<h3>👥 ' + H('Guruhlarim') + '</h3>' + (gs.length ? gs.map(function (g, i) { return '<div class="fine"><b>' + esc(g.nom) + '</b> — ' + H('kod') + ': <b style="letter-spacing:2px">' + g.kod + '</b> <button class="btn s" data-n="' + i + '">🔗 ' + H('Havoladan nusxa') + '</button> <button class="btn s" data-d="' + i + '">' + H('Roʻyxatdan olish') + '</button></div>'; }).join('') : '<p class="mut">' + H('Hali guruh ochilmagan. Guruh oching va kodni yoki havolani oʻquvchilarga yuboring — ular qoʻshilgach natijalari shu yerda chiqadi.') + '</p>') +
        '<form id="gy" class="row" style="margin-top:10px"><input id="gn" maxlength="200" required placeholder="' + esc(T('Guruh nomi, masalan: 03-25 YHQ')) + '" style="flex:1;min-width:180px"><button class="btn p">＋ ' + H('Guruh ochish') + '</button></form><p class="mut" style="font-size:13.5px;margin-bottom:0">' + H('Guruhlar roʻyxati shu qurilmada saqlanadi. Boshqa qurilmada mavjud guruhni qoʻshish uchun NOM | KOD koʻrinishida yozing (masalan: 03-25 YHQ | ABCDEF).') + '</p>';
      KG.innerHTML = '<option value="*">' + H('Barcha oʻquvchilar') + '</option>' + gs.map(function (g) { return '<option value="' + g.kod + '"' + (g.kod === cur ? ' selected' : '') + '>' + esc(g.nom) + '</option>'; }).join('') + '<option value=""' + (cur === '' ? ' selected' : '') + '>' + H('Guruhsiz') + '</option>';
      document.getElementById('gy').onsubmit = function (e) { e.preventDefault(); var v = document.getElementById('gn').value.trim().slice(0, 60), m = /^(.*?)\s*\|\s*([A-Za-z]{6})$/.exec(v), g = m ? { nom: (m[1] || m[2]).slice(0, 40), kod: m[2].toUpperCase() } : { nom: v.slice(0, 40), kod: yangiKod() }; var a = guruhlar(); if (!a.some(function (x) { return x.kod === g.kod; })) a.push(g); guruhSaqla(a); gcDraw(); KG.value = g.kod; draw(); toast('Guruh ochildi: kod ' + g.kod); };
      Array.prototype.forEach.call(document.querySelectorAll('#gc [data-n]'), function (b) { b.onclick = function () { nusxa(havola(guruhlar()[+b.getAttribute('data-n')])); }; });
      Array.prototype.forEach.call(document.querySelectorAll('#gc [data-d]'), function (b) { b.onclick = function () { var a = guruhlar(); a.splice(+b.getAttribute('data-d'), 1); guruhSaqla(a); gcDraw(); draw(); toast('Guruh roʻyxatdan olindi — natijalar oʻchmadi'); }; });
    }
    function draw() {
      var by = {}, g = G.value, s = (Q.value || '').toLowerCase();
      rows.forEach(function (r) {
        var aj = ajrat(r); if (KG.value !== '*' && aj.kod !== KG.value) return;
        if (g && r.group !== g) return; if (s && String(r.name).toLowerCase().indexOf(s) < 0) return;
        var k = r.name + '|' + r.group, o = by[k] = by[k] || { name: r.name, group: r.group, m: {}, im: null, bl: 0, son: 0, at: null, all: [] };
        var tp = aj.tp; o.son++; o.all.push(r); if (r.at && (!o.at || r.at > o.at)) o.at = r.at;
        var p = pct(r.correct, r.total), mm = /^(\d+)-mavzu/.exec(tp);
        if (/xatolar\)$/.test(tp)) { /* mashq — hisobga kirmaydi */ }
        else if (mm) { if (o.m[mm[1]] == null || p > o.m[mm[1]]) o.m[mm[1]] = p; }
        else if (/^Yakuniy/.test(tp)) { if (o.im == null || p > o.im) o.im = p; } else if (/^Bilet/.test(tp) && r.total - r.correct <= B.exam.err) o.bl++;
      });
      var list = Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
      if (!list.length) { document.getElementById('nt').innerHTML = '<p class="mut">' + H(rows.length ? 'Bu filtr boʻyicha natija yoʻq.' : 'Hali hech kim test ishlamagan.') + '</p>'; return; }
      document.getElementById('nt').innerHTML = '<div class="tw"><table><thead><tr><th>№</th><th>' + H('Oʻquvchi') + '</th><th>' + H('Guruh') + '</th><th>' + H('Oʻtgan mavzu') + '</th><th>' + H('Oʻrtacha') + '</th><th>' + H('Bilet') + '</th><th>' + H('Imtihon') + '</th><th>' + H('Urinish') + '</th><th>' + H('Oxirgi faollik') + '</th></tr></thead><tbody>' + list.map(function (o, i) {
        var ks = Object.keys(o.m), ot = ks.filter(function (k) { return o.m[k] >= OTISH; }).length, av = ks.length ? Math.round(ks.reduce(function (a, k) { return a + o.m[k]; }, 0) / ks.length) : null;
        return '<tr><td class="n">' + (i + 1) + '</td><td><a href="#" data-i="' + i + '">' + esc(o.name) + '</a></td><td>' + esc(o.group) + '</td><td class="n">' + ot + ' / ' + LS.length + '</td><td class="n ' + (av == null ? '' : av >= OTISH ? 'g' : av < 60 ? 'r' : '') + '">' + (av == null ? '—' : av + '%') + '</td><td class="n">' + o.bl + '</td><td class="n ' + (o.im == null ? '' : o.im >= 90 ? 'g' : 'r') + '">' + (o.im == null ? '—' : o.im + '%') + '</td><td class="n">' + o.son + '</td><td>' + when(o.at) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
      Array.prototype.forEach.call(document.querySelectorAll('#nt a[data-i]'), function (a) { a.onclick = function (e) { e.preventDefault(); one(list[+a.getAttribute('data-i')]); }; });
    }
    function one(o) {
      document.getElementById('od').innerHTML = '<div class="card"><h3>' + esc(o.name) + ' · ' + esc(o.group) + '</h3><div class="tw"><table><thead><tr><th>' + H('Vaqt') + '</th><th>' + H('Test') + '</th><th>' + H('Natija') + '</th></tr></thead><tbody>' + o.all.sort(function (a, b) { return (b.at || 0) - (a.at || 0); }).map(function (r) { var p = pct(r.correct, r.total); return '<tr><td>' + when(r.at) + '</td><td>' + H(ajrat(r).tp) + '</td><td class="n ' + (p >= OTISH ? 'g' : p < 60 ? 'r' : '') + '">' + r.correct + ' / ' + r.total + ' (' + p + '%)</td></tr>'; }).join('') + '</tbody></table></div></div>';
      document.getElementById('od').scrollIntoView({ behavior: 'smooth' });
    }
    function get() {
      window.kaAccount.cloud().then(function (K) { if (!K || !K.listResultsPrefix) throw { code: 'eski' }; return K.listResultsPrefix(KURS + ':', 3000); }).then(function (r) {
        rows = r; var gs = {}; r.forEach(function (x) { gs[x.group] = 1; }); var cur = G.value;
        G.innerHTML = '<option value="">' + H('Barcha guruhlar') + '</option>' + Object.keys(gs).sort().map(function (g) { return '<option' + (g === cur ? ' selected' : '') + '>' + esc(g) + '</option>'; }).join('');
        document.getElementById('vq').textContent = T('Yangilandi: ') + when(new Date()) + T(' · har 30 soniyada oʻzi yangilanadi'); draw();
      }, function (e) {
        document.getElementById('nt').innerHTML = '<p><b>' + H(e && e.code === 'permission-denied' ? 'Natijalarni koʻrishga ruxsat hali berilmagan.' : 'Natijalar yuklanmadi.') + '</b></p><p class="mut">' + H(e && e.code === 'permission-denied' ? 'Sayt administratori Firebase qoidalarini yangilashi kerak (firestore.rules — avtotestonline qatori).' : 'Internetni tekshirib, «Yangilash»ni bosing.') + '</p>';
      });
    }
    G.onchange = draw; Q.oninput = draw; KG.onchange = draw; document.getElementById('yn').onclick = get; gcDraw(); get();
    clearInterval(natT); natT = setInterval(function () { if (location.hash !== '#/natijalar') return clearInterval(natT); if (!document.hidden) get(); }, 30000);
  }

  /* ---------- yo'nalish ---------- */
  function mehmon() { try { return localStorage.getItem('at20.mehmon') === '1'; } catch (e) { return false; } }
  function need() { if (me() || mehmon()) return true; V.innerHTML = '<div class="card c"><h3>' + H('Hisobga kiring yoki mehmon sifatida davom eting') + '</h3><p class="mut">' + H('Hisob ochsangiz, natijalaringiz saqlanadi va ustozga boradi. Hozircha hisobsiz ham oʻqishingiz mumkin.') + '</p><button class="btn p" id="kir">' + H('Kirish yoki hisob ochish') + '</button> <button class="btn" id="meh">👀 ' + H('Roʻyxatdan oʻtmasdan davom etish') + '</button> <a class="btn" href="#/">' + H('Mavzular') + '</a></div>'; document.getElementById('kir').onclick = function () { window.kaAccount ? window.kaAccount.open() : toast('Hisob tizimi yuklanmadi'); }; document.getElementById('meh').onclick = function () { try { localStorage.setItem('at20.mehmon', '1'); } catch (e) {} route(); }; return false; }
  function xatolar() { try { return JSON.parse(localStorage.getItem('ato.xato') || '[]').filter(function (id) { return QID[id]; }); } catch (e) { return []; } }
  function route() {
    var bs = document.querySelector('.brand small'); if (bs) bs.textContent = T('YHQ 2026 · toʻliq kurs'); var bb = document.querySelector('.brand b'); if (bb) bb.textContent = T('Avtotest online');
    if (run && !run.done) return quest();
    var p = (location.hash || '#/').slice(2).split('/'), l;
    if (p[0] === 'slayd' && window.ATO_SLAYD) { if (!need()) return; if (window.ATO_SLAYD.cur() !== p[1] || (p[2] && window.ATO_SLAYD.idx() !== +p[2] - 1)) { lesson(p[1]); window.ATO_SLAYD.open(p[1], p[2]); } return; }
    if (p[0] === 'dars') return need() && lesson(p[1]);
    if (p[0] === 'test' && (l = LID[p[1]])) { if (!need()) return; var all = p[2] === 'hammasi'; return start({ title: l.no + '-mavzu. ' + l.n, ids: all ? shuffle(l.ids) : pick(l.ids, 20), kind: all ? 'h' : 'm', key: l.id, nomi: l.no + '-mavzu. ' + l.n + (all ? ' (barcha savollar)' : ''), back: '#/dars/' + l.id }); }
    if (p[0] === 'bilet' && B.tickets[+p[1] - 1]) { if (!need()) return; return start({ title: p[1] + '-bilet', ids: B.tickets[+p[1] - 1].filter(function (id) { return QID[id]; }), kind: 'b', key: +p[1], nomi: 'Bilet ' + p[1], err: B.exam.err, min: B.exam.min }); }
    if (p[0] === 'xatolar') { if (!need()) return; var xs = xatolar(); if (!xs.length) { V.innerHTML = '<div class="card c"><h3>' + H('Xato qilingan savollar yoʻq 🎉') + '</h3><p class="mut">' + H('Test yoki bilet ishlaganingizda xato javob bergan savollaringiz shu yerga yigʻiladi. Toʻgʻri javob bersangiz, roʻyxatdan oʻchadi.') + '</p><a class="btn p" href="#/">' + H('Mavzular') + '</a></div>'; return; } return start({ title: 'Xatolarim (' + xs.length + ' ta savol)', ids: pick(xs, 20), kind: 'x', key: 'xatolar', nomi: 'Xatolarim (xatolar)' }); }
    if (p[0] === 'imtihon') { if (!need()) return; return start({ title: 'Yakuniy imtihon', ids: examIds(), kind: 'i', key: 'yakuniy', nomi: 'Yakuniy imtihon', err: B.exam.err, stop: true, min: B.exam.min }); }
    if (p[0] === 'vazifa' && p[1]) return need() && vazifa(p[1]);
    if (p[0] === 'natijalar') return need() && status().then(natijalar);
    if (p[0] === 'guruh') return need() && qoshil(p[1], p[2] ? decodeURIComponent(p[2]) : '');
    home();
  }
  var tb = document.getElementById('til');
  function tilBtn() { tb.textContent = cyr ? 'Lot' : 'Кир'; }
  tb.onclick = function () { cyr = !cyr; try { localStorage.setItem('ato.cyr', cyr ? '1' : '0'); } catch (e) {} tilBtn(); if (run && !run.done) quest(); else route(); };
  tilBtn();
  function cyrNode(n) { if (!cyr || !window.Translit) return; var w = document.createTreeWalker(n, 4), t; while ((t = w.nextNode())) { if (/[A-Za-zʻʼ']/.test(t.nodeValue)) t.nodeValue = T(t.nodeValue); } }
  try { new MutationObserver(function (ms) { ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && n.closest && n.closest('[class^="at-"],[class*=" at-"]')) cyrNode(n); }); }); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  addEventListener('hashchange', function () { if (run && !run.done) { run = null; clearInterval(tick); } route(); });
  function acc() { ST = null; status().then(function () { if ((!run || run.done) && !/^#\/(test|bilet|imtihon)/.test(location.hash)) route(); }); }
  addEventListener('ka-acc', acc); document.addEventListener('ka-acc', acc);
  addEventListener('beforeunload', function (e) { if (run && !run.done && run.ans.length) { e.preventDefault(); e.returnValue = ''; } });
  route(); status().then(function () { if ((!run || run.done) && (location.hash || '#/') === '#/') home(); });
})();
