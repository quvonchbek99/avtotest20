/* avtotest20 — ballar va darajalar. Ballar shu qurilmadagi natijalardan hisoblanadi:
   har toʻgʻri javob (mavzu testi, bilet, imtihon — eng yaxshi natija) 10 ball, har yechilgan test 5 ball,
   yodlangan kartochka 3 ball, oʻzlashtirilgan mavzu (90%+) 50 ball. */
(function () {
  var LV = [
    [0, '🚶', 'Piyoda'],
    [150, '🚲', 'Velosipedchi'],
    [400, '🛵', 'Mopedchi'],
    [900, '🚗', 'Oʻquvchi haydovchi'],
    [1700, '🚙', 'Haydovchi'],
    [2800, '🚐', 'Tajribali haydovchi'],
    [4300, '🚌', 'Professional'],
    [6200, '🏆', 'Usta haydovchi'],
    [8500, '🎓', 'Instruktor']
  ];
  function pct(c, t) { return t ? Math.round(c * 100 / t) : 0; }
  function sum(o, f) { var n = 0; for (var k in (o || {})) n += f(o[k]); return n; }
  function cards() { var n = 0; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('ato.karta.') === 0) { var d = JSON.parse(localStorage.getItem(k)) || {}; for (var j in d) if ((d[j] && d[j].b) >= 3) n++; } } } catch (e) {} return n; }
  function score(key) {
    var s = {}; try { s = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) {}
    var right = sum(s.m, function (x) { return x.c | 0; }) + sum(s.b, function (x) { return x.c | 0; }) + sum(s.i, function (x) { return x.c | 0; });
    var mastered = sum(s.m, function (x) { return pct(x.c, x.t) >= 90 ? 1 : 0; });
    return right * 10 + (s.son | 0) * 5 + cards() * 3 + mastered * 50;
  }
  function level(xp) {
    var i = 0; while (i + 1 < LV.length && xp >= LV[i + 1][0]) i++;
    var cur = LV[i], nx = LV[i + 1];
    return { xp: xp, n: i + 1, ico: cur[1], name: cur[2], from: cur[0], to: nx ? nx[0] : null, next: nx ? nx[2] : null,
      p: nx ? Math.round((xp - cur[0]) * 100 / (nx[0] - cur[0])) : 100, all: LV };
  }
  function keyOf(u) { return 'ato.v1.' + (u ? (u.cloud || (u.name + '|' + (u.group || ''))) : 'mehmon'); }
  window.AT20_DARAJA = { score: score, level: level, keyOf: keyOf, list: LV,
    of: function (u) { return level(score(keyOf(u))); },
    card: function (L, T) { T = T || function (x) { return x; };
      var e = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      return '<div class="dj"><span class="dj-i" aria-hidden="true">' + L.ico + '</span><span class="dj-t"><b>' + e(T(L.n + '-daraja: ' + L.name)) + '</b><small>' + e(T(L.xp + ' ball' + (L.to ? ' · keyingi daraja «' + L.next + '» — ' + L.to + ' ball' : ' · eng yuqori daraja!'))) + '</small><i class="dj-b"><i style="width:' + L.p + '%"></i></i></span></div>'; } };
})();
