/* 응용 카드와 새 서술형. 글은 js/content/apply*.js (APL), js/content/essay*.js (ESY). 말은 "한국어 // English", 그림 안은 [한국어~English]
   응용 카드 (단원마다 3장, 개념 바로 다음 화면)
     @단원   # 제목   k 1,3 (쓰는 개념 번호)   ~그림종류 내용   S 상황   ? 문제 (첫째는 본문제, 나머지 둘은 바꿔 풀기)
     - 계획   > 식 || 영어 식 :: 까닭   ^ 검산   ! 흔한 실수 → 바른 것   * 한 줄 정리   --- 아래는 음성 대본 (js/talk.js 의 : $ ? 줄)
   심화 카드 (단원마다 2장, 응용 다음 화면): js/content/deep*.js (DEP). 형식은 응용 카드와 같고, 쓰는 개념이 둘 이상
   시험 심화 문제: 같은 파일의 DXQ. 중간·기말고사에만 나옴. 형식은 아래 서술형과 같고, 영역 뒤에 주제를 "T1,3" 처럼 여러 개 적음
   응용·심화 객관식 (단원마다 3 + 3문제): js/content/hard*.js (HRD). 단원 시험과 중간·기말고사에 나옴
     @단원   a1 문제 (a 응용 → 적용 A, d 심화 → 탐구 T. 뒤는 주제 번호, 심화는 "d1,3" 처럼 둘 이상)   ~그림종류 내용   > 정답 | 오답 | 오답 | 오답   - 해설
   서술형 (단원마다 10문제)
     @단원   T1 문제 (영역 T·C·A 와 주제 번호)   ~그림종류 내용   + 채점 기준 한 줄에 1점   = 수준 4 모범 답안 */
(function (G) {
  const MS = G.MS, L = MS.L, unit = MS.unit, { two, figOf } = MS.paperText;
  const lines = (a, f) => (a || []).join('\n').split('\n').forEach(s => { s = s.trim(); if (s) f(s); });
  const step = s => { const k = s.indexOf(' :: '); if (k < 0) return { f: null, t: two(s) }; const f = s.slice(0, k).split(' || '); return { f: L(f[0].trim(), (f[1] || f[0]).trim()), t: two(s.slice(k + 4)) }; };

  MS.units.forEach(u => { u.apply = []; u.deep = []; u.essays = []; u.deepq = []; u.hard = []; });
  let u, c, q, talk;
  const cards = (src, key) => lines(src, s => {
    const h = s[0], r = s.slice(1).trim(), fail = () => { throw new Error('apply: ' + (u && u.id) + ' ' + s.slice(0, 60)); };
    if (h === '@') { u = unit(r); if (!u) fail(); return; }
    if (h === '#') { c = { name: two(r), use: [], fig: null, hook: null, ex: [], plan: [], check: null, bad: null, sum: null, talk: { name: two(r).ko, lines: [] } }; talk = false; u[key].push(c); return; }
    if (s === '---') { talk = true; return; }
    if (talk) { const x = MS.talk.line(s); if (!x) fail(); c.talk.lines.push(x); return; }
    if (h === 'k') c.use = r.split(',').map(n => n - 1);
    else if (h === '~') c.fig = figOf(r);
    else if (h === 'S') c.hook = two(r);
    else if (h === '?') { q = { q: two(r), steps: [] }; c.ex.push(q); }
    else if (h === '-') c.plan.push(two(r));
    else if (h === '>') q.steps.push(step(r));
    else if (h === '^') c.check = two(r);
    else if (h === '!') { const v = two(r), a = v.ko.split(' → '), b = v.en.split(' → '); if (a.length !== 2 || b.length !== 2) fail(); c.bad = { bad: L(a[0], b[0]), good: L(a[1], b[1]) }; }
    else if (h === '*') c.sum = two(r);
    else fail();
  });
  cards(G.APL, 'apply'); cards(G.DEP, 'deep');
  const essays = (src, key, mark) => lines(src, s => {
    const m = /^([TCA])([\d,]+) (.*)$/.exec(s), r = s.slice(1).trim();
    if (s[0] === '@') { u = unit(r); if (!u) throw new Error('essay: ' + s); }
    else if (m) { const at = m[2].split(',').map(n => n - 1); if (at.some(i => !u.topics[i])) throw new Error('essay: ' + u.id + ' ' + s.slice(0, 40)); q = { id: u.id + ':' + mark + u[key].length, unit: u.id, topic: at[0], topics: at, tier: key === 'deepq' ? 'deep' : 'apply', cat: m[1], q: two(m[3]), fig: null, pts: [], model: null }; u[key].push(q); }
    else if (s[0] === '~') q.fig = figOf(r);
    else if (s[0] === '+') q.pts.push(two(r));
    else if (s[0] === '=' && !q.model) q.model = two(r);
    else throw new Error('essay: ' + u.id + ' ' + s.slice(0, 40));
  });
  essays(G.ESY, 'essays', 'e'); essays(G.DXQ, 'deepq', 'd');
  lines(G.HRD, s => {
    const m = /^([ad])([\d,]+) (.*)$/.exec(s), r = s.slice(1).trim(), fail = () => { throw new Error('hard: ' + (u && u.id) + ' ' + s.slice(0, 50)); };
    if (s[0] === '@') { u = unit(r); if (!u) fail(); }
    else if (m) { const at = m[2].split(',').map(n => n - 1), deep = m[1] === 'd'; if (at.some(i => !u.topics[i])) fail(); q = { id: u.id + ':h' + u.hard.length, unit: u.id, level: 2, topic: at[0], topics: at, tier: deep ? 'deep' : 'apply', cat: deep ? 'T' : 'A', q: two(m[3]), fig: null, pool: null, explain: null }; u.hard.push(q); }
    else if (s[0] === '~') q.fig = figOf(r);
    else if (s[0] === '>' && !q.pool) q.pool = r.split(' | ').map(two);
    else if (s[0] === '-' && !q.explain) q.explain = two(r);
    else fail();
  });
  /* 고른 번호의 서술형으로 만든 연습 시험지 */
  MS.essayPaper = (id, from, to) => ({ mc: [], match: null, calc: [], short: unit(id).essays.slice(from, to) });
})(typeof window !== 'undefined' ? window : globalThis);
