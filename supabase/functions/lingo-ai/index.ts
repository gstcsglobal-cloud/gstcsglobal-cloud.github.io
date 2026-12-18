// ============================================================================
// lingo-ai — CS 현장 언어 부스터(/lingo/)의 AI 창구 (v213 · v214 발음·OPIc)
//
// 길 다섯(POST ?op=…) — 로그인한 사람(대시보드 allowed_users) 또는 «로그인 없는» 단독 앱(v215):
//   chat     AI 가 고객사 쪽 사람 역할로 대화하고, 학습자의 직전 말을 고쳐 준다(힌트 포함)
//   say      한국어로 하고 싶은 말을 현장 말투의 대상 언어로(공손·보통 두 벌 + 핵심 낱말)
//   correct  영어·일본어·중국어 메일·보고서 교정(바뀐 곳과 이유를 한국어로)
//   pron     한 문장의 발음 풀이(한글 발음 · 끊어 읽기 · 주의할 소리)            — v214
//   opic     OPIc 연습 답변(받아 적은 글 + 걸린 시간)의 예상 등급 · 교정 · 모범 답안 — v214
//            ⚠ 글로 받아 적은 답만 본다 — 발음·억양은 판단할 수 없다(화면과 결과에 그렇게 적는다)
//
// ⚠ 회사 자료를 보내지 않는다 — 사람이 친 문장만 간다. 기록(lingo_ai_log)에는 «누가·언제·무엇을»만 남기고 문장은 안 남긴다.
// ⚠ 하루 상한은 «횟수»가 아니라 «비용»이다(v216 사용자 확정 — 전체 하루 DAY_USD 달러 · 한국 시각 자정에 새로 센다).
//   호출마다 응답의 usage(입력·출력 토큰 — 생각 토큰은 출력에 든다)로 값을 계산해 lingo_ai_log.cost 에 남기고,
//   부르기 «전에» 오늘 합(lingo_ai_spent)을 본다. 동시에 들어온 호출이 있으면 한두 건(몇 센트) 넘을 수 있다.
//   열쇠가 공용(ANTHROPIC_API_KEY · kakao-bot 과 같은 계정)이라 이 상한이 언어 앱 몫을 묶는 유일한 장치다.
//   Origin 은 허용 주소(ANON_ORIGINS)만 받는다 — 브라우저 밖에서는 꾸밀 수 있으므로 진짜 울타리는 «전체 하루 상한»이다(요금 상한).
// 배포: verify_jwt false(아래 webUser 가 토큰을 직접 확인한다 — kakao-bot·notify-send 와 같은 꼴).
// ============================================================================
import { createClient } from "jsr:@supabase/supabase-js@2";
import Anthropic from "npm:@anthropic-ai/sdk@1.17.0";

const MODEL = "claude-sonnet-5-5";
const DAY_USD = 5;           // 전체 하루 요금 상한(달러 · 로그인 앱 + 단독 앱 합)
// 100만 토큰당 달러 [입력, 출력, 캐시 읽기]. 거절 대체(fallbacks)로 다른 모델이 답했으면 그 모델 값으로 센다.
// 표에 없는 모델은 비싼 쪽(Opus 값)으로 센다 — 적게 세면 상한이 새기 때문이다.
const PRICE: Record<string, [number, number, number]> = {
  "claude-sonnet-5-5": [2, 10, 0.10],
  "claude-sonnet-5": [2, 10, 0.20],
  "claude-opus-5-5": [4, 20, 0.20],
};
function costOf(r: any): number {
  const u = r?.usage || {};
  const p = PRICE[String(r?.model || "")] || PRICE["claude-opus-5-5"];
  const cw = (u.cache_creation_input_tokens || 0) * p[0] * 1.25;
  return ((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1] + (u.cache_read_input_tokens || 0) * p[2] + cw) / 1e6;
}
// 한국 시각 오늘 0시(UTC 로 찍은 ISO)
function kstDayStart(): string {
  const k = new Date(Date.now() + 9 * 36e5);
  return new Date(Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate()) - 9 * 36e5).toISOString();
}
const ANON_ORIGINS = ["https://gstcsglobal-cloud.github.io"];
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-lingo-app",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "content-type": "application/json; charset=utf-8" } });

const LANG: Record<string, string> = {
  zh: "Taiwan Mandarin written in Traditional Chinese characters with Taiwan vocabulary (for work topics use Taiwan fab terms such as 保養, 停機, 幫浦, 感測器, 保固). Romanization = Hanyu Pinyin with tone marks.",
  /* v220 — 본토 보통화(간체). 대만 낱말이 섞이면 본토 현장에서 어색하므로 본토 말을 못박는다 */
  zs: "Mainland China Mandarin (Putonghua) written in Simplified Chinese characters with mainland vocabulary - never Traditional characters and never Taiwan-only words (for work topics use mainland fab terms such as 维护/保养, 停机, 泵, 传感器, 保修, 报警, 邮件). Romanization = Hanyu Pinyin with tone marks, using mainland standard readings.",
  en: "Natural spoken English (for work topics, as used between engineers at semiconductor fabs). Romanization = empty string.",
  ja: "Natural Japanese in the polite です・ます register (for work topics, as used at Japanese semiconductor fabs). Romanization = Hepburn romaji with macrons for long vowels.",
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

/* 로그인 없는 단독 앱 — 열쇠는 «IP 의 해시»(IP 자체는 남기지 않는다) */
async function anonKey(req: Request): Promise<string | null> {
  if (req.headers.get("x-lingo-app") !== "standalone") return null;
  const origin = req.headers.get("origin") || "";
  if (!ANON_ORIGINS.includes(origin)) return null;
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("cf-connecting-ip") || "0";
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("lingo|" + ip));
  return "anon:" + Array.from(new Uint8Array(h)).slice(0, 8).map((x) => x.toString(16).padStart(2, "0")).join("");
}

/* ---------- 출력 모양(구조화 출력) — 화면이 이 모양만 읽는다 ---------- */
const LINE = {
  type: "object", additionalProperties: false, required: ["text", "roman", "ko"],
  properties: { text: { type: "string" }, roman: { type: "string" }, ko: { type: "string" } },
};
const LEVELS = ["NL", "NM", "NH", "IL", "IM1", "IM2", "IM3", "IH", "AL"];
const SCHEMA: Record<string, any> = {
  pron: {
    type: "object", additionalProperties: false, required: ["hangul", "parts", "tips_ko"],
    properties: {
      hangul: { type: "string" },
      parts: { type: "array", items: { type: "object", additionalProperties: false, required: ["seg", "hangul", "tip_ko"], properties: { seg: { type: "string" }, hangul: { type: "string" }, tip_ko: { type: "string" } } } },
      tips_ko: { type: "array", items: { type: "string" } },
    },
  },
  opic: {
    type: "object", additionalProperties: false, required: ["level", "level_ko", "scores", "good_ko", "fixes", "model", "phrases", "next_ko"],
    properties: {
      level: { type: "string", enum: LEVELS },
      level_ko: { type: "string" },
      scores: { type: "object", additionalProperties: false, required: ["task", "grammar", "vocab", "structure", "length"],
        properties: { task: { type: "integer" }, grammar: { type: "integer" }, vocab: { type: "integer" }, structure: { type: "integer" }, length: { type: "integer" } } },
      good_ko: { type: "array", items: { type: "string" } },
      fixes: { type: "array", items: { type: "object", additionalProperties: false, required: ["before", "after", "why_ko"], properties: { before: { type: "string" }, after: { type: "string" }, why_ko: { type: "string" } } } },
      model: LINE,
      phrases: { type: "array", items: { type: "object", additionalProperties: false, required: ["w", "roman", "ko"], properties: { w: { type: "string" }, roman: { type: "string" }, ko: { type: "string" } } } },
      next_ko: { type: "string" },
    },
  },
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
You are role-playing the OTHER person in this situation: ${sc}
Rules:
- "reply": your next line, in the target language, 1-2 short natural sentences, realistic for this situation. Stay in role. Keep vocabulary practical and natural for everyday speech.
- "feedback": judge only the LEARNER's most recent line. If there is no learner line yet, set has=false and leave other fields empty with score 0. Otherwise has=true, "better" = the most natural way to say what they meant (unchanged if already natural), "explain_ko" = 1-3 short Korean sentences on what to fix and why (word choice, politeness, grammar), "score" = 0-100 for how clearly and naturally it would be understood.
- "hint": one good line the learner could say next, with romanization and Korean meaning.
- "end": true only when the situation is naturally resolved.`,
      user: hist ? `Conversation so far:\n${hist}` : "Start the conversation with your first line.",
    };
  }
  if (op === "pron") {
    return {
      system: `${common}
Explain how to pronounce the given sentence for a Korean speaker. "hangul" = the whole sentence written as close Korean-Hangul pronunciation (for Chinese add the tone number after each syllable, e.g. 닌2 하오3; for English wrap the stressed syllable of each content word in «», e.g. 리«플레»이스). "parts" = the sentence split into natural chunks (words or short phrases, max 8) with Hangul pronunciation and a short Korean tip (tone, stress, linking, long vowel, small っ, retroflex, etc.; empty string if nothing special). "tips_ko" = 1-3 short Korean tips for the hardest sounds in this sentence. Be accurate to real pronunciation, not spelling.`,
      user: clip(b.text, 400),
    };
  }
  if (op === "opic") {
    const lv = LEVELS.includes(b.target) ? b.target : "IH";
    const sec = Math.max(0, Math.min(600, Number(b.seconds) || 0));
    return {
      system: `${common}
You are an experienced rater for the OPIc (ACTFL Oral Proficiency Interview by computer) in the target language. The learner answered one practice question by speaking; you receive a speech-recognition transcript (it may contain recognition errors - do not punish obvious mis-recognitions) and the speaking time in seconds. Estimate the level from the ACTFL-based OPIc scale (NL, NM, NH, IL, IM1, IM2, IM3, IH, AL) from this single answer: task completion, sentence-level vs paragraph-level discourse, time frames (past/present/future), connectors, grammar control, vocabulary range, and length/fluency (words per minute from time). Pronunciation cannot be judged from text: never claim to. Be honest and slightly conservative.
- "level_ko": 1-2 Korean sentences on why this level.
- "scores": 0-100 each: task (answered what was asked), grammar, vocab, structure (intro-body-wrap-up, connectors), length (enough speech for the target level).
- "good_ko": 1-3 Korean bullet strengths. "fixes": up to 6 most important corrections from the transcript (before/after/Korean reason).
- "model": a natural model answer at the learner's target level ${lv}, as something a person could actually say in about ${lv === "AL" ? "90-120" : lv === "IH" ? "70-100" : "50-80"} seconds, personal and concrete, with romanization and a Korean translation.
- "phrases": 3-6 useful expressions from the model answer (with romanization and Korean meaning).
- "next_ko": one concrete Korean instruction for the next attempt.`,
      user: `Question: ${clip(b.question, 600)}\nSpeaking time: ${sec} seconds\nTranscript:\n${clip(b.answer, 5000)}`,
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
  const email = (await webUser(req, svc)) || (await anonKey(req));
  if (!email) return json({ error: "unauthorized" }, 401);
  const b = await req.json().catch(() => ({} as any));
  if (op === "say" && !String(b.ko || "").trim()) return json({ error: "empty" }, 400);
  if ((op === "correct" || op === "pron") && !String(b.text || "").trim()) return json({ error: "empty" }, 400);
  if (op === "opic" && !String(b.answer || "").trim()) return json({ error: "empty" }, 400);

  const { data: spent, error: se } = await svc.rpc("lingo_ai_spent", { p_since: kstDayStart() });
  if (se) { console.log("lingo-ai spent", se.message); return json({ error: "server" }, 500); }
  if (Number(spent || 0) >= DAY_USD) return json({ error: "budget", limit: DAY_USD }, 429);

  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return json({ error: "no_key" }, 500);
  const client = new Anthropic({ apiKey });
  const p = prompt(op, b);
  let logged = false;
  const log = (ok: boolean, r?: any) => { if (logged) return; logged = true; return svc.from("lingo_ai_log").insert({ email, op, lang: String(b.lang || "").slice(0, 4), ok, cost: r ? costOf(r) : 0 }); };
  try {
    const r = await client.beta.messages.create({
      model: MODEL,
      max_tokens: op === "opic" ? 8000 : 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA[op] } },
      system: p.system,
      messages: [{ role: "user", content: p.user }],
    } as any);
    if (r.stop_reason === "refusal") { await log(false, r); return json({ error: "refusal" }, 422); }
    const txt = r.content.filter((c: any) => c.type === "text").map((c: any) => c.text).join("");
    await log(true, r);   // 값은 파싱 «전에» 남긴다 — 응답이 깨져도 요금은 나갔다
    const out = JSON.parse(txt);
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
