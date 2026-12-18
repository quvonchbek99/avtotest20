// Kuvonch Dars — kirish serveri (Cloudflare Worker).
// Sozlamalar (Settings → Variables and Secrets): LIVEKIT_URL (wss://...), LIVEKIT_KEY, LIVEKIT_SECRET, HOST_PASS, ORIGINS (https://quvonchbek99.github.io,https://texnikum1son.uz)
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const enc = new TextEncoder();
async function jwt(env, claims, ttl) {
  const now = Math.floor(Date.now() / 1000);
  const body = b64(enc.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))) + '.' + b64(enc.encode(JSON.stringify({ iss: env.LIVEKIT_KEY, nbf: now - 10, exp: now + ttl, ...claims })));
  const key = await crypto.subtle.importKey('raw', enc.encode(env.LIVEKIT_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return body + '.' + b64(await crypto.subtle.sign('HMAC', key, enc.encode(body)));
}
async function same(a, b) { // vaqt bo'yicha sizib chiqmaydigan solishtirish
  const [x, y] = (await Promise.all([a, b].map(s => crypto.subtle.digest('SHA-256', enc.encode(String(s)))))).map(h => new Uint8Array(h));
  let d = 0; for (let i = 0; i < 32; i++) d |= x[i] ^ y[i]; return d === 0;
}
async function admin(env, method, room, body) {
  const token = await jwt(env, { video: { room, roomAdmin: true } }, 60);
  return fetch(env.LIVEKIT_URL.replace(/^ws/, 'http').replace(/\/$/, '') + '/twirp/livekit.RoomService/' + method, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify(body) });
}
export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin') || '', okO = (env.ORIGINS || '').split(',').map(s => s.trim()).includes(origin);
    const H = { 'content-type': 'application/json', vary: 'Origin', ...(okO ? { 'access-control-allow-origin': origin, 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'POST' } : {}) };
    const out = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: H });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    if (!okO) return out({ error: 'Bu saytga ruxsat berilmagan' }, 403);
    if (req.method !== 'POST') return out({ error: 'POST kerak' }, 405);
    if (!env.HOST_PASS || !env.LIVEKIT_SECRET || !env.LIVEKIT_KEY || !env.LIVEKIT_URL) return out({ error: 'Server sozlanmagan' }, 500);
    let b; try { b = await req.json(); } catch { return out({ error: 'Noto‘g‘ri so‘rov' }, 400); }
    const room = String(b.room || ''); if (!/^[A-Z]{6}$/.test(room)) return out({ error: 'Kod 6 ta lotin harfidan iborat' }, 400);
    const isHost = b.host != null; if (isHost && !(await same(b.host, env.HOST_PASS))) return out({ error: 'Ustoz paroli noto‘g‘ri' }, 403);
    const path = new URL(req.url).pathname;
    if (path === '/kick') { if (!isHost) return out({ error: 'Ruxsat yo‘q' }, 403); const r = await admin(env, 'RemoveParticipant', room, { room, identity: String(b.id || '') }); return out({ ok: r.ok }, r.ok ? 200 : 502); }
    if (path !== '/token') return out({ error: 'Topilmadi' }, 404);
    const name = String(b.name || '').trim().slice(0, 40); if (!name) return out({ error: 'Ismingizni yozing' }, 400);
    if (!isHost) { const r = await admin(env, 'GetParticipant', room, { room, identity: 'host' }); if (r.status === 404) return out({ error: 'Bunday xona topilmadi. Kodni tekshiring yoki ustoz darsni boshlashini kuting.' }, 404); if (!r.ok) return out({ error: 'Media-server javob bermadi' }, 502); }
    const id = isHost ? 'host' : 's_' + crypto.randomUUID().replace(/-/g, '').slice(0, 12);
    const token = await jwt(env, { sub: id, name, video: { room, roomJoin: true, canPublish: true, canSubscribe: true, canPublishData: true } }, 6 * 3600);
    return out({ url: env.LIVEKIT_URL, token, id });
  }
};
