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
  /* 복사해서 붙여넣기는 처음부터 켜져 있고, 설정에서 끈 기기에서만 꺼짐 */
  const pasteOn = () => db.paste !== false;
  const me = () => { const d = db.users[db.cur].data; d.unit = d.unit || {}; d.solved = d.solved || {}; d.exams = d.exams || {}; return d; };
  const ava = i => db.users[i].avatar === undefined ? i : db.users[i].avatar;
  const mark = (id, key, v) => { const u = me().unit[id] || (me().unit[id] = {}); u[key] = v; save(); };
  /* 시험지는 학교처럼 영어로 볼 수 있게, 그리는 동안만 말을 바꿈 */
  let over = null;
  const lang = () => over || db.lang, within = (l, f) => { const old = over; over = l; try { return f(); } finally { over = old; } };
  const T = (ko, en) => (lang() === 'ko' ? ko : en);
  const P = v => (v && typeof v === 'object') ? (v[lang()] || v.ko || v.en || '') : String(v);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

  /* ---------- 수식 표시 / math formatting (입력은 항상 escape) ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = v => {
    let s = esc(P(v));
    s = s.replace(/√\(([^()]*)\)/g, '√<span class="ov">$1</span>');
    s = s.replace(/\^\(([^()]*)\)/g, '<sup>$1</sup>').replace(/\^(-?\d+|[A-Za-z])/g, '<sup>$1</sup>').replace(/_\(([^()]*)\)/g, '<sub>$1</sub>').replace(/([A-Za-zλμθσ])_([a-z]{3,}|[가-힣]+|[⊥∥☉]|[A-Za-z0-9])/g, '$1<sub>$2</sub>');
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
  const LG = MS.logArt;
  const emoji = (id, small) => A.icon(id, small ? 'small' : '');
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
  const ABCD = 'ABCDEFGH', figBox = f => (f ? '<div class="figbox">' + MS.picFig(f, lang()) + '</div>' : '');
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
  new MutationObserver(M => M.forEach(m => m.addedNodes.forEach(A.paint))).observe(document.body, { childList: true, subtree: true }); window.addEventListener('beforeprint', () => A.paint(document.body)); A.paint(document.body);
  const go = h => { if (location.hash === h) route(); else location.hash = h; };

  /* 로고 옆 과목명: 단원이나 한 과목의 문제를 볼 때는 그 과목, 나머지는 과학 */
  const subject = () => {
    const [, page, arg] = location.hash.split('/');
    const ids = page === 'unit' && unit(arg) ? [unit(arg).course] : page === 'play' && session ? [...new Set((session.items || session.paper.mc.concat(session.paper.short)).map(i => (i.unit || '').split('-')[0]))] : [];
    const c = ids.length === 1 && course(ids[0]);
    return c ? '<i>' + esc(c.code) + ' </i>' + esc(P(c.name).slice(c.code.length + 1)) : T('과학', 'Science');
  };

  function header() {
    document.documentElement.lang = db.lang;
    document.getElementById('brand').innerHTML = '<img class="logo" src="img/logo.svg" alt=""><span>OntaLab<small>' + subject() + '</small></span>';
    document.getElementById('nav').innerHTML = [['#/', 'home', T('홈', 'Home')], ['#/mock', 'test', T('실전 시험', 'Exam')], ['#/ref', 'cards', T('자료실', 'Data')], ['#/wrong', 'again', T('오답노트', 'Review')], ['#/progress', 'cup', T('내 기록', 'My page')]]
      .map(([h, i, n]) => '<a href="' + h + '"' + ((location.hash || '#/').split('/').slice(0, 2).join('/') === h ? ' class="on"' : '') + '><i>' + LG.nav(i) + '</i>' + n + '</a>').join('');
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
  /* 그림 이름, 이름, 지금까지, 목표 */
  const badges = () => {
    const t = totals(), stars = Object.keys(me().stats).filter(mastered).length;
/* 그림 이름, 이름, 지금까지, 목표 */
    return [['sprout', T('첫 문제', 'First question'), t.n, 1], ['pencil', T('정답 10개', '10 correct'), t.r, 10], ['rocket', T('정답 50개', '50 correct'), t.r, 50], ['gem', T('정답 200개', '200 correct'), t.r, 200], ['flame', T('7일 연속', '7-day streak'), streak(), 7], ['paper', T('첫 실전 시험', 'First exam'), me().tests.length, 1], ['star', T('첫 별', 'First star'), stars, 1], ['crown', T('별 10개', '10 stars'), stars, 10]];
  };
  const stars = id => [0, 1, 2].map(l => '<b class="' + (mastered(id + ':' + l) ? 'on' : '') + '">★</b>').join('');
  const done = id => { const u = me().unit[id] || {}; return [u.c, [0, 1, 2].every(l => me().stats[id + ':' + l]), u.e, u.best >= 60].filter(Boolean).length; };

  let gradeTab = 1;
  function home() {
    const d = me(), count = d.days[today()] || 0, x = xp(), lv = Math.floor(x / 200) + 1, pct = Math.min(100, count * 5);
    app.innerHTML = '<section class="hero">' + A.mascot(count >= 20 ? 'cheer' : 'happy') + '<div><div class="bubble">' + (count >= 20 ? T('오늘 목표 달성! 정말 멋져요 🎉', 'Goal reached today! 🎉') : count ? T('좋아요! ' + (20 - count) + '문제만 더 풀면 오늘 목표예요.', (20 - count) + ' more to reach today’s goal!') : T('안녕! 오늘은 어떤 모험을 해 볼까?', 'Hi! Which adventure today?')) + '</div>' +
      '<div class="chips"><span>' + LG.chip('star') + 'Lv.' + lv + '</span><span>' + LG.chip('gem') + x + ' XP</span><span>' + LG.chip('flame') + streak() + T('일', ' days') + '</span></div></div>' +
      '<div class="ring" style="--p:' + pct + '"><span>' + count + '<small>/20</small></span></div></section>' +
      gradeTabs() +
      groups(gradeTab).map(({ c, units }) => '<h3 class="ribbon">' + esc(P(c.name)) + '</h3><div class="units">' + units.map((u, i) =>
        '<a class="unit" href="#/unit/' + u.id + '"><em>' + String(i + 1).padStart(2, '0') + '</em>' + emoji(u.id) + '<strong>' + esc(P(u.title)) + '</strong>' + (db.lang === 'ko' ? '<small>' + esc(u.title.en) + '</small>' : '') + '<span class="stars">' + stars(u.id) + '</span><span class="bar"><i style="width:' + done(u.id) * 25 + '%"></i></span></a>').join('') + '</div>').join('');
    onGrade(home);
  }
  const gradeTabs = () => '<div class="tabs grades">' + GRADES.map(g => '<button data-grade="' + g + '" class="' + (g === gradeTab ? 'on' : '') + '">' + gname(g) + '</button>').join('') + '</div>';
  const onGrade = f => app.querySelectorAll('[data-grade]').forEach(b => b.onclick = () => { gradeTab = +b.dataset.grade; db.users[db.cur].grade = gradeTab; save(); f(); });

  /* 개념 화면: 주제(설명 + 유도·기원 + 예제) → 용어 카드 → 실수·OX */
  /* 먼저 말부터: 용어의 뜻 → 기호가 무엇의 줄임인지 → 말로 쓴 관계를 식으로 */
  const enOf = w => (db.lang === 'ko' && w.ko !== w.en ? ' <small lang="en">' + esc(w.en) + '</small>' : '');
  const firstView = (u, i) => { const f = u.topics[i].first; return '<section class="card concept first"><h4><span class="num">' + (i + 1) + '</span>' + fmt(u.topics[i].h) + '</h4><p class="open">' + fmt(f.open) + '</p><h5>🔤 ' + T('먼저 알아 둘 말', 'Words to know first') + '</h5><dl class="lex">' + f.words.map(x => '<div><dt>' + fmt(x.w) + enOf(x.w) + '</dt><dd>' + fmt(x.d) + (x.n ? '<small>' + fmt(x.n) + '</small>' : '') + '</dd></div>').join('') + '</dl>' +
    (f.syms.length ? '<h5>✏️ ' + T('기호는 이 말의 줄임이에요', 'What each symbol is short for') + '</h5><dl class="lex sym">' + f.syms.map(x => '<div><dt>' + fmt(x.k) + '</dt><dd><b>' + fmt(x.name) + '</b>' + (x.why ? '<span>' + fmt(x.why) + '</span>' : '') + (x.note ? '<small>' + fmt(x.note) + '</small>' : '') + '</dd></div>').join('') + '</dl>' : '') +
    (f.forms.length ? '<h5>📐 ' + T('말로 먼저, 그다음 식으로', 'In words first, then as a formula') + '</h5>' + f.forms.map(x => '<div class="say2"><p>' + fmt(x.say) + '</p><div class="ex">' + fmt(x.f) + '</div></div>').join('') : '') + '</section>'; };
  /* 선생님 음성 설명: 대본이 있는 주제에만 단추가 나옴 (js/talk.js) */
  const talkView = (u, i) => { const t = MS.talk.of(u.id, i); return t ? '<div class="talk"><button class="primary wide" id="talk">🎧 ' + T('선생님 설명 듣기', 'Listen to the lesson') + ' <small>' + T('약 ' + MS.talk.mins(t, 'ko') + '분', 'about ' + MS.talk.mins(t, 'en') + ' min') + '</small></button><div class="tbox" hidden></div></div>' : ''; };
  const talkOn = (u, i) => { const b = document.getElementById('talk'); if (b) b.onclick = () => { const box = app.querySelector('.tbox'); b.hidden = true; box.hidden = false; MS.talk.open(box, MS.talk.of(u.id, i), picOf(u, i), db.lang, T, fmt); }; };
  /* 작은 질문 계단 (js/steps.js) 과 자료실의 표 (js/ref.js). 표는 펼칠 때 그림 */
  const stairs = (s, head, tip) => s ? '<div class="stairs"><h5>🪜 ' + head + '</h5><p class="muted small">' + tip + '</p>' + (s.fig ? MS.picFig(s.fig, db.lang) : '') + '<ol>' + s.qs.map(x => '<li><details><summary>' + fmt(x.q) + '</summary><p><b>' + fmt(x.a) + '</b> ' + fmt(x.why) + '</p></details></li>').join('') + '</ol></div>' : '';
  const refKit = () => ({ T, P, fmt, lang: lang() });
  const refRows = a => a.map(s => '<details class="sheet" data-ref="' + s.id + '"><summary>' + s.emo + ' ' + fmt(s.name) + '</summary><div class="sbody"></div></details>').join('');
  const refView = (u, tops, tip) => { const a = MS.ref.of(u.id, tops); return a.length ? '<section class="card concept"><h4>📊 ' + T('실제 자료', 'Real data') + '</h4><p class="muted small">' + tip + '</p>' + refRows(a) + '</section>' : ''; };
  const refFill = d => { const b = d.querySelector('.sbody'); if (b.innerHTML) return; b.innerHTML = MS.ref.html(MS.ref.sheet(d.dataset.ref), refKit()); MS.ref.on(b, refKit()); };
  const refOn = () => app.querySelectorAll('[data-ref]').forEach(d => { d.addEventListener('toggle', () => { if (d.open) refFill(d); }); if (d.open) refFill(d); });
  const topicView = (u, i) => talkView(u, i) + firstView(u, i) + '<section class="card concept"><h4>📖 ' + T('개념 설명', 'The idea') + '</h4>' + picOf(u, i) + body(u.topics[i]) + stairs(u.topics[i].steps, T('한 계단 더: 응용·심화에 쓰는 내용', 'One step more, for Apply and Advanced'), T('먼저 답을 떠올린 뒤 눌러서 확인해요.', 'Think of the answer first, then tap to check.')) + '</section>' + refView(u, [i], T('눌러서 펼치면 표 전체가 나와요.', 'Tap to open the full table.'));
  /* 개념 더 깊이(물음과 답) + 수식 완전 풀이: 한 줄마다 무엇을 왜 했는지 (js/prove.js) */
  const proveView = t => { const p = t.prove; if (!p) return '';
    const notes = (c, head, a) => a.map(x => '<div class="pnote pn-' + c + '"><b>' + head + '</b><p>' + fmt(x) + '</p></div>').join('');
    return (p.qa.length ? '<section class="card concept deepqa"><h4>🔍 ' + T('개념 더 깊이', 'Going deeper') + '</h4>' + p.qa.map(x => '<div class="qa"><h5>' + fmt(x.q) + '</h5><p>' + fmt(x.a) + '</p></div>').join('') + '</section>' : '') +
      p.forms.map((f, i) => '<section class="card concept proof"><h4>📐 ' + T('수식 풀이', 'Formula') + ': ' + fmt(f.name) + '</h4><div class="ex">' + fmt(f.f) + '</div>' + (f.say ? '<p class="open">' + fmt(f.say) + '</p>' : '') +
        (!i && p.syms.length ? '<div class="lexrow"><b>🔤 ' + T('유도에 새로 나오는 기호', 'New symbols in this derivation') + '</b><ul>' + p.syms.map(x => '<li><b>' + fmt(x.k) + '</b> ' + fmt(x.d) + '</li>').join('') + '</ul></div>' : '') + (f.fig ? MS.picFig(f.fig, db.lang) : '') +
        '<h5>🪜 ' + T('한 줄씩 유도하기', 'Derive it line by line') + '</h5><ol class="psteps">' + f.steps.map(x => '<li>' + (x.f ? '<div class="pf">' + fmt(x.f) + '</div>' : '') + '<p>' + fmt(x.t) + '</p></li>').join('') + '</ol>' +
        notes('num', '🔢 ' + T('숫자로 확인', 'Check with numbers'), f.nums) + notes('unit', '📏 ' + T('단위로 확인', 'Check the units'), f.units) + notes('scale', '🔍 ' + T('식 읽기', 'Read the formula'), f.scale) + notes('warn', '⚠️ ' + T('조심할 점', 'Be careful'), f.warn) + '</section>').join(''); };
  /* 예제에 나오는 말과 기호, 계산 전에 할 생각 */
  const lexView = (u, e) => { const a = MS.lexOf(u, e, lang()); return a.length ? '<div class="lexrow"><b>🔤 ' + T('이 문제의 말과 기호', 'Words and symbols here') + '</b><ul>' + a.map(x => '<li><b>' + fmt(x.k) + '</b> ' + fmt(x.d) + '</li>').join('') + '</ul></div>' : ''; };
  const thinkView = (u, e, k) => { const t = u.topics[e.topic].first.think[k]; return t ? '<p class="think"><b>💡 ' + T('먼저 생각하기', 'Think first') + '</b>' + fmt(t) + '</p>' : ''; };
  /* 유도와 기원: 한 단계씩 까닭, 처음 알아낸 이야기 */
  /* 4칸 만화: 홀수 칸은 학생의 동물, 짝수 칸은 너구리가 말함 */
  const comicView = (t, id) => t.comic ? '<div class="toon">' + t.comic.map((p, i) => { const last = i === t.comic.length - 1, c = MS.comic.panel(p.s, { bg: ['day', 'lab', 'room', 'lab'][i % 4], i, last, av: ava(db.cur), text: p.t.ko, id, en: db.lang === 'en' }); return '<figure style="background:' + (c.sky2 ? 'linear-gradient(90deg,' + c.sky + ' 51%,' + c.sky2 + ' 51%)' : c.sky) + '"><figcaption class="' + (i % 2 ? 'r' : '') + '"><b>' + (i + 1) + '</b><p>' + fmt(p.t) + '</p></figcaption>' + c.svg + '</figure>'; }).join('') + '</div>' : '';
  const whySteps = t => '<ol class="steps-why">' + t.why.map(s => '<li>' + (s.f ? '<small>' + fmt(s.t) + '</small><div>' + fmt(s.f) + '</div>' : '<div class="say">' + fmt(s.t) + '</div>') + '</li>').join('') + '</ol>';
  /* 역사 이야기: 그림(출처), 이야기, 달라진 것, 뜻 */
  const storyView = t => { const s = t.story, p = s.pic; return '<div class="from"><b>🏛️ ' + T('역사 이야기', 'A story from history') + '</b><h5>' + fmt(s.title) + '</h5><p class="when"><b>' + fmt(t.past.y) + '</b> ' + fmt(t.past.n) + '</p>' +
    (p ? '<figure><img src="' + esc(p.file) + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(P(p.cap)) + '" loading="lazy"><figcaption>' + esc(P(p.cap)) + '<small>' + T('출처: ', 'Source: ') + '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.by) + T(', 위키미디어 공용', ', Wikimedia Commons') + '</a> · ' + esc(p.lic) + T(' · 크기만 줄임', ' · resized') + '</small></figcaption></figure>' : '') +
    s.body.map(x => '<p>' + fmt(x) + '</p>').join('') + '<div class="after"><h6>🌍 ' + T('그래서 무엇이 달라졌을까?', 'What did it change?') + '</h6><p>' + fmt(s.after) + '</p></div><div class="mean"><h6>💡 ' + T('어떤 의미가 있을까?', 'Why does it matter?') + '</h6><p>' + fmt(s.mean) + '</p></div></div>'; };
  const whyView = (t, id) => t.why ? '<section class="card concept"><h4>🧩 ' + T('왜 그럴까? 만화로 보는 유도', 'Why is it so? The idea in a comic') + '</h4>' + comicView(t, id) + '<details class="more"' + (t.why.some(s => s.f) ? ' open' : '') + '><summary>📐 ' + T('차근차근 정리하기', 'Step by step') + '</summary>' + whySteps(t) + '</details>' + storyView(t) + '</section>' : '';
  /* 응용: 개념을 새 상황에 써 보기. 심화: 개념을 여럿 이어 푸는 카드, 화면은 같음 (js/apply.js) */
  const stepsView = a => '<ol class="steps-why">' + a.map(s => '<li>' + (s.f ? '<div>' + fmt(s.f) + '</div><small>' + fmt(s.t) + '</small>' : '<div class="say">' + fmt(s.t) + '</div>') + '</li>').join('') + '</ol>';
  const applyView = (u, i, deep) => { const cs = deep ? u.deep : u.apply, c = cs[i], [m, ...more] = c.ex, box = (t, s, open) => '<details class="sol"' + (open ? ' open' : '') + '><summary>' + t + '</summary>' + s + '</details>';
    return '<div class="tabs parts">' + cs.map((_, k) => '<button data-apply="' + k + '" class="' + (k === i ? 'on' : '') + '">' + (deep ? '⛰️ ' + T('심화 ', 'Advanced ') : '🚀 ' + T('응용 ', 'Apply ')) + (k + 1) + '</button>').join('') + '</div>' +
      '<div class="talk"><button class="primary wide" id="talk">🎧 ' + T('선생님 설명 듣기', 'Listen to the lesson') + ' <small>' + T('약 ' + MS.talk.mins(c.talk, 'ko') + '분', 'about ' + MS.talk.mins(c.talk, 'en') + ' min') + '</small></button><div class="tbox" hidden></div></div>' +
      '<section class="card concept apply"><h4><span class="num">' + (i + 1) + '</span>' + fmt(c.name) + '</h4><p class="muted small">' + T('쓰는 개념', 'Ideas used') + ': ' + c.use.map(k => fmt(u.topics[k].h)).join(' · ') + '</p><p class="open">' + fmt(c.hook) + '</p>' + MS.picFig(c.fig, db.lang) +
      '<div class="exam1"><p class="ask">❓ ' + fmt(m.q) + '</p>' + stairs(c.steps, T('먼저 한 계단씩', 'First, one small step at a time'), T('아는 것부터 차례로 답해 보고, 눌러서 확인해요. 다 오르면 위의 문제가 쉬워져요.', 'Answer each one in order, then tap to check. At the top, the big question gets easy.')) + box('💡 ' + T('계획 세우기', 'Make a plan'), '<ol>' + c.plan.map(p => '<li>' + fmt(p) + '</li>').join('') + '</ol>') + box('👀 ' + T('풀이와 까닭', 'Solution, with reasons'), stepsView(m.steps) + '<p><b>✅ ' + T('맞는지 확인하기', 'Check it') + '</b> ' + fmt(c.check) + '</p>') + '</div></section>' + refView(u, c.use, T('이 문제에서 값이나 이름을 찾아야 하면 여기서 펼쳐 봐요.', 'Open these when you need to look up a value or a name.')) +
      '<section class="card concept"><h4>🔁 ' + T('바꿔 풀기', 'Change the question') + '</h4>' + more.map((e, k) => '<div class="exam1"><p class="ask"><span class="num">' + (k + 1) + '</span> <small class="muted">' + (k ? T('도전', 'Challenge') : deep ? T('심화', 'Advanced') : T('응용', 'Apply')) + '</small> ' + fmt(e.q) + '</p>' + box('👀 ' + T('풀이와 까닭', 'Solution, with reasons'), stepsView(e.steps)) + '</div>').join('') + '</section>' +
      '<section class="card concept"><h4>⚠️ ' + T('흔한 실수', 'Common mistake') + '</h4><div class="duo"><p class="no">❌ ' + fmt(c.bad.bad) + '</p><p class="yes">⭕ ' + fmt(c.bad.good) + '</p></div><p class="open">📌 ' + fmt(c.sum) + '</p></section>' +
      '<div class="actions">' + (i ? '<button data-apply="' + (i - 1) + '">← ' + T('이전', 'Back') + '</button>' : '') + (i < cs.length - 1 ? '<button class="primary grow" data-apply="' + (i + 1) + '">' + (deep ? T('다음 심화', 'Next') : T('다음 응용', 'Next')) + ' →</button>' : !deep && u.deep.length ? '<button class="primary grow" data-tab="deep">⛰️ ' + T('심화하러 가기', 'Go to Advanced') + ' →</button>' : '<button class="primary grow" data-tab="types">' + T('유형 문제 풀러 가기', 'Go to practice types') + ' →</button>') + '</div>'; };
  const canSay = 'speechSynthesis' in window;
  const wordView = u => '<section class="card concept"><h4>🔤 ' + T('용어 카드', 'Word cards') + '</h4><p class="muted">' + T('뜻을 먼저 떠올린 뒤 카드를 눌러 확인해요. 🔊 를 누르면 영어 발음이 나와요.', 'Recall the meaning, then tap to check.') + '</p><div class="words">' + u.terms.map((t, i) => '<details class="word"><summary><span>' + fmt(t.w) + (db.lang === 'ko' && t.w.ko !== t.w.en ? '<small lang="en">' + esc(t.w.en) + '</small>' : '') + '</span>' + (canSay ? '<button data-say="' + i + '" aria-label="' + T('영어 발음 듣기', 'Hear it') + '">🔊</button>' : '') + '</summary><p>' + fmt(t.d) + '</p>' + (db.lang === 'ko' ? '<p class="muted small" lang="en">' + esc(t.d.en) + '</p>' : '') + '</details>').join('') + '</div></section>';
  const exView = (u, i) => { const list = u.examples.filter(e => e.topic === i); return '<section class="card concept"><h4>✏️ ' + T('이 개념의 예제', 'Examples for this idea') + ' <small class="muted">' + list.length + T('개', '') + '</small></h4><p class="muted">' + T('먼저 스스로 생각해 본 뒤 풀이를 열어 보세요.', 'Think first, then open the solution.') + '</p>' + list.map((e, k) => '<div class="exam1"><p class="ask"><span class="num">' + (k + 1) + '</span> ' + fmt(e.q) + '</p>' + (MS.comic.exam(u.id + '/' + i, k, { av: ava(db.cur), en: db.lang === 'en' }) || (e.scene ? MS.scene.strip(e.scene) : '')) + lexView(u, e) + thinkView(u, e, k) + '<details class="sol"><summary>👀 ' + T('그림으로 풀이 보기', 'See the solution in pictures') + '</summary>' + (e.pic ? MS.picFig(e.pic, db.lang) : '') + '<ol>' + e.steps.map(s => '<li>' + fmt(s) + '</li>').join('') + '</ol></details></div>').join('') + '</section>'; };
  const checkView = u => '<section class="card concept"><h4>⚠️ ' + T('자주 하는 실수', 'Common mistakes') + '</h4>' + u.traps.map(t => '<div class="duo"><p class="no">❌ ' + fmt(t.bad) + '</p><p class="yes">⭕ ' + fmt(t.good) + '</p></div>').join('') + '</section><section class="card concept"><h4>⭕❌ ' + T('맞을까, 틀릴까?', 'True or false?') + '</h4>' + MS.shuffle(u.ox).map(q => '<div class="ox" data-ok="' + (q.ok ? 1 : 0) + '"><p>' + fmt(q.t) + '</p><button data-ox="1" aria-label="' + T('맞아요', 'True') + '">⭕</button><button data-ox="0" aria-label="' + T('틀려요', 'False') + '">❌</button><div class="why" hidden><p>' + (q.ok ? '⭕ ' + T('맞는 말이에요.', 'True.') : '❌ ' + T('틀린 말이에요.', 'False.') + ' ' + fmt(q.why)) + '</p></div></div>').join('') + '</section>';

  /* 마인드맵 요약: 주제마다 하나(개념 화면 맨 아래), 단원 전체는 '요약'에 모음 (js/mind.js) */
  const mindView = (u, i, all) => '<section class="card mcard" data-map="' + i + '"><h4>' + (all ? '<span class="num">' + (i + 1) + '</span>' + fmt(u.topics[i].h) : '🧠 ' + T('마인드맵으로 정리', 'Mind map summary')) + '</h4>' + MS.mind.topic(u.topics[i], T, fmt) + '</section>';
  const sumView = u => '<section class="card mcard"><h4>🧠 ' + T('단원 한눈에 보기', 'The whole unit at a glance') + '</h4><p class="muted">' + T('가지를 누르면 그 개념의 마인드맵으로 가요.', 'Tap a branch to jump to its mind map.') + '</p>' + MS.mind.unit(u, emoji(u.id), fmt) + '</section>' + u.topics.map((_, i) => mindView(u, i, true)).join('');

  /* 페이지 목차: 넓은 화면은 오른쪽에 늘 보이고, 좁은 화면은 📑 단추로 엶. 지금 보는 개념만 펼치고, 그 안의 차례는 그려진 화면에서 읽음 */
  const tocOf = (u, parts, at) => {
    const subs = at ? [] : u.topics.map(t => t.h), now = ' aria-current="page"';
    return '<aside class="toc"><button class="tocbtn" aria-expanded="false">📑 ' + T('목차', 'Index') + '</button><nav class="tocbox" aria-label="' + T('페이지 목차', 'Page index') + '"><b class="tt">📑 ' + T('목차', 'Index') + '</b>' +
      parts.map(([s, i, t], k) => '<button class="t1' + (k === at ? ' now' : '') + '" data-slide="' + s + '"' + (k === at && k ? now : '') + '>' + LG.nav(i) + t + '</button>' + (k === at ? '<div class="tsub">' + (subs.map((h, j) => '<button class="t2' + (j === slide ? ' now' : '') + '" data-slide="' + j + '"' + (j === slide ? now : '') + '><i>' + (j + 1) + '</i><span>' + fmt(h) + '</span></button>' + (j === slide ? '<div class="tin"></div>' : '')).join('') || '<div class="tin"></div>') + '</div>' : '')).join('') +
      '<button class="t1 top" data-top>⬆️ ' + T('맨 위로', 'Back to top') + '</button></nav></aside>';
  };
  let spots = [];
  const spy = () => { let k = -1; spots.forEach(([el], i) => { if (el.getBoundingClientRect().top < 40) k = i; }); if (scrollY > 0 && scrollY + innerHeight > document.documentElement.scrollHeight - 3) k = spots.length - 1; spots.forEach(([, b], i) => b.classList.toggle('now', i === k)); };
  window.addEventListener('scroll', () => { if (spots.length) spy(); }, { passive: true });
  function tocOn() {
    const toc = app.querySelector('.toc'); spots = [];
    if (!toc) return;
    const box = toc.querySelector('.tin'), btn = toc.querySelector('.tocbtn');
    const open = v => { toc.classList.toggle('open', v); btn.setAttribute('aria-expanded', v); if (v) { const c = toc.querySelector('.t2.now,.t1.now'); if (c) c.scrollIntoView({ block: 'nearest' }); } };
    btn.onclick = () => open(!toc.classList.contains('open'));
    toc.onclick = e => { if (e.target === toc) open(false); };
    toc.onkeydown = e => { if (e.key === 'Escape') { open(false); btn.focus(); } };
    toc.querySelector('[data-top]').onclick = () => { open(false); window.scrollTo(0, 0); };
    app.querySelectorAll('.concept>h4, .mcard>h4, .concept details.more>summary, .concept .from>b, .exam1, .word').forEach(el => {
      const ex = el.matches('.exam1'), word = el.matches('.word'), b = document.createElement('button');
      if (el.matches('h4') && app.querySelector('.words')) return;
      b.className = 't3' + (ex || word ? ' ex' : '');
      if (ex) { b.textContent = el.querySelector('.num').textContent; b.setAttribute('aria-label', T('예제 ', 'Example ') + b.textContent); }
      else if (word) b.innerHTML = el.querySelector('summary span').firstChild.textContent.replace(/</g, '&lt;');
      else if (el.matches('.first>h4')) b.textContent = '🔤 ' + T('말과 기호 먼저', 'Words first');
      else if (el.parentNode.matches('.mcard') && el.querySelector('.num')) b.textContent = el.textContent.replace(/^\d+/, '$& ');
      else { const c = el.cloneNode(true); c.querySelectorAll('small').forEach(x => x.remove()); b.innerHTML = c.innerHTML; }
      b.onclick = () => { open(false); if (word) el.open = true; el.scrollIntoView({ block: 'start' }); spy(); };
      box.appendChild(b); spots.push([el, b]);
    });
    spy();
  }

  /* 단원 시험: 고정 회차 + 랜덤. 단원 화면과 실전 시험 화면에서 함께 씀 */
  const unitKey = (id, n) => 'u|' + id + '|' + n;
  const unitBtns = id => '<div class="sets ten" data-unit="' + id + '">' + Array.from({ length: MS.UNIT_FORMS }, (_, n) => { const best = me().exams[unitKey(id, n)]; return '<button data-form="' + n + '" class="' + (best >= 90 ? 'full' : '') + '"><b>' + T((n + 1) + '회', 'Test ' + (n + 1)) + '</b><small>' + (best === undefined ? T('도전!', 'Try it!') : (best >= 90 ? '⭐ ' : '') + T('최고 ' + best + '점', 'Best ' + best)) + '</small></button>'; }).join('') + '<button data-form=""><b>🎲</b><small>' + T('랜덤 시험', 'Random') + '</small></button></div>';
  const onUnitBtns = back => app.querySelectorAll('[data-form]').forEach(b => b.onclick = () => {
    const id = b.closest('[data-unit]').dataset.unit, u = unit(id), v = b.dataset.form, n = +v, name = MS.L('단원 시험 · ' + u.title.ko + ' ' + (v ? (n + 1) + '회' : '랜덤'), 'Unit Test: ' + u.title.en + (v ? ' ' + (n + 1) : ' (random)'));
    startPaper(() => (v ? MS.unitForm(id, n) : MS.unitPaper(id)), { title: name, name, back, minutes: 45, unitId: id, exam: v ? unitKey(id, n) : undefined });
  });

  /* 문제집 흐름: 개념 → 유형 → 서술형 → 단원 시험 */
  let unitTab = 'concept', lastUnit = '', slide = 0, applyAt = 0, deepAt = 0, bankLv = null;
  function unitView(id) {
    MS.talk.stop(); const u = unit(id); if (!u) return home();
    if (lastUnit !== id) { unitTab = 'concept'; slide = applyAt = deepAt = 0; bankLv = null; lastUnit = id; }
    const info = me().unit[id] || {};
    const tabs = [['concept', 'idea', T('개념', 'Concepts')], ...(u.apply.length ? [['apply', 'apply', T('응용', 'Apply')]] : []), ...(u.deep.length ? [['deep', 'deep', T('심화', 'Advanced')]] : []), ['types', 'goal', T('유형', 'Types')], ['essay', 'write', T('서술형', 'Written')], ['final', 'test', T('단원 시험', 'Unit test')]];
    let html = '';
    if (unitTab === 'concept') {
      const n = u.topics.length, total = n + 3, last = slide === total - 1;
      const parts = [[0, 'idea', T('개념·예제', 'Ideas')], [n, 'cards', T('용어', 'Words')], [n + 1, 'again', T('실수·OX', 'Mistakes')], [n + 2, 'mind', T('요약', 'Summary')]];
      const at = parts.filter(p => p[0] <= slide).length - 1;
      html = '<div class="tabs parts">' + parts.map(([s, i, t], k) => '<button data-slide="' + s + '" class="' + (k === at ? 'on' : '') + '">' + LG.nav(i) + t + '</button>').join('') + '</div><div class="dots">' + Array.from({ length: total }, (_, i) => '<i class="' + (i <= slide ? 'sel' : '') + '"></i>').join('') + '</div>' +
        (slide < n ? topicView(u, slide) + proveView(u.topics[slide]) + whyView(u.topics[slide], u.id + '/' + slide) + exView(u, slide) + mindView(u, slide) : slide === n ? wordView(u) : slide === n + 1 ? checkView(u) : sumView(u)) +
        '<div class="actions">' + (slide ? '<button id="cprev">← ' + T('이전', 'Back') + '</button>' : '') + (last ? '<button class="primary grow" id="check">✅ ' + T('알겠어요! 확인 문제 3개', 'Got it! 3 quick questions') + '</button>' + (u.apply.length ? '<button data-tab="apply">🚀 ' + T('응용하러 가기', 'Apply it') + '</button>' : '') : '<button class="primary grow" id="cnext">' + T('다음', 'Next') + ' →</button>') + '</div>' + tocOf(u, parts, at);
    }
    if (unitTab === 'apply') html = applyView(u, applyAt); if (unitTab === 'deep') html = applyView(u, deepAt, true);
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
    if (unitTab === 'essay') html = '<section class="card center">' + A.mascot('think') + '<h4>' + T('풀이 과정을 직접 써 보세요', 'Write out your solution') + '</h4><p>' + T('그림과 자료를 보고 문장으로 답해요. 다 쓰면 앱이 채점 기준으로 먼저 점수를 매겨요.', 'Answer from figures and data in sentences, then the app gives a first score using the marking guide.') + '</p><button class="primary" id="essay">' + T('서술형 시작', 'Start written questions') + '</button></section>' + (u.essays.length ? '<section class="card concept"><h4>📝 ' + T('서술형 ' + u.essays.length + '문제', u.essays.length + ' written questions') + '</h4><p class="muted">' + T('한 문제씩 골라 쓰거나 다섯 문제씩 묶어 써요. 다 쓰면 채점 기준과 수준 4 모범 답안이 나와요.', 'Pick one, or write five at a time. When you finish, you get the marking guide and a Level 4 answer.') + '</p><div class="sets">' + [0, 5].map(k => '<button data-essay="' + k + '.' + (k + 5) + '"><b>' + (k + 1) + '–' + (k + 5) + '</b><small>' + T('묶어서 쓰기', 'Write as a set') + '</small></button>').join('') + '</div><ol class="elist">' + u.essays.map((q, k) => '<li><button data-essay="' + k + '.' + (k + 1) + '"><i class="cat">' + q.cat + '</i> ' + fmt(q.q) + ' <small class="muted">[' + q.pts.length + T('점', ' marks') + ']</small></button></li>').join('') + '</ol></section>' : '');
    if (unitTab === 'final') html = '<section class="card center">' + A.trophy(info.best >= 90 ? 3 : info.best >= 75 ? 2 : info.best >= 60 ? 1 : 0) + '<h4>' + T('단원 시험', 'Unit test') + '</h4><p>' + T('학교 시험지처럼: 객관식 8 · 짝짓기 4 · 서술형 4 · 계산 (있는 단원만) · 45분. 지식·탐구·의사소통·적용 네 영역을 고르게 봐요. 종이로 인쇄해서 풀어도 돼요.', 'Like a school test: 8 multiple choice, 4 matching, 4 written answers, plus a problem where the unit has one, balanced across the four Ontario categories. 45 minutes. You can print it too.') + '</p><p class="muted">' + T('모두 10회예요. 시험마다 응용과 심화 문제가 들어 있어요. 랜덤은 누를 때마다 새 시험지예요.', 'There are 10 tests, each with applied and advanced questions. Random makes a new paper every time.') + '</p>' + (info.best !== undefined ? '<p>' + T('최고 점수', 'Best score') + ': <b>' + info.best + '</b></p>' : '') + unitBtns(id) + '</section>';

    app.innerHTML = '<a href="#/" class="back">← ' + T('단원 목록', 'All units') + '</a><div class="unithead">' + emoji(id) + '<div><small>' + esc(P(course(u.course).name)) + '</small><h2>' + esc(P(u.title)) + '</h2>' + (db.lang === 'ko' ? '<p class="muted small">' + esc(u.title.en) + '</p>' : '') + '<span class="stars">' + stars(id) + '</span></div></div>' +
      '<div class="tabs main">' + tabs.map(([k, i, n]) => '<button data-tab="' + k + '" class="' + (k === unitTab ? 'on' : '') + '">' + LG.nav(i) + n + '</button>').join('') + '</div>' + html;
    refOn(); tocOn(); MS.mind.lines(app); if (unitTab === 'concept') talkOn(u, slide);
    app.querySelectorAll('[data-mind]').forEach(b => b.onclick = () => app.querySelector('[data-map="' + b.dataset.mind + '"]').scrollIntoView({ block: 'start' }));
    if (unitTab === 'apply' || unitTab === 'deep') { const c = unitTab === 'deep' ? u.deep[deepAt] : u.apply[applyAt], b = document.getElementById('talk'); b.onclick = () => { const box = app.querySelector('.tbox'); b.hidden = true; box.hidden = false; MS.talk.open(box, c.talk, MS.picFig(c.fig, db.lang), db.lang, T, fmt); }; }
    app.querySelectorAll('[data-apply]').forEach(b => b.onclick = () => { if (unitTab === 'deep') deepAt = +b.dataset.apply; else applyAt = +b.dataset.apply; unitView(id); window.scrollTo(0, 0); });
    app.querySelectorAll('[data-essay]').forEach(b => b.onclick = () => { const [x, y] = b.dataset.essay.split('.').map(Number), n = y - x > 1 ? (x + 1) + '–' + y : x + 1; startPaper(() => MS.essayPaper(id, x, y), { title: MS.L('서술형 ' + n + ' · ' + u.title.ko, 'Written Question' + (y - x > 1 ? 's ' : ' ') + n + ': ' + u.title.en), back: '#/unit/' + id, essay: id, same: true }); });
    app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { const deep = b.closest('.actions'); unitTab = b.dataset.tab; bankLv = null; unitView(id); if (deep) window.scrollTo(0, 0); });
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
    on('essay', () => startPaper(() => MS.writtenPaper(id), { title: MS.L('서술형 연습 · ' + u.title.ko, 'Written Practice: ' + u.title.en), back, essay: id }));
    onUnitBtns(back);
  }

  function start(items, opt) {
    stop(); unhold();
    session = Object.assign({ items, i: 0, picks: items.map(() => null), done: false }, opt);
    go('#/play');
  }

  /* ---------- 시험지 / test paper ---------- */
  /* get: 새 시험지를 만드는 함수. minutes 가 있으면 시간을 재고, 없으면 연습(서술형) */
  const clock = s => { const left = Math.max(0, Math.round((s.end - Date.now()) / 1000)); return Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); };
  /* 채점하다가 AI에게 물으러 나간 사이 휴대폰이 이 화면을 닫아도, 돌아오면 쓰던 시험지가 그대로 있게 */
  const HOLD = KEY + '.paper', hold = s => { try { sessionStorage.setItem(HOLD, JSON.stringify({ user: db.cur, s })); } catch (e) { /* ignore */ } }, unhold = () => { try { sessionStorage.removeItem(HOLD); } catch (e) { /* ignore */ } };
  const held = () => { try { const h = JSON.parse(sessionStorage.getItem(HOLD)); if (!h || h.user !== db.cur) return null; const p = JSON.stringify(h.s.paper); return Object.assign(h.s, { get: () => JSON.parse(p), same: true }); } catch (e) { return null; } };
  function startPaper(get, opt) {
    stop(); unhold();
    const p = get();
    session = Object.assign({ paper: p, get, state: 'write', mc: p.mc.map(() => null), pair: p.match ? p.match.terms.map(() => '') : [], text: {}, pts: p.short.map(q => q.pts.map(() => false)).concat(p.calc.map(() => [false, false, false, false])), lang: db.paper || 'en' }, opt);
    if (opt.minutes) {
      session.end = Date.now() + opt.minutes * 60000;
      timer = setInterval(() => {
        const el = document.getElementById('clock');
        if (el) el.textContent = clock(session);
        if (Date.now() >= session.end) handIn();
      }, 500);
    }
    go('#/play');
  }
  const CALC = [MS.L('쓸 식을 바르게 골라 썼다', 'Correct formula or method'), MS.L('값을 넣고 계산하는 과정을 보였다', 'Substitution and working shown'), MS.L('답의 값이 맞다', 'Correct numerical answer'), MS.L('기호와 단위를 바르게 쓰고 답을 문장으로 썼다 (의사소통 C)', 'Correct symbols and units, with a concluding statement (Communication)')];
  const GRASS = [MS.L('주어진 것', 'Given'), MS.L('구할 것', 'Required'), MS.L('쓸 식', 'Analysis'), MS.L('풀이', 'Solution'), MS.L('답 (단위까지)', 'Statement')];
  const LEVEL = v => (v >= 80 ? 4 : v >= 70 ? 3 : v >= 60 ? 2 : v >= 50 ? 1 : 0);
  /* 영역마다 [얻은 점수, 전체] */
  const tally = s => {
    const p = s.paper, o = {}, all = MS.paperMarks(p); 'KTCA'.split('').forEach(c => { o[c] = [0, all[c]]; });
    p.mc.forEach((q, i) => { if (s.mc[i] === q.answer) o[q.cat][0]++; });
    if (p.match) p.match.terms.forEach((t, i) => { if (s.pair[i] !== '' && p.match.order[+s.pair[i]] === i) o.K[0]++; });
    s.pts.forEach((a, i) => a.forEach((v, j) => { if (v) o[i < p.short.length ? p.short[i].cat : j === 3 ? 'C' : 'A'][0]++; }));
    return o;
  };
  const sums = o => Object.values(o).reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
  /* 앱이 먼저 매기는 1차 점수 (js/grade.js). s.auto[k] = 기준마다 yes · maybe · no, k 는 서술형 다음이 계산 */
  const wrote = (s, k) => { const n = s.paper.short.length; return (k < n ? [s.text['s' + k]] : GRASS.map((_, j) => s.text['c' + (k - n) + j])).some(t => (t || '').trim()); };
  const firstMark = s => s.paper.short.map((q, i) => MS.gradeShort(q, s.text['s' + i] || '')).concat(s.paper.calc.map((q, i) => MS.gradeCalc(q, GRASS.map((_, j) => s.text['c' + i + j] || ''))));
  /* 사람이 고치기 전의 점수: AI 채점이 있으면 그것, 없으면 앱의 1차 채점 */
  const aiGot = (s, k) => (s.ai && s.ai[k] && s.ai[k].got) || null;
  const basePts = s => s.pts.map((a, k) => { const g = aiGot(s, k); return a.map((_, j) => (g ? !!g[j] : s.auto[k][j] === 'yes')); });
  function handIn() {
    const s = session; if (!s || !s.paper || s.state !== 'write') return;
    stop(); s.state = 'mark';
    s.paper.mc.forEach((q, i) => record(q, s.mc[i] === q.answer));
    if (!s.pts.length) return closePaper();
    s.auto = firstMark(s); s.pts = s.auto.map(a => a.map(v => v === 'yes')); hold(s);
    paperView(); window.scrollTo(0, 0); if (MS.ai.load()) aiRun(s);
  }
  /* 부모의 API 키가 있으면 제출한 뒤 답을 쓴 문제를 모두 채점하고 기준에 표시함. 학생이 고칠 수 있음 (js/aimark.js) */
  const aiNow = new Set();
  const aiCan = (s, k) => s.askOf(k).answer.trim();
  async function aiRun(s, only) {
    if (s.state !== 'mark') return;
    const jobs = (only || s.pts.map((_, k) => k)).filter(k => !aiNow.has(k) && aiCan(s, k)), here = () => session === s && s.state === 'mark'; if (!jobs.length) return;
    s.ai = s.ai || {}; const lost = (k, r) => { const was = s.ai[k]; s.ai[k] = was && was.got ? Object.assign({}, was, { again: r.err }) : r; }; jobs.forEach(k => aiNow.add(k)); hold(s); jobs.forEach(s.aiDraw);
    const next = async () => { while (jobs.length && here()) { const k = jobs.shift(); let r; try { r = await MS.ai.mark(s.askOf(k)); } catch (e) { r = { err: e.code || 'net', detail: e.detail || '' }; if (/^(key|money|denied|model)$/.test(r.err)) jobs.splice(0).forEach(j => { aiNow.delete(j); lost(j, r); if (here()) s.aiDraw(j); }); }
      aiNow.delete(k); if (!here()) break; if (r.got) { s.ai[k] = r; s.pts[k] = r.got.slice(); } else lost(k, r); hold(s); s.aiDraw(k); } };
    await Promise.all([next(), next(), next()]); jobs.splice(0).forEach(k => aiNow.delete(k));
  }
  function closePaper() {
    const s = session, [got, all] = sums(tally(s)), pct = Math.round(100 * got / all); s.state = 'done';
    if (s.unitId) mark(s.unitId, 'best', Math.max(pct, (me().unit[s.unitId] || {}).best || 0));
    if (s.essay) mark(s.essay, 'e', 1);
    if (s.name) me().tests.unshift(Object.assign({ date: today(), right: got, total: all, name: s.name }, s.auto ? { base: sums(tally(Object.assign({}, s, { pts: basePts(s) })))[0] } : {}));
    if (s.exam) me().exams[s.exam] = Math.max(pct, me().exams[s.exam] || 0);
    me().days[today()] = (me().days[today()] || 0) + s.pts.length;
    save(); hold(s); paperView(); window.scrollTo(0, 0); if (pct >= 80) confetti();
  }

  /* 시험지의 응용·심화 문제 표시 */
  const tierTag = (s, q) => (s.minutes && q.tier ? ' <span class="tier">' + (q.tier === 'deep' ? T('심화', 'Advanced') : T('응용', 'Applied')) + '</span>' : '');

  /* 짧은 정답지: 정답 글자, 채점 기준, 모범 답안만. 제목은 시험지의 말로, 나머지는 보는 사람의 말로 */
  function answerKey(s) {
    const p = s.paper, all = MS.paperMarks(p), total = Object.values(all).reduce((a, b) => a + b, 0), mk = n => ' <span class="mk">[' + n + T('점', n === 1 ? ' mark' : ' marks') + ']</span>', cat = c => ' <i class="cat">' + c + '</i>';
    let no = 0;
    const grid = a => '<div class="kg">' + a.map(k => '<span>' + (++no) + '. <b>' + ABCD[k] + '</b></span>').join('') + '</div>', ticks = a => '<ul>' + a.map(t => '<li>' + fmt(t) + '</li>').join('') + '</ul>', part = (t, n) => '<h3 class="part">' + t + mk(n) + '</h3>';
    return '<article class="paper akey"><div class="ph"><div><h2>' + within(s.lang, () => esc(P(s.title))) + '</h2></div><div class="nm"><p><b>' + T('정답지', 'Answer Key') + '</b> · ' + T('전체 ', 'Total: ') + total + T('점', ' marks') + '</p></div></div>' +
      (p.mc.length ? part(T('객관식', 'Multiple Choice'), p.mc.length) + grid(p.mc.map(q => q.answer)) : '') +
      (p.match ? part(T('짝짓기', 'Matching'), p.match.terms.length) + grid(p.match.terms.map((_, i) => p.match.order.indexOf(i))) : '') +
      (p.short.length ? part(T('서술형', 'Short Answer'), p.short.reduce((a, q) => a + q.pts.length, 0)) + '<p class="dir">' + T('답에 들어 있는 것마다 1점이에요.', 'Give 1 mark for each point included.') + '</p>' + p.short.map(q => '<div class="kq"><b>' + (++no) + '.</b>' + mk(q.pts.length) + cat(q.cat) + tierTag(s, q) + ticks(q.pts) + (q.model ? '<p class="km"><b>' + T('수준 4 모범 답안', 'Level 4 answer') + '</b> · ' + fmt(q.model) + '</p>' : '') + '</div>').join('') : '') +
      (p.calc.length ? part(T('계산 문제', 'Problem Solving'), p.calc.length * 4) + '<p class="dir">' + T('문제마다 아래 네 가지에 1점씩이에요.', 'For each question, give 1 mark for each of these four points.') + '</p><div class="k4">' + ticks(CALC) + '</div>' + p.calc.map(q => '<div class="kq"><b>' + (++no) + '.</b> <b class="ka">' + fmt(q.choices[q.answer]) + '</b><p>' + fmt(q.explain) + '</p></div>').join('') : '') + '</article>';
  }
  /* 화면에는 안 보이고 종이에만 나온다. 끝나면 치워서 다음 인쇄는 다시 시험지 */
  const dropKey = () => { document.body.classList.remove('keyprint'); document.querySelectorAll('.akey').forEach(e => e.remove()); };
  function printKey() {
    const s = session; if (s.state === 'write' && !confirm(T('정답지에는 답이 모두 나와요. 인쇄할까요?', 'The answer key shows every answer. Print it?'))) return;
    dropKey(); app.insertAdjacentHTML('beforeend', answerKey(s)); document.body.classList.add('keyprint'); window.print();
  }

  function paperView() {
    const s = session, p = s.paper, w = s.state === 'write', PL = f => within(s.lang, f), all = MS.paperMarks(p), total = Object.values(all).reduce((a, b) => a + b, 0), score = tally(s);
    if (!w && !s.auto) s.auto = firstMark(s);
    let no = 0, part = 0;
    const marks = n => '<span class="mk">[' + n + T('점', n === 1 ? ' mark' : ' marks') + ']</span>';
    const head = (t, d, n) => '<h3 class="part">' + T('제' + (++part) + '부', 'Part ' + ABCD[part - 1]) + ': ' + t + ' ' + marks(n) + '</h3><p class="dir">' + d + '</p>';
    const word = f => (/^(tab|rows)$/.test(f.kind) ? T('표를', 'table') : f.kind === 'gr' ? T('그래프를', 'graph') : T('그림을', 'diagram'));
    const use = (f, a, b) => '<p class="use">' + (a === b ? T('다음 ' + word(f) + ' 보고 ' + a + '번에 답하세요.', 'Use the following ' + word(f) + ' to answer question ' + a + '.') : T('다음 ' + word(f) + ' 보고 ' + a + '번과 ' + b + '번에 답하세요.', 'Use the following ' + word(f) + ' to answer questions ' + a + ' and ' + b + '.')) + '</p>' + figBox(f);
    const area = (k, n, ph) => '<textarea data-text="' + k + '" rows="' + n + '" placeholder="' + esc(ph || '') + '"' + (w ? '' : ' readonly') + '>' + esc(s.text[k] || '') + '</textarea>';
    /* 채점할 때 해설은 보는 사람의 말로 */
    const own = f => within(null, f);
    const mcHtml = () => p.mc.map((q, i) => {
      no++; const same = j => p.mc[j] && q.fig && p.mc[j].fig && JSON.stringify(p.mc[j].fig) === JSON.stringify(q.fig), ok = s.mc[i] === q.answer;
      return '<div class="pq' + (same(i - 1) ? ' pair' : '') + (w ? '' : ok ? ' ok' : ' ng') + '">' + (q.fig && !same(i - 1) ? use(q.fig, no, same(i + 1) ? no + 1 : no) : '') + '<p class="stem"><b>' + no + '.</b> ' + fmt(q.q) + tierTag(s, q) + '</p><div class="opts">' + q.choices.map((c, k) => '<button data-mc="' + i + '.' + k + '" class="' + (s.mc[i] === k ? 'sel' : '') + (!w && k === q.answer ? ' right' : '') + '"' + (w ? '' : ' disabled') + '><em>' + ABCD[k] + '</em><span>' + fmt(c) + '</span></button>').join('') + '</div>' + (w ? '' : own(() => '<div class="ans">' + (ok ? '⭕ ' : '❌ ') + T('정답 ', 'Answer ') + '<b>' + ABCD[q.answer] + '</b> · ' + fmt(q.explain) + '</div>' + (ok ? '' : detail(q, s.mc[i])))) + '</div>';
    }).join('');
    const matchHtml = () => { const m = p.match, n0 = no; no += m.terms.length; return '<div class="match"><ol class="tl">' + m.terms.map((t, i) => { const at = m.order.indexOf(i), ok = +s.pair[i] === at && s.pair[i] !== ''; return '<li class="' + (w ? '' : ok ? 'ok' : 'ng') + '"><select data-pair="' + i + '" aria-label="' + (n0 + i + 1) + '"' + (w ? '' : ' disabled') + '><option value="">__</option>' + m.order.map((_, k) => '<option value="' + k + '"' + (s.pair[i] !== '' && +s.pair[i] === k ? ' selected' : '') + '>' + ABCD[k] + '</option>').join('') + '</select> <b>' + (n0 + i + 1) + '.</b> ' + fmt(t.w) + (w || ok ? '' : ' <mark>' + ABCD[at] + '</mark>') + '</li>'; }).join('') + '</ol><ol class="dl">' + m.order.map((i, k) => '<li><b>' + ABCD[k] + '.</b> ' + fmt(m.terms[i].d) + '</li>').join('') + '</ol></div>'; };
    /* 기준마다 채점한 까닭을 이름표로. 체크를 바꾸면 tagOn 이 이름표와 점수를 다시 씀 */
    const TAG = { yes: ['yes', T('찾음', 'Found')], maybe: ['maybe', T('확인 필요', 'Check this')], no: ['no', T('못 찾음', 'Not found')], me: ['me', T('직접 고침', 'Changed by you')] };
    const tagOf = (k, j) => { const g = aiGot(s, k), b = g ? !!g[j] : s.auto[k][j] === 'yes'; return TAG[s.pts[k][j] !== b ? 'me' : g ? (b ? 'yes' : 'no') : s.auto[k][j]]; };
    const ptSum = k => (aiGot(s, k) ? T('AI 채점', 'AI marking') : T('앱 1차 채점', 'First marking by the app')) + ' · ' + s.pts[k].filter(Boolean).length + ' / ' + s.pts[k].length + T('점', s.pts[k].length === 1 ? ' mark' : ' marks');
    const locked = k => !wrote(s, k) && !(s.onPaper && s.onPaper[k]) && !aiGot(s, k);
    const ptNote = k => (locked(k) ? T('답이 비어 있어 0점이에요.', 'No answer, so 0 marks.') : !wrote(s, k) ? T('종이에 쓴 답을 보고 들어 있는 것에 체크하세요.', 'Look at your paper and tick each point it includes.') : aiGot(s, k) ? T('틀린 곳이 있으면 눌러서 고치세요.', 'Tap to correct anything that is wrong.') : s.auto[k].includes('maybe') ? T('“확인 필요”는 앱이 정하지 못해 0점으로 둔 것이에요. 답에 들어 있으면 체크하세요.', '“Check this” means the app could not decide and gave 0. Tick it if your answer includes it.') : T('낱말과 숫자를 찾아 매긴 점수예요. 다르면 눌러서 고치세요.', 'Marked by looking for key words and numbers. Tap to correct it.'));
    const rubric = (k, list, model) => own(() => '<div class="ans" data-rub="' + k + '"><p class="ptsum"><b>' + ptSum(k) + '</b></p><p class="ptnote">' + ptNote(k) + '</p>' + (s.state === 'mark' && locked(k) ? '<button data-onpaper="' + k + '">📝 ' + T('종이에 답을 썼어요', 'I answered on paper') + '</button>' : '') + list.map((t, j) => { const g = tagOf(k, j); return '<label class="pt"><input type="checkbox" data-pt="' + k + '.' + j + '"' + (s.pts[k][j] ? ' checked' : '') + (s.state === 'done' || locked(k) ? ' disabled' : '') + '> ' + fmt(t) + ' <span class="ptag ' + g[0] + '">' + g[1] + '</span></label>'; }).join('') + (model || '') + '</div>');
    const tagOn = k => own(() => { const box = app.querySelector('[data-rub="' + k + '"]'); if (!box) return; box.querySelector('.ptsum b').textContent = ptSum(k); box.querySelector('.ptnote').textContent = ptNote(k); box.querySelectorAll('.ptag').forEach((e, j) => { const g = tagOf(k, j); e.className = 'ptag ' + g[0]; e.textContent = g[1]; }); });
    /* AI에게 채점 받기: k 는 채점 기준 번호 (서술형 다음이 계산) */
    const askOf = k => { const i = k - p.short.length, q = p.short[k] || p.calc[i], c = i >= 0, to = own(lang), cs = course(unit(q.unit).course); return { course: MS.L(...['ko', 'en'].map(l => (/Grade/.test(cs.name[l]) ? '' : gname(cs.g) + ' ') + cs.name[l])), cats: c ? 'AC' : q.cat, q: q.q, fig: q.fig, lang: s.lang, to, pts: c ? CALC : q.pts, model: c ? own(() => P(q.choices[q.answer]) + '\n' + P(q.explain)) : q.model, answer: c ? GRASS.map((g, j) => [own(() => P(g)), (s.text['c' + i + j] || '').trim()]).filter(x => x[1]).map(x => x[0] + ': ' + x[1]).join('\n') : s.text['s' + k] || '' }; };
    /* hold 가 글로 바꿔 담을 때 함수는 저절로 빠짐 */
    s.askOf = askOf;
    /* 앱 안의 AI 채점 결과. 사람이 아니라 AI가 쓴 것임을 늘 밝힘 */
    const aiHtml = k => own(() => {
      const r = (s.ai || {})[k], key = MS.ai.load(), go = t => (key && s.state === 'mark' && aiCan(s, k) ? '<button data-aigo="' + k + '">✨ ' + t + '</button>' : '');
      if (aiNow.has(k)) return '<p class="aiwait">⏳ ' + T('AI가 채점하고 있어요. 1분쯤 걸릴 수 있어요.', 'The AI is marking. This can take about a minute.') + '</p>';
      if (r && r.err) return '<p class="aierr">⚠️ ' + esc(P(MS.ai.say[r.err] || MS.ai.say.net)) + (r.detail ? ' <small lang="en">(' + esc(r.detail) + ')</small>' : '') + '</p>' + go(T('다시 채점 받기', 'Try again'));
      if (!r) return key && s.state === 'mark' ? go(T('AI 채점 받기', 'Mark with AI')) || '<p class="muted small">' + T('답을 쓰지 않아서 AI가 채점하지 않았어요. 종이에 썼다면 기준을 보고 스스로 표시해 주세요.', 'No typed answer, so the AI did not mark this. If you wrote on paper, tick the points yourself.') + '</p>' : '';
      const n = r.got.filter(Boolean).length, row = (h, t) => (t ? '<p><b>' + h + '</b> ' + fmt(t) + '</p>' : '');
      return (r.again ? '<p class="aierr">⚠️ ' + esc(P(MS.ai.say[r.again] || MS.ai.say.net)) + ' ' + T('앞의 결과를 그대로 두었어요.', 'The earlier result was kept.') + '</p>' : '') + '<div class="aires"><p class="aitop"><b>🤖 ' + T('AI 채점', 'AI marking') + ' ' + n + ' / ' + r.got.length + '</b> ' + r.levels.map(v => '<span class="ailv">' + v.cat + ' ' + esc(P(MS.CATS[v.cat])) + ' · ' + (v.level === 'R' ? 'R' : T('수준 ', 'Level ') + v.level) + '</span>').join(' ') + '</p><ul>' + r.got.map((v, j) => '<li>' + (v ? '⭕' : '❌') + ' ' + (j + 1) + '. ' + fmt(r.why[j]) + '</li>').join('') + '</ul>' + r.levels.map(v => row(v.cat + ' ' + (v.level === 'R' ? 'R' : T('수준 ', 'Level ') + v.level), v.why)).join('') + row('👍 ' + T('잘한 점', 'Well done'), r.good) + row('🔧 ' + T('고칠 점', 'To fix'), r.fix) + (r.better ? '<details><summary>' + T('고쳐 쓴 답 보기', 'See an improved answer') + '</summary><p>' + fmt(r.better) + '</p></details>' : '') + '<p class="muted small">' + T('사람이 아니라 AI(' + esc(r.by) + ')가 채점했어요. 틀릴 수 있으니 까닭을 읽고, 다르게 생각하면 위의 표시를 고치세요.', 'Marked by AI (' + esc(r.by) + '), not a person. It can be wrong: read the reasons and change the ticks above if you disagree.') + '</p>' + go(T('다시 채점 받기', 'Mark again')) + '</div>';
    });
    const aiBar = () => own(() => (s.state !== 'mark' ? '' : aiNow.size ? '⏳ ' + T('AI가 서술형을 채점하고 있어요. ' + aiNow.size + '문제 남았어요.', 'The AI is marking your written answers. ' + aiNow.size + ' to go.') : Object.values(s.ai || {}).some(r => r.got) ? '🤖 ' + T('AI가 채점 기준에 표시해 두었어요. 까닭을 읽고 확인한 뒤 “채점 끝내기”를 누르세요.', 'The AI has ticked the marking guide. Read its reasons, check them, then press “Finish marking”.') : ''));
    const ask = (k, fig) => own(() => (!MS.ai.load() && !pasteOn() && !(s.ai || {})[k] ? '' : '<div class="askai"><div class="aibox" data-aibox="' + k + '" aria-live="polite">' + aiHtml(k) + '</div>' + (!pasteOn() ? '' : '<a class="btn" data-ask="' + k + '" href="' + MS.AI_URL + '" target="_blank" rel="noopener noreferrer">📋 ' + T('복사해서 AI에게 채점 받기', 'Copy and ask an AI') + '</a>' + (fig ? ' <button data-askfig="' + k + '">🖼️ ' + T('그림 복사', 'Copy figure') + '</button>' : '') + '<p class="askmsg" role="status">' + T('문제, 채점 기준, 내 답이 복사되고 Gemini가 열려요.', 'Copies the question, marking guide and your answer, then opens Gemini.') + '</p>') + '</div>'));
    const shortHtml = () => p.short.map((q, i) => { no++; return '<div class="pq">' + (q.fig ? use(q.fig, no, no) : '') + '<p class="stem"><b>' + no + '.</b> ' + fmt(q.q) + ' ' + marks(q.pts.length) + ' <i class="cat">' + q.cat + '</i>' + tierTag(s, q) + '</p>' + area('s' + i, q.pts.length + 2) + (w ? '' : rubric(i, q.pts, q.model ? own(() => '<details class="model"><summary>' + T('수준 4 모범 답안 보기', 'See a Level 4 answer') + '</summary><p>' + fmt(q.model) + '</p></details>') : '') + ask(i, q.fig)) + '</div>'; }).join('');
    const calcHtml = () => p.calc.map((q, i) => { no++; return '<div class="pq">' + (q.fig ? use(q.fig, no, no) : '') + '<p class="stem"><b>' + no + '.</b> ' + fmt(q.q) + ' ' + marks(4) + ' <i class="cat">A</i> <i class="cat">C</i></p><div class="grass">' + GRASS.map((g, j) => '<label><span>' + fmt(g) + '</span>' + area('c' + i + j, j === 3 ? 3 : 1) + '</label>').join('') + '</div>' + (w ? '' : rubric(p.short.length + i, CALC, own(() => '<p>' + T('답', 'Answer') + ' <mark>' + fmt(q.choices[q.answer]) + '</mark><br>' + fmt(q.explain) + '</p>') + ask(p.short.length + i, q.fig))) + '</div>'; }).join('');
    const formulas = () => { const ids = [...new Set(p.mc.concat(p.short, p.calc).map(q => q.unit))], F = MS.formulas(ids); return F.length ? '<details class="sheetf"><summary>📐 ' + T('공식표 (시험 때 함께 주는 종이)', 'Formula sheet') + '</summary><ul>' + F.map(f => '<li>' + fmt(f) + '</li>').join('') + '</ul></details>' : ''; };
    const table = '<table class="ktca"><tr>' + PL(() => 'KTCA'.split('').map(c => '<th><b>' + c + '</b> <span>' + esc(P(MS.CATS[c])) + '</span></th>').join('') + '<th>' + T('합계', 'Total') + '</th>') + '</tr><tr>' + 'KTCA'.split('').map(c => '<td>' + (!all[c] ? '–<b id="k' + c + '" hidden></b>' : (w ? '&nbsp;&nbsp;&nbsp;' : '<b id="k' + c + '">' + score[c][0] + '</b>') + ' / ' + all[c]) + '</td>').join('') + '<td>' + (w ? '&nbsp;&nbsp;&nbsp;' : '<b id="ksum">' + sums(score)[0] + '</b>') + ' / ' + total + '</td></tr></table>';
    const pct = Math.round(100 * sums(score)[0] / total), lv = LEVEL(pct);
    /* 영역마다 성취 수준. 성적표처럼 어디가 약한지 보여 주고 무엇을 연습할지 알려 줌 */
    const HOW = { K: MS.L('개념과 용어를 다시 보기', 'Review ideas and vocabulary'), T: MS.L('실험 설계와 자료 해석 연습하기', 'Practise planning investigations and reading data'), C: MS.L('용어·단위·순서를 갖춰 문장으로 쓰기', 'Write clearly with correct terms, units and order'), A: MS.L('실생활 상황과 계산에 써 보기', 'Use ideas in real situations and problems') };
    const levels = () => { const R = 'KTCA'.split('').filter(c => all[c]).map(c => { const v = Math.round(100 * score[c][0] / all[c]); return [c, v, LEVEL(v)]; }), low = R.slice().sort((a, b) => a[1] - b[1])[0]; return '<table class="ktca lv"><tr>' + R.map(r => '<th><b>' + r[0] + '</b> <span>' + esc(P(MS.CATS[r[0]])) + '</span></th>').join('') + '</tr><tr>' + R.map(r => '<td>' + r[1] + '%<br><b>' + (r[2] ? T('수준 ', 'Level ') + r[2] : T('수준 1 아래', 'Below 1')) + '</b></td>').join('') + '</tr></table>' + (low[1] < 80 ? '<p class="muted">💡 ' + T('다음 목표: ', 'Next step: ') + '<b>' + esc(P(MS.CATS[low[0]])) + '</b> · ' + esc(P(HOW[low[0]])) + '</p>' : ''); };
    /* 학생이 고친 기준이 있으면 고치기 전 점수도 함께 보여 줌 */
    const changed = () => { const b = basePts(s), n = s.pts.reduce((a, p, k) => a + p.filter((v, j) => v !== b[k][j]).length, 0); return n ? '<p class="muted">✏️ ' + T('직접 고친 기준 ' + n + '개 · 고치기 전 ', n + (n === 1 ? ' point' : ' points') + ' changed by you · before: ') + sums(tally(Object.assign({}, s, { pts: b })))[0] + ' / ' + total + T('점', '') + '</p>' : ''; };
    const banner = w ? '' : s.state === 'mark' ? '<section class="card explain"><b>✍️ ' + T('앱이 서술형까지 먼저 채점했어요', 'The app has marked your written answers first') + '</b><p>' + T('채점 기준마다 핵심 낱말, 숫자, 단위가 답에 있는지 찾아 매긴 1차 점수예요. 뜻까지 읽지는 못해서, 다른 말로 쓴 맞는 답을 놓치거나 틀린 설명을 맞다고 할 수 있어요. 모범 답안과 견주어 “확인 필요”부터 살펴보고 맨 아래 “채점 끝내기”를 누르세요.', 'This first score comes from looking for key words, numbers and units for each point in the marking guide. The app cannot read meaning, so it may miss a correct answer in other words or accept a wrong explanation. Compare with the Level 4 answer, start with “Check this”, then press “Finish marking” at the bottom.') + '</p><p class="aibar" role="status">' + aiBar() + '</p></section>' :
      '<section class="card center">' + A.trophy(pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0) + '<p class="score">' + pct + '%</p><p>' + (lv ? T('온타리오 성취 수준 ', 'Ontario achievement level ') + '<b>' + lv + '</b>' + (lv === 3 ? T(' (교육과정의 기준)', ' (the provincial standard)') : '') : T('아직 수준 1(50%)에 닿지 못했어요. 개념을 다시 보고 도전해 봐요.', 'Below Level 1 (50%) for now. Review the ideas and try again.')) + '</p>' + levels() + changed() + '<div class="actions mid"><button class="primary" id="pagain">' + (s.exam ? T('같은 시험 다시 풀기', 'Retake this exam') : s.same ? T('같은 문제 다시 쓰기', 'Write it again') : T('새 문제로 다시', 'New questions')) + '</button><a class="btn" href="' + s.back + '">' + T('돌아가기', 'Back') + '</a></div></section>';
    const sheet = PL(() => '<div class="ph"><div><h2>' + esc(P(s.title)) + '</h2><p>' + T('시간', 'Time') + ': ' + (s.minutes ? s.minutes + T('분', ' minutes') : T('제한 없음', 'no limit')) + ' · ' + T('전체 ', 'Total: ') + total + T('점', ' marks') + '</p>' + (s.scope ? '<p>' + T('범위', 'Units') + ': ' + s.scope.map(f => esc(P(f))).join(' · ') + '</p>' : '') + '</div><div class="nm"><p>' + T('이름', 'Name') + ': <u>' + esc(db.users[db.cur].name) + '</u></p><p>' + T('날짜', 'Date') + ': <u>' + today() + '</u></p></div></div>') + table + PL(() => formulas() +
      (p.mc.length ? head(T('객관식', 'Multiple Choice'), T('가장 알맞은 답을 하나 고르세요.', 'Choose the letter of the best answer.'), p.mc.length) + mcHtml() : '') +
      (p.match ? head(T('짝짓기', 'Matching'), T('용어마다 알맞은 뜻의 글자를 고르세요.', 'Write the letter of the correct definition beside each term.'), p.match.terms.length) + matchHtml() : '') +
      (p.short.length ? head(T('서술형', 'Short Answer'), T('완전한 문장으로 답하고, 그림이나 자료가 있으면 근거로 쓰세요. 동그라미 글자는 평가 영역이에요.', 'Answer in full sentences and refer to any figure or data. The circled letter shows the category.'), p.short.reduce((a, q) => a + q.pts.length, 0)) + shortHtml() : '') +
      (p.calc.length ? head(T('계산 문제', 'Problem Solving'), T('풀이 과정을 모두 쓰세요. 답에는 단위를 붙이세요.', 'Show all your work. Include units in your answer.'), p.calc.length * 4) + calcHtml() : ''));
    app.innerHTML = '<div class="top ptop"><button id="pquit" aria-label="' + T('나가기', 'Quit') + '">✕</button><button id="plang">🌐 ' + (s.lang === 'en' ? '한국어' : 'English') + '</button><button id="pprint">🖨️ ' + T('인쇄', 'Print') + '</button><button id="pkey">🔑 ' + T('정답지', 'Key') + '</button>' + (w && s.minutes ? '<b id="clock">' + clock(s) + '</b>' : '<span></span>') + '</div>' + banner + '<article class="paper' + (w ? '' : ' marked') + '" lang="' + s.lang + '">' + sheet + '<p class="end">— ' + PL(() => T('수고했어요', 'End of test')) + ' —</p></article><div class="actions">' + (w ? '<button class="primary grow" id="phand">' + T('제출하기', 'Submit') + '</button>' : s.state === 'mark' ? '<button class="primary grow" id="pdone">' + T('채점 끝내기', 'Finish marking') + '</button>' : '') + '</div>';
    const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
    /* 답을 고를 때 화면을 새로 그리지 않아 쓰던 글이 그대로 남음 */
    app.querySelectorAll('[data-mc]').forEach(b => b.onclick = () => { const [i, k] = b.dataset.mc.split('.').map(Number); s.mc[i] = s.mc[i] === k ? null : k; b.parentNode.querySelectorAll('button').forEach((x, j) => x.classList.toggle('sel', s.mc[i] === j)); });
    app.querySelectorAll('[data-pair]').forEach(b => b.onchange = () => { s.pair[+b.dataset.pair] = b.value; });
    app.querySelectorAll('[data-text]').forEach(b => { const fit = () => { if (b.scrollHeight > b.clientHeight + 4) b.style.height = Math.ceil(b.scrollHeight / 32) * 32 + 'px'; }; b.oninput = () => { s.text[b.dataset.text] = b.value; fit(); }; if (b.value) fit(); });
    const recount = () => { const o = tally(s); 'KTCA'.split('').forEach(c => { document.getElementById('k' + c).textContent = o[c][0]; }); document.getElementById('ksum').textContent = sums(o)[0]; };
    app.querySelectorAll('[data-pt]').forEach(b => b.onchange = () => { const [i, j] = b.dataset.pt.split('.').map(Number); s.pts[i][j] = b.checked; recount(); tagOn(i); hold(s); });
    /* AI 결과가 올 때마다 그 문제만 고쳐 그려서 읽던 자리와 펼친 답이 그대로 남음 */
    const aiOn = box => box.querySelectorAll('[data-aigo]').forEach(b => b.onclick = () => aiRun(s, [+b.dataset.aigo]));
    s.aiDraw = k => { const box = app.querySelector('[data-aibox="' + k + '"]'); if (!box) return; box.innerHTML = aiHtml(k); aiOn(box); s.pts[k].forEach((v, j) => { const c = app.querySelector('[data-pt="' + k + '.' + j + '"]'); if (c) { c.checked = v; c.disabled = s.state === 'done' || aiNow.has(k) || locked(k); } }); tagOn(k); recount(); const bar = app.querySelector('.aibar'), end = document.getElementById('pdone'); if (bar) bar.textContent = aiBar(); if (end) end.disabled = !!aiNow.size; };
    if (!w) { aiOn(app); aiNow.forEach(s.aiDraw); }
    app.querySelectorAll('[data-onpaper]').forEach(b => b.onclick = () => { const y = window.scrollY; (s.onPaper = s.onPaper || {})[b.dataset.onpaper] = true; hold(s); paperView(); window.scrollTo(0, y); });
    const tell = (b, t) => { const e = b.closest('.askai').querySelector('.askmsg'); e.classList.add('on'); e.textContent = t; return e; };
    app.querySelectorAll('[data-ask]').forEach(b => b.onclick = e => {
      const o = askOf(+b.dataset.ask), text = MS.askText(o); hold(s);
      if (MS.copyNow(text)) return tell(b, T('복사했어요! Gemini 입력 칸에 붙여넣고 보내세요. ', 'Copied! Paste it into Gemini and send. ') + (o.answer.trim() ? '' : T('종이에 쓴 답은 사진도 함께 올리세요. ', 'Add a photo of your answer if you wrote it on paper. ')) + (s.state === 'mark' ? T('결과를 보고 위 채점 기준에 체크하세요. ', 'Then tick the marking guide above. ') : '') + T('AI도 틀릴 수 있으니 까닭을 꼭 읽어 보세요. ChatGPT나 Claude에 붙여도 돼요.', 'AI can be wrong, so read its reasons. ChatGPT or Claude works too.'));
      /* 자동 복사가 막힌 브라우저: 글을 보여 주고 손으로 복사하게 함 */
      e.preventDefault(); const m = tell(b, T('자동 복사가 안 돼요. 아래 글을 모두 골라 복사한 뒤 ', 'Automatic copy is blocked. Select and copy the text below, then ')), a = document.createElement('a'), box = document.createElement('textarea');
      a.href = MS.AI_URL; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = T('Gemini를 여세요.', 'open Gemini.'); box.readOnly = true; box.rows = 6; box.value = text; box.onfocus = () => box.select(); m.append(a, box);
    });
    app.querySelectorAll('[data-askfig]').forEach(b => b.onclick = async () => {
      const svg = b.closest('.pq').querySelector('.figbox svg');
      try { tell(b, await MS.copyFig(svg) === 'copy' ? T('그림을 복사했어요. Gemini에 글을 붙여넣은 다음, 돌아와 그림을 복사해 한 번 더 붙여넣으세요.', 'Figure copied. Paste the text into Gemini first, then come back, copy the figure and paste it too.') : T('그림을 파일로 저장했어요. Gemini에 올리세요.', 'Figure saved as a file. Upload it to Gemini.')); } catch (e) { tell(b, T('그림을 복사하지 못했어요. 화면을 캡처해 붙여 주세요.', 'Could not copy the figure. Please use a screenshot.')); }
    });
    on('plang', () => { const y = window.scrollY; s.lang = s.lang === 'en' ? 'ko' : 'en'; db.paper = s.lang; save(); paperView(); window.scrollTo(0, y); });
    // 공식표와 모범 답안은 접혀 있어도 인쇄할 때는 펼치고, 끝나면 되돌린다 (Ctrl+P도 같다). 채점한 시험지에서는 안 쓴 답 줄을 빼고, 쓴 답은 길어도 다 나오게 한다
    let shut = [];
    window.onbeforeprint = () => { shut = [...document.querySelectorAll('.sheetf:not([open]),.model:not([open])')]; shut.forEach(d => { d.open = true; }); app.querySelectorAll('.paper textarea').forEach(b => { b.classList.toggle('has', !!b.value.trim()); b.style.minHeight = w ? b.rows * 32 + 'px' : ''; }); };
    window.onafterprint = () => { shut.forEach(d => { d.open = false; }); shut = []; app.querySelectorAll('.paper textarea').forEach(b => { b.style.minHeight = ''; }); dropKey(); };
    on('pprint', () => { dropKey(); window.print(); });
    on('pkey', printKey);
    on('pquit', () => { const used = s.mc.some(v => v !== null) || Object.values(s.text).some(Boolean); if (w && used && !confirm(T('나가면 쓴 답이 지워져요. 나갈까요?', 'Your answers will be lost. Leave?'))) return; go(s.back); });
    on('phand', () => { const blank = s.mc.filter(v => v === null).length + s.pair.filter(v => v === '').length; if (blank && !confirm(T('안 푼 문제가 ' + blank + '개 있어요. 제출할까요?', blank + ' unanswered. Submit anyway?'))) return; handIn(); });
    on('pdone', closePaper);
    on('pagain', () => startPaper(s.get, { title: s.title, back: s.back, minutes: s.minutes, unitId: s.unitId, essay: s.essay, exam: s.exam, same: s.same, name: s.name }));
  }

  function confetti() {
    const box = document.createElement('div'); box.className = 'confetti';
    box.innerHTML = Array.from({ length: 36 }, (_, i) => '<i style="left:' + Math.random() * 100 + '%;background:' + ['#ff7aa2', '#ffc83d', '#4f7cff', '#35c28f', '#8b6cf6'][i % 5] + ';animation-delay:' + Math.random() * 0.25 + 's"></i>').join('');
    document.body.appendChild(box); setTimeout(() => box.remove(), 1700);
  }

  function play() {
    const s = session || (session = held()); if (!s) return go('#/');
    if (s.paper) return paperView();
    if (s.done) return result();
    const it = s.items[s.i], pickd = s.picks[s.i], shown = pickd !== null, last = s.i === s.items.length - 1;
    const good = pickd === it.answer;
    const dots = '<div class="dots">' + s.items.map((q, i) => '<i class="' + (i === s.i ? 'now ' : '') + (s.picks[i] === null ? '' : s.picks[i] === q.answer ? 'good' : 'bad') + '"></i>').join('') + '</div>';
    let combo = 0; for (let i = s.i; i >= 0 && s.picks[i] === s.items[i].answer; i--) combo++;
    const tip = TYPES[it.level][1];
    let mid;
    mid = '<div class="choices">' + it.choices.map((c, k) => {
      let cls = pickd === k ? 'sel' : '';
      if (shown) cls = k === it.answer ? 'good' : pickd === k ? 'bad' : '';
      return '<button class="' + cls + '" data-k="' + k + '"' + (shown ? ' disabled' : '') + '><em>' + ABCD[k] + '</em><span>' + fmt(c) + '</span></button>';
    }).join('') + '</div>' + (shown ? '<div class="feedback ' + (good ? 'good' : 'bad') + '">' + A.mascot(good ? 'cheer' : 'sad') + '<div><b>' + (good ? T('정답! +10 XP', 'Correct! +10 XP') + (combo > 1 ? ' 🔥' + combo + T('연속', ' in a row') : '') : T('아쉬워요. 다시 볼까요?', 'So close. Let’s look.')) + '</b><p>' + fmt(it.explain) + '</p>' + (good ? '' : '<p class="muted">💡 ' + fmt(tip) + '</p>') + '</div></div>' + (good ? '' : detail(it, pickd)) : '');
    const ready = shown;
    app.innerHTML = '<div class="top"><a href="' + s.back + '">✕</a><span>' + esc(P(s.title)) + ' · ' + (s.i + 1) + '/' + s.items.length + '</span>' + '<span></span></div>' + dots +
      '<section class="card q"><span class="tag">' + T(...LEVELS[it.level]) + '</span>' + figBox(it.fig) + '<p>' + fmt(it.q) + '</p></section>' + mid +
      '<div class="actions">' + (shown ? '<button id="twin"' + (good ? '' : ' class="warn"') + '>👯 ' + (good ? T('쌍둥이 문제', 'Twin question') : T('비슷한 문제로 다시!', 'Try a similar one!')) + '</button>' : '') +
      (!last ? '<button id="next" class="primary grow"' + (ready ? '' : ' disabled') + '>' + T('다음', 'Next') + ' →</button>' : '') +
      (last ? '<button id="fin" class="primary grow"' + (ready ? '' : ' disabled') + '>' + T('결과 보기', 'See results') + '</button>' : '') + '</div>';
    app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      s.picks[s.i] = +b.dataset.k;
      record(it, s.picks[s.i] === it.answer); if (s.picks[s.i] === it.answer) confetti();
      play();
    });
    const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
    on('twin', () => {
      const q = MS.similar(it, new Set(s.items.map(x => x.id)));
      if (s.picks[s.i] === it.answer) delete q.src;
      s.items.splice(s.i + 1, 0, q); s.picks.splice(s.i + 1, 0, null); s.i++; play();
    });
    on('next', () => { s.i++; play(); window.scrollTo(0, 0); });
    on('fin', finish);
  }

  const similarSet = list => { const seen = new Set(list.map(q => q.id)); return list.map(q => { const n = MS.similar(q, seen); seen.add(n.id); return n; }); };
  const score = s => s.items.filter((q, i) => s.picks[i] === q.answer).length;
  const points = s => Math.round(100 * score(s) / s.items.length);
  function finish() {
    const s = session; if (!s || s.done) return;
    s.done = true;
    result();
    if (points(s) >= 80) confetti();
  }

  function result() {
    const s = session, r = score(s), pct = points(s);
    app.innerHTML = '<section class="card center">' + A.trophy(pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0) + '<p class="score">' + pct + T('점', ' pts') + '</p><p>' + r + ' / ' + s.items.length + '</p>' + A.mascot(pct >= 80 ? 'cheer' : pct >= 50 ? 'happy' : 'think') + '<p>' +
      (pct >= 80 ? T('아주 잘했어요. 다음 단계에 도전!', 'Great work. Try the next step!') : pct >= 50 ? T('좋아요. 틀린 문제를 복습해 봅시다.', 'Good. Review the ones you missed.') : T('개념 그림을 다시 보고 도전해 봐요.', 'Look at the concept pictures and try again.')) +
      '</p><div class="actions mid">' + (r < s.items.length ? '<button class="warn" id="sim">👯 ' + T('틀린 ' + (s.items.length - r) + '문제와 비슷한 문제 풀기', 'Practise ' + (s.items.length - r) + ' similar questions') + '</button>' : '') + (s.again ? '<button class="primary" id="again">' + T('새 문제로 다시', 'New questions') + '</button>' : '') + '<a class="btn" href="' + s.back + '">' + T('돌아가기', 'Back') + '</a></div></section>' +
      s.items.map((q, i) => '<details class="card ' + (s.picks[i] === q.answer ? 'good' : 'bad') + '"' + (s.picks[i] === q.answer ? '' : ' open') + '><summary>' + (s.picks[i] === q.answer ? '⭕' : '❌') + ' ' + (i + 1) + '. ' + fmt(q.q) + '</summary>' + figBox(q.fig) + ('<p>' + T('내 답', 'Your answer') + ': ' + (s.picks[i] === null ? '—' : fmt(q.choices[s.picks[i]])) + '</p>') + '<p>' + T('정답', 'Answer') + ': <mark>' + fmt(q.choices[q.answer]) + '</mark></p><p class="muted">' + fmt(q.explain) + '</p>' + (s.picks[i] === q.answer ? '' : detail(q, s.picks[i])) + '</details>').join('');
    const sim = document.getElementById('sim');
    if (sim) sim.onclick = () => { const miss = s.items.filter((q, i) => s.picks[i] !== q.answer); start(similarSet(miss), { title: MS.L('비슷한 문제 복습', 'Similar questions'), back: s.back }); };
    const a = document.getElementById('again');
    if (a) a.onclick = () => start(s.again(), { title: s.title, back: s.back, again: s.again });
  }

  /* 실전 시험: 과목마다 중간고사와 기말고사 10회씩 + 랜덤. 기말고사 기록의 열쇠는 예전 그대로 */
  function mock() {
    const list = groups(gradeTab).map(x => x.c), K = MS.KIND, key = (c, k, n) => c.id + '|' + (k === 'mid' ? 'm' : '') + n;
    const btn = (c, i, k, n) => { const best = me().exams[key(c, k, n)]; return '<button data-c="' + i + '" data-kind="' + k + '" data-n="' + n + '" class="' + (best >= 90 ? 'full' : '') + '"><b>' + T((n + 1) + '회', 'Exam ' + (n + 1)) + '</b><small>' + (best === undefined ? T('도전!', 'Try it!') : (best >= 90 ? '⭐ ' : '') + T('최고 ' + best + '점', 'Best ' + best)) + '</small></button>'; };
    const tests = c => { const us = MS.units.filter(u => u.course === c.id); return '<details class="xunits"><summary>' + LG.ico('map') + T('단원 시험', 'Unit tests') + ' <small>' + T(us.length + '단원 · 45분', us.length + ' units · 45 min') + '</small></summary>' + us.map(u => '<div class="xunit"><b>' + A.icon(u.id, 'tiny') + esc(P(u.title)) + '</b>' + unitBtns(u.id) + '</div>').join('') + '</details>'; };
    const part = (c, i, k) => '<div class="exam"><h5>' + LG.ico(k === 'mid' ? 'book' : 'cup') + esc(P(MS.kindName(c.id, k))) + ' <small>' + T(K[k].minutes + '분', K[k].minutes + ' min') + '</small></h5><p class="muted">' + (k === 'mid' ? T('범위: ', 'Covers: ') + MS.examUnits(c.id, k).map(u => esc(P(u.title))).join(' · ') : T('범위: 모든 단원', 'Covers: all units')) + '</p><div class="sets ten">' + Array.from({ length: K[k].n }, (_, n) => btn(c, i, k, n)).join('') + '<button data-c="' + i + '" data-kind="' + k + '"><b>🎲</b><small>' + T('랜덤 시험', 'Random') + '</small></button></div></div>';
    app.innerHTML = '<section class="hero">' + A.mascot('think') + '<div><div class="bubble">' + T('학교 시험처럼! 단원 시험 → 중간고사 → 기말고사 순서로 도전해요.', 'Just like school: unit tests, then the midterm, then the final.') + '</div></div></section>' + gradeTabs() + '<section class="card explain"><b>🍁 ' + T('온타리오 평가 방식', 'How Ontario evaluates') + '</b><p>' + (list[0].g < 3 ? T('7·8학년은 의무 기말 필기시험이 없어요. 여기 시험은 배운 것을 모아 보는 연습이에요.', 'Grades 7 and 8 have no mandatory final written exam. These papers are for reviewing what you have learned.') : T('2026-27학년도부터 이 학년의 과학은 기말 필기시험이 최종 성적의 ' + (list[0].g < 5 ? 20 : 25) + '%예요. 중간고사는 의무가 아니라 학교와 선생님마다 달라요.', 'From 2026-27 the final written exam in science counts for ' + (list[0].g < 5 ? 20 : 25) + '% of the final mark in this grade. Midterms are not mandatory and vary by school and teacher.')) + ' ' + T('시험은 지식(K)·탐구(T)·의사소통(C)·적용(A) 네 영역을 고르게 봐요.', 'Papers balance Knowledge (K), Thinking (T), Communication (C) and Application (A).') + '</p><p>🔁 ' + T('중간 ' + K.mid.block + '회, 기말 ' + K.fin.block + '회마다 한 묶음이에요. 묶음 안에서는 문제가 겹치지 않고, 뒤 회차로 갈수록 앞에 나온 문제가 다시 나와요. 중간고사의 서술형은 10회 모두 달라요. 계산 문제는 숫자가 달라져요.', 'Midterms come in groups of ' + K.mid.block + ' and finals in groups of ' + K.fin.block + '. Questions never repeat within a group; later exams bring back more of the earlier ones. Written questions never repeat across the 10 midterms. Calculation questions use new numbers.') + '</p><p>⛰️ ' + T('서술형은 기본 문제 뒤에 응용과 심화가 나와요. 중간은 응용 ' + K.mid.apply + ' · 심화 ' + K.mid.deep + ', 기말은 응용 ' + K.fin.apply + ' · 심화 ' + K.fin.deep + '문제예요. 심화는 여러 개념을 이어서 풀어요.', 'Written questions run from basic to applied to advanced: ' + K.mid.apply + ' applied and ' + K.mid.deep + ' advanced on a midterm, ' + K.fin.apply + ' and ' + K.fin.deep + ' on a final. Advanced questions link several ideas.') + '</p></section>' +
      list.map((c, i) => '<section class="card center"><h4>' + A.icon(MS.units.find(u => u.course === c.id).id, 'tiny') + esc(P(c.name)) + '</h4>' + tests(c) + part(c, i, 'mid') + part(c, i, 'fin') + '</section>').join('');
    onGrade(mock); onUnitBtns('#/mock');
    app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      const c = list[+b.dataset.c], k = b.dataset.kind, fixed = b.dataset.n !== undefined, n = +b.dataset.n, get = () => (fixed ? MS.examPaper(c.id, k, n) : MS.randomPaper(c.id, k));
      const name = MS.L(MS.kindName(c.id, k).ko + ' · ' + c.name.ko + ' (' + (fixed ? (n + 1) + '회' : '랜덤') + ')', MS.kindName(c.id, k).en + ': ' + c.name.en + (fixed ? ' (Exam\u00a0' + (n + 1) + ')' : ' (random)'));
      startPaper(get, { title: name, back: '#/mock', minutes: K[k].minutes, name, scope: k === 'mid' ? MS.examUnits(c.id, k).map(u => u.title) : null, exam: fixed ? key(c, k, n) : undefined });
    });
  }

  function wrong() {
    const w = me().wrong;
    app.innerHTML = '<section class="hero">' + A.mascot(w.length ? 'think' : 'cheer') + '<div><div class="bubble">' + (w.length ? T('틀린 문제 ' + w.length + '개! 비슷한 문제를 맞히면 사라져요.', w.length + ' to review. Solve a similar one to clear it.') : T('틀린 문제가 없어요. 최고!', 'Nothing to review. Amazing!')) + '</div>' + (w.length ? '<div class="actions"><button class="primary" id="like">👯 ' + T('비슷한 문제로 복습', 'Practise similar ones') + '</button><button id="retry">' + T('틀린 문제 그대로', 'Same questions') + '</button></div>' : '') + '</div></section>' +
      w.map(q => '<section class="card row">' + emoji(q.unit, true) + '<div><small>' + esc(P(unit(q.unit).title)) + ' · ' + T(...LEVELS[q.level]) + '</small>' + figBox(q.fig) + '<p>' + fmt(q.q) + '</p></div></section>').join('');
    const like = document.getElementById('like');
    if (like) like.onclick = () => { const get = () => similarSet(MS.shuffle(me().wrong).slice(0, 10)); start(get(), { title: MS.L('비슷한 문제 복습', 'Similar questions'), back: '#/wrong' }); };
    const b = document.getElementById('retry');
    if (b) b.onclick = () => start(MS.shuffle(w).slice(0, 10), { title: MS.L('오답 복습', 'Review'), back: '#/wrong' });
  }

  function progress() {
    const d = me();
    const week = Array.from({ length: 7 }, (_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); return { n: d.days[x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate()] || 0, l: (x.getMonth() + 1) + '/' + x.getDate() }; });
    const t = totals(), x = xp(), lv = Math.floor(x / 200) + 1, left = 200 - x % 200, won = Object.keys(d.stats).filter(mastered).length, got = badges(), have = got.filter(b => b[2] >= b[3]).length;
    const now = new Date(), y = now.getFullYear(), m = now.getMonth(), size = new Date(y, m + 1, 0).getDate(), first = new Date(y, m, 1).getDay(), on = i => d.days[y + '-' + (m + 1) + '-' + i] || 0;
    const month = Array.from({ length: size }, (_, i) => on(i + 1)), names = db.lang === 'ko' ? ['일', '월', '화', '수', '목', '금', '토'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const tile = (k, bg, v, n) => '<div>' + LG.sign(k, bg) + '<b>' + v + '</b><small>' + n + '</small></div>', asked = n => T(n + '문제', n + (n === 1 ? ' question' : ' questions'));
    app.innerHTML = '<section class="card log"><h3>' + LG.ico('book') + T(esc(db.users[db.cur].name) + '의 모험 일지', esc(db.users[db.cur].name) + '’s adventure log') + '</h3>' + LG.trail(ava(db.cur), (x % 200) / 200, lv) +
      '<p class="lvl"><b>Lv.' + lv + '</b><span class="bar"><i style="width:' + (x % 200) / 2 + '%"></i></span><small>' + T('다음 레벨까지 ' + left + ' XP', left + ' XP to go') + '</small></p>' +
      '<div class="tiles">' + tile('book', '#dcecff', t.n, T('푼 문제', 'Questions')) + tile('target', '#ffe0e5', t.n ? Math.round(100 * t.r / t.n) + '%' : '—', T('정답률', 'Correct')) + tile('flame', '#ffe5d3', streak() + T('일', ''), T('연속 공부', 'Day streak')) + tile('star', '#fff1c2', won, T('모은 별', 'Stars')) + '</div>' +
      '<details class="who"><summary>' + LG.ico('palette') + T('내 동물과 이름 바꾸기', 'Change my animal and name') + '</summary><div class="avatars">' + A.AVATARS.map(([, k, e], i) => '<button data-ava="' + i + '" title="' + T(k, e) + '" aria-label="' + T(k, e) + '" class="' + (ava(db.cur) === i ? 'on' : '') + '">' + A.avatar(i) + '<small>' + T(k, e) + '</small></button>').join('') + '</div><p class="center"><input id="name" maxlength="30" aria-label="' + T('이름', 'Name') + '" value="' + esc(db.users[db.cur].name) + '"> <button id="rename">' + T('저장', 'Save') + '</button></p></details></section>' +
      '<section class="card"><h4>' + LG.ico('tulip') + T('일주일 꽃밭', 'My week garden') + '</h4><div class="garden">' + week.map((w, i) => '<div class="' + (i === 6 ? 'now' : '') + '" title="' + w.l + ' · ' + asked(w.n) + '"><b>' + w.n + '</b>' + LG.pot(w.n, i) + '<small>' + (i === 6 ? T('오늘', 'Today') : w.l) + '</small></div>').join('') + '</div><p class="muted small center">' + T('문제를 풀면 자라요. 하루 20문제면 활짝 핀 꽃!', 'Questions make it grow. 20 in a day gives a full bloom!') + '</p></section>' +
      '<section class="card"><h4>' + LG.ico('paw') + T((m + 1) + '월 발자국 달력', now.toLocaleString('en', { month: 'long' }) + ' stamps') + ' <small class="muted">' + T(month.filter(Boolean).length + '일 공부했어요', month.filter(Boolean).length + (month.filter(Boolean).length === 1 ? ' day studied' : ' days studied')) + '</small></h4><div class="cal">' + names.map(n => '<em>' + n + '</em>').join('') + '<span class="gap"></span>'.repeat(first) + month.map((n, i) => '<span class="' + (i + 1 === now.getDate() ? 'now' : '') + '" title="' + asked(n) + '"><small>' + (i + 1) + '</small>' + (n ? LG.stamp(n >= 20) : '') + '</span>').join('') + '</div></section>' +
      '<section class="card"><h4>' + LG.ico('medal') + T('메달', 'Medals') + ' <small class="muted">' + have + ' / ' + got.length + '</small></h4><div class="badges">' + got.map(([k, n, v, goal]) => { const ok = v >= goal; return '<div class="' + (ok ? 'on' : '') + '">' + LG.medal(k, ok) + '<b>' + n + '</b>' + (ok ? '<small>' + T('받았어요!', 'Earned!') + '</small>' : '<span class="bar"><i style="width:' + Math.round(100 * v / goal) + '%"></i></span><small>' + v + ' / ' + goal + '</small>') + '</div>'; }).join('') + '</div></section>' +
      '<section class="card"><h4>' + LG.ico('map') + T('단원별 기록', 'By unit') + '</h4>' + gradeTabs() + '<div class="ulog">' + tabUnits(gradeTab).map(u => '<div class="row">' + A.icon(u.id, 'small') + '<div class="grow"><b>' + esc(P(u.title)) + '</b> <span class="stars">' + stars(u.id) + '</span>' + [0, 1, 2].map(l => { const s = d.stats[u.id + ':' + l], v = s ? Math.round(100 * s.right / s.total) : 0; return '<div class="meter"><small>' + T(...LEVELS[l]) + '</small><span class="bar l' + l + '"><i style="width:' + v + '%"></i></span><small>' + (s ? v + '%' : '—') + '</small></div>'; }).join('') + '</div></div>').join('') + '</div></section>' +
      '<section class="card"><h4>' + LG.ico('cup') + T('실전 시험 기록', 'Exam history') + '</h4>' + (d.tests.length ? '<div class="cups">' + d.tests.slice(0, 20).map(e => { const v = e.total ? Math.round(100 * e.right / e.total) : 0; return '<div>' + LG.cup(v) + '<div class="grow"><b>' + esc(P(e.name)) + '</b><span class="bar"><i style="width:' + v + '%"></i></span><small>' + e.date + ' · ' + e.right + '/' + e.total + (e.base !== undefined && e.base !== e.right ? T(' (고치기 전 ', ' (before changes ') + e.base + ')' : '') + '</small></div><strong>' + v + '%</strong></div>'; }).join('') + '</div>' : '<div class="say">' + A.mascot('think') + '<p class="bubble">' + T('아직 시험 기록이 없어요. 첫 트로피에 도전해 볼까요?', 'No exams yet. Ready to try for your first trophy?') + '</p></div>') + '</section><section class="card parent"><h4>✍️ ' + T('채점 방법 설정', 'Marking settings') + '</h4><p>' + T('서술형과 계산 문제를 제출한 뒤 어떻게 채점할지 정해요.', 'Choose how written answers are marked after submitting.') + '</p>' +
      '<div class="mway"><b>1. ' + T('앱에서 채점', 'Marking in the app') + '</b><span>' + T('늘 켜져 있어요. 핵심 낱말과 숫자를 찾아 1차 점수를 매기고, 눌러서 고칠 수 있어요.', 'Always on. The app gives a first score by looking for key words and numbers, and you can correct it.') + '</span></div>' +
      '<div class="mway"><b>2. ' + T('부모님 API 키로 AI 채점', 'AI marking with a parent’s API key') + '</b><span>' + (MS.ai.load() ? '✅ ' + T('켜져 있어요. 제출하면 AI가 바로 채점해요.', 'On. The AI marks right after submitting.') : T('꺼져 있어요. 키를 넣으면 제출하자마자 AI가 채점해요.', 'Off. Add a key and the AI marks right after submitting.')) + '</span><a class="btn" href="#/parent">' + (MS.ai.load() ? T('키 바꾸기·지우기', 'Change or remove key') : T('키 넣기', 'Add a key')) + '</a></div>' +
      '<div class="mway"><b>3. ' + T('복사해서 AI에 붙여넣기', 'Copy and paste into an AI') + '</b><span>' + T('앱 점수가 애매한 문제만 Gemini 같은 AI에 붙여넣어 확인해요. 키도 API 요금도 없어요.', 'Use it for answers the app is unsure about: paste them into an AI such as Gemini. No key and no API charges.') + '</span><label class="pt"><input type="checkbox" id="paste"' + (pasteOn() ? ' checked' : '') + '> ' + T('복사 단추 보이기', 'Show the copy button') + '</label></div></section><p><button id="reset">' + T('이 학생의 기록 지우기', 'Reset this student’s data') + '</button></p>';
    onGrade(progress);
    app.querySelectorAll('[data-ava]').forEach(b => b.onclick = () => { db.users[db.cur].avatar = +b.dataset.ava; save(); route(); });
    document.getElementById('paste').onchange = e => { db.paste = e.target.checked; save(); };
    document.getElementById('rename').onclick = () => { const v = document.getElementById('name').value.trim(); if (v) { db.users[db.cur].name = v; save(); route(); } };
    document.getElementById('reset').onclick = () => { if (confirm(T('정말 지울까요?', 'Delete all records?'))) { db.users[db.cur].data = fresh(); save(); route(); } };
  }

  /* 부모님 설정: AI 채점에 쓸 API 키. 키는 이 기기에만 저장 (js/aimark.js) */
  let aiWho = '';
  function parent() {
    const c = MS.ai.load(), W = MS.ai.WHO, who = aiWho || (c ? c.who : 'claude'), w = W[who], back = held(), same = c && c.who === who;
    app.innerHTML = '<p><a class="back" href="' + (back ? '#/play' : '#/progress') + '">← ' + (back ? T('풀던 시험지로', 'Back to the paper') : T('내 기록', 'My page')) + '</a></p><section class="card parent"><h3>👪 ' + T('부모님 설정: AI 자동 채점', 'Parent settings: AI marking') + '</h3>' +
      '<p>' + T('부모님의 API 키를 넣으면, 학생이 시험이나 서술형을 제출한 뒤 AI가 OCDSB 기준으로 바로 채점해요. 복사해서 붙여넣지 않아도 돼요.', 'With a parent’s API key, the AI marks written answers to the OCDSB levels right after the student submits. No copying and pasting.') + '</p>' +
      (c ? '<p class="aiset">✅ <b>' + T('사용 중', 'In use') + '</b>: ' + W[c.who].name + ' · ' + esc((W[c.who].models.find(m => m[0] === c.model) || W[c.who].models[0])[1]) + ' · ' + T('키', 'key') + ' …' + esc(c.key.slice(-4)) + ' <button id="aidel">' + T('키 지우기', 'Remove key') + '</button></p>' : '') +
      '<div class="tabs">' + Object.keys(W).map(k => '<button data-who="' + k + '" class="' + (k === who ? 'on' : '') + '">' + W[k].name + '</button>').join('') + '</div>' +
      '<form id="aiform"><label>' + T('API 키', 'API key') + ' <a href="' + w.url + '" target="_blank" rel="noopener noreferrer">' + T('키 만들기', 'Create a key') + ' ↗</a><input id="aikey" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (same ? T('그대로 두면 지금 키를 계속 써요', 'Leave empty to keep the current key') : w.hint) + '"></label>' +
      '<label>' + T('모델', 'Model') + '<select id="aimodel">' + w.models.map((m, i) => '<option value="' + m[0] + '"' + (same && c.model === m[0] ? ' selected' : '') + '>' + m[1] + ' · ' + (i ? T('더 저렴함', 'costs less') : T('가장 꼼꼼함 (추천)', 'most careful (recommended)')) + '</option>').join('') + '</select></label>' +
      '<label class="pt"><input type="checkbox" id="aiok"> ' + T('저는 만 18세 이상인 부모나 보호자예요. 학생의 답안이 채점을 위해 ' + w.name + '에 보내지는 데 동의해요.', 'I am a parent or guardian aged 18 or over. I agree that the student’s answers are sent to ' + w.name + ' for marking.') + '</label>' +
      (w.teen ? '<label class="pt"><input type="checkbox" id="aiteen"> ' + T('이 기기로 공부하는 학생은 모두 만 13세 이상이에요. (OpenAI는 만 13세 미만의 정보에 따로 조건을 두고 있어요.)', 'Every student using this device is 13 or older. (OpenAI sets extra conditions for data from children under 13.)') + '</label>' : '') +
      '<p class="aimsg" role="status"></p><button class="primary" id="aisave">' + T('확인하고 저장', 'Check and save') + '</button></form>' +
      '<h4>' + T('알아 두실 것', 'Good to know') + '</h4><ul><li>' + [
        T('키는 <b>이 기기의 이 브라우저에만</b> 저장되고, 고른 회사로 채점을 부탁할 때만 쓰여요. 다른 기기에는 따로 넣어야 해요.', 'The key is kept <b>only in this browser on this device</b> and used only to ask the company you chose. Enter it again on other devices.'),
        T('이 기기를 쓰는 사람은 마음먹으면 키를 찾아낼 수 있어요. <b>이 앱에만 쓰는 새 키</b>를 만들고, 그 회사 사이트에서 <b>월 사용 한도</b>를 낮게 정해 주세요. 함께 쓰는 컴퓨터에는 넣지 마세요.', 'Someone using this device could dig the key out. Make <b>a new key just for this app</b>, set a low <b>monthly spending limit</b> on the company’s site, and never enter it on a shared computer.'),
        T('요금은 키 주인에게 나와요. 글을 쓴 문제마다 한 번씩 부르고, 다시 채점하면 또 나와요.', 'The key’s owner is charged: one call for each written answer, and again for each re-mark.'),
        T('문제, 채점 기준, 답만 보내고 학생 이름은 보내지 않아요. 답에 이름이나 개인정보를 쓰지 않게 해 주세요.', 'Only the question, marking guide and answer are sent, never the student’s name. Ask students not to write personal details in answers.'),
        T('AI 점수는 틀릴 수 있는 연습용이에요. 학교 성적이 아니에요.', 'AI marks are for practice and can be wrong. They are not school grades.'),
        T('Gemini API는 18세 미만이 쓸 만한 앱을 약관으로 막고 있어서 넣을 수 없어요.', 'The Gemini API is not offered because its terms do not allow apps likely to be used by people under 18.')].join('</li><li>') + '</li></ul></section>';
    const $ = id => document.getElementById(id), msg = (t, ok) => { const m = app.querySelector('.aimsg'); m.textContent = t; m.className = 'aimsg ' + (ok ? 'ok' : 'no'); };
    app.querySelectorAll('[data-who]').forEach(b => b.onclick = () => { aiWho = b.dataset.who; parent(); });
    if (c) $('aidel').onclick = () => { if (confirm(T('이 기기에서 키를 지울까요?', 'Remove the key from this device?'))) { MS.ai.clear(); parent(); } };
    $('aiform').onsubmit = async e => {
      e.preventDefault(); const key = $('aikey').value.trim() || (same ? c.key : ''), model = $('aimodel').value;
      if (/^AIza|^AQ\./.test(key)) return msg(T('Gemini 키로 보여요. Gemini API는 약관 때문에 이 앱에 쓸 수 없어요.', 'This looks like a Gemini key. The Gemini API’s terms do not allow it in this app.'));
      if (!MS.ai.looks(who, key)) return msg(T(w.name + ' 키는 ' + w.hint + ' 모양이에요. 고른 회사와 키를 확인해 주세요.', 'A ' + w.name + ' key looks like ' + w.hint + '. Check the company and the key.'));
      if (!$('aiok').checked || (w.teen && !$('aiteen').checked)) return msg(T('위의 확인란에 표시해 주세요.', 'Please tick the boxes above.'));
      $('aisave').disabled = true; msg('⏳ ' + T('키를 확인하고 있어요.', 'Checking the key.'), true); let sure = true;
      try { await MS.ai.test(who, key); } catch (x) { if (!$('aisave')) return; if (/^(key|net|slow)$/.test(x.code)) { $('aisave').disabled = false; return msg(P(MS.ai.say[x.code])); } sure = false; }
      if (!$('aisave')) return; if (!MS.ai.save({ who, key, model })) { $('aisave').disabled = false; return msg(T('이 브라우저는 저장을 막고 있어요. 비공개 창이 아닌지 확인해 주세요.', 'This browser blocks saving. Check that it is not a private window.')); }
      aiWho = ''; parent(); msg(sure ? '✅ ' + T('키를 저장했어요. 이제 제출하면 AI가 바로 채점해요.', 'Saved. The AI now marks answers after submitting.') : '✅ ' + T('키를 저장했지만 미리 확인하지는 못했어요. 한 문제를 채점해 보세요.', 'Saved, but the key could not be checked first. Try marking one question.'), true);
    };
  }

  /* 자료실: 실제 표와 상수를 과목별로 모아 둔 곳 */
  let refBy = 'topic', refAt = { topic: 'chem', grade: 0 };
  function refs(id) {
    const s = MS.ref.sheet(id);
    if (s) { const us = [...new Set(s.at.map(x => x.split('/')[0]))].map(unit); app.innerHTML = '<p><a class="back" href="#/ref">← ' + T('자료실', 'All data') + '</a></p><section class="card concept sheetpage"><h3>' + s.emo + ' ' + fmt(s.name) + '</h3>' + MS.ref.html(s, refKit()) + '</section><section class="card"><h4>📖 ' + T('이 자료를 쓰는 단원', 'Units that use this') + '</h4><p class="uselist">' + us.map(u => '<a class="btn" href="#/unit/' + u.id + '">' + esc(P(u.title)) + '</a>').join('') + '</p></section>'; MS.ref.on(app, refKit()); return; }
    const R = MS.ref, tile = s => '<a class="rtile s-' + s.shelf + '" href="#/ref/' + s.id + '"><i>' + s.emo + '</i><span><b>' + fmt(s.short) + '</b><small>' + T('', 'Grade ') + (s.grades.length > 2 ? s.grades[0] + '–' + s.grades[s.grades.length - 1] : s.grades.join('·')) + T('학년', '') + '</small></span></a>';
    const block = (name, a) => (a.length ? '<section class="rgroup"><h4>' + name + ' <small>' + a.length + '</small></h4><div class="rgrid">' + a.map(tile).join('') + '</div></section>' : ''), ordered = R.shelves.map(f => [f, f.groups.flatMap(g => g.ids).map(R.sheet)]);
    const abc = () => { const key = s => { const c = P(s.short)[0], n = c.charCodeAt(0) - 0xAC00; return n >= 0 && n < 11172 ? 'ㄱㄱㄴㄷㄷㄹㅁㅂㅂㅅㅅㅇㅈㅈㅊㅋㅌㅍㅎ'[Math.floor(n / 588)] : /\d/.test(c) ? '0–9' : T('A–Z', c.toUpperCase()); }, m = new Map();
      [...R.sheets].sort((a, b) => P(a.short).localeCompare(P(b.short), lang())).forEach(s => { const k = key(s); m.set(k, (m.get(k) || []).concat(s)); }); return [...m].map(([k, a]) => block(k, a)).join(''); };
    const find = v => block(T('찾은 자료', 'Found'), R.sheets.filter(s => JSON.stringify(s).toLowerCase().includes(v)).sort((a, b) => JSON.stringify([b.short, b.name]).toLowerCase().includes(v) - JSON.stringify([a.short, a.name]).toLowerCase().includes(v))) || '<p class="muted center">' + T('찾은 자료가 없어요. 다른 말로 찾아보세요.', 'Nothing found. Try another word.') + '</p>';
    const draw = () => { const g = refAt.grade || (refAt.grade = gradeTab + 6), sub = refBy === 'topic' ? R.shelves.map(f => [f.id, f.emo + ' ' + esc(P(f.name)), f.id === refAt.topic]) : refBy === 'grade' ? GRADES.map(x => [x + 6, T(x + 6 + '학년', 'Gr ' + (x + 6)), x + 6 === g]) : [];
      const f = R.shelves.find(x => x.id === refAt.topic), box = app.querySelector('.refbox');
      box.innerHTML = '<div class="tabs refby">' + [['topic', T('주제별', 'By topic')], ['grade', T('학년별', 'By grade')], ['abc', T('가나다순', 'A to Z')]].map(([k, n]) => '<button data-by="' + k + '" class="' + (k === refBy ? 'on' : '') + '">' + n + '</button>').join('') + '</div>' +
        (sub.length ? '<div class="refsub n' + sub.length + '">' + sub.map(([k, n, on]) => '<button data-at="' + k + '" class="' + (on ? 'on' : '') + '">' + n + '</button>').join('') + '</div>' : '') +
        (refBy === 'topic' ? f.groups.map(x => block(fmt(x.name), x.ids.map(R.sheet))).join('') : refBy === 'grade' ? ordered.map(([x, a]) => block(x.emo + ' ' + fmt(x.name), a.filter(s => s.grades.includes(g)))).join('') : abc());
      box.querySelectorAll('[data-by]').forEach(b => b.onclick = () => { refBy = b.dataset.by; draw(); }); box.querySelectorAll('[data-at]').forEach(b => b.onclick = () => { refAt[refBy] = refBy === 'grade' ? +b.dataset.at : b.dataset.at; draw(); }); };
    app.innerHTML = '<div class="refhead"><h3>📊 ' + T('자료실', 'Data library') + '</h3><input type="search" id="refq" maxlength="30" placeholder="🔍 ' + T('굴절률, 호르몬…', 'refraction, hormones…') + '" aria-label="' + T('자료 찾기', 'Find data') + '"></div><div class="refbox"></div>';
    draw(); document.getElementById('refq').oninput = e => { const v = e.target.value.trim().toLowerCase(); if (v) app.querySelector('.refbox').innerHTML = find(v); else draw(); };
  }

  function route() {
    header();
    const [, page, arg] = (location.hash || '#/').split('/');
    spots = [];
    if (page !== 'play') { stop(); session = null; } if (page !== 'parent') aiWho = '';
    ({ unit: () => unitView(arg), ref: () => refs(arg), mock, wrong, progress, parent, play }[page] || home)();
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
