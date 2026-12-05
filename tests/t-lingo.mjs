/* t-lingo — CS 현장 언어 부스터(/lingo/) (v213). 지어낸 자료만(t-leak).
   지키는 것: ① 기본 표현·용어가 세 언어 모두 빈칸 없이 있고 id 가 겹치지 않는다(학습 기록이 id 로 매어 있다)
   ② 오늘 학습 — 정답 보기 → 읽어 주기 → «알았어요»가 상자를 올리고 서버(lingo_state)에 «내 행»으로 저장한다
   ③ 말하기 점수 — 인식된 말과 정답을 견준다(같으면 100 · 빠진 글자를 칠한다) · 인식 못 하는 브라우저에서는 그렇게 말한다
   ④ AI 세 길(chat · say · correct)이 로그인 토큰을 실어 보내고, 오류는 한국어로 «무엇을 하면 되는지» 말한다
   ⑤ 「말 준비」에서 저장한 문장이 표현집 «내 표현»과 복습 카드에 들어간다 ⑥ 서버 표가 없으면 이 기기에만 저장한다고 말한다
     실행: PW_CHROMIUM=/opt/pw-browsers/chromium-1194/chrome-linux/chrome node t-lingo.mjs */
import fs from 'fs';
import path from 'path';
import http from 'http';
import vm from 'vm';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const PW = process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {};
let pass = 0, fail = 0;
const is = (c, m) => { c ? (pass++, console.log('  ✓ ' + m)) : (fail++, console.log('  ❌ ' + m)); };

console.log('[1] 기본 내용');
const box = { window: {} }; vm.runInNewContext(fs.readFileSync(ROOT + '/lingo/content.js', 'utf8'), box);
const C = box.window.LINGO;
const ids = [...C.phrases.map(p => p.id), ...C.terms.map(t => t.id)];
is(new Set(ids).size === ids.length, 'id 가 겹치지 않는다 (' + ids.length + '개)');
const need = ['ko', 'zh', 'zhp', 'en', 'ja', 'jar'];
const holes = [...C.phrases, ...C.terms].filter(x => need.some(k => !String(x[k] || '').trim()));
is(holes.length === 0, '표현·용어 전부 세 언어 + 읽는 법이 있다' + (holes.length ? ' → ' + holes.map(x => x.id).join(',') : ''));
is(C.phrases.every(p => C.cats.some(c => c.id === p.cat)), '표현의 상황 분류가 전부 목록에 있다');
const simp = /[们这么说时间设备问题样确认联络报价单检压门过]/;
is(![...C.phrases, ...C.terms].some(x => simp.test(x.zh)), '중국어는 번체(대만) — 간체 글자가 없다');
is(C.scenarios.length >= 5 && C.scenarios.every(s => s.name && s.desc && s.role), 'AI 대화 상황 ' + C.scenarios.length + '개 (이름·설명·역할)');

const MIME = { '.js':'text/javascript', '.css':'text/css', '.html':'text/html' };
const srv = http.createServer((rq, rs) => { let u = decodeURIComponent(rq.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html';
  const f = path.join(ROOT, u); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.statusCode = 404; rs.end('nf'); return; }
  rs.setHeader('content-type', MIME[path.extname(f)] || 'application/octet-stream'); rs.end(fs.readFileSync(f)); });
await new Promise(r => srv.listen(0, r));
const BASE = 'http://127.0.0.1:' + srv.address().port;

/* 가짜 Supabase(lingo_state 한 표) · 가짜 음성 — 화면이 «무엇을 보냈나»를 기록한다 */
const FAKE = String.raw`
window.__L = window.__L || { rows: {}, calls: [], noTable: false };
window.__FDB = { from(t){ const L = window.__L; const st = { t, f: {} };
  const api = {
    select(){ return api; }, eq(k, v){ st.f[k] = v; return api; },
    async maybeSingle(){ L.calls.push({ op:'select', t, f: st.f }); if (L.noTable) return { data:null, error:{ message:'relation "lingo_state" does not exist' } };
      const r = L.rows[st.f.email]; return { data: r ? { data: r.data } : null, error: null }; },
    upsert(row){ L.calls.push({ op:'upsert', t, row }); return { select: async () => L.noTable ? { data:null, error:{ message:'no table' } } : (L.rows[row.email] = row, { data:[{ email: row.email }], error:null }) }; }
  }; return api; } };`;
const STUB = '\n;GST.USE_DB=false;GST.authOn=function(){return true;};'
  + 'GST.getSession=async function(){return {user:{email:"Eng@Test.local"}};};GST.token=async function(){return "tok";};'
  + 'GST.authGate=async function(){var o=document.getElementById("loginOverlay");if(o)o.remove();if(GST._authOk)GST._authOk();return true;};'
  + 'GST.loadMe=async function(){ if(!GST._me) GST._meApply({email:"eng@test.local",can_write:false,role:"viewer"}); return GST._me; };'
  + FAKE + ';GST._dbAuthed=async function(){return window.__FDB;};';
const VOICE = `
window.__SPOKE = []; window.__HEAR = null;
Object.defineProperty(window, 'speechSynthesis', { configurable:true, value: { speak(u){ window.__SPOKE.push({ text:u.text, lang:u.lang, rate:u.rate }); }, cancel(){}, getVoices(){ return [{ lang:'zh-TW', name:'tw' }, { lang:'en-US', name:'us' }, { lang:'ja-JP', name:'jp' }]; }, onvoiceschanged:null } });
Object.defineProperty(window, 'SpeechSynthesisUtterance', { configurable:true, writable:true, value: function(t){ this.text = t; } });
const FakeSR = function(){ const r = this;
  r.start = () => setTimeout(() => { const h = window.__HEAR; if (h == null) { r.onerror && r.onerror({ error:'no-speech' }); r.onend && r.onend(); return; }
    const res = [h.map(t => ({ transcript:t }))]; r.onresult && r.onresult({ results: res }); r.onend && r.onend(); }, 30);
  r.stop = () => {}; r.abort = () => {}; };
const SRV = window.__NOSR ? undefined : FakeSR;
Object.defineProperty(window, 'webkitSpeechRecognition', { configurable:true, writable:true, value: SRV });
Object.defineProperty(window, 'SpeechRecognition', { configurable:true, writable:true, value: SRV });`;

const AI = { calls: [], mode: 'ok' };
const OUT = {
  chat: (b) => ({ reply:{ text:'要停機多久？', roman:'Yào tíngjī duō jiǔ?', ko:'얼마나 세워야 해요?' },
    feedback: b.history.some(h => h.who === 'me') ? { has:true, better:'需要停機大約兩個小時，方便嗎？', roman:'x', explain_ko:'「關機」 대신 「停機」를 씁니다.', score:72 } : { has:false, better:'', roman:'', explain_ko:'', score:0 },
    hint:{ text:'大約兩個小時。', roman:'Dàyuē liǎng ge xiǎoshí.', ko:'약 두 시간입니다.' }, end:false }),
  say: () => ({ polite:{ text:'零件下午三點到貨。', roman:'Língjiàn xiàwǔ sān diǎn dàohuò.', ko:'부품은 오후 3시에 도착합니다.' }, plain:{ text:'零件三點到。', roman:'p', ko:'부품 3시 도착.' }, words:[{ w:'到貨', roman:'dàohuò', ko:'입고' }], note_ko:'' }),
  correct: () => ({ corrected:'Dear team,\nWe replaced the nozzle cover.', changes:[{ before:'We was replace', after:'We replaced', why_ko:'과거형' }], summary_ko:'시제를 주의하세요.' }),
};

const browser = await chromium.launch(PW);
async function mkCtx(o = {}) {
  const ctx = await browser.newContext({ viewport:{ width:420, height:900 }, locale:'ko-KR' });
  await ctx.addInitScript(([nt, nosr]) => { window.__L = { rows:{}, calls:[], noTable: nt }; if (nosr) window.__NOSR = true; }, [!!o.noTable, !!o.noSR]);
  await ctx.addInitScript(VOICE);
  await ctx.route('**gstcsglobal-cloud.github.io/**', r => { let u = new URL(r.request().url()).pathname; if (u.endsWith('/')) u += 'index.html';
    const f = path.join(ROOT, u); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.fulfill({ status:404, body:'nf' }); return; }
    r.fulfill({ status:200, contentType:MIME[path.extname(f)] || 'application/octet-stream', body:fs.readFileSync(f) }); });
  await ctx.route('**/assets/core.js*', r => r.fulfill({ status:200, contentType:'application/javascript', body: fs.readFileSync(ROOT + '/assets/core.js', 'utf8') + STUB }));
  await ctx.route('**/cdn.jsdelivr.net/**', r => r.fulfill({ status:200, contentType:'application/javascript', body:'' }));
  await ctx.route('**/functions/v1/lingo-ai**', async r => { const op = new URL(r.request().url()).searchParams.get('op'), body = JSON.parse(r.request().postData() || '{}');
    AI.calls.push({ op, body, auth: r.request().headers()['authorization'] });
    if (AI.mode === 'limit') return r.fulfill({ status:429, contentType:'application/json', body: JSON.stringify({ error:'day_limit' }) });
    r.fulfill({ status:200, contentType:'application/json', body: JSON.stringify({ ok:true, out: OUT[op](body) }) }); });
  return ctx;
}
const S = pg => pg.evaluate(() => S);
const text = pg => pg.evaluate(() => document.getElementById('view').innerText);

console.log('[2] 오늘 학습 · 저장');
let ctx = await mkCtx(), pg = await ctx.newPage(); const pe = []; pg.on('pageerror', e => pe.push(e.message));
await pg.goto(BASE + '/lingo/', { waitUntil:'domcontentloaded' }); await pg.waitForTimeout(1200);
is(/장 시작하기/.test(await text(pg)), '첫 화면에 «N장 시작하기»');
is(!(await pg.$('#loginOverlay')), '로그인 뒤 덮개가 걷힌다');
await pg.click('[data-act="start"]'); await pg.waitForTimeout(100);
is(/중국어\(번체\)로 하면\?/.test(await text(pg)), '카드는 한국어 뜻부터 보여 준다(먼저 말해 보기)');
await pg.click('[data-act="show"]'); await pg.waitForTimeout(100);
let sp = await pg.evaluate(() => window.__SPOKE.slice(-1)[0]);
is(sp && sp.lang === 'zh-TW' && sp.text.length > 0, '정답을 보이면 대만 화어로 읽어 준다 (' + (sp && sp.text) + ')');
const key = await pg.evaluate(() => 'zh:' + SES.list[SES.i].key);
await pg.click('[data-act="g1"]'); await pg.waitForTimeout(100);
let st = await S(pg);
is(st.items[key] && st.items[key].b === 1 && st.items[key].d > st.items[key].f, '«알았어요» → 상자 1 · 다음 복습일이 뒤로 (' + JSON.stringify(st.items[key]) + ')');
is(st.days[await pg.evaluate(() => TODAY)] === 1, '오늘 푼 카드 1');
await pg.waitForTimeout(1800);
const ups = await pg.evaluate(() => window.__L.calls.filter(c => c.op === 'upsert'));
is(ups.length >= 1 && ups[ups.length - 1].row.email === 'eng@test.local' && ups[ups.length - 1].row.data.items[key], '서버 저장 — 내 행(소문자 이메일) · 방금 푼 카드 포함');
is(await pg.evaluate(() => !!localStorage.getItem('gst_lingo:eng@test.local')), '이 기기에도 저장한다');
await pg.click('[data-act="show"]'); await pg.click('[data-act="g0"]'); await pg.waitForTimeout(100);
st = await S(pg); const left = await pg.evaluate(() => SES && SES.list.length);
is(left && left >= 2, '«헷갈림»은 오늘 줄 끝에 한 번 더 나온다');

console.log('[3] 말하기 점수');
await pg.click('[data-lang="en"]'); await pg.click('[data-go="book"]'); await pg.click('[data-cat="alarm"]'); await pg.waitForTimeout(100);
const tgt = await pg.evaluate(() => SNIP[0].text);
await pg.evaluate(t => { window.__HEAR = [t.toUpperCase()]; }, tgt);
await pg.click('[data-act="rec"][data-i="0"]'); await pg.waitForTimeout(300);
is(/>100</.test(await pg.evaluate(() => document.getElementById('b0').innerHTML)), '같은 말이면 100점 (대소문자·문장부호 무시)');
await pg.evaluate(() => { window.__HEAR = ['the main flame went']; });
await pg.click('[data-act="rec"][data-i="0"]'); await pg.waitForTimeout(300);
const h0 = await pg.evaluate(() => document.getElementById('b0').innerHTML);
is(/class="miss"/.test(h0) && !/>100</.test(h0), '빠진 낱말을 칠하고 점수가 내려간다');
is(await pg.evaluate(() => sim('主火焰熄滅了', '主火焰熄灭了', 'zh')) < 100 && await pg.evaluate(() => sim('主火焰熄滅了', '主火焰熄滅了。', 'zh')) === 100, '중국어는 글자 단위 · 문장부호 무시');
await pg.evaluate(() => { window.__HEAR = null; });
await pg.click('[data-act="rec"][data-i="0"]'); await pg.waitForTimeout(300);
is(/소리가 들리지 않았습니다/.test(await pg.evaluate(() => document.getElementById('b0').innerText)), '안 들리면 «다시 눌러 말해 주세요»');

console.log('[4] AI 대화 · 말 준비 · 교정');
await pg.click('[data-lang="zh"]'); await pg.click('[data-go="chat"]'); await pg.click('[data-act="sc"][data-id="approve"]'); await pg.waitForTimeout(400);
let c0 = AI.calls[AI.calls.length - 1];
is(c0 && c0.op === 'chat' && c0.auth === 'Bearer tok' && c0.body.lang === 'zh' && /reluctant/.test(c0.body.scenario), 'chat — 토큰 · 언어 · 상황 역할을 보낸다');
is(/要停機多久/.test(await text(pg)), 'AI 의 첫 말이 말풍선으로');
await pg.fill('#cin', '我要關機兩個小時。'); await pg.click('[data-act="send"]'); await pg.waitForTimeout(400);
c0 = AI.calls[AI.calls.length - 1];
is(c0.body.history.length === 2 && c0.body.history[1].who === 'me', '내 말까지 대화 기록으로 보낸다');
const tx = await text(pg);
is(/더 자연스럽게/.test(tx) && /需要停機大約兩個小時/.test(tx) && /72점/.test(tx), '내 말 아래에 고친 표현 · 이유 · 점수');
await pg.click('[data-act="hint"]'); await pg.waitForTimeout(100);
is(/大約兩個小時。/.test(await text(pg)), '힌트를 누르면 다음에 할 말');
AI.mode = 'limit';
await pg.fill('#cin', '好。'); await pg.click('[data-act="send"]'); await pg.waitForTimeout(400);
is(/오늘 AI 사용 한도/.test(await text(pg)) && await pg.inputValue('#cin') === '好。', '한도 오류는 한국어로 말하고, 친 말은 칸에 되돌린다');
AI.mode = 'ok';
await pg.click('[data-go="say"]'); await pg.fill('#sayin', '부품이 오후 3시에 도착합니다'); await pg.click('[data-act="dosay"]'); await pg.waitForTimeout(400);
is(/零件下午三點到貨/.test(await text(pg)) && /到貨/.test(await text(pg)), '말 준비 — 공손한 말 · 핵심 낱말');
await pg.click('[data-act="keep"][data-w="polite"]'); await pg.waitForTimeout(50);
st = await S(pg);
is(st.custom.length === 1 && st.custom[0].lang === 'zh', '내 표현에 저장');
await pg.click('[data-go="book"]'); await pg.click('[data-cat="mine"]'); await pg.waitForTimeout(100);
is(/零件下午三點到貨/.test(await text(pg)), '표현집 «내 표현»에 나온다');
is(await pg.evaluate(() => queue('zh').fresh.some(c => c.kind === 'c')), '복습 카드(새 카드)에도 들어간다');
await pg.click('[data-go="more"]'); await pg.click('[data-go="mail"]'); await pg.click('[data-lang="en"]'); await pg.fill('#min', 'We was replace the nozzle cover.'); await pg.click('[data-act="domail"]'); await pg.waitForTimeout(400);
c0 = AI.calls[AI.calls.length - 1];
is(c0.op === 'correct' && c0.body.lang === 'en' && c0.body.kind === 'mail', 'correct — 언어 · 종류를 보낸다');
is(/We replaced the nozzle cover/.test(await text(pg)) && /과거형/.test(await text(pg)), '고친 글 · 바꾼 곳 · 이유');
is(pe.length === 0, 'JS 에러 0' + (pe.length ? ' → ' + pe[0] : ''));
await ctx.close();

console.log('[5] 서버 표 없음 · 음성 인식 없는 브라우저');
ctx = await mkCtx({ noTable: true, noSR: true }); pg = await ctx.newPage();
await pg.goto(BASE + '/lingo/', { waitUntil:'domcontentloaded' }); await pg.waitForTimeout(1200);
is(/이 기기에만 저장/.test(await text(pg)), '서버 표가 없으면 «이 기기에만 저장»이라고 말한다');
await pg.click('[data-go="book"]'); await pg.waitForTimeout(100);
await pg.click('[data-act="rec"][data-i="0"]'); await pg.waitForTimeout(200);
is(/Chrome이나 Safari/.test(await pg.evaluate(() => document.getElementById('b0').innerText)), '음성 인식이 없으면 «Chrome·Safari 로 여세요»');
await ctx.close();

await browser.close(); srv.close();
console.log(fail ? `\n❌ t-lingo: ${pass} 통과 · ${fail} 실패` : `\n✅ t-lingo: ${pass}/${pass} 통과`);
process.exit(fail ? 1 : 0);
