// ============================================================================
// lingo-ai — CS 현장 언어 부스터(/lingo/)의 AI 창구 (v213)
//
// 길 셋(POST ?op=…) — 전부 대시보드 로그인(allowed_users)이 필요하다:
//   chat     AI 가 고객사 쪽 사람 역할로 대화하고, 학습자의 직전 말을 고쳐 준다(힌트 포함)
//   say      한국어로 하고 싶은 말을 현장 말투의 대상 언어로(공손·보통 두 벌 + 핵심 낱말)
//   correct  영어·일본어·중국어 메일·보고서 교정(바뀐 곳과 이유를 한국어로)
//
// ⚠ 회사 자료를 보내지 않는다 — 사람이 친 문장만 간다. 기록(lingo_ai_log)에는 «누가·언제·무엇을»만 남기고 문장은 안 남긴다.
// ⚠ 하루 상한(사람당 DAY_MAX) — 열쇠가 공용(ANTHROPIC_API_KEY · kakao-bot 과 같은 계정)이라 한 사람이 다 쓰지 않게 한다.
// 배포: verify_jwt false(아래 webUser 가 토큰을 직접 확인한다 — kakao-bot·notify-send 와 같은 꼴).
// ============================================================================
import { createClient } from "jsr:@supabase/supabase-js@2";
import Anthropic from "npm:@anthropic-ai/sdk@1.17.0";

const MODEL = "claude-opus-5-5";
const DAY_MAX = 300;
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "content-type": "application/json; charset=utf-8" } });

const LANG: Record<string, string> = {
  zh: "Taiwan Mandarin written in Traditional Chinese characters, using vocabulary common in Taiwan's semiconductor fabs (e.g. 保養, 停機, 幫浦, 感測器, 保固). Romanization = Hanyu Pinyin with tone marks.",
  en: "English as used between engineers at semiconductor fabs. Romanization = empty string.",
  ja: "Japanese as used at Japanese semiconductor fabs, polite business register (です・ます). Romanization = Hepburn romaji.",
};

async function webUser(req: Request, svc: any): Promise<string | null> {
  const auth = req.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  try {
    const r = await fetch(`${Deno.env.get("SUPABASE_URL")}/auth/v1/user`, { headers: { Authorization: auth, apikey: Deno.env.get("SUPABASE_ANON_KEY")! } });
    if (!r.ok) return null;
    const u = await r.json();
    const email = String(u?.email || "").trim().toLowerCase();
    if (!email) return null;
    const { data } = await svc.from("allowed_users").select("email").eq("email", email).maybeSingle();
    return data ? email : null;
  } catch { return null; }
}

/* ---------- 출력 모양(구조화 출력) — 화면이 이 모양만 읽는다 ---------- */
const LINE = {
  type: "object", additionalProperties: false, required: ["text", "roman", "ko"],
  properties: { text: { type: "string" }, roman: { type: "string" }, ko: { type: "string" } },
};
const SCHEMA: Record<string, any> = {
  chat: {
    type: "object", additionalProperties: false, required: ["reply", "feedback", "hint", "end"],
    properties: {
      reply: LINE,
      feedback: {
        type: "object", additionalProperties: false, required: ["has", "better", "roman", "explain_ko", "score"],
        properties: { has: { type: "boolean" }, better: { type: "string" }, roman: { type: "string" }, explain_ko: { type: "string" }, score: { type: "integer" } },
      },
      hint: LINE,
      end: { type: "boolean" },
    },
  },
  say: {
    type: "object", additionalProperties: false, required: ["polite", "plain", "words", "note_ko"],
    properties: {
      polite: LINE, plain: LINE,
      words: { type: "array", items: { type: "object", additionalProperties: false, required: ["w", "roman", "ko"], properties: { w: { type: "string" }, roman: { type: "string" }, ko: { type: "string" } } } },
      note_ko: { type: "string" },
    },
  },
  correct: {
    type: "object", additionalProperties: false, required: ["corrected", "changes", "summary_ko"],
    properties: {
      corrected: { type: "string" },
      changes: { type: "array", items: { type: "object", additionalProperties: false, required: ["before", "after", "why_ko"], properties: { before: { type: "string" }, after: { type: "string" }, why_ko: { type: "string" } } } },
      summary_ko: { type: "string" },
    },
  },
};

const clip = (s: unknown, n: number) => String(s ?? "").slice(0, n);

function prompt(op: string, b: any): { system: string; user: string } {
  const lang = LANG[b.lang] ? b.lang : "zh";
  const L = LANG[lang];
  const common = `The learner is a Korean field service engineer for exhaust gas scrubbers (abatement equipment) at semiconductor fabs. Target language: ${L} All explanations for the learner (fields ending in _ko, and every "ko" field) must be in natural Korean. Never invent customer names, equipment serial numbers or prices.`;
  if (op === "chat") {
    const sc = clip(b.scenario, 600);
    const hist = (Array.isArray(b.history) ? b.history : []).slice(-12)
      .map((m: any) => `${m.who === "me" ? "LEARNER" : "YOU"}: ${clip(m.text, 400)}`).join("\n");
    return {
      system: `${common}
You are role-playing the OTHER person in this workplace situation: ${sc}
Rules:
- "reply": your next line, in the target language, 1-2 short natural sentences, realistic for a busy fab. Stay in role. Keep vocabulary at a practical workplace level.
- "feedback": judge only the LEARNER's most recent line. If there is no learner line yet, set has=false and leave other fields empty with score 0. Otherwise has=true, "better" = the most natural way to say what they meant (unchanged if already natural), "explain_ko" = 1-3 short Korean sentences on what to fix and why (word choice, politeness, grammar), "score" = 0-100 for how clearly and naturally it would be understood.
- "hint": one good line the learner could say next, with romanization and Korean meaning.
- "end": true only when the situation is naturally resolved.`,
      user: hist ? `Conversation so far:\n${hist}` : "Start the conversation with your first line.",
    };
  }
  if (op === "say") {
    return {
      system: `${common}
The learner writes in Korean what they want to say on site. Give "polite" (polite, safe with customers) and "plain" (natural among colleagues) versions in the target language with romanization and a Korean back-translation in "ko". "words": 2-5 key words/phrases from the polite version with romanization and Korean meaning. "note_ko": one short Korean tip (cultural or usage) or empty string.`,
      user: clip(b.ko, 600),
    };
  }
  return {
    system: `${common}
Correct the learner's ${b.kind === "report" ? "service report text" : "email"} written in the target language. Keep the meaning and facts exactly; fix grammar, word choice and business tone. "corrected" = the full corrected text. "changes" = the most important edits (max 8) with a short Korean reason each. "summary_ko" = one or two Korean sentences on the overall level and the main habit to fix.`,
    user: clip(b.text, 6000),
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const op = new URL(req.url).searchParams.get("op") || "";
  if (!SCHEMA[op]) return json({ error: "bad_op" }, 400);
  const svc = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const email = await webUser(req, svc);
  if (!email) return json({ error: "unauthorized" }, 401);
  const b = await req.json().catch(() => ({} as any));
  if (op === "say" && !String(b.ko || "").trim()) return json({ error: "empty" }, 400);
  if (op === "correct" && !String(b.text || "").trim()) return json({ error: "empty" }, 400);

  const since = new Date(Date.now() - 864e5).toISOString();
  const { count } = await svc.from("lingo_ai_log").select("id", { count: "exact", head: true }).eq("email", email).gte("at", since);
  if ((count ?? 0) >= DAY_MAX) return json({ error: "day_limit", limit: DAY_MAX }, 429);

  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return json({ error: "no_key" }, 500);
  const client = new Anthropic({ apiKey });
  const p = prompt(op, b);
  const log = (ok: boolean) => svc.from("lingo_ai_log").insert({ email, op, lang: String(b.lang || "").slice(0, 4), ok });
  try {
    const r = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA[op] } },
      system: p.system,
      messages: [{ role: "user", content: p.user }],
    } as any);
    if (r.stop_reason === "refusal") { await log(false); return json({ error: "refusal" }, 422); }
    const txt = r.content.filter((c: any) => c.type === "text").map((c: any) => c.text).join("");
    const out = JSON.parse(txt);
    await log(true);
    return json({ ok: true, out });
  } catch (e) {
    await log(false);
    if (e instanceof Anthropic.RateLimitError) return json({ error: "busy" }, 429);
    if (e instanceof Anthropic.BadRequestError) {
      const credit = /credit balance/i.test(String(e.message));
      console.log("lingo-ai bad request", String(e.message).slice(0, 300));
      return json({ error: credit ? "credit" : "bad_request" }, 502);
    }
    if (e instanceof Anthropic.APIError) { console.log("lingo-ai api", e.status, String(e.message).slice(0, 300)); return json({ error: "api" }, 502); }
    console.log("lingo-ai", String((e as any)?.message || e).slice(0, 300));
    return json({ error: "server" }, 500);
  }
});
