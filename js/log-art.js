/* '내 기록' 화면의 그림: 모험 길, 꽃밭, 발자국 도장, 메달, 트로피. 글자는 화면(app.js)에서 붙임 */
(function (G) {
  const MS = G.MS, { C, svg, rect, circ, path, star } = MS.art, mascot = (...a) => MS.art.mascot(...a), avatar = (...a) => MS.art.avatar(...a), K = C.ink, LG = MS.logArt = {};
  const S = (w = 3) => ({ stroke: K, 'stroke-width': w }), el = (x, y, rx, ry, f, more = '') => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" ' + more + '/>';
  const put = (s, x, y, w, h) => s.replace('<svg ', '<svg x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w + '" height="' + h + '" ');
  const g = (x, y, k, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + s + '</g>';

  /* 작은 표지 그림 (0,0 이 가운데, 반지름 약 22) */
  const E = {
    sprout: path('M0 20V-2', '#2f9e6b', 'none', 5) + path('M0 2Q-4 -16 -21 -14Q-19 3 0 2Z', K, '#7ddc9b', 2.5) + path('M0 -3Q3 -21 20 -19Q19 -3 0 -3Z', K, C.green, 2.5) + path('M-15 21Q0 11 15 21Z', K, '#b97a4b', 2.5),
    pencil: '<g transform="rotate(40)">' + rect(-7, -22, 14, 9, C.pink, 3, S(2.5)) + rect(-7, -15, 14, 25, C.yellow, 0, S(2.5)) + path('M-7 10H7L0 24Z', K, '#ffe9c9', 2.5) + path('M-2.6 19H2.6L0 24Z', K, K, 1) + path('M0 -14V9', '#e5a100', 'none', 2) + '</g>',
    rocket: '<g transform="rotate(35)">' + path('M-6 14Q0 31 6 14Z', K, C.orange, 2.5) + path('M-9 3L-18 16L-8 13ZM9 3L18 16L8 13Z', K, C.red, 2.5) + path('M0 -25Q15 -9 9 14H-9Q-15 -9 0 -25Z', K, C.white, 2.5) + path('M0 -25Q8 -17 10 -9H-10Q-8 -17 0 -25Z', K, C.red, 2.5) + circ(0, -1, 5, C.sky, S(2.5)) + '</g>',
    gem: path('M-13 -16H13L23 -4L0 21L-23 -4Z', K, '#7fd4ff', 2.5) + path('M-13 -16L-7 -4L0 21L7 -4L13 -16M-23 -4H23M-7 -4L0 -16L7 -4', K, 'none', 2) + path('M-15 -10L-18 -6', C.white, 'none', 3),
    flame: path('M0 -24Q3 -12 12 -5Q20 4 15 14Q10 23 0 23Q-10 23 -15 14Q-19 4 -10 -5Q-7 -2 -6 1Q-3 -9 0 -24Z', K, C.orange, 2.5) + path('M0 0Q9 8 6 15Q3 20 0 20Q-4 20 -7 15Q-9 9 0 0Z', 'none', C.yellow, 0),
    paper: '<g transform="rotate(-6)">' + rect(-16, -21, 32, 42, C.white, 4, S(2.5)) + path('M-9 -12H9M-9 -5H4', C.grey, 'none', 3) + path('M-9 8L-2 15L11 0', C.green, 'none', 5) + '</g>',
    star: star(0, 1, 24, C.yellow, { ...S(2.5), 'stroke-linejoin': 'round' }),
    crown: path('M-22 14L-24 -11L-11 0L0 -19L11 0L24 -11L22 14Z', K, C.yellow, 2.5) + circ(-24, -12, 3.5, C.pink, S(2)) + circ(24, -12, 3.5, C.pink, S(2)) + circ(0, -20, 3.5, C.blue, S(2)) + circ(0, 6, 4, C.red, S(2)),
    book: path('M0 -13Q-11 -21 -24 -16V14Q-11 9 0 17Q11 9 24 14V-16Q11 -21 0 -13Z', K, C.white, 2.5) + path('M0 -13V17M-18 -8Q-11 -10 -6 -6M-18 0Q-11 -2 -6 2M18 -8Q11 -10 6 -6M18 0Q11 -2 6 2', C.blue, 'none', 2.5),
    target: circ(-1, 1, 21, C.red, S(2.5)) + circ(-1, 1, 14, C.white) + circ(-1, 1, 7, C.red) + path('M-1 1L18 -18', K, 'none', 3) + path('M13 -20L15 -14L21 -13L25 -19L19 -20L18 -25Z', K, C.yellow, 2)
  };
  /* 제목 아이콘 */
  Object.assign(E, {
    cup: path('M-14 -14H-22Q-22 0 -10 2M14 -14H22Q22 0 10 2', K, 'none', 3) + path('M-15 -20H15V-6A15 15 0 0 1 -15 -6Z', K, C.yellow, 2.5) + path('M0 9V15', K, 'none', 5) + path('M-12 22L-9 14H9L12 22Z', K, '#b97a4b', 2.5) + star(0, -7, 7.5, C.white),
    palette: path('M2 -20C-14 -20 -24 -9 -23 3C-22 15 -11 21 -2 20C5 19 1 11 6 8C11 5 22 11 23 0C24 -12 14 -20 2 -20Z', K, '#ffe0cb', 2.5) + circ(-13, 1, 4, C.red) + circ(-9, -10, 4, C.yellow) + circ(3, -13, 4, C.green) + circ(14, -6, 4, C.blue),
    tulip: path('M0 22V-1', '#2f9e6b', 'none', 4) + path('M0 18Q-4 4 -18 3Q-16 16 0 18ZM0 18Q4 4 18 3Q16 16 0 18Z', K, '#7ddc9b', 2.5) + path('M-12 -18L-6 -12L0 -22L6 -12L12 -18V-9A12 11 0 0 1 -12 -9Z', K, C.pink, 2.5),
    paw: el(0, 9, 13, 11, '#a8683a') + el(-16, -3, 5.5, 7.5, '#a8683a') + el(16, -3, 5.5, 7.5, '#a8683a') + el(-6.5, -13, 5.5, 8, '#a8683a') + el(6.5, -13, 5.5, 8, '#a8683a') + el(0, 10, 7, 5.5, C.pink),
    medal: path('M-15 -23L-4 0L4 -3L-5 -23ZM15 -23L4 0L-4 -3L5 -23Z', K, C.blue, 2.5) + circ(0, 8, 13.5, C.yellow, S(2.5)) + star(0, 8, 8, C.white),
    map: path('M-23 -14L-8 -19L8 -14L23 -19V14L8 19L-8 14L-23 19Z', K, '#c9f2e1', 2.5) + path('M-8 -19V14M8 -14V19', K, 'none', 2) + path('M-18 10Q-12 0 -3 5T9 2', C.orange, 'none', 3, { 'stroke-dasharray': '1 6' }) + path('M13 5Q5 -4 7 -8A6.5 6.5 0 0 1 19 -8Q21 -4 13 5Z', K, C.red, 2) + circ(13, -7, 2.2, C.white)
  });
  const TONE = { cup: '#ffe5d3', palette: '#e3f6ff', tulip: '#d9f7e4', paw: '#ffe9d6', medal: '#ffe0ea', map: '#fff1c2', book: '#dcecff' };
  LG.ico = k => svg(56, 56, circ(28, 28, 28, TONE[k]) + g(28, 28, 0.88, E[k]), 'ico');
  /* 위쪽 메뉴 아이콘: 둥근 선 + 옅은 채움. 색은 메뉴 글자색(currentColor)을 따라감 */
  const NAV = {
    home: ['M4 10.6 12 4l8 6.6V18a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18Z', 'M9.5 20.5V16a2.5 2.5 0 0 1 5 0v4.5'],
    write: ['M4.5 19.5l1-4.6L15.8 4.6a2.1 2.1 0 0 1 3 0l.6.6a2.1 2.1 0 0 1 0 3L9.1 18.5Z', 'M13.6 6.8l3.6 3.6M13.5 20h6'],
    test: ['M7.5 3.5h6.2L19 8.8v9.2a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18V6a2.5 2.5 0 0 1 2.5-2.5Z', 'M13.5 3.8V7a2 2 0 0 0 2 2h3.2M8.8 14.6l2.2 2.2 4.2-4.4'],
    cards: ['M10.5 7.5h7A2.5 2.5 0 0 1 20 10v8a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 8 18v-8a2.5 2.5 0 0 1 2.5-2.5Z', 'M4.9 16.2 4 7.6a2.5 2.5 0 0 1 2.2-2.8l7-.8a2.5 2.5 0 0 1 2.2.9M14 11.2l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3Z'],
    idea: ['M4 5.5c3-1 5.500-.6 8 1.200v13c-2.500-1.700-5-2.100-8-1.200ZM20 5.500c-3-1-5.500-.6-8 1.200v13c2.500-1.700 5-2.100 8-1.200Z', 'M7 9.500c1-.2 1.800 0 2.500.4M17 9.500c-1-.2-1.800 0-2.500.4'],
    deep: ['M2.500 19.500 9 7l3.500 6.500L15 10l6.500 9.500Z', 'M6.800 11.300l2.200 1.600 1.800-2.200M9 7V3l3.500 1.300L9 5.600'],
    apply: ['M12 3.500c3.500 2.300 4.700 6 3.600 11h-7.200C7.300 9.500 8.500 5.800 12 3.500ZM8.200 11.500 5.500 15v3l3-1.500M15.800 11.500 18.500 15v3l-3-1.500M10.500 17.500 12 21l1.500-3.500', 'M12 8.300a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3'],
    goal: ['M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z', 'M12 8.200a3.800 3.800 0 1 0 0 7.600 3.800 3.800 0 0 0 0-7.600M12 11.900v.2'],
    again: ['M12 4.5a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15Z', 'M4.8 14.2A7.5 7.5 0 1 0 6.4 7M4.6 4.4v3.4a.8.8 0 0 0 .8.8h3.4M9.6 12.2l1.8 1.8 3.2-3.6'],
    cup: ['M7.5 4h9v6a4.5 4.5 0 0 1-9 0Z', 'M7.5 5.8H4.8c0 3 .9 4.7 3.2 5M16.500 5.8h2.700c0 3-.9 4.700-3.200 5M12 14.500v3M8.500 20.500h7M9.800 20.500c0-2 .9-3 2.200-3s2.200 1 2.200 3']
  };
  LG.nav = k => '<svg class="nico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + NAV[k][0] + '" fill="currentColor" fill-opacity=".24"' + (k === 'again' ? ' stroke="none"' : '') + '/><path d="' + NAV[k][1] + '"/></svg>';
  LG.chip = k => svg(44, 44, g(22, 22, 0.8, E[k]), 'chip');
  LG.sign = (k, bg) => svg(56, 56, circ(28, 28, 27, bg) + g(28, 28, 0.86, E[k]), 'lgi');

  /* 메달: 얻으면 색과 리본, 아직이면 회색과 자물쇠 */
  const TINT = { sprout: ['#d9f7e4', C.green], pencil: ['#fff1c2', C.yellow], rocket: ['#dcecff', C.blue], gem: ['#e3f6ff', '#4fb8ee'], flame: ['#ffe5d3', C.orange], paper: ['#efe9ff', C.purple], star: ['#fff1c2', C.orange], crown: ['#ffe0ea', C.pink] };
  LG.medal = (k, on) => { const [a, b] = on ? TINT[k] : ['#eef0f5', '#c9cfdc'];
    return svg(100, 112, path('M32 66L22 106L37 98L46 109L54 72ZM68 66L78 106L63 98L54 109L46 72Z', on ? K : '#9aa3b5', b, 2.5)
      + Array.from({ length: 14 }, (_, i) => circ((50 + 38 * Math.cos(i * Math.PI / 7)).toFixed(1), (46 + 38 * Math.sin(i * Math.PI / 7)).toFixed(1), 8, b)).join('') + circ(50, 46, 38, b) + circ(50, 46, 32, a, { stroke: C.white, 'stroke-width': 3 })
      + (on ? g(50, 46, 1.02, E[k]) + path('M27 32Q31 24 38 21', C.white, 'none', 4) : '<g opacity=".28">' + g(50, 46, 1.02, E[k]) + '</g>' + path('M43 45V38a7 7 0 0 1 14 0v7', '#7d879b', 'none', 4) + rect(38, 44, 24, 19, '#7d879b', 5) + circ(50, 53, 3, C.white))
      + (on ? star(88, 14, 8, C.yellow, S(1.5)) : ''), 'medal'); };

  /* 꽃 화분: 그날 푼 문제가 많을수록 씨앗 → 새싹 → 봉오리 → 꽃 → 활짝 핀 꽃(20문제) */
  LG.stage = n => (n >= 20 ? 4 : n >= 10 ? 3 : n >= 5 ? 2 : n >= 1 ? 1 : 0);
  LG.pot = (n, i) => { const q = LG.stage(n), top = [118, 96, 72, 52, 40][q], c = [C.pink, C.purple, C.blue, C.orange, C.red, '#e86fd0', '#4fb8ee'][i % 7], leaf = (y, s) => path('M50 ' + y + 'q' + 5 * s + ' -15 ' + 22 * s + ' -13q' + -2 * s + ' 14 ' + -22 * s + ' 13Z', K, '#7ddc9b', 2);
    const petals = (r, d, w) => Array.from({ length: 8 }, (_, k) => el(50, top - d, w, r, c, 'stroke="' + K + '" stroke-width="2" transform="rotate(' + k * 45 + ' 50 ' + top + ')"')).join('');
    return svg(100, 160, (q ? path('M50 122V' + top, '#2f9e6b', 'none', 5) : '') + (q >= 1 ? leaf(q > 1 ? 112 : top + 8, 1) + leaf(q > 1 ? 104 : top + 5, -1) : '')
      + (q === 2 ? path('M50 ' + (top + 12) + 'Q36 ' + top + ' 50 ' + (top - 20) + 'Q64 ' + top + ' 50 ' + (top + 12) + 'Z', K, c, 2.5) + path('M39 ' + (top + 2) + 'Q50 ' + (top + 20) + ' 61 ' + (top + 2), K, '#7ddc9b', 2) : '')
      + (q === 3 ? petals(10, 14, 7) + circ(50, top, 9, C.yellow, S(2)) : '')
      + (q === 4 ? petals(13, 20, 9) + circ(50, top, 15, C.yellow, S(2.5)) + star(88, 14, 8, C.yellow, S(1.5)) + star(12, 22, 6, C.yellow, S(1.5)) : '')
      + el(50, 124, 25, 6, '#8a5a36', 'stroke="' + K + '" stroke-width="2"') + (q ? '' : el(50, 118, 6, 4.5, '#ffe9c9', 'stroke="' + K + '" stroke-width="2"'))
      + path('M27 127H73L67 154H33Z', K, q === 4 ? C.yellow : '#e88b5a') + rect(22, 121, 56, 11, q === 4 ? '#ffe08a' : '#f3a273', 4, S()), 'pot'); };

  /* 발자국 도장, 20문제를 넘긴 날은 별 도장 */
  LG.stamp = big => svg(60, 60, big ? circ(30, 30, 28, '#fff1c2') + star(30, 31, 25, C.yellow, S(2.5)) + g(30, 33, 0.42, paw(K)) : circ(30, 30, 28, C.mint) + g(30, 31, 0.9, paw('#2f9e6b')), 'stamp');
  const paw = c => el(0, 9, 13, 11, c) + el(-16, -3, 5.5, 7.5, c) + el(16, -3, 5.5, 7.5, c) + el(-6.5, -13, 5.5, 8, c) + el(6.5, -13, 5.5, 8, c);

  /* 점수에 따라 금 은 동 */
  LG.cup = p => { const c = p >= 80 ? C.yellow : p >= 60 ? '#d5dceb' : '#e9a77b'; return svg(60, 60, path('M16 14H7Q7 29 19 31M44 14H53Q53 29 41 31', K, 'none', 3) + path('M15 8H45V21A15 15 0 0 1 15 21Z', K, c) + path('M30 36V45', K, 'none', 5) + path('M18 53L21 45H39L42 53Z', K, '#b97a4b') + star(30, 20, 7, C.white) + path('M20 13V20', C.white, 'none', 3), 'cup'); };

  /* 모험 길: 다음 레벨까지 온 만큼 길을 걸어 올라감 */
  LG.trail = (av, part, lv) => {
    const at = t => [64 + 420 * t, 214 - 104 * t + 20 * Math.sin(t * 7)], line = (a, b) => 'M' + Array.from({ length: 41 }, (_, i) => at(a + (b - a) * i / 40).map(v => v.toFixed(1)).join(' ')).join('L'), t = Math.max(0, Math.min(1, part)), [x, y] = at(t * 0.93), [fx, fy] = at(1);
    const cloud = (cx, cy, k) => g(cx, cy, k, circ(-20, 4, 14, C.white) + circ(0, -5, 19, C.white) + circ(21, 4, 14, C.white) + rect(-32, 3, 66, 15, C.white, 8)), tree = (cx, cy, k, c) => g(cx, cy, k, rect(-5, 14, 10, 20, '#a8683a', 2, S(2.5)) + path('M0 -42L25 -6H-25ZM0 -22L30 18H-30Z', K, c, 2.5));
    const bloom = (cx, cy, c) => [0, 1, 2, 3, 4].map(i => circ((cx + 6 * Math.cos(i * 1.257)).toFixed(1), (cy + 6 * Math.sin(i * 1.257)).toFixed(1), 4, c)).join('') + circ(cx, cy, 3.5, C.yellow);
    return svg(640, 270, MS.art.calm('<defs><clipPath id="lgtrail"><rect width="640" height="270" rx="24"/></clipPath></defs><g clip-path="url(#lgtrail)">' + rect(0, 0, 640, 270, '#cdeaff', 0)
      + circ(78, 58, 40, '#ffe9a8') + circ(78, 58, 28, C.yellow) + cloud(178, 48, 0.95) + cloud(360, 34, 0.7)
      + path('M130 200L270 52L410 200Z', 'none', '#b6c8f5', 0) + path('M238 86L270 52L302 86L286 80L270 92L254 80Z', 'none', C.white, 0) + path('M320 190L452 30L600 190Z', 'none', '#9db3ee', 0) + path('M422 66L452 30L485 66L468 60L453 74L438 60Z', 'none', C.white, 0)
      + path('M0 196L' + Array.from({ length: 41 }, (_, i) => at(i / 40)).map(([p, q]) => p.toFixed(1) + ' ' + (q - 24).toFixed(1)).join('L') + 'Q560 90 640 104V270H0Z', 'none', '#a5e3bd', 0) + path('M0 238Q170 188 340 214T640 150V270H0Z', 'none', '#7fd3a2', 0)
      + tree(30, 168, 0.8, '#4fbf85') + tree(604, 104, 0.8, '#4fbf85') + tree(186, 152, 0.6, '#5fcb94') + tree(398, 200, 0.7, '#4fbf85')
      + path(line(0, 1), '#fff6dd', 'none', 20) + path(line(0, 1), '#d9b98a', 'none', 3, { 'stroke-dasharray': '2 12' }) + (t > 0.01 ? path(line(0, t * 0.93), C.orange, 'none', 7) : '')
      + bloom(120, 246, C.pink) + bloom(232, 236, C.white) + bloom(440, 246, '#ffd3e0') + bloom(604, 214, C.pink) + bloom(468, 226, C.white)
      + path('M' + fx + ' ' + fy.toFixed(1) + 'V' + (fy - 84).toFixed(1), K, 'none', 5) + path('M' + fx + ' ' + (fy - 82).toFixed(1) + 'h66l-14 18l14 18h-66Z', K, C.red, 3) + MS.art.text(fx + 27, fy - 57, 'Lv.' + (lv + 1), 19, C.white, 'middle', 800))
      + put(mascot(t >= 0.6 ? 'cheer' : 'happy', 'lgr'), 522, fy - 26, 100, 108)
      + el(x.toFixed(1), (y + 2).toFixed(1), 27, 7, '#27304a', 'opacity=".18"') + put(avatar(av, 'lga'), x - 41, y - 80, 82, 85) + '</g>', 'trail');
  };
  ['ico', 'chip', 'sign', 'medal', 'pot', 'stamp', 'cup'].forEach(k => { const f = LG[k]; LG[k] = (...a) => MS.art.calm(f(...a)); });
})(typeof window !== 'undefined' ? window : globalThis);
