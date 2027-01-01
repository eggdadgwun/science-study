/* 4칸 만화의 무대: 배경, 등장인물, 소품 배치. 화면 320×200
   MS.comic.panel(칸 글, {bg, i 칸 번호, last 마지막 칸, av 동물 번호, text 말}) → { svg, sky }
   칸 글은 js/scene.js 와 같은 토큰. 글자나 식이 있으면 칠판(실내), 이젤(바깥), 화면(우주), 물방울(몸속)에 쓰고, 물건만 있으면 바닥이나 책상에 놓음.
   @이름 으로 시작하면 아래 SETS 에 따로 그린 장면을 씀 */
(function (G) {
  const MS = G.MS, A = MS.art, S = MS.scene, X = MS.keyLib, INK = '#1b1730', f1 = v => (+v).toFixed(1);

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
  /* 웹툰 명암: 밝은 면과 그늘이 딱 끊어짐. 흰색과 아주 어두운 색은 덜 바꿈 */
  const lit = c => { const id = 'cs' + c.slice(1), v = rgb(c), L = (v[0] * 3 + v[1] * 6 + v[2]) / 10, w = L > 236, d = mix(c, w ? '#8f86e0' : '#2a1488', w ? 0.24 : L < 60 ? 0.3 : 0.27), h = mix(c, '#ffffff', w ? 0 : L < 60 ? 0.16 : 0.3); put(id, '<linearGradient id="' + id + '" x1=".12" y1="0" x2=".88" y2="1"><stop offset="0" stop-color="' + h + '"/><stop offset=".2" stop-color="' + h + '"/><stop offset=".22" stop-color="' + c + '"/><stop offset=".62" stop-color="' + c + '"/><stop offset=".64" stop-color="' + d + '"/><stop offset="1" stop-color="' + d + '"/></linearGradient>'); return 'url(#' + id + ') ' + c; };
  const shade = s => s.replace(/<(path|rect|circle|ellipse)\b[^>]*>/g, m => m.replace(/ fill="(#[0-9a-f]{3,6})"/i, (q, c) => { c = c.toLowerCase(); if (c.length === 4) c = '#' + [...c.slice(1)].map(x => x + x).join(''); return ' fill="' + lit(c) + '"'; }));
  /* 삽화를 크게 쓰므로 윤곽선은 조금 가늘게 */
  const fine = s => s.replace(/stroke-width="1\.8"/g, 'stroke-width="1.3"');

  /* ---------- 그리기 도구 ---------- */
  const P = (d, fill, more = '') => '<path d="' + d + '" fill="' + fill + '"' + more + '/>', ln = (d, c, w, more = '') => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + more + '/>';
  const C = (x, y, r, fill, more = '') => '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + fill + '"' + more + '/>', E = (x, y, rx, ry, fill, more = '') => '<ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="' + f1(rx) + '" ry="' + f1(ry) + '" fill="' + fill + '"' + more + '/>';
  const R = (x, y, w, h, fill, r = 0, more = '') => '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + r + '" fill="' + fill + '"' + more + '/>', g = (t, s, more = '') => '<g transform="' + t + '"' + more + '>' + s + '</g>';
  const at = (x, y, k, s) => g('translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')', s), op = v => ' opacity="' + v + '"', edge = (c = INK, w = 2) => ' stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"';
  const shadow = (x, y, rx, ry = rx * 0.22, v = 0.2) => E(x, y, rx, ry, '#1d2450', op(v));
  const rand = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 | 0; return ((h ^ (h >>> 13)) >>> 0) / 4294967296; }; };

  /* ---------- 배경은 js/places.js ---------- */
  const { BG, SKY, prop, tone, books, time } = MS.places({ put, glow, lin, mix, f1, P, ln, C, E, R, g, at, op, INK }), { cloud, tree, pine, house } = prop;
  const tuft = (x, y, c = '#2f9a5a') => ln('M' + f1(x - 3) + ' ' + f1(y - 5) + 'L' + f1(x - 1) + ' ' + f1(y) + 'M' + f1(x) + ' ' + f1(y - 7) + 'V' + f1(y) + 'M' + f1(x + 4) + ' ' + f1(y - 5) + 'L' + f1(x + 1) + ' ' + f1(y), c, 1.6);
  const dark = bg => bg === 'night' || bg === 'space', inside = bg => bg === 'lab' || bg === 'room' || bg === 'old' || bg === 'kitchen';
  /* 칸마다 카메라를 조금 옮겨 같은 배경도 다르게 보임. 하늘색이 말풍선 뒤와 이어지도록 위쪽은 잘리지 않게 */
  const CAM = ['', 'translate(320 0) scale(-1 1)', 'translate(-36 -36) scale(1.18)', 'translate(340 -30) scale(-1.16 1.16)'];
  const back = (bg, seed, i = 0) => { if (!BG[bg]) throw new Error('no bg ' + bg); return g(CAM[i % 4] || 'scale(1)', BG[bg](rand(seed + bg))); };

  /* ---------- 등장인물 ---------- */
  /* 학생 동물과 너구리 선생님은 처음 모습 그대로: 명암도 부드럽게 */
  const warm = c => { const id = 'ca' + c.slice(1), w = c === '#ffffff'; put(id, '<linearGradient id="' + id + '" x1=".15" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="' + mix(c, '#fff6dc', w ? 0 : 0.34) + '"/><stop offset=".5" stop-color="' + c + '"/><stop offset="1" stop-color="' + mix(c, w ? '#8fa2c8' : '#3a2f6b', w ? 0.34 : 0.2) + '"/></linearGradient>'); return 'url(#' + id + ') ' + c; };
  const calmShade = s => s.replace(/<(path|rect|circle|ellipse)\b[^>]*>/g, m => m.replace(/ fill="(#[0-9a-f]{3,6})"/i, (q, c) => { c = c.toLowerCase(); if (c.length === 4) c = '#' + [...c.slice(1)].map(x => x + x).join(''); return ' fill="' + warm(c) + '"'; }));
  const sit = (svg, x, y, h, w0, h0) => svg.replace(/<svg [^>]*?viewBox="([^"]+)"[^>]*>/, (_, v) => '<svg x="' + f1(x - h * w0 / h0 / 2) + '" y="' + f1(y - h) + '" width="' + f1(h * w0 / h0) + '" height="' + f1(h) + '" viewBox="' + v + '" overflow="visible" style="overflow:visible">');
  const helmet = (x, y, h) => C(x, y - h * 0.57, h * 0.5, '#bfe6ff', op(0.1)) + C(x, y - h * 0.57, h * 0.5, 'none', edge('#e6f6ff', 2.4)) + ln('M' + f1(x - h * 0.38) + ' ' + f1(y - h * 0.7) + 'Q' + f1(x - h * 0.3) + ' ' + f1(y - h * 0.94) + ' ' + f1(x - h * 0.08) + ' ' + f1(y - h * 0.98), '#ffffff', 3.5, op(0.85));
  const who = (kind, x, y, h, bg, mood, av) => shadow(x, y - h * 0.02, h * 0.36, h * 0.07, 0.26) + (kind === 'me' ? sit(calmShade(A.avatar(av, 'who', mood, mood !== 'sad')), x, y, h, 120, 124) : sit(calmShade(A.mascot(mood, 'who')), x, y, h, 120, 130)) + (bg === 'space' ? helmet(x, y, h) : '');
  /* 머리 위 느낌표 */
  const mark = (s, x, y, z = 30) => { const t = '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z * 1.1) + '" font-weight="900" font-style="italic" text-anchor="middle" transform="rotate(8 ' + f1(x) + ' ' + f1(y) + ')" stroke-linejoin="round"'; return t + ' fill="' + INK + '" stroke="' + INK + '" stroke-width="9">' + s + '</text>' + t + ' fill="#ff3d6e" stroke="#ffffff" stroke-width="5" paint-order="stroke">' + s + '</text>'; };
  const sweat = (x, y) => P('M' + f1(x) + ' ' + f1(y) + 'q7 9 3.500 13q-3.500 3.500 -7 0q-3.500 -4 3.500 -13Z', '#9fe6ff', edge(INK, 1.5)), twinkle = (x, y, k = 1) => at(x, y, k, P('M0 -9Q1.200 -1.200 9 0Q1.200 1.200 0 9Q-1.200 1.200 -9 0Q-1.200 -1.200 0 -9Z', '#ffe14a', edge(INK, 1.3)));

  /* ---------- 소품 ---------- */
  const EMO = /^[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}]/u, parts = A.glyphParts, isPic = v => v[0] === '[' || parts(v).every(c => EMO.test(c) && A.glyph(c)), hasPic = v => v[0] === '[' || parts(v).some(c => EMO.test(c));
  const OPS = /^[→←↑↓=+×÷?!<>⇄↔✓✗·…−–—&~≈∝:]$/, isOp = v => OPS.test(v), pics = v => v[0] === '[' ? 1 : parts(v).filter(c => EMO.test(c)).length;
  const pic = (v, x, y, z) => { const n = v.slice(1, -1); if (v[0] === '[' && !S.SP[n]) throw new Error('no sprite ' + v); if (v[0] !== '[' && MS.people.emo(clean(v))) return A.glyphAt(v, x, y, z * 1.15); return shade(fine(v[0] === '[' ? at(x, y, (z / 44).toFixed(3), A.calm(S.SP[n]())) : A.glyphAt(v, x, y, z))); };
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
  const tag = (s, x, y, fill = '#ffffff', z = 15) => { const w = s.length * z * 0.58 + 16, h = z * 1.5, t = 2.2, q = d => 'M' + f1(x - w / 2 + t + d) + ' ' + f1(y - h / 2 + d) + 'H' + f1(x + w / 2 + t + d) + 'L' + f1(x + w / 2 - t + d) + ' ' + f1(y + h / 2 + d) + 'H' + f1(x - w / 2 - t + d) + 'Z'; return P(q(2.2), INK, edge(INK, 1.6)) + P(q(0), fill, edge(INK, 1.6)) + '<text x="' + f1(x) + '" y="' + f1(y + z * 0.36) + '" font-size="' + z + '" font-weight="800" text-anchor="middle" fill="' + INK + '">' + s + '</text>'; };
  const head = (x, y, a, c, k = 1) => g('translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + f1(a) + ') scale(' + k + ')', P('M0 0L-15 -8.500L-11 0L-15 8.500Z', c, edge(INK, 2)));
  /* 위에서 비스듬히 본 동네. 집 (70,160), 모퉁이 (190,160), 깃발 (190,40): 가로 3 km 가 세로 4 km 보다 짧게 보이도록 90 : 120 */
  const HX = 92, HY = 166, KX = 182, FY = 46;
  const block = (x, y, w, h, c) => R(x, y + 2.5, w, h, mix(c, '#2c3a55', 0.35), 6) + R(x, y, w, h, c, 6);
  const top = (x, y, k, c = '#2fa873') => E(x + 2 * k, y + 4 * k, 10 * k, 6 * k, '#1d2450', op(0.18)) + C(x, y - 3 * k, 9 * k, lin(mix(c, '#fff3b0', 0.35), mix(c, '#1d3b55', 0.22))) + C(x - 3 * k, y - 6 * k, 2.6 * k, '#ffffff', op(0.25));
  const town = () => R(0, 0, 320, 200, lin('#8fe58f', '#52c77e')) + P('M-10 30Q40 44 62 92T18 210H-10Z', lin('#4fc8ff', '#2f8ff0')) + ln('M-6 30Q40 44 62 92T20 206', '#e9f8ff', 2.5, op(0.8)) +
    [['M78 166H330', 21], ['M182 210V-90', 21], ['M78 102H330', 11], ['M258 210V-90', 11]].map(([d, w]) => ln(d, '#7f74c8', w + 3) + ln(d, '#e6e0fa', w)).join('') +
    block(204, 114, 42, 38, '#b8f09a') + block(204, 14, 42, 76, '#b8f09a') + block(272, 114, 44, 38, '#ffe3a0') + block(272, 14, 44, 76, '#b8f09a') + block(98, 114, 68, 38, '#b8f09a') + block(98, 14, 68, 76, '#9fe68a') +
    top(112, 30, 1) + top(130, 24, 0.8, '#4fc07a') + top(150, 76, 1.1) + top(112, 78, 0.8, '#4fc07a') + top(114, 128, 0.9) + top(150, 138, 0.9, '#4fc07a') + house(225, 78, 0.62, '#5b8fc2') + top(212, 30, 0.8) + top(236, 34, 1, '#4fc07a') + house(226, 146, 0.56, '#e0a34a') + house(294, 146, 0.6, '#8b75b5') + top(286, 34, 1.1) + top(306, 52, 0.9, '#4fc07a') + house(294, 86, 0.5, '#d9705a') + house(HX - 14, HY + 4, 0.86, '#d9574a');
  const compass = (x, y) => C(x, y + 1.5, 17, '#1d2450', op(0.18)) + C(x, y, 17, '#ffffff', edge(INK, 1.6)) + P('M' + x + ' ' + (y - 10) + 'L' + (x + 4) + ' ' + y + 'H' + (x - 4) + 'Z', '#d9574a') + P('M' + x + ' ' + (y + 11) + 'L' + (x + 4) + ' ' + y + 'H' + (x - 4) + 'Z', '#aab6c8') + '<text x="' + x + '" y="' + (y - 20) + '" font-size="11" font-weight="900" text-anchor="middle" fill="' + INK + '" stroke="#fff" stroke-width="3" paint-order="stroke">N</text>';
  const flag = (x, y) => shadow(x, y, 9, 3) + ln('M' + x + ' ' + y + 'V' + (y - 34), '#7a5136', 3) + P('M' + x + ' ' + (y - 34) + 'Q' + (x + 10) + ' ' + (y - 39) + ' ' + (x + 22) + ' ' + (y - 32) + 'Q' + (x + 12) + ' ' + (y - 27) + ' ' + x + ' ' + (y - 20) + 'Z', lin('#ff8a6b', '#d9483f'), edge(INK, 1.4));
  const walked = (v = 1) => '<g opacity="' + v + '">' + ln('M' + HX + ' ' + HY + 'H' + KX + 'V' + (FY + 10), '#ffffff', 8) + ln('M' + HX + ' ' + HY + 'H' + KX + 'V' + (FY + 10), '#ff6a2a', 4.5, ' stroke-dasharray="1 8"') + '</g>';
  const DEG = -Math.atan2(HY - FY, KX - HX) * 180 / Math.PI;
  const SETS = {
    vec1: o => ['#8fe58f', town() + walked() + head(KX - 24, HY, 0, '#f07b3a', 0.9) + head(KX, FY + 66, -90, '#f07b3a', 0.9) + tag('3 km', 134, HY + 17) + tag('4 km', KX + 34, 102) + compass(298, 42) + mini(o.av, 'hmm', KX, FY + 30, 62) + mark('?', KX + 42, FY - 6, 32)],
    vec2: o => ['#8fe58f', town() + walked(0.55) + flag(KX, FY + 4) + ln('M' + HX + ' ' + HY + 'L' + (KX - 4) + ' ' + (FY + 5), '#ffffff', 7) + ln('M' + HX + ' ' + HY + 'L' + (KX - 4) + ' ' + (FY + 5), '#2f6bff', 4, ' stroke-dasharray="9 7"') +
      E(150, 122, 17, 5, '#1d2450', op(0.16)) + '<g class="bob">' + pic('🐦', 128, 92, 58) + '</g>' + ln('M94 112q-7 5 -9 11M103 119q-6 5 -8 10', '#ffffff', 2.6) + tag('3 km', 142, HY + 17) + tag('4 km', KX + 30, 78) + coon('point', 272, 198, 104)],
    vec3: o => { const u = 21, x = 188, y = 128;
      return [SKY.lab, back('lab', 'vec3', 0) + R(109, 15, 204, 143, '#1d2450', 5, op(0.16)) + R(106, 10, 204, 143, lin('#dfe5ee', '#aab6c8'), 6, edge('#7d8ba3', 1.4)) + R(111, 15, 194, 133, lin('#ffffff', '#f3f7fc'), 3) +
        P('M' + x + ' ' + y + 'h' + 3 * u + 'v' + -4 * u + 'Z', '#ffd84a', edge(INK, 2.6)) + ln('M' + (x + 3 * u - 9) + ' ' + y + 'v-9h9', INK, 1.8) + ln('M' + x + ' ' + y + 'l' + 3 * u + ' ' + -4 * u, '#2f6bff', 5) + tag('3 km', x + 1.5 * u, y + 11, '#ffcf9f', 12) + tag('4 km', x + 3 * u + 30, y - 2 * u, '#ffcf9f', 12) + tag('5 km', x + 1.5 * u - 24, y - 2 * u - 11, '#9fdcff', 13) +
        math('3²+4²=5²', 166, 40, 19, INK) + who('me', 54, 200, 124, 'lab', 'glad', o.av) + twinkle(104, 78, 0.9) + twinkle(14, 88, 0.7)]; },
    vec4: o => ['#8fe58f', town() + walked(0.5) + flag(KX, FY + 4) + P('M' + HX + ' ' + HY + 'h34A34 34 0 0 0 ' + f1(HX + 34 * Math.cos(DEG * Math.PI / 180)) + ' ' + f1(HY + 34 * Math.sin(DEG * Math.PI / 180)) + 'Z', '#ffd84d', op(0.75) + edge('#ffffff', 1.5)) + ln('M' + HX + ' ' + HY + 'L' + (KX - 10) + ' ' + (FY + 19), '#ffffff', 12) + ln('M' + HX + ' ' + HY + 'L' + (KX - 10) + ' ' + (FY + 19), INK, 11) + ln('M' + HX + ' ' + HY + 'L' + (KX - 10) + ' ' + (FY + 19), '#ff3d6e', 7) + head(KX - 1, FY + 6, DEG, '#ff3d6e', 1.6) +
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
  MS.comic = { panel, shade, fine, lin, wideBack, SETS, BG, SKY, INK, kit: { put, glow, lit, mix, f1, P, ln, C, E, R, g, at, op, edge, shadow, rand, cloud, tree, pine, house, tuft, tone, time, books, back, who, mark, sweat, twinkle, pic, math, sign, svg, dark, isPic }, defs: () => [...defs.values()].join('') };
})(typeof window !== 'undefined' ? window : globalThis);
