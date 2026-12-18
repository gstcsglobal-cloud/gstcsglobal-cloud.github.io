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
is(['work', 'daily', 'opic'].every(g => C.scenarios.some(s => s.group === g)), '회화 상황이 현장·일상·OPIc 세 묶음');
is(C.phrases.filter(p => p.cat === 'daily').length >= 8 && C.phrases.filter(p => p.cat === 'opic').length >= 6, '일상 대화 · OPIc 연결 표현');
is(C.opic.length >= 12 && C.opic.every(q => q.ko && q.en && q.zh && q.ja && C.opicTypes[q.type]), 'OPIc 연습 문제 ' + C.opic.length + '개 — 세 언어 + 유형');
is(['zh', 'ja', 'en'].every(l => (C.pronGuide[l] || []).length >= 5), '발음 기초 — 세 언어');

console.log('[1b] 한글 발음 변환(pron.js)');
const pbox = { window: {}, module: { exports: {} } }; vm.runInNewContext(fs.readFileSync(ROOT + '/lingo/pron.js', 'utf8'), pbox);
const P = pbox.module.exports;
const zj = s => P.zhToHangul(s).map(x => x.raw != null ? x.raw : x.h + (x.t || '')).join('');
is(zj('Nín hǎo') === '닌2 하오3', '병음 → 한글 + 성조 (Nín hǎo → 닌2 하오3)');
is(zj('dàngāo') === '단4가오1', '음절 나누기 — dàngāo = dàn·gāo (모음으로 시작하는 쪽을 피한다)');
is(zj('shì zhī rì zì') === '스4 즈1 르4 쯔4', 'zh·ch·sh·r·z 뒤의 i 는 «으»');
is(zj('qù nǚ yuè') === '취4 뉘3 위에4', 'j·q·x 뒤 u = ü · nǚ · yue');
is(zj('Wǒmen xiān jiǎnchá MFC') === '워3먼 시엔1 지엔3차2 MFC', '병음이 아닌 낱말(MFC)은 그대로');
is(P.jaToHangul('kitte') === '킷테' && P.jaToHangul('Tōkyō') === '토ー쿄ー' && P.jaToHangul('shinbun') === '심분', '로마자 → 한글 — 촉음 · 장음 · ん(b 앞 ㅁ)');
is(P.jaToHangul('tsukue, sushi, chotto') === '쓰쿠에, 스시, 촛토', 'つ 쓰 · す 스 · ちょ 초');
const allPy = [...C.phrases, ...C.terms].filter(x => !P.zhToHangul(x.zhp).some(y => y.h));
is(allPy.length === 0, '기본 표현·용어의 병음이 전부 한글로 바뀐다' + (allPy.length ? ' → ' + allPy.map(x => x.id).join(',') : ''));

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
Object.defineProperty(window, 'speechSynthesis', { configurable:true, value: { speak(u){ window.__SPOKE.push({ text:u.text, lang:u.lang, rate:u.rate, voice:u.voice && u.voice.name }); }, cancel(){}, getVoices(){ if (window.__VLATE && window.__VLATE-- > 0) return []; return window.__VOICES || [{ lang:'zh-TW', name:'tw' }, { lang:'en-US', name:'us' }, { lang:'ja-JP', name:'jp' }]; }, onvoiceschanged:null } });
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
  pron: () => ({ hangul:'워3 야오4 팅2지1', parts:[{ seg:'停機', hangul:'팅2지1', tip_ko:'2성은 아래에서 위로' }], tips_ko:['4성은 위에서 뚝'] }),
  opic: () => ({ level:'IM2', level_ko:'문단 수준으로 이어 말하지만 과거 시제가 흔들립니다.', scores:{ task:80, grammar:60, vocab:65, structure:55, length:70 }, good_ko:['질문에 바로 답했습니다'],
    fixes:[{ before:'I go park yesterday', after:'I went to the park yesterday', why_ko:'과거 시제' }], model:{ text:'Well, let me tell you about the park near my home.', roman:'', ko:'음, 집 근처 공원 이야기를 할게요.' },
    phrases:[{ w:'let me tell you about', roman:'', ko:'~에 대해 말해 볼게요' }], next_ko:'과거 이야기는 처음부터 과거형으로.' }),
  correct: () => ({ corrected:'Dear team,\nWe replaced the nozzle cover.', changes:[{ before:'We was replace', after:'We replaced', why_ko:'과거형' }], summary_ko:'시제를 주의하세요.' }),
};

const browser = await chromium.launch(PW);
async function mkCtx(o = {}) {
  const ctx = await browser.newContext({ viewport:{ width:420, height:900 }, locale:'ko-KR' });
  await ctx.addInitScript(([nt, nosr]) => { window.__L = { rows:{}, calls:[], noTable: nt }; if (nosr) window.__NOSR = true; }, [!!o.noTable, !!o.noSR]);
  if (o.voices || o.late) await ctx.addInitScript(([v, late]) => { if (v) window.__VOICES = v; if (late) window.__VLATE = late; }, [o.voices || null, o.late || 0]);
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
await pg.click('[data-go="more"]'); await pg.click('[data-go="say"]'); await pg.fill('#sayin', '부품이 오후 3시에 도착합니다'); await pg.click('[data-act="dosay"]'); await pg.waitForTimeout(400);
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

console.log('[4b] 발음 · OPIc · 발음 기초');
ctx = await mkCtx(); pg = await ctx.newPage(); const pe2 = []; pg.on('pageerror', e => pe2.push(e.message));
await pg.goto(BASE + '/lingo/', { waitUntil:'domcontentloaded' }); await pg.waitForTimeout(1200);
await pg.click('[data-go="book"]'); await pg.click('[data-cat="ok"]'); await pg.waitForTimeout(100);
const prh = await pg.evaluate(() => (document.querySelector('#view .pr') || {}).innerHTML || '');
is(/<sup>2<\/sup>/.test(prh) && /class="t4"/.test(prh), '표현집 — 병음 밑에 한글 발음(성조 숫자 + 색)');
await pg.click('[data-act="pron"][data-i="0"]'); await pg.waitForTimeout(300);
let c1 = AI.calls[AI.calls.length - 1];
is(c1.op === 'pron' && c1.body.lang === 'zh' && c1.body.text.length > 0, '「발음 자세히」 → AI pron (언어 · 문장)');
is(/팅2지1/.test(await pg.evaluate(() => document.getElementById('b0p').innerText)), '발음 풀이(끊어 읽기 · 팁)가 그 문장 밑에');
await pg.click('[data-act="pron"][data-i="0"]'); await pg.waitForTimeout(100);
is(await pg.evaluate(() => document.getElementById('b0p').innerHTML === ''), '한 번 더 누르면 접는다');
await pg.click('[data-lang="ja"]'); await pg.waitForTimeout(100);
is(/[가-힣]/.test(await pg.evaluate(() => (document.querySelector('#view .pr') || {}).textContent || '')), '일본어도 로마자 밑에 한글 발음');
await pg.click('[data-go="more"]'); await pg.click('#sp'); await pg.click('[data-go="book"]'); await pg.waitForTimeout(100);
is(!(await pg.$('#view .pr')), '설정에서 끄면 한글 발음이 숨는다');
await pg.click('[data-lang="en"]'); await pg.click('[data-go="opic"]'); await pg.waitForTimeout(100);
await pg.selectOption('#otg', 'AL'); await pg.click('[data-act="otype"][data-id="past"]'); await pg.click('[data-act="orand"]'); await pg.waitForTimeout(150);
const qid = await pg.evaluate(() => OP.q);
sp = await pg.evaluate(() => window.__SPOKE.slice(-1)[0]);
is(/^q0[78]$/.test(qid) && sp && sp.lang === 'en-US', '유형 «과거 경험»의 무작위 문제 · 문제를 소리로 읽어 준다 (' + qid + ')');
is(!/memorable|problem while/.test(await text(pg)), '문제 글은 처음에 숨겨 둔다(실제 시험처럼 듣기부터)');
await pg.evaluate(() => { window.__HEAR = ['I go park yesterday with my family']; });
await pg.click('[data-act="orec"]'); await pg.waitForTimeout(250);
is(/그만 말하기/.test(await text(pg)), '말하는 동안 «그만 말하기»');
await pg.click('[data-act="orec"]'); await pg.waitForTimeout(100);
is(/I go park yesterday/.test(await pg.inputValue('#oans')), '말한 내용이 답 칸에 받아 적힌다');
await pg.evaluate(() => { OP.sec = 75; });
await pg.click('[data-act="osend"]'); await pg.waitForTimeout(400);
c1 = AI.calls[AI.calls.length - 1];
is(c1.op === 'opic' && c1.body.target === 'AL' && c1.body.seconds === 75 && /I go park/.test(c1.body.answer) && /trip|traveling/.test(c1.body.question), 'opic — 목표 등급 · 말한 시간 · 답 · 문제(그 언어)');
const ot = await text(pg);
is(/IM2/.test(ot) && /과거 시제/.test(ot) && /let me tell you about the park/.test(ot) && /발음·억양은 반영되지 않습니다/.test(ot), '예상 등급 · 고칠 점 · 모범 답안 · «발음은 반영 안 됨»');
st = await S(pg);
is(st.opicLog.length === 1 && st.opicLog[0].level === 'IM2' && st.opicLog[0].q === qid, 'OPIc 결과를 기록한다');
await pg.click('[data-act="okeep"]'); await pg.waitForTimeout(50);
is((await S(pg)).custom.some(c => /let me tell you/.test(c.t)), '모범 답안을 내 표현(복습 카드)에 저장');
await pg.click('[data-go="more"]'); await pg.click('[data-go="pguide"]'); await pg.click('[data-lang="zh"]'); await pg.waitForTimeout(100);
is(/성조 4개/.test(await text(pg)) && (await pg.$$('#view .card')).length >= 6, '발음 기초 — 중국어 성조부터');
is(pe2.length === 0, 'JS 에러 0' + (pe2.length ? ' → ' + pe2[0] : ''));
await ctx.close();

console.log('[5] 서버 표 없음 · 음성 인식 없는 브라우저');
ctx = await mkCtx({ noTable: true, noSR: true }); pg = await ctx.newPage();
await pg.goto(BASE + '/lingo/', { waitUntil:'domcontentloaded' }); await pg.waitForTimeout(1200);
is(/이 기기에만 저장/.test(await text(pg)), '서버 표가 없으면 «이 기기에만 저장»이라고 말한다');
await pg.click('[data-go="book"]'); await pg.waitForTimeout(100);
await pg.click('[data-act="rec"][data-i="0"]'); await pg.waitForTimeout(200);
is(/Chrome이나 Safari/.test(await pg.evaluate(() => document.getElementById('b0').innerText)), '음성 인식이 없으면 «Chrome·Safari 로 여세요»');
await ctx.close();

console.log('[6] 목소리 — 한국어 목소리로 외국어를 읽지 않는다');
async function showAndHear(o) {
  const c = await mkCtx(o), p = await c.newPage();
  await p.goto(BASE + '/lingo/', { waitUntil:'domcontentloaded' }); await p.waitForTimeout(1200);
  await p.click('[data-act="start"]'); await p.click('[data-act="show"]'); await p.waitForTimeout(1500);
  const r = { spoke: await p.evaluate(() => window.__SPOKE.slice()), help: await p.evaluate(() => (document.getElementById('vhelp') || {}).innerText || '') };
  await c.close(); return r;
}
let r6 = await showAndHear({ voices: [{ lang:'ko-KR', name:'ko' }] });
is(r6.spoke.length === 0 && /목소리가 없어요/.test(r6.help) && /음성 데이터 설치/.test(r6.help), '그 언어 목소리가 없으면 읽지 않고 설치 방법을 보인다 (한국인 발음 방지)');
r6 = await showAndHear({ voices: [{ lang:'ko-KR', name:'ko' }, { lang:'zh-HK', name:'yue' }, { lang:'zh-CN', name:'cn' }] });
is(r6.spoke.length === 1 && r6.spoke[0].voice === 'cn', '대만 목소리가 없으면 보통화(zh-CN) — 광둥어(zh-HK)는 고르지 않는다 (' + JSON.stringify(r6.spoke) + ')');
r6 = await showAndHear({ late: 3 });
is(r6.spoke.length === 1 && r6.spoke[0].voice === 'tw', '목소리 목록이 늦게 와도 기다렸다가 대만 목소리로 (' + JSON.stringify(r6.spoke) + ')');
ctx = await mkCtx({ voices: [{ lang:'zh-TW', name:'tw1' }, { lang:'zh-TW', name:'tw2 Natural' }, { lang:'en-US', name:'us' }, { lang:'ja-JP', name:'jp' }] }); pg = await ctx.newPage();
await pg.goto(BASE + '/lingo/', { waitUntil:'domcontentloaded' }); await pg.waitForTimeout(1200);
await pg.click('[data-go="more"]'); await pg.waitForTimeout(100);
is(/자동 \(tw2 Natural\)/.test(await text(pg)), '자동은 더 자연스러운 목소리(Natural)를 먼저 고른다');
await pg.selectOption('#vczh', 'tw1'); await pg.click('[data-act="vtest"][data-l="zh"]'); await pg.waitForTimeout(200);
is((await S(pg)).voice.zh === 'tw1' && (await pg.evaluate(() => window.__SPOKE.slice(-1)[0].voice)) === 'tw1', '설정에서 고른 목소리를 기억하고 그 목소리로 읽는다');
await ctx.close();

await browser.close(); srv.close();
console.log(fail ? `\n❌ t-lingo: ${pass} 통과 · ${fail} 실패` : `\n✅ t-lingo: ${pass}/${pass} 통과`);
process.exit(fail ? 1 : 0);
