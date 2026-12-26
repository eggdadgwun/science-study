(function () {
  'use strict';
  const MS = window.MS, A = MS.art, app = document.getElementById('app');
  const KEY = 'sciencestudy.v1';
  const LEVELS = [['용어', 'Terms'], ['이해', 'Understanding'], ['적용', 'Application']];

  /* ---------- 저장 / storage ---------- */
  const fresh = () => ({ stats: {}, wrong: [], tests: [], days: {}, unit: {}, solved: {} });
  let db = { lang: 'ko', cur: 0, users: [{ name: '학생 1', data: fresh() }, { name: '학생 2', data: fresh() }] };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.users) db = s; } catch (e) { /* 저장소를 못 쓰면 메모리만 사용 */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* ignore */ } };
  const me = () => { const d = db.users[db.cur].data; d.unit = d.unit || {}; d.solved = d.solved || {}; d.exams = d.exams || {}; return d; };
  const ava = i => db.users[i].avatar === undefined ? i : db.users[i].avatar;
  const mark = (id, key, v) => { const u = me().unit[id] || (me().unit[id] = {}); u[key] = v; save(); };
  const T = (ko, en) => (db.lang === 'ko' ? ko : en);
  const P = v => (v && typeof v === 'object') ? (v[db.lang] || v.ko || v.en || '') : String(v);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

  /* ---------- 수식 표시 / math formatting (입력은 항상 escape) ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = v => {
    let s = esc(P(v));
    s = s.replace(/√\(([^()]*)\)/g, '√<span class="ov">$1</span>');
    s = s.replace(/\^\(([^()]*)\)/g, '<sup>$1</sup>').replace(/\^(-?\d+|[A-Za-z])/g, '<sup>$1</sup>').replace(/_\(([^()]*)\)/g, '<sub>$1</sub>').replace(/([A-Za-zλ])_(max|[가-힣]+|[⊥∥]|[A-Za-z0-9])/g, '$1<sub>$2</sub>');
    s = s.replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>');
    return s.replace(/(^|[\s(=,|>±])-(?=[\d√(<])/g, '$1−').replace(/<sup>-/g, '<sup>−').replace(/ - /g, ' − ').replace(/\n/g, '<br>');
  };

  /* ---------- 문제 / questions ---------- */
  const unit = MS.unit;
  const GRADES = [1, 2, 3, 4, 5, 6];
  const gname = g => 'Grade ' + (g + 6);
  const course = id => MS.courses.find(c => c.id === id);
  const groups = g => MS.courses.filter(c => c.g === g).map(c => ({ c, units: MS.units.filter(u => u.course === c.id) }));
  const tabUnits = g => groups(g).flatMap(x => x.units);
  const emoji = (id, small) => '<span class="emo' + (small ? ' small' : '') + '" aria-hidden="true">' + unit(id).icon + '</span>';
  const picOf = (u, i) => { const p = u.topics[i] && u.topics[i].pic; return p ? MS.picFig(p, db.lang) : ''; };
  const body = t => t.body.map(b => (b.f ? '<div class="ex">' : '<p>') + fmt(b.t) + (b.f ? '</div>' : '</p>')).join('');
  /* 오답 상세 해설: 내 답과 정답 → 풀이 → 관련 개념 그림 */
  const detail = (it, picked) => {
    const u = unit(it.unit), t = u.topics[it.topic];
    return '<details class="detail"><summary>🔎 ' + T('자세한 설명 보기', 'Explain it in detail') + '</summary>' +
      (picked === null || picked === undefined ? '' : '<p class="vs"><span class="x">❌ ' + T('내가 고른 답', 'You picked') + ': ' + fmt(it.choices[picked]) + '</span><span class="o">⭕ ' + T('정답', 'Answer') + ': ' + fmt(it.choices[it.answer]) + '</span></p>') +
      '<ol class="steps"><li><b>✏️ ' + T('이 문제의 풀이', 'This question') + '</b><p>' + fmt(it.explain) + '</p></li>' +
      (t ? '<li><b>💡 ' + T('관련 개념', 'The idea behind it') + ' · ' + fmt(t.h) + '</b>' + picOf(u, it.topic) + body(t) + '</li>' : '<li><a href="#/unit/' + u.id + '">📖 ' + T('개념 다시 보기', 'Review the concepts') + '</a></li>') + '</ol></details>';
  };
  const makeSet = (id, lv, n) => MS.practice(id, lv, n);
  const TYPES = [[MS.L('과학 용어', 'Science vocabulary'), MS.L('영어 용어까지 함께 외우면 수업이 쉬워져요.', 'Learn the exact words your teacher uses.')], [MS.L('개념 이해', 'Understanding ideas'), MS.L('맞는 말과 틀린 말을 가르는 까닭을 찾아요.', 'Look for the reason a statement is true or false.')], [MS.L('적용과 계산', 'Applying and calculating'), MS.L('아는 것과 구할 것을 먼저 적어요.', 'Write down what you know and what you need.')]];

  function record(item, ok) {
    const d = me(), k = item.unit + ':' + item.level;
    const s = d.stats[k] || (d.stats[k] = { total: 0, right: 0, recent: [] });
    s.total++; s.right += ok ? 1 : 0; s.recent = s.recent.concat(ok ? 1 : 0).slice(-10);
    d.days[today()] = (d.days[today()] || 0) + 1;
    const i = d.wrong.findIndex(w => w.id === (item.src || item.id));
    if (ok && item.b !== undefined) { const a = d.solved[k] || (d.solved[k] = []); if (!a.includes(item.b)) a.push(item.b); }
    if (ok && i >= 0) d.wrong.splice(i, 1);
    if (!ok && i < 0 && !item.src) d.wrong.unshift(item);
    d.wrong = d.wrong.slice(0, 100);
    save();
  }
  const mastered = k => { const s = me().stats[k]; return s && s.recent.length >= 10 && s.recent.filter(Boolean).length >= 8; };

  /* ---------- 화면 / views ---------- */
  let session = null, timer = null;
  const stop = () => { clearInterval(timer); timer = null; };
  const go = h => { if (location.hash === h) route(); else location.hash = h; };

  function header() {
    document.documentElement.lang = db.lang;
    document.getElementById('brand').innerHTML = A.owl('happy', 'logo') + '<span>' + T('수리 과학', 'Suri Science') + '</span>';
    document.getElementById('nav').innerHTML = [['#/', '🏠', T('홈', 'Home')], ['#/mock', '📝', T('실전 시험', 'Exam')], ['#/wrong', '🔁', T('오답노트', 'Review')], ['#/progress', '🏆', T('내 기록', 'My page')]]
      .map(([h, i, n]) => '<a href="' + h + '"' + ((location.hash || '#/') === h ? ' class="on"' : '') + '><i>' + i + '</i>' + n + '</a>').join('');
    document.getElementById('me').innerHTML = A.avatar(ava(db.cur));
    const sel = document.getElementById('user');
    sel.innerHTML = db.users.map((u, i) => '<option value="' + i + '"' + (i === db.cur ? ' selected' : '') + '>' + esc(u.name) + '</option>').join('');
    document.getElementById('lang').textContent = db.lang === 'ko' ? 'EN' : '한';
  }

  /* 점수·연속학습·배지 / XP, streak, badges */
  const totals = () => Object.values(me().stats).reduce((a, s) => ({ n: a.n + s.total, r: a.r + s.right }), { n: 0, r: 0 });
  const xp = () => { const t = totals(); return t.r * 10 + (t.n - t.r) * 2; };
  const streak = () => {
    let n = 0; const d = new Date(), key = () => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    if (!me().days[key()]) d.setDate(d.getDate() - 1);
    while (me().days[key()]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };
  const badges = () => {
    const t = totals(), stars = Object.keys(me().stats).filter(mastered).length;
    return [['🌱', T('첫 문제', 'First question'), t.n >= 1], ['✏️', T('정답 10개', '10 correct'), t.r >= 10], ['🚀', T('정답 50개', '50 correct'), t.r >= 50], ['💎', T('정답 200개', '200 correct'), t.r >= 200], ['🔥', T('7일 연속', '7-day streak'), streak() >= 7], ['📝', T('첫 실전 시험', 'First exam'), me().tests.length > 0], ['⭐', T('첫 별', 'First star'), stars >= 1], ['👑', T('별 10개', '10 stars'), stars >= 10]];
  };
  const stars = id => [0, 1, 2].map(l => '<b class="' + (mastered(id + ':' + l) ? 'on' : '') + '">★</b>').join('');
  const done = id => { const u = me().unit[id] || {}; return [u.c, [0, 1, 2].every(l => me().stats[id + ':' + l]), u.e, u.best >= 60].filter(Boolean).length; };

  let gradeTab = 1;
  function home() {
    const d = me(), count = d.days[today()] || 0, x = xp(), lv = Math.floor(x / 200) + 1, pct = Math.min(100, count * 5);
    app.innerHTML = '<section class="hero">' + A.owl(count >= 20 ? 'cheer' : 'happy') + '<div><div class="bubble">' + (count >= 20 ? T('오늘 목표 달성! 정말 멋져요 🎉', 'Goal reached today! 🎉') : count ? T('좋아요! ' + (20 - count) + '문제만 더 풀면 오늘 목표예요.', (20 - count) + ' more to reach today’s goal!') : T('안녕! 오늘은 어떤 모험을 해 볼까?', 'Hi! Which adventure today?')) + '</div>' +
      '<div class="chips"><span>⭐ Lv.' + lv + '</span><span>✨ ' + x + ' XP</span><span>🔥 ' + streak() + T('일', ' days') + '</span></div></div>' +
      '<div class="ring" style="--p:' + pct + '"><span>' + count + '<small>/20</small></span></div></section>' +
      gradeTabs() +
      groups(gradeTab).map(({ c, units }) => '<h3 class="ribbon">' + esc(P(c.name)) + '</h3><div class="units">' + units.map((u, i) =>
        '<a class="unit" href="#/unit/' + u.id + '"><em>' + String(i + 1).padStart(2, '0') + '</em>' + emoji(u.id) + '<strong>' + esc(P(u.title)) + '</strong>' + (db.lang === 'ko' ? '<small>' + esc(u.title.en) + '</small>' : '') + '<span class="stars">' + stars(u.id) + '</span><span class="bar"><i style="width:' + done(u.id) * 25 + '%"></i></span></a>').join('') + '</div>').join('');
    onGrade(home);
  }
  const gradeTabs = () => '<div class="tabs grades">' + GRADES.map(g => '<button data-grade="' + g + '" class="' + (g === gradeTab ? 'on' : '') + '">' + gname(g) + '</button>').join('') + '</div>';
  const onGrade = f => app.querySelectorAll('[data-grade]').forEach(b => b.onclick = () => { gradeTab = +b.dataset.grade; db.users[db.cur].grade = gradeTab; save(); f(); });

  /* 개념 화면: 주제(설명 + 유도·기원 + 예제) → 용어 카드 → 실수·OX */
  const topicView = (u, i) => '<section class="card concept"><h4><span class="num">' + (i + 1) + '</span>' + fmt(u.topics[i].h) + '</h4>' + picOf(u, i) + body(u.topics[i]) + u.terms.filter(t => t.topic === i).map(t => '<p>🔤 <b>' + fmt(t.w) + (db.lang === 'ko' && t.w.ko !== t.w.en ? ' <span lang="en">(' + esc(t.w.en) + ')</span>' : '') + '</b> — ' + fmt(t.d) + '</p>').join('') + '</section>';
  /* 유도와 기원: 한 단계씩 까닭, 처음 알아낸 이야기 */
  /* 4칸 만화: 홀수 칸은 학생의 동물, 짝수 칸은 부엉이가 말함 */
  const comicView = t => t.comic ? '<div class="toon">' + t.comic.map((p, i) => '<figure><b>' + (i + 1) + '</b>' + MS.scene.panel(p.s, ['day', 'lab', 'room', 'lab'][i % 4]) + '<figcaption class="' + (i % 2 ? 'r' : '') + '">' + MS.scene.face(i % 2 ? (i === t.comic.length - 1 ? 'cheer' : 'owl') : 'me', ava(db.cur)) + '<p>' + fmt(p.t) + '</p></figcaption></figure>').join('') + '</div>' : '';
  const whySteps = t => '<ol class="steps-why">' + t.why.map(s => '<li>' + (s.f ? '<small>' + fmt(s.t) + '</small><div>' + fmt(s.f) + '</div>' : '<div class="say">' + fmt(s.t) + '</div>') + '</li>').join('') + '</ol>';
  const whyView = t => t.why ? '<section class="card concept"><h4>🧩 ' + T('왜 그럴까? 만화로 보는 유도', 'Why is it so? The idea in a comic') + '</h4>' + comicView(t) + '<details class="more"' + (t.why.some(s => s.f) ? ' open' : '') + '><summary>📐 ' + T('차근차근 정리하기', 'Step by step') + '</summary>' + whySteps(t) + '</details><div class="from"><b>🏛️ ' + T('역사 한 장면', 'A scene from history') + '</b>' + (t.past ? '<div class="stagebox">' + MS.scene.past(P(t.past.y), t.past.n.en, t.past.s) + '<div class="plate"><b>' + fmt(t.past.y) + '</b> ' + fmt(t.past.n) + '</div></div>' : '') + '<p>' + fmt(t.from) + '</p></div></section>' : '';
  const canSay = 'speechSynthesis' in window;
  const wordView = u => '<section class="card concept"><h4>🔤 ' + T('용어 카드', 'Word cards') + '</h4><p class="muted">' + T('뜻을 먼저 떠올린 뒤 카드를 눌러 확인해요. 🔊 를 누르면 영어 발음이 나와요.', 'Recall the meaning, then tap to check.') + '</p><div class="words">' + u.terms.map((t, i) => '<details class="word"><summary><span>' + fmt(t.w) + (db.lang === 'ko' && t.w.ko !== t.w.en ? '<small lang="en">' + esc(t.w.en) + '</small>' : '') + '</span>' + (canSay ? '<button data-say="' + i + '" aria-label="' + T('영어 발음 듣기', 'Hear it') + '">🔊</button>' : '') + '</summary><p>' + fmt(t.d) + '</p>' + (db.lang === 'ko' ? '<p class="muted small" lang="en">' + esc(t.d.en) + '</p>' : '') + '</details>').join('') + '</div></section>';
  const exView = (u, i) => { const list = u.examples.filter(e => e.topic === i); return '<section class="card concept"><h4>✏️ ' + T('이 개념의 예제', 'Examples for this idea') + ' <small class="muted">' + list.length + T('개', '') + '</small></h4><p class="muted">' + T('먼저 스스로 생각해 본 뒤 풀이를 열어 보세요.', 'Think first, then open the solution.') + '</p>' + list.map((e, k) => '<div class="exam1"><p class="ask"><span class="num">' + (k + 1) + '</span> ' + fmt(e.q) + '</p>' + (e.scene ? MS.scene.strip(e.scene) : '') + '<details class="sol"><summary>👀 ' + T('그림으로 풀이 보기', 'See the solution in pictures') + '</summary>' + (e.pic ? MS.picFig(e.pic, db.lang) : '') + '<ol>' + e.steps.map(s => '<li>' + fmt(s) + '</li>').join('') + '</ol></details></div>').join('') + '</section>'; };
  const checkView = u => '<section class="card concept"><h4>⚠️ ' + T('자주 하는 실수', 'Common mistakes') + '</h4>' + u.traps.map(t => '<div class="duo"><p class="no">❌ ' + fmt(t.bad) + '</p><p class="yes">⭕ ' + fmt(t.good) + '</p></div>').join('') + '</section><section class="card concept"><h4>⭕❌ ' + T('맞을까, 틀릴까?', 'True or false?') + '</h4>' + MS.shuffle(u.ox).map(q => '<div class="ox" data-ok="' + (q.ok ? 1 : 0) + '"><p>' + fmt(q.t) + '</p><button data-ox="1" aria-label="' + T('맞아요', 'True') + '">⭕</button><button data-ox="0" aria-label="' + T('틀려요', 'False') + '">❌</button><div class="why" hidden><p>' + (q.ok ? '⭕ ' + T('맞는 말이에요.', 'True.') : '❌ ' + T('틀린 말이에요.', 'False.') + ' ' + fmt(q.why)) + '</p></div></div>').join('') + '</section>';

  /* 문제집 흐름: 개념 → 유형 → 서술형 → 단원 마무리 */
  let unitTab = 'concept', lastUnit = '', slide = 0, bankLv = null;
  function unitView(id) {
    const u = unit(id); if (!u) return home();
    if (lastUnit !== id) { unitTab = 'concept'; slide = 0; bankLv = null; lastUnit = id; }
    const info = me().unit[id] || {};
    const tabs = [['concept', '📖', T('개념', 'Concepts')], ['types', '🎯', T('유형', 'Types')], ['essay', '✍️', T('서술형', 'Written')], ['final', '🏁', T('마무리', 'Unit test')]];
    let html = '';
    if (unitTab === 'concept') {
      const n = u.topics.length, total = n + 2, last = slide === total - 1;
      const parts = [[0, '🖼️', T('개념·예제', 'Ideas')], [n, '🔤', T('용어', 'Words')], [n + 1, '⚠️', T('실수·OX', 'Mistakes')]];
      const at = parts.filter(p => p[0] <= slide).length - 1;
      html = '<div class="tabs parts">' + parts.map(([s, i, t], k) => '<button data-slide="' + s + '" class="' + (k === at ? 'on' : '') + '">' + i + ' ' + t + '</button>').join('') + '</div><div class="dots">' + Array.from({ length: total }, (_, i) => '<i class="' + (i <= slide ? 'sel' : '') + '"></i>').join('') + '</div>' +
        (slide < n ? topicView(u, slide) + whyView(u.topics[slide]) + exView(u, slide) : slide === n ? wordView(u) : checkView(u)) +
        '<div class="actions">' + (slide ? '<button id="cprev">← ' + T('이전', 'Back') + '</button>' : '') + (last ? '<button class="primary grow" id="check">✅ ' + T('알겠어요! 확인 문제 3개', 'Got it! 3 quick questions') + '</button>' : '<button class="primary grow" id="cnext">' + T('다음', 'Next') + ' →</button>') + '</div>';
    }
    if (unitTab === 'types' && bankLv !== null) {
      const all = MS.bankOf(id, bankLv), got = me().solved[id + ':' + bankLv] || [];
      html = '<div class="actions"><button id="bankback">← ' + T('유형 목록', 'Types') + '</button></div><section class="card center"><h4>' + T(...LEVELS[bankLv]) + ' · ' + esc(P(TYPES[bankLv][0])) + '</h4><p>' + T('맞힌 문제', 'Solved') + ' <b>' + got.length + '</b> / ' + all.length + '</p><span class="bar"><i style="width:' + Math.round(100 * got.length / all.length) + '%"></i></span><div class="sets">' +
        Array.from({ length: Math.ceil(all.length / 10) }, (_, s) => { const part = all.slice(s * 10, s * 10 + 10), n = part.filter(q => got.includes(q.b)).length; return '<button data-set="' + s + '" class="' + (n === part.length ? 'full' : '') + '"><b>' + (s * 10 + 1) + '–' + (s * 10 + part.length) + '</b><small>' + (n === part.length ? '⭐' : n + '/' + part.length) + '</small></button>'; }).join('') + '</div></section>';
    }
    if (unitTab === 'types' && bankLv === null) html = TYPES.map((ty, l) => {
      const s = me().stats[id + ':' + l];
      return '<button class="card type l' + l + '" data-level="' + l + '"><span class="num">' + T('유형 0', 'Type 0') + (l + 1) + '</span><span class="diff">' + T(...LEVELS[l]) + ' ' + '●'.repeat(l + 1) + '○'.repeat(2 - l) + '</span><strong>' + esc(P(ty[0])) + (mastered(id + ':' + l) ? ' ⭐' : '') + '</strong><span class="tip">💡 ' + fmt(ty[1]) + '</span><small>' +
        (s ? T('정답률 ', 'Accuracy ') + Math.round(100 * s.right / s.total) + '%' : T('아직 안 풀었어요', 'Not started')) + ' · 📚 ' + (me().solved[id + ':' + l] || []).length + '/' + MS.bankOf(id, l).length + '</small></button><div class="actions under"><button data-bank="' + l + '">📚 ' + T('문제은행 ' + MS.bankOf(id, l).length + '문제', MS.bankOf(id, l).length + '-question bank') + '</button></div>';
    }).join('');
    if (unitTab === 'essay') html = '<section class="card center">' + A.owl('think') + '<h4>' + T('풀이 과정을 직접 써 보세요', 'Write out your solution') + '</h4><p>' + T('연습장에 풀이를 쓴 뒤, 모범 답안과 비교해 스스로 채점해요.', 'Solve on paper, then compare with the model answer and grade yourself.') + '</p><button class="primary" id="essay">' + T('서술형 시작', 'Start written questions') + '</button></section>';
    if (unitTab === 'final') html = '<section class="card center">' + A.trophy(info.best >= 90 ? 3 : info.best >= 75 ? 2 : info.best >= 60 ? 1 : 0) + '<h4>' + T('단원 마무리 평가', 'Unit test') + '</h4><p>' + T('10문제 · 100점 만점 · 제출 후 채점', '10 questions · 100 points · graded on submit') + '</p>' + (info.best !== undefined ? '<p>' + T('최고 점수', 'Best score') + ': <b>' + info.best + '</b></p>' : '') + '<button class="primary" id="final">' + T('시험 시작', 'Start test') + '</button></section>';

    app.innerHTML = '<a href="#/" class="back">← ' + T('단원 목록', 'All units') + '</a><div class="unithead">' + emoji(id) + '<div><small>' + esc(P(course(u.course).name)) + '</small><h2>' + esc(P(u.title)) + '</h2>' + (db.lang === 'ko' ? '<p class="muted small">' + esc(u.title.en) + '</p>' : '') + '<span class="stars">' + stars(id) + '</span></div></div>' +
      '<div class="tabs">' + tabs.map(([k, i, n]) => '<button data-tab="' + k + '" class="' + (k === unitTab ? 'on' : '') + '">' + i + ' ' + n + '</button>').join('') + '</div>' + html;
    app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { unitTab = b.dataset.tab; bankLv = null; unitView(id); });
    const back = '#/unit/' + id, on = (e, f) => { const el = document.getElementById(e); if (el) el.onclick = f; };
    app.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { const l = +b.dataset.level; start(makeSet(id, l, 6), { title: TYPES[l][0], back, again: () => makeSet(id, l, 6) }); });
    app.querySelectorAll('[data-bank]').forEach(b => b.onclick = () => { bankLv = +b.dataset.bank; unitView(id); });
    on('bankback', () => { bankLv = null; unitView(id); });
    app.querySelectorAll('[data-set]').forEach(b => b.onclick = () => {
      const s = +b.dataset.set, l = bankLv, get = () => MS.bankOf(id, l).slice(s * 10, s * 10 + 10).map(q => Object.assign({}, q));
      start(get(), { title: MS.L('문제은행 ' + (s * 10 + 1) + '–' + (s * 10 + 10), 'Bank ' + (s * 10 + 1) + '–' + (s * 10 + 10)), back, again: get });
    });
    const turn = s => { slide = s; unitView(id); window.scrollTo(0, 0); };
    on('cnext', () => turn(slide + 1));
    on('cprev', () => turn(slide - 1));
    app.querySelectorAll('[data-slide]').forEach(b => b.onclick = () => turn(+b.dataset.slide));
    app.querySelectorAll('[data-ox]').forEach(b => b.onclick = () => {
      const box = b.parentNode, ok = b.dataset.ox === box.dataset.ok;
      box.classList.add(ok ? 'good' : 'bad'); box.querySelector('.why').hidden = false;
      box.querySelectorAll('button').forEach(x => { x.disabled = true; x.classList.toggle('sel', x === b); });
    });
    app.querySelectorAll('[data-say]').forEach(b => b.onclick = e => { e.preventDefault(); const x = new SpeechSynthesisUtterance(u.terms[+b.dataset.say].w.en); x.lang = 'en-CA'; x.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(x); });
    on('check', () => { mark(id, 'c', 1); start(makeSet(id, 0, 3), { title: MS.L('개념 확인', 'Quick check'), back, again: () => makeSet(id, 0, 3) }); });
    const essay = () => MS.written(id);
    on('essay', () => start(essay(), { title: MS.L('서술형', 'Written answers'), back, again: essay, essay: true }));
    const final = () => MS.shuffle([].concat(...[3, 4, 3].map((n, l) => MS.practice(id, l, n))));
    on('final', () => start(final(), { title: MS.L('단원 마무리', 'Unit test'), back, again: final, minutes: 20, unitId: id }));
  }

  function start(items, opt) {
    stop();
    session = Object.assign({ items, i: 0, picks: items.map(() => null), done: false }, opt);
    if (session.minutes) {
      session.end = Date.now() + session.minutes * 60000;
      timer = setInterval(() => {
        const left = Math.max(0, Math.round((session.end - Date.now()) / 1000)), el = document.getElementById('clock');
        if (el) el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
        if (!left) finish();
      }, 500);
    }
    go('#/play');
  }

  function confetti() {
    const box = document.createElement('div'); box.className = 'confetti';
    box.innerHTML = Array.from({ length: 36 }, (_, i) => '<i style="left:' + Math.random() * 100 + '%;background:' + ['#ff7aa2', '#ffc83d', '#4f7cff', '#35c28f', '#8b6cf6'][i % 5] + ';animation-delay:' + Math.random() * 0.25 + 's"></i>').join('');
    document.body.appendChild(box); setTimeout(() => box.remove(), 1700);
  }

  function play() {
    const s = session; if (!s) return go('#/');
    if (s.done) return result();
    const it = s.items[s.i], pickd = s.picks[s.i], test = !!s.minutes, shown = !test && pickd !== null, last = s.i === s.items.length - 1;
    const good = s.essay ? pickd === it.answer : pickd === it.answer;
    const dots = '<div class="dots">' + s.items.map((q, i) => '<i class="' + (i === s.i ? 'now ' : '') + (s.picks[i] === null ? '' : test ? 'sel' : s.picks[i] === q.answer ? 'good' : 'bad') + '"></i>').join('') + '</div>';
    let combo = 0; for (let i = s.i; i >= 0 && s.picks[i] === s.items[i].answer; i--) combo++;
    const tip = TYPES[it.level][1];
    let mid;
    if (s.essay) {
      mid = !s.revealed ? '<p class="muted">📝 ' + T('연습장에 풀이 과정과 답을 쓰세요.', 'Write your working and answer on paper.') + '</p><button class="primary wide" id="reveal">' + T('모범 답안 보기', 'Show model answer') + '</button>' :
        '<div class="card explain"><b>' + T('모범 답안', 'Model answer') + '</b><ol><li>' + T('답', 'Answer') + ': <mark>' + fmt(it.choices[it.answer]) + '</mark></li><li>' + T('덧붙이면', 'More') + ': ' + fmt(it.explain) + '</li></ol>' +
        (pickd === null ? '<div class="actions"><button id="yes">⭕ ' + T('풀이와 답이 맞았어요', 'I got it right') + '</button><button id="no">❌ ' + T('틀렸거나 부족해요', 'Not quite') + '</button></div>' : '<p>' + (good ? '⭕ ' + T('잘했어요!', 'Well done!') : '❌ ' + T('개념을 다시 보고 한 번 더 써 봐요.', 'Review the idea and try writing it again.')) + '</p>') + '</div>';
    } else {
      mid = '<div class="choices">' + it.choices.map((c, k) => {
        let cls = pickd === k ? 'sel' : '';
        if (shown) cls = k === it.answer ? 'good' : pickd === k ? 'bad' : '';
        return '<button class="' + cls + '" data-k="' + k + '"' + (shown ? ' disabled' : '') + '><em>' + (k + 1) + '</em><span>' + fmt(c) + '</span></button>';
      }).join('') + '</div>' + (shown ? '<div class="feedback ' + (good ? 'good' : 'bad') + '">' + A.owl(good ? 'cheer' : 'sad') + '<div><b>' + (good ? T('정답! +10 XP', 'Correct! +10 XP') + (combo > 1 ? ' 🔥' + combo + T('연속', ' in a row') : '') : T('아쉬워요. 다시 볼까요?', 'So close. Let’s look.')) + '</b><p>' + fmt(it.explain) + '</p>' + (good ? '' : '<p class="muted">💡 ' + fmt(tip) + '</p>') + '</div></div>' + (good ? '' : detail(it, pickd)) : '');
    }
    const ready = test || (s.essay ? pickd !== null : shown);
    app.innerHTML = '<div class="top"><a href="' + s.back + '">✕</a><span>' + esc(P(s.title)) + ' · ' + (s.i + 1) + '/' + s.items.length + '</span>' + (test ? '<b id="clock"></b>' : '<span></span>') + '</div>' + dots +
      '<section class="card q"><span class="tag">' + T(...LEVELS[it.level]) + '</span>' + '<p>' + fmt(it.q) + '</p>' + '</section>' + mid +
      '<div class="actions">' + (test && s.i ? '<button id="prev">' + T('이전', 'Back') + '</button>' : '') +
      (shown && !s.essay ? '<button id="twin"' + (good ? '' : ' class="warn"') + '>👯 ' + (good ? T('쌍둥이 문제', 'Twin question') : T('비슷한 문제로 다시!', 'Try a similar one!')) + '</button>' : '') +
      (!last ? '<button id="next" class="primary grow"' + (ready ? '' : ' disabled') + '>' + T('다음', 'Next') + ' →</button>' : '') +
      (last || test ? '<button id="fin" class="' + (last ? 'primary grow' : '') + '"' + (ready ? '' : ' disabled') + '>' + T(test ? '제출하기' : '결과 보기', test ? 'Submit' : 'See results') + '</button>' : '') + '</div>';
    app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      s.picks[s.i] = +b.dataset.k;
      if (!test) { record(it, s.picks[s.i] === it.answer); if (s.picks[s.i] === it.answer) confetti(); }
      play();
    });
    const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
    const grade = ok => { s.picks[s.i] = ok ? it.answer : -1; if (!it.id.includes(':e')) record(it, ok); else { const d = me(); d.days[today()] = (d.days[today()] || 0) + 1; save(); } if (ok) confetti(); play(); };
    on('reveal', () => { s.revealed = true; play(); });
    on('yes', () => grade(true));
    on('no', () => grade(false));
    on('twin', () => {
      const q = MS.similar(it, new Set(s.items.map(x => x.id)));
      if (s.picks[s.i] === it.answer) delete q.src;
      s.items.splice(s.i + 1, 0, q); s.picks.splice(s.i + 1, 0, null); s.i++; play();
    });
    on('next', () => { s.i++; s.revealed = false; play(); window.scrollTo(0, 0); });
    on('prev', () => { s.i--; play(); });
    on('fin', () => {
      const blank = s.picks.filter(p => p === null).length;
      if (test && blank && !confirm(T('안 푼 문제가 ' + blank + '개 있어요. 제출할까요?', blank + ' unanswered. Submit anyway?'))) return;
      finish();
    });
  }

  const similarSet = list => { const seen = new Set(list.map(q => q.id)); return list.map(q => { const n = MS.similar(q, seen); seen.add(n.id); return n; }); };
  const score = s => s.items.filter((q, i) => s.picks[i] === q.answer).length;
  const points = s => Math.round(100 * score(s) / s.items.length);
  function finish() {
    stop();
    const s = session; if (!s || s.done) return;
    s.done = true;
    if (s.minutes) {
      s.items.forEach((q, i) => record(q, s.picks[i] === q.answer));
      if (s.unitId) mark(s.unitId, 'best', Math.max(points(s), (me().unit[s.unitId] || {}).best || 0));
      else me().tests.unshift({ date: today(), grade: s.grade, right: score(s), total: s.items.length, name: s.name });
      if (s.exam) me().exams[s.exam] = Math.max(points(s), me().exams[s.exam] || 0);
      save();
    }
    if (s.essay) mark(s.items[0].unit, 'e', 1);
    result();
    if (points(s) >= 80) confetti();
  }

  function result() {
    const s = session, r = score(s), pct = points(s);
    app.innerHTML = '<section class="card center">' + A.trophy(pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0) + '<p class="score">' + pct + T('점', ' pts') + '</p><p>' + r + ' / ' + s.items.length + '</p>' + A.owl(pct >= 80 ? 'cheer' : pct >= 50 ? 'happy' : 'think') + '<p>' +
      (pct >= 80 ? T('아주 잘했어요. 다음 단계에 도전!', 'Great work. Try the next step!') : pct >= 50 ? T('좋아요. 틀린 문제를 복습해 봅시다.', 'Good. Review the ones you missed.') : T('개념 그림을 다시 보고 도전해 봐요.', 'Look at the concept pictures and try again.')) +
      '</p><div class="actions mid">' + (r < s.items.length && !s.essay ? '<button class="warn" id="sim">👯 ' + T('틀린 ' + (s.items.length - r) + '문제와 비슷한 문제 풀기', 'Practise ' + (s.items.length - r) + ' similar questions') + '</button>' : '') + (s.again ? '<button class="primary" id="again">' + (s.exam ? T('같은 시험 다시 풀기', 'Retake this exam') : T('새 문제로 다시', 'New questions')) + '</button>' : '') + '<a class="btn" href="' + s.back + '">' + T('돌아가기', 'Back') + '</a></div></section>' +
      s.items.map((q, i) => '<details class="card ' + (s.picks[i] === q.answer ? 'good' : 'bad') + '"' + (s.picks[i] === q.answer ? '' : ' open') + '><summary>' + (s.picks[i] === q.answer ? '⭕' : '❌') + ' ' + (i + 1) + '. ' + fmt(q.q) + '</summary>' + (s.essay ? '' : '<p>' + T('내 답', 'Your answer') + ': ' + (s.picks[i] === null ? '—' : fmt(q.choices[s.picks[i]])) + '</p>') + '<p>' + T('정답', 'Answer') + ': <mark>' + fmt(q.choices[q.answer]) + '</mark></p><p class="muted">' + fmt(q.explain) + '</p>' + (s.picks[i] === q.answer ? '' : detail(q, s.essay ? null : s.picks[i])) + '</details>').join('');
    const sim = document.getElementById('sim');
    if (sim) sim.onclick = () => { const miss = s.items.filter((q, i) => s.picks[i] !== q.answer); start(similarSet(miss), { title: MS.L('비슷한 문제 복습', 'Similar questions'), back: s.back }); };
    const a = document.getElementById('again');
    if (a) a.onclick = () => start(s.again(), { title: s.title, back: s.back, again: s.again, minutes: s.minutes, grade: s.grade, unitId: s.unitId, essay: s.essay, exam: s.exam, name: s.name });
  }

  /* 실전 시험: 과목마다 고정 4회 + 랜덤 */
  function mock() {
    const list = groups(gradeTab).map(x => x.c), key = (c, n) => c.id + '|' + n;
    app.innerHTML = '<section class="hero">' + A.owl('think') + '<div><div class="bubble">' + T('실전처럼! 20문항 · 30분 · 제출 후 채점', 'Real exam: 20 questions · 30 minutes · graded on submit') + '</div></div></section>' + gradeTabs() +
      list.map((c, i) => '<section class="card center"><h4>' + ['🧪', '🔭', '🧬', '🧲'][i % 4] + ' ' + esc(P(c.name)) + '</h4><div class="sets">' +
        Array.from({ length: MS.EXAMS }, (_, n) => { const best = me().exams[key(c, n)]; return '<button data-c="' + i + '" data-n="' + n + '" class="' + (best >= 90 ? 'full' : '') + '"><b>' + T((n + 1) + '회', 'Exam ' + (n + 1)) + '</b><small>' + (best === undefined ? T('도전!', 'Try it!') : (best >= 90 ? '⭐ ' : '') + T('최고 ' + best + '점', 'Best ' + best)) + '</small></button>'; }).join('') +
        '<button data-c="' + i + '"><b>🎲</b><small>' + T('랜덤 시험', 'Random') + '</small></button></div></section>').join('');
    onGrade(mock);
    app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      const c = list[+b.dataset.c], fixed = b.dataset.n !== undefined, n = +b.dataset.n, get = () => (fixed ? MS.examOf(c.id, n) : MS.randomExam(c.id));
      const name = MS.L(c.name.ko + ' ' + (fixed ? (n + 1) + '회' : '랜덤'), c.name.en + (fixed ? ' ' + (n + 1) : ' random'));
      start(get(), { title: MS.L('실전 시험 · ' + name.ko, 'Exam · ' + name.en), back: '#/mock', again: get, minutes: 30, grade: null, name, exam: fixed ? key(c, n) : undefined });
    });
  }

  function wrong() {
    const w = me().wrong;
    app.innerHTML = '<section class="hero">' + A.owl(w.length ? 'think' : 'cheer') + '<div><div class="bubble">' + (w.length ? T('틀린 문제 ' + w.length + '개! 비슷한 문제를 맞히면 사라져요.', w.length + ' to review. Solve a similar one to clear it.') : T('틀린 문제가 없어요. 최고!', 'Nothing to review. Amazing!')) + '</div>' + (w.length ? '<div class="actions"><button class="primary" id="like">👯 ' + T('비슷한 문제로 복습', 'Practise similar ones') + '</button><button id="retry">' + T('틀린 문제 그대로', 'Same questions') + '</button></div>' : '') + '</div></section>' +
      w.map(q => '<section class="card row">' + emoji(q.unit, true) + '<div><small>' + esc(P(unit(q.unit).title)) + ' · ' + T(...LEVELS[q.level]) + '</small><p>' + fmt(q.q) + '</p></div></section>').join('');
    const like = document.getElementById('like');
    if (like) like.onclick = () => { const get = () => similarSet(MS.shuffle(me().wrong).slice(0, 10)); start(get(), { title: MS.L('비슷한 문제 복습', 'Similar questions'), back: '#/wrong' }); };
    const b = document.getElementById('retry');
    if (b) b.onclick = () => start(MS.shuffle(w).slice(0, 10), { title: MS.L('오답 복습', 'Review'), back: '#/wrong' });
  }

  function progress() {
    const d = me();
    const week = Array.from({ length: 7 }, (_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); return { n: d.days[x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate()] || 0, l: (x.getMonth() + 1) + '/' + x.getDate() }; });
    const max = Math.max(20, ...week.map(w => w.n));
    app.innerHTML = '<section class="card center"><div class="avatars">' + A.AVATARS.map(([, k, e], i) => '<button data-ava="' + i + '" title="' + T(k, e) + '" aria-label="' + T(k, e) + '" class="' + (ava(db.cur) === i ? 'on' : '') + '">' + A.avatar(i) + '</button>').join('') + '</div><p><input id="name" maxlength="30" value="' + esc(db.users[db.cur].name) + '"> <button id="rename">' + T('저장', 'Save') + '</button></p></section>' +
      '<section class="card"><h4>📊 ' + T('최근 7일', 'Last 7 days') + '</h4><div class="week">' + week.map(w => '<div><b>' + w.n + '</b><i style="height:' + Math.round(90 * w.n / max) + 'px"></i><small>' + w.l + '</small></div>').join('') + '</div></section>' +
      '<section class="card"><h4>🏅 ' + T('배지', 'Badges') + '</h4><div class="badges">' + badges().map(([i, n, ok]) => '<div class="' + (ok ? 'on' : '') + '"><span>' + i + '</span>' + n + '</div>').join('') + '</div></section>' +
      '<section class="card"><h4>🗺️ ' + T('단원별 기록', 'By unit') + '</h4>' + gradeTabs() + tabUnits(gradeTab).map(u => '<div class="row">' + emoji(u.id, true) + '<div class="grow">' + esc(P(u.title)) + [0, 1, 2].map(l => { const s = d.stats[u.id + ':' + l], v = s ? Math.round(100 * s.right / s.total) : 0; return '<div class="meter"><small>' + T(...LEVELS[l]) + '</small><span class="bar l' + l + '"><i style="width:' + v + '%"></i></span><small>' + (s ? v + '%' : '—') + '</small></div>'; }).join('') + '</div></div>').join('') + '</section>' +
      '<section class="card"><h4>📝 ' + T('실전 시험 기록', 'Exam history') + '</h4>' + (d.tests.length ? '<ul>' + d.tests.slice(0, 20).map(t => '<li>' + t.date + ' · ' + esc(P(t.name)) + ' · ' + t.right + '/' + t.total + '</li>').join('') + '</ul>' : '<p>' + T('기록이 없습니다.', 'No exams yet.') + '</p>') + '</section><p><button id="reset">' + T('이 학생의 기록 지우기', 'Reset this student’s data') + '</button></p>';
    onGrade(progress);
    app.querySelectorAll('[data-ava]').forEach(b => b.onclick = () => { db.users[db.cur].avatar = +b.dataset.ava; save(); route(); });
    document.getElementById('rename').onclick = () => { const v = document.getElementById('name').value.trim(); if (v) { db.users[db.cur].name = v; save(); route(); } };
    document.getElementById('reset').onclick = () => { if (confirm(T('정말 지울까요?', 'Delete all records?'))) { db.users[db.cur].data = fresh(); save(); route(); } };
  }

  function route() {
    header();
    const [, page, arg] = (location.hash || '#/').split('/');
    if (page !== 'play') { stop(); session = null; }
    ({ unit: () => unitView(arg), mock, wrong, progress, play }[page] || home)();
    window.scrollTo(0, 0);
  }
  /* 그림을 누르면 화면 가득 크게 보기 */
  document.addEventListener('click', e => {
    const big = document.querySelector('.zoom'); if (big) { big.remove(); return; }
    const pic = e.target.closest('svg.pic:not(.trophy)'); if (!pic || pic.closest('button,summary')) return;
    const box = document.createElement('div'); box.className = 'zoom'; box.innerHTML = pic.outerHTML + '<p>' + T('아무 곳이나 누르면 닫혀요', 'Tap anywhere to close') + '</p>'; document.body.appendChild(box);
  });
  document.getElementById('lang').onclick = () => { db.lang = db.lang === 'ko' ? 'en' : 'ko'; save(); header(); if (location.hash === '#/play') play(); else route(); };
  gradeTab = db.users[db.cur].grade || 1;
  document.getElementById('user').onchange = e => { db.cur = +e.target.value; gradeTab = db.users[db.cur].grade || 1; save(); stop(); session = null; go('#/'); };
  window.addEventListener('hashchange', route);
  /* 부모님 화면이나 다른 탭에서 바꾼 기록을 덮어쓰지 않게 다시 읽기 */
  window.addEventListener('storage', e => { if (e.key !== KEY || !e.newValue) return; try { const s = JSON.parse(e.newValue); if (s && s.users) db = Object.assign(s, { cur: db.cur, lang: db.lang }); } catch (x) { /* ignore */ } });
  window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  route();
})();
