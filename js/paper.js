/* 그림 문제와 시험지. js/content/test*.js 의 글을 읽어 만듦.
   @단원  #주제   ~그림 내용([한국어~English] 로 두 말을 함께)   ? 문제   > 정답 | 오답 | 오답 | 오답   - 해설
   wK 서술형 문제 (K 지식 T 사고 C 의사소통 A 적용)   + 채점 기준 한 줄에 1점.   wK0 처럼 0을 붙이면 주제 그림을 쓰지 않음.   그 밖의 글은 " // " 로 두 말을 나눔 */
(function (G) {
  const MS = G.MS, L = MS.L, { list, item, pair } = MS.picItems, unit = MS.unit;
  const side = (s, i) => s.replace(/\[([^\[\]~]*)~([^\[\]]*)\]/g, (_, a, b) => (i ? b : a));
  const two = s => { const p = s.split(' // '); return p.length > 1 ? L(side(p[0], 0).trim(), side(p[1], 1).trim()) : L(side(s, 0).trim(), side(s, 1).trim()); };
  const figOf = s => { const i = s.indexOf(' '), v = two(s.slice(i + 1)); return { kind: s.slice(0, i), ko: v.ko, en: v.en }; };
  MS.paperText = { two, figOf };
  MS.units.forEach(u => { u.figs = []; u.tasks = []; });

  /* 손으로 쓴 그림 문제 */
  let u, k, fig, q;
  (G.TST || []).join('\n').split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    const c = line[0], r = line.slice(1).trim();
    if (c === '@') { u = unit(r); if (!u) throw new Error('test: no unit ' + r); return; }
    if (c === '#') { k = +r - 1; fig = null; if (!u.topics[k]) throw new Error('test: no topic ' + u.id + r); return; }
    if (c === '~') { fig = figOf(r); return; }
    if (c === '?') { q = { id: u.id + ':t' + k + (u.figs.some(f => f.id === u.id + ':t' + k) ? 'b' : ''), unit: u.id, level: k % 2 ? 2 : 1, topic: k, q: two(r), fig, cat: 'T' }; u.figs.push(q); return; }
    if (c === '>') { q.pool = list(r, ' | ').map(two); return; }
    if (c === '-') { q.explain = two(r); return; }
    if (c === 'w') { q = { id: u.id + ':w' + k, unit: u.id, topic: k, cat: line[1], q: two(line.slice(line[2] === '0' ? 3 : 2)), fig: line[2] === '0' ? null : fig, pts: [] }; u.tasks.push(q); return; }
    if (c === '+') { q.pts.push(two(r)); return; }
    throw new Error('test: ' + line);
  });

  /* 성취 평가표에 맞춘 서술형 (write*.js). 그림 없이 상황만 주는 문항 */
  (G.WRT || []).join('\n').split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    const m = /^([TCA])(\d) (.*)$/.exec(line);
    if (line[0] === '@') { u = unit(line.slice(1)); if (!u) throw new Error('write: ' + line); }
    else if (m) { if (!u.topics[m[2] - 1]) throw new Error('write: no topic ' + u.id + line); q = { id: u.id + ':o' + u.tasks.length, unit: u.id, topic: m[2] - 1, cat: m[1], q: two(m[3]), fig: null, pts: [] }; u.tasks.push(q); }
    else if (line[0] === '+') q.pts.push(two(line.slice(1).trim()));
    else throw new Error('write: ' + line);
  });

  /* 수준 4 모범 답안 (model*.js). "T4 답" 의 영역과 주제 번호로 위 문항에 붙임 */
  (G.MDL || []).join('\n').split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    if (line[0] === '@') { u = unit(line.slice(1)); if (!u) throw new Error('model: ' + line); return; }
    const m = /^([TCA])(\d) (.*)$/.exec(line), t = m && u.tasks.filter(x => /:o/.test(x.id) && x.cat === m[1] && x.topic === m[2] - 1);
    if (!t || t.length !== 1 || t[0].model) throw new Error('model: ' + u.id + ' ' + line.slice(0, 40)); t[0].model = two(m[3]);
  });

  /* 중간고사가 겹치지 않게 더 쓴 서술형 (write2*.js). "=" 줄이 모범 답안. */
  (G.WR2 || []).join('\n').split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    const m = /^([TCA])(\d) (.*)$/.exec(line);
    if (line[0] === '@') { u = unit(line.slice(1)); if (!u) throw new Error('write2: ' + line); }
    else if (m) { if (!u.topics[m[2] - 1]) throw new Error('write2: no topic ' + u.id + line); q = { id: u.id + ':o' + u.tasks.length, unit: u.id, topic: m[2] - 1, cat: m[1], q: two(m[3]), fig: null, pts: [] }; u.tasks.push(q); }
    else if (line[0] === '+') q.pts.push(two(line.slice(1).trim()));
    else if (line[0] === '=' && !q.model) q.model = two(line.slice(1).trim());
    else throw new Error('write2: ' + line);
  });

  /* 번호 붙은 그림: 이름 맞히기 */
  Object.keys(MS.LAB_AT).forEach(id => MS.LAB_AT[id].forEach(([t, n]) => { const u = unit(id), A = MS.labels(n), f = { kind: 'lab', ko: n, en: n }; A.forEach((a, i) => u.figs.push({ id: id + ':l' + n + i, unit: id, level: 0, topic: t - 1, cat: 'K', grp: 'l' + n, fig: f, q: L('그림에서 ' + (i + 1) + '번이 가리키는 것은?', 'What does number ' + (i + 1) + ' point to?'), pool: [a, ...A.filter(b => b !== a)], explain: L(A.map((b, j) => (j + 1) + ' ' + b.ko).join(', '), A.map((b, j) => (j + 1) + ' ' + b.en).join(', ')) })); }));
  /* 개념 그림에서 네 칸을 번호로 가리기 */
  const CUT = { rows: ' ; ', layers: ' ; ', flow: ' > ', cycle: ' > ', pyr: ' ; ' }, N4 = ['①', '②', '③', '④'];
  MS.units.forEach(u => u.topics.forEach((T, t) => {
    const p = T.pic, sep = p && CUT[p.kind]; if (!sep) return;
    const def = p.kind === 'rows' || p.kind === 'layers', C = ['ko', 'en'].map(g => list(p[g], sep)), n = C[0].length; if (C[1].length !== n || n < 4 || (def && !C[1].every(s => s.includes(': ')))) return;
    const at = def ? [0, 1, 2, 3] : [n - 4, n - 3, n - 2, n - 1].filter(i => i > 0), nm = C.map(a => a.map(s => item(def ? pair(s)[0] : s).s.replace(/^\d\uFE0F?\u20E3\s*/, '')));
    if (def && C[1].some((s, i) => nm[1][i].toLowerCase().split(/[\s,(–]+/).some(w => w.length > 4 && pair(s)[1].toLowerCase().includes(w.replace(/s$/, ''))))) return;
    const f = { kind: p.kind }; ['ko', 'en'].forEach((g, j) => { f[g] = C[j].map((s, i) => { const z = at.indexOf(i); return z < 0 ? s : N4[z] + (def ? ': ' + pair(s)[1] : ''); }).join(sep); });
    at.forEach((i, z) => u.figs.push({ id: u.id + ':p' + t + '.' + z, unit: u.id, level: def ? 0 : 1, topic: t, cat: 'K', grp: 'p' + t, fig: f, q: L('그림의 ' + N4[z] + '에 들어갈 알맞은 말은?', 'Which label belongs at ' + N4[z] + '?'), pool: [i, ...(at.length < 4 ? [...at, 0] : at).filter(m => m !== i)].map(m => L(nm[0][m], nm[1][m])), explain: L(at.map((m, y) => N4[y] + ' ' + nm[0][m]).join(', '), at.map((m, y) => N4[y] + ' ' + nm[1][m]).join(', ')) }));
  }));

  /* 숫자 문제에 붙는 그림. n = 문제에 나온 수, m(식) = 영어 문제에서 찾은 글 */
  const D = s => s.replace(/[₀-₉]/g, c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)), W = '[물~water]';
  const CENSUS = (n, m, q) => (/marked/.test(q) ? `flow 🏷️ [표시~Marked] ${n[0]} > 🎣 [다시 잡음~Caught later] ${n[1]} > 🔎 [표시 있음~With marks] ${n[2]}` : `tab [출생~Births] | [유입~Immigrants] | [사망~Deaths] | [유출~Emigrants] ; ${n[0]} | ${n[1]} | ${n[2]} | ${n[3]}`);
  const FIG = {
    'g7-c': [n => `beak 🧂 ${n[0]} g | [소금~salt] > ${n[1]} mL | [소금물~salt solution]`],
    'g8-b': [n => `tab [접안렌즈~Eyepiece] | [대물렌즈~Objective] | [전체 배율~Total magnification] ; ${n[0]}× | ${n[1]}× | ?`],
    'g8-c': [n => `card 🧱 ; [질량~mass] = ${n[0]} g ; [부피~volume] = ${n[1]} cm³`, n => `card 📦 ; [누르는 힘~force] = ${n[0]} N ; [닿는 넓이~contact area] = ${n[1]} m²`],
    'g8-d': [n => `obj 📦 ; F ${n[0]} N ; d ${n[1]} m`, n => `flow 🔋 [넣은 에너지~Energy in] ${n[0]} J > ⚙️ [기계~Machine] > ✅ [쓸모 있는 일~Useful work] ${n[1]} J`, n => `flow 💪 [넣은 힘~Input] ${n[0]} N > ⚙️ [기계~Machine] > 📦 [나온 힘~Output] ${n[1]} N`],
    'snc1w-b': [n => `pyr 🌿 [생산자~Producers] ${n[0]} kJ ; 🐇 [1차 소비자~Primary] ? ; 🦊 [2차 소비자~Secondary] ? ; 🦅 [3차 소비자~Tertiary] ?`],
    'snc1w-c': [(n, m) => `tab [원소~Element] | [원자번호~Atomic number] | [질량수~Mass number] ; ${m(/neutral (\S+) atom/)} | ${n[0]} | ${n[1]}`, (n, m) => `card ⚛️ ; ${m(/of (\S+) \(/)} ; [원자번호~atomic number] = ${n[0]}`],
    'snc1w-d': [(n, m, q) => (/flows/.test(q) ? `ohm series ; ? V ; ${n[1]} Ω ; = I = ${n[0]} A` : `ohm series ; ${n[0]} V ; ${n[1]} Ω`), (n, m, q) => `ohm ${/parallel/.test(q) ? 'parallel' : 'series'} ; [전지~battery] ; ${n[0]} Ω ; ${n[1]} Ω`, n => `card 🔌 ; [전력~power] = ${n[0]} W ; [시간~time] = ${n[1]} h`],
    'snc1w-e': [n => `card ☀️ ; [태양까지 거리~distance from the Sun] = ${n[0]} AU ; 1 AU = 1.5 × 10^8 km`],
    'snc2d-c': [(n, m) => `react ${D(m(/Balance (.*?)\. The/)).replace('→', '>')} ; [계수는 아직 안 맞춘 그림~Not balanced yet]`, n => `scale 🧪 A ${n[0]} g + B ${n[1]} g ; 📦 ? g ; =`],
    'snc2d-e': [(n, m, q) => `card 💡 ; [진공에서~in a vacuum] c = 3.00 × 10^8 m/s ; ` + (/How fast/.test(q) ? `n = ${m(/n = ([\d.]+)/)}` : `[이 물질에서~in this material] v = ${m(/at (\S+) ×/)} × 10^8 m/s`), n => `lens0 ${n[1]} ${n[0]} cm`, (n, m, q) => (/surface/.test(q) ? `mir0 ${n[0]}` : `card 🪞 ; [입사각~angle of incidence] = ${n[0]}°`)],
    'sbi3u-d': [(n, m) => { const a = m(/In (\S\S) ×/), b = m(/× (\S\S),/); return `tab × | ${a[0]} | ${a[1]} ; ${b[0]} | ? | ? ; ${b[1]} | ? | ?`; }, n => `flow 🧍 [체세포~Body cell] ${n[0]} > ✂️ [감수분열~Meiosis] > 🥚 [생식세포~Gamete] ?`],
    'sbi3u-e': [n => `card 🫀 ; [심박수~heart rate] = ${n[0]} [회/분~beats/min] ; [1회 박출량~stroke volume] = ${n[1]} mL`],
    'sch3u-b': [n => `tab [동위원소~Isotope] | [질량 (u)~Mass (u)] | [존재 비율~Abundance] ; 1 | ${n[1]} | ${n[0]}% ; 2 | ${n[3]} | ${n[2]}%`],
    'sch3u-d': [(n, m) => `scale 🧪 ${m(/of (\S+) \(M/)} ; ⚖️ ${m(/([\d.]+ (?:g|mol)) of/)} ; = ; M = ${m(/M = ([\d.]+)/)} g/mol`, (n, m) => `react ${D(m(/In (.*?), how/)).replace('→', '>')} ; [주어진 양~Given]: ${m(/from (.*?)\?/).replace(' of ', ' ')}`, n => `bars [이론값~Theoretical]=${n[0]} g ; [실제값~Actual]=${n[1]} g`],
    'sch3u-e': [n => `beak ${n[0]} mol | ${n[1]} mL`, n => `beak ${n[1]} mol/L | ${n[0]} mL > ? mol/L | ${n[2]} mL`],
    'sch3u-f': [n => `jars few ${n[0]} kPa, ${n[1]} L ; many ${n[2]} kPa, ? L`, n => `jars gas ${n[1]} °C, ${n[0]} L ; hot ${n[2]} °C, ? L`, n => `card 🛢️ ; n = ${n[0]} mol ; V = ${n[1]} L ; T = ${n[2]} K ; P = ?`],
    'sph3u-b': [n => `obj 🚗 ; v ${n[0]} → ${n[1]} m/s ; m Δt = ${n[2]} s`, n => `obj 🚗 ; v v_1 = ${n[0]} m/s ; m a = ${n[1]} m/s² ; d Δd = ? (Δt = ${n[2]} s)`, n => `cliff Δy = ? ; ${n[0]} m/s ; Δt = ${n[1]} s`],
    'sph3u-c': [n => `obj 📦 ; F ${n[1]} N ; f ${n[2]} N ; m ${n[0]} kg`, n => `force 📦 ; D F_g = ? (${n[0]} kg)`, n => `obj 📦 ; f F_f = ? ; m ${n[0]} kg ; v [운동 방향~sliding], μ = ${n[1]}`],
    'sph3u-d': [n => `obj 🛒 ; m ${n[0]} kg ; v ${n[1]} m/s`, n => `card 🫖 ; ${W} ${n[0]} kg ; ΔT = ${n[1]} °C ; c = 4180 J/(kg·°C)`, n => `gr [시간 (일)~time (days)] ; [남은 비율 (%)~remaining (%)] ; ~0,100 ${n[1]},50 ${n[1] * 2},25 ${n[1] * 3},12.5 ${n[1] * 4},6.25`],
    'sph3u-e': [n => `waves 1 ; λ = ${n[1]} m ; f = ${n[0]} Hz`, n => `card 🎵 ; f_1 = ${n[0]} Hz ; f_2 = ${n[1]} Hz`, (n, m) => `card 🌡️ ; [공기 온도~air temperature] = ${m(/at (\S+) °C/).replace('-', '−')} °C ; [소리의 빠르기~speed of sound] = ?`],
    'sph3u-f': [n => `tab ⚡ | [1차 코일~Primary] | [2차 코일~Secondary] ; [감은 수~Turns] | ${n[0]} | ${n[1]} ; [전압~Voltage] | ${n[2]} V | ?`, n => `card 🔌 ; V = ${n[0]} V ; I = ${n[1]} A ; P = ?`],
    'sbi4u-d': [n => `tab A | T | G | C ; ${n[0]}% | ? | ? | ?`, (n, m) => `rows [주형 DNA~Template DNA]: ${m(/DNA (.*?)\?/)} ; mRNA: 5′-?-3′`, n => `card 📜 ; mRNA [염기 수~bases] = ${n[0]} ; [코돈 하나~one codon] = 3 [염기~bases]`],
    'sbi4u-f': [CENSUS, CENSUS],
    'sch4u-d': [n => `card 🌡️ ; ${W} m = ${n[0]} g ; ΔT = ${n[1]} °C ; c = 4.18 J/(g·°C)`, (n, m) => `tab  | [반응~Reaction] | ΔH ; ① | ${m(/① (.*?),/)} | ${m(/① .*?ΔH = (.*?)\s+②/)} ; ② | ${m(/② (.*?),/)} | ${m(/② .*?ΔH = (.*?)\. /)} ; [목표~Target] | ${m(/ΔH for (.*?)\?|ΔH for (.*?)\.$/)} | ?`.replace('tab  |', 'tab # |'), (n, m) => `tab [실험~Trial] | [A] (mol/L) | [처음 속도~Initial rate] ; 1 | 1 | r ; 2 | ${m(/multiplied by ([\d.]+)/)} | ? × r`],
    'sch4u-e': [(n, m, q) => `card 🧪 ; 25 °C ; ${/\[OH/.test(q) ? '[OH⁻]' : '[H⁺]'} = ${m(/\] = (.*?) mol/)} mol/L ; pH = ?`, (n, m) => `tab [물질~Substance] | A | B | C ; [평형 농도 (mol/L)~Equilibrium (mol/L)] | ${m(/\[A\] = ([\d.]+)/)} | ${m(/\[B\] = ([\d.]+)/)} | ${m(/\[C\] = ([\d.]+)/)}`],
    'sch4u-f': [(n, m) => `tab [반쪽 전지~Half-cell] | E° (V) ; ${m(/of (\S+) \(/)} | ${m(/of \S+ \((.*?) V/)} ; ${m(/and (\S+) \(/)} | ${m(/and \S+ \((.*?) V/)}`, n => `card 🔋 ; I = ${n[0]} A ; t = ${n[1]} s ; F = 96 500 C/mol`],
    'sph4u-b': [(n, m) => `card 🎠 ; m = ${n[0]} kg ; r = ${m(/(?:in a|radius) ([\d.]+) m/)} m ; v = ${m(/([\d.]+) m\/s/)} m/s`, n => { const u = n[1] * Math.PI / 180; return `vec ${Math.cos(u).toFixed(2)} 0 v_x ; 0 ${Math.sin(u).toFixed(2)} v_y ; = v = ${n[0]} m/s, ${n[1]}°`; }],
    'sph4u-c': [n => `carts ${n[0]} kg | ${n[1]} m/s ; ${n[2]} kg | 0 m/s`, n => `card 🪀 ; k = ${n[0]} N/m ; x = ${n[1]} m ; E_e = ?`, n => `obj ⚾ ; v ${n[1]} m/s → 0 ; m ${n[0]} kg ; f F = ? (${n[2]} s)`],
    'sph4u-d': [(n, m) => `tab  | [거리~Distance] | [힘~Force] ; [처음~Before] | r | F ; [나중~After] | ${m(/multiplied by (\S+)\. /).replace(/[{}]/g, '').replace('|', '/')} r | ? F`.replace('tab  |', 'tab # |'), n => `carts q_1 = ${n[0]} μC | r = ${n[2]} m ; q_2 = ${n[1]} μC | 0 `, n => `card 🔋 ; ΔV = ${n[1]} V ; d = ${n[0]} cm ; E = ?`],
    'sph4u-e': [n => `card 🔦 ; λ = ${n[0]} nm ; [슬릿 간격~slit spacing] d = ${n[1]} mm ; [스크린까지~to the screen] L = ${n[2]} m`],
    'sph4u-f': [(n, m) => `card 🚀 ; v = ${m(/at ([\d.]+)c/)} c ; Δt_0 = ${m(/shows ([\d.]+)/)} [년~years] ; Δt = ?`, n => `card 💡 ; λ = ${n[0]} nm ; hc = 1240 eV·nm`],
    'ses4u-b': [n => `card 🌟 ; [연주 시차~parallax] = ${n[0]}″ ; [거리~distance] = ? pc`, n => `card 🌌 ; d = ${n[0]} Mpc ; H_0 = 70 km/s/Mpc`],
    'ses4u-c': [(n, m, q) => (/period of/.test(q) ? `card 🪐 ; T = ${n[0]} [년~years] ; a = ? AU` : `card 🪐 ; a = ${n[0]} AU ; T = ? [년~years]`)],
    'ses4u-d': [(n, m) => `gr [반감기 수~number of half-lives] ; [남은 모원소 (%)~parent left (%)] ; ~0,100 1,50 2,25 3,12.5 4,6.25`],
    'ses4u-f': [n => `card 📈 ; [P파와 S파의 도착 시간 차이~gap between P and S] = ${n[0]} s ; [1초마다 약 8 km~about 8 km per second of gap]`, n => `card 🌍 ; [빠르기~speed] = ${n[0]} [cm/년~cm/year] ; [거리~distance] = ${n[1]} km`]
  };
  MS.gfig = (id, g, q) => { const f = FIG[id] && FIG[id][g]; if (!f) return undefined; const n = (q.q.en.match(/\d[\d,]*(\.\d+)?/g) || []).map(v => v.replace(/,/g, '')), m = r => { const x = r.exec(q.q.en); if (!x) throw new Error('gfig ' + id + g + ' ' + r + ' ' + q.q.en); return x[1] || x[2]; }; return figOf(f(n, m, q.q.en)); };

  /* 공식표: 단원마다 formula.js의 목록, 없으면 개념 설명의 공식. 여러 단원을 묶을 때 같은 공식은 한 번만 */
  const FM = {};
  (G.FORM || []).join('\n').split('\n').forEach(line => { line = line.trim(); if (!line) return; if (line[0] === '@') { u = unit(line.slice(1)); if (!u || FM[u.id]) throw new Error('formula: ' + line); FM[u.id] = []; } else if (line.startsWith('= ')) FM[u.id].push(two(line.slice(2))); else throw new Error('formula: ' + line); });
  MS.formulas = ids => { const seen = new Set(); return MS.units.map(v => v.id).filter(id => ids.includes(id)).flatMap(id => FM[id] || unit(id).topics.flatMap(t => t.body.filter(b => b.f).map(b => b.t))).filter(f => !seen.has(f.en) && seen.add(f.en)); };

  /* ---------- 시험지 ---------- */
  const { shuffle } = MS, take = (a, n) => a.splice(0, n);
  const terms = us => shuffle(us.flatMap(u => u.terms.map((t, i) => ({ unit: u.id, topic: t.topic, id: u.id + ':z' + i, w: t.w, d: t.d }))));
  const match = T => ({ terms: T, order: shuffle(T.map((_, i) => i)) });
  const groups = us => shuffle(us.flatMap(u => { const m = {}; u.figs.forEach(f => { if (f.grp) (m[f.grp] = m[f.grp] || []).push(f); }); return Object.values(m); }));
  const nums = (us, lv) => shuffle(us.flatMap(u => u.gens.map((g, i) => [u, i, g[0]])).filter(g => lv === undefined || g[2] === lv));
  /* 앞 묶음에 나온 문항과 나온 횟수. 고정 회차를 늘릴 때 덜 나온 문항부터 쓰려고 셈 */
  let past = {}, dear = 150, rest = 0; const times = f => past[f.id] || 0, fresh = a => a.sort((x, y) => times(x) - times(y));
  const draw = (g, seen) => { let old; for (let i = 0; i < 40; i++) { const q = MS.makeGen(g[0], g[1]); if (seen.has(q.id)) continue; if (times(q)) { old = q; continue; } seen.add(q.id); return q; } if (old) seen.add(old.id); return old; };
  /* 문항 묶음 → 차례로 놓기: 같은 그림을 쓰는 문항은 붙여 둠 */
  const build = (o, seen) => {
    const mc = [], add = f => { if (f && !seen.has(f.id)) { seen.add(f.id); mc.push([MS.deal(f)]); } };
    o.labels.forEach(a => { const p = fresh(shuffle(a)).filter(f => !seen.has(f.id)).slice(0, 2); p.forEach(f => seen.add(f.id)); if (p.length) mc.push(p.sort((x, y) => (x.id < y.id ? -1 : 1)).map(MS.deal)); });
    const num = o.nums.map(g => draw(g, seen)).filter(Boolean).map(q => [q]);
    const hard = (o.hard || []).map(f => { seen.add(f.id); return MS.deal(f); });
    o.pics.slice(0, Math.max(0, o.size - mc.flat().length - num.length - hard.length)).forEach(add);
    const calc = o.calc.map(g => draw(g, seen)).filter(Boolean);
    /* 글 문항은 주제마다 하나. 빈칸 그림을 쓴 주제의 짝 문항은 그림에 답이 보이므로 뺌 */
    const at = f => f.unit + ':' + f.topic, shown = new Set(mc.filter(g => g[0].grp || /:[lp]\d*/.test(g[0].id)).map(g => at(g[0]))), busy = new Set(shown);
    while (mc.flat().length + num.length + hard.length < o.size && o.text.length) { const free = f => !seen.has(f.id), j = o.text.findIndex(f => free(f) && !busy.has(at(f))), i = j >= 0 ? j : o.text.findIndex(f => free(f) && !(/:r/.test(f.id) && shown.has(at(f)))), f = o.text.splice(Math.max(0, i), 1)[0]; busy.add(at(f)); add(f); }
    return { mc: shuffle(mc).concat(num).flat().concat(hard).map(q => Object.assign(q, { q: L(q.q.ko.replace(/ \([^()]* \d+\)$/, ''), q.q.en.replace(/ \([^()]* \d+\)$/, '')) }, { cat: q.cat || (q.gen !== undefined ? 'A' : 'K') })), match: match(o.terms), short: o.short, calc, minutes: o.minutes };
  };
  /* 응용·심화 객관식: 덜 나온 것부터, 같은 시험지에서는 단원과 주제가 되도록 겹치지 않게. 여러 회차를 한꺼번에 뽑을 때는 pool에서 꺼내 묶음 안에서 겹치지 않음 */
  const HARD = us => ({ apply: fresh(shuffle(us.flatMap(u => u.hard.filter(q => q.tier === 'apply')))), deep: fresh(shuffle(us.flatMap(u => u.hard.filter(q => q.tier === 'deep')))) });
  const hardOf = (H, a, d) => { const got = [], pick = (W, n) => { for (; n > 0 && W.length; n--) { const cost = f => times(f) * 100 + got.filter(g => g.unit === f.unit).length * 10 + got.filter(g => g.unit === f.unit && g.topic === f.topic).length * 5; let b = 0; W.forEach((f, i) => { if (cost(f) < cost(W[b])) b = i; }); got.push(W.splice(b, 1)[0]); } }; pick(H.apply, a); pick(H.deep, d); return got; };
  const texts = us => shuffle(us.flatMap(u => u.fixed.filter(f => f.level > 0)));
  /* 온타리오 성취 평가표처럼 네 영역(K·T·C·A)을 고르게. 서술형을 뺀 부분의 점수를 먼저 세고, T·C·A 하나씩 넣은 뒤 가장 모자란 영역의 서술형부터 채움.
     지식(K)은 객관식과 짝짓기로 넉넉하므로 다른 영역이 다 떨어졌을 때만. 여러 회차는 한 문항씩 번갈아 뽑아 고르게 나눔 */
  const deal = (W, count, n, base, had) => {
    const S = Array.from({ length: count }, (_, i) => { const q = had ? had[i].slice() : [], m = Object.assign({ T: 0, C: 0, A: 0, K: 99 }, base); q.forEach(w => { m[w.cat] += w.pts.length; }); return { q, m }; });
    /* 뒤 회차 몫을 남기려고, 안 나온 서술형을 영역마다 남은 회차 수로 나누고, 그보다 많이 쓸수록 값을 올림 */
    const part = {}; if (rest) 'TCA'.split('').forEach(c => { part[c] = W.filter(w => w.cat === c && !times(w)).length / rest; });
    for (let r = 0; r < n; r++) (r % 2 ? S.slice().reverse() : S).forEach(s => {
      const uses = f => s.q.filter(x => f(x)).length, cost = w => (w.cat === 'K' || uses(x => x.cat === w.cat) ? 0 : -5000) + s.m[w.cat] * 100 + uses(x => x.unit === w.unit) * 10 + uses(x => x.unit === w.unit && x.topic === w.topic) * 60 + times(w) * dear + (w.cat in part ? Math.max(0, uses(x => x.cat === w.cat) + 1 - part[w.cat]) * 2000 : 0);
      let b = -1; W.forEach((w, i) => { if (b < 0 || cost(w) < cost(W[b])) b = i; });
      if (b < 0) return; const w = W.splice(b, 1)[0]; s.q.push(w); s.m[w.cat] += w.pts.length;
    });
    return S.map(s => s.q.sort((x, y) => 'KTCA'.indexOf(x.cat) - 'KTCA'.indexOf(y.cat)));
  };
  /* 중간·기말고사 서술형: 심화와 응용을 먼저 뽑고 (되도록 다시 쓰지 않음), 남은 자리를 기본 서술형으로 채워 네 영역을 맞춤. 시험지에는 기본 → 응용 → 심화 차례 */
  const TIER = { apply: 1, deep: 2 }, tier = q => TIER[q.tier] || 0;
  const written = (us, K, count, base) => {
    const d0 = dear, r0 = rest, pick = (key, n, had) => { const W = shuffle(us.flatMap(u => u[key] || [])); return deal(W, count, Math.min(n, Math.floor(W.length / count)), base, had); };
    dear = 20000; rest = 0; const hard = pick('essays', K.apply, pick('deepq', K.deep));
    dear = d0; rest = r0; return deal(shuffle(us.flatMap(u => u.tasks)), count, K.short - hard[0].length, base, hard).map(a => a.sort((x, y) => tier(x) - tier(y)));
  };
  const base = (pics, nums, calc, a = 0, d = 0) => ({ T: pics + d, C: calc, A: nums + calc * 3 + a });
  /* 그림 문항: 서술형에 안 쓴 주제부터 */
  const spare = (P, short) => { const used = f => short.some(w => w.unit === f.unit && w.topic === f.topic); return P.filter(f => !used(f)).concat(P.filter(used)); };
  /* 단원 시험: 고정 10회와 랜덤. 객관식 8 가운데 응용 1 · 심화 1, 서술형 4 가운데 응용 2.
     둘씩 한 묶음: 묶음 안(1·2회, 3·4회 …)에서는 서술형이 겹치지 않고, 다음 묶음은 덜 나온 문항부터 씀 */
  const UNIT = MS.UNIT = { n: 10, block: 2, size: 8, short: 4, apply: 2, deep: 0, hardA: 1, hardD: 1, terms: 4, minutes: 45 };
  MS.UNIT_FORMS = UNIT.n;
  const unitForms = (id, count, np) => { const u = unit(id), P = fresh(shuffle(u.figs.filter(f => !f.grp))), many = g => g.reduce((s, f) => s + times(f), 0) / g.length, B = groups([u]).sort((x, y) => many(x) - many(y)), N = nums([u]), X = fresh(texts([u])), T = fresh(terms([u])), H = HARD([u]), two = N.some(g => g[2] === 2), W = written([u], UNIT, count, base(2, N.length > (two ? 1 : 0) ? 1 : 0, two ? 1 : 0, UNIT.hardA, UNIT.hardD)), used = new Set();
    return W.map((short, i) => { const M = N.slice(i % (N.length || 1)).concat(N.slice(0, i % (N.length || 1))), c = M.findIndex(g => g[2] === 2), calc = c < 0 ? [] : M.splice(c, 1), hard = hardOf(H, UNIT.hardA, UNIT.hardD), left = T.filter(t => !used.has(t.id)), Z = left.concat(T.filter(t => used.has(t.id))).slice(0, UNIT.terms);
      Z.forEach(t => used.add(t.id)); const free = P.filter(f => !used.has(f.id)), pics = spare(free.length >= np ? free : free.concat(P.filter(f => used.has(f.id))), short).slice(0, np); pics.forEach(f => used.add(f.id));
      return build({ pics, labels: (i % 2 ? B.slice().reverse() : B).slice(0, np > 2 ? 1 : 2), nums: M.slice(0, 1), calc, hard, text: X.filter(f => !used.has(f.id)).concat(X.filter(f => used.has(f.id))), size: UNIT.size, terms: Z, short, minutes: UNIT.minutes }, new Set()); }).map((p, i) => { p.mc.forEach(q => used.add(q.id)); return p; }); };
  const ids = p => p.mc.concat(p.calc, p.match.terms).map(q => q.id), common = (a, b, f) => { const I = new Set(f(b)); return f(a).filter(x => I.has(x)).length; };
  const flaw = p => { const m = Object.values(MS.paperMarks(p)), all = m.reduce((x, y) => x + y, 0), L = new Set(p.mc.filter(q => /:[lp]/.test(q.id)).map(q => q.topic)); return (p.mc.length !== UNIT.size || p.mc.filter(q => q.fig).length < 5 ? 1e6 : 0) + (m.some(v => v < all * 0.1 || v > all * 0.5) ? 1e5 : 0) + (p.mc.some(q => !q.fig && /:r/.test(q.id) && L.has(q.topic)) ? 1e5 : 0); };
  /* 아무 단원이나 되도록 흠 없는 시험지를 고름 */
  MS.unitPaper = id => { let best, low = Infinity; for (let v = 0; v < 12 && low; v++) { const p = unitForms(id, 1, 2 + v % 2)[0], z = flaw(p); if (z < low) { low = z; best = p; } } return best; };
  const forms = {};
  const unitSeries = id => { const all = [];
    try { while (all.length < UNIT.n) { let S, low = Infinity;
      for (let v = 0; v < 150 && low; v++) { const s = MS.seeded('unit' + id + '#' + all.length + '.' + v, () => unitForms(id, UNIT.block, 2 + v % 2)), z = s.reduce((t, x) => t + flaw(x) + all.reduce((r, y) => r + common(x, y, ids) ** 2 / 20 + common(x, y, p => p.short.map(q => q.id)) ** 3 * 4, 0), 0) + common(s[0], s[1], ids) ** 2 * 10; if (z < low) { low = z; S = s; } }
      all.push(...S); S.forEach(p => p.mc.concat(p.short, p.calc, p.match.terms).forEach(q => { past[q.id] = times(q) + 1; })); } } finally { past = {}; }
    return all; };
  MS.unitForm = (id, n) => JSON.parse(JSON.stringify((forms[id] || (forms[id] = unitSeries(id)))[n]));
  /* 기말고사는 과목 전체, 중간고사는 앞쪽 절반 단원. 고정 10회씩. 다섯 단원이면 앞의 둘: 아직 안 배운 단원이 나오지 않게.
     block회씩 한 묶음: 묶음 안에서는 서술형·그림·용어가 겹치지 않고, 다음 묶음은 덜 나온 문항부터 씀. dear = 이미 나온 서술형을 다시 쓰는 값. 중간고사는 크게 잡아 10회 내내 서술형이 겹치지 않음. 7·8학년은 시험 기간이 없는 학년이라 이름만 '종합 평가' */
  const KIND = MS.KIND = {
    mid: { n: 10, block: 2, dear: 4000, size: 12, short: 5, apply: 2, deep: 1, hardA: 2, hardD: 1, terms: 5, pics: 4, labels: 2, nums: 2, calc: 2, minutes: 60, name: L('중간고사', 'Midterm Exam'), name78: L('중간 종합 평가', 'Mid-Year Review') },
    fin: { n: 10, block: 4, dear: 150, size: 18, short: 7, apply: 2, deep: 2, hardA: 3, hardD: 2, terms: 6, pics: 6, labels: 3, nums: 3, calc: 2, minutes: 90, name: L('기말고사', 'Final Exam'), name78: L('학년말 종합 평가', 'Year-End Review') }
  };
  MS.kindName = (course, kind) => KIND[kind][/^g[78]$/.test(course) ? 'name78' : 'name'];
  MS.examUnits = (course, kind) => { const us = MS.units.filter(u => u.course === course); return kind === 'mid' ? us.slice(0, Math.floor(us.length / 2)) : us; };
  /* 한 문항도 안 나온 단원이 있으면 글 문항 하나를 그 단원 것으로 바꿈 */
  const cover = (p, us, X, seen) => { us.forEach(u => { if (p.mc.concat(p.short, p.calc, p.match.terms).some(q => q.unit === u.id)) return; const f = X.find(x => x.unit === u.id && !seen.has(x.id)), i = p.mc.findIndex(q => !q.fig && !q.tier && p.mc.filter(z => z.unit === q.unit).length > 1); if (f && i >= 0) { seen.add(f.id); p.mc[i] = Object.assign(MS.deal(f), { cat: 'K' }); } }); return p; };
  const sets = (course, kind, count) => { const K = KIND[kind], us = MS.examUnits(course, kind), P = fresh(shuffle(us.flatMap(u => u.figs.filter(f => !f.grp)))), many = g => g.reduce((s, f) => s + times(f), 0) / g.length, B = groups(us).sort((x, y) => many(x) - many(y)), T = fresh(terms(us)), X = fresh(texts(us)), A = nums(us), C = nums(us, 2), H = HARD(us), seen = new Set(), roll = (a, n) => Array.from({ length: Math.min(n, a.length) }, () => { const v = a.shift(); a.push(v); return v; });
    const np = Math.min(K.pics, Math.floor(P.length / count)), S = written(us, K, count, base(np, Math.min(K.nums, A.length), Math.min(K.calc, C.length), K.hardA, K.hardD));
    return S.map(short => { const pics = spare(P, short).slice(0, np); pics.forEach(f => P.splice(P.indexOf(f), 1)); return cover(build({ pics, labels: roll(B, K.labels), nums: roll(A, K.nums), calc: roll(C, K.calc), hard: hardOf(H, K.hardA, K.hardD), text: X, size: K.size, terms: take(T, K.terms), short, minutes: K.minutes }, seen), us, X, seen); }); };
  /* 두 회차가 얼마나 겹치는지: 많이 겹칠수록 훨씬 크게 셈 */
  const alike = (x, y) => [[x.short, y.short, 4], [x.match.terms, y.match.terms, 1.5], [x.mc, y.mc, 0.7]].reduce((t, [a, b, w]) => t + w * a.filter(q => b.some(z => z.id === q.id)).length ** 3, 0);
  /* 네 영역 가운데 하나라도 15%보다 적거나 45%보다 많으면 고르지 않은 시험지 */
  const tilt = x => { const m = Object.values(MS.paperMarks(x)), all = m.reduce((a, b) => a + b, 0); return m.some(v => v < all * 0.15 || v > all * 0.45) ? 1e6 : 0; };
  const series = (course, kind, k) => { const K = KIND[kind], all = []; dear = K.dear;
    try { for (let b = 0; all.length < K.n; b++) { rest = dear > 999 ? K.n - all.length : 0;
      /* 후보 60개 가운데 네 영역이 고르고 앞 회차와 가장 덜 겹치는 것 */
      let S, low = Infinity; for (let v = 0; v < 60 && low; v++) { const s = MS.seeded('paper' + k + (b ? '#' + b + '.' + v : ''), () => sets(course, kind, K.block)).slice(0, K.n - all.length), z = s.reduce((t, x) => t + all.reduce((r, y) => r + alike(x, y), 0) + tilt(x), 0); if (z < low) { low = z; S = s; } }
      all.push(...S); S.forEach(a => a.mc.concat(a.short, a.calc, a.match.terms).forEach(q => { past[q.id] = times(q) + 1; })); } } finally { past = {}; dear = 150; rest = 0; }
    return all; };
  const cache = {};
  MS.examPaper = (course, kind, n) => { const k = (kind === 'fin' ? '' : kind) + course, c = cache[k] || (cache[k] = series(course, kind, k)); return JSON.parse(JSON.stringify(c[n])); };
  MS.randomPaper = (course, kind) => sets(course, kind, 1)[0];
  /* 서술형 연습: 탐구·의사소통·적용 하나씩 + 계산 1 */
  MS.writtenPaper = id => { const u = unit(id), W = shuffle(u.tasks.concat(u.essays || [])), g = nums([u], 2).slice(0, 1), short = 'TCA'.split('').map(c => W.find(w => w.cat === c)); return { mc: [], match: null, short, calc: g.map(v => draw(v, new Set())).filter(Boolean) }; };
  /* 배점: 객관식·짝 1점, 서술형은 기준 수, 계산 4점(적용 3 + 기호·단위·표현의 의사소통 1) */
  MS.CATS = { K: L('지식과 이해', 'Knowledge / Understanding'), T: L('사고와 탐구', 'Thinking / Investigation'), C: L('의사소통', 'Communication'), A: L('적용', 'Application') };
  MS.paperMarks = p => { const o = { K: 0, T: 0, C: 0, A: 0 }; p.mc.forEach(q => { o[q.cat]++; }); if (p.match) o.K += p.match.terms.length; p.short.forEach(q => { o[q.cat] += q.pts.length; }); o.A += p.calc.length * 3; o.C += p.calc.length; return o; };
})(typeof window !== 'undefined' ? window : globalThis);
