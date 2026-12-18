/* ============================================================================
   한글 발음 표기 (v214) — 병음 → 한글(성조 포함) · 로마자(일본어) → 한글
   ⚠ «비슷한 소리»를 보여 주는 보조 표기다 — 정확한 발음은 「듣기」가 정본이다. 화면에도 그렇게 적는다.
   ⚠ 순수 함수만 둔다(DOM 없음) — tests/t-lingo.mjs 가 node 에서 그대로 부른다.
   영어는 철자와 소리가 규칙으로 안 맞아 여기서 만들지 않는다 — 「발음 자세히」(AI)가 맡는다.
   ============================================================================ */
(function(root){
var CHO = {'':11,'ㄱ':0,'ㄲ':1,'ㄴ':2,'ㄷ':3,'ㄸ':4,'ㄹ':5,'ㅁ':6,'ㅂ':7,'ㅃ':8,'ㅅ':9,'ㅆ':10,'ㅇ':11,'ㅈ':12,'ㅉ':13,'ㅊ':14,'ㅋ':15,'ㅌ':16,'ㅍ':17,'ㅎ':18};
function setCho(s, c){                 /* 첫 글자의 초성만 갈아 끼운다(이아 → 쟈 처럼 모음 묶음은 표에서 이미 한 글자) */
  if(!s) return s; var k = s.charCodeAt(0) - 0xAC00; if(k < 0 || k > 11171) return s;
  var jong = k % 28, jung = Math.floor(k / 28) % 21;
  return String.fromCharCode(0xAC00 + (CHO[c] * 21 + jung) * 28 + jong) + s.slice(1);
}
function addJong(s, j){                /* 마지막 글자에 받침(ㄴ 4 · ㄹ 8 · ㅁ 16 · ㅅ 19)을 붙인다 — 이미 있으면 낱자로 */
  if(!s) return s; var last = s.charCodeAt(s.length - 1) - 0xAC00;
  if(last < 0 || last > 11171 || last % 28) return s + ({4:'ㄴ',8:'ㄹ',16:'ㅁ',19:'ㅅ'}[j]);
  return s.slice(0, -1) + String.fromCharCode(0xAC00 + last + j);
}

/* ---------- 중국어: 병음 → 한글 ---------- */
var ZH_INI = {b:'ㅂ',p:'ㅍ',m:'ㅁ',f:'ㅍ',d:'ㄷ',t:'ㅌ',n:'ㄴ',l:'ㄹ',g:'ㄱ',k:'ㅋ',h:'ㅎ',j:'ㅈ',q:'ㅊ',x:'ㅅ',zh:'ㅈ',ch:'ㅊ',sh:'ㅅ',r:'ㄹ',z:'ㅉ',c:'ㅊ',s:'ㅆ'};
var ZH_FIN = {a:'아',o:'오',e:'어',ai:'아이',ei:'에이',ao:'아오',ou:'어우',an:'안',en:'언',ang:'앙',eng:'엉',ong:'옹',er:'얼',
  i:'이',ia:'야',ie:'예',iao:'야오',iu:'이우',ian:'이엔',in:'인',iang:'양',ing:'잉',iong:'융',
  u:'우',ua:'와',uo:'워',uai:'와이',ui:'웨이',uan:'완',un:'운',uang:'왕',ueng:'웡',
  'ü':'위','üe':'위에','üan':'위안','ün':'윈',v:'위',ve:'위에'};
var ZH_Y = {yi:'이',ya:'야',ye:'예',yao:'야오',you:'여우',yan:'옌',yin:'인',yang:'양',ying:'잉',yong:'융',yu:'위',yue:'위에',yuan:'위안',yun:'윈',
  wu:'우',wa:'와',wo:'워',wai:'와이',wei:'웨이',wan:'완',wen:'원',wang:'왕',weng:'웡'};
var ZERO = {a:1,o:1,e:1,ai:1,ei:1,ao:1,ou:1,an:1,en:1,ang:1,eng:1,er:1};
var TONE = {'̄':1,'́':2,'̌':3,'̀':4};
function zhSyl(ini, fin){
  if(ini === 'y' || ini === 'w') return ZH_Y[ini + fin] || null;
  if(!ini) return ZERO[fin] ? ZH_FIN[fin] : null;
  if(!(ini in ZH_INI)) return null;
  var f = fin;
  if(/^(j|q|x)$/.test(ini) && /^u/.test(f)) f = 'ü' + f.slice(1);     /* ju = jü */
  if(/^(n|l)$/.test(ini) && /^(ue|ve)$/.test(f)) f = 'üe';
  var v = ZH_FIN[f]; if(!v) return null;
  if(/^(zh|ch|sh|r|z|c|s)$/.test(ini) && f === 'i') v = '으';           /* zhi chi shi ri zi ci si */
  if(/^(j|q|x)$/.test(ini) && /^(o|e|a|ou|en|eng|ong|an|ang|ai|ao)$/.test(f)) return null;
  return setCho(v, ZH_INI[ini]);
}
var INIS = ['zh','ch','sh','b','p','m','f','d','t','n','l','g','k','h','j','q','x','r','z','c','s','y','w',''];
var FINS = Object.keys(ZH_FIN).concat(['ue']).sort(function(a, b){ return b.length - a.length; });
/* 한 «낱말»(공백 사이)을 음절로 쪼갠다 — 가운데에 모음으로 시작하는 음절이 적은 쪽을 고른다(dàngāo = dàn·gāo) */
function zhSplit(w){
  var memo = {};
  function go(i){
    if(i === w.length) return { cost:0, parts:[] };
    if(i in memo) return memo[i];
    var best = null;
    for(var a = 0; a < INIS.length; a++){
      var ini = INIS[a]; if(w.substr(i, ini.length) !== ini) continue;
      for(var b = 0; b < FINS.length; b++){
        var fin = FINS[b], j = i + ini.length; if(w.substr(j, fin.length) !== fin) continue;
        var h = zhSyl(ini, fin); if(!h) continue;
        var rest = go(j + fin.length); if(!rest) continue;
        var cost = rest.cost + (ini === '' && i > 0 ? 3 : 0) + 1;
        if(!best || cost < best.cost) best = { cost:cost, parts:[{ s:i, e:j + fin.length, h:h }].concat(rest.parts) };
      }
    }
    memo[i] = best; return best;
  }
  return go(0);
}
/* 병음 문장 → [{h:한글, t:성조(0~4)} 또는 {raw:그대로}] */
function zhToHangul(py){
  var out = [];
  String(py || '').split(/(\s+|[,.?!，。？！、;:：；'’"“”()（）-]+)/).forEach(function(tok){
    if(!tok) return;
    if(/^[\s,.?!，。？！、;:：；'’"“”()（）-]+$/.test(tok)){ out.push({ raw:tok }); return; }
    var base = '', tones = [];
    Array.from(tok).forEach(function(ch){
      var d = ch.normalize('NFD'), t = 0, keep = '';
      Array.from(d).forEach(function(c){ if(TONE[c]) t = TONE[c]; else keep += c; });
      keep = keep.normalize('NFC').toLowerCase(); if(keep === 'ü' || keep === 'v') keep = 'ü';
      base += keep; tones.push(t);
    });
    var sp = /^[a-zü]+$/.test(base) ? zhSplit(base) : null, er = false;
    /* 儿化(본토 북방 · v220) — 一点儿 yìdiǎnr · 哪儿 nǎr: 끝의 r 은 앞 음절의 ㄹ 받침으로 */
    if(!sp && /^[a-zü]+r$/.test(base) && base.length > 2){ sp = zhSplit(base.slice(0, -1)); er = !!sp; }
    if(!sp){ out.push({ raw:tok }); return; }
    sp.parts.forEach(function(p){
      var t = 0; for(var k = p.s; k < p.e; k++) if(tones[k]) t = tones[k];
      out.push({ h:p.h, t:t });
    });
    if(er){ var z = out[out.length - 1]; z.h = addJong(z.h, 8); }
  });
  return out;
}

/* ---------- 일본어: 로마자(헵번) → 한글 ---------- */
var JA_C = {k:'ㅋ',g:'ㄱ',s:'ㅅ',sh:'ㅅ',z:'ㅈ',j:'ㅈ',t:'ㅌ',ch:'ㅊ',ts:'ㅆ',d:'ㄷ',n:'ㄴ',h:'ㅎ',f:'ㅎ',b:'ㅂ',p:'ㅍ',m:'ㅁ',y:'',r:'ㄹ',w:'',v:'ㅂ','':''};
var JA_V = {a:'아',i:'이',u:'우',e:'에',o:'오'};
var JA_YV = {a:'야',u:'유',o:'요',e:'예'};
var JA_CS = ['ky','gy','sh','ch','ts','ny','hy','my','ry','by','py','j','f','k','g','s','z','t','d','n','h','b','p','m','y','r','w','v',''];
var LONG = {'ā':'a','ī':'i','ū':'u','ē':'e','ō':'o','â':'a','î':'i','û':'u','ê':'e','ô':'o'};
function jaToHangul(ro){
  var src = String(ro || ''), s = src.toLowerCase(), out = '', i = 0;
  while(i < s.length){
    var ch = s[i], longV = false;
    /* 받침 — ん(n 뒤가 모음·y 가 아니거나 ' 로 끊길 때) · っ(같은 자음 두 번, tch) */
    if(ch === 'n' && (i + 1 >= s.length || !/[aiueoyāīūēōâîûêô]/.test(s[i + 1]))){
      out = addJong(out, /^[bmp]/.test(s[i + 1] || '') ? 16 : 4); i++; if(s[i] === "'") i++; continue;
    }
    if(/[bcdfghjkmprstvwz]/.test(ch) && (s[i + 1] === ch || (ch === 't' && s.substr(i + 1, 2) === 'ch'))){ out = addJong(out, 19); i++; continue; }
    var m = null;
    for(var a = 0; a < JA_CS.length; a++){
      var c = JA_CS[a]; if(s.substr(i, c.length) !== c) continue;
      var v = s[i + c.length]; if(v == null) continue;
      if(LONG[v]){ longV = true; v = LONG[v]; }
      if(!JA_V[v]) continue;
      m = { c:c, v:v, len:c.length + 1 }; break;
    }
    if(!m){ out += ch === '-' ? '' : src[i]; i++; continue; }
    var syl, c0 = m.c, v0 = m.v;
    if(c0.length === 2 && c0[1] === 'y'){ syl = setCho(JA_YV[v0] || JA_V[v0], JA_C[c0[0]] || ''); }
    else if(c0 === 'sh'){ syl = setCho(v0 === 'i' ? '이' : (JA_YV[v0] || JA_V[v0]), JA_C[c0]); }   /* sha 샤 · sho 쇼 */
    else if(c0 === 'ch' || c0 === 'j'){ syl = setCho(JA_V[v0], JA_C[c0]); }                           /* cho 초 · jo 조 */
    else if(c0 === 'y'){ syl = JA_YV[v0] || JA_V[v0]; }
    else if(c0 === 'w'){ syl = v0 === 'a' ? '와' : JA_V[v0]; }
    else if(c0 === 'f' && v0 === 'u'){ syl = '후'; }
    else {
      var vv = JA_V[v0];
      if(v0 === 'u' && /^(s|ts|z)$/.test(c0)) vv = '으';                    /* su 스 · tsu 쓰 · zu 즈 */
      syl = setCho(vv, JA_C[c0]);
    }
    out += syl + (longV ? 'ー' : '');
    i += m.len;
    /* ou · ei 같은 장음 표기(ō 없이 쓴 경우)는 그대로 둔다 — 원문 로마자를 따른다 */
  }
  return out;
}

var api = { zhToHangul:zhToHangul, jaToHangul:jaToHangul, setCho:setCho, addJong:addJong };
if(typeof module !== 'undefined' && module.exports) module.exports = api;
root.PRON = api;
})(typeof window !== 'undefined' ? window : this);
