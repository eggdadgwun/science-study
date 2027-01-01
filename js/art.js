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

  /* 학생(avatar, AVATARS)과 선생님(mascot) 그림은 js/people.js 가 더함 */
  const trophy = stars => svg(220, 130, path('M80 24h60v22a30 30 0 0 1 -60 0z', C.ink, C.yellow) + path('M80 30H62q0 24 24 28M140 30h18q0 24 -24 28') + path('M110 76v20M86 108h48l-6 -12h-36z', C.ink, C.orange) + [0, 1, 2].map(i => star(44 + i * 66, i === 1 ? 14 : 92, 14, i < stars ? C.yellow : '#e3e7f0', { stroke: C.ink, 'stroke-width': 2 })).join(''), 'pic trophy');

  Object.assign(MS, { art: { C, svg, rect, circ, path, text, badge, star, arrow, ball, trophy } });
})(typeof window !== 'undefined' ? window : globalThis);
