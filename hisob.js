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
      var d = { gid: a.gid, type: a.type, mode: a.mode || '', ids: (a.ids || []).slice(0, 100).map(String), to: (a.to || []).slice(0, 200).map(String), topic: a.topic || '', bilet: a.bilet | 0, title: String(a.title || '').slice(0, 120), text: String(a.text || '').slice(0, 4000), due: Math.max(0, Math.round(+a.due || 0)), by: u.uid, at: c.F.serverTimestamp() };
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
    grade: function (sid, g, note, voice) { return load().then(function (c) { var d = { grade: g | 0, note: String(note || '').slice(0, 300) }; if (voice && /^data:audio\//.test(voice)) d.voice = voice; return c.F.updateDoc(c.F.doc(c.db, 'submissions', sid), d); }); },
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
  var css = '.at-del{display:block;margin:14px auto 0;color:#b42318}.at-danger{background:#b42318!important}.at-fgr{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.at-ol{padding-left:20px;line-height:1.5}.at-ol li{margin:6px 0}.at-mini{font-size:13px;opacity:.8}.at-amf{margin:6px 0 10px}.at-bg{position:fixed;inset:0;z-index:2147483600;background:#0b1d40aa;display:grid;place-items:center;padding:14px;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}.at-dl{background:#fff;color:#16213a;border-radius:16px;padding:20px;width:min(420px,100%);max-height:92vh;overflow:auto;box-shadow:0 12px 40px #0006}.at-dl h2{margin:0 0 4px;font-size:22px}.at-dl p{margin:4px 0 0;color:#5c6781;font-size:14px}.at-tb{display:flex;background:#eef3fb;border-radius:12px;padding:4px;margin:14px 0 6px}.at-tb button{flex:1;border:0;background:none;padding:10px;border-radius:9px;font-weight:700;min-height:44px;cursor:pointer}.at-tb .on{background:#fff;box-shadow:0 1px 3px #0002}.at-dl label{display:block;font-weight:600;font-size:14px;margin:10px 0 4px}.at-dl input,.at-dl select{width:100%;box-sizing:border-box;border:1.5px solid #dfe5f0;border-radius:10px;padding:10px 12px;font:inherit;font-size:16px;min-height:44px}.at-rl{display:flex;gap:8px}.at-rl label{flex:1;margin:0;border:1.5px solid #dfe5f0;border-radius:10px;padding:10px;display:flex;gap:8px;align-items:center;cursor:pointer;font-weight:600}.at-rl input{width:20px;min-height:0}.at-go{width:100%;margin-top:16px;border:0;border-radius:12px;background:#ffb300;color:#1b1300;font-weight:800;font-size:17px;min-height:48px;cursor:pointer}.at-go:disabled{opacity:.6}.at-x{float:right;border:0;background:#eef3fb;border-radius:10px;width:40px;height:40px;font-size:18px;cursor:pointer}.at-er{color:#c62828!important;font-weight:600;min-height:20px}.at-or{text-align:center;color:#8a94ab;font-size:13px;margin:12px 0 4px}.at-gg{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;border:1.5px solid #dfe5f0;background:#fff;border-radius:12px;min-height:48px;font:inherit;font-weight:700;cursor:pointer;color:#16213a}.at-gg:disabled{opacity:.6}.at-chip{border:0;border-radius:20px;padding:7px 13px;font-weight:700;background:#ffffff22;color:#fff;cursor:pointer;font:inherit;font-weight:700}.at-chip.fx{position:fixed;top:10px;right:10px;z-index:50;background:#143a7a}.at-me{display:flex;gap:12px;align-items:center;margin:14px 0}.at-me b{display:block}.at-soc{display:grid;gap:8px;margin-top:10px}.at-sec{background:#eef3fb!important;color:#143a7a!important;margin-top:8px}.at-lnk{border:0;background:none;color:#1a5fd0;font:inherit;font-weight:700;cursor:pointer;padding:8px 0;min-height:40px}.at-note{background:#fff7e0;border:1px solid #ffd77a;border-radius:12px;padding:12px;color:#3d2c00;font-weight:400;font-size:14px}.at-note ol{margin:6px 0;padding-left:20px}.at-h3{margin:16px 0 6px;font-size:16px}.at-ml{list-style:none;margin:0;padding:0}.at-ml li{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #eef1f7}.at-ml li span:not(.at-ki){flex:1}.at-ok{color:#0a8a55;font-size:14px}.at-ki{width:20px;text-align:center}.at-av{width:48px;height:48px;border-radius:50%;background:#143a7a;color:#fff;display:grid;place-items:center;font-weight:800;font-size:20px;flex:none}';
  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* ---------- kirish usullari ---------- */
  var UA = navigator.userAgent || '', INAPP = TGW || !!window.TelegramWebviewProxy || /Instagram|FBAN|FBAV|FB_IAB|Line\/|Telegram|TikTok|; wv\)/i.test(UA);
  var PROV = [
    { id: 'google.com', n: 'Google', ic: '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z"/></svg>' },
    { id: 'facebook.com', n: 'Facebook', ic: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M15.1 12.6l.4-2.7h-2.6V8.2c0-.8.4-1.5 1.6-1.5h1.2V4.4s-1.1-.2-2.1-.2c-2.2 0-3.6 1.3-3.6 3.7v2h-2.4v2.7h2.4V19h3v-6.4z"/></svg>' },
    { id: 'github.com', n: 'GitHub', ic: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#111" d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>' },
    { id: 'microsoft.com', n: 'Microsoft', ic: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#F25022" d="M1 1h10.5v10.5H1z"/><path fill="#7FBA00" d="M12.5 1H23v10.5H12.5z"/><path fill="#00A4EF" d="M1 12.5h10.5V23H1z"/><path fill="#FFB900" d="M12.5 12.5H23V23H12.5z"/></svg>' },
    { id: 'apple.com', n: 'Apple', ic: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#111" d="M16.4 12.7c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.4-.8 1.6 0 2 .8 3.4.8s2.3-1.3 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.8-4.1zM13.9 5.1c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg>' },
    { id: 'twitter.com', n: 'X (Twitter)', ic: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#111" d="M17.8 2h3.3l-7.2 8.3L22.4 22h-6.6l-5.2-6.8L4.6 22H1.3l7.7-8.8L.9 2h6.8l4.7 6.2zm-1.2 18h1.8L6.6 3.9H4.7z"/></svg>' }
  ];
  var TGIC = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#27A7E7"/><path fill="#fff" d="M5.4 11.8l11.2-4.3c.5-.2 1 .1.8.9l-1.9 9c-.1.6-.5.8-1 .5l-2.9-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-2.9 5.3-4.8c.2-.2 0-.3-.4-.1l-6.5 4.1-2.8-.9c-.6-.2-.6-.6.1-.9z"/></svg>';
  var TGAPI = (window.AT20_TG && window.AT20_TG.api) || '', TGBOT = (window.AT20_TG && window.AT20_TG.bot) || 'avtotest20uz_bot';
  var PV = null;
  function provOn() { /* Firebase'da qaysi tarmoqlar yoqilganini aniqlaydi — yoqilmaganlari ko'rsatilmaydi */
    if (PV) return PV;
    var k = 'at20.pv', c = null; try { c = JSON.parse(sessionStorage.getItem(k)); } catch (e) {}
    if (c && Date.now() - c.t < 6e5) return PV = Promise.resolve(c.v);
    return PV = Promise.all(PROV.map(function (p) {
      if (!CFG) return false;
      return fetch('https://identitytoolkit.googleapis.com/v1/accounts:createAuthUri?key=' + encodeURIComponent(CFG.apiKey), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ providerId: p.id, continueUri: location.origin + '/' }) })
        .then(function (r) { return r.ok; }, function () { return p.id === 'google.com'; });
    })).then(function (r) { var v = PROV.filter(function (p, i) { return r[i]; }).map(function (p) { return p.id; }); try { sessionStorage.setItem(k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} return v; });
  }
  function provObj(c, id) { var A = c.A, p = id === 'google.com' ? new A.GoogleAuthProvider() : id === 'facebook.com' ? new A.FacebookAuthProvider() : id === 'github.com' ? new A.GithubAuthProvider() : id === 'twitter.com' ? new A.TwitterAuthProvider() : new A.OAuthProvider(id);
    if (id === 'google.com') p.setCustomParameters({ prompt: 'select_account' }); if (id === 'microsoft.com') p.setCustomParameters({ prompt: 'select_account' }); if (id === 'apple.com') { p.addScope('email'); p.addScope('name'); } return p; }
  function social(id) { /* popup; bloklansa — redirect */
    return load().then(function (c) { c.auth.languageCode = 'uz'; var p = provObj(c, id);
      return c.A.signInWithPopup(c.auth, p).catch(function (x) { if (x && /popup-blocked|operation-not-supported/.test(x.code)) return c.A.signInWithRedirect(c.auth, p); throw x; }); });
  }
  function tgLogin(data) { /* Telegram: server (Cloudflare Worker) imzoni tekshirib, Firebase kirish tokenini beradi */
    return fetch(TGAPI.replace(/\/$/, '') + '/tg', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.token) throw { code: 'tg', message: j.error || r.status }; return j; }); })
      .then(function (j) { TGN = j.name || ''; return load().then(function (c) { return c.A.signInWithCustomToken(c.auth, j.token); }); });
  }
  var TGN = '';
  function realMail(m) { return /^[^\s@]{1,64}@[^\s@]+\.[A-Za-z]{2,}$/.test(m) && !/@hisob\.avtotest20\.uz$/i.test(m); }
  function mask(m) { var a = String(m).split('@'), d = (a[1] || '').split('.'); return a[0].slice(0, 2) + '***@' + d[0].slice(0, 1) + '***.' + d.slice(1).join('.'); }
  function loginDoc(c, lg) { return c.F.doc(c.db, 'logins', String(lg).toLowerCase()); }
  function linkMail(c, u, mail, lg) { /* pochtani hisobga bogʻlash: tasdiqlash xati boradi, bosilgach hisob pochtasi shu boʻladi */
    c.auth.languageCode = 'uz';
    return c.A.verifyBeforeUpdateEmail(u, mail.toLowerCase()).then(function () { if (!lg) return; return c.F.setDoc(loginDoc(c, lg), { uid: u.uid, m: mask(mail) }).catch(function () {}); });
  }
  function asMail(L) { return L.indexOf('@') > 0 ? L.toLowerCase() : L.toLowerCase() + DOM; }
  function okLogin(L) { return /^[A-Za-z0-9_.]{3,30}$/.test(L) || /^[^\s@]{1,64}@[^\s@]+\.[A-Za-z]{2,}$/.test(L); }
  var ERR = { 'auth/invalid-credential': 'Login (email) yoki parol notoʻgʻri. Hisobni Google orqali ochgan boʻlsangiz — «Google bilan kirish»ni bosing.', 'auth/invalid-login-credentials': 'Login (email) yoki parol notoʻgʻri.', 'auth/wrong-password': 'Login yoki parol notoʻgʻri.', 'auth/user-not-found': 'Bunday login yoʻq.', 'auth/email-already-in-use': 'Bu login yoki email band. Agar u sizniki boʻlsa — «Kirish» boʻlimidan kiring (Gmail boʻlsa «Google bilan kirish»).', 'auth/invalid-email': 'Email notoʻgʻri yozilgan.', 'auth/weak-password': 'Parol kamida 6 belgi boʻlsin.', 'auth/too-many-requests': 'Juda koʻp urinish. Birozdan keyin qayta urining.', 'auth/network-request-failed': 'Internet yoʻq yoki sekin.', 'auth/account-exists-with-different-credential': 'Bu email bilan hisob boshqa usulda (masalan, Google) ochilgan. Avval oʻsha usul bilan kiring, keyin «Hisobim»da yangi usulni ulang.', 'auth/credential-already-in-use': 'Bu hisob boshqa foydalanuvchiga ulangan.', 'auth/provider-already-linked': 'Bu usul allaqachon ulangan.', 'auth/requires-recent-login': 'Xavfsizlik uchun chiqib, qayta kiring va yana urinib koʻring.', 'auth/unauthorized-domain': 'Bu sayt manzili Firebase’da ruxsat etilmagan.', 'auth/operation-not-allowed': 'Bu kirish usuli hali yoqilmagan.', 'auth/web-storage-unsupported': 'Brauzer cookie’ni bloklayapti — Chrome’da oching.', sozlanmagan: 'Sayt hali sozlanmoqda — hisoblar tez orada ishlaydi.' };
  function errT(x) { return ERR[x && x.code] || 'Xatolik: ' + (x && (x.code || x.message) || ''); }
  function siteUrl() { return location.href.split('#')[0]; }
  function openOut(u) { if (TGW) window.Telegram.WebApp.openLink(u); else window.open(u, '_blank', 'noopener'); }
  function open(tab) {
    if (!document.getElementById('at-css')) { var s = document.createElement('style'); s.id = 'at-css'; s.textContent = css; document.head.appendChild(s); }
    var bg = el('<div class="at-bg" role="dialog" aria-modal="true" aria-label="Hisob"><div class="at-dl"></div></div>'), dl = bg.firstChild, close = function () { bg.remove(); };
    bg.onclick = function (e) { if (e.target === bg) close(); }; bg.onkeydown = function (e) { if (e.key === 'Escape') close(); };
    function socBlock(er) { /* ijtimoiy tarmoq tugmalari */
      var box = el('<div class="at-soc"></div>'), nt = el('<div></div>');
      if (TGAPI) {
        var tb = el('<button type="button" class="at-gg">' + TGIC + 'Telegram orqali kirish</button>'); box.appendChild(tb);
        tb.onclick = function () { er.textContent = ''; tb.disabled = true;
          var done = function () { close(); }, fail = function (x) { tb.disabled = false; er.textContent = 'Telegram orqali kirib boʻlmadi: ' + (x && (x.message || x.code) || ''); };
          if (TGW) return tgLogin({ initData: window.Telegram.WebApp.initData }).then(done, fail);
          tgWidget(function (u) { tgLogin({ widget: u }).then(done, fail); }, function () { tb.disabled = false; }); };
      }
      provOn().then(function (on) {
        PROV.forEach(function (p) { if (on.indexOf(p.id) < 0) return;
          var b = el('<button type="button" class="at-gg">' + p.ic + p.n + ' bilan kirish</button>'); box.appendChild(b);
          b.onclick = function () { er.textContent = '';
            if (INAPP) { nt.innerHTML = ''; nt.appendChild(inappMsg(p.n)); box.appendChild(nt); return; }
            b.disabled = true; social(p.id).then(function () { close(); }, function (x) { b.disabled = false; if (x && /popup-closed|cancelled-popup/.test(x.code)) return; er.textContent = errT(x); }); };
        });
      });
      return box;
    }
    function inappMsg(n) { /* Telegram/Instagram ichidagi brauzerda Google/Facebook oynasi ochilmaydi */
      var d = el('<div class="at-note"><b>' + n + ' bu oynada ishlamaydi.</b> ' + (TGW ? 'Telegram ichida ' + n + ' kirishga ruxsat bermaydi.' : 'Ilova ichidagi brauzer ' + n + ' kirishini bloklaydi.') + ' Ikki yoʻl bor:<ol><li>Saytni brauzerda (Chrome/Safari) oching va ' + n + ' bilan kiring.</li><li>Saytda «Hisobim» → <b>«Login va parol qoʻshish»</b> qiling — keyin shu yerda oʻsha login-parol bilan kirasiz (hisob bitta boʻladi).</li></ol><button type="button" class="at-go" style="margin-top:6px">Saytni brauzerda ochish</button></div>');
      d.querySelector('button').onclick = function () { openOut(siteUrl()); }; return d;
    }
    function draw(t) {
      if (ME) return drawMe();
      var reg = t === 'reg', fg = t === 'fg';
      if (t === 'fl') {
        dl.innerHTML = '<button class="at-x" aria-label="Yopish">✕</button><h2>Loginni unutdingizmi?</h2><ol class="at-ol"><li><b>Pochta bogʻlagan boʻlsangiz</b> — «Kirish»da login oʻrniga <b>pochtangizni</b> yozib kiring. Loginingiz «Hisobim»da koʻrinadi. Parolni ham unutgan boʻlsangiz — «Parolni unutdingizmi?».</li><li><b>Telegram bogʻlagan boʻlsangiz</b> — «Telegram orqali kirish» tugmasini bosing, parol kerak emas.</li><li>Ikkalasi ham boʻlmasa — ustozingizga yoki administratorga murojaat qiling.</li></ol><button type="button" class="at-go" id="fl-in">Kirishga qaytish</button><button type="button" class="at-go at-sec" id="fl-fg">Parolni tiklash</button>';
        dl.querySelector('#fl-in').onclick = function () { draw('in'); }; dl.querySelector('#fl-fg').onclick = function () { draw('fg'); };
        dl.querySelector('.at-x').onclick = close; return;
      }
      if (fg) {
        dl.innerHTML = '<button class="at-x" aria-label="Yopish">✕</button><h2>Parolni tiklash</h2><p>Hisobingizga bogʻlangan <b>pochtani</b> yozing — parolni tiklash havolasi oʻsha pochtaga yuboriladi. Pochtani eslay olmasangiz, <b>loginingizni</b> yozing: qaysi pochtaga bogʻlanganini koʻrsatamiz.</p><form novalidate><label for="fg-e">Pochta yoki login</label><input id="fg-e" type="text" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="ism@gmail.com yoki login"><p class="at-er" id="at-er" role="alert"></p><button class="at-go">Havolani yuborish</button><button type="button" class="at-go at-sec" id="fg-b">Orqaga</button><p>Hisob oddiy login (email emas) bilan ochilgan boʻlsa, parolni ustozingiz yoki administrator yangilaydi.</p></form>';
        dl.querySelector('#fg-b').onclick = function () { draw('in'); };
        dl.querySelector('form').onsubmit = function (e) { e.preventDefault(); var er = dl.querySelector('#at-er'), m = dl.querySelector('#fg-e').value.trim(), go = dl.querySelector('.at-go');
          if (m.indexOf('@') < 0) { if (!/^[A-Za-z0-9_.]{3,30}$/.test(m)) { er.textContent = 'Pochtani yoki loginni yozing.'; return; } er.style.color = ''; er.textContent = 'Tekshirilmoqda…';
            load().then(function (c) { return c.F.getDoc(loginDoc(c, m)); }).then(function (d) { er.textContent = d && d.exists() && d.data().m ? 'Bu login ' + d.data().m + ' pochtasiga bogʻlangan. Shu pochtani toʻliq yozib, «Havolani yuborish»ni bosing.' : 'Bu loginga pochta bogʻlanmagan. Hisobingizga Telegram bogʻlangan boʻlsa — «Telegram orqali kirish» bilan kiring. Aks holda ustozingizga yoki administratorga murojaat qiling.'; }, function () { er.textContent = 'Tekshirib boʻlmadi — internetni tekshiring.'; }); return; }
          if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(m)) { er.textContent = 'Pochtani toʻliq yozing.'; return; } go.disabled = true;
          load().then(function (c) { c.auth.languageCode = 'uz'; return c.A.sendPasswordResetEmail(c.auth, m.toLowerCase()); }).then(function () { er.style.color = '#0a8a55'; er.textContent = 'Yuborildi. Pochtangizni (va «Spam» papkasini) tekshiring.'; }, function (x) { go.disabled = false; er.textContent = errT(x); }); };
        dl.querySelector('.at-x').onclick = close; return;
      }
      dl.innerHTML = '<button class="at-x" aria-label="Yopish">✕</button><h2>avtotest20</h2><p>' + (reg ? 'Login yoki Gmail bilan hisob oching, yoki pastdagi tarmoqlardan birini tanlang.' : 'Login (yoki email) va parol bilan kiring, yoki pastdagi tarmoqlardan birini tanlang.') + '</p><div class="at-tb"><button data-t="in" class="' + (reg ? '' : 'on') + '">Kirish</button><button data-t="reg" class="' + (reg ? 'on' : '') + '">Roʻyxatdan oʻtish</button></div><div id="at-sb"></div><div class="at-or">yoki login / email bilan</div><form novalidate>' +
        (reg ? '<label for="at-n">Ism va familiya</label><input id="at-n" maxlength="40" autocomplete="name" required><label for="at-g">Guruh (ixtiyoriy)</label><input id="at-g" maxlength="20" placeholder="masalan: 03-25"><label>Siz kimsiz?</label><div class="at-rl"><label><input type="radio" name="at-r" value="oquvchi" checked>Oʻquvchi</label><label><input type="radio" name="at-r" value="oqituvchi">Oʻqituvchi</label></div>' : '') +
        '<label for="at-l">Login yoki email</label><input id="at-l" maxlength="80" autocomplete="username" autocapitalize="none" spellcheck="false" inputmode="email" placeholder="masalan: Axmadustoz yoki ism@gmail.com" required><label for="at-p">Parol</label><input id="at-p" type="password" minlength="6" autocomplete="' + (reg ? 'new-password' : 'current-password') + '" required>' +
        (reg ? '<label for="at-m">Pochta (ixtiyoriy) — login yoki parolni unutsangiz tiklash uchun</label><input id="at-m" type="email" maxlength="80" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="ism@gmail.com">' : '') +
        '<p class="at-er" id="at-er" role="alert"></p><button class="at-go">' + (reg ? 'Hisob ochish' : 'Kirish') + '</button>' + (reg ? '' : '<div class="at-fgr"><button type="button" class="at-lnk" id="at-fg">Parolni unutdingizmi?</button><button type="button" class="at-lnk" id="at-fl">Loginni unutdingizmi?</button></div>') + '</form>';
      var er = dl.querySelector('#at-er');
      dl.querySelector('#at-sb').appendChild(socBlock(er));
      Array.prototype.forEach.call(dl.querySelectorAll('[data-t]'), function (b) { b.onclick = function () { draw(b.getAttribute('data-t')); }; });
      var fgb = dl.querySelector('#at-fg'); if (fgb) fgb.onclick = function () { draw('fg'); };
      var flb = dl.querySelector('#at-fl'); if (flb) flb.onclick = function () { draw('fl'); };
      dl.querySelector('form').onsubmit = function (e) {
        e.preventDefault(); var go = dl.querySelector('.at-go'), L = dl.querySelector('#at-l').value.trim(), pw = dl.querySelector('#at-p').value;
        if (!okLogin(L)) { er.textContent = 'Login 3–30 ta lotin harfi/raqam boʻlsin yoki toʻliq email yozing (masalan, ism@gmail.com).'; return; }
        if (pw.length < 6) { er.textContent = 'Parol kamida 6 belgi boʻlsin.'; return; }
        var nm = reg ? dl.querySelector('#at-n').value.trim().replace(/\s+/g, ' ') : '', gr = reg ? dl.querySelector('#at-g').value.trim() : '', rl = reg ? dl.querySelector('[name=at-r]:checked').value : '';
        if (reg && nm.length < 3) { er.textContent = 'Ism va familiyangizni yozing.'; return; }
        var rm = reg && L.indexOf('@') < 0 ? (dl.querySelector('#at-m').value || '').trim() : '';
        if (rm && !realMail(rm)) { er.textContent = 'Pochtani toʻliq yozing (masalan, ism@gmail.com) yoki boʻsh qoldiring.'; return; }
        go.disabled = true; er.textContent = '';
        var mail = asMail(L), lg = L.slice(0, 30);
        load().then(function (c) {
          if (!reg) return c.A.signInWithEmailAndPassword(c.auth, mail, pw);
          REG = true; return c.A.createUserWithEmailAndPassword(c.auth, mail, pw).then(function (r) { var d = { name: nm, group: gr, login: lg, rol: rl, at: c.F.serverTimestamp() }; return c.F.setDoc(c.F.doc(c.db, 'users', r.user.uid), d).then(function () { saveMe({ cloud: r.user.uid, name: nm, group: gr, login: lg, rol: rl }); if (L.indexOf('@') > 0) { c.auth.languageCode = 'uz'; c.A.sendEmailVerification(r.user).catch(function () {}); } if (rm) return linkMail(c, r.user, rm, lg).then(function () { alert('Pochtangizga (' + rm + ') tasdiqlash xati yuborildi. Xatdagi havolani bosing — shundan keyin login yoki parolni unutsangiz, pochta orqali tiklaysiz. Havolani bosgach, hisobga pochta va parol bilan kirasiz.'); }, function () {}); }); });
        }).then(function () { REG = false; setTimeout(function () { emit(); close(); }, 400); }, function (x) { REG = false; go.disabled = false; er.textContent = errT(x);
          if (!reg && L.indexOf('@') < 0 && x && /invalid-credential|invalid-login|user-not-found|wrong-password/.test(x.code)) load().then(function (c) { return c.F.getDoc(loginDoc(c, L)); }).then(function (d) { if (d && d.exists() && d.data().m) er.textContent = 'Login yoki parol notoʻgʻri. Bu login ' + d.data().m + ' pochtasiga bogʻlangan: pochtadagi tasdiqlash havolasini bosgan boʻlsangiz, endi login oʻrniga shu pochtani yozib kiring. Parolni unutgan boʻlsangiz — «Parolni unutdingizmi?».'; }).catch(function () {}); });
      };
      dl.querySelector('.at-x').onclick = close;
      setTimeout(function () { var f = dl.querySelector('form input'); f && !TGW && f.focus(); }, 30);
    }
    function drawMe() {
      dl.innerHTML = '<button class="at-x" aria-label="Yopish">✕</button><h2>Hisobim</h2><div class="at-me"><span class="at-av">' + esc((ME.name || '?')[0].toUpperCase()) + '</span><span><b>' + esc(ME.name) + '</b><p>' + esc([ME.login ? 'Login: ' + ME.login : '', ME.group, ME.rol === 'oqituvchi' ? 'Oʻqituvchi' : 'Oʻquvchi'].filter(Boolean).join(' · ')) + '</p></span></div><p id="at-st"></p><h3 class="at-h3">Kirish usullari</h3><div id="at-mt"><p>Yuklanmoqda…</p></div><p class="at-er" id="at-er" role="alert"></p><button class="at-go at-sec" id="at-out">Chiqish</button>' + (ME.cloud ? '<button type="button" class="at-lnk at-del" id="at-del">Hisobni butunlay oʻchirish</button>' : '');
      var er = dl.querySelector('#at-er');
      status().then(function (s) { var e = dl.querySelector('#at-st'); if (!e) return; e.textContent = s && s.admin ? 'Siz administratorsiz.' : s && s.teacher ? 'Siz tasdiqlangan oʻqituvchisiz.' : ME.rol === 'oqituvchi' ? 'Oʻqituvchi soʻrovingiz administrator tasdigʻini kutmoqda.' : ''; });
      var db = dl.querySelector('#at-del'); if (db) db.onclick = function () {
        var key = ME.login || 'OCHIRISH';
        var f = el('<form novalidate class="at-amf"><p><b>Diqqat:</b> hisobingiz, natijalaringiz, guruhlardagi aʼzoligingiz va uy vazifa javoblaringiz butunlay oʻchiriladi. Buni qaytarib boʻlmaydi.</p><label for="dl-k">Tasdiqlash uchun <b>' + esc(key) + '</b> deb yozing</label><input id="dl-k" autocapitalize="none" spellcheck="false"><button class="at-go at-danger">Hisobni oʻchirish</button></form>');
        db.replaceWith(f); f.onsubmit = function (e) { e.preventDefault(); var go = f.querySelector('.at-go');
          if (f.querySelector('#dl-k').value.trim().toLowerCase() !== key.toLowerCase()) { er.textContent = 'Tasdiqlash soʻzi mos kelmadi.'; return; }
          go.disabled = true; er.style.color = ''; er.textContent = 'Oʻchirilmoqda…';
          load().then(function (c) { var u = c.auth.currentUser, F = c.F, uid = u.uid, ign = function () {};
            var mine = function (col) { return F.getDocs(F.query(F.collection(c.db, col), F.where('uid', '==', uid))).then(function (q) { return Promise.all(q.docs.map(function (d) { return F.deleteDoc(d.ref).catch(ign); })); }, ign); };
            var gids = (ME.gids || []).slice();
            return F.getDoc(F.doc(c.db, 'users', uid)).then(function (d) { if (d.exists()) gids = gids.concat(d.data().gids || []); }, ign)
              .then(function () { return Promise.all(gids.map(function (g) { return F.deleteDoc(F.doc(c.db, 'groups', g, 'members', uid)).catch(ign); })); })
              .then(function () { return Promise.all([mine('results'), mine('submissions'), F.deleteDoc(F.doc(c.db, 'progress', uid)).catch(ign), ME.login ? F.deleteDoc(loginDoc(c, ME.login)).catch(ign) : 0]); })
              .then(function () { return F.deleteDoc(F.doc(c.db, 'users', uid)).catch(ign); })
              .then(function () { return c.A.deleteUser(u); });
          }).then(function () { try { Object.keys(localStorage).forEach(function (k) { if (/^ato\.|^at20\./.test(k)) localStorage.removeItem(k); }); } catch (x) {} saveMe(null); ST = null; emit(); alert('Hisobingiz oʻchirildi.'); close(); },
            function (x) { go.disabled = false; er.textContent = x && x.code === 'auth/requires-recent-login' ? 'Maʼlumotlaringiz oʻchirildi. Kirish hisobini oʻchirish uchun xavfsizlik talabi bilan hisobdan chiqib, qayta kiring va «Hisobni butunlay oʻchirish»ni yana bosing.' : 'Oʻchirib boʻlmadi: ' + errT(x); });
        };
      };
      dl.querySelector('#at-out').onclick = function () { load().then(function (c) { return c.A.signOut(c.auth); }).catch(function () {}).then(function () { saveMe(null); ST = null; emit(); close(); }); };
      dl.querySelector('.at-x').onclick = close;
      Promise.all([load(), provOn()]).then(function (r) { var c = r[0], on = r[1]; return c.auth.authStateReady().then(function () { var u = c.auth.currentUser, mt = dl.querySelector('#at-mt'); if (!u || !mt) return;
        var have = u.providerData.map(function (p) { return p.providerId; }), tg = /^tg/.test(u.uid), hasPw = have.indexOf('password') >= 0, rows = [];
        if (tg) rows.push('<li>' + TGIC + '<span>Telegram</span><b class="at-ok">ulangan</b></li>');
        var pem = u.email || '', fake = /@hisob\.avtotest20\.uz$/i.test(pem);
        if (hasPw) { var em = (u.providerData.filter(function (p) { return p.providerId === 'password'; })[0] || {}).email || ''; rows.push('<li><span class="at-ki">🔑</span><span>Login va parol' + (em ? ' — ' + esc(/@hisob\.avtotest20\.uz$/.test(em) ? em.split('@')[0] : em) : '') + '</span><b class="at-ok">ulangan</b></li>'); }
        PROV.forEach(function (p) { if (have.indexOf(p.id) >= 0) rows.push('<li>' + p.ic + '<span>' + p.n + '</span><b class="at-ok">ulangan</b></li>'); else if (on.indexOf(p.id) >= 0 && !tg && !INAPP) rows.push('<li>' + p.ic + '<span>' + p.n + '</span><button type="button" class="at-lnk" data-link="' + p.id + '">Ulash</button></li>'); });
        rows.push(pem && !fake ? '<li><span class="at-ki">✉️</span><span>Pochta — ' + esc(pem) + '</span><b class="at-ok">ulangan</b></li>' : hasPw ? '<li><span class="at-ki">✉️</span><span>Pochta (tiklash uchun)</span><button type="button" class="at-lnk" id="at-am">Qoʻshish</button></li>' : '');
        if (TGAPI && !tg && (window.AT20_TG || {}).link) rows.push(ME.tgl ? '<li>' + TGIC + '<span>Telegram</span><b class="at-ok">bogʻlangan</b></li>' : '<li>' + TGIC + '<span>Telegram (parolsiz kirish)</span><button type="button" class="at-lnk" id="at-tl">Bogʻlash</button></li>');
        mt.innerHTML = '<ul class="at-ml">' + rows.join('') + '</ul>' + (hasPw ? '' : '<form id="at-lp" novalidate><p><b>Login va parol qoʻshing</b> — shunda Telegram bot ichida ham, boshqa telefonda ham shu hisobga login-parol bilan kirasiz.</p><label for="lp-l">Yangi login</label><input id="lp-l" maxlength="30" autocapitalize="none" spellcheck="false" placeholder="masalan: aziz2007"><label for="lp-p">Parol</label><input id="lp-p" type="password" minlength="6" autocomplete="new-password"><button class="at-go">Login va parol qoʻshish</button></form>');
        Array.prototype.forEach.call(mt.querySelectorAll('[data-link]'), function (b) { b.onclick = function () { er.textContent = ''; b.disabled = true;
          c.A.linkWithPopup(u, provObj(c, b.getAttribute('data-link'))).then(function () { drawMe(); }, function (x) { b.disabled = false; if (x && /popup-closed|cancelled-popup/.test(x.code)) return; er.textContent = errT(x); }); }; });
        var am = mt.querySelector('#at-am'); if (am) am.onclick = function () {
          var f = el('<form novalidate class="at-amf"><label for="am-e">Pochtangiz</label><input id="am-e" type="email" maxlength="80" autocomplete="email" autocapitalize="none" placeholder="ism@gmail.com"><button class="at-go">Tasdiqlash xatini yuborish</button><p class="at-mini">Xatdagi havolani bosganingizdan keyin hisobga <b>pochta va parol</b> bilan kirasiz; login yoki parolni unutsangiz, shu pochta orqali tiklaysiz.</p></form>');
          am.replaceWith(f); f.onsubmit = function (e) { e.preventDefault(); var m = f.querySelector('#am-e').value.trim(), go = f.querySelector('.at-go');
            if (!realMail(m)) { er.textContent = 'Pochtani toʻliq yozing.'; return; } go.disabled = true; er.textContent = '';
            linkMail(c, u, m, ME.login).then(function () { er.style.color = '#0a8a55'; er.textContent = 'Xat yuborildi: ' + m + '. Pochtangizni (va «Spam»ni) tekshirib, havolani bosing.'; }, function (x) { go.disabled = false; er.style.color = ''; er.textContent = x && x.code === 'auth/requires-recent-login' ? 'Xavfsizlik uchun hisobdan chiqib, qayta kiring va yana urinib koʻring.' : x && x.code === 'auth/email-already-in-use' ? 'Bu pochta boshqa hisobga bogʻlangan.' : errT(x); }); };
        };
        var tl = mt.querySelector('#at-tl'); if (tl) tl.onclick = function () { er.textContent = ''; tl.disabled = true;
          var fail = function (x) { tl.disabled = false; er.textContent = 'Telegram bogʻlanmadi: ' + (x && (x.message || x.code) || ''); };
          var go = function (data) { return u.getIdToken().then(function (tok) { data.idToken = tok; return fetch(TGAPI.replace(/\/$/, '') + '/link', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); })
            .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) throw { message: j.error || r.status }; }); })
            .then(function () { saveMe(Object.assign({}, ME, { tgl: 1 })); er.style.color = '#0a8a55'; er.textContent = 'Telegram bogʻlandi ✓ Endi «Telegram orqali kirish» bilan shu hisobga parolsiz kirasiz.'; drawMe(); }, fail); };
          if (TGW) return go({ initData: window.Telegram.WebApp.initData });
          tgWidget(function (w) { go({ widget: w }); }, function () { tl.disabled = false; });
        };
        var lp = mt.querySelector('#at-lp'); if (lp) lp.onsubmit = function (e) { e.preventDefault(); var L = lp.querySelector('#lp-l').value.trim(), pw = lp.querySelector('#lp-p').value, go = lp.querySelector('.at-go');
          if (!/^[A-Za-z0-9_.]{3,30}$/.test(L)) { er.textContent = 'Login 3–30 ta lotin harfi yoki raqamdan iborat boʻlsin.'; return; }
          if (pw.length < 6) { er.textContent = 'Parol kamida 6 belgi boʻlsin.'; return; }
          go.disabled = true; er.textContent = '';
          c.A.linkWithCredential(u, c.A.EmailAuthProvider.credential(asMail(L), pw)).then(function () { return c.F.updateDoc(c.F.doc(c.db, 'users', u.uid), { login: L }); }).then(function () { saveMe(Object.assign({}, ME, { login: L })); emit(); drawMe(); }, function (x) { go.disabled = false; er.textContent = x && x.code === 'auth/email-already-in-use' ? 'Bu login band — boshqasini tanlang.' : errT(x); }); };
      }); }).catch(function () {});
    }
    draw(tab); document.body.appendChild(bg);
  }
  /* Telegram Login Widget (sayt uchun): bot domeni BotFather'da /setdomain bilan ulanadi */
  function tgWidget(ok, cancel) {
    var bgw = el('<div class="at-bg" role="dialog" aria-modal="true" aria-label="Telegram"><div class="at-dl"><button class="at-x" aria-label="Yopish">✕</button><h2>Telegram orqali kirish</h2><p>Pastdagi tugmani bosing va Telegram’da tasdiqlang.</p><div id="tg-w" style="margin:16px 0;min-height:48px;display:grid;place-items:center"></div><p class="at-er" id="tg-er"></p></div></div>');
    var x = function () { bgw.remove(); cancel && cancel(); }; bgw.querySelector('.at-x').onclick = x; bgw.onclick = function (e) { if (e.target === bgw) x(); };
    document.body.appendChild(bgw);
    window.__at20tg = function (u) { bgw.remove(); ok(u); };
    var s = document.createElement('script'); s.async = true; s.src = 'https://telegram.org/js/telegram-widget.js?22';
    s.setAttribute('data-telegram-login', TGBOT); s.setAttribute('data-size', 'large'); s.setAttribute('data-radius', '12'); s.setAttribute('data-request-access', 'write'); s.setAttribute('data-onauth', '__at20tg(user)'); s.setAttribute('data-lang', 'uz');
    s.onerror = function () { bgw.querySelector('#tg-er').textContent = 'Telegram yuklanmadi. Internetni tekshiring.'; };
    bgw.querySelector('#tg-w').appendChild(s);
  }
  /* Google (va boshqa) orqali kirganda profil yo'q bo'lsa — to'ldirish */
  function profileForm(u) {
    if (document.getElementById('at-pf')) return;
    if (!document.getElementById('at-css')) { var s = document.createElement('style'); s.id = 'at-css'; s.textContent = css; document.head.appendChild(s); }
    var bg = el('<div class="at-bg" id="at-pf" role="dialog" aria-modal="true" aria-label="Profil"><div class="at-dl"><h2>Profilingizni toʻldiring</h2><p>Bir marta soʻraladi: ustozingiz sizni shu ism bilan koʻradi.</p><form novalidate><label for="pf-n">Ism va familiya</label><input id="pf-n" maxlength="40" required value="' + esc(u.displayName || TGN || '') + '"><label for="pf-g">Guruh (ixtiyoriy)</label><input id="pf-g" maxlength="20" placeholder="masalan: 03-25"><label>Siz kimsiz?</label><div class="at-rl"><label><input type="radio" name="pf-r" value="oquvchi" checked>Oʻquvchi</label><label><input type="radio" name="pf-r" value="oqituvchi">Oʻqituvchi</label></div><p class="at-er" id="pf-er" role="alert"></p><button class="at-go">Saqlash</button><button type="button" class="at-go" id="pf-x" style="background:#eef3fb;color:#143a7a;margin-top:8px">Bekor qilish (chiqish)</button></form></div></div>');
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
