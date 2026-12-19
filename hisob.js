/* avtotest20 — hisoblar (login + parol) va natijalar. Alohida Firebase loyihasi: sozlama.js.
   API (eski kurs kodlari bilan mos): window.kaAccount.{me, open, status, cloud, logout}, window.kaCloud.{ready, session, sendResult, listResultsPrefix, profil, ...} */
(function () {
  'use strict';
  if (window.kaAccount) return;
  var BASE = 'https://www.gstatic.com/firebasejs/13.0.0/', CFG = window.AT20_FIREBASE, DOM = '@hisob.avtotest20.uz', KEY = 'at20.me';
  var P = null, ME = null, ST = null, stT = 0, REG = false, TGW = !!(window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData);
  try { ME = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) {}
  function emit() { try { window.dispatchEvent(new Event('ka-acc')); } catch (e) {} chip(); }
  function saveMe(m) { ME = m; try { m ? localStorage.setItem(KEY, JSON.stringify(m)) : localStorage.removeItem(KEY); } catch (e) {} }
  function load() {
    if (!CFG) return Promise.reject({ code: 'sozlanmagan' });
    return P = P || Promise.all([import(BASE + 'firebase-app.js'), import(BASE + 'firebase-auth.js'), import(BASE + 'firebase-firestore.js')]).then(function (m) {
      var app = m[0].initializeApp(CFG), auth = m[1].getAuth(app), db = m[2].getFirestore(app), c = { A: m[1], F: m[2], auth: auth, db: db };
      m[1].onAuthStateChanged(auth, function (u) {
        if (!u) { if (ME) { saveMe(null); ST = null; emit(); } return; }
        m[2].getDoc(m[2].doc(db, 'users', u.uid)).then(function (s) { if (!s.exists()) { if (!REG) setTimeout(function () { profileForm(u); }, 300); return; } var d = s.data(); saveMe({ cloud: u.uid, name: d.name || '', group: d.group || '', login: d.login || '', rol: d.rol || 'oquvchi' }); ST = null; emit(); });
      });
      return c;
    });
  }
  var ex = function (c, col, id) { return c.F.getDoc(c.F.doc(c.db, col, id)).then(function (s) { return s.exists(); }, function () { return false; }); };
  var K = {
    ready: function () { return load().then(function (c) { return c.auth.authStateReady().then(function () { return true; }); }, function () { return false; }); },
    session: function () { return load().then(function (c) { return c.auth.currentUser ? c.auth.currentUser.uid : null; }); },
    uid: function () { return ME && ME.cloud; },
    sendResult: function (topic, correct, total) {
      return load().then(function (c) { var u = c.auth.currentUser; if (!u || !total || !ME) return false;
        return c.F.addDoc(c.F.collection(c.db, 'results'), { uid: u.uid, name: ME.name, group: ME.group, topic: String(topic).slice(0, 120), correct: correct | 0, total: total | 0, at: c.F.serverTimestamp() }).then(function () { return true; }, function () { return false; }); });
    },
    listResultsPrefix: function (prefix, n) {
      return load().then(function (c) { var p = String(prefix || ''), q = c.F.query(c.F.collection(c.db, 'results'), c.F.where('topic', '>=', p), c.F.where('topic', '<', p + '\uf8ff'), c.F.limit(n || 2000));
        return c.F.getDocs(q).then(function (s) { var o = []; s.forEach(function (d) { var x = d.data(); o.push({ id: d.id, name: x.name, group: x.group, topic: x.topic, correct: x.correct | 0, total: x.total | 0, at: x.at && x.at.toDate ? x.at.toDate() : null }); }); return o; }); });
    },
    profil: function (uid) { return load().then(function (c) { if (!/^[A-Za-z0-9]{1,128}$/.test(String(uid))) return null; return c.F.getDoc(c.F.doc(c.db, 'users', String(uid))).then(function (s) { return s.exists() ? { name: s.data().name || '', group: s.data().group || '' } : null; }); }); },
    /* admin */
    requests: function () { return load().then(function (c) { return c.F.getDocs(c.F.query(c.F.collection(c.db, 'users'), c.F.where('rol', '==', 'oqituvchi'), c.F.limit(300))).then(function (s) { var o = []; s.forEach(function (d) { o.push({ uid: d.id, name: d.data().name, login: d.data().login, group: d.data().group }); }); return o; }); }); },
    teachers: function () { return load().then(function (c) { return c.F.getDocs(c.F.collection(c.db, 'teachers')).then(function (s) { var o = {}; s.forEach(function (d) { o[d.id] = d.data(); }); return o; }); }); },
    grant: function (uid, name) { return load().then(function (c) { return c.F.setDoc(c.F.doc(c.db, 'teachers', uid), { name: String(name || '').slice(0, 40), by: c.auth.currentUser.uid, at: c.F.serverTimestamp() }); }); },
    revoke: function (uid) { return load().then(function (c) { return c.F.deleteDoc(c.F.doc(c.db, 'teachers', uid)); }); },
    /* ---------- ilova (app/): guruhlar, vazifalar, uy ishi, davomat, video ---------- */
    myResults: function (n) { return load().then(function (c) { var u = c.auth.currentUser; if (!u) return [];
      return c.F.getDocs(c.F.query(c.F.collection(c.db, 'results'), c.F.where('uid', '==', u.uid), c.F.limit(n || 500))).then(function (s) { return docs(s).map(resFix); }); }); },
    createGroup: function (name) { return load().then(function (c) { var u = c.auth.currentUser;
      function kod() { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ', k = ''; for (var i = 0; i < 6; i++) k += a[Math.floor(Math.random() * a.length)]; return k; }
      function tr(n) { var k = kod(); return c.F.getDocs(c.F.query(c.F.collection(c.db, 'groups'), c.F.where('code', '==', k), c.F.limit(1))).then(function (s) { if (!s.empty && n < 5) return tr(n + 1);
        return c.F.addDoc(c.F.collection(c.db, 'groups'), { name: String(name).slice(0, 40), code: k, teacher: u.uid, tname: ME ? ME.name : '', at: c.F.serverTimestamp() }).then(function (r) { return { id: r.id, code: k }; }); }); }
      return tr(0); }); },
    teacherGroups: function () { return load().then(function (c) { var u = c.auth.currentUser;
      return c.F.getDocs(c.F.query(c.F.collection(c.db, 'groups'), c.F.where('teacher', '==', u.uid), c.F.limit(100))).then(docs); }); },
    updateProfile: function (name, group) { return load().then(function (c) { var u = c.auth.currentUser;
      return c.F.updateDoc(c.F.doc(c.db, 'users', u.uid), { name: String(name).slice(0, 40), group: String(group || '').slice(0, 20) }).then(function () { saveMe(Object.assign({}, ME, { name: String(name).slice(0, 40), group: String(group || '').slice(0, 20) })); ST = null; }); }); },
    allStudents: function () { return load().then(function (c) {
      return Promise.all([
        c.F.getDocs(c.F.query(c.F.collection(c.db, 'users'), c.F.where('rol', '==', 'oquvchi'), c.F.limit(2000))).then(docs),
        c.F.getDocs(c.F.query(c.F.collection(c.db, 'results'), c.F.limit(5000))).then(function (s) { return docs(s).map(function (x) { var r = resFix(x); r.uid = x.uid; return r; }); }),
        c.F.getDocs(c.F.query(c.F.collection(c.db, 'progress'), c.F.limit(2000))).then(docs)
      ]); }); },
    setLive: function (gid, live) { return load().then(function (c) { return c.F.updateDoc(c.F.doc(c.db, 'groups', gid), { live: live ? { code: String(live.code), topic: String(live.topic || ''), name: String(live.name || ''), at: Date.now() } : null }); }); },
    deleteGroup: function (gid) { return load().then(function (c) { return c.F.deleteDoc(c.F.doc(c.db, 'groups', gid)); }); },
    groupByCode: function (code) { return load().then(function (c) { return c.F.getDocs(c.F.query(c.F.collection(c.db, 'groups'), c.F.where('code', '==', String(code).toUpperCase()), c.F.limit(1))).then(function (s) { return docs(s)[0] || null; }); }); },
    joinGroup: function (gid) { return load().then(function (c) { var u = c.auth.currentUser;
      return c.F.setDoc(c.F.doc(c.db, 'groups', gid, 'members', u.uid), { name: ME.name, group: ME.group || '', ok: false, at: c.F.serverTimestamp() })
        .then(function () { return c.F.updateDoc(c.F.doc(c.db, 'users', u.uid), { gids: c.F.arrayUnion(gid) }); }); }); },
    leaveGroup: function (gid) { return load().then(function (c) { var u = c.auth.currentUser;
      return c.F.deleteDoc(c.F.doc(c.db, 'groups', gid, 'members', u.uid)).then(function () { return c.F.updateDoc(c.F.doc(c.db, 'users', u.uid), { gids: c.F.arrayRemove(gid) }); }); }); },
    myGroups: function () { return load().then(function (c) { var u = c.auth.currentUser;
      return c.F.getDoc(c.F.doc(c.db, 'users', u.uid)).then(function (s) { var g = (s.exists() && s.data().gids) || [];
        return Promise.all(g.map(function (id) { return Promise.all([c.F.getDoc(c.F.doc(c.db, 'groups', id)), c.F.getDoc(c.F.doc(c.db, 'groups', id, 'members', u.uid)).catch(function () { return null; })]).then(function (r) { var d = r[0], m = r[1]; if (!d.exists() || !m || !m.exists()) return null; return Object.assign({ id: d.id, pending: m.data().ok === false }, d.data()); }, function () { return null; }); })); })
        .then(function (a) { return a.filter(Boolean); }); }); },
    members: function (gid) { return load().then(function (c) { return c.F.getDocs(c.F.collection(c.db, 'groups', gid, 'members')).then(docs); }); },
    approveMember: function (gid, uid) { return load().then(function (c) { return c.F.updateDoc(c.F.doc(c.db, 'groups', gid, 'members', uid), { ok: true }); }); },
    removeMember: function (gid, uid) { return load().then(function (c) { return c.F.deleteDoc(c.F.doc(c.db, 'groups', gid, 'members', uid)); }); },
    createAssignment: function (a) { return load().then(function (c) { var u = c.auth.currentUser;
      var d = { gid: a.gid, type: a.type, mode: a.mode || '', topic: a.topic || '', bilet: a.bilet | 0, title: String(a.title || '').slice(0, 120), text: String(a.text || '').slice(0, 4000), due: Math.max(0, Math.round(+a.due || 0)), by: u.uid, at: c.F.serverTimestamp() };
      return c.F.addDoc(c.F.collection(c.db, 'assignments'), d).then(function (r) { return r.id; }); }); },
    deleteAssignment: function (aid) { return load().then(function (c) { return c.F.deleteDoc(c.F.doc(c.db, 'assignments', aid)); }); },
    assignment: function (aid) { return load().then(function (c) { return c.F.getDoc(c.F.doc(c.db, 'assignments', aid)).then(function (s) { return s.exists() ? fixAt(Object.assign({ id: s.id }, s.data())) : null; }); }); },
    assignmentsFor: function (gids) { return load().then(function (c) { if (!gids.length) return [];
      var ch = []; for (var i = 0; i < gids.length; i += 30) ch.push(gids.slice(i, i + 30));
      return Promise.all(ch.map(function (g) { return c.F.getDocs(c.F.query(c.F.collection(c.db, 'assignments'), c.F.where('gid', 'in', g), c.F.limit(500))).then(docs); }))
        .then(function (r) { return [].concat.apply([], r).map(fixAt); }); }); },
    resultsFor: function (aid) { return K.listResultsPrefix('a20v:' + aid + ':', 500); },
    submit: function (a, text) { return load().then(function (c) { var u = c.auth.currentUser;
      return c.F.setDoc(c.F.doc(c.db, 'submissions', a.id + '_' + u.uid), { aid: a.id, gid: a.gid, by: a.by, uid: u.uid, name: ME.name, text: String(text).slice(0, 4000), at: c.F.serverTimestamp() }); }); },
    mySubmissions: function () { return load().then(function (c) { var u = c.auth.currentUser;
      return c.F.getDocs(c.F.query(c.F.collection(c.db, 'submissions'), c.F.where('uid', '==', u.uid), c.F.limit(500))).then(function (s) { return docs(s).map(fixAt); }); }); },
    submissionsFor: function (aid) { return load().then(function (c) { var u = c.auth.currentUser;
      return c.F.getDocs(c.F.query(c.F.collection(c.db, 'submissions'), c.F.where('aid', '==', aid), c.F.where('by', '==', u.uid), c.F.limit(500))).then(function (s) { return docs(s).map(fixAt); }); }); },
    grade: function (sid, g, note) { return load().then(function (c) { return c.F.updateDoc(c.F.doc(c.db, 'submissions', sid), { grade: g | 0, note: String(note || '').slice(0, 300) }); }); },
    saveAttendance: function (gid, date, marks) { return load().then(function (c) { var u = c.auth.currentUser;
      return c.F.setDoc(c.F.doc(c.db, 'attendance', gid + '_' + date), { gid: gid, date: date, marks: marks, by: u.uid, at: c.F.serverTimestamp() }); }); },
    attendanceFor: function (gids) { return load().then(function (c) { if (!gids.length) return [];
      var ch = []; for (var i = 0; i < gids.length; i += 30) ch.push(gids.slice(i, i + 30));
      return Promise.all(ch.map(function (g) { return c.F.getDocs(c.F.query(c.F.collection(c.db, 'attendance'), c.F.where('gid', 'in', g), c.F.limit(1000))).then(docs); })).then(function (r) { return [].concat.apply([], r); }); }); },
    markVideo: function (topic) { return load().then(function (c) { var u = c.auth.currentUser; if (!u) return; var o = {}; o[topic] = Date.now();
      return c.F.setDoc(c.F.doc(c.db, 'progress', u.uid), { v: o }, { merge: true }); }); },
    progress: function (uid) { return load().then(function (c) { var u = uid || (c.auth.currentUser && c.auth.currentUser.uid);
      return c.F.getDoc(c.F.doc(c.db, 'progress', u)).then(function (s) { return s.exists() ? s.data() : { v: {} }; }); }); }
  };
  function docs(s) { var o = []; s.forEach(function (d) { o.push(Object.assign({ id: d.id }, d.data())); }); return o; }
  function fixAt(x) { if (x && x.at && x.at.toDate) x.at = x.at.toDate(); return x; }
  function resFix(x) { return { id: x.id, name: x.name, group: x.group, topic: x.topic, correct: x.correct | 0, total: x.total | 0, at: x.at && x.at.toDate ? x.at.toDate() : null }; }
  function status(age) {
    if (!ME) return Promise.resolve(null);
    if (ST && Date.now() - stT < (age == null ? 3e5 : age)) return Promise.resolve(ST);
    return load().then(function (c) { return c.auth.authStateReady().then(function () { var u = c.auth.currentUser; if (!u) return null;
      return Promise.all([ex(c, 'teachers', u.uid), ex(c, 'admins', u.uid)]).then(function (r) { ST = { signed: true, uid: u.uid, teacher: r[0], admin: r[1], rol: ME && ME.rol }; stT = Date.now(); return ST; }); }); }, function () { return null; });
  }
  /* kirish oynasi */
  var css = '.at-bg{position:fixed;inset:0;z-index:2147483600;background:#0b1d40aa;display:grid;place-items:center;padding:14px;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}.at-dl{background:#fff;color:#16213a;border-radius:16px;padding:20px;width:min(420px,100%);max-height:92vh;overflow:auto;box-shadow:0 12px 40px #0006}.at-dl h2{margin:0 0 4px;font-size:22px}.at-dl p{margin:4px 0 0;color:#5c6781;font-size:14px}.at-tb{display:flex;background:#eef3fb;border-radius:12px;padding:4px;margin:14px 0 6px}.at-tb button{flex:1;border:0;background:none;padding:10px;border-radius:9px;font-weight:700;min-height:44px;cursor:pointer}.at-tb .on{background:#fff;box-shadow:0 1px 3px #0002}.at-dl label{display:block;font-weight:600;font-size:14px;margin:10px 0 4px}.at-dl input,.at-dl select{width:100%;box-sizing:border-box;border:1.5px solid #dfe5f0;border-radius:10px;padding:10px 12px;font:inherit;font-size:16px;min-height:44px}.at-rl{display:flex;gap:8px}.at-rl label{flex:1;margin:0;border:1.5px solid #dfe5f0;border-radius:10px;padding:10px;display:flex;gap:8px;align-items:center;cursor:pointer;font-weight:600}.at-rl input{width:20px;min-height:0}.at-go{width:100%;margin-top:16px;border:0;border-radius:12px;background:#ffb300;color:#1b1300;font-weight:800;font-size:17px;min-height:48px;cursor:pointer}.at-go:disabled{opacity:.6}.at-x{float:right;border:0;background:#eef3fb;border-radius:10px;width:40px;height:40px;font-size:18px;cursor:pointer}.at-er{color:#c62828!important;font-weight:600;min-height:20px}.at-or{text-align:center;color:#8a94ab;font-size:13px;margin:12px 0 4px}.at-gg{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;border:1.5px solid #dfe5f0;background:#fff;border-radius:12px;min-height:48px;font:inherit;font-weight:700;cursor:pointer;color:#16213a}.at-gg:disabled{opacity:.6}.at-chip{border:0;border-radius:20px;padding:7px 13px;font-weight:700;background:#ffffff22;color:#fff;cursor:pointer;font:inherit;font-weight:700}.at-chip.fx{position:fixed;top:10px;right:10px;z-index:50;background:#143a7a}.at-me{display:flex;gap:12px;align-items:center;margin:14px 0}.at-me b{display:block}.at-av{width:48px;height:48px;border-radius:50%;background:#143a7a;color:#fff;display:grid;place-items:center;font-weight:800;font-size:20px;flex:none}';
  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var ERR = { 'auth/invalid-credential': 'Login yoki parol notoʻgʻri.', 'auth/wrong-password': 'Login yoki parol notoʻgʻri.', 'auth/user-not-found': 'Bunday login yoʻq.', 'auth/email-already-in-use': 'Bu login band — boshqasini tanlang.', 'auth/weak-password': 'Parol kamida 6 belgi boʻlsin.', 'auth/too-many-requests': 'Juda koʻp urinish. Birozdan keyin qayta urining.', 'auth/network-request-failed': 'Internet yoʻq yoki sekin.', sozlanmagan: 'Sayt hali sozlanmoqda — hisoblar tez orada ishlaydi.' };
  function open(tab) {
    if (!document.getElementById('at-css')) { var s = document.createElement('style'); s.id = 'at-css'; s.textContent = css; document.head.appendChild(s); }
    var bg = el('<div class="at-bg" role="dialog" aria-modal="true" aria-label="Hisob"><div class="at-dl"></div></div>'), dl = bg.firstChild, close = function () { bg.remove(); };
    bg.onclick = function (e) { if (e.target === bg) close(); }; bg.onkeydown = function (e) { if (e.key === 'Escape') close(); };
    function draw(t) {
      if (ME) {
        dl.innerHTML = '<button class="at-x" aria-label="Yopish">✕</button><h2>Hisobim</h2><div class="at-me"><span class="at-av">' + esc((ME.name || '?')[0].toUpperCase()) + '</span><span><b>' + esc(ME.name) + '</b><p>' + esc([ME.login ? 'Login: ' + ME.login : 'Google hisobi', ME.group, ME.rol === 'oqituvchi' ? 'Oʻqituvchi' : 'Oʻquvchi'].filter(Boolean).join(' · ')) + '</p></span></div><p id="at-st"></p><button class="at-go" id="at-out" style="background:#eef3fb;color:#143a7a">Chiqish</button>';
        status().then(function (s) { var e = dl.querySelector('#at-st'); if (!e) return; e.textContent = s && s.admin ? 'Siz administratorsiz.' : s && s.teacher ? 'Siz tasdiqlangan oʻqituvchisiz.' : ME.rol === 'oqituvchi' ? 'Oʻqituvchi soʻrovingiz administrator tasdigʻini kutmoqda.' : ''; });
        dl.querySelector('#at-out').onclick = function () { load().then(function (c) { return c.A.signOut(c.auth); }).catch(function () {}).then(function () { saveMe(null); ST = null; emit(); close(); }); };
      } else {
        var reg = t === 'reg';
        dl.innerHTML = '<button class="at-x" aria-label="Yopish">✕</button><h2>avtotest20</h2><p>Alohida hisob: kuvonch.uz hisobi bu yerda ishlamaydi.</p><div class="at-tb"><button data-t="in" class="' + (reg ? '' : 'on') + '">Kirish</button><button data-t="reg" class="' + (reg ? 'on' : '') + '">Roʻyxatdan oʻtish</button></div><form novalidate>' +
          (reg ? '<label for="at-n">Ism va familiya</label><input id="at-n" maxlength="40" autocomplete="name" required><label for="at-g">Guruh (ixtiyoriy)</label><input id="at-g" maxlength="20" placeholder="masalan: 03-25"><label>Siz kimsiz?</label><div class="at-rl"><label><input type="radio" name="at-r" value="oquvchi" checked>Oʻquvchi</label><label><input type="radio" name="at-r" value="oqituvchi">Oʻqituvchi</label></div>' : '') +
          '<label for="at-l">Login</label><input id="at-l" maxlength="30" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="masalan: Axmadustoz" required><label for="at-p">Parol</label><input id="at-p" type="password" minlength="6" autocomplete="' + (reg ? 'new-password' : 'current-password') + '" required>' +
          '<p class="at-er" id="at-er" role="alert"></p><button class="at-go">' + (reg ? 'Hisob ochish' : 'Kirish') + '</button>' + (TGW ? '' : '<div class="at-or">yoki</div><button type="button" class="at-gg" id="at-gg"><svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z"/></svg>Google bilan kirish</button>') + (reg ? '' : '<p>Parolni unutsangiz, ustozingiz yoki administratorga murojaat qiling.</p>') + '</form>';
        Array.prototype.forEach.call(dl.querySelectorAll('[data-t]'), function (b) { b.onclick = function () { draw(b.getAttribute('data-t')); }; });
        var gg = dl.querySelector('#at-gg'); if (gg) gg.onclick = function () { var er = dl.querySelector('#at-er'); gg.disabled = true; er.textContent = '';
          load().then(function (c) { return c.A.signInWithPopup(c.auth, new c.A.GoogleAuthProvider()); }).then(function () { close(); }, function (x) { gg.disabled = false; if (x && /popup-closed|cancelled-popup/.test(x.code)) return; er.textContent = ERR[x && x.code] || 'Google orqali kirib boʻlmadi: ' + (x && (x.code || x.message) || ''); }); };
        dl.querySelector('form').onsubmit = function (e) {
          e.preventDefault(); var er = dl.querySelector('#at-er'), go = dl.querySelector('.at-go'), L = dl.querySelector('#at-l').value.trim(), pw = dl.querySelector('#at-p').value;
          if (!/^[A-Za-z0-9_.]{3,30}$/.test(L)) { er.textContent = 'Login 3–30 ta lotin harfi yoki raqamdan iborat boʻlsin.'; return; }
          if (pw.length < 6) { er.textContent = 'Parol kamida 6 belgi boʻlsin.'; return; }
          var nm = reg ? dl.querySelector('#at-n').value.trim().replace(/\s+/g, ' ') : '', gr = reg ? dl.querySelector('#at-g').value.trim() : '', rl = reg ? dl.querySelector('[name=at-r]:checked').value : '';
          if (reg && nm.length < 3) { er.textContent = 'Ism va familiyangizni yozing.'; return; }
          go.disabled = true; er.textContent = '';
          var mail = L.toLowerCase() + DOM;
          load().then(function (c) {
            if (!reg) return c.A.signInWithEmailAndPassword(c.auth, mail, pw);
            REG = true; return c.A.createUserWithEmailAndPassword(c.auth, mail, pw).then(function (r) { var d = { name: nm, group: gr, login: L, rol: rl, at: c.F.serverTimestamp() }; return c.F.setDoc(c.F.doc(c.db, 'users', r.user.uid), d).then(function () { saveMe({ cloud: r.user.uid, name: nm, group: gr, login: L, rol: rl }); }); });
          }).then(function () { REG = false; setTimeout(function () { emit(); close(); }, 400); }, function (x) { REG = false; go.disabled = false; er.textContent = ERR[x && x.code] || 'Xatolik: ' + (x && (x.code || x.message) || ''); });
        };
        setTimeout(function () { var f = dl.querySelector('input'); f && f.focus(); }, 30);
      }
      dl.querySelector('.at-x').onclick = close;
    }
    draw(tab); document.body.appendChild(bg);
  }
  /* Google (va boshqa) orqali kirganda profil yo'q bo'lsa — to'ldirish */
  function profileForm(u) {
    if (document.getElementById('at-pf')) return;
    if (!document.getElementById('at-css')) { var s = document.createElement('style'); s.id = 'at-css'; s.textContent = css; document.head.appendChild(s); }
    var bg = el('<div class="at-bg" id="at-pf" role="dialog" aria-modal="true" aria-label="Profil"><div class="at-dl"><h2>Profilingizni toʻldiring</h2><p>Bir marta soʻraladi: ustozingiz sizni shu ism bilan koʻradi.</p><form novalidate><label for="pf-n">Ism va familiya</label><input id="pf-n" maxlength="40" required value="' + esc(u.displayName || '') + '"><label for="pf-g">Guruh (ixtiyoriy)</label><input id="pf-g" maxlength="20" placeholder="masalan: 03-25"><label>Siz kimsiz?</label><div class="at-rl"><label><input type="radio" name="pf-r" value="oquvchi" checked>Oʻquvchi</label><label><input type="radio" name="pf-r" value="oqituvchi">Oʻqituvchi</label></div><p class="at-er" id="pf-er" role="alert"></p><button class="at-go">Saqlash</button><button type="button" class="at-go" id="pf-x" style="background:#eef3fb;color:#143a7a;margin-top:8px">Bekor qilish (chiqish)</button></form></div></div>');
    document.body.appendChild(bg);
    bg.querySelector('#pf-x').onclick = function () { load().then(function (c) { return c.A.signOut(c.auth); }).then(function () { bg.remove(); saveMe(null); emit(); }); };
    bg.querySelector('form').onsubmit = function (e) {
      e.preventDefault(); var nm = bg.querySelector('#pf-n').value.trim().replace(/\s+/g, ' '), gr = bg.querySelector('#pf-g').value.trim(), rl = bg.querySelector('[name=pf-r]:checked').value, er = bg.querySelector('#pf-er'), go = bg.querySelector('.at-go');
      if (nm.length < 3) { er.textContent = 'Ism va familiyangizni yozing.'; return; }
      go.disabled = true;
      load().then(function (c) { return c.F.setDoc(c.F.doc(c.db, 'users', u.uid), { name: nm, group: gr, login: '', rol: rl, at: c.F.serverTimestamp() }); })
        .then(function () { saveMe({ cloud: u.uid, name: nm, group: gr, login: '', rol: rl }); ST = null; bg.remove(); emit(); }, function (x) { go.disabled = false; er.textContent = 'Saqlanmadi: ' + (x && (x.code || x.message) || ''); });
    };
  }
  /* yuqoridagi hisob tugmasi */
  function chip() {
    if (!document.body || document.documentElement.dataset.noChip !== undefined) return;
    if (!document.getElementById('at-css')) { var s = document.createElement('style'); s.id = 'at-css'; s.textContent = css; document.head.appendChild(s); }
    var c = document.getElementById('at-chip'), host = document.querySelector('.top .sp');
    if (!c) { c = document.createElement('button'); c.id = 'at-chip'; c.type = 'button'; c.onclick = function () { open(); }; if (host) host.after(c); else document.body.appendChild(c); c.className = 'at-chip' + (host ? '' : ' fx'); }
    c.textContent = ME ? '👤 ' + (ME.name || 'Hisob').split(' ')[0] : 'Kirish';
  }
  window.kaAccount = { me: function () { return ME; }, open: open, status: status, cloud: function () { return load().then(function () { return K; }, function () { return null; }); }, logout: function () { return load().then(function (c) { return c.A.signOut(c.auth); }); } };
  window.kaCloud = K;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chip); else chip();
  if (CFG) load().catch(function () {});
})();
