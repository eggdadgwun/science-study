/* 직접 그린 SVG 그림 / original SVG art */
(function (G) {
  const MS = G.MS;
  const C = { ink: '#27304a', blue: '#4f7cff', sky: '#bfe3ff', pink: '#ff7aa2', rose: '#ffd3e0', yellow: '#ffc83d', cream: '#fff1c2', green: '#35c28f', mint: '#c9f2e1', purple: '#8b6cf6', lav: '#e3dbff', orange: '#ff914d', peach: '#ffe0cb', red: '#ef5466', white: '#ffffff', grey: '#aab3c5' };

  const svg = (w, h, body, cls) => '<svg viewBox="0 0 ' + w + ' ' + h + '" class="' + (cls || 'pic') + '" aria-hidden="true">' + body + '</svg>';
  const attr = o => Object.keys(o).map(k => k + '="' + o[k] + '"').join(' ');
  const rect = (x, y, w, h, fill, r = 8, more = {}) => '<rect ' + attr(Object.assign({ x, y, width: w, height: h, rx: r, fill }, more)) + '/>';
  const circ = (cx, cy, r, fill, more = {}) => '<circle ' + attr(Object.assign({ cx, cy, r, fill }, more)) + '/>';
  const path = (d, stroke = C.ink, fill = 'none', w = 3, more = {}) => '<path ' + attr(Object.assign({ d, stroke, fill, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, more)) + '/>';
  const text = (x, y, s, size = 16, fill = C.ink, anchor = 'middle', weight = 700) => '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</text>';
  const badge = (x, y, s, fill = C.yellow, size = 15) => { if (s === '') return ''; const w = Math.max(28, String(s).length * size * 0.62 + 14); return rect(x - w / 2, y - size, w, size * 1.7, fill, size * 0.8) + text(x, y + size * 0.22, s, size); };
  const star = (cx, cy, r, fill = C.yellow, more = {}) => { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); } return '<path ' + attr(Object.assign({ d: d + 'Z', fill }, more)) + '/>'; };
  const arrow = (x1, y1, x2, y2, col = C.ink, w = 3) => { const a = Math.atan2(y2 - y1, x2 - x1), p = s => (x2 - 10 * Math.cos(a + s)).toFixed(1) + ' ' + (y2 - 10 * Math.sin(a + s)).toFixed(1); return path('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + p(0.5) + 'L' + x2 + ' ' + y2 + 'L' + p(-0.5), col, 'none', w); };
  const ball = (x, y, fill, r = 14) => circ(x, y, r, fill) + circ(x - r * 0.35, y - r * 0.35, r * 0.25, '#fff', { opacity: 0.7 });

  /* 너구리 마스코트. 얼굴은 img/logo.svg와 같음 / raccoon mascot, same face as the logo */
  const mascot = (mood = 'happy', cls = 'mascot') => {
    const dark = '#37424b', fur = '#7b8a96', teal = '#1e7f74', mint = '#4db6ac', black = '#1b2329', cheer = mood === 'cheer', sad = mood === 'sad', think = mood === 'think';
    const fill = (d, f) => '<path d="' + d + '" fill="' + f + '"/>', edge = d => path(d, dark, C.white, 6);
    const fluff = 'M24 62L12 75L21 78L16 90L28 90L30 101L48 104H80L98 101L100 90L112 90L107 78L116 75L104 62Z', muzzle = 'M64 66C54 72 43 84 43 93C43 104 53 110 64 110C75 110 85 104 85 93C85 84 74 72 64 66Z';
    const dx = think ? 2 : 0, dy = think ? -3 : sad ? 3 : 0;
    const eye = (x, p) => cheer ? path('M' + (x - 9) + ' 73q9 -13 18 0', C.white, 'none', 5) : circ(x, 69, 9.5, C.white) + circ(p + dx, 70 + dy, 6.5, black) + circ(p + dx + 2.5, 67.5 + dy, 2.2, C.white);
    const arm = d => path(d, dark, 'none', 11);
    const body = path('M88 116Q114 118 110 92', dark, 'none', 17) + path('M88 116Q114 118 110 92', fur, 'none', 12) + path('M88 116Q114 118 110 92', dark, 'none', 12, { 'stroke-dasharray': '6 8', 'stroke-linecap': 'butt' }) +
      (cheer ? arm('M36 106Q10 100 9 72M84 106Q110 100 111 72') : '') +
      path('M48 125h1M71 125h1', dark, 'none', 9) + path('M34 122Q32 88 60 86Q88 88 86 122Z', dark, C.white, 3) + path('M50 88L60 104L70 88M60 104V121', dark, mint, 2.5) + circ(66, 111, 2, teal) +
      (cheer ? '' : arm('M36 99Q29 107 32 116M84 99Q91 107 88 116'));
    const head = fill('M25 53L27 24Q28 17 35 20L58 33Z', dark) + fill('M103 53L101 24Q100 17 93 20L70 33Z', dark) + fill('M33 43L34 29L46 35Z', mint) + fill('M95 43L94 29L82 35Z', mint) +
      edge(fluff) + edge(muzzle) + fill(fluff, C.white) +
      fill('M64 27C38 27 22 43 22 65C22 74 27 80 35 84H93C101 80 106 74 106 65C106 43 90 27 64 27Z', fur) + fill('M57 28L61 54H67L71 28Q64 26 57 28Z', dark) +
      fill('M29 52Q38 38 55 44L58 54L30 62Z', C.white) + fill('M99 52Q90 38 73 44L70 54L98 62Z', C.white) +
      fill('M59 55C45 47 29 54 23 73C28 87 46 90 58 77Z', dark) + fill('M69 55C83 47 99 54 105 73C100 87 82 90 70 77Z', dark) + fill(muzzle, C.white) +
      circ(43, 68, 18, mint, { 'fill-opacity': 0.3 }) + circ(85, 68, 18, mint, { 'fill-opacity': 0.3 }) + eye(45, 46) + eye(83, 82) +
      path('M31 67L41 56M73 67L83 56', C.white, 'none', 3, { 'stroke-opacity': 0.75 }) +
      circ(43, 68, 18, 'none', { stroke: teal, 'stroke-width': 5 }) + circ(85, 68, 18, 'none', { stroke: teal, 'stroke-width': 5 }) + path('M61 66Q64 62 67 66M25 65L20 62M103 65L108 62', teal, 'none', 5) +
      fill('M57 88Q64 84 71 88Q71 95 64 97Q57 95 57 88Z', black) +
      (sad ? path('M57 104Q64 98 71 104M30 48L50 39M98 48L78 39', black) : cheer ? path('M55 100Q64 103 73 100Q71 109 64 109Q57 109 55 100Z', black, C.pink, 2.5) : path('M64 97V100M56 100Q60 105 64 100Q68 105 72 100', black, 'none', 2.5));
    return svg(120, 130, body + '<g transform="translate(4 -10) scale(.875)">' + head + '</g>' + (cheer ? star(9, 48, 8) + star(111, 48, 8) : '') + (think ? text(109, 30, '?', 28, C.orange) : ''), cls);
  };

  /* 학생 아바타 / avatars. 순서를 바꾸면 이미 고른 그림이 바뀌므로 새 동물은 뒤에 추가 */
  const AVATARS = [['cat', '고양이', 'Cat'], ['rabbit', '토끼', 'Rabbit'], ['fox', '여우', 'Fox'], ['panda', '판다', 'Panda'], ['turtle', '거북이', 'Turtle'], ['dog', '강아지', 'Dog'], ['bear', '곰', 'Bear'], ['frog', '개구리', 'Frog'], ['penguin', '펭귄', 'Penguin'], ['lion', '사자', 'Lion'], ['koala', '코알라', 'Koala'], ['chick', '병아리', 'Chick']];
  /* 모두 같은 몸(큰 머리, 작은 몸, 반짝이는 눈)에 동물마다 귀, 무늬, 소품을 붙임. o 는 그 동물 색의 진한 테두리 */
  const avatar = (i, cls = 'ava') => {
    const K = '#3b2c35', P = '#ff8fa8', W = '#ffffff', g = (t, s) => '<g transform="' + t + '">' + s + '</g>';
    const p = (d, f, o, w = 2.6) => path(d, o || 'none', f, o ? w : 0), e = (x, y, rx, ry, f, o, r) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (o ? ' stroke="' + o + '" stroke-width="2.6"' : '') + (r ? ' transform="rotate(' + r + ' ' + x + ' ' + y + ')"' : '') + '/>';
    const two = f => f + g('translate(120 0) scale(-1 1)', f), line = (d, o, w = 2.6) => path(d, o, 'none', w);
    const HEAD = 'M60 20C87 20 102 36 102 57C102 79 85 89 60 89C35 89 18 79 18 57C18 36 33 20 60 20Z';
    const head = (f, o) => p(HEAD, f, o) + e(41, 32, 9, 4.5, W, '', -28).replace('/>', ' opacity=".4"/>');
    const eye = x => e(x, 58, 7.6, 9.2, K) + circ(x - 2.4, 54.2, 3.2, W) + circ(x + 2.6, 62, 1.7, W), eyes = eye(42) + eye(78);
    const blush = two(e(28, 70, 7, 4.6, P).replace('/>', ' opacity=".6"/>')), nose = (c = P, y = 67) => p('M55.5 ' + (y - 2.5) + 'Q60 ' + (y - 5) + ' 64.5 ' + (y - 2.5) + 'Q64 ' + (y + 2.5) + ' 60 ' + (y + 3) + 'Q56 ' + (y + 2.5) + ' 55.5 ' + (y - 2.5) + 'Z', c), smile = (y = 71) => line('M52.5 ' + y + 'q3.7 5 7.5 .5q3.8 4.5 7.5 -.5', K, 2.4);
    const body = (f, o, b, foot = f, arm = f) => two(e(47, 116, 9.5, 5.5, foot, o)) + e(60, 101, 22, 17.5, f, o) + e(60, 105, 13, 12, b) + two(e(38, 98, 6, 9.5, arm, o, 32));
    const face = blush + eyes + nose() + smile();
    const bow = (x, y, c, o, k = 1) => g('translate(' + x + ' ' + y + ') scale(' + k + ')', p('M0 0Q-13 -11 -15 -2Q-16 9 0 0ZM0 0Q13 -11 15 -2Q16 9 0 0Z', c, o) + circ(0, 0, 4, c, { stroke: o, 'stroke-width': 2.4 }));
    const leaf = (x, y, r, k = 1) => g('translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + k + ')', p('M0 0Q-9 -9 0 -21Q9 -9 0 0Z', '#7fd68a', '#3f9a58', 2.2) + line('M0 -2V-14', '#3f9a58', 1.6));
    const flower = (x, y, c, k = 1) => g('translate(' + x + ' ' + y + ') scale(' + k + ')', [0, 1, 2, 3, 4].map(n => circ((6 * Math.sin(n * 1.257)).toFixed(1), (-6 * Math.cos(n * 1.257)).toFixed(1), 4.8, c)).join('') + circ(0, 0, 3.8, '#ffd34d'));
    const D = {
      cat: () => { const f = '#ffd9a8', o = '#a86a3a'; return line('M80 108Q103 110 101 90', o, 12) + line('M80 108Q103 110 101 90', f, 7) + body(f, o, '#fff5e6', '#fff5e6') + two(p('M23 44L22 10Q23 4 29 8L52 23Z', f, o) + p('M29 33L28 17L42 25Z', '#ffb3bf')) + head(f, o) + p('M55 21L60 36L65 21ZM43 23L48 33L51 21.5ZM77 23L72 33L69 21.5Z', '#f0a45c') + face + two(line('M8 61L19 64M9 72L20 70', o, 2)) + p('M42 88Q60 97 78 88L77 94Q60 102 43 94Z', '#ff6f86', '#b83a52', 2.2) + circ(60, 98, 5, '#ffd34d', { stroke: '#a86a3a', 'stroke-width': 2 }); },
      rabbit: () => { const f = '#ffeef2', o = '#c97a92'; return g('translate(10.2 21) scale(.83)', body(f, o, W) + g('rotate(-7 42 26)', e(43, 4, 11, 27, f, o) + e(43, 6, 5.5, 19, '#ffb9c9')) + g('rotate(9 78 26)', e(77, 4, 11, 27, f, o) + e(77, 6, 5.5, 19, '#ffb9c9')) + head(f, o) + face + p('M56.5 74H63.5V79Q60 81 56.5 79Z', W, K, 1.6) + bow(86, 28, '#ff7f9f', '#b8405f', 1.05)); },
      fox: () => { const f = '#ff9d54', o = '#a8501c'; return p('M76 108Q112 122 112 88Q110 76 101 82Q92 98 76 98Z', f, o) + p('M112 88Q110 76 101 82Q98 88 94 92Q104 98 111 96Z', W, o, 2) + body(f, o, '#fff3e4', '#6b3a24', f) + two(p('M22 46L18 8Q19 2 26 7L52 24Z', f, o) + p('M19.5 22L18 8Q19 2 26 7L33 12Z', '#6b3a24') + p('M28 34L27 19L41 27Z', '#ffd9bf')) + head(f, o) + p('M19.5 60Q36 52 49 64Q56 70 60 64Q64 70 71 64Q84 52 100.5 60Q100 87.5 60 87.7Q20 87.5 19.5 60Z', '#fff3e4') + blush + eyes + nose(K) + smile(); },
      panda: () => { const f = '#ffffff', o = '#565066', d = '#4a4558'; return body(f, o, '#fff', d, d) + two(circ(25, 27, 13, d) + circ(25, 28, 6, '#7d768f')) + head(f, o) + two(e(41, 59, 13, 14.5, d, '', 28)) + blush + [42, 78].map(x => circ(x, 58, 7.4, K) + circ(x - 2.2, 55, 3.2, W) + circ(x + 2.6, 61.5, 1.7, W)).join('') + nose(K) + smile() + line('M88 118L98 84', '#4f9d5c', 5) + leaf(97, 88, 50, 0.9) + leaf(95, 94, -40, 0.8); },
      turtle: () => { const f = '#a6e39a', o = '#3f8f55'; return e(60, 97, 37, 24, '#58b586', '#2c7350') + p('M30 85L41 92L37 106L25 106M90 85L79 92L83 106L95 106', 'none', '#2c7350', 2.2) + body(f, o, '#fff2c4') + line('M50 102H70M52 109H68', '#e3c981', 2) + head(f, o) + p('M29 27Q36 12 60 12Q84 12 91 27Q76 34 60 34Q44 34 29 27Z', '#58b586', '#2c7350') + line('M46 14.5L49 32M74 14.5L71 32', '#2c7350', 2) + blush + eyes + line('M53 70Q60 78 67 70', K, 2.6) + flower(86, 22, '#ff9fb6', 0.95); },
      dog: () => { const f = '#fff4e0', o = '#94633a', b = '#c78a55'; return line('M80 106Q96 106 98 92', o, 11) + line('M80 106Q96 106 98 92', b, 6) + body(f, o, W) + head(f, o) + p('M66 21Q99 24 101.5 55Q99 76 80 74Q63 72 64 55Q66 38 66 21Z', b) + two(p('M36 23Q12 20 9 48Q8 71 20 71Q30 70 31 50Q32 34 40 27Z', '#a86c3e', '#6f4322')) + e(60, 72, 16, 11.5, W) + blush + eyes + p('M55 74H65V80Q65 86 60 86Q55 86 55 80Z', '#ff7f93', '#b8405f', 1.8) + nose(K, 66) + smile(72) + p('M42 88Q60 97 78 88L77 94Q60 102 43 94Z', '#5aa9ff', '#2d68b3', 2.2) + star(60, 99, 6.5, '#ffd34d', { stroke: '#a86a3a', 'stroke-width': 1.8 }); },
      bear: () => { const f = '#d39a66', o = '#7d4e2a'; return body(f, o, '#f7ddb9') + two(circ(27, 27, 12.5, f, { stroke: o, 'stroke-width': 2.6 }) + circ(27.5, 28, 6.5, '#f7c9a6')) + head(f, o) + e(60, 72, 17, 12, '#f7ddb9') + blush + eyes + nose(K, 67) + smile() + p('M74 91L88 97L81 110L70 98Z', '#e84f5e', '#9c2c3c', 2.2) + p('M40 87Q60 98 80 87L79 95Q60 105 41 95Z', '#ff6b78', '#9c2c3c', 2.2); },
      frog: () => { const f = '#93dd72', o = '#46893a'; return body(f, o, '#eefbd9') + two(circ(35, 24, 14.5, f, { stroke: o, 'stroke-width': 2.6 })) + p(HEAD, f, o) + two(circ(35, 24, 11.6, f)) + [35, 85].map(x => circ(x, 24, 10, W) + circ(x + (x < 60 ? 1.5 : -1.5), 25, 6.6, K) + circ(x - 1, 22, 2.8, W) + circ(x + 3, 28, 1.4, W)).join('') + two(e(30, 62, 8, 5, P).replace('/>', ' opacity=".6"/>')) + circ(56, 52, 1.6, o) + circ(64, 52, 1.6, o) + p('M41 61Q60 67 79 61Q76 80 60 80Q44 80 41 61Z', '#a8324a', K, 2.4) + e(60, 75, 9, 4.2, '#ff8fa8') + leaf(60, 24, 14, 0.95) + leaf(60, 24, -32, 0.75); },
      penguin: () => { const f = '#5b74b5', o = '#2f3f73'; return two(e(47, 117, 10, 5, '#ffa94d', '#b8651c')) + e(60, 100, 24, 18.5, f, o) + e(60, 104, 16, 14, W) + two(e(35, 99, 6, 12, f, o, 30)) + head(f, o) + p('M60 46Q50 34 38 38Q23 44 25 62Q28 86 60 86Q92 86 95 62Q97 44 82 38Q70 34 60 46Z', W) + blush + eyes + p('M51 66Q60 60 69 66Q67 74 60 75Q53 74 51 66Z', '#ffb14a', '#b8651c', 2.2) + line('M53 67.5Q60 70 67 67.5', '#b8651c', 1.8) + line('M31 34Q60 4 89 34', '#ffd34d', 5) + two(e(20, 50, 7.5, 10.5, '#ffd34d', '#b8842a')); },
      lion: () => { const f = '#ffd577', o = '#a8642a', m = '#e58b45'; return g('translate(6 8) scale(.9)', line('M80 110Q103 110 104 92', o, 9) + line('M80 110Q103 110 104 92', f, 5) + e(104, 89, 7, 9, m, o) + body(f, o, '#fff3d1') + Array.from({ length: 13 }, (_, n) => circ((60 + 43 * Math.cos(n * 0.4833)).toFixed(1), (53 + 37 * Math.sin(n * 0.4833)).toFixed(1), 13.5, m, { stroke: o, 'stroke-width': 2.6 })).join('') + e(60, 53, 44, 38, m) + two(circ(32, 27, 9.5, f, { stroke: o, 'stroke-width': 2.4 }) + circ(33, 28, 4.6, '#ffb48a')) + g('translate(7.8 8.5) scale(.87)', head(f, o) + e(60, 73, 15, 10.5, '#fff3d1') + blush + eyes + nose('#b8562f') + smile()) + p('M44 14L41 -3L52 5L60 -7L68 5L79 -3L76 14Q60 19 44 14Z', '#ffd34d', '#b8842a', 2.4) + circ(60, 8, 3, '#ff6b78')); },
      koala: () => { const f = '#b9c4dc', o = '#5f6b8c'; return body(f, o, '#f2f5fb') + two(p('M34 27Q28 8 14 15Q2 20 7 32Q0 42 11 50Q22 57 32 46Z', f, o) + p('M29 29Q24 18 15 23Q9 27 13 34Q9 41 16 45Q24 47 28 40Z', '#ffc4d1')) + head(f, o) + blush + eyes + e(60, 65, 8, 11.5, '#4a4f68') + e(57.5, 59, 2.6, 3.6, W).replace('/>', ' opacity=".55"/>') + line('M53 79Q60 84 67 79', K, 2.4) + line('M38 104Q26 108 22 94', '#4f9d5c', 3) + leaf(23, 98, -28, 0.95) + leaf(27, 104, -80, 0.8); },
      chick: () => { const f = '#ffe27a', o = '#c08a26'; return p('M34 94Q34 121 60 121Q86 121 86 94Z', '#fffaf0', '#b9a58a') + two(e(33, 92, 7, 11, f, o, 40)) + p('M57 22Q44 12 50 5Q56 6 59 13Q60 1 68 2Q72 9 63 22Z', '#ffb14a', '#b8651c', 2.4) + head(f, o) + blush + eyes + p('M51 67Q60 61 69 67Q66 76 60 77Q54 76 51 67Z', '#ff9d42', '#b8651c', 2.2) + line('M53 68.5Q60 71.5 67 68.5', '#b8651c', 1.8) + p('M32 97L40 90L47 98L54 91L60 98L66 91L73 98L80 90L88 97Q87 122 60 122Q33 122 32 97Z', '#fffaf0', '#b9a58a') + e(47, 109, 4, 3, '#bfe3ff') + e(70, 113, 5, 3.4, '#ffd3e0') + e(75, 103, 2.8, 2.2, '#c9f2e1'); }
    };
    return svg(120, 124, D[AVATARS[i % AVATARS.length][0]](), cls);
  };

  const trophy = stars => svg(220, 130, path('M80 24h60v22a30 30 0 0 1 -60 0z', C.ink, C.yellow) + path('M80 30H62q0 24 24 28M140 30h18q0 24 -24 28') + path('M110 76v20M86 108h48l-6 -12h-36z', C.ink, C.orange) + [0, 1, 2].map(i => star(44 + i * 66, i === 1 ? 14 : 92, 14, i < stars ? C.yellow : '#e3e7f0', { stroke: C.ink, 'stroke-width': 2 })).join(''), 'pic trophy');

  Object.assign(MS, { art: { C, svg, rect, circ, path, text, badge, star, arrow, ball, mascot, avatar, AVATARS, trophy } });
})(typeof window !== 'undefined' ? window : globalThis);
