/* 만화 칸과 장면. 토큰을 빈칸으로 나눔: 이모지, 짧은 글, / 는 다음 줄, [이름] 은 아래 SP 의 작은 그림 */
(function (G) {
  const MS = G.MS, A = MS.art, { C, mascot, avatar } = A, X = MS.keyLib, { st, l, o, k, a, el, I, sk, pk, yl, mn, lv, pc } = X;
  const EMO = /^[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}]/u, xml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const dots = (f, c = C.blue) => f.map(([x, y]) => o(x, y, 4, c, I, 1)).join(''), jar = f => k(-20, -16, 40, 38, '#fff', I, 8) + k(-14, -23, 28, 7, C.grey, I, 2) + f;
  /* 가운데 (0,0), 크기 약 44 */
  const SP = {
    solid: () => jar(dots([-12, -4, 4, 12].flatMap(x => [16, 8, 0].map(y => [x, y])))),
    liquid: () => jar(k(-18, 0, 36, 20, sk, 'none', 4) + dots([[-13, 15], [-4, 13], [6, 16], [14, 12], [-9, 5], [1, 4], [11, 3]])),
    gas: () => jar(dots([[-13, -8], [5, -10], [-4, 3], [13, 4], [-12, 15], [7, 16]])),
    hot: () => jar(dots([[-13, -8], [6, -9], [-4, 3], [13, 6], [-11, 15], [7, 16]], C.red) + [[-7, -8], [2, 3], [-5, 15]].map(([x, y]) => l(x, y, x + 6, y - 2, C.red, 2)).join('')),
    atom: () => el(0, 0, 21, 8, 'none', C.blue, 2) + '<g transform="rotate(60)">' + el(0, 0, 21, 8, 'none', C.blue, 2) + '</g><g transform="rotate(-60)">' + el(0, 0, 21, 8, 'none', C.blue, 2) + '</g>' + o(0, 0, 5, C.red),
    nucleus: () => [[-6, -4], [6, -4], [0, 6], [-8, 7], [8, 7], [0, -9]].map(([x, y], i) => o(x, y, 8, i % 2 ? '#dfe5f5' : C.red, I, 1.5)).join(''),
    plus: () => o(0, 0, 17, pk, C.red) + l(-8, 0, 8, 0, C.red, 4) + l(0, -8, 0, 8, C.red, 4),
    minus: () => o(0, 0, 17, sk, C.blue) + l(-8, 0, 8, 0, C.blue, 4),
    e: () => o(0, 0, 9, C.blue, I, 1.5) + l(-4, 0, 4, 0, '#fff', 2.5),
    cell: () => el(0, 0, 22, 19, pk, I) + o(-4, 0, 7, C.purple) + el(12, 8, 5, 3, C.orange, I, 1) + el(8, -10, 5, 3, C.orange, I, 1),
    plant: () => k(-22, -18, 44, 36, mn, C.green, 5) + o(-8, 2, 6, C.purple) + el(12, -9, 6, 4, C.green, I, 1) + el(12, 9, 6, 4, C.green, I, 1),
    chromo: () => st('M-9 -18Q4 0 -9 18M9 -18Q-4 0 9 18', C.purple, 'none', 8),
    strand: () => st('M-22 -10H22', C.purple, 'none', 5) + [-16, -6, 4, 14].map((x, i) => l(x, -10, x, 8, [C.red, C.blue, C.green, C.orange][i], 5)).join(''),
    protein: () => st('M-20 8Q-14 -20 -4 0T12 -6T18 14', C.orange, 'none', 5) + dots([[-20, 8], [-4, 0], [12, -6], [18, 14]], C.yellow),
    enzyme: () => '<path d="M0 0L18 -12A21 21 0 1 0 18 12Z" fill="' + C.green + '" stroke="' + I + '" stroke-width="2.5"/>',
    sub: () => '<path d="M-14 0L12 -12V12Z" fill="' + C.yellow + '" stroke="' + I + '" stroke-width="2.5"/>',
    neuron: () => o(-13, 0, 8, lv, I) + st('M-5 0H18M18 0l5 -7M18 0l5 7M-19 -6l-4 -7M-19 6l-4 7', I, 'none', 2.5) + el(3, 0, 5, 3.5, C.yellow, I, 1) + el(13, 0, 4, 3.5, C.yellow, I, 1),
    membrane: () => [-18, -9, 0, 9, 18].map(x => o(x, -13, 4, C.blue) + l(x, -9, x, -1, C.orange, 2) + l(x, 1, x, 9, C.orange, 2) + o(x, 13, 4, C.blue)).join(''),
    wave: () => st('M-22 0Q-16.5 -22 -11 0T0 0T11 0T22 0', C.blue, 'none', 4),
    long: () => [-22, -19, -16, -9, -2, 1, 4, 11, 18, 21].map(x => l(x, -14, x, 14, C.blue, 2)).join(''),
    ray: () => a(-22, 0, 20, 0, C.orange, 4),
    up: () => st('M-20 -18V18H20', I, 'none', 2.5) + a(-14, 12, 16, -14, C.green, 4),
    down: () => st('M-20 -18V18H20', I, 'none', 2.5) + a(-14, -12, 16, 13, C.red, 4),
    exp: () => st('M-20 -18V18H20', I, 'none', 2.5) + st('M-17 15Q8 12 15 -16', C.green, 'none', 4),
    flat: () => st('M-20 -18V18H20', I, 'none', 2.5) + l(-16, -2, 17, -2, C.blue, 4),
    bell: () => st('M-20 -18V18H20', I, 'none', 2.5) + st('M-17 14Q-8 14 -3 -6T3 -6Q9 14 18 14', C.purple, 'none', 4),
    spring: () => st('M-22 0h5l3 -10l6 20l6 -20l6 20l6 -20l4 10h7', I, 'none', 3),
    beaker: () => st('M-15 -18V16Q-15 19 -11 19H11Q15 19 15 16V-18', I, '#fff', 2.5) + k(-13, -2, 26, 19, sk, 'none', 4),
    acid: () => st('M-15 -18V16Q-15 19 -11 19H11Q15 19 15 16V-18', I, '#fff', 2.5) + k(-13, -4, 26, 21, '#ff9aa8', 'none', 4),
    base: () => st('M-15 -18V16Q-15 19 -11 19H11Q15 19 15 16V-18', I, '#fff', 2.5) + k(-13, -4, 26, 21, '#8fa8ff', 'none', 4),
    ppt: () => st('M-15 -18V16Q-15 19 -11 19H11Q15 19 15 16V-18', I, '#fff', 2.5) + k(-13, -8, 26, 25, sk, 'none', 4) + dots([[-8, 13], [0, 14], [8, 13], [-4, 8], [4, 8]], '#fff'),
    flask: () => st('M-5 -19V-6L-17 15Q-18 19 -14 19H14Q18 19 17 15L5 -6V-19M-8 -19H8', I, '#fff', 2.5) + '<path d="M-11 6L-16 15Q-16 17.5 -13 17.5H13Q16 17.5 16 15L11 6Z" fill="' + C.green + '"/>',
    bend: () => st('M-22 -10Q0 6 22 -10V8Q0 24 -22 8Z', I, C.yellow, 2.5) + [[-15, -17], [-7, -8], [0, 0], [7, 8], [15, 17]].map(([x, y]) => l(x, -5 + 5 - Math.abs(x) * 0.35, y, 15 - Math.abs(x) * 0.35, C.red, 2)).join(''),
    coil: () => st('M-22 6H22', I, 'none', 6) + st('M-16 14Q-20 -16 -10 -10T-8 14Q-12 -16 -2 -10T0 14Q-4 -16 6 -10T8 14Q4 -16 14 -10T16 14', C.orange, 'none', 3),
    lens: () => st('M0 -20Q14 0 0 20Q-14 0 0 -20Z', I, sk),
    mirror: () => st('M8 -20Q-6 0 8 20', I, 'none', 5) + l(14, -14, 19, -18, I, 2) + l(9, 0, 15, -3, I, 2) + l(12, 13, 18, 11, I, 2),
    plates: () => l(-9, -18, -9, 18, C.red, 5) + l(9, -18, 9, 18, C.blue, 5) + a(-5, -8, 5, -8, I, 2) + a(-5, 8, 5, 8, I, 2),
    slit: () => l(0, -20, 0, -9, I, 5) + l(0, -3, 0, 3, I, 5) + l(0, 9, 0, 20, I, 5) + st('M6 -14Q14 -6 6 2M6 -2Q14 6 6 14M12 -18Q24 -6 12 6M12 -6Q24 6 12 18', C.blue, 'none', 2),
    fringe: () => [-16, -8, 0, 8, 16].map(y => l(-14, y, 14, y, C.yellow, 5)).join(''),
    ramp: () => st('M-22 16H20V-12Z', I, yl) + '<g transform="translate(2 0) rotate(-34)">' + k(-6, -12, 12, 11, sk, I, 2) + '</g>',
    lever: () => l(-22, 6, 22, -8, I, 5) + st('M-6 1L-13 17H1Z', I, C.yellow),
    pulley: () => o(0, -8, 11, '#fff', I, 3) + st('M-11 -8V18M11 -8V18', C.orange, 'none', 3) + k(5, 10, 13, 11, pk, I, 2),
    h2o: () => o(0, -3, 12, '#ff8a80', I, 1.8) + o(-12, 8, 7, '#fff', I, 1.8) + o(12, 8, 7, '#fff', I, 1.8),
    co2: () => o(-14, 0, 9, '#ff8a80', I, 1.8) + o(14, 0, 9, '#ff8a80', I, 1.8) + o(0, 0, 10, '#8d99b8', I, 1.8),
    o2: () => o(-8, 0, 10, '#ff8a80', I, 1.8) + o(8, 0, 10, '#ff8a80', I, 1.8),
    h2: () => o(-6, 0, 8, '#fff', I, 1.8) + o(6, 0, 8, '#fff', I, 1.8),
    ch4: () => [[-13, -9], [13, -9], [-11, 12], [11, 12]].map(([x, y]) => o(x, y, 6, '#fff', I, 1.8)).join('') + o(0, 0, 11, '#8d99b8', I, 1.8),
    chain: () => st('M-22 6L-11 -6L0 6L11 -6L22 6', I, 'none', 4) + dots([[-22, 6], [-11, -6], [0, 6], [11, -6], [22, 6]], '#8d99b8'),
    ring: () => st('M0 -18L16 -9V9L0 18L-16 9V-9Z', I, '#fff', 3.5),
    layers: () => k(-20, -16, 40, 11, C.yellow, I, 0) + k(-20, -5, 40, 11, '#c98b52', I, 0) + k(-20, 6, 40, 11, C.grey, I, 0),
    fault: () => k(-21, -10, 20, 22, '#c98b52', I, 0) + k(1, -2, 20, 22, '#c98b52', I, 0) + l(-21, 0, -1, 0, C.yellow, 4) + l(1, 8, 21, 8, C.yellow, 4),
    orbit: () => el(0, 0, 22, 12, 'none', '#aab3c5', 2.5) + o(-7, 0, 6, C.yellow, C.orange) + o(21, -3, 4, C.blue),
    spectrum: () => ['#ef5466', '#ff914d', '#ffc83d', '#35c28f', '#4f7cff', '#8b6cf6'].map((c, i) => k(-21 + i * 7, -14, 7, 28, c, 'none', 0)).join(''),
    lines: () => k(-22, -14, 44, 28, I, 'none', 3) + [[-14, '#ef5466'], [-2, '#35c28f'], [8, '#4f7cff'], [14, '#8b6cf6']].map(([x, c]) => l(x, -12, x, 12, c, 3)).join('')
  };
  const BG = {
    day: ['#d8f0ff', '#bfe8b0'], night: ['#2f3a66', '#46548c'], lab: ['#eef2ff', '#d5dcf0'], room: ['#fff3dc', '#f0d3a8'], sea: ['#c9ecff', '#6db9ec'], space: ['#1f2547', '#1f2547'], land: ['#ffeccb', '#d9a868'], snow: ['#dff1ff', '#ffffff'], old: ['#f7e8c8', '#d8b888'], body: ['#ffe9ee', '#ffd0da']
  };
  const deco = (bg, w, h) => ({ day: '<g opacity=".8">' + A.glyphAt('☁', w - 16, 12, 18) + '</g>', night: [[14, 14], [w * 0.4, 9], [w - 16, 18], [w * 0.7, 12]].map(([x, y]) => o(x, y, 1.6, '#fff')).join(''), space: [[10, 14], [w * 0.3, 8], [w - 14, 20], [w * 0.75, h - 12], [20, h - 16], [w * 0.5, h - 8]].map(([x, y]) => o(x, y, 1.5, '#fff')).join(''), lab: l(8, 14, 34, 14, '#c3cde8', 3) + k(12, 4, 6, 10, '#b8c8f5', 'none', 2) + k(22, 2, 7, 12, '#f5c0cf', 'none', 2), room: k(w - 32, 6, 24, 18, '#cfeaff', '#e0b880', 3), sea: st('M0 ' + (h - 24) + 'q8 -7 16 0' + 't16 0'.repeat(Math.ceil(w / 16)), '#6db9ec', 'none', 3), snow: [[14, 12], [w - 18, 16], [w * 0.5, 8]].map(([x, y]) => o(x, y, 2.4, '#fff')).join('') }[bg] || '');
  /* 이모지가 여럿이거나 글자가 섞인 토큰은 낱낱의 너비를 더함 */
  const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter() : null, parts = v => seg ? Array.from(seg.segment(v), g => g.segment) : Array.from(v).filter(c => !/[\u200d\ufe0f]/.test(c));
  const pics = v => v[0] !== '[' && parts(v).some(c => EMO.test(c));
  const wide = v => pics(v) ? Math.max(50, parts(v).reduce((m, c) => m + (EMO.test(c) ? 46 : 22), 4)) : v[0] === '[' ? 52 : /^[→←↑↓=+×÷?!<>⇄↔✓✗·…]$/.test(v) ? 28 : X.wide(v, 22) + 10;
  const one = (v, x, y, z, dark) => { if (v[0] === '[') { const n = v.slice(1, -1); if (!SP[n]) throw new Error('no sprite ' + v); return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + z.toFixed(2) + ')">' + (dark ? o(0, 0, 27, '#fff') : '') + SP[n]() + '</g>'; }
    if (pics(v)) { const P = parts(v), W = P.map(c => EMO.test(c) ? 46 : 22), T = W.reduce((m, w) => m + w, 0); let q = x - T * z / 2;
      const g = P.map((c, i) => { const m = q + W[i] * z / 2; q += W[i] * z; return EMO.test(c) ? A.glyphAt(c, m, y, 44 * z) : '<text x="' + m.toFixed(1) + '" y="' + (y + 8 * z).toFixed(1) + '" font-size="' + (22 * z).toFixed(1) + '" font-weight="800" text-anchor="middle" fill="' + (dark ? '#fff' : I) + '">' + xml(c) + '</text>'; }).join('');
      return dark ? '<g class="lit">' + g + '</g>' : g; }
    const W = wide(v) * z, op = wide(v) === 28; return (op ? '' : k(x - W / 2 + 1, y - 15 * z, W - 2, 30 * z, '#fff', I, 8)) + '<text x="' + x.toFixed(1) + '" y="' + (y + 8 * z).toFixed(1) + '" font-size="' + ((op ? 26 : 20) * z).toFixed(1) + '" font-weight="800" text-anchor="middle" fill="' + (op ? (dark ? '#ffd76a' : C.orange) : I) + '"' + (op ? '' : ' textLength="' + (W - 12 * z).toFixed(1) + '" lengthAdjust="spacingAndGlyphs"') + '>' + xml(v.replace(/_/g, ' ')) + '</text>'; };
  /* 토큰들을 w×h 안에 줄 맞춰 놓음 */
  const place = (s, w, h, top, dark) => { const R = s.split(' / ').map(r => r.trim().split(/\s+/)), rh = (h - top) / R.length; return R.map((r, i) => { const T = r.reduce((m, v) => m + wide(v), 0), z = Math.min(1.35, (w - 12) / T, rh / 48); let x = w / 2 - T * z / 2; return r.map((v, j) => { const q = wide(v) * z, pic = pics(v) || v[0] === '[', g = one(v, x + q / 2, top + rh * (i + 0.5) + (pic && R.length === 1 ? (j % 2 ? 5 : -4) * z : 0), z, dark); x += q; return pic ? '<g class="bob" style="animation-delay:' + (-0.37 * j).toFixed(2) + 's">' + g + '</g>' : g; }).join(''); }).join(''); };
  const stage = (...a) => A.calm(stage0(...a)), stage0 = (s, w, h, bg, cls) => { const m = /^:(\w+) /.exec(s); if (m) { bg = m[1]; s = s.slice(m[0].length); } const c = BG[bg]; if (!c) throw new Error('no bg ' + bg); return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="' + cls + '" aria-hidden="true"><rect width="' + w + '" height="' + h + '" fill="' + c[0] + '"/><rect y="' + (h - 20) + '" width="' + w + '" height="20" fill="' + c[1] + '"/>' + deco(bg, w, h) + place(s, w, h - 8, 18, bg === 'space' || bg === 'night') + '</svg>'; };
  /* 역사 장면의 과학자: 이름마다 머리·옷이 다른 상상 그림 */
  const person = nm => { let h = 7; for (const c of nm) h = (h * 31 + c.charCodeAt(0)) % 9973; const hair = ['#5b4636', '#aab3c5', '#2d2a33', '#b8621b', '#e8e8ee'][h % 5], coat = ['#4f7cff', '#8b6cf6', '#35a07c', '#c0563f', '#27304a'][(h >> 2) % 5], skin = ['#ffe0cb', '#f1c9a5', '#d9a679'][(h >> 4) % 3], cut = (h >> 3) % 4, gl = h % 3 === 0;
    return st('M12 118Q14 82 44 80Q74 82 76 118Z', I, coat) + st('M34 81L44 98L54 81', I, '#fff', 2) + (cut === 0 ? st('M20 50Q14 84 26 84H62Q74 84 68 50Z', I, hair, 2) : '') + el(44, 53, 22.5, 26, skin, I) + [() => st('M20 50Q20 24 44 25Q68 24 68 50Q58 36 44 38Q30 36 20 50Z', I, hair, 2), () => st('M20 48Q18 26 44 27Q70 26 68 48Q60 40 54 34Q36 42 20 48Z', I, hair, 2), () => st('M16 56Q8 40 20 36Q22 22 38 26Q50 18 60 28Q76 32 70 46Q78 54 68 60Q68 42 44 38Q22 42 16 56Z', I, hair, 2), () => st('M18 40H70L62 34Q60 18 44 18Q28 18 26 34Z', I, coat, 2)][cut]() + o(36, 53, 2.1, I) + o(53, 53, 2.1, I) + st('M32 47q4 -2.500 8 -.5M49 46.500q4 -2 8 .5', hair, 'none', 2) + (gl ? o(36, 53, 6.5, 'none', I, 1.8) + o(53, 53, 6.5, 'none', I, 1.8) + l(42.5, 53, 46.5, 53, I, 1.8) : '') + st('M39 67q5 2.500 10 0', I, 'none', 2); };
  MS.scene = {
    SP, BG,
    /* 만화 한 칸 그림 */
    panel: (s, bg) => stage(s, 180, 112, bg, 'panel'),
    /* 문제 옆 장면 */
    strip: (s, bg = 'lab') => stage(s, 360, 104, bg, 'strip'),
    /* 역사 한 장면: 액자, 인물, 소품, 연도 */
    past: (year, name, s) => A.calm('<svg viewBox="0 0 360 150" class="strip past" aria-hidden="true"><rect width="360" height="150" fill="#f7e8c8"/><rect y="118" width="360" height="32" fill="#c99b64"/>' + '<rect x="5" y="5" width="350" height="140" rx="3" fill="none" stroke="#a98253" stroke-width="1.500"/>' + '<g transform="translate(14 14) scale(.98)">' + person(name) + '</g>' + '<svg x="100" y="14" width="256" height="98" viewBox="0 0 256 98">' + place(s, 256, 98, 8) + '</svg>' + '</svg>'),
    face: (who, av) => who === 'mascot' ? mascot('happy', 'face') : who === 'cheer' ? mascot('cheer', 'face') : who === 'think' ? mascot('think', 'face') : avatar(av, 'face')
  };
})(typeof window !== 'undefined' ? window : globalThis);
