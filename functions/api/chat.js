// Cloudflare Pages Function: POST /api/chat
// 화면은 "누구에게 무슨 말을 했는지"만 보내고, 프롬프트는 여기서 조립한다.
// 그래서 이 주소로는 용의자 연기 말고 다른 질문을 Gemini에 보낼 수 없다.
import CASE from '../../public/case-data.js';
import { buildPrompt } from '../../public/prompt.js';

const SUS = Object.fromEntries(CASE.suspects.map(s => [s.id, s]));
const EV_IDS = new Set(CASE.evidence.map(e => e.id));
const MAX_MSG = 200;      // 플레이어 한 마디 최대 글자 수
const MAX_HISTORY = 24;   // 함께 보내는 대화 줄 수
const memory = new Map(); // KV가 없을 때 쓰는 임시 카운터 (서버 인스턴스마다 따로라 느슨함)

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

// 상태 확인용: 화면이 이걸로 "서버 AI를 쓸 수 있는지" 판단한다
export async function onRequestGet({ env }) {
  return json({ ok: !!env.GEMINI_API_KEY });
}

export async function onRequestPost({ request, env }) {
  if (!env.GEMINI_API_KEY) return json({ error: 'not_configured' }, 503);

  // 다른 사이트에서 이 주소를 가져다 쓰는 것 막기
  const origin = request.headers.get('Origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: 'forbidden' }, 403);

  // 사용량 보호
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const blocked = await overLimit(env, ip);
  if (blocked) return json({ error: 'rate_limited', scope: blocked }, 429);

  // 입력 검사
  let body;
  try { body = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const s = SUS[body?.suspect];
  if (!s) return json({ error: 'bad_suspect' }, 400);
  const presented = (Array.isArray(body.presented) ? body.presented : []).filter(id => EV_IDS.has(id)).slice(0, 10);
  const history = (Array.isArray(body.history) ? body.history : []).slice(-MAX_HISTORY).map(x => ({
    from: x?.from === 'me' ? 'me' : s.id,
    text: String(x?.text || '').slice(0, MAX_MSG),
    ev: EV_IDS.has(x?.ev) ? x.ev : null,
  }));
  const last = history[history.length - 1];
  if (!last || last.from !== 'me') return json({ error: 'no_question' }, 400);
  const turn = {};
  if (body.turn && EV_IDS.has(body.turn.ev)) {
    turn.ev = body.turn.ev;
    turn.newCrack = !!body.turn.newCrack && s.breakers.includes(turn.ev);
  }
  const cracked = !!body.cracked && presented.some(id => s.breakers.includes(id));

  const prompt = buildPrompt(CASE, s, { presented, cracked, history }, turn);

  // Gemini 호출
  const model = env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  let r;
  try {
    r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.9, maxOutputTokens: 400 },
      }),
    });
  } catch (e) {
    return json({ error: 'upstream_unreachable' }, 502);
  }
  if (r.status === 429) return json({ error: 'rate_limited', scope: 'gemini' }, 429);
  if (!r.ok) return json({ error: 'upstream', status: r.status }, 502);
  const data = await r.json();
  const text = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim().slice(0, 600);
  if (!text) return json({ error: 'empty' }, 502);
  return json({ text });
}

// IP당 시간·하루 한도, 사이트 전체 하루 한도. 숫자는 wrangler.toml의 [vars]에서 바꾼다.
async function overLimit(env, ip) {
  const perHour = +env.RL_PER_HOUR || 60;
  const perDay = +env.RL_PER_DAY || 200;
  const globalDay = +env.RL_GLOBAL_DAY || 2000;
  const now = new Date();
  const day = now.toISOString().slice(0, 10);
  const hour = day + 'T' + String(now.getUTCHours()).padStart(2, '0');
  const keys = [
    [`h:${ip}:${hour}`, perHour, 3700, 'hour'],
    [`d:${ip}:${day}`, perDay, 90000, 'day'],
    [`g:${day}`, globalDay, 90000, 'global'],
  ];
  const counts = [];
  for (const [k] of keys) counts.push(await get(env, k));
  for (let i = 0; i < keys.length; i++) if (counts[i] >= keys[i][1]) return keys[i][3];
  for (let i = 0; i < keys.length; i++) await put(env, keys[i][0], counts[i] + 1, keys[i][2]);
  return null;
}
async function get(env, k) {
  if (env.RL) return +(await env.RL.get(k)) || 0;
  const m = memory.get(k);
  return m && m.exp > Date.now() ? m.n : 0;
}
async function put(env, k, n, ttl) {
  if (env.RL) return env.RL.put(k, String(n), { expirationTtl: ttl });
  memory.set(k, { n, exp: Date.now() + ttl * 1000 });
}
