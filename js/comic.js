/* 4칸 만화의 무대: 배경, 등장인물, 소품 배치. 화면 320×200
   MS.comic.panel(칸 글, {bg, i 칸 번호, last 마지막 칸, av 동물 번호, text 말}) → { svg, sky }
   칸 글은 js/scene.js 와 같은 토큰. 글자나 식이 있으면 칠판(실내), 이젤(바깥), 화면(우주), 물방울(몸속)에 쓰고, 물건만 있으면 바닥이나 책상에 놓음.
   @이름 으로 시작하면 아래 SETS 에 따로 그린 장면을 씀 */
(function (G) {
  const MS = G.MS, A = MS.art, S = MS.scene, X = MS.keyLib, INK = '#2c3452', f1 = v => (+v).toFixed(1);

  /* ---------- 색과 명암: 단색 칠을 빛 받은 그러데이션으로 바꿈 ---------- */
  const defs = new Map(); let box = null;
  const put = (id, s) => {
    if (defs.has(id)) return; defs.set(id, s);
    if (typeof document === 'undefined' || !document.body) return;
    if (!box) { const h = document.createElement('div'); h.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs></defs></svg>'; document.body.prepend(h.firstChild); box = document.body.querySelector('svg defs'); }
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); t.innerHTML = s; box.append(t.firstChild);
  };
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mix = (c, d, k) => { const a = rgb(c), b = rgb(d); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const key = a => a.join('').replace(/[#.]/g, '');
  /* 위에서 아래로(또는 x 로) 번지는 색 */
  const lin = (...c) => { const id = 'cl' + key(c); put(id, '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + c.map((v, i) => '<stop offset="' + f1(i / (c.length - 1)) + '" stop-color="' + v + '"/>').join('') + '</linearGradient>'); return 'url(#' + id + ')'; };
  const glow = (c, op = 0.9) => { const id = 'cg' + key([c, op]); put(id, '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '" stop-opacity="' + op + '"/><stop offset=".35" stop-color="' + c + '" stop-opacity="' + f1(op * 0.5) + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'); return 'url(#' + id + ')'; };
  const lit = c => { const id = 'cs' + c.slice(1), w = c === '#ffffff'; put(id, '<linearGradient id="' + id + '" x1=".15" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="' + mix(c, '#fff6dc', w ? 0 : 0.34) + '"/><stop offset=".5" stop-color="' + c + '"/><stop offset="1" stop-color="' + mix(c, w ? '#8fa2c8' : '#3a2f6b', w ? 0.34 : 0.2) + '"/></linearGradient>'); return 'url(#' + id + ') ' + c; };
  const shade = s => s.replace(/<(path|rect|circle|ellipse)\b[^>]*>/g, m => m.replace(/ fill="(#[0-9a-f]{3,6})"/i, (q, c) => { c = c.toLowerCase(); if (c.length === 4) c = '#' + [...c.slice(1)].map(x => x + x).join(''); return ' fill="' + lit(c) + '"'; }));
  /* 삽화를 크게 쓰므로 윤곽선은 조금 가늘게 */
  const fine = s => s.replace(/stroke-width="1\.8"/g, 'stroke-width="1.35"');

  /* ---------- 그리기 도구 ---------- */
  const P = (d, fill, more = '') => '<path d="' + d + '" fill="' + fill + '"' + more + '/>', ln = (d, c, w, more = '') => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + more + '/>';
  const C = (x, y, r, fill, more = '') => '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + fill + '"' + more + '/>', E = (x, y, rx, ry, fill, more = '') => '<ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="' + f1(rx) + '" ry="' + f1(ry) + '" fill="' + fill + '"' + more + '/>';
  const R = (x, y, w, h, fill, r = 0, more = '') => '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + r + '" fill="' + fill + '"' + more + '/>', g = (t, s, more = '') => '<g transform="' + t + '"' + more + '>' + s + '</g>';
  const at = (x, y, k, s) => g('translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')', s), op = v => ' opacity="' + v + '"', edge = (c = INK, w = 2) => ' stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"';
  const shadow = (x, y, rx, ry = rx * 0.22, v = 0.2) => E(x, y, rx, ry, '#1d2450', op(v));
  const rand = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 | 0; return ((h ^ (h >>> 13)) >>> 0) / 4294967296; }; };

  const cloud = (x, y, k, v = 1) => at(x, y, k, P('M-34 10Q-42 10 -42 2Q-42 -7 -31 -7Q-28 -20 -14 -18Q-6 -30 8 -23Q17 -20 18 -11Q33 -14 37 -2Q40 10 28 10Z', lin('#ffffff', '#ffffff', '#d5e4f5'), op(v)));
  const tree = (x, y, k, c = '#5fa565') => at(x, y, k, shadow(0, 1, 20, 4) + P('M-3.500 0L-2 -24H3L4.500 0Z', lin('#a67a52', '#73492f')) + P('M0 -72C14 -74 20 -62 17 -54C28 -50 28 -32 15 -28C9 -18 -9 -18 -14 -27C-28 -30 -28 -49 -17 -53C-20 -64 -12 -72 0 -72Z', lin(mix(c, '#fff3b0', 0.3), c, mix(c, '#1d3b55', 0.35))) + C(-7, -58, 6, '#ffffff', op(0.16)) + C(8, -47, 4.500, '#ffffff', op(0.12)) + C(-13, -41, 4, '#ffffff', op(0.1)));
  const pine = (x, y, k, snow) => at(x, y, k, shadow(0, 1, 16, 3) + R(-3, -10, 6, 10, '#7a5136') + [[-8, 21, 24], [-24, 17, 21], [-38, 12, 20]].map(([b, w, h]) => P('M0 ' + (b - h) + 'L' + w + ' ' + b + 'Q0 ' + (b + 6) + ' ' + -w + ' ' + b + 'Z', lin(snow ? '#5f9a94' : '#5d9f72', snow ? '#33666e' : '#2f6b55')) + (snow ? P('M0 ' + (b - h) + 'L' + w * 0.62 + ' ' + (b - h * 0.38) + 'Q' + w * 0.3 + ' ' + (b - h * 0.5) + ' ' + w * 0.15 + ' ' + (b - h * 0.3) + 'Q' + -w * 0.2 + ' ' + (b - h * 0.55) + ' ' + -w * 0.62 + ' ' + (b - h * 0.38) + 'Z', '#ffffff') : '')).join(''));
  const house = (x, y, k, roof = '#d9705a', wall = '#fff3dd', night) => at(x, y, k, shadow(2, 0, 26, 4) + R(-20, -26, 40, 26, lin(wall, mix(wall, '#8a6f9a', 0.3))) + R(9, -50, 7, 14, '#a8655a') + P('M-26 -24L0 -48L26 -24Z', lin(mix(roof, '#ffffff', 0.2), mix(roof, '#3a2f6b', 0.2))) + R(-5, -15, 10, 15, '#8a5f3e', 1) + R(-16, -19, 8, 8, night ? '#ffe08a' : '#a9d8f2', 1, edge('#ffffff', 1.4)) + R(9, -19, 8, 8, night ? '#ffe08a' : '#a9d8f2', 1, edge('#ffffff', 1.4)));
  const tuft = (x, y, c = '#4d8f55') => ln('M' + f1(x - 3) + ' ' + f1(y - 5) + 'L' + f1(x - 1) + ' ' + f1(y) + 'M' + f1(x) + ' ' + f1(y - 7) + 'V' + f1(y) + 'M' + f1(x + 4) + ' ' + f1(y - 5) + 'L' + f1(x + 1) + ' ' + f1(y), c, 1.5), bloom = (x, y, c) => [0, 1, 2, 3, 4].map(n => C(x + 2.4 * Math.sin(n * 1.257), y - 2.4 * Math.cos(n * 1.257), 1.9, c)).join('') + C(x, y, 1.5, '#ffd34d');
  const flaskArt = (c, k) => [P('M-4 -24V-14L-12 -2Q-13 0 -10 0H10Q13 0 12 -2L4 -14V-24Z', '#ffffff', op(0.75)) + P('M-8 -8L-12 -2Q-13 0 -10 0H10Q13 0 12 -2L8 -8Z', c) + ln('M-4 -24V-14L-12 -2Q-13 0 -10 0H10Q13 0 12 -2L4 -14V-24M-6 -24H6', '#8296b5', 1.3), P('M-8 -20V0H8V-20Z', '#ffffff', op(0.75)) + R(-8, -12, 16, 12, c, 1) + ln('M-8 -20V-1Q-8 0 -7 0H7Q8 0 8 -1V-20', '#8296b5', 1.3), R(-4, -26, 8, 26, '#ffffff', 4, op(0.75)) + R(-4, -15, 8, 15, c, 4) + R(-4, -26, 8, 26, 'none', 4, edge('#8296b5', 1.3))][k % 3];
  const books = (x, y, r, n = 6) => { let q = x, s = ''; for (let i = 0; i < n; i++) { const w = 5 + r() * 4, h = 17 + r() * 8, c = ['#d9705a', '#4f8fc0', '#e5b04d', '#5d9a68', '#8b75b5', '#e9dcc3'][Math.floor(r() * 6)]; s += R(q, y - h, w, h, c, 1) + R(q, y - h + 3, w, 2, '#ffffff', 0, op(0.45)); q += w + 0.6; } return s; };
  const pane = (x, y, w, h, night) => R(x - 5, y - 5, w + 10, h + 10, '#ffffff', 4) + R(x, y, w, h, night ? lin('#27346b', '#5a6bab') : lin('#8fd0f0', '#dff3f8'), 2) + (night ? C(x + w * 0.7, y + 12, 6, '#fff2b8') : P('M' + x + ' ' + (y + h) + 'V' + (y + h * 0.72) + 'Q' + (x + w * 0.3) + ' ' + (y + h * 0.5) + ' ' + (x + w * 0.6) + ' ' + (y + h * 0.75) + 'T' + (x + w) + ' ' + (y + h * 0.7) + 'V' + (y + h) + 'Z', '#8cc48d') + at(x + w * 0.45, y + h * 0.3, 0.32, cloud(0, 0, 1))) + R(x + w / 2 - 1.5, y, 3, h, '#ffffff') + R(x, y + h / 2 - 1.5, w, 3, '#ffffff') + R(x - 8, y + h + 4, w + 16, 5, '#e6ebf3', 2);

  /* ---------- 배경 ---------- */
  const SKY = { day: '#7fc6ec', night: '#1f2a5c', lab: '#e6edf6', room: '#f8e7cc', sea: '#86d0ee', space: '#171b42', land: '#ffd9a0', snow: '#a9d3ec', old: '#ecd5a6', body: '#ffd5d6' };
  const stars = (r, n, h = 130) => Array.from({ length: n }, () => { const s = 0.5 + r() * 1.2; return C(r() * 320, r() * h, s, r() > 0.75 ? '#ffe9a8' : '#ffffff', op(f1(0.45 + r() * 0.5))); }).join('');
  const BG = {
    day: r => R(0, 0, 320, 200, lin('#7fc6ec', '#b9e2f4', '#fff4d8')) + C(262, 30, 62, glow('#fff3b0')) + C(262, 30, 13, '#fff6cf') + cloud(70, 34, 0.8) + cloud(178, 26, 0.5, 0.85) + cloud(300, 66, 0.55, 0.8) +
      P('M0 128Q40 92 92 112T190 104T320 112V200H0Z', lin('#b4dcd6', '#9fcfae')) + P('M0 140Q60 110 130 130T320 122V200H0Z', lin('#a3d197', '#7fba7f')) + (r() > 0.4 ? house(238, 136, 0.62) + house(212, 138, 0.48, '#5b8fc2') : '') + tree(284, 142, 0.66) + tree(26, 146, 0.8, '#6cae62') + tree(304, 148, 0.85, '#57a06d') +
      P('M0 152Q90 136 180 146T320 144V200H0Z', lin('#a6d67f', '#6fb267')) + P('M128 200Q150 170 196 158T240 143L246 144Q232 158 214 168T196 200Z', lin('#f6e5bd', '#e8cb93')) + Array.from({ length: 7 }, () => tuft(r() * 320, 158 + r() * 38)).join('') + Array.from({ length: 6 }, (_, i) => bloom(r() * 320, 162 + r() * 32, ['#ffffff', '#ffb3c6', '#ffe08a'][i % 3])).join(''),
    night: r => R(0, 0, 320, 200, lin('#1f2a5c', '#3d4b8c', '#7a79ad')) + stars(r, 46) + C(252, 38, 58, glow('#fff2b8', 0.6)) + C(252, 38, 17, lin('#fffbe2', '#f4dc93')) + C(247, 33, 3.500, '#e9cf86', op(0.6)) + C(258, 43, 2.500, '#e9cf86', op(0.6)) +
      P('M0 130Q50 96 110 118T220 106T320 120V200H0Z', lin('#4a5796', '#3a4782')) + P('M0 146Q70 120 150 138T320 130V200H0Z', lin('#37497f', '#2b3a68')) + house(62, 146, 0.72, '#6a5f9c', '#8d8bb8', 1) + house(98, 147, 0.55, '#56618f', '#8d8bb8', 1) + pine(26, 150, 0.85) + pine(296, 150, 1) + P('M0 156Q100 142 200 152T320 148V200H0Z', lin('#3f6674', '#274656')) + Array.from({ length: 9 }, () => { const x = r() * 320, y = 120 + r() * 60; return C(x, y, 5, glow('#fff3a0', 0.7)) + C(x, y, 1.1, '#fffbd0'); }).join(''),
    lab: r => R(0, 0, 320, 200, lin('#e6edf6', '#cfdcea')) + R(0, 118, 320, 42, lin('#b9cade', '#a9bdd5')) + R(0, 116, 320, 3, '#ffffff', 0, op(0.8)) + pane(14, 26, 52, 58) + P('M14 84L66 84L150 200H70Z', '#fff8d8', op(0.28)) + R(250, 52, 64, 5, lin('#c89a6b', '#9a6d45'), 1) + [0, 1, 2, 3].map(i => at(259 + i * 15, 52, 0.8, flaskArt(['#7cc5b4', '#f0a765', '#a994d6', '#e58b93'][Math.floor(r() * 4)], Math.floor(r() * 3)))).join('') + R(250, 92, 64, 5, lin('#c89a6b', '#9a6d45'), 1) + books(254, 92, r, 7) +
      R(0, 158, 320, 42, lin('#d8c0a0', '#bb9a75')) + [20, 84, 148, 212, 276].map(x => ln('M' + x + ' 158L' + (x + (x - 160) * 0.35) + ' 200', '#a58561', 1)).join('') + R(0, 156, 320, 3.500, '#f4f7fb'),
    room: r => R(0, 0, 320, 200, lin('#f8e7cc', '#f0d2ab')) + Array.from({ length: 11 }, (_, i) => R(i * 32 + 4, 0, 12, 158, '#ffffff', 0, op(0.16))).join('') + pane(18, 26, 54, 56) + P('M8 18Q22 52 10 90L2 90V18ZM82 18Q68 52 80 90L90 90V18Z', lin('#ef9d86', '#d2735f')) + R(0, 15, 94, 4, '#8a5f3e', 2) + R(252, 34, 60, 122, lin('#b98557', '#8f5f3a'), 2) + [70, 110, 150].map(y => R(257, y - 31, 50, 33, '#6d4429', 1) + books(259, y, r, 5)).join('') + ln('M190 0V24', '#6b5a4a', 1.5) + C(190, 42, 46, glow('#fff0b0', 0.7)) + P('M176 36Q178 22 190 22T204 36Z', lin('#f3b65b', '#d98a3d')) +
      R(0, 156, 320, 44, lin('#c8935f', '#a06a40')) + [168, 181].map(y => ln('M0 ' + y + 'H320', '#8f5c36', 1, op(0.6))).join('') + ln('M60 157V168M150 168V181M240 157V168M90 181V200M210 181V200M300 168V181', '#8f5c36', 1, op(0.6)) + E(170, 184, 108, 13, '#d9705a', op(0.55)) + E(170, 184, 94, 9.500, 'none', ' stroke="#ffe3c4" stroke-width="2"' + op(0.8)) + R(0, 153, 320, 4, '#fff6e8'),
    sea: r => R(0, 0, 320, 200, lin('#86d0ee', '#c9ecf5', '#fdf0cf')) + C(232, 40, 60, glow('#fff3b0')) + C(232, 40, 13, '#fff8d8') + cloud(74, 40, 0.85) + cloud(288, 58, 0.5, 0.9) + P('M236 96Q256 76 274 84T312 96Z', '#8fc3a8') + R(0, 95, 320, 75, lin('#57b5d8', '#2f86bb', '#7fd3dd')) + Array.from({ length: 16 }, () => { const y = 99 + r() * 48, w = 4 + (y - 95) * 0.28, x = r() * 320; return ln('M' + f1(x) + ' ' + f1(y) + 'q' + f1(w / 2) + ' -2.5 ' + f1(w) + ' 0', '#ffffff', 1.4, op(0.55)); }).join('') + [0, 1, 2, 3, 4].map(i => E(232, 101 + i * 7, 15 - i * 1.5, 1.2, '#fff8d8', op(0.75))).join('') +
      P('M0 154Q60 140 130 150T250 148T320 142V200H0Z', '#ffffff', op(0.85)) + P('M0 159Q60 146 130 155T250 153T320 148V200H0Z', lin('#f9e7bb', '#e6c485')) + Array.from({ length: 16 }, () => C(r() * 320, 166 + r() * 32, 0.9, '#c79f5d', op(0.7))).join('') + at(292, 184, 0.36, A.glyphAt('🐚', 0, 0, 44)) + at(146, 190, 0.5, P('M0 -9L2.600 -3L9 -2.500L4 1.800L5.600 8L0 4.700L-5.600 8L-4 1.800L-9 -2.500L-2.600 -3Z', '#f08a6a')),
    space: r => R(0, 0, 320, 200, lin('#171b42', '#2c2a66', '#54408a')) + E(90, 60, 130, 60, glow('#7d5bd0', 0.55)) + E(250, 110, 120, 50, glow('#d565a5', 0.4)) + stars(r, 70, 165) + g('translate(276 44) rotate(-18)', C(0, 0, 20, lin('#ffd9a0', '#e39a63', '#a85a62')) + ln('M-18 -6Q0 1 18 -7M-19 4Q0 11 19 2', '#fff0cf', 2, op(0.5)) + ln('M-19 4C-40 12 -34 16 0 9S42 -10 19 -6', '#f4d9b4', 3.500, op(0.9))) + C(36, 30, 7, lin('#9fd8e6', '#4a7fb5')) +
      P('M0 166Q80 146 170 156T320 150V200H0Z', lin('#b9b4d6', '#77709f')) + [[60, 182, 15], [210, 176, 20], [290, 188, 12], [140, 192, 9]].map(([x, y, w]) => E(x, y, w, w * 0.3, '#6a6392') + E(x, y + 1.4, w * 0.86, w * 0.22, '#8a83b0')).join(''),
    land: r => R(0, 0, 320, 200, lin('#ffd9a0', '#ffecc8', '#fff6e2')) + C(70, 42, 60, glow('#fff6cc')) + C(70, 42, 15, '#fffbe6') + P('M176 128L186 74Q190 66 202 68L250 66Q262 62 268 70L282 88L320 84V130Z', lin('#e09a6c', '#c0704f')) + P('M181 100L274 96L281 88L320 84V96L276 104L180 108ZM178 118L320 110V120L177 127Z', '#f0bd8d', op(0.75)) + P('M0 128L8 96L40 92L54 128Z', lin('#dd9a70', '#c37a58')) + P('M4 112L48 110L51 118L3 120Z', '#f0bd8d', op(0.7)) +
      P('M0 126Q80 112 160 124T320 120V200H0Z', lin('#f0c68c', '#dca466')) + P('M0 150Q100 136 200 148T320 144V200H0Z', lin('#f4d29a', '#d79e60')) + at(296, 158, 1, ln('M0 0V-32M0 -10H-10V-20M0 -14H9V-25', '#4f8a5b', 6.5) + ln('M-1 -2V-31', '#8cc48d', 1.3)) + Array.from({ length: 7 }, () => { const x = r() * 320, y = 162 + r() * 32, w = 2 + r() * 4; return E(x, y, w, w * 0.55, '#a8744a', op(0.7)) + E(x - w * 0.2, y - w * 0.2, w * 0.5, w * 0.2, '#ffffff', op(0.3)); }).join(''),
    snow: r => R(0, 0, 320, 200, lin('#a9d3ec', '#d8ecf7', '#f6fbff')) + P('M96 130L158 50L186 84L214 58L286 130Z', lin('#7f9fc6', '#b4cbe2')) + P('M158 50L134 81L146 78L156 88L166 76L180 84L186 84ZM214 58L198 74L210 73L216 82L226 76L236 80Z', '#ffffff') + P('M0 130L44 78L92 130Z', lin('#91aed0', '#bfd3e7')) + P('M44 78L28 97L38 95L46 102L54 94L62 97Z', '#ffffff') +
      P('M0 132Q80 114 170 128T320 124V200H0Z', lin('#ffffff', '#d7e6f4')) + pine(24, 148, 1, 1) + pine(56, 142, 0.65, 1) + pine(300, 148, 1.1, 1) + pine(266, 142, 0.7, 1) + P('M0 154Q100 140 210 152T320 148V200H0Z', lin('#ffffff', '#cbdff0')) + Array.from({ length: 26 }, () => C(r() * 320, r() * 190, 0.9 + r() * 1.7, '#ffffff', op(0.9))).join(''),
    body: r => R(0, 0, 320, 200, lin('#ffd5d6', '#f6a9ad', '#dd7f8b')) + E(160, 70, 170, 90, glow('#fff0e6', 0.8)) + [['M-10 44Q70 12 150 40T330 26', 19], ['M-10 118Q50 96 92 120', 13], ['M330 108Q280 88 236 112', 13]].map(([d, w]) => ln(d, '#c95f70', w + 3, op(0.5)) + ln(d, '#ec8f99', w) + ln(d, '#ffc2c2', w * 0.3, op(0.7) + ' transform="translate(0 ' + -w * 0.2 + ')"')).join('') + [[40, 30], [96, 27], [214, 37], [282, 31]].map(([x, y]) => g('translate(' + x + ' ' + y + ') rotate(' + f1(r() * 60 - 30) + ')', E(0, 0, 8, 5, lin('#e8636b', '#b33c4b')) + E(0, 0, 4, 2, '#a83443', op(0.6)))).join('') +
      P('M0 158' + Array.from({ length: 11 }, () => 'q7.3 -13 14.500 0q7.300 9 14.500 0').join('') + 'V200H0Z', lin('#f7a8a8', '#c9606f')) + Array.from({ length: 12 }, () => C(r() * 320, 60 + r() * 90, 1.4 + r() * 3, '#ffffff', op(0.35))).join('')
  };
  BG.old = BG.room; SKY.old = SKY.room;
  const dark = bg => bg === 'night' || bg === 'space', inside = bg => bg === 'lab' || bg === 'room' || bg === 'old';
  /* 칸마다 카메라를 조금 옮겨 같은 배경도 다르게 보임. 하늘색이 말풍선 뒤와 이어지도록 위쪽은 잘리지 않게 */
  const CAM = ['', 'translate(320 0) scale(-1 1)', 'translate(-36 -36) scale(1.18)', 'translate(340 -30) scale(-1.16 1.16)'];
  const back = (bg, seed, i = 0) => { if (!BG[bg]) throw new Error('no bg ' + bg); return g(CAM[i % 4] || 'scale(1)', BG[bg](rand(seed + bg))); };

  /* ---------- 등장인물 ---------- */
  const sit = (svg, x, y, h, w0, h0) => svg.replace(/<svg [^>]*?viewBox="([^"]+)"[^>]*>/, (_, v) => '<svg x="' + f1(x - h * w0 / h0 / 2) + '" y="' + f1(y - h) + '" width="' + f1(h * w0 / h0) + '" height="' + f1(h) + '" viewBox="' + v + '" overflow="visible" style="overflow:visible">');
  const helmet = (x, y, h) => C(x, y - h * 0.57, h * 0.5, '#bfe6ff', op(0.1)) + C(x, y - h * 0.57, h * 0.5, 'none', edge('#e6f6ff', 2.4)) + ln('M' + f1(x - h * 0.38) + ' ' + f1(y - h * 0.7) + 'Q' + f1(x - h * 0.3) + ' ' + f1(y - h * 0.94) + ' ' + f1(x - h * 0.08) + ' ' + f1(y - h * 0.98), '#ffffff', 3.5, op(0.85));
  const who = (kind, x, y, h, bg, mood, av) => shadow(x, y - h * 0.02, h * 0.36, h * 0.07, 0.26) + (kind === 'me' ? sit(shade(A.avatar(av, 'who', mood, mood !== 'sad')), x, y, h, 120, 124) : sit(shade(A.mascot(mood, 'who')), x, y, h, 120, 130)) + (bg === 'space' ? helmet(x, y, h) : '');
  /* 머리 위 느낌표 */
  const mark = (s, x, y, z = 30) => '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + z + '" font-weight="900" text-anchor="middle" fill="#f07b3a" stroke="#ffffff" stroke-width="5" paint-order="stroke" stroke-linejoin="round" transform="rotate(10 ' + f1(x) + ' ' + f1(y) + ')">' + s + '</text>';
  const sweat = (x, y) => P('M' + f1(x) + ' ' + f1(y) + 'q7 9 3.500 13q-3.500 3.500 -7 0q-3.500 -4 3.500 -13Z', lin('#dff4ff', '#6dbbe6'), edge('#3f86b5', 1.2)), twinkle = (x, y, k = 1) => at(x, y, k, P('M0 -9Q1.200 -1.200 9 0Q1.200 1.200 0 9Q-1.200 1.200 -9 0Q-1.200 -1.200 0 -9Z', '#ffd84d', edge('#ffffff', 1)));

  /* ---------- 소품 ---------- */
  const EMO = /^[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}]/u, parts = A.glyphParts, isPic = v => v[0] === '[' || parts(v).every(c => EMO.test(c) && A.glyph(c)), hasPic = v => v[0] === '[' || parts(v).some(c => EMO.test(c));
  const OPS = /^[→←↑↓=+×÷?!<>⇄↔✓✗·…−–—&~≈∝:]$/, isOp = v => OPS.test(v), pics = v => v[0] === '[' ? 1 : parts(v).filter(c => EMO.test(c)).length;
  const pic = (v, x, y, z) => { const n = v.slice(1, -1); if (v[0] === '[' && !S.SP[n]) throw new Error('no sprite ' + v); return shade(fine(v[0] === '[' ? at(x, y, (z / 44).toFixed(3), A.calm(S.SP[n]())) : A.glyphAt(v, x, y, z))); };
  const math = (v, x, y, z, c) => [...v].length === 1 ? '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z) + '" font-weight="700" text-anchor="middle" fill="' + c + '">' + v.replace(/&/, '&amp;').replace(/</, '&lt;') + '</text>' : g('translate(' + f1(x - 180) + ' 0)', X.t(180, y, /F_\w$/.test(v) ? v : v.replace(/_/g, ' '), z, c));
  /* 손으로 그은 듯한 화살표와 기호 */
  const ARROW = { '→': 0, '↓': 90, '←': 180, '↑': 270 };
  const sign = (v, x, y, z, c, halo) => {
    const pen = (d, t = '') => g('translate(' + f1(x) + ' ' + f1(y) + ') scale(' + f1(z / 26) + ')' + t, (halo ? ln(d, halo, 9) : '') + ln(d, c, 4.4));
    if (v in ARROW) return pen('M-11 1Q-1 -3 10 0M4 -7L11 0L4 7', ' rotate(' + ARROW[v] + ')');
    if (v === '↔' || v === '⇄') return v === '↔' ? pen('M-11 0H11M-5 -6L-11 0L-5 6M5 -6L11 0L5 6') : pen('M-10 -5H10L4 -10M10 5H-10L-4 10');
    if (v === '=') return pen('M-8 -4H8M-8 4H8'); if (v === '+') return pen('M-8 0H8M0 -8V8'); if (v === '−' || v === '–' || v === '—') return pen('M-8 0H8'); if (v === '×') return pen('M-6 -6L6 6M6 -6L-6 6');
    if (v === '✓') return pen('M-9 1L-3 8L10 -9');
    return '<text x="' + f1(x) + '" y="' + f1(y + z * 0.36) + '" font-size="' + f1(z * 1.05) + '" font-weight="900" text-anchor="middle" fill="' + c + '"' + (halo ? ' stroke="' + halo + '" stroke-width="5" paint-order="stroke"' : '') + '>' + v.replace(/&/, '&amp;').replace(/</, '&lt;') + '</text>';
  };
  const wide = v => isOp(v) ? 26 : hasPic(v) ? Math.max(48, parts(v[0] === '[' ? '⚪' : v).reduce((m, c) => m + (EMO.test(c) ? 44 : 20), 4)) : X.wide(v, 27) + 8;
  /* 판에 쓰기: 줄마다 가운데에 맞춤 */
  const write = (rows, x, y, w, h, ink, opc, night) => { const rh = h / rows.length; return rows.map((r, i) => {
    const T = r.reduce((m, v) => m + wide(v), 0), z = Math.min(1.55, w / T, rh / 50), cy = y + rh * (i + 0.5); let q = x + w / 2 - T * z / 2;
    return r.map(v => { const W = wide(v) * z, cx = q + W / 2; q += W; if (isOp(v)) return sign(v, cx, cy, 24 * Math.max(z, 0.62), opc);
      if (isPic(v)) return (night ? C(cx, cy, 26 * z, '#cfe3ff', op(0.42)) : '') + pic(v, cx, cy, 44 * z * (pics(v) > 1 ? 1.15 : 1));
      if (hasPic(v) && v[0] !== '[') { const L = parts(v), wd = L.map(c => EMO.test(c) ? 44 : 20), s = wd.reduce((a, b) => a + b, 0); let p = cx - s * z / 2; return L.map((c, k) => { const m = p + wd[k] * z / 2; p += wd[k] * z; return EMO.test(c) ? pic(c, m, cy, 42 * z) : isOp(c) ? sign(c, m, cy, 20 * z, opc) : math(c, m, cy + 9 * z, 26 * z, ink); }).join(''); }
      return math(v, cx, cy + 9 * z, 27 * z, ink); }).join(''); }).join(''); };
  /* 글과 식을 적는 판. 곳마다 모양이 다름 */
  const board = (bg, rows, x, w, chalk) => { const y = 18, h = 122, cx = x + w / 2;
    if (bg === 'space' || bg === 'night') return P('M' + f1(cx - 26) + ' 168L' + f1(x + 14) + ' ' + (y + h) + 'H' + f1(x + w - 14) + 'L' + f1(cx + 26) + ' 168Z', '#7fe3ff', op(0.16)) + E(cx, 169, 28, 5, '#3d4a86', edge('#8fe6ff', 1.6)) + R(x, y, w, h, '#101a45', 10, edge('#7fe3ff', 2.2) + ' fill-opacity=".95"') + R(x + 4, y + 4, w - 8, h - 8, 'none', 7, edge('#7fe3ff', 0.8) + op(0.5)) + write(rows, x + 12, y + 9, w - 24, h - 18, '#ffffff', '#ffd76a', 1);
    if (bg === 'body') return R(x, y, w, h, '#ffffff', 34, op(0.86)) + R(x, y, w, h, 'none', 34, edge('#ffffff', 3)) + ln('M' + f1(x + 12) + ' ' + (y + 36) + 'Q' + f1(x + 14) + ' ' + (y + 12) + ' ' + f1(x + 38) + ' ' + (y + 9), '#ffffff', 5) + write(rows, x + 14, y + 9, w - 28, h - 18, INK, '#d9553f');
    if (inside(bg)) return R(x + 3, y + 5, w, h, '#1d2450', 5, op(0.16)) + (chalk ? R(x, y, w, h, lin('#c08a58', '#8f5f3a'), 5, edge('#6b452a', 1.4)) + R(x + 6, y + 6, w - 12, h - 12, lin('#3f7467', '#2c5850'), 2) + P('M' + f1(x + 6) + ' ' + (y + h - 30) + 'L' + f1(x + w * 0.6) + ' ' + (y + 6) + 'H' + f1(x + w * 0.85) + 'L' + f1(x + w * 0.2) + ' ' + (y + h - 6) + 'H' + f1(x + 6) + 'Z', '#ffffff', op(0.05)) : R(x, y, w, h, lin('#dfe5ee', '#aab6c8'), 6, edge('#7d8ba3', 1.4)) + R(x + 5, y + 5, w - 10, h - 10, lin('#ffffff', '#f3f7fc'), 3)) +
      R(x + w * 0.3, y + h - 3, w * 0.4, 6, chalk ? '#a87346' : '#c3ccda', 2, edge(chalk ? '#6b452a' : '#7d8ba3', 1.2)) + R(x + w * 0.38, y + h - 6, 13, 3.5, chalk ? '#ffffff' : '#d9553f', 1.5) + R(x + w * 0.52, y + h - 6, 11, 3.5, chalk ? '#ffd76a' : '#3f6fa8', 1.5) + write(rows, x + 12, y + 9, w - 24, h - 20, chalk ? '#ffffff' : INK, chalk ? '#ffd76a' : '#e0693a');
    return shadow(cx, 184, w * 0.42, 6) + ln('M' + f1(x + 26) + ' ' + (y + h) + 'L' + f1(x + 12) + ' 184M' + f1(x + w - 26) + ' ' + (y + h) + 'L' + f1(x + w - 12) + ' 184', '#7a5136', 6.5) + ln('M' + f1(x + 26) + ' ' + (y + h) + 'L' + f1(x + 12) + ' 184M' + f1(x + w - 26) + ' ' + (y + h) + 'L' + f1(x + w - 12) + ' 184', '#b98557', 3.8) + R(x, y, w, h, lin('#d3a06c', '#a8744a'), 5, edge('#7a5136', 1.5)) + R(x + 6, y + 6, w - 12, h - 12, lin('#fffdf4', '#f8efd9'), 2) + write(rows, x + 12, y + 9, w - 24, h - 20, INK, '#e0693a'); };
  /* 바닥이나 책상에 물건 놓기 */
  const AIR = new Set([...'☀🌞🌙⭐🌟✨🌧🌨☁🐦🦅✈🎈🌈⚡💡❄🦋🐝🪁🚁🛰🌍🪐💥💬💭🌤🌫💨🔊❤💔🌕🌑🌀🌬〰🔆🌦🌪☄🌌🌠💧💦🫧🔴🔵🟡🟢🟣🟤⚪⚫🎵👀👁🧠🫀🫁🩸🔍🧬🦠👾🪶🍃❗❌⭕✅💤🎯⚛']);
  const clean = v => v.replace(/\ufe0f/g, ''), air = v => v[0] === '[' || AIR.has(clean(parts(v)[0]));
  const stageSet = (bg, row, x, w) => { const table = inside(bg), base = table ? 146 : 176, out = [], n = row.length, size = row.map(v => isOp(v) ? 26 : 62 * Math.max(1, pics(v) * (pics(v) < 3 ? 0.72 : 0.58)));
    /* 같은 물건이 이어지면 조금 겹쳐 놓음 */
    row.forEach((v, i) => { if (i && v === row[i - 1] && !isOp(v)) size[i] *= 0.72; });
    const T = size.reduce((a, b) => a + b, 0), z = Math.min(1.42, (w - 8) / T); let q = x + w / 2 - T * z / 2; const big = 60 * z;
    if (table) out.push(shadow(x + w / 2, 196, w * 0.48, 7, 0.22) + R(x + 12, 152, 9, 44, lin('#b07c4f', '#7d5233')) + R(x + w - 21, 152, 9, 44, lin('#b07c4f', '#7d5233')) + P('M' + f1(x + 10) + ' 136H' + f1(x + w - 10) + 'L' + f1(x + w) + ' 153H' + f1(x) + 'Z', lin('#e4b585', '#cf9a67')) + R(x, 153, w, 8, lin('#b98557', '#94633c'), 2));
    row.forEach((v, i) => { const W = size[i] * z, cx = q + W / 2; q += W; if (isOp(v)) return out.push(sign(v, cx, base - big * 0.5, 27 * Math.max(0.8, Math.min(z, 1.15)), '#f07b3a', '#ffffff'));
      const up = air(v), k = big, dy = (i % 2 ? 5 : -2) * (n > 1 ? 1 : 0), cy = up ? base - big * 0.66 - (i % 2 ? 10 : 3) : base + dy - big * 0.42;
      out.push((up ? (dark(bg) ? C(cx, cy, big * 0.62, glow('#ffffff', 0.5)) : shadow(cx, base + 2, big * 0.24, big * 0.05, 0.14)) : shadow(cx, base + dy + 1, big * 0.42, big * 0.09, 0.28) + (dark(bg) ? C(cx, cy, big * 0.62, glow('#ffffff', 0.35)) : '')) + (up ? '<g class="bob" style="animation-delay:' + (-0.5 * i).toFixed(1) + 's">' + pic(v, cx, cy, k) + '</g>' : pic(v, cx, cy, k))); });
    return out.join(''); };

  /* ---------- 표정 ---------- */
  const FEEL = { '😵': 'sad', '😱': 'wow', '😮': 'wow', '😲': 'wow', '😖': 'sad', '😢': 'sad', '😰': 'sad', '😨': 'wow', '😣': 'sad', '😠': 'sad', '😤': 'hmm', '🤔': 'hmm', '😍': 'glad', '😆': 'glad', '😎': 'glad', '🙄': 'hmm' };
  const svg = (w, h, cls, s) => '<svg viewBox="0 0 ' + w + ' ' + h + '" class="' + cls + '" aria-hidden="true">' + s + '</svg>';

  /* ---------- 따로 그린 장면 ---------- */
  const mini = (av, mood, x, y, h) => who('me', x, y, h, 'day', mood, av), coon = (mood, x, y, h) => who('teacher', x, y, h, 'day', mood);
  const tag = (s, x, y, fill = '#ffffff', z = 15) => { const w = s.length * z * 0.58 + 16; return R(x - w / 2 + 1, y - z * 0.72 + 2, w, z * 1.5, '#1d2450', z * 0.75, op(0.18)) + R(x - w / 2, y - z * 0.75, w, z * 1.5, fill, z * 0.75, edge(INK, 1.6)) + '<text x="' + f1(x) + '" y="' + f1(y + z * 0.36) + '" font-size="' + z + '" font-weight="800" text-anchor="middle" fill="' + INK + '">' + s + '</text>'; };
  const head = (x, y, a, c, k = 1) => g('translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + f1(a) + ') scale(' + k + ')', P('M0 0L-15 -8.500L-11 0L-15 8.500Z', c, edge('#ffffff', 1.6)));
  /* 위에서 비스듬히 본 동네. 집 (70,160), 모퉁이 (190,160), 깃발 (190,40): 가로 3 km 가 세로 4 km 보다 짧게 보이도록 90 : 120 */
  const HX = 92, HY = 166, KX = 182, FY = 46;
  const block = (x, y, w, h, c) => R(x, y + 2.5, w, h, mix(c, '#2c3a55', 0.35), 6) + R(x, y, w, h, c, 6);
  const top = (x, y, k, c = '#5fa565') => E(x + 2 * k, y + 4 * k, 10 * k, 6 * k, '#1d2450', op(0.18)) + C(x, y - 3 * k, 9 * k, lin(mix(c, '#fff3b0', 0.35), mix(c, '#1d3b55', 0.22))) + C(x - 3 * k, y - 6 * k, 2.6 * k, '#ffffff', op(0.25));
  const town = () => R(0, 0, 320, 200, lin('#a9d98c', '#86c279')) + P('M-10 30Q40 44 62 92T18 210H-10Z', lin('#8ad3ea', '#5aaed4')) + ln('M-6 30Q40 44 62 92T20 206', '#e9f8ff', 2.5, op(0.8)) +
    [['M78 166H330', 21], ['M182 210V-90', 21], ['M78 102H330', 11], ['M258 210V-90', 11]].map(([d, w]) => ln(d, '#9fa9ba', w + 3) + ln(d, '#dfe4ec', w)).join('') +
    block(204, 114, 42, 38, '#c5e6a8') + block(204, 14, 42, 76, '#c5e6a8') + block(272, 114, 44, 38, '#f3dfb4') + block(272, 14, 44, 76, '#c5e6a8') + block(98, 114, 68, 38, '#c5e6a8') + block(98, 14, 68, 76, '#b7dd9a') +
    top(112, 30, 1) + top(130, 24, 0.8, '#77b35c') + top(150, 76, 1.1) + top(112, 78, 0.8, '#77b35c') + top(114, 128, 0.9) + top(150, 138, 0.9, '#77b35c') + house(225, 78, 0.62, '#5b8fc2') + top(212, 30, 0.8) + top(236, 34, 1, '#77b35c') + house(226, 146, 0.56, '#e0a34a') + house(294, 146, 0.6, '#8b75b5') + top(286, 34, 1.1) + top(306, 52, 0.9, '#77b35c') + house(294, 86, 0.5, '#d9705a') + house(HX - 14, HY + 4, 0.86, '#d9574a');
  const compass = (x, y) => C(x, y + 1.5, 17, '#1d2450', op(0.18)) + C(x, y, 17, '#ffffff', edge(INK, 1.6)) + P('M' + x + ' ' + (y - 10) + 'L' + (x + 4) + ' ' + y + 'H' + (x - 4) + 'Z', '#d9574a') + P('M' + x + ' ' + (y + 11) + 'L' + (x + 4) + ' ' + y + 'H' + (x - 4) + 'Z', '#aab6c8') + '<text x="' + x + '" y="' + (y - 20) + '" font-size="11" font-weight="900" text-anchor="middle" fill="' + INK + '" stroke="#fff" stroke-width="3" paint-order="stroke">N</text>';
  const flag = (x, y) => shadow(x, y, 9, 3) + ln('M' + x + ' ' + y + 'V' + (y - 34), '#7a5136', 3) + P('M' + x + ' ' + (y - 34) + 'Q' + (x + 10) + ' ' + (y - 39) + ' ' + (x + 22) + ' ' + (y - 32) + 'Q' + (x + 12) + ' ' + (y - 27) + ' ' + x + ' ' + (y - 20) + 'Z', lin('#ff8a6b', '#d9483f'), edge(INK, 1.4));
  const walked = (v = 1) => '<g opacity="' + v + '">' + ln('M' + HX + ' ' + HY + 'H' + KX + 'V' + (FY + 10), '#ffffff', 8) + ln('M' + HX + ' ' + HY + 'H' + KX + 'V' + (FY + 10), '#f07b3a', 4.5, ' stroke-dasharray="1 8"') + '</g>';
  const DEG = -Math.atan2(HY - FY, KX - HX) * 180 / Math.PI;
  const SETS = {
    vec1: o => ['#a9d98c', town() + walked() + head(KX - 24, HY, 0, '#f07b3a', 0.9) + head(KX, FY + 66, -90, '#f07b3a', 0.9) + tag('3 km', 134, HY + 17) + tag('4 km', KX + 34, 102) + compass(298, 42) + mini(o.av, 'hmm', KX, FY + 30, 62) + mark('?', KX + 42, FY - 6, 32)],
    vec2: o => ['#a9d98c', town() + walked(0.55) + flag(KX, FY + 4) + ln('M' + HX + ' ' + HY + 'L' + (KX - 4) + ' ' + (FY + 5), '#ffffff', 7) + ln('M' + HX + ' ' + HY + 'L' + (KX - 4) + ' ' + (FY + 5), '#2f78c4', 4, ' stroke-dasharray="9 7"') +
      E(150, 122, 17, 5, '#1d2450', op(0.16)) + '<g class="bob">' + pic('🐦', 128, 92, 58) + '</g>' + ln('M94 112q-7 5 -9 11M103 119q-6 5 -8 10', '#ffffff', 2.6) + tag('3 km', 142, HY + 17) + tag('4 km', KX + 30, 78) + coon('point', 272, 198, 104)],
    vec3: o => { const u = 21, x = 188, y = 128;
      return [SKY.lab, back('lab', 'vec3', 0) + R(109, 15, 204, 143, '#1d2450', 5, op(0.16)) + R(106, 10, 204, 143, lin('#dfe5ee', '#aab6c8'), 6, edge('#7d8ba3', 1.4)) + R(111, 15, 194, 133, lin('#ffffff', '#f3f7fc'), 3) +
        P('M' + x + ' ' + y + 'h' + 3 * u + 'v' + -4 * u + 'Z', lin('#ffe9ae', '#ffd27a'), edge(INK, 2.6)) + ln('M' + (x + 3 * u - 9) + ' ' + y + 'v-9h9', INK, 1.8) + ln('M' + x + ' ' + y + 'l' + 3 * u + ' ' + -4 * u, '#2f78c4', 5) + tag('3 km', x + 1.5 * u, y + 11, '#ffe3d0', 12) + tag('4 km', x + 3 * u + 30, y - 2 * u, '#ffe3d0', 12) + tag('5 km', x + 1.5 * u - 24, y - 2 * u - 11, '#d7e9fb', 13) +
        math('3²+4²=5²', 166, 40, 19, INK) + who('me', 54, 200, 124, 'lab', 'glad', o.av) + twinkle(104, 78, 0.9) + twinkle(14, 88, 0.7)]; },
    vec4: o => ['#a9d98c', town() + walked(0.5) + flag(KX, FY + 4) + P('M' + HX + ' ' + HY + 'h34A34 34 0 0 0 ' + f1(HX + 34 * Math.cos(DEG * Math.PI / 180)) + ' ' + f1(HY + 34 * Math.sin(DEG * Math.PI / 180)) + 'Z', '#ffd84d', op(0.75) + edge('#ffffff', 1.5)) + ln('M' + HX + ' ' + HY + 'L' + (KX - 10) + ' ' + (FY + 19), '#ffffff', 12) + ln('M' + HX + ' ' + HY + 'L' + (KX - 10) + ' ' + (FY + 19), '#d9483f', 7) + head(KX - 1, FY + 6, DEG, '#d9483f', 1.6) +
      tag('53°', HX + 50, HY - 15, '#fff3b8', 13) + tag('5 km', 112, 92, '#ffffff', 19) + compass(34, 42) + coon('cheer', 280, 198, 96) + mini(o.av, 'glad', 220, 198, 76) + twinkle(238, 92) + twinkle(196, 122, 0.7)]
  };

  /* 한 칸 */
  const panel = (s, o) => {
    let bg = o.bg, m = /^:(\w+) /.exec(s); if (m) { bg = m[1]; s = s.slice(m[0].length); }
    if (!BG[bg]) throw new Error('no bg ' + bg);
    const set = /^@(\w+)/.exec(s), i = o.i || 0, av = o.av || 0; if (set) { if (!SETS[set[1]]) throw new Error('no scene ' + s); const [sky, b] = SETS[set[1]]({ av }); return { sky, dark: false, svg: svg(320, 200, 'panel', b) }; }
    const teacher = i % 2 === 1, text = o.text || ''; let rows = s.split(' / ').map(r => r.trim().split(/\s+/)), mood = '', ask = false;
    /* 물음표와 표정은 글자로 늘어놓지 않고 인물이 연기함 */
    if (!teacher) { const all = rows.flat(), Q = all.filter(v => clean(v) === '❓'), F = all.filter(v => FEEL[v]), rest = all.length - Q.length - F.length, last = rows[rows.length - 1];
      if (Q.length === 1 && rest > 0 && clean(last[last.length - 1]) === '❓' && !(last.length > 1 && isOp(last[last.length - 2]))) { last.pop(); ask = true; }
      if (F.length === 1 && rest > 0) { const r = rows.find(q => q.includes(F[0])), k = r.indexOf(F[0]); if (rows.length === 1 && k === r.length - 1 && !(k && isOp(r[k - 1]))) { r.pop(); mood = FEEL[F[0]]; } }
      rows = rows.filter(r => r.length); }
    if (!mood) mood = teacher ? (o.last ? 'cheer' : 'point') : ask || /\?\s*$/.test(text) ? (i ? 'hmm' : 'wow') : /!/.test(text) ? 'glad' : '';
    const flat = rows.flat(), words = flat.some(v => !isOp(v) && !isPic(v)), ops = flat.filter(isOp).length, onBoard = rows.length > 1 || words || ops > 2 || flat.length > 6 || (flat.some(v => v[0] === '[') && bg !== 'body' && bg !== 'space');
    const pair = o.last && teacher && rows.length === 1 && flat.reduce((a, v) => a + wide(v), 0) < 160, close = i === 2 && !onBoard, H = close ? 132 : pair ? 96 : 108, feet = close ? 214 : 195, px = teacher ? 320 - H * 0.44 : H * 0.44 + 2;
    const x0 = teacher ? (pair ? 68 : 10) : H * 0.92 + 6, x1 = teacher ? 320 - H * 0.9 - (mood === 'point' ? 14 : 4) : 310;
    const chalk = !flat.some(hasPic), body = onBoard ? board(bg, rows, x0, x1 - x0, chalk) : stageSet(bg, flat, x0, x1 - x0);
    return { sky: SKY[bg], dark: dark(bg), svg: svg(320, 200, 'panel', back(bg, s, i) + body + (pair ? who('me', 34, 196, 72, bg, 'glad', av) : '') + who(teacher ? 'teacher' : 'me', px, feet, H, bg, mood, av) +
      (teacher ? (mood === 'cheer' ? twinkle(px - H * 0.5, feet - H * 0.95, 0.8) : '') : (ask ? mark('?', px + H * 0.44, feet - H * 0.9) : '') + (mood === 'sad' ? sweat(px + H * 0.4, feet - H * 0.72) : '') + (mood === 'glad' ? twinkle(px + H * 0.47, feet - H * 0.82, 0.8) : ''))) };
  };
  /* 문제 옆 장면의 배경: 가운데 띠만 잘라 씀 */
  const wideBack = (bg, seed, w, h) => '<svg x="0" y="0" width="' + w + '" height="' + h + '" viewBox="0 ' + f1(186 - 320 * h / w) + ' 320 ' + f1(320 * h / w) + '">' + back(bg, seed) + '</svg>';
  MS.comic = { panel, shade, fine, lin, wideBack, SETS, BG, SKY, INK, kit: { put, glow, lit, mix, f1, P, ln, C, E, R, g, at, op, edge, shadow, rand, cloud, tree, pine, house, tuft, bloom, books, flaskArt, pane, back, who, mark, sweat, twinkle, pic, math, sign, svg, dark, isPic }, defs: () => [...defs.values()].join('') };
})(typeof window !== 'undefined' ? window : globalThis);
