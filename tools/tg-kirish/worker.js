/* avtotest20 — Telegram orqali kirish (Cloudflare Worker, bepul).
   Telegram imzosini bot tokeni bilan tekshiradi va Firebase «custom token» beradi.
   Sozlamalar (Settings → Variables and Secrets):
     BOT_TOKEN  — @avtotest20uz_bot tokeni (Secret)
     SA_EMAIL   — Firebase service account email (…@avtotest20-8f339.iam.gserviceaccount.com)
     SA_KEY     — o'sha service account'ning private_key matni (Secret, -----BEGIN PRIVATE KEY----- bilan)
     TURN_ID, TURN_KEY — Cloudflare → Realtime → TURN Server kaliti (TURN_KEY — Secret). Jonli darsga mobil internetdan ulanish uchun
     ORIGINS    — https://quvonchbek99.github.io,https://texnikum1son.uz */
const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const b64u = b => btoa(typeof b === 'string' ? b : String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function hmac(key, msg) { const k = await crypto.subtle.importKey('raw', typeof key === 'string' ? enc.encode(key) : key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']); return crypto.subtle.sign('HMAC', k, enc.encode(msg)); }
function eqHex(a, b) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
async function checkWebApp(initData, bot) {
  const p = new URLSearchParams(initData), hash = p.get('hash') || ''; p.delete('hash');
  const dcs = [...p.entries()].sort(([a], [b]) => a < b ? -1 : 1).map(([k, v]) => k + '=' + v).join('\n');
  const secret = await hmac('WebAppData', bot);
  if (!eqHex(hex(await hmac(secret, dcs)), hash)) return null;
  if (Date.now() / 1000 - Number(p.get('auth_date') || 0) > 86400) return null;
  try { return JSON.parse(p.get('user') || 'null'); } catch { return null; }
}
async function checkWidget(w, bot) {
  if (!w || typeof w !== 'object') return null; const hash = String(w.hash || '');
  const dcs = Object.keys(w).filter(k => k !== 'hash' && w[k] != null).sort().map(k => k + '=' + w[k]).join('\n');
  const secret = await crypto.subtle.digest('SHA-256', enc.encode(bot));
  if (!eqHex(hex(await hmac(secret, dcs)), hash)) return null;
  if (Date.now() / 1000 - Number(w.auth_date || 0) > 86400) return null;
  return w;
}
async function customToken(env, uid, claims) {
  const pem = env.SA_KEY.replace(/\\n/g, '\n').replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const der = Uint8Array.from(atob(pem), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const body = b64u(JSON.stringify({ iss: env.SA_EMAIL, sub: env.SA_EMAIL, aud: 'https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit', iat: now, exp: now + 3600, uid, claims }));
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, enc.encode(head + '.' + body));
  return head + '.' + body + '.' + b64u(sig);
}

/* ---------- Telegram'ni mavjud hisobga bog'lash ---------- */
const PROJ = env => env.PROJECT_ID || (env.SA_EMAIL.split('@')[1] || '').split('.')[0];
async function saKey(env) {
  const pem = env.SA_KEY.replace(/\\n/g, '\n').replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  return crypto.subtle.importKey('pkcs8', Uint8Array.from(atob(pem), c => c.charCodeAt(0)), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
}
let AT = null;
async function accessToken(env) { /* Firestore REST uchun service account tokeni */
  if (AT && AT.exp > Date.now() + 60000) return AT.t;
  const now = Math.floor(Date.now() / 1000), head = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const body = b64u(JSON.stringify({ iss: env.SA_EMAIL, scope: 'https://www.googleapis.com/auth/datastore', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', await saKey(env), enc.encode(head + '.' + body));
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + head + '.' + body + '.' + b64u(sig) });
  const j = await r.json(); if (!j.access_token) throw new Error('token');
  AT = { t: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 }; return AT.t;
}
const docUrl = (env, path) => 'https://firestore.googleapis.com/v1/projects/' + PROJ(env) + '/databases/(default)/documents/' + path;
async function linkedUid(env, tgId) {
  const r = await fetch(docUrl(env, 'tglink/' + tgId), { headers: { Authorization: 'Bearer ' + await accessToken(env) } });
  if (!r.ok) return null; const j = await r.json(); return (j.fields && j.fields.uid && j.fields.uid.stringValue) || null;
}
async function saveLink(env, tgId, uid) {
  const r = await fetch(docUrl(env, 'tglink/' + tgId), { method: 'PATCH', headers: { Authorization: 'Bearer ' + await accessToken(env), 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: { uid: { stringValue: uid }, at: { timestampValue: new Date().toISOString() } } }) });
  if (!r.ok) throw new Error('saqlanmadi ' + r.status);
}
let JWKS = null;
async function verifyIdToken(env, tok) { /* Firebase ID tokenini Google kalitlari bilan tekshirish */
  const [h, b, sg] = String(tok || '').split('.'); if (!sg) return null;
  const dec = x => JSON.parse(atob(x.replace(/-/g, '+').replace(/_/g, '/')));
  const head = dec(h), body = dec(b), now = Date.now() / 1000, pid = PROJ(env);
  if (head.alg !== 'RS256' || body.aud !== pid || body.iss !== 'https://securetoken.google.com/' + pid || body.exp < now || body.iat > now + 300 || !body.sub) return null;
  if (!JWKS || JWKS.exp < Date.now()) { const r = await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'); JWKS = { keys: (await r.json()).keys, exp: Date.now() + 3600000 }; }
  const jwk = JWKS.keys.find(k => k.kid === head.kid); if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const sig = Uint8Array.from(atob(sg.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  return (await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, sig, enc.encode(h + '.' + b))) ? body.sub : null;
}

/* ---------- Telegram bot: /start menyusi, buyruqlar, doimiy tugmalar ---------- */
const SITE = 'https://quvonchbek99.github.io/avtotest20/';
const APP = SITE + 'app/', KURS = SITE + 'kurs/';
const wa = (text, url) => ({ text, web_app: { url } });
async function secretOf(env) { return hex(await crypto.subtle.digest('SHA-256', enc.encode('avtotest20:' + env.BOT_TOKEN))).slice(0, 48); }
async function tg(env, method, body) { const r = await fetch('https://api.telegram.org/bot' + env.BOT_TOKEN + '/' + method, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); return r.json(); }
const MENU = { inline_keyboard: [
  [wa('🚗 Kursni boshlash', KURS), wa('🏠 Mening sahifam', APP)],
  [wa('✅ Testlar', KURS + '#/testlar'), wa('🎫 Biletlar', KURS + '#/bilet')],
  [wa('📝 Imtihon (20 savol)', KURS + '#/imtihon'), wa('📊 Natijalarim', KURS + '#/natijalar')],
  [wa('🎥 Jonli dars', APP + '#/jonli'), wa('📋 Uy vazifa', APP + '#/uyvazifa')],
  [wa('👤 Profil', APP + '#/profil'), { text: '❓ Yordam', callback_data: 'yordam' }]
] };
const KEYS = { keyboard: [[{ text: '📚 Kurs' }, { text: '✅ Testlar' }], [{ text: '🎥 Jonli dars' }, { text: '📊 Natijalarim' }], [{ text: '🏠 Menyu' }, { text: '❓ Yordam' }]], resize_keyboard: true, is_persistent: true, input_field_placeholder: 'Boʻlimni tanlang…' };
const HELP = '<b>❓ Yordam</b>\n\n<b>1.</b> «🚗 Kursni boshlash» — 31 mavzu: video dars, slayd va mavzu testi.\n<b>2.</b> «✅ Testlar» va «🎫 Biletlar» — YHQ 2026 savollari boʻyicha mashq.\n<b>3.</b> «📝 Imtihon» — haqiqiy imtihondek 20 savol, 3 ta xato bilan yiqilasiz.\n<b>4.</b> «🎥 Jonli dars» — ustoz bergan 6 harfli kod bilan darsga qoʻshilasiz.\n<b>5.</b> Hisob: ilovada «Telegram orqali kirish» — bitta bosish bilan.\n\nUstozingiz guruh kodini bergan boʻlsa: «👤 Profil» → «Guruhga qoʻshilish».';
function one(text, btn) { return { text, parse_mode: 'HTML', reply_markup: { inline_keyboard: [[btn]] } }; }
async function onUpdate(env, u) {
  if (u.callback_query) { const q = u.callback_query; await tg(env, 'answerCallbackQuery', { callback_query_id: q.id }); if (q.data === 'yordam') await tg(env, 'sendMessage', { chat_id: q.message.chat.id, text: HELP, parse_mode: 'HTML', reply_markup: MENU }); return; }
  const m = u.message; if (!m || !m.chat || m.chat.type !== 'private') return;
  const t = (m.text || '').trim(), id = m.chat.id, name = (m.from && m.from.first_name) || '';
  if (/^\/start|^🏠|^\/menu/i.test(t)) {
    const kod = (t.split(' ')[1] || '').toUpperCase();
    if (/^[A-Z0-9]{4,8}$/.test(kod)) await tg(env, 'sendMessage', Object.assign({ chat_id: id }, one('🔑 Guruh kodi: <b>' + kod + '</b>\nQoʻshilish uchun tugmani bosing.', wa('➕ Guruhga qoʻshilish', APP + '#/kod/' + kod))));
    await tg(env, 'sendPhoto', { chat_id: id, photo: SITE + 'dars/yol.jpg', caption: '👋 Assalomu alaykum' + (name ? ', <b>' + name.replace(/[<>&]/g, '') + '</b>' : '') + '!\n\n🚦 <b>avtotest20 — YHQ 2026 kursi</b>\nHaydovchilik guvohnomasiga tayyorlanish bitta joyda:\n\n📚 31 mavzu — video dars va slaydlar\n✅ Testlar, biletlar va imtihon\n🎥 Ustoz bilan jonli dars\n📊 Natijalaringiz va xatolaringiz tahlili\n\nPastdagi menyudan boʻlimni tanlang 👇', parse_mode: 'HTML', reply_markup: MENU });
    await tg(env, 'sendMessage', { chat_id: id, text: 'Pastdagi tugmalar doim shu yerda turadi ⌨️', reply_markup: KEYS });
    return;
  }
  const map = [[/^📚|^\/kurs/i, '📚 <b>Kurs</b> — 31 mavzu: video, slayd va mavzu testlari.', wa('📚 Kursni ochish', KURS)],
    [/^✅|^\/test/i, '✅ <b>Testlar</b> — mavzu boʻyicha, bilet va imtihon rejimi.', wa('✅ Testlarni ochish', KURS + '#/testlar')],
    [/^🎥|^\/jonli/i, '🎥 <b>Jonli dars</b> — ustoz kodini kiriting va darsga qoʻshiling.', wa('🎥 Jonli darsga kirish', APP + '#/jonli')],
    [/^📊|^\/natija/i, '📊 <b>Natijalarim</b> — testlar tarixi va xatolar tahlili.', wa('📊 Natijalarni koʻrish', KURS + '#/natijalar')]];
  for (const [re, txt, btn] of map) if (re.test(t)) return tg(env, 'sendMessage', Object.assign({ chat_id: id }, one(txt, btn)));
  if (/^❓|^\/yordam|^\/help/i.test(t)) return tg(env, 'sendMessage', { chat_id: id, text: HELP, parse_mode: 'HTML', reply_markup: MENU });
  return tg(env, 'sendMessage', { chat_id: id, text: 'Quyidagi menyudan tanlang 👇', reply_markup: MENU });
}
async function setup(env, origin) {
  const sec = await secretOf(env), out = {};
  out.webhook = await tg(env, 'setWebhook', { url: origin + '/bot', secret_token: sec, allowed_updates: ['message', 'callback_query'], drop_pending_updates: true });
  out.commands = await tg(env, 'setMyCommands', { commands: [{ command: 'start', description: 'Bosh menyu' }, { command: 'kurs', description: '31 mavzu: video va slaydlar' }, { command: 'test', description: 'Testlar, biletlar, imtihon' }, { command: 'jonli', description: 'Jonli darsga kirish' }, { command: 'natija', description: 'Natijalarim' }, { command: 'yordam', description: 'Yordam' }] });
  out.menu = await tg(env, 'setChatMenuButton', { menu_button: { type: 'web_app', text: 'Ochish', web_app: { url: APP } } });
  out.desc = await tg(env, 'setMyShortDescription', { short_description: 'YHQ 2026: 31 mavzu, video darslar, testlar, biletlar, imtihon va jonli dars.' });
  return out;
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '', allow = (env.ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    const ok = allow.includes(origin), cors = { 'Access-Control-Allow-Origin': ok ? origin : allow[0] || '', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' };
    const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', ...cors } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const url = new URL(req.url);
    if (url.pathname === '/' && req.method === 'GET') return json({ ok: true, service: 'avtotest20 tg-kirish' });
    if (url.pathname === '/bot' && req.method === 'POST') { if (!env.BOT_TOKEN || req.headers.get('X-Telegram-Bot-Api-Secret-Token') !== await secretOf(env)) return new Response('no', { status: 403 }); try { await onUpdate(env, await req.json()); } catch (e) {} return new Response('ok'); }
    if (url.pathname === '/setup' && req.method === 'GET') { if (!env.BOT_TOKEN) return json({ error: 'server sozlanmagan' }, 500); return json(await setup(env, url.origin)); }
    if (url.pathname === '/ice' && req.method === 'POST') { /* jonli dars: vaqtinchalik (6 soat) TURN paroli */
      if (!ok) return json({ error: 'ruxsat yoʻq' }, 403);
      if (!env.TURN_ID || !env.TURN_KEY) return json({ error: 'TURN sozlanmagan' }, 503);
      const r = await fetch('https://rtc.live.cloudflare.com/v1/turn/keys/' + env.TURN_ID + '/credentials/generate-ice-servers', { method: 'POST', headers: { Authorization: 'Bearer ' + env.TURN_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ ttl: 21600 }) });
      if (!r.ok) return json({ error: 'TURN javob bermadi' }, 502);
      return json({ iceServers: (await r.json()).iceServers });
    }
    if (url.pathname === '/link' && req.method === 'POST') {
      if (!ok) return json({ error: 'ruxsat yoʻq' }, 403);
      if (!env.BOT_TOKEN || !env.SA_EMAIL || !env.SA_KEY) return json({ error: 'server sozlanmagan' }, 500);
      let d; try { d = await req.json(); } catch { return json({ error: 'notoʻgʻri soʻrov' }, 400); }
      const uid = await verifyIdToken(env, d.idToken).catch(() => null);
      if (!uid) return json({ error: 'Hisobga qayta kiring' }, 401);
      if (/^tg\d+$/.test(uid)) return json({ error: 'Bu hisob allaqachon Telegram hisobi' }, 400);
      const u = d.initData ? await checkWebApp(String(d.initData).slice(0, 4096), env.BOT_TOKEN) : await checkWidget(d.widget, env.BOT_TOKEN);
      if (!u || !u.id) return json({ error: 'Telegram imzosi tasdiqlanmadi' }, 401);
      try { await saveLink(env, String(u.id), uid); } catch (e) { return json({ error: 'Saqlab boʻlmadi' }, 500); }
      return json({ ok: true });
    }
    if (url.pathname !== '/tg' || req.method !== 'POST') return json({ error: 'topilmadi' }, 404);
    if (!ok) return json({ error: 'ruxsat yoʻq' }, 403);
    if (!env.BOT_TOKEN || !env.SA_EMAIL || !env.SA_KEY) return json({ error: 'server sozlanmagan' }, 500);
    let d; try { d = await req.json(); } catch { return json({ error: 'notoʻgʻri soʻrov' }, 400); }
    const u = d.initData ? await checkWebApp(String(d.initData).slice(0, 4096), env.BOT_TOKEN) : await checkWidget(d.widget, env.BOT_TOKEN);
    if (!u || !u.id) return json({ error: 'Telegram imzosi tasdiqlanmadi' }, 401);
    const name = [u.first_name, u.last_name].filter(Boolean).join(' ').slice(0, 40);
    const linked = await linkedUid(env, String(u.id)).catch(() => null);
    const token = await customToken(env, linked || 'tg' + u.id, { tg: Number(u.id) });
    return json({ token, name, username: u.username || '' });
  }
};
