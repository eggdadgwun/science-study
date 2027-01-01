/* 개념 그림. 콘텐츠 파일의 "~종류 내용" 한 줄을 SVG 로 그림. 글자 자리는 MS.keyBoxes 에 남아 테스트가 겹침을 검사 */
(function (G) {
  const MS = G.MS, X = MS.keyLib, { S, t, b, k, a, l, o, el, st, V, C, I, B, R, O, GR, GY, sk, pk, yl, ye, mn, lv, pc } = X;
  const FILL = [sk, pk, yl, mn, lv, pc], EMO = /^((?:\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}])[\uFE0F\u200D\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}]*)\s*(.*)$/u;
  const item = s => { const m = EMO.exec(s.trim()); return m ? { e: m[1], s: m[2] } : { e: '', s: s.trim() }; };
  const list = (s, sep) => s.split(sep).map(v => v.trim()).filter(Boolean);
  const emo = (x, y, e, z = 30) => MS.art.glyphAt(e, x, y - z * 0.36, z * 1.12) || '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + z + '" text-anchor="middle">' + e + '</text>';
  /* 폭에 맞춰 줄바꿈 */
  const wrap = (s, z, w) => { const out = []; let cur = ''; s.split(' ').forEach(p => { const n = cur ? cur + ' ' + p : p; if (cur && X.wide(n, z) > w) { out.push(cur); cur = p; } else cur = n; }); return out.concat(cur); };
  /* 가운데 y 기준 여러 줄 */
  const para = (x, y, s, z, w, col, al) => { const L = wrap(s, z, w), h = z * 1.3; return L.map((v, i) => { const g = X.wide(v, z); return t(x, y - (L.length - 1) * h / 2 + i * h + z * 0.36, v, g > w ? z * w / g : z, col, al); }).join(''); };
  const tall = (s, z, w) => wrap(s, z, w).length * z * 1.3;

  /* 빈칸 번호(①)나 X 같은 짧은 기호는 차례 번호와 헷갈리지 않게 동그라미 안에 바로 씀 */
  const mark = it => !it.e && /^([①-④]|[A-Z?])$/.test(it.s.trim());
  /* 작은 장면(js/draw.js 의 vig)은 색 바꾸기를 거치지 않게 표시만 남기고 picFig 가 끝에 끼움 */
  let stash = [];
  const raw = svg => '\u0001' + (stash.push(svg) - 1) + '\u0002';
  const vig = (x, y, w, h, e, n = 0, r = 12) => raw('<g transform="translate(' + (+x).toFixed(1) + ' ' + (+y).toFixed(1) + ')">' + MS.comic.vig(e, w, h, n, r) + '</g>');
  /* 맑은 색 판 */
  const pane = (x, y, w, h, c1, c2, r = 10, edge = 'none') => raw('<rect x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '" width="' + (+w).toFixed(1) + '" height="' + (+h).toFixed(1) + '" rx="' + r + '" fill="' + MS.comic.lin(c1, c2) + '" stroke="' + edge + '" stroke-width="1.5"/>');
  const who = (kind, x, y, h, mood = 'glad') => raw(MS.comic.kit.who(kind, x, y, h, 'plain', mood, 0));
  /* 동그란 화살표 단추. d 는 각도 */
  const go = (x, y, d = 0, r = 10) => raw('<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + d + ')"><circle cx=".6" cy="1.6" r="' + r + '" fill="#1d2450" opacity=".18"/><circle r="' + r + '" fill="' + MS.comic.lin('#ffb45e', '#ef7f3a') + '" stroke="#fff" stroke-width="2"/><path d="M-4.500 0H4M.5 -4L4.500 0L.5 4" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></g>');
  const grid = (items, arrows) => {
    const n = items.length, cols = n <= 4 ? n : n <= 6 ? 3 : 4, cw = 352 / cols, z = cols > 3 ? 13 : 14, w = cw - (cols > 3 ? 12 : 16);
    const any = items.some(i => i.e), pw = Math.min(150, cw - 12), ph = any ? (cols > 3 ? 62 : 72) : 30, h = ph + 10 + Math.max(...items.map(i => tall(i.s, z, w))) + 14 + (arrows && n > cols ? 16 : 0), rows = Math.ceil(n / cols); let s = '', top = '';
    items.forEach((it, i) => {
      const r = Math.floor(i / cols), back = arrows && r % 2, c = back ? cols - 1 - i % cols : i % cols, inRow = Math.min(cols, n - r * cols), off = arrows ? 0 : (cols - inRow) * cw / 2;
      const x = 4 + off + cw * (c + 0.5), y = 8 + r * h, my = y + ph / 2;
      if (it.e) s += vig(x - pw / 2, y, pw, ph, it.e, i); else s += (any ? vig(x - pw / 2, y, pw, ph, '', i) : '') + o(x, my, 15, any ? '#ffffff' : FILL[i % 6], I, 2) + t(x, my + 6, mark(it) ? it.s : String(i + 1), 16);
      s += mark(it) ? '' : para(x, y + ph + 8 + tall(it.s, z, w) / 2, it.s, z, w);
      if (arrows && i < n - 1) {
        if (i % cols === cols - 1) top += go(x, y + h - 9, 90);
        else top += any ? go(x + (back ? -1 : 1) * cw / 2, my, back ? 180 : 0) : a(x + (back ? -1 : 1) * 22, my, x + (back ? -1 : 1) * (cw - 22), my, C.orange, 3.5);
      }
    });
    return S(Math.ceil(rows * h + 8), s, top);
  };
  const cycle = items => {
    const n = items.length, any = items.some(i => i.e), vh = any ? 46 : 0, CH = Math.max(...items.map(it => tall(it.s, 13, 100))) + vh + 12, H = Math.ceil(n > 4 ? 3 * CH + 40 : n > 3 ? 2 * CH + 130 : 2 * CH + 70), cy = H / 2, rx = 120, ry = H / 2 - CH / 2 - 8, P = u => [180 + rx * Math.cos(u), cy + ry * Math.sin(u)], A = i => -Math.PI / 2 + 2 * Math.PI * i / n; let s = '';
    s += el(180, cy, rx, ry, 'none', '#f6d9bd', 9) + el(180, cy, rx, ry, 'none', '#fff6ec', 3);
    items.forEach((it, i) => { const [x, y] = P(A(i)), th = tall(it.s, 13, 100), h = th + vh + 12; s += k(x - 55, y - h / 2, 110, h, '#ffffff', I, 14) + (any ? vig(x - 52, y - h / 2 + 3, 104, vh, it.e, i, 11) : '') + para(x, y + h / 2 - th / 2 - 5, it.s, 13, 100); });
    items.forEach((it, i) => { const u = A(i + 0.5), m = P(u); s += go(m[0], m[1], Math.round(Math.atan2(ry * Math.cos(u), -rx * Math.sin(u)) * 180 / Math.PI), 11); });
    return S(H, s);
  };
  const pair = s => { const i = s.indexOf(': '); return i < 0 ? [s, ''] : [s.slice(0, i).trim(), s.slice(i + 2).trim()]; };
  const rows = ps => { let y = 5, s = ''; ps.forEach(([p, q], i) => { const it = item(p), h = Math.max(it.e ? 50 : 36, tall(it.s, 14, it.e ? 72 : 112) + 14, tall(q, 14, 206) + 14); s += (i % 2 ? pane(4, y, 352, h - 4, '#fffdf6', '#fdf0d8', 12, '#ecd9b4') : pane(4, y, 352, h - 4, '#f6fbff', '#dfedfa', 12, '#bcd3ea')) + (it.e ? vig(8, y + 4, 46, h - 12, it.e, i, 9) : '') + para(it.e ? 93 : 66, y + h / 2 - 2, it.s, 14, it.e ? 72 : 112, B) + l(132, y + 5, 132, y + h - 9, '#c9d3ea', 2) + para(142, y + h / 2 - 2, q, 14, 206, I, 's'); y += h; }); return S(Math.ceil(y + 3), s); };
  const vs = ps => { const n = ps.length, cw = 352 / n, w = cw - 20, z = n > 2 ? 12.5 : 14; const cols = ps.map(([h, q]) => ({ h: item(h), q: list(q, ', ') })), any = cols.some(c => c.h.e), vh = any ? (n > 2 ? 62 : 72) : 0; const H = Math.max(...cols.map(c => c.q.reduce((m, v) => m + tall(v, z, w) + 12, 0))), top = Math.max(...cols.map(c => tall(c.h.s, 15, w))) + vh + 12;
    return S(Math.ceil(H + top + 20), cols.map((c, i) => { const x = 4 + cw * (i + 0.5), x0 = 4 + cw * i + 3; let y = top + 11; return k(x0, 4, cw - 6, H + top + 10, FILL[i % 6], I, 16) + (any ? vig(x0 + 3, 7, cw - 12, vh, c.h.e, i, 13) : '') + para(x, vh + 9 + (top - vh - 6) / 2, c.h.s, 15, w, B) + c.q.map(v => { const h = tall(v, z, w) + 8, r = k(x - cw / 2 + 9, y, cw - 18, h, '#ffffff', 'none', 8) + para(x, y + h / 2, v, z, w - 4); y += h + 4; return r; }).join(''); }).join('')); };
  const layers = ps => { let y = 6, s = ''; ps.forEach(([p, q], i) => { const it = item(p), v = it.s + (q ? ' · ' + q : ''), h = Math.max(it.e ? 48 : 0, tall(v, 14, it.e ? 270 : 320) + 18); s += k(4, y, 352, h, FILL[i % 6], I, 3) + (it.e ? vig(9, y + 4, 54, h - 8, it.e, i, 8) : '') + para(it.e ? 208 : 180, y + h / 2, v, 14, it.e ? 270 : 320); y += h; }); return S(Math.ceil(y + 6), s); };
  const pyr = items => { const n = items.length, h = 52; return S(n * h + 12, items.map((it, i) => { const y = 6 + (n - 1 - i) * h, w = u => 150 + 196 * (1 - u / n), w0 = w(i), w1 = w(i + 1); return st('M' + (180 - w0 / 2) + ' ' + (y + h) + 'L' + (180 + w0 / 2) + ' ' + (y + h) + 'L' + (180 + w1 / 2) + ' ' + y + 'L' + (180 - w1 / 2) + ' ' + y + 'Z', I, FILL[i % 6], 2) + (it.e ? emo(180 - w1 / 2 + 24, y + 37, it.e, 32) : '') + para(it.e ? 198 : 180, y + h / 2, it.s, 14, w1 - 68); })); };
  const tri = v => S(176, st('M180 10L235 88H125Z', 'none', pk, 0), st('M125 88H180V166H70Z', 'none', sk, 0), st('M180 88H235L290 166H180Z', 'none', mn, 0), st('M180 10L290 166H70Z', I, 'none', 3), st('M125 88H235M180 88V166', I, 'none', 3), t(180, 70, v[0], 24, R), t(136, 138, v[1], 22, B), t(224, 138, v[2], 22, GR));

  /* 그래프 모양 이름 → 함수 (0~10, 0~10) */
  const PLOT = { up: x => 0.9 * x, down: x => 9 - 0.8 * x, inv: x => 9 / (x + 0.2), quad: x => 0.09 * x * x, exp: x => 0.35 * Math.exp(0.33 * x), decay: x => 9 * Math.exp(-0.35 * x), logistic: x => 8.4 / (1 + 40 * Math.exp(-0.85 * x)), bell: x => 8.5 * Math.exp(-((x - 5) ** 2) / 4), flat: () => 5, sat: x => 8.5 * x / (x + 1.8), fric: x => (x < 5 ? 1.7 * x : x < 5.5 ? 8.5 - 5 * (x - 5) : 6), thresh: x => (x < 3 ? 0.05 : 0.05 + 1.15 * (x - 3)), wave: x => 5 + 3.6 * Math.sin(x * 1.256),
    heat: x => (x < 2 ? 1 + x : x < 4 ? 3 : x < 6 ? 3 + 2 * (x - 4) : x < 8.5 ? 7 : 7 + (x - 8.5)), exo: x => (x < 2 ? 5 : x > 8 ? 2 : x < 4.6 ? 5 + 4 * Math.sin((x - 2) / 2.6 * Math.PI / 2) ** 2 : 2 + 7 * Math.cos((x - 4.6) / 3.4 * Math.PI / 2) ** 2), endo: x => (x < 2 ? 2 : x > 8 ? 5.5 : x < 5.4 ? 2 + 7 * Math.sin((x - 2) / 3.4 * Math.PI / 2) ** 2 : 5.5 + 3.5 * Math.cos((x - 5.4) / 2.6 * Math.PI / 2) ** 2) };
  const T = (x, y, s, z = 13, col = GY, al) => t(x, y, s, z, col, al);
  const D = {
    /* 이름 ; x축 ; y축 ; 설명 */
    plot: ([f, xl, yl, note]) => { const v = V(34, 30, 300, 150, [0, 10, 0, 10]); return S(note ? 226 : 206, a(34, 180, 340, 180, '#7a86a3', 2), a(34, 180, 34, 24, '#7a86a3', 2), f.split('+').map((n, i) => v.f(PLOT[n], [C.blue, C.red, C.green][i])).join(''), T(340, 197, xl, 13, GY, 'e'), T(22, 17, yl, 13, GY, 's'), note ? t(180, 218, note, 14, O) : ''); },
    bohr: ([shells, sym]) => { const n = shells.split(',').map(Number), H = 60 + n.length * 48; return S(H, n.map((m, i) => { const r = 34 + i * 23; return o(180, H / 2, r, 'none', '#aab3c5', 2) + Array.from({ length: m }, (_, j) => { const u = -Math.PI / 2 + 2 * Math.PI * j / m; return o(180 + r * Math.cos(u), H / 2 + r * Math.sin(u), 5, C.blue); }).join(''); }).join(''), o(180, H / 2, 19, C.yellow, I), t(180, H / 2 + 6, sym, 16), T(46, H / 2 + 5, n.join(' - '), 15, B)); },
    circuit: ([kind]) => { const res = (x, y, n) => k(x - 22, y - 11, 44, 22, yl, I, 4) + t(x, y + 5, n, 13), bat = (x, y) => k(x - 14, y - 12, 28, 24, '#fff') + l(x - 7, y - 16, x - 7, y + 16, R, 3.5) + l(x + 7, y - 8, x + 7, y + 8, I, 6) + t(x - 18, y - 12, '+', 15, R); return kind === 'series' ? S(178, st('M50 30H310V140H50Z', I), res(130, 30, 'R₁'), res(230, 30, 'R₂'), bat(180, 140), a(60, 30, 88, 30, C.orange, 3), T(180, 90, '길이 하나 · 전류가 같음//one path · same current', 14, B)) : S(210, st('M60 170H300M60 170V40H300V170M60 100H300', I), res(180, 40, 'R₁'), res(180, 100, 'R₂'), bat(180, 170), T(180, 74, '길이 여러 개 · 전압이 같음//many paths · same voltage', 14, B)); },
    wave: ([kind]) => kind === 'long' ? S(120, Array.from({ length: 46 }, (_, i) => { const x = 20 + i * 7 + 9 * Math.sin(i * 0.41); return l(x, 30, x, 76, C.blue, 2.5); }).join(''), T(180, 104, '빽빽한 곳 = 밀, 성긴 곳 = 소//compressions and rarefactions', 14, O)) : (() => { const v = V(20, 26, 320, 110, [0, 4 * Math.PI, -1.2, 1.2]); return S(176, l(20, 81, 340, 81, '#aab3c5', 2, 1), v.f(Math.sin, C.blue), a(v.X(Math.PI / 2), 81, v.X(Math.PI / 2), 38, C.red, 2.5), T(50, 100, '진폭//amplitude', 13, R), l(v.X(Math.PI / 2), 26, v.X(Math.PI * 2.5), 26, O, 3), T(180, 18, '파장 λ//wavelength λ', 14, O), T(v.X(Math.PI * 1.5), 154, '골//trough', 13), T(v.X(Math.PI * 2.5) + 34, 44, '마루//crest', 13, GY, 's')); })(),
    /* 위 ; 오른쪽 ; 아래 ; 왼쪽 */
    fbd: ([u, r, d, w]) => S(206, k(150, 78, 60, 48, sk, I, 6), u && u !== '-' ? a(180, 78, 180, 34, C.green, 4) + T(180, 22, u, 14, GR) : '', d && d !== '-' ? a(180, 126, 180, 170, C.red, 4) + T(180, 192, d, 14, R) : '', r && r !== '-' ? a(210, 102, 258, 102, C.blue, 4) + para(306, 102, r, 13, 90, B) : '', w && w !== '-' ? a(150, 102, 102, 102, C.orange, 4) + para(54, 102, w, 13, 90, O) : ''),
    punnett: ([p, q]) => { const g = (x, y) => [x, y].sort((m, n) => (m.toLowerCase() === n.toLowerCase() ? (m < n ? -1 : 1) : m.toLowerCase() < n.toLowerCase() ? -1 : 1)).join(''); return S(190, T(210, 18, p, 15, B), T(66, 118, q, 15, R), X.tb(100, 28, [50, 85, 85], 50, [['', p[0], p[1]], [q[0], g(p[0], q[0]), g(p[1], q[0])], [q[1], g(p[0], q[1]), g(p[1], q[1])]], { r0: sk, c0: pk, z: 20 })); },
    refract: () => S(196, k(4, 96, 352, 96, sk, 'none', 0), l(4, 96, 356, 96, I, 2.5), l(180, 10, 180, 186, GY, 2, 1), a(90, 16, 180, 96, C.red, 4), a(180, 96, 226, 184, C.red, 4), T(52, 34, '입사광선//incident ray', 13, R), T(282, 150, '굴절광선//refracted ray', 13, R), T(300, 84, '공기 (빠름)//air (faster)', 13), T(60, 120, '물 (느림)//water (slower)', 13), t(166, 62, 'θ₁', 15, B), t(196, 180, 'θ₂', 15, B), T(222, 24, '법선//normal', 13)),
    mirror: () => S(180, l(20, 140, 340, 140, I, 5), l(180, 14, 180, 140, GY, 2, 1), a(70, 30, 180, 140, C.red, 4), a(180, 140, 290, 30, C.red, 4), t(160, 92, 'θi', 16, B), t(200, 92, 'θr', 16, B), T(180, 168, '입사각 = 반사각//angle of incidence = angle of reflection', 14, O)),
    lens: () => S(180, l(10, 90, 350, 90, '#7a86a3', 2), st('M180 20Q206 90 180 160Q154 90 180 20Z', I, sk, 3), a(70, 90, 70, 45, C.green, 4), st('M70 45H180L312 144', C.red, 'none', 2.5), st('M70 45L312 144', C.blue, 'none', 2.5), a(312, 90, 312, 142, C.purple, 4), o(240, 90, 4, C.red), t(240, 110, 'F', 14, R), o(120, 90, 4, C.red), t(120, 110, 'F′', 14, R), T(70, 34, '물체//object', 13, GR), T(288, 166, '실상 (거꾸로)//real image (inverted)', 13, '#7a4be0')),
    cell: ([kind]) => { const p = kind === 'plant'; return S(214, p ? k(20, 8, 200, 196, mn, C.green, 14) : '', p ? k(30, 18, 180, 176, '#f1fbe9', I, 10) : el(120, 106, 98, 92, pk, I), o(84, 74, 25, lv, I), o(84, 74, 9, C.purple), p ? k(118, 56, 78, 110, sk, B, 18) : o(150, 60, 10, sk, B), el(75, 140, 20, 10, pc, C.orange), el(p ? 90 : 140, p ? 174 : 160, 20, 10, pc, C.orange), p ? [[140, 38], [180, 38], [50, 176]].map(q => el(q[0], q[1], 14, 8, C.green)).join('') : '', [['핵//nucleus', C.purple], ['미토콘드리아//mitochondria', C.orange], [p ? '큰 액포//large vacuole' : '작은 액포//small vacuole', B], ['세포막//cell membrane', I]].concat(p ? [['세포벽//cell wall', GR], ['엽록체//chloroplast', C.green]] : []).map(([s, c], i) => o(236, 40 + i * 26, 6, c) + T(248, 45 + i * 26, s, 13, I, 's')).join('')); },
    lever: () => S(150, l(40, 96, 320, 62, I, 7), st('M130 86L108 126H152Z', I, ye, 3), k(38, 56, 40, 36, pk, I, 4), a(300, 14, 300, 58, C.blue, 4), T(58, 46, '작용점 (짐)//load', 13, R), T(130, 144, '받침점//fulcrum', 13, O), T(250, 30, '힘점//effort', 13, B)),
    beam: () => S(156, st('M40 60Q180 104 320 60V84Q180 128 40 84Z', I, yl, 3), a(180, 14, 180, 74, C.red, 5), T(250, 28, '짐의 무게//load', 13, R), a(120, 68, 150, 76, C.blue, 3), a(240, 68, 210, 76, C.blue, 3), T(90, 48, '윗면: 압축//top: compression', 13, B), a(168, 112, 138, 107, C.orange, 3), a(192, 112, 222, 107, C.orange, 3), T(180, 142, '아랫면: 인장//bottom: tension', 13, O)),
    dna: ([p = 'A,T,G,C,T,A']) => { const s = p.split(','), M = { A: 'T', T: 'A', G: 'C', C: 'G' }, F = { A: pk, T: sk, G: yl, C: mn }, w = 320 / s.length; return S(150, l(16, 22, 344, 22, C.purple, 8), l(16, 128, 344, 128, C.purple, 8), s.map((c, i) => { const x = 20 + w * (i + 0.5); return k(x - 17, 26, 34, 47, F[c], I, 3) + t(x, 56, c, 18) + k(x - 17, 77, 34, 47, F[M[c]], I, 3) + t(x, 107, M[c], 18); }).join('')); },
    hydraulic: () => S(176, st('M40 60V150H320V60H210V118H80V60', I, sk, 3), k(42, 52, 36, 12, C.grey, I, 2), k(212, 52, 106, 12, C.grey, I, 2), a(60, 12, 60, 48, C.blue, 3), a(265, 48, 265, 6, C.red, 7), T(124, 36, '작은 힘//small force', 13, B), T(204, 24, '큰 힘//big force', 13, R), T(180, 140, '압력은 어디나 같음//same pressure everywhere', 14, B)),
    field: () => S(170, [0, 45, 90, 135, 180, 225, 270, 315].map(d => { const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); return a(90 + 22 * c, 76 + 22 * s, 90 + 56 * c, 76 + 56 * s, C.red, 2.5) + a(270 + 58 * c, 76 + 58 * s, 270 + 24 * c, 76 + 24 * s, C.blue, 2.5); }).join(''), o(90, 76, 18, pk, R), t(90, 83, '+', 20, R), o(270, 76, 18, sk, B), t(270, 82, '−', 20, B), T(90, 160, '나가는 방향//points outward', 13, R), T(270, 160, '들어오는 방향//points inward', 13, B)),
    slits: () => S(190, [0, 1, 2].map(i => l(24 + i * 16, 20, 24 + i * 16, 150, C.blue, 2.5)).join(''), l(90, 14, 90, 62, I, 6), l(90, 74, 90, 98, I, 6), l(90, 110, 90, 156, I, 6), [68, 104].map(y => [16, 30, 44, 58].map(r => st('M90 ' + (y - r) + 'A' + r + ' ' + r + ' 0 0 1 90 ' + (y + r), '#9db8ff', 'none', 1.6)).join('')).join(''), l(300, 8, 300, 164, I, 4), [22, 54, 86, 118, 150].map(y => k(304, y - 8, 18, 16, C.yellow, 'none', 3)).join(''), T(90, 180, '이중 슬릿//double slit', 13), T(290, 180, '밝고 어두운 무늬//bright and dark fringes', 13, O)),
    projectile: () => { const v = V(20, 16, 320, 130, [0, 10, 0, 5.2]), f = x => 5 - 0.2 * (x - 5) ** 2; return S(176, l(16, 146, 344, 146, I, 3), v.f(f, C.blue), [1, 3, 5, 7, 9].map(x => a(v.X(x), v.Y(f(x)), v.X(x) + 26, v.Y(f(x)), C.green, 2.5) + o(v.X(x), v.Y(f(x)), 5, C.red)).join(''), a(v.X(5), v.Y(5), v.X(5), v.Y(5) + 34, C.red, 3), T(v.X(5), 108, '중력 9.8 m/s² (항상 아래)//gravity 9.8 m/s², always down', 13, R), T(180, 168, '수평 속도는 일정//horizontal velocity stays constant', 14, GR)); },
    circle: () => S(206, o(180, 98, 72, 'none', '#aab3c5', 2.5), o(180, 98, 4, I), o(252, 98, 10, C.red), a(242, 98, 200, 98, C.blue, 4), a(252, 88, 252, 26, C.green, 4), T(296, 40, '속도 v//velocity v', 13, GR), T(180, 196, '가속도·힘: 중심 쪽//acceleration, force: inward', 13, B), t(120, 88, 'r', 15), l(180, 98, 111, 78, GY, 2, 1)),
    seasons: () => S(170, o(180, 80, 28, C.yellow, C.orange), emo(180, 90, '☀️', 28), el(180, 80, 140, 56, 'none', '#aab3c5', 2, 1), [[40, 1], [320, -1]].map(([x]) => l(x - 12, 48, x + 12, 112, C.red, 2.5) + o(x, 80, 20, sk, B)).join(''), T(84, 146, '북쪽이 태양 반대로//north tilts away', 13, B), T(84, 163, '북반구 겨울//northern winter', 13, B), T(276, 146, '북쪽이 태양 쪽으로//north tilts toward', 13, R), T(276, 163, '북반구 여름//northern summer', 13, R)),
    cellv: () => S(210, k(40, 90, 100, 96, sk, I, 8), k(220, 90, 100, 96, pc, I, 8), k(80, 50, 20, 110, C.grey, I, 2), k(260, 50, 20, 110, C.orange, I, 2), st('M90 50V22H270V50', I, 'none', 3), a(140, 22, 200, 22, C.red, 4), T(180, 14, '전자 e⁻//electrons e⁻', 13, R), st('M120 110V76H240V110', C.purple, 'none', 9), T(180, 66, '염다리//salt bridge', 13, '#7a4be0'), T(90, 204, '산화전극 (−) 산화//anode (−) oxidation', 13, B), T(270, 204, '환원전극 (+) 환원//cathode (+) reduction', 13, O))
  };
  const KIND = {
    flow: s => grid(list(s, ' > ').map(item), true), icons: s => grid(list(s, ' ; ').map(item), false), cycle: s => cycle(list(s, ' > ').map(item)),
    rows: s => rows(list(s, ' ; ').map(pair)), vs: s => vs(list(s, ' ; ').map(pair)), layers: s => layers(list(s, ' ; ').map(pair)), pyr: s => pyr(list(s, ' ; ').map(item)), tri: s => tri(list(s, ',')),
    draw: s => { const [n, ...r] = s.trim().split(' '); if (!D[n]) throw new Error('no drawing ' + n); return D[n](list(r.join(' '), ' ; ')); }
  };
  MS.picItems = { list, item, pair }; MS.picKinds = { KIND, para, tall, emo, vig, who, go, raw, pane };
  /* pic = {kind, ko, en} */
  /* 밝은 판은 같은 색 안에서만 은은하게, 진한 물건은 만화와 같은 명암으로 */
  const soft = s => s.replace(/<(path|rect|circle|ellipse)\b[^>]*>/g, m => m.replace(/ fill="(#[0-9a-f]{6}|#[0-9a-f]{3})"/i, (q, c) => {
    c = c.toLowerCase(); if (c.length === 4) c = '#' + [...c.slice(1)].map(x => x + x).join(''); if (c === '#ffffff') return q;
    const v = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), hex = f => '#' + v.map(x => Math.round(f(x)).toString(16).padStart(2, '0')).join('');
    const W = +(/ width="([\d.]+)"/.exec(m) || [])[1] || 0, H = +(/ height="([\d.]+)"/.exec(m) || [])[1] || 1;
    if (W > 150 && W > H * 3) return ' fill="' + MS.comic.lin(hex(x => x + (255 - x) * 0.3), c) + '"'; // 글이 놓이는 긴 판은 그늘 없이
    return Math.min(...v) < 150 ? MS.comic.shade(m).match(/ fill="url[^"]*"/)[0] : ' fill="' + MS.comic.lin(hex(x => x + (255 - x) * 0.5), c, hex(x => x * (x === Math.max(...v) ? 0.97 : 0.93))) + '"';
  }));
  MS.picFig = (p, lang) => MS.keyRun(() => {
    if (!KIND[p.kind]) throw new Error('no kind ' + p.kind); stash = [];
    const s = soft(KIND[p.kind](p[lang])), fill = v => v.replace(/\u0001(\d+)\u0002/g, (q, i) => fill(stash[i])); return fill(s);
  }, lang);
})(typeof window !== 'undefined' ? window : globalThis);
