/* avtotest20 — 4 tilli interfeys (uz, ru, en, kk). Matn tugunlarini lug'at bo'yicha almashtiradi. */
(function () {
  var LS = 'at20.til', L = 'uz';
  try { L = localStorage.getItem(LS) || 'uz'; } catch (e) {}
  var LIST = [['uz', 'Oʻzbekcha'], ['ru', 'Русский'], ['en', 'English'], ['kk', 'Қазақша']];
  if (!LIST.some(function (x) { return x[0] === L; })) L = 'uz';
  var base = (document.currentScript && document.currentScript.src || '').replace(/til\.js.*$/, '');
  var T = window.AT20_TIL = {
    lang: L, list: LIST, base: base,
    set: function (l) { try { localStorage.setItem(LS, l); if (l !== 'uz') localStorage.setItem('ato.cyr', '0'); } catch (e) {} location.reload(); },
    picker: function (cls) {
      return '<select class="' + (cls || 'til-sel') + '" aria-label="Til / Language" onchange="AT20_TIL.set(this.value)">' +
        LIST.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === L ? ' selected' : '') + '>🌐 ' + x[1] + '</option>'; }).join('') + '</select>';
    },
    t: function (s) { return s; }
  };
  document.documentElement.setAttribute('data-til', L);
  function mount() {
    [].forEach.call(document.querySelectorAll('[data-til-joy]:not([data-til-ok])'), function (el) { el.setAttribute('data-til-ok', '1'); el.innerHTML = T.picker(); });
  }
  var st = document.createElement('style');
  st.textContent = '.til-sel{font:inherit;font-size:13px;padding:5px 8px;border-radius:10px;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;max-width:150px}.til-sel option{color:#000}' +
    (L !== 'uz' ? 'html[data-til] #til{display:none!important}' : '');
  (document.head || document.documentElement).appendChild(st);
  if (L === 'uz') { document.addEventListener('DOMContentLoaded', mount); new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true }); return; }
  try { localStorage.setItem('ato.cyr', '0'); } catch (e) {}
  document.documentElement.lang = L === 'kk' ? 'kk' : L;

  var D = window.AT20_D = window.AT20_D || {};
  document.write('<script src="' + base + 'til/' + L + '.js?v=1"><\/script>');

  var norm = function (s) { return s.replace(/[ʻʼ‘’`']/g, "'").replace(/\s+/g, ' ').trim(); };
  var NUM = /\d+(?:[.,]\d+)*/g;
  var idx = null;
  function index() {
    idx = {};
    for (var k in D) idx[norm(k)] = D[k];
  }
  function look(raw) {
    if (!idx) index();
    var k = norm(raw);
    if (!k || !/[A-Za-zʻʼ‘’]/.test(k)) return null;
    if (idx[k] != null) return idx[k];
    var nums = k.match(NUM);
    if (nums) {
      var tk = k.replace(NUM, '#');
      if (idx[tk] != null) { var i = 0; return idx[tk].replace(/#\{(\d)\}|#/g, function (m, d) { return d ? (nums[d - 1] != null ? nums[d - 1] : '#') : (nums[i] != null ? nums[i++] : '#'); }); }
    }
    // boshidagi emoji/belgilarni ajratib tarjima qilish
    var pm = k.match(/^([^A-Za-z0-9«(ʻʼ‘’']+)(.+)$/);
    if (pm) { var pv = look(pm[2]); if (pv != null) return pm[1] + pv; }
    var tm = k.match(/^(\d+)-mavzu\. (.+)$/);
    if (tm) { var tv = look(tm[2]); if (tv != null) return L === 'ru' ? 'Тема ' + tm[1] + '. ' + tv : L === 'en' ? 'Topic ' + tm[1] + '. ' + tv : tm[1] + '-тақырып. ' + tv; }
    // «Sarlavha: matn» — ikki qismini alohida
    var cm = k.match(/^([^:]{2,40}: )(.+)$/);
    if (cm) { var ca = look(cm[1]), cb = look(cm[2]); if (ca != null && cb != null) return ca + ' ' + cb; }
    // «...» ichidagi qismlarni alohida tarjima qilish
    if (/«[^»]+»/.test(k)) {
      var ch = false, r = k.replace(/«([^»]+)»/g, function (m, a) { var v = look(a); if (v != null) { ch = true; return '«' + v + '»'; } return m; });
      if (ch) { var r2 = look(r.replace(/«[^»]+»/g, '«@»')); if (r2 != null) { var q = r.match(/«[^»]+»/g), j = 0; return r2.replace(/«@»/g, function () { return q[j++]; }); } return r; }
    }
    return null;
  }
  T.t = function (s) { var v = look(String(s)); return v == null ? s : v; };
  var busy = false, done = new WeakMap();
  function tn(n) {
    var v = n.nodeValue; if (!v || v.length < 2) return;
    if (done.get(n) === v) return;
    var r = look(v);
    if (r != null) {
      var lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0];
      r = lead + r + tail;
      if (r !== v) n.nodeValue = r;
    }
    done.set(n, n.nodeValue);
  }
  var AT = ['placeholder', 'title', 'aria-label', 'alt'];
  function el(e) {
    for (var i = 0; i < AT.length; i++) { var a = e.getAttribute && e.getAttribute(AT[i]); if (a) { var r = look(a); if (r != null && r !== a) e.setAttribute(AT[i], r); } }
    if (e.tagName === 'INPUT' && /^(button|submit)$/.test(e.type) && e.value) { var rv = look(e.value); if (rv != null) e.value = rv; }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { var p = root.parentNode; if (p && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName) && !(p.closest && p.closest('[data-notil]'))) tn(root); return; }
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(root.nodeName) || root.hasAttribute('data-notil') || root.isContentEditable) return;
    el(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) { if (/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.nodeName) || n.hasAttribute('data-notil') || n.isContentEditable) return NodeFilter.FILTER_REJECT; el(n); return NodeFilter.FILTER_SKIP; }
        return NodeFilter.FILTER_ACCEPT;
      }
    }), n;
    while ((n = w.nextNode())) tn(n);
  }
  function run(muts) {
    if (busy) return; busy = true;
    try {
      if (!muts) { walk(document.body); if (document.title) { var tt = look(document.title); if (tt) document.title = tt; } }
      else muts.forEach(function (m) {
        if (m.type === 'characterData') walk(m.target);
        else if (m.type === 'attributes') el(m.target);
        else [].forEach.call(m.addedNodes, walk);
      });
      mount();
    } finally { busy = false; }
  }
  T.apply = function () { run(); };
  T.reindex = function () { idx = null; run(); };
  function start() {
    run();
    new MutationObserver(run).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: AT });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  // alert/confirm/prompt matnlari
  ['alert', 'confirm', 'prompt'].forEach(function (f) {
    var o = window[f]; if (!o) return;
    window[f] = function (m) { var a = [].slice.call(arguments); if (typeof m === 'string') a[0] = m.split('\n').map(function (x) { return T.t(x); }).join('\n'); return o.apply(window, a); };
  });
})();
