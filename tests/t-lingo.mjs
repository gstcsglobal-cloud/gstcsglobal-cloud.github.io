/* t-lingo — CS 현장 언어 부스터(/lingo/) (v213). 지어낸 자료만(t-leak).
   지키는 것: ① 기본 표현·용어가 세 언어 모두 빈칸 없이 있고 id 가 겹치지 않는다(학습 기록이 id 로 매어 있다)
   ② 오늘 학습 — 정답 보기 → 읽어 주기 → «알았어요»가 상자를 올리고 서버(lingo_state)에 «내 행»으로 저장한다
   ③ 말하기 점수 — 인식된 말과 정답을 견준다(같으면 100 · 빠진 글자를 칠한다) · 인식 못 하는 브라우저에서는 그렇게 말한다
   ④ AI 세 길(chat · say · correct)이 로그인 토큰을 실어 보내고, 오류는 한국어로 «무엇을 하면 되는지» 말한다
   ⑤ 「말 준비」에서 저장한 문장이 표현집 «내 표현»과 복습 카드에 들어간다 ⑥ 서버 표가 없으면 이 기기에만 저장한다고 말한다
   ⑦ (v220) 중국어 간체(zs · 본토) — 모든 표현에 있고 번체/간체 글자가 섞이지 않는다 · 보통화 목소리 · 기록은 언어별
   ⑧ (v220) 목소리 종류 — 성별은 이름으로 고르고, 나이는 높낮이·빠르기로 · 다른 언어 목소리로 넘어가지 않는다 · 직접 고른 목소리가 먼저
   ⑨ (v220) 단어장 — vocab.js 모양 · 주제/수준/찾기 · 카드(따로 도는 상자) · 4지선다 퀴즈
   ⑩ (v221) 사용자 설정 — 옛 기록 = 예전 화면 · 설정마다 «보이는 결과» · 초기화·가져오기는 학습 기록을 만지지 않는다 · 가져오기 값 검사 · 390px
     실행: PW_CHROMIUM=<pw-browsers 의 chrome> node t-lingo.mjs */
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
const need = ['ko', 'zh', 'zhp', 'zs', 'en', 'ja', 'jar'];
const holes = [...C.phrases, ...C.terms].filter(x => need.some(k => !String(x[k] || '').trim()));
is(holes.length === 0, '표현·용어 전부 네 언어(번체·간체·영·일) + 읽는 법이 있다' + (holes.length ? ' → ' + holes.map(x => x.id).join(',') : ''));
is(C.phrases.every(p => C.cats.some(c => c.id === p.cat)), '표현의 상황 분류가 전부 목록에 있다');
const simp = /[们这么说时间设备问题样确认联络报价单检压门过]/;
is(![...C.phrases, ...C.terms].some(x => simp.test(x.zh)), '중국어는 번체(대만) — 간체 글자가 없다');
is(C.scenarios.length >= 5 && C.scenarios.every(s => s.name && s.desc && s.role), 'AI 대화 상황 ' + C.scenarios.length + '개 (이름·설명·역할)');
is(['work', 'daily', 'opic'].every(g => C.scenarios.some(s => s.group === g)), '회화 상황이 현장·일상·OPIc 세 묶음');
is(C.phrases.filter(p => p.cat === 'daily').length >= 8 && C.phrases.filter(p => p.cat === 'opic').length >= 6, '일상 대화 · OPIc 연결 표현');
is(C.opic.length >= 12 && C.opic.every(q => q.ko && q.en && q.zh && q.zs && q.ja && C.opicTypes[q.type]), 'OPIc 연습 문제 ' + C.opic.length + '개 — 네 언어 + 유형');
is(['zh', 'zs', 'ja', 'en'].every(l => (C.pronGuide[l] || []).length >= 5), '발음 기초 — 네 언어');
/* 번체에만 있는 글자 / 간체에만 있는 글자 — OpenCC(대만↔본토)로 뽑은 뒤 두 쪽에서 다 쓰는 글자(后·里·系·周·面·干·只·台 …)는 뺐다 */
const TRAD = /[務師來養請問負責嗎滅們檢讓個報這從麼時開發過樣進氣壓現機業約兩換訴間會體經關閉確認鎖掛設備卻後護塵積為應噴蓋縮週運轉觀內給沒庫預計貨費處價單說點馬聯絡興識韓國廳車熱飯舉還覺題順決變滌燒質維閥門測幫達環簡紹歡區裡聽樂類園誰詳細誤遺賣參電話網買雙對況並紓媽罵學帳場錢醫緊議溫斷洩爲郵繫喫掃碼愛僅傳裏辦張員緩兒賬語號專東長書見頭實種動當總線風雞魚鳥飲館樓層廁鐘歲涼藥齒腦腳臉讀寫記輕貴銀標壞鬆邊頁檔權錶濕膠絲鋼鐵銅鋁塊條隻燈廠頻試驗證錄據輸連結係鬧麵蝦豬鴨湯舊銷顧戶損鏽蝕載脫聲響輛飛導彎紅綠橋樑療診嚨頸腸腎颱陣霧陰]/u;
const SIMP = /[务师来养请问负责吗灭们检让个报这从时开过样进气压现机业约两换诉间会体经关闭确认锁挂设备护尘积为应喷盖缩运转观内给没库预计货费处单说点马联络兴识韩国厅车热饭举还觉题顺决变涤烧质维阀门测帮达环简绍欢区听乐类园谁详细误遗卖参电话网买双对况并纾妈骂学帐场钱医紧议温断泄邮扫码爱仅传办张员缓儿账语号专东长书见头实种动当总线风鸡鱼鸟饮馆楼层厕岁凉药齿脑脚脸读写记轻贵银标坏边页档权湿胶丝钢铁铜铝块条灯厂频试验证录据输连结闹虾猪鸭汤旧销顾户损锈蚀载脱声响辆飞导弯红绿桥梁疗诊咙颈肠肾阵雾阴]/u;
const zsAll = [...C.phrases, ...C.terms, ...C.opic].map(x => [x.id, x.zs]).concat(C.pronGuide.zs.map((g, k) => ['pg' + k, g.ex]));
const zhAll = [...C.phrases, ...C.terms, ...C.opic].map(x => [x.id, x.zh]).concat(C.pronGuide.zh.map((g, k) => ['pg' + k, g.ex]));
let bad = zhAll.filter(([, t]) => SIMP.test(t)).map(([i]) => i);
is(bad.length === 0, '번체(zh)에 간체 글자가 없다 (넓힌 글자 집합)' + (bad.length ? ' → ' + bad.join(',') : ''));
bad = zsAll.filter(([, t]) => !t || TRAD.test(t)).map(([i]) => i);
is(bad.length === 0, '간체(zs)에 번체 글자가 없다' + (bad.length ? ' → ' + bad.join(',') : ''));
const tm = id => C.terms.find(t => t.id === id);
is(tm('t16').zs === '泵' && tm('t15').zs === '传感器' && tm('t26').zs === '保修' && /本土|본토/.test(tm('t16').tipzs || ''), '본토 현장 말 — 泵 · 传感器 · 保修 (대만 말 幫浦·感測器·保固 를 글자만 바꾸지 않았다)');
is(SIMP.test('设备') && TRAD.test('設備') && !SIMP.test('設備') && !TRAD.test('设备'), '글자 집합 자체 점검 (設備 / 设备)');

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
is(zj('yìdiǎnr nǎr') === '이4디엔ㄹ3 날3', '儿化 — 끝의 r 은 ㄹ 받침 (본토 발음 기초)');
const allPy = [...C.phrases, ...C.terms].filter(x => !P.zhToHangul(x.zhp).some(y => y.h) || (x.zsp && !P.zhToHangul(x.zsp).some(y => y.h)));
is(allPy.length === 0, '기본 표현·용어의 병음이 전부 한글로 바뀐다' + (allPy.length ? ' → ' + allPy.map(x => x.id).join(',') : ''));

console.log('[1c] 단어장 자료(vocab.js)');
const vbox = { window: {} }; vm.runInNewContext(fs.readFileSync(ROOT + '/lingo/vocab.js', 'utf8'), vbox);
const VB = vbox.window.LINGO_VOCAB, VW = (VB && VB.words) || [];
const TOP = ['time', 'people', 'food', 'move', 'stay', 'shop', 'health', 'nature', 'talk', 'verb', 'adj', 'office', 'doc', 'meet', 'unit', 'cust', 'safe', 'equip', 'elec', 'gas', 'fix'];
is(VB && TOP.every(t => VB.topics.some(x => x.id === t && x.name)) && VB.topics.length === TOP.length, '주제 21개 (id · 한국어 이름)');
const vids = VW.map(w => w.id);
is(new Set(vids).size === vids.length && vids.every(i => /^v\d{4}$/.test(i)), '단어 id 가 겹치지 않고 v0001 꼴 (' + vids.length + '개)');
const VNEED = ['t', 'lv', 'ko', 'en', 'zh', 'p', 'zs', 'ja', 'jk', 'jr'];
let vb = VW.filter(w => VNEED.some(k => !String(w[k] == null ? '' : w[k]).trim())).map(w => w.id);
is(vb.length === 0, '단어마다 모든 칸 (주제·수준·뜻·영·번체·병음·간체·일·가나·로마자)' + (vb.length ? ' → ' + vb.slice(0, 8).join(',') : ''));
vb = VW.filter(w => !TOP.includes(w.t) || ![1, 2, 3].includes(+w.lv)).map(w => w.id);
is(vb.length === 0, '주제는 목록 안 · 수준은 1 기초 · 2 일상 · 3 현장' + (vb.length ? ' → ' + vb.slice(0, 8).join(',') : ''));
vb = VW.filter(w => !/^[\u3040-\u30ffー・ 　、。？！?!〜～]+$/u.test(w.jk || '')).map(w => w.id);
is(vb.length === 0, 'jk 는 가나만' + (vb.length ? ' → ' + vb.slice(0, 8).join(',') : ''));
vb = VW.filter(w => !/^[a-zA-Zāīūēōâîûêô' ,.?!\-\/()~0-9]+$/.test(w.jr || '')).map(w => w.id);
is(vb.length === 0, 'jr 은 헵번 로마자 글자만' + (vb.length ? ' → ' + vb.slice(0, 8).join(',') : ''));
const PY = /^[a-zA-Z0-9āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü' ,.?!\-\/()~]+$/;
vb = VW.filter(w => !PY.test(w.p || '') || (w.ps != null && !PY.test(w.ps))).map(w => w.id);
is(vb.length === 0, 'p · ps 는 병음 글자만' + (vb.length ? ' → ' + vb.slice(0, 8).join(',') : ''));
vb = VW.filter(w => SIMP.test(w.zh) || TRAD.test(w.zs)).map(w => w.id);
is(vb.length === 0, '단어 — 번체 칸에 간체 없음 · 간체 칸에 번체 없음' + (vb.length ? ' → ' + vb.slice(0, 8).join(',') : ''));
vb = VW.filter(w => !P.zhToHangul(w.ps || w.p).some(y => y.h) || !P.jaToHangul(w.jr)).map(w => w.id);
is(vb.length === 0, '단어의 병음·로마자가 한글 발음으로 바뀐다' + (vb.length ? ' → ' + vb.slice(0, 8).join(',') : ''));
is(VW.length >= 1000, '단어 1,000개 이상 (지금 ' + VW.length + '개)');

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
Object.defineProperty(window, 'speechSynthesis', { configurable:true, value: { speak(u){ window.__SPOKE.push({ text:u.text, lang:u.lang, rate:u.rate, pitch:u.pitch, voice:u.voice && u.voice.name }); }, cancel(){}, getVoices(){ if (window.__VLATE && window.__VLATE-- > 0) return []; return window.__VOICES || [{ lang:'zh-TW', name:'tw' }, { lang:'en-US', name:'us' }, { lang:'ja-JP', name:'jp' }]; }, onvoiceschanged:null } });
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
  const ctx = await browser.newContext({ viewport:{ width: o.width || 420, height:900 }, locale:'ko-KR' });
  await ctx.addInitScript(([nt, nosr, rows]) => { window.__L = { rows: rows || {}, calls:[], noTable: nt }; if (nosr) window.__NOSR = true; }, [!!o.noTable, !!o.noSR, o.rows || null]);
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
const TODAYn = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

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
await pg.click('[data-go="set"]'); await pg.click('#sp'); await pg.click('[data-go="book"]'); await pg.waitForTimeout(100);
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
  if (o.lang) { await p.click('[data-lang="' + o.lang + '"]'); await p.waitForTimeout(100); }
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
await pg.click('[data-go="set"]'); await pg.waitForTimeout(100);
is(/자동 \(tw2 Natural\)/.test(await text(pg)), '자동은 더 자연스러운 목소리(Natural)를 먼저 고른다');
await pg.selectOption('#vczh', 'tw1'); await pg.click('[data-act="vtest"][data-l="zh"]'); await pg.waitForTimeout(200);
is((await S(pg)).voice.zh === 'tw1' && (await pg.evaluate(() => window.__SPOKE.slice(-1)[0].voice)) === 'tw1', '설정에서 고른 목소리를 기억하고 그 목소리로 읽는다');
await ctx.close();

console.log('[7] 중국어 간체(본토) — zs');
ctx = await mkCtx({ voices: [{ lang:'zh-TW', name:'tw' }, { lang:'zh-CN', name:'cn' }, { lang:'en-US', name:'us' }, { lang:'ja-JP', name:'jp' }] }); pg = await ctx.newPage(); const pe7 = []; pg.on('pageerror', e => pe7.push(e.message));
await pg.goto(BASE + '/lingo/', { waitUntil:'domcontentloaded' }); await pg.waitForTimeout(1200);
is(await pg.$$eval('#langs button', bs => bs.map(b => b.dataset.lang).join()) === 'zh,zs,en,ja', '언어 단추 넷 — 번체 · 간체 · 영어 · 일본어');
await pg.click('[data-act="start"]'); await pg.click('[data-act="show"]'); await pg.waitForTimeout(150);
const zhKey = await pg.evaluate(() => 'zh:' + SES.list[SES.i].key); await pg.click('[data-act="g1"]'); await pg.waitForTimeout(50);
await pg.click('[data-lang="zs"]'); await pg.waitForTimeout(100);
is(/중국어\(간체\) 현장 표현/.test(await text(pg)) && await pg.evaluate(() => SES === null), '간체로 바꾸면 간체 카드 줄 (번체 진행은 접는다)');
await pg.click('[data-act="start"]'); await pg.click('[data-act="show"]'); await pg.waitForTimeout(150);
sp = await pg.evaluate(() => window.__SPOKE.slice(-1)[0]);
const zsCard = await pg.evaluate(() => SES.list[SES.i]);
is(sp && sp.voice === 'cn' && sp.lang === 'zh-CN' && sp.text === zsCard.t, '간체 카드는 보통화(zh-CN) 목소리로 읽는다 (' + JSON.stringify(sp) + ')');
is(await pg.evaluate(() => document.querySelector('#view [lang="zh-CN"]') !== null), '간체 글은 lang="zh-CN" (간체 글꼴)');
await pg.click('[data-act="g1"]'); await pg.waitForTimeout(50);
st = await S(pg);
is(st.items[zhKey] && st.items['zs:' + zsCard.key] && Object.keys(st.items).filter(k => k.startsWith('zs:')).length === 1, '기록은 언어별 — 번체 기록은 그대로, 간체는 따로 (' + Object.keys(st.items).join(' ') + ')');
await pg.click('[data-go="book"]'); await pg.click('[data-cat="term"]'); await pg.waitForTimeout(100);
const bt = await text(pg);
const zsLines = await pg.evaluate(() => [...document.querySelectorAll('#view .big, #view [lang="zh-CN"]')].map(e => e.textContent));
is(zsLines.includes('泵') && zsLines.includes('传感器') && !zsLines.some(t => /幫浦|感測器/.test(t)) && /본토는 「泵」/.test(bt), '표현집(간체) — 본토 용어(泵·传感器)와 본토 도움말');
const prz = await pg.evaluate(() => [...document.querySelectorAll('#view .pr')].map(e => e.textContent).join('|'));
is(/벙4/.test(prz), '간체의 한글 발음은 본토 병음(zsp)에서 — 泵 bèng → 벙4');
await pg.click('[data-go="chat"]'); await pg.click('[data-act="sc"][data-id="approve"]'); await pg.waitForTimeout(400);
is(AI.calls[AI.calls.length - 1].body.lang === 'zs', 'AI 회화는 lang=zs 로 보낸다(서버가 본토 말로 답한다)');
is(pe7.length === 0, 'JS 에러 0' + (pe7.length ? ' → ' + pe7[0] : ''));
await ctx.close();
r6 = await showAndHear({ voices: [{ lang:'ko-KR', name:'ko' }, { lang:'zh-HK', name:'yue' }, { lang:'zh-TW', name:'tw' }], lang: 'zs' });
is(r6.spoke.length === 1 && r6.spoke[0].voice === 'tw', '본토 목소리가 없으면 대만 보통화 목소리 — 광둥어·한국어는 아니다 (' + JSON.stringify(r6.spoke) + ')');
r6 = await showAndHear({ voices: [{ lang:'ko-KR', name:'ko' }, { lang:'yue-HK', name:'yue' }, { lang:'zh-Hant-HK', name:'yue2' }], lang: 'zs' });
is(r6.spoke.length === 0 && /중국어\(간체\) 목소리가 없어요/.test(r6.help), '보통화 목소리가 없으면 간체도 읽지 않는다');

console.log('[8] 목소리 종류 — 남자 · 여자 · 노인 · 아가씨 · 학생');
const PV = [{ lang:'zh-CN', name:'Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)' }, { lang:'zh-CN', name:'Microsoft Yunxi Online (Natural) - Chinese (Mainland)' },
  { lang:'zh-TW', name:'Microsoft HsiaoChen Online (Natural) - Chinese (Taiwan)' }, { lang:'en-US', name:'Samantha' }, { lang:'en-US', name:'Microsoft Guy Online (Natural) - English (United States)' },
  { lang:'ja-JP', name:'Kyoko' }, { lang:'ko-KR', name:'Microsoft InJoon Online (Natural) - Korean (Korea)' }];
ctx = await mkCtx({ voices: PV }); pg = await ctx.newPage(); const pe8 = []; pg.on('pageerror', e => pe8.push(e.message));
await pg.goto(BASE + '/lingo/', { waitUntil:'domcontentloaded' }); await pg.waitForTimeout(1200);
is(await pg.evaluate(() => [vGender({ name:'Microsoft Yunxi Online' }), vGender({ name:'Microsoft Xiaoxiao Online' }), vGender({ name:'Kyoko' }), vGender({ name:'Otoya' }), vGender({ name:'cmn-CN-x-ccd-local' }), vGender({ name:'Google US English Female' }), vGender({ name:'Google 日本語' })].join()) === 'm,f,f,m,m,f,',
  '이름으로 성별 — Yunxi 남 · Xiaoxiao 여 · Kyoko 여 · Otoya 남 · 안드로이드 코드 · «Female» · 모르면 가르지 않음');
await pg.click('[data-go="set"]'); await pg.waitForTimeout(100);
is(/높낮이·빠르기로 흉내/.test(await text(pg)), '설정에 «나이는 높낮이·빠르기로 흉내» 라고 정직하게 적는다');
const hear = async (l) => { await pg.click('[data-act="vtest"][data-l="' + l + '"]'); await pg.waitForTimeout(150); return pg.evaluate(() => window.__SPOKE.slice(-1)[0]); };
await pg.selectOption('#pv', 'man'); await pg.waitForTimeout(100);
let v8 = await hear('zs'), v8e = await hear('en');
is(/Yunxi/.test(v8.voice) && /Guy/.test(v8e.voice) && v8.pitch === 1, '남자 → 남자 목소리 (간체 Yunxi · 영어 Guy)');
await pg.selectOption('#pv', 'lady'); await pg.waitForTimeout(100);
v8 = await hear('zs');
is(/Xiaoxiao/.test(v8.voice) && v8.pitch > 1.1, '아가씨 → 여자 목소리 + 높은 음 (pitch ' + v8.pitch + ')');
await pg.selectOption('#pv', 'old'); await pg.waitForTimeout(100);
v8 = await hear('zs');
is(/Yunxi/.test(v8.voice) && v8.pitch < 0.9 && v8.rate < 0.85, '노인 → 남자 목소리 + 낮은 음 · 느리게 (pitch ' + v8.pitch + ' · rate ' + v8.rate + ')');
v8 = await hear('ja');
const n8 = await pg.evaluate(() => (document.querySelector('[data-pn="ja"]') || {}).textContent || '');
is(v8.voice === 'Kyoko' && v8.lang === 'ja-JP' && v8.pitch < 0.9 && /남자 목소리가 없어 기본 목소리\(Kyoko\)로 높낮이만/.test(n8), '남자 일본어 목소리가 없으면 한국어 남자로 넘어가지 않고 Kyoko 로 높낮이만 — 설정에 그렇게 적는다');
v8 = await hear('zh');
is(/HsiaoChen/.test(v8.voice) && v8.lang === 'zh-TW', '대만 남자 목소리가 없어도 본토(남자)·한국어로 넘어가지 않는다 — 대만 목소리 그대로');
await pg.selectOption('#pv', 'student'); await pg.waitForTimeout(100);
v8 = await hear('en');
is(v8.pitch > 1.2 && v8.rate > 0.9, '학생 → 높은 음 · 조금 빠르게 (pitch ' + v8.pitch + ' · rate ' + v8.rate + ')');
await pg.selectOption('#pv', 'man'); await pg.waitForTimeout(100);
await pg.selectOption('#vczs', PV[0].name); await pg.waitForTimeout(100);
v8 = await hear('zs');
is(/Xiaoxiao/.test(v8.voice) && /직접 고른 목소리/.test(await pg.evaluate(() => (document.querySelector('[data-pn="zs"]') || {}).textContent || '')), '언어별로 직접 고른 목소리가 목소리 종류(남자)보다 먼저');
st = await S(pg);
is(st.persona === 'man' && st.voice.zs === PV[0].name, '목소리 종류를 기억한다 (학습 기록과 같이 저장)');
await pg.click('[data-go="book"]'); await pg.click('[data-lang="en"]'); await pg.click('[data-act="say"][data-i="0"]'); await pg.waitForTimeout(150);
v8 = await pg.evaluate(() => window.__SPOKE.slice(-1)[0]);
is(/Guy/.test(v8.voice) && v8.lang === 'en-US', '표현집 듣기에도 목소리 종류가 걸린다');
is(pe8.length === 0, 'JS 에러 0' + (pe8.length ? ' → ' + pe8[0] : ''));
await ctx.close();

console.log('[9] 단어장');
ctx = await mkCtx(); pg = await ctx.newPage(); const pe9 = []; pg.on('pageerror', e => pe9.push(e.message));
await pg.goto(BASE + '/lingo/', { waitUntil:'domcontentloaded' }); await pg.waitForTimeout(1200);
await pg.click('[data-go="vocab"]'); await pg.waitForTimeout(100);
let vt = await text(pg);
const nW = VW.length, nT = VB.topics.filter(t => VW.some(w => w.t === t.id)).length;
is(/중국어\(번체\) 단어장/.test(vt) && new RegExp('전체 ' + nW).test(vt) && (await pg.$$('[data-act="vtopic"]')).length === nT, '단어장 — 전체 ' + nW + '개 · 주제 ' + nT + '개 (본·외운 진행)');
await pg.click('[data-act="vtopic"][data-id="time"]'); await pg.waitForTimeout(100);
vt = await text(pg);
const timeW = VW.filter(w => w.t === 'time');
is(timeW.every(w => vt.includes(w.zh) && vt.includes(w.ko)) && !vt.includes(VW.find(w => w.t !== 'time').zh + '\n'), '주제를 누르면 그 주제 단어만 (번체 · 뜻)');
is(/[가-힣]+[1-4]/.test(await pg.evaluate(() => (document.querySelector('#view .pr') || {}).textContent || '')), '단어 밑에 한글 발음(성조 숫자)');
is(await pg.evaluate(() => getComputedStyle(document.querySelector('#view .ib')).color) !== 'rgb(255, 255, 255)', '듣기 단추 아이콘이 흰 바탕에 흰색이 아니다 (core 다크 기본색을 물려받지 않는다)');
await pg.click('[data-act="vlv"][data-id="3"]'); await pg.waitForTimeout(100);
const lv3 = timeW.filter(w => +w.lv === 3).length;
is(lv3 ? true : /이 수준의 단어가 없습니다/.test(await text(pg)), '수준 거르기 (현장)');
await pg.click('[data-act="vlv"][data-id="0"]'); await pg.click('[data-act="vtopic"][data-id=""]');
const pump = VW.find(w => w.ko === '펌프') || VW[0];
await pg.fill('#vq', pump.ko); await pg.waitForTimeout(150);
is((await text(pg)).includes(pump.zh) && await pg.evaluate(() => document.activeElement && document.activeElement.id === 'vq'), '찾기 — 한국어로 찾고, 칸의 커서를 잃지 않는다');
await pg.fill('#vq', pump.zh); await pg.waitForTimeout(150);
is((await text(pg)).includes(pump.ko), '찾기 — 외국어로도');
await pg.fill('#vq', ''); await pg.waitForTimeout(100);
await pg.evaluate(() => { S.vNewPerDay = 3; });
await pg.click('[data-act="vtopic"][data-id="time"]'); await pg.click('[data-act="vstart"]'); await pg.waitForTimeout(150);
const w0 = await pg.evaluate(() => VS.list[VS.i]);
sp = await pg.evaluate(() => window.__SPOKE.slice(-1)[0]);
is(await pg.evaluate(() => VS.list.length) === Math.min(3, timeW.length) && w0 && sp.text === w0.t && sp.lang === 'zh-TW', '카드 — 하루 새 단어 수만큼 · 단어를 그 언어 목소리로 읽어 준다 (' + JSON.stringify(sp) + ')');
is(!(await text(pg)).includes(w0.ko), '뒤집기 전에는 뜻을 숨긴다');
await pg.click('[data-act="vflip"]'); await pg.waitForTimeout(100);
vt = await text(pg);
is(vt.includes(w0.ko) && vt.includes(w0.r) && /[가-힣]\d/.test(await pg.evaluate(() => (document.querySelector('#view .pr') || {}).textContent || '')), '뒤집으면 병음 · 한글 발음 · 뜻');
const itemsBefore = Object.keys((await S(pg)).items).length;
await pg.click('[data-act="vg1"]'); await pg.waitForTimeout(100);
st = await S(pg);
is(st.vitems['zh:' + w0.id] && st.vitems['zh:' + w0.id].b === 1 && st.vitems['zh:' + w0.id].d > TODAYn(st) && Object.keys(st.items).length === itemsBefore, '«알았어요» → 단어 상자 1 · 다음 복습일 뒤로 · 표현 카드 기록은 그대로 (따로 도는 상자)');
await pg.click('[data-act="vflip"]'); const w1 = await pg.evaluate(() => VS.list[VS.i]); await pg.click('[data-act="vg0"]'); await pg.waitForTimeout(80);
is(await pg.evaluate(id => VS.list.filter(w => w.id === id).length, w1.id) === 2 && (await S(pg)).vitems['zh:' + w1.id].b === 1, '«다시» → 줄 끝에 한 번 더 · 상자 1');
await pg.click('[data-act="vstop"]');
await pg.click('[data-lang="ja"]'); await pg.click('[data-act="vstart"]'); await pg.click('[data-act="vflip"]'); await pg.waitForTimeout(80);
const wj = await pg.evaluate(() => VS.list[VS.i]);
is(wj.k && (await text(pg)).includes(wj.k) && (await text(pg)).includes(wj.r), '일본어 카드 — 가나 · 로마자');
await pg.click('[data-act="vg1"]'); await pg.waitForTimeout(50);
st = await S(pg);
is(st.vitems['ja:' + wj.id] && st.vitems['zh:' + w0.id], '같은 단어도 언어마다 따로 기록 (zh: · ja:)');
await pg.click('[data-act="vstop"]'); await pg.click('[data-lang="zh"]'); await pg.click('[data-act="vtopic"][data-id=""]');
await pg.click('[data-act="vquiz"]'); await pg.waitForTimeout(100);
const qz = await pg.evaluate(() => ({ n: VQZ.qs.length, opts: VQZ.qs.map(q => q.opts.map(o => o.ko)), ans: VQZ.qs.map(q => q.opts.indexOf(q.w)) }));
is(qz.n >= 1 && qz.opts.every(o => o.length === 4 && new Set(o).size === 4), '퀴즈 — 문제마다 보기 넷, 서로 다르다 (' + qz.n + '문제)');
const pos = new Set(); for (let k = 0; k < 8; k++) (await pg.evaluate(() => { vQuizStart('mean'); return VQZ.qs.map(q => q.opts.indexOf(q.w)); })).forEach(i => pos.add(i));
is(pos.size >= 3, '보기 순서를 섞는다 — 정답 자리가 한 곳에 몰리지 않는다 (' + [...pos].join(',') + ')');
const qa = await pg.evaluate(() => VQZ.qs[0].opts.indexOf(VQZ.qs[0].w));
await pg.click('[data-act="vqpick"][data-k="' + qa + '"]'); await pg.waitForTimeout(80);
is(await pg.evaluate(() => VQZ.score) === 1 && (await pg.$$('.opt.right')).length === 1, '맞히면 1점 · 정답 칸을 초록으로');
await pg.click('[data-act="vqnext"]'); await pg.waitForTimeout(50);
const wrongK = await pg.evaluate(() => (VQZ.qs[1].opts.indexOf(VQZ.qs[1].w) + 1) % 4);
const qn = await pg.evaluate(() => VQZ.qs.length);
if (qn > 1) { await pg.click('[data-act="vqpick"][data-k="' + wrongK + '"]'); await pg.waitForTimeout(80); }
is(qn <= 1 || (await pg.evaluate(() => VQZ.score) === 1 && (await pg.$$('.opt.wrong')).length === 1 && (await pg.$$('.opt.right')).length === 1), '틀리면 점수 그대로 · 고른 칸 빨강 + 정답 초록');
await pg.evaluate(() => { VQZ.i = VQZ.qs.length; VQZ.picked = -1; vVocab(); });
is(/퀴즈 끝/.test(await text(pg)) && new RegExp('1 / ' + qn).test(await text(pg)), '끝나면 점수 «1 / ' + qn + '»');
await pg.click('[data-act="vqend"]'); await pg.click('[data-act="vquiz"]'); await pg.click('[data-act="vqmode"][data-id="listen"]'); await pg.waitForTimeout(100);
const lq = await pg.evaluate(() => ({ w: VQZ.qs[0].w.t, opts: VQZ.qs[0].opts.map(o => o.t) }));
sp = await pg.evaluate(() => window.__SPOKE.slice(-1)[0]);
is(sp.text === lq.w && sp.lang === 'zh-TW' && lq.opts.includes(lq.w) && !(await text(pg)).includes('뜻을 고르세요'), '듣고 고르기 — 단어를 읽어 주고, 보기는 그 언어 단어');
await pg.waitForTimeout(1700);
const up9 = await pg.evaluate(() => window.__L.calls.filter(c => c.op === 'upsert').slice(-1)[0]);
is(up9 && up9.row.data.vitems && up9.row.data.vitems['zh:' + w0.id], '단어 기록도 같은 서버 행(lingo_state)에 저장 — 새 표 없음');
is(pe9.length === 0, 'JS 에러 0' + (pe9.length ? ' → ' + pe9[0] : ''));
await ctx.close();

console.log('[10] 사용자 설정 (v221)');
/* v220 에 저장된 옛 기록 — 새 설정 열쇠가 하나도 없다. 예전과 똑같이 보이고 돌아야 한다 */
const OLD = { v:1, ts: 1, lang:'zh', newPerDay:3, rate:0.9, items:{ 'zh:p:x':{ b:2, n:3, ok:2, f:'2026-01-01', d:'2099-01-01' } }, days:{ '2026-01-01':4 }, custom:[], showPron:true, opicTarget:'IH', opicLog:[], persona:'auto', vNewPerDay:10, vitems:{ 'zh:v0001':{ b:1, n:1, ok:1, f:'2026-01-01', d:'2099-01-01' } } };
ctx = await mkCtx({ rows: { 'eng@test.local': { email:'eng@test.local', data: OLD } }, width: 390 }); pg = await ctx.newPage(); const pe10 = []; pg.on('pageerror', e => pe10.push(e.message));
const dlg = { n: 0, ans: true }; pg.on('dialog', d => { dlg.n++; dlg.ans ? d.accept() : d.dismiss(); });
await pg.goto(BASE + '/lingo/', { waitUntil:'domcontentloaded' }); await pg.waitForTimeout(1200);
const attrs = () => pg.evaluate(() => ({ lt: document.documentElement.dataset.lt, fs: document.documentElement.dataset.fs, acc: document.documentElement.dataset.acc, rd: document.documentElement.dataset.rd,
  bg: getComputedStyle(document.body).backgroundColor, body: document.body.className, page: PAGE, langs: [...document.querySelectorAll('#langs button')].filter(b => !b.hidden).map(b => b.dataset.lang).join() }));
const spoken = () => pg.evaluate(() => window.__SPOKE.map(x => x.text));
let at = await attrs();
st = await S(pg);
is(at.lt === 'light' && at.fs === 'md' && at.acc === 'teal' && at.rd === 'on' && at.bg === 'rgb(244, 246, 248)' && at.page === 'home' && at.langs === 'zh,zs,en,ja', '옛 기록(새 열쇠 없음) → 라이트 · 보통 글자 · 청록 · 오늘 화면 · 네 언어 (예전 그대로)');
is(st.dirPhrase === 'ko' && st.dirVocab === 't' && st.autoPlay === true && st.autoRepeat === 1 && st.dailyGoal === 0 && st.quizLen === 10 && st.vTopics.length === 0 && st.items['zh:p:x'].b === 2 && st.vitems['zh:v0001'],
  '옛 기록의 새 열쇠는 기본값(예전 동작) · 학습 기록은 그대로');
is(!/오늘 목표/.test(await text(pg)), '하루 목표 기본 = 끔 (예전 첫 화면)');
is(await pg.evaluate(() => getComputedStyle(document.querySelector('#view .mut')).fontSize) === '13px', '보통 글자 = 예전 크기 (13px)');
await pg.click('[data-act="start"]'); const c10 = await pg.evaluate(() => SES.list[0]);
is((await text(pg)).includes(c10.ko) && !(await text(pg)).includes(c10.t) && (await spoken()).length === 0, '표현 카드 기본 = 뜻 → 외국어 (예전 그대로 · 카드가 나올 때 읽지 않음)');
await pg.click('[data-act="show"]'); await pg.waitForTimeout(150);
is((await spoken()).join('|') === c10.t, '정답 보기 → 한 번 읽는다 (예전 그대로)');

/* 화면 */
await pg.click('.gear'); await pg.waitForTimeout(100);
is(await pg.evaluate(() => PAGE === 'set' && document.querySelector('.gear').getAttribute('aria-current') === 'page' && document.querySelector('#nav [data-go="more"][aria-current="page"]') !== null), '톱니 → 설정 화면 (아래 메뉴는 더보기에 표시)');
const body0 = at.body;
await pg.click('[data-set="theme"][data-v="dark"]'); await pg.waitForTimeout(80); at = await attrs();
is(at.lt === 'dark' && at.bg === 'rgb(11, 20, 32)' && at.body === body0 && await pg.evaluate(() => !!document.activeElement && document.activeElement.dataset.v === 'dark'), '다크 → html data-lt · 바탕색 · body 클래스는 그대로 · 누른 칸에 초점');
is(await pg.evaluate(() => JSON.parse(localStorage.getItem('gst_lingo_ui')).theme) === 'dark', '첫 그림용으로 이 기기에도 남긴다');
await pg.emulateMedia({ colorScheme: 'dark' }); await pg.click('[data-set="theme"][data-v="system"]'); await pg.waitForTimeout(80);
const sys1 = (await attrs()).lt; await pg.emulateMedia({ colorScheme: 'light' }); await pg.waitForTimeout(80);
is(sys1 === 'dark' && (await attrs()).lt === 'light', '기기 설정 → 기기의 다크/라이트를 따라가고, 바뀌면 바로 따라간다');
await pg.click('[data-set="fontSize"][data-v="xl"]'); await pg.waitForTimeout(80);
is(await pg.evaluate(() => getComputedStyle(document.querySelector('#view .h2')).fontSize) === '20.8px', '글자 크기 아주 크게 → 16px × 1.3');
/* 강조색 × 테마 — 흰 글자 채움 · 옅은 바탕 위 글자 · 카드 위 큰 글자 · 바닥 메뉴 글자 모두 4.5:1 이상 */
const contrast = await pg.evaluate(() => {
  const lum = c => { const m = c.match(/\d+(\.\d+)?/g).map(Number).slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]; };
  const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const out = [], de = document.documentElement, keep = [de.dataset.lt, de.dataset.acc];
  const box = document.createElement('div'); box.className = 'card'; box.innerHTML = '<span class="tag">관심</span><button class="btn pri">시작</button><div class="lvl">IH</div>'; view.appendChild(box);
  const nav = document.querySelector('nav.bot'), cur = document.querySelector('nav.bot [aria-current="page"]');
  for (const th of ['light', 'dark']) for (const ac of ['teal', 'blue', 'purple', 'orange', 'pink']) {
    de.dataset.lt = th; de.dataset.acc = ac;
    const g = e => getComputedStyle(e), tag = box.querySelector('.tag'), pri = box.querySelector('.btn'), lv = box.querySelector('.lvl');
    const r = Math.min(cr(g(pri).backgroundColor, g(pri).color), cr(g(tag).backgroundColor, g(tag).color), cr(g(box).backgroundColor, g(lv).color), cr(g(nav).backgroundColor, g(cur).color));
    out.push([th + '/' + ac, Math.round(r * 100) / 100]);
  }
  de.dataset.lt = keep[0]; de.dataset.acc = keep[1]; box.remove(); return out; });
is(contrast.every(([, r]) => r >= 4.5), '강조색 5 × 테마 2 — 글자 대비 4.5:1 이상 (' + contrast.map(([k, r]) => k + ' ' + r).join(' · ') + ')');
await pg.click('[data-set="accent"][data-v="blue"]'); await pg.waitForTimeout(80);
is((await attrs()).acc === 'blue' && await pg.evaluate(() => getComputedStyle(document.querySelector('[data-set="theme"][aria-pressed="true"]')).backgroundColor) === 'rgb(29, 78, 216)', '강조색 파랑 → 고른 칸 색이 바뀐다');
let ov = await pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
is(ov <= 0, '390px 휴대폰 · 아주 큰 글자 — 설정 화면이 옆으로 넘치지 않는다 (' + ov + 'px)');
await pg.click('[data-set="theme"][data-v="dark"]'); await pg.waitForTimeout(60);
ov = 0; for (const p of ['set', 'home', 'vocab', 'book', 'chat', 'opic', 'more', 'pguide']) { ov = Math.max(ov, await pg.evaluate(p => { go(p); return document.documentElement.scrollWidth - document.documentElement.clientWidth; }, p)); }
is(ov <= 0, '다크 · 아주 큰 글자로 여덟 화면 — 어디도 옆으로 넘치지 않는다 (' + ov + 'px)');
is(pe10.length === 0, '설정을 바꾼 채 화면을 돌아도 JS 에러 0' + (pe10.length ? ' → ' + pe10[0] : ''));
await pg.evaluate(() => go('set'));

/* 표시 */
await pg.click('#srm'); await pg.waitForTimeout(60);
is((await S(pg)).showRoman === false && await pg.evaluate(() => document.getElementById('srm').getAttribute('aria-pressed')) === 'false', '병음·가나 끄기 — 켬/끔은 aria-pressed');
await pg.evaluate(() => go('book')); await pg.waitForTimeout(80);
const rv = await pg.evaluate(() => ({ roman: [...document.querySelectorAll('#view .roman')].filter(e => e.offsetParent).length, pr: [...document.querySelectorAll('#view .pr')].filter(e => e.offsetParent).length }));
is(rv.roman === 0 && rv.pr > 0, '표현집 — 병음은 숨고 한글 발음은 남는다 (' + JSON.stringify(rv) + ')');
await pg.evaluate(() => go('set')); await pg.click('#sp'); await pg.evaluate(() => go('book')); await pg.waitForTimeout(80);
is(!(await pg.$('#view .pr')), '한글 발음 끄기 → 숨는다');
await pg.evaluate(() => go('set')); await pg.click('#srm'); await pg.click('#sp');
await pg.click('[data-set="dirPhrase"][data-v="t"]'); await pg.click('[data-set="autoRepeat"][data-v="3"]'); await pg.waitForTimeout(50);
await pg.evaluate(() => { SES = null; window.__SPOKE = []; go('home'); }); await pg.click('[data-act="start"], [data-act="extra"]'); await pg.waitForTimeout(200);
const c11 = await pg.evaluate(() => SES.list[0]); let spk = await spoken();
is(await pg.evaluate(() => document.querySelector('[data-x="front"]').textContent) === c11.t && !(await text(pg)).includes(c11.ko), '표현 카드 외국어 → 뜻 — 외국어가 앞, 뜻은 숨김');
is(spk.length === 3 && spk.every(x => x === c11.t), '카드가 나오면 저절로 읽는다 · 반복 3번 (' + spk.length + ')');
await pg.click('[data-act="show"]'); await pg.waitForTimeout(100);
is((await text(pg)).includes(c11.ko) && (await spoken()).length === 3, '뜻 보기 → 뜻이 나온다 (다시 읽지 않는다)');
await pg.evaluate(() => go('set')); await pg.click('#sap'); await pg.click('[data-set="dirPhrase"][data-v="ko"]'); await pg.waitForTimeout(50);
is(await pg.evaluate(() => [...document.querySelectorAll('[data-set="autoRepeat"]')].every(b => b.disabled)), '자동 듣기를 끄면 반복 칸은 잠긴다');
await pg.evaluate(() => { SES = null; window.__SPOKE = []; go('home'); }); await pg.click('[data-act="start"], [data-act="extra"]'); await pg.click('[data-act="show"]'); await pg.waitForTimeout(150);
is((await spoken()).length === 0, '자동 듣기 끔 → 정답 보기에서도 읽지 않는다');
await pg.click('#view [data-act="say"]'); await pg.waitForTimeout(150);
is((await spoken()).length === 1, '듣기 단추는 그대로 한 번 읽는다');
await pg.evaluate(() => { SES = null; setPref('autoPlay', true); setPref('autoRepeat', 1); setPref('dirVocab', 'ko'); window.__SPOKE = []; go('vocab'); }); await pg.click('[data-act="vstart"]'); await pg.waitForTimeout(150);
const wv = await pg.evaluate(() => VS.list[0]);
is(await pg.evaluate(() => document.querySelector('[data-x="front"]').textContent) === wv.ko && !(await text(pg)).includes(wv.t) && (await spoken()).length === 0, '단어 카드 뜻 → 외국어 — 뜻이 앞, 단어는 숨기고 읽지 않는다');
await pg.click('[data-act="vflip"]'); await pg.waitForTimeout(150);
is((await text(pg)).includes(wv.t) && (await spoken()).join() === wv.t, '뒤집으면 단어가 나오고 그때 읽는다');
await pg.click('[data-act="vstop"]');

/* 학습 */
await pg.evaluate(() => go('set')); await pg.click('[data-act="slang"][data-l="zh"]'); await pg.waitForTimeout(60);
at = await attrs(); st = await S(pg);
is(st.lang === 'zs' && at.langs === 'zs,en,ja' && st.langsOn.join() === 'zs,en,ja', '쓰는 언어에서 지금 언어(번체)를 빼면 숨기고 첫 남은 언어(간체)로');
for (const l of ['zs', 'en']) await pg.click('[data-act="slang"][data-l="' + l + '"]');
await pg.click('[data-act="slang"][data-l="ja"]'); await pg.waitForTimeout(80);
st = await S(pg);
is(st.langsOn.join() === 'ja' && st.lang === 'ja' && await pg.evaluate(() => document.getElementById('langs').hidden), '마지막 한 언어는 못 뺀다 · 하나만 남으면 언어 칸을 숨긴다');
for (const l of ['zh', 'zs', 'en']) await pg.click('[data-act="slang"][data-l="' + l + '"]');
await pg.waitForTimeout(50);
is((await attrs()).langs === 'zh,zs,en,ja' && (await S(pg)).lang === 'ja', '다시 켜면 돌아온다 (고른 언어는 그대로)');
await pg.selectOption('#dg', '20'); await pg.selectOption('#spg', 'vocab'); await pg.click('[data-set="quizLen"][data-v="5"]');
await pg.click('[data-act="stopic"][data-id="time"]'); await pg.click('[data-act="stopic"][data-id="food"]'); await pg.waitForTimeout(80);
st = await S(pg);
is(st.dailyGoal === 20 && st.startPage === 'vocab' && st.quizLen === 5 && st.vTopics.join() === 'time,food', '하루 목표 · 시작 화면 · 퀴즈 문항 수 · 관심 주제를 기억한다');
await pg.evaluate(() => go('home')); await pg.waitForTimeout(60);
const goal = await pg.evaluate(() => (document.querySelector('[data-x="goal"]') || {}).innerText || '');
is(/오늘 목표/.test(goal) && /\/ 20장/.test(goal), '첫 화면에 «오늘 목표 N / 20장» (' + goal.replace(/\n/g, ' ') + ')');
await pg.evaluate(() => go('vocab')); await pg.waitForTimeout(60);
const sc10 = await pg.evaluate(() => { const a = vScope(S.lang); return { n: a.length, tps: [...new Set(a.map(w => w.tp))].sort().join() }; });
is(sc10.tps === 'food,time' && /관심 주제 2개/.test(await text(pg)), '단어장 기본 범위 = 관심 주제 (' + sc10.n + '개)');
await pg.click('[data-act="vquiz"]'); await pg.waitForTimeout(80);
is(await pg.evaluate(() => VQZ.qs.length === 5 && VQZ.qs.every(q => ['time', 'food'].includes(q.w.tp))), '퀴즈 5문제 · 관심 주제에서만');
await pg.evaluate(() => { VQZ = null; });
await pg.waitForTimeout(1700);
await pg.reload({ waitUntil:'domcontentloaded' }); await pg.waitForTimeout(1200);
at = await attrs();
is(at.page === 'vocab' && at.lt === 'dark' && at.fs === 'xl', '다시 열면 시작 화면(단어장) · 테마 · 글자 크기가 이어진다');

/* 목소리 — 직접 조절 */
await pg.evaluate(() => go('set')); await pg.selectOption('#pv', 'custom'); await pg.waitForTimeout(80);
is(!!(await pg.$('#vpitch')) && !!(await pg.$('#vrate')) && await pg.evaluate(() => !!document.querySelector('label[for="vpitch"]') && !!document.querySelector('label[for="vrate"]')), '직접 조절 → 높낮이 · 빠르기 막대 (이름표가 붙어 있다)');
await pg.fill('#vpitch', '1.4'); await pg.fill('#vrate', '0.8'); await pg.waitForTimeout(50);
is(await pg.evaluate(() => document.getElementById('vpitchv').textContent) === '1.40', '막대를 움직이면 숫자가 바로 바뀐다');
await pg.selectOption('#rt', '1'); await pg.waitForTimeout(50);
await pg.evaluate(() => { window.__SPOKE = []; }); await pg.click('[data-act="vtest"]'); await pg.waitForTimeout(200);
spk = await pg.evaluate(() => window.__SPOKE.slice(-1)[0]);
is(spk && spk.pitch === 1.4 && spk.rate === 0.8 && spk.lang === 'ja-JP', '들어 보기 — 높낮이 1.4 · 빠르기(듣기 속도 1 × 0.8)가 소리에 걸린다 (' + JSON.stringify(spk) + ')');
is(await pg.evaluate(() => { setPref('vPitch', 9); setPref('vRate', -3); return [S.vPitch, S.vRate].join(); }) === '1.6,0.6', '범위 밖 값은 묶는다 (높낮이 1.6 · 빠르기 0.6)');

/* 관리 — 초기화 · 내보내기 · 가져오기 */
const rec = s => JSON.stringify([s.items, s.vitems, s.days, s.custom, s.opicLog]);
st = await S(pg); const recBefore = rec(st);
is(Object.keys(st.items).length >= 1 && Object.keys(st.vitems).length >= 1 && Object.keys(st.days).length >= 1, '(준비) 학습 기록이 있다 — 카드 ' + Object.keys(st.items).length + ' · 단어 ' + Object.keys(st.vitems).length + ' · 날짜 ' + Object.keys(st.days).length);
const ex = JSON.parse(await pg.evaluate(() => exportSettings()));
is(ex.app === 'lingo-settings' && ex.settings.persona === 'custom' && !('items' in ex.settings) && !('vitems' in ex.settings) && !('days' in ex.settings) && !('items' in ex), '내보내기 — 설정 열쇠만 (학습 기록 없음)');
dlg.ans = false; await pg.evaluate(() => go('set')); await pg.click('[data-act="sreset"]'); await pg.waitForTimeout(80);
is(dlg.n === 1 && (await S(pg)).persona === 'custom', '초기화는 먼저 묻는다 — 취소하면 그대로');
dlg.ans = true; await pg.click('[data-act="sreset"]'); await pg.waitForTimeout(100);
st = await S(pg); at = await attrs();
is(st.persona === 'auto' && st.theme === 'light' && st.fontSize === 'md' && st.startPage === 'home' && st.vTopics.length === 0 && st.autoPlay === true && at.lt === 'light' && at.fs === 'md', '초기화 → 설정이 기본값으로 · 화면도 바로');
is(rec(st) === recBefore, '초기화해도 학습 기록(카드·단어·날짜·내 표현·OPIc)은 그대로');
await pg.fill('#seti', '{이건 설정이 아님'); await pg.click('[data-act="simp"]'); await pg.waitForTimeout(60);
is(/읽지 못했습니다/.test(await pg.evaluate(() => document.getElementById('smsg').textContent)) && rec(await S(pg)) === recBefore, '깨진 글 → «읽지 못했습니다» · 아무것도 안 바뀐다');
await pg.fill('#seti', JSON.stringify({ items: {}, vitems: {}, days: {}, custom: [] })); await pg.click('[data-act="simp"]'); await pg.waitForTimeout(60);
is(/가져올 수 있는 설정이 없습니다/.test(await pg.evaluate(() => document.getElementById('smsg').textContent)) && rec(await S(pg)) === recBefore, '학습 기록 열쇠만 든 글 → 거절 · 기록은 그대로');
const badImp = { app:'lingo-settings', items:{}, settings: { theme:'neon', fontSize:'xl', accent:'pink', vPitch: 9, vRate:'abc', autoRepeat: 7, quizLen:'20', langsOn:['xx', 'en', 'en'], vTopics:['time', 'nope'], voice:{ zh:'tw1', xx:'y', en: 5 }, autoPlay:'yes', persona:'robot', items:{ 'zh:p:x':{ b:6 } }, vitems:{}, days:{}, hacker: 1 } };
await pg.fill('#seti', JSON.stringify(badImp)); await pg.click('[data-act="simp"]'); await pg.waitForTimeout(80);
st = await S(pg); const msg = await pg.evaluate(() => document.getElementById('smsg').textContent);
is(st.fontSize === 'xl' && st.accent === 'pink' && st.vPitch === 1.6 && st.quizLen === 20 && st.langsOn.join() === 'en' && st.lang === 'en' && st.vTopics.join() === 'time' && JSON.stringify(st.voice) === '{"zh":"tw1"}',
  '가져오기 — 맞는 값은 걸고, 범위 값은 묶고(높낮이 9 → 1.6), 목록은 아는 것만 (언어 · 주제 · 목소리)');
is(st.theme === 'light' && st.vRate === 1 && st.autoRepeat === 1 && st.autoPlay === true && st.persona === 'auto' && !('hacker' in st), '가져오기 — 허용 목록 밖(neon · 7 · robot · "yes" · 글자 빠르기)과 모르는 열쇠는 버린다');
is(rec(st) === recBefore && /건너뛰었습니다/.test(msg), '가져오기는 학습 기록을 만지지 않는다 · 건너뛴 개수를 말한다 (' + msg + ')');
await pg.setInputFiles('#setf', { name:'lingo-settings.json', mimeType:'application/json', buffer: Buffer.from(JSON.stringify({ settings: { theme:'dark', langsOn:['zh', 'zs', 'en', 'ja'] } })) }); await pg.waitForTimeout(250);
st = await S(pg);
is(st.theme === 'dark' && (await attrs()).lt === 'dark' && st.langsOn.length === 4 && rec(st) === recBefore, '파일에서 가져오기도 같은 검사 · 바로 적용');
await pg.click('[data-act="sexpt"]'); await pg.waitForTimeout(60);
is(JSON.parse(await pg.inputValue('#setx')).settings.theme === 'dark', '«글로 보기» — 지금 설정을 글로 보여 준다');
await pg.waitForTimeout(1700);
const up10 = await pg.evaluate(() => window.__L.calls.filter(c => c.op === 'upsert').slice(-1)[0]);
is(up10 && up10.row.data.theme === 'dark' && up10.row.data.items['zh:p:x'] && up10.row.email === 'eng@test.local', '설정도 같은 서버 행(lingo_state)에 — 새 표 없음 · 기록과 함께');
is(await pg.evaluate(() => [...document.querySelectorAll('#view .sw, #view .seg button, #view .accs button')].every(b => b.hasAttribute('aria-pressed'))) && await pg.evaluate(() => [...document.querySelectorAll('#view select, #view input, #view textarea')].every(e => e.id && document.querySelector('label[for="' + e.id + '"]'))), '켬/끔·고르기 칸은 aria-pressed · 입력 칸마다 이름표(label for)');
is(pe10.length === 0, 'JS 에러 0' + (pe10.length ? ' → ' + pe10[0] : ''));
await ctx.close();

await browser.close(); srv.close();
console.log(fail ? `\n❌ t-lingo: ${pass} 통과 · ${fail} 실패` : `\n✅ t-lingo: ${pass}/${pass} 통과`);
process.exit(fail ? 1 : 0);
