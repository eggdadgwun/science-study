/* 콘텐츠 글(js/content/*.js)을 단원·문제로 바꿈.
   @단원id | 이모지 | 제목        # 주제   ~그림   설명   = 공식   * 용어: 뜻
   E 예제  > 풀이                ! 실수 → 바른 것      o 맞는 말   x 틀린 말 → 고친 것
   예제 파일(ex*.js): @단원id N = 처음 예제는 주제 N 의 것   #N = 주제 고르기   + 자세한 설명   풀이 단계는 " ;; " 로 나눔
   유도 파일(why*.js): % 식 :: 까닭 (식 없이 까닭만도 됨)   & 어디서 왔는지
   그림 파일(pic*.js): ^ 만화 칸 토큰 | 말   $ 연도 | 인물 | 토큰 (기원 장면)   : 예제 장면 토큰(예제 순서대로)   그 뒤의 ~그림 은 그 예제의 풀이 그림. 토큰은 js/scene.js, 풀이 그림은 js/pics2.js
   ? 문제  > 정답 | 오답 | 오답 | 오답   - 해설         o x ? 뒤의 숫자는 관련 주제 번호. 언어는 " // " 로 나눔 */
(function (G) {
  const MS = G.MS, L = MS.L, { list, item, pair } = MS.picItems;
  MS.courses = [
    ['g7', 1, 'Grade 7', '과학과 기술', 'Science and Technology'], ['g8', 2, 'Grade 8', '과학과 기술', 'Science and Technology'],
    ['snc1w', 3, 'SNC1W', '과학', 'Science'], ['snc2d', 4, 'SNC2D', '과학 (Academic)', 'Science, Academic'],
    ['sbi3u', 5, 'SBI3U', '생물학 11', 'Biology 11'], ['sch3u', 5, 'SCH3U', '화학 11', 'Chemistry 11'], ['sph3u', 5, 'SPH3U', '물리학 11', 'Physics 11'],
    ['sbi4u', 6, 'SBI4U', '생물학 12', 'Biology 12'], ['sch4u', 6, 'SCH4U', '화학 12', 'Chemistry 12'], ['sph4u', 6, 'SPH4U', '물리학 12', 'Physics 12'], ['ses4u', 6, 'SES4U', '지구과학 12', 'Earth and Space Science 12']
  ].map(([id, g, code, ko, en]) => ({ id, g, code, name: L(code + ' ' + ko, code + ' ' + en) }));
  const two = s => { const i = s.indexOf(' // '); return i < 0 ? L(s.trim(), s.trim()) : L(s.slice(0, i).trim(), s.slice(i + 4).trim()); };
  const both = (v, f) => { const a = f(v.ko), b = f(v.en); return a.map((x, i) => L(x, b[i])); };
  const arrow = v => both(v, s => { const i = s.indexOf(' → '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 3)]; });
/* 칸마다 "한국어//English". "이름//name: 값//value" 도 됨. 앞 토큰(상태·값·방향)과 이모지는 영어에도 그대로 붙음 */
  const EMO1 = /^((?:\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}])[\uFE0F\u200D\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}]*\s*)/u;
  const cut2 = (v, tail) => { const i = v.indexOf('//'); if (i < 0) return [v, v]; const a = v.slice(0, i), m = /: |=/.exec(v.slice(i)), again = v.indexOf('//', i + 2) >= 0;
    if (m && (again || (tail && !/: |=/.test(a)))) { const k = i + m.index, p = cut2(v.slice(0, k)), q = cut2(v.slice(k + m[0].length)); return [p[0] + m[0] + q[0], p[1] + m[0] + q[1]]; }
    const c = /: |=/.exec(a); if (c && !m && !/[가-힣]/.test(v.slice(0, c.index))) { const q = cut2(v.slice(c.index + c[0].length)), h = v.slice(0, c.index + c[0].length); return [h + q[0], h + q[1]]; }
    const b = v.slice(i + 2), e = EMO1.exec(a); return [a, e && !EMO1.test(b) ? e[1] + b : b]; };
  const cellwise = (s, kind) => { const n = { jars: 1, line: 1, vec: 2 }[kind] || 0, tail = /^(vs|rows|time|bars|pie)$/.test(kind), a = s.split(/( ; | > | \| )/).map(v => { const k = /^[RLUD=] /.test(v) ? 1 : n, m = k && v.includes('//') ? new RegExp('^(?:\\S+ ){' + k + '}').exec(v) : null, h = m ? m[0] : '', q = cut2(v.slice(h.length), tail); return [h + q[0], h + q[1]]; }); return L(a.map(v => v[0]).join('').trim(), a.map(v => v[1]).join('').trim()); };
  MS.units = []; let u, cur = null, exi = -1, exn = null;
  (G.SCI || []).join('\n').split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    const ex = /^@(\S+) (\d)$/.exec(line), pickT = /^#(\d)$/.exec(line);
    if (ex) { u = MS.units.find(x => x.id === ex[1]); if (!u) throw new Error('no unit ' + line); u.examples.forEach(e => { e.topic = ex[2] - 1; }); cur = null; return; }
    if (pickT) { exi = -1; exn = null; cur = u.topics[pickT[1] - 1]; if (!cur) throw new Error('no topic ' + u.id + line); return; }
    if (line[0] === '@') cur = null;
    if (line[0] === '@' && !line.includes(' | ')) { u = MS.units.find(x => x.id === line.slice(1).trim()); if (!u) throw new Error('no unit ' + line); return; }
    if (line[0] === '@') { const [id, icon, title] = line.slice(1).split(' | '); MS.units.push({ id: id.trim(), icon: icon.trim(), title: two(title), course: id.split('-')[0], topics: [], terms: [], examples: [], traps: [], ox: [], mcq: [], gens: [] }); u = MS.units[MS.units.length - 1]; return; }
    const T = cur || u.topics[u.topics.length - 1]; const m = /^([#=*E!ox?>+%&-])(\d?) (.*)$/.exec(line);
    if (line[0] === '^') { const i = line.indexOf(' | '); (T.comic = T.comic || []).push({ s: line.slice(1, i).trim(), t: two(line.slice(i + 3)) }); return; }
    if (line[0] === '$') { const [y, nm, s] = line.slice(1).split(' | '), c = cellwise(y.trim()); T.past = { y: c, n: cellwise(nm), s: s.trim() }; return; }
    if (line[0] === ':') { const k = u.topics.indexOf(T); exn = u.examples.filter(e => e.topic === k)[++exi]; if (!exn) throw new Error('no example ' + u.id + ' ' + line); exn.scene = line.slice(1).trim(); return; }
    if (line[0] === '~' && exn) { const s = line.indexOf(' '), v = cellwise(line.slice(s + 1), line.slice(1, s)); exn.pic = { kind: line.slice(1, s), ko: v.ko, en: v.en }; return; }
    if (line[0] === '~') { const s = line.indexOf(' '), v = two(line.slice(s + 1)); T.pic = { kind: line.slice(1, s), ko: v.ko, en: v.en }; return; }
    if (!m) { T.body.push({ t: two(line) }); return; }
    const v = two(m[3]), topic = m[2] ? +m[2] - 1 : undefined;
    switch (m[1]) {
      case '#': u.topics.push({ h: v, body: [] }); break;
      case '%': { const f = s => { const i = s.indexOf(' :: '); return i < 0 ? ['', s] : [s.slice(0, i), s.slice(i + 4)]; }, a = f(v.ko), b = f(v.en); (T.why = T.why || []).push({ f: a[0] ? L(a[0], b[0] || a[0]) : null, t: L(a[1], b[1]) }); break; }
      case '&': T.from = v; break;
      case '+': T.body.push({ t: v }); break;
      case '=': T.body.push({ f: 1, t: v }); break;
      case '*': { const [w, d] = both(v, pair); u.terms.push({ w, d, topic: u.topics.length - 1 }); break; }
      case 'E': u.examples.push({ q: v, steps: [], topic: u.topics.indexOf(T) }); u.last = 'E'; break;
      case '!': { const [bad, good] = arrow(v); u.traps.push({ bad, good }); break; }
      case 'o': u.ox.push({ ok: true, t: v, topic }); break;
      case 'x': { const [t, why] = arrow(v); u.ox.push({ ok: false, t, why, topic }); break; }
      case '?': u.mcq.push({ q: v, topic }); u.last = '?'; break;
      case '>': if (u.last === 'E') u.examples[u.examples.length - 1].steps.push(...both(v, s => s.split(' ;; '))); else u.mcq[u.mcq.length - 1].choices = both(v, s => list(s, ' | ')); break;
      case '-': u.mcq[u.mcq.length - 1].explain = v; break;
    }
  });
  const unit = MS.unit = id => MS.units.find(u => u.id === id);
  /* 숫자 문제 생성기 연결. MS.gen[단원] = [[수준, 함수]] */
  Object.keys(MS.gen || {}).forEach(id => { const u = unit(id); if (!u) throw new Error('gen: no unit ' + id); u.gens = MS.gen[id]; });

  /* 고정 문제. 답 섞기는 꺼낼 때 함 */
  const FULL = (t) => L(t.w.ko === t.w.en ? t.w.ko : t.w.ko + ' (' + t.w.en + ')', t.w.en);
  const near = (arr, i) => arr.slice(i + 1).concat(arr.slice(0, i));
  const build = u => {
    const out = [], add = (level, id, topic, q, right, wrongs, explain) => out.push({ id: u.id + ':' + id, unit: u.id, level, topic, q, pool: [right, ...wrongs], explain });
    u.terms.forEach((t, i) => {
      const rest = near(u.terms, i), ex = L(FULL(t).ko + ': ' + t.d.ko, t.w.en + ': ' + t.d.en);
      add(0, 'w' + i, t.topic, L('다음 뜻에 맞는 용어는?\n“' + t.d.ko + '”', 'Which term matches this meaning?\n“' + t.d.en + '”'), FULL(t), rest.map(FULL), ex);
      add(0, 'd' + i, t.topic, L('‘' + FULL(t).ko + '’의 뜻은?', 'What does “' + t.w.en + '” mean?'), t.d, rest.map(r => r.d), ex);
    });
    const yes = u.ox.filter(q => q.ok), no = u.ox.filter(q => !q.ok);
    yes.forEach((q, i) => add(1, 'o' + i, q.topic, L('옳은 설명을 고르세요. (' + u.title.ko + ' ' + (i + 1) + ')', 'Choose the true statement. (' + u.title.en + ' ' + (i + 1) + ')'), q.t, no.map(n => n.t), L('나머지는 틀렸어요.\n' + no.slice(0, 3).map(n => '• ' + n.why.ko).join('\n'), 'The others are false.\n' + no.slice(0, 3).map(n => '• ' + n.why.en).join('\n'))));
    no.forEach((q, i) => add(1, 'x' + i, q.topic, L('틀린 설명을 고르세요. (' + u.title.ko + ' ' + (i + 1) + ')', 'Choose the false statement. (' + u.title.en + ' ' + (i + 1) + ')'), q.t, yes.map(n => n.t), L('바르게 고치면: ' + q.why.ko, 'Corrected: ' + q.why.en)));
    /* 순서 그림과 짝 그림에서 만드는 문제 */
    u.topics.forEach((T, k) => {
      const p = T.pic; if (!p) return;
      const cut = (g, sep) => list(p[g], sep), nm = s => item(s).s;
      if (p.kind === 'flow' || p.kind === 'cycle') {
        const a = cut('ko', ' > ').map((s, i) => L(nm(s), nm(cut('en', ' > ')[i]))); if (a.length < 5) return;
        a.forEach((s, i) => { const n = a[(i + 1) % a.length]; if (p.kind === 'flow' && i === a.length - 1) return; add(1, 's' + k + '.' + i, k, L('[' + T.h.ko + '] 순서에서 ‘' + s.ko + '’ 바로 다음은?', '[' + T.h.en + '] What comes right after “' + s.en + '”?'), n, a.filter(x => x !== s && x !== n), L(a.map(x => x.ko).join(' → '), a.map(x => x.en).join(' → '))); });
      }
      if (p.kind === 'rows') {
        const a = cut('ko', ' ; ').map((s, i) => { const x = pair(s), y = pair(cut('en', ' ; ')[i]); return [L(nm(x[0]), nm(y[0])), L(x[1], y[1])]; }); if (a.length < 4) return;
        a.forEach(([s, v], i) => add(1, 'r' + k + '.' + i, k, L('[' + T.h.ko + '] ‘' + s.ko + '’에 알맞은 것은?', '[' + T.h.en + '] Which one goes with “' + s.en + '”?'), v, near(a, i).map(x => x[1]), L(s.ko + ' → ' + v.ko, s.en + ' → ' + v.en)));
      }
    });
    u.mcq.forEach((q, i) => add(2, 'm' + i, q.topic, q.q, q.choices[0], q.choices.slice(1), q.explain));
    return out;
  };
  MS.units.forEach(u => { u.fixed = build(u); });
  /* 보기 네 개를 골라 섞음 */
  const deal = f => { const c = [f.pool[0]].concat(MS.shuffle(f.pool.slice(1)).slice(0, 3)), m = MS.shuffle(c); return { id: f.id, unit: f.unit, level: f.level, topic: f.topic, q: f.q, choices: m, answer: m.indexOf(c[0]), explain: f.explain }; };
  const make = (u, g) => { const [level, f, topic] = u.gens[g], q = f(); return Object.assign(q, { id: u.id + ':g' + g + ':' + q.q.en, unit: u.id, level, topic, gen: g }); };
  /* 연습 문제 n개: 고정 문제와 숫자 문제를 섞음 */
  MS.practice = (id, lv, n, avoid = new Set()) => {
    const u = unit(id), gs = u.gens.map((g, i) => i).filter(i => u.gens[i][0] === lv), out = [], seen = new Set(avoid);
    const put = q => { if (seen.has(q.id)) return false; seen.add(q.id); out.push(q); return true; };
    for (let k = 0, guard = 0; gs.length && k < Math.ceil(n / 2) && guard < 60; guard++) if (put(make(u, gs[k % gs.length]))) k++;
    MS.shuffle(u.fixed.filter(f => f.level === lv && !seen.has(f.id))).slice(0, n - out.length).forEach(f => put(deal(f)));
    for (let guard = 0; gs.length && out.length < n && guard < 200; guard++) put(make(u, MS.pick(gs)));
    return MS.shuffle(out);
  };
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 2147483629; return h + 1; };
  const seeded = (s, f) => { MS.setSeed(hash(s)); for (let i = 0; i < 5; i++) MS.rnd(); try { return f(); } finally { MS.setSeed(null); } };
  /* 문제은행: 늘 같은 문제. 고정 문제 전부 + 숫자 문제 종류마다 per 개 */
  const cache = {};
  MS.bankOf = (id, lv, per = 10) => cache[id + lv + '.' + per] || (cache[id + lv + '.' + per] = seeded('bank' + id + lv, () => {
    const u = unit(id), out = u.fixed.filter(f => f.level === lv).map(deal), seen = new Set();
    u.gens.forEach((g, i) => { if (g[0] === lv) for (let n = 0, guard = 0; n < per && guard < per * 20; guard++) { const q = make(u, i); if (!seen.has(q.id)) { seen.add(q.id); out.push(q); n++; } } });
    return MS.shuffle(out).map((q, i) => Object.assign(q, { b: i }));
  }));
  /* 비슷한 문제: 같은 생성기 → 같은 주제 → 같은 단원·수준 */
  MS.similar = (it, avoid = new Set()) => {
    const u = unit(it.unit), src = it.src || it.id; let q;
    if (it.gen !== undefined) for (let n = 0; n < 60; n++) { q = make(u, it.gen); if (q.id !== it.id && !avoid.has(q.id)) break; }
    else {
      const all = u.fixed.filter(f => f.level === it.level && f.id !== it.id), free = all.filter(f => !avoid.has(f.id)), pool = free.length ? free : all, close = pool.filter(f => f.topic !== undefined && f.topic === it.topic);
      q = deal(MS.pick(close.length ? close : pool));
    }
    return Object.assign(q, { src });
  };
  /* 실전 시험: 과목마다 고정 4회, 회차끼리 겹치지 않음. 용어 6 · 이해 8 · 적용 6 */
  MS.EXAMS = 4; MS.EXAM_PLAN = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2];
  const exams = {};
  MS.examOf = (course, n) => {
    if (!exams[course]) exams[course] = seeded('exam' + course, () => {
      const us = MS.units.filter(u => u.course === course), left = us.map(u => [0, 1, 2].map(l => MS.shuffle(MS.bankOf(u.id, l, 6)))), sets = []; let turn = 0;
      for (let e = 0; e < MS.EXAMS; e++) sets.push(MS.EXAM_PLAN.map(lv => { for (const l of [lv, 1, 0, 2]) for (let k = 0; k < us.length; k++) { const p = left[(turn + k) % us.length][l]; if (p.length) { turn += k + 1; return Object.assign({}, p.pop(), { b: undefined }); } } }));
      return sets;
    });
    return exams[course][n].map(q => Object.assign({}, q));
  };
  MS.randomExam = course => { const us = MS.shuffle(MS.units.filter(u => u.course === course)), seen = new Set(); return MS.EXAM_PLAN.map((lv, i) => { for (let k = 0; k < us.length * 3; k++) { const q = MS.practice(us[(i + k) % us.length].id, (lv + Math.floor(k / us.length)) % 3, 1, seen)[0]; if (q) { seen.add(q.id); return q; } } }).filter(Boolean); };
  /* 서술형: 용어를 자기 말로 설명 + 틀린 문장 고치기 + 숫자 문제 */
  MS.written = id => {
    const u = unit(id), t = MS.pick(u.terms), x = MS.pick(u.ox.filter(q => !q.ok)), g = u.gens.findIndex(v => v[0] === 2), one = (id2, level, topic, q, a, explain) => ({ id: u.id + ':e' + id2, unit: u.id, level, topic, q, choices: [a], answer: 0, explain });
    const out = [one('t' + u.terms.indexOf(t), 0, t.topic, L('‘' + FULL(t).ko + '’을(를) 자기 말로 설명하고, 예를 하나 들어 보세요.', 'Explain “' + t.w.en + '” in your own words and give one example.'), t.d, u.topics[t.topic].body[0].t), one('x' + u.ox.indexOf(x), 1, x.topic, L('다음 문장에서 틀린 곳을 찾아 바르게 고치고 까닭을 쓰세요.\n“' + x.t.ko + '”', 'Find the error in this sentence, correct it and explain why.\n“' + x.t.en + '”'), x.why, x.topic === undefined ? x.why : u.topics[x.topic].body[0].t)];
    return g < 0 ? out : out.concat(make(u, g));
  };
})(typeof window !== 'undefined' ? window : globalThis);
