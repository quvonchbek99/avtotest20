/* avtotest20 — Telegram orqali kirish (Cloudflare Worker, bepul).
   Telegram imzosini bot tokeni bilan tekshiradi va Firebase «custom token» beradi.
   Sozlamalar (Settings → Variables and Secrets):
     BOT_TOKEN  — @avtotest20uz_bot tokeni (Secret)
     SA_EMAIL   — Firebase service account email (…@avtotest20-8f339.iam.gserviceaccount.com)
     SA_KEY     — o'sha service account'ning private_key matni (Secret, -----BEGIN PRIVATE KEY----- bilan)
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
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '', allow = (env.ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    const ok = allow.includes(origin), cors = { 'Access-Control-Allow-Origin': ok ? origin : allow[0] || '', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' };
    const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', ...cors } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const url = new URL(req.url);
    if (url.pathname === '/' && req.method === 'GET') return json({ ok: true, service: 'avtotest20 tg-kirish' });
    if (url.pathname !== '/tg' || req.method !== 'POST') return json({ error: 'topilmadi' }, 404);
    if (!ok) return json({ error: 'ruxsat yoʻq' }, 403);
    if (!env.BOT_TOKEN || !env.SA_EMAIL || !env.SA_KEY) return json({ error: 'server sozlanmagan' }, 500);
    let d; try { d = await req.json(); } catch { return json({ error: 'notoʻgʻri soʻrov' }, 400); }
    const u = d.initData ? await checkWebApp(String(d.initData).slice(0, 4096), env.BOT_TOKEN) : await checkWidget(d.widget, env.BOT_TOKEN);
    if (!u || !u.id) return json({ error: 'Telegram imzosi tasdiqlanmadi' }, 401);
    const name = [u.first_name, u.last_name].filter(Boolean).join(' ').slice(0, 40);
    const token = await customToken(env, 'tg' + u.id, { tg: Number(u.id) });
    return json({ token, name, username: u.username || '' });
  }
};
