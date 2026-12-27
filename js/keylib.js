/* 핵심 정리 그림 도구. 글자는 "한국어//English" 로 쓰고, ^2 _n {a|b} √(x) 를 그림 안에서 교과서처럼 그림.
   MS.keyFig(단원, 번호, 언어) → svg. 폭 360 고정, 높이는 그림마다 다름 */
(function (G) {
  const MS = G.MS, C = MS.art.C, INK = C.ink;
  let en = false, boxes = [];
  const n1 = v => (+v).toFixed(1), say = s => { const p = String(s).split('//'); return (en && p[1] !== undefined ? p[1] : p[0]).trim(); };
  const xml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const cw = ch => (ch > '\u2fff' ? 0.92 : /[\u{1F000}-\u{1FFFF}⭕❌]/u.test(ch) ? 1.25 : /[→←↔⇒∞Σ∫]/.test(ch) ? 0.95 : /[ ]/.test(ch) ? 0.27 : /[ijl.,:;|!'()[\]·∣′]/.test(ch) ? 0.33 : /[ftr1]/.test(ch) ? 0.45 : /[mwMW]/.test(ch) ? 0.88 : /[A-Z+−=×÷<>≤≥≠±△∠⊂∪∩∈%]/.test(ch) ? 0.68 : 0.58);
  /* 수식 배치: 글자 폭을 어림한 뒤 textLength 로 맞추므로 글꼴이 달라도 겹치지 않음 */
  const lay = (s, z) => {
    const out = []; let w = 0, up = z * 0.8, dn = z * 0.25;
    const run = (str, dy, k) => { const L = [...str].reduce((a, c) => a + cw(c), 0) * z * k; out.push([w, (x, y, col) => '<text x="' + n1(x) + '" y="' + n1(y + dy) + '" font-size="' + n1(z * k) + '" fill="' + col + '"' + (str.trim().length > 1 ? ' textLength="' + n1(L) + '" lengthAdjust="spacingAndGlyphs"' : '') + ' xml:space="preserve">' + xml(str.replace(/∣/g, '|')) + '</text>']); w += L; };
    const put = (g, dx, dy) => out.push([w + dx, (x, y, col) => g.draw(x, y + dy, col)]);
    for (const m of s.replace(/(^|[^\w)])-(?=[\d\w√({])/g, '$1−').replace(/ - /g, ' − ').matchAll(/\^\(([^()]*)\)|\^([-−]?\d+|[a-zA-Z′])|_\(([^()]*)\)|_([a-zA-Z0-9])|\{([^{}|]+)\|([^{}|]+)\}|√\(((?:[^()]|\([^()]*\))*)\)|[^\^_{√]+|./gu)) {
      if (m[1] || m[2]) { run(m[1] || m[2], -z * 0.4, 0.68); up = Math.max(up, z * 0.95); }
      else if (m[3] || m[4]) { run(m[3] || m[4], z * 0.18, 0.68); }
      else if (m[5]) {
        const a = lay(m[5], z * 0.84), b = lay(m[6], z * 0.84), W = Math.max(a.w, b.w) + 6; w += 2;
        put(a, (W - a.w) / 2, -z * 0.36 - a.dn - 2); put(b, (W - b.w) / 2, -z * 0.28 + b.up + 2);
        out.push([w, (x, y, col) => '<path d="M' + n1(x) + ' ' + n1(y - z * 0.32) + 'h' + n1(W) + '" stroke="' + col + '" stroke-width="2"/>']);
        w += W + 2; up = Math.max(up, z * 0.36 + a.dn + a.up + 2); dn = Math.max(dn, -z * 0.28 + b.up + b.dn + 2);
      } else if (m[7]) {
        const a = lay(m[7], z); put(a, z * 0.62, 0); const W = a.w;
        out.push([w, (x, y, col) => '<path d="M' + n1(x + z * 0.05) + ' ' + n1(y - z * 0.3) + 'l' + n1(z * 0.13) + ' ' + n1(-z * 0.06) + 'l' + n1(z * 0.17) + ' ' + n1(z * 0.42) + 'l' + n1(z * 0.2) + ' ' + n1(-z * 1.02) + 'h' + n1(W + z * 0.1) + '" fill="none" stroke="' + col + '" stroke-width="1.8"/>']);
        w += W + z * 0.72; up = Math.max(up, z);
      } else m[0].split(MS.art.glyphRun).forEach((p, i) => {
        if (!p) return; if (!(i % 2) || !MS.art.glyph(p)) return run(p, 0, 1);
        const W = z * 1.3; out.push([w + W / 2, (x, y) => MS.art.glyphAt(p, x, y - z * 0.36, z * 1.25)]); w += W; up = Math.max(up, z);
      });
    }
    return { w, up, dn, draw: (x, y, col) => out.map(([dx, f]) => f(x + dx, y, col)).join('') };
  };
  /* 글자: al m 가운데, s 왼쪽, e 오른쪽 */
  const t = (x, y, s, z = 15, col = INK, al = 'm') => {
    s = say(s); if (s === '') return '';
    let g = lay(s, z), k = z; while (g.w > 350 && k > 8) g = lay(s, k -= 0.5);
    let x0 = al === 's' ? x : al === 'e' ? x - g.w : x - g.w / 2; const want = x0; x0 = Math.max(4, Math.min(356 - g.w, x0));
    boxes.push({ s, x0, x1: x0 + g.w, y0: y - g.up, y1: y + g.dn, moved: Math.abs(x0 - want) > 3 || k < z - 2 });
    return '<g stroke="none" font-weight="700">' + g.draw(x0, y, col) + '</g>';
  };
  const st = (d, col = INK, fill = 'none', w = 2.5, dash) => '<path d="' + d + '" stroke="' + col + '" fill="' + fill + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>';
  const l = (x1, y1, x2, y2, col, w, dash) => st('M' + n1(x1) + ' ' + n1(y1) + 'L' + n1(x2) + ' ' + n1(y2), col, 'none', w, dash);
  const a = (x1, y1, x2, y2, col = INK, w = 2.5) => MS.art.arrow(+n1(x1), +n1(y1), +n1(x2), +n1(y2), col, w);
  const k = (x, y, w, h, fill = C.cream, stroke = 'none', r = 12) => '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" rx="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  const o = (x, y, r, fill = C.yellow, stroke = 'none', w = 2.5) => '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(r) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '"/>';
  const el = (x, y, rx, ry, fill = 'none', stroke = INK, w = 2.5, dash) => '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>';
  /* 알약 모양 글상자. y 는 가운데 */
  const b = (x, y, s, fill = C.cream, z = 16, col = INK) => { const v = say(s); let q = z, g = lay(v, q); while (g.w > 330) g = lay(v, q -= 0.5); const h = g.up + g.dn + 12, w = g.w + 22; x = Math.max(w / 2 + 3, Math.min(357 - w / 2, x)); return k(x - w / 2, y - h / 2, w, h, fill, 'none', Math.min(14, h / 2)) + t(x, y - h / 2 + 6 + g.up, s, q, col); };
  const S = (h, ...p) => '<svg viewBox="0 0 360 ' + h + '" class="pic key" aria-hidden="true">' + MS.art.calm(p.flat(9).join('')) + '</svg>';
  const FILL = [C.sky, C.rose, C.cream, C.mint, C.lav, C.peach];
  /* 계단식 풀이: [식, 다음 화살표 옆 설명] */
  const flow = (items, more = '') => {
    let y = 8, s = '';
    items.forEach(([main, note, fill], i) => {
      const g = lay(say(main), 17), h = g.up + g.dn + 12; s += b(180, y + h / 2, main, fill || FILL[i % 4], 17); y += h;
      if (i < items.length - 1) { s += a(180, y + 3, 180, y + 25, C.grey, 3) + (note ? t(194, y + 19, note, 13, '#b34700', 's') : ''); y += 29; }
    });
    return S(Math.ceil(y + 8), s, more);
  };
  /* 줄마다 왼쪽 → 오른쪽 */
  const rows = (items, o2 = {}) => {
    const h = o2.h || 46, m = o2.m || 150;
    return S(items.length * h + 6, items.map(([p, q, f], i) => { const y = 5 + i * h; return k(4, y, 352, h - 6, i % 2 ? '#fff' : '#f6f8fd', '#e4e9f5') + t(m / 2 + 4, y + h / 2 + 2, p, o2.z || 16) + (o2.no ? '' : a(m + 4, y + h / 2 - 3, m + 26, y + h / 2 - 3, C.grey, 3)) + t((m + 384) / 2, y + h / 2 + 2, q, o2.z || 16, f || '#1f5fe0'); }));
  };
  /* 표. ws: 칸 너비들 */
  const tb = (x, y, ws, h, data, fills = {}) => data.map((r, i) => { let X = x; return r.map((v, j) => { const c = k(X, y + i * h, ws[j], h, fills[i + ',' + j] || fills['r' + i] || fills['c' + j] || '#fff', '#8d99b8', 0) + t(X + ws[j] / 2, y + i * h + h / 2 + 5, v, fills.z || 15); X += ws[j]; return c; }).join(''); }).join('');
  /* 수직선 */
  const nl = (y, lo, hi, q = {}) => {
    const x0 = q.x0 || 24, x1 = q.x1 || 336, X = v => x0 + (v - lo) / (hi - lo) * (x1 - x0), step = q.step || 1; let s = a(x0 - 14, y, x1 + 16, y, INK, 2.5);
    for (let v = lo; v <= hi + 1e-9; v += step) s += l(X(v), y - 5, X(v), y + 5, INK, 2) + (q.lab === false ? '' : t(X(v), y + 21, String(v), 13, '#5b6785'));
    return { s, X, dot: (v, c = C.red, open) => o(X(v), y, 6, open ? '#fff' : c, c, 3), bar: (p, r, c = C.blue, dy = 0) => l(X(p), y + dy, X(r), y + dy, c, 6), hop: (p, r, lab, c = C.blue, h = 30) => { const m = (X(p) + X(r)) / 2, g = X(r) > X(p) ? 1 : -1; return st('M' + n1(X(p)) + ' ' + (y - 7) + 'Q' + n1(m) + ' ' + (y - 7 - 2 * h) + ' ' + n1(X(r)) + ' ' + (y - 7), c, 'none', 3) + st('M' + n1(X(r) - g * 10) + ' ' + (y - 15) + 'L' + n1(X(r)) + ' ' + (y - 7) + 'L' + n1(X(r) + g * 1) + ' ' + (y - 19), c, 'none', 3) + t(m, y - 12 - h, lab, 14, c); } };
  };
  /* 좌표 화면: 그래프와 도형을 모두 그림. r = [x0, x1, y0, y1], eq 이면 가로세로 같은 비율 */
  const V = (bx, by, bw, bh, r, eq) => {
    let kx = bw / (r[1] - r[0]), ky = bh / (r[3] - r[2]); if (eq) kx = ky = Math.min(kx, ky);
    const cx = bx + bw / 2, cy = by + bh / 2, mx = (r[0] + r[1]) / 2, my = (r[2] + r[3]) / 2, X = x => cx + (x - mx) * kx, Y = y => cy - (y - my) * ky, P = p => [X(p[0]), Y(p[1])];
    const dir = (p, q) => Math.atan2(Y(q[1]) - Y(p[1]), X(q[0]) - X(p[0]));
    const v = {
      X, Y,
      ax: (xl = 'x', yl = 'y') => a(bx, Y(0), bx + bw, Y(0), '#7a86a3', 2) + a(X(0), by + bh, X(0), by, '#7a86a3', 2) + t(bx + bw, Y(0) + 16, xl, 13, '#5b6785', 'e') + t(X(0) + 8, by + 11, yl, 13, '#5b6785', 's'),
      f: (fn, col = C.blue, p = r[0], q = r[1], dash, w = 3.5) => { let d = '', on = false; for (let i = 0; i <= 160; i++) { const x = p + (q - p) * i / 160, y = fn(x); if (!Number.isFinite(y) || y < r[2] - 1e-9 || y > r[3] + 1e-9) { on = false; continue; } d += (on ? 'L' : 'M') + n1(X(x)) + ' ' + n1(Y(y)); on = true; } return d ? st(d, col, 'none', w, dash) : ''; },
      area: (fn, p, q, fill = C.yellow, g = () => 0) => { const N = 60, xs = Array.from({ length: N + 1 }, (_, i) => p + (q - p) * i / N); return '<path d="M' + xs.map(x => n1(X(x)) + ' ' + n1(Y(fn(x)))).join('L') + 'L' + xs.reverse().map(x => n1(X(x)) + ' ' + n1(Y(g(x)))).join('L') + 'Z" fill="' + fill + '" fill-opacity=".65"/>'; },
      pl: (ps, fill = '#d9ecff', col = INK, w = 3) => st('M' + ps.map(p => P(p).map(n1).join(' ')).join('L') + 'Z', col, fill, w),
      ln: (p, q, col = INK, w = 3, dash) => l(...P(p), ...P(q), col, w, dash),
      ar: (p, q, col = INK, w = 3) => a(...P(p), ...P(q), col, w),
      /* 변: 이름표, t 같은 변 표시 개수, side ±1 이름표 쪽 */
      sg: (p, q, lab = '', col = INK, u = {}) => { const A = P(p), B = P(q), L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, e = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [e[1] * (u.side || 1), -e[0] * (u.side || 1)], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; let s = l(...A, ...B, col, u.w || 3, u.d); for (let i = 0; i < (u.t || 0); i++) { const g = (i - (u.t - 1) / 2) * 5, z = [m[0] + e[0] * g, m[1] + e[1] * g]; s += l(z[0] - n[0] * 6, z[1] - n[1] * 6, z[0] + n[0] * 6, z[1] + n[1] * 6, C.red, 2.5); } const g = lab === '' ? 0 : lay(say(lab), u.z || 15).w / 2; return s + t(m[0] + n[0] * (9 + g), m[1] + n[1] * 14 + 5, lab, u.z || 15, col === INK ? '#1f5fe0' : col); },
      an: (c, p, q, lab = '', col = C.orange, R = 20, z = 14) => { const A = P(c), s1 = dir(c, p); let d = dir(c, q) - s1; while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI; const g = u => n1(A[0] + R * Math.cos(u)) + ' ' + n1(A[1] + R * Math.sin(u)), D = R + 6 + lay(say(lab), z).w / 2, m = s1 + d / 2; return '<path d="M' + A.map(n1).join(' ') + 'L' + g(s1) + 'A' + R + ' ' + R + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + g(s1 + d) + 'Z" fill="' + col + '" fill-opacity=".35" stroke="' + col + '" stroke-width="2"/>' + t(A[0] + D * Math.cos(m), A[1] + D * Math.sin(m) + 5, lab, z, '#b34700'); },
      ra: (c, p, q, z = 10) => { const A = P(c), u = dir(c, p), w = dir(c, q), e = [z * Math.cos(u), z * Math.sin(u)], g = [z * Math.cos(w), z * Math.sin(w)]; return st('M' + n1(A[0] + e[0]) + ' ' + n1(A[1] + e[1]) + 'l' + n1(g[0]) + ' ' + n1(g[1]) + 'l' + n1(-e[0]) + ' ' + n1(-e[1]), C.red, 'none', 2); },
      ci: (c, R, fill = 'none', col = INK, dash, w = 3) => el(X(c[0]), Y(c[1]), R * kx, R * ky, fill, col, w, dash),
      dt: (p, lab = '', dx = 0, dy = -10, col = C.red, z = 15) => o(X(p[0]), Y(p[1]), 4.5, col) + t(X(p[0]) + dx, Y(p[1]) + dy, lab, z),
      op: (p, col = C.red) => o(X(p[0]), Y(p[1]), 5, '#fff', col, 2.5),
      tx: (p, s, dx = 0, dy = 5, z = 15, col = INK, al) => t(X(p[0]) + dx, Y(p[1]) + dy, s, z, col, al)
    };
    return v;
  };
  const cyl = (x, y, w, h, fill = C.sky) => { const e = w * 0.16; return '<path d="M' + (x - w / 2) + ' ' + y + 'V' + (y + h) + 'A' + w / 2 + ' ' + e + ' 0 0 0 ' + (x + w / 2) + ' ' + (y + h) + 'V' + y + 'Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"/>' + el(x, y, w / 2, e, '#fff'); };
  const cone = (x, y, w, h, fill = C.rose) => '<path d="M' + x + ' ' + y + 'L' + (x - w / 2) + ' ' + (y + h) + 'A' + w / 2 + ' ' + w * 0.16 + ' 0 0 0 ' + (x + w / 2) + ' ' + (y + h) + 'Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + st('M' + (x - w / 2) + ' ' + (y + h) + 'A' + w / 2 + ' ' + w * 0.16 + ' 0 0 1 ' + (x + w / 2) + ' ' + (y + h), '#7a86a3', 'none', 1.8, 1);
  const sph = (x, y, r, fill = C.mint) => o(x, y, r, fill, INK) + st('M' + (x - r) + ' ' + y + 'A' + r + ' ' + r * 0.28 + ' 0 0 0 ' + (x + r) + ' ' + y, INK, 'none', 2) + st('M' + (x - r) + ' ' + y + 'A' + r + ' ' + r * 0.28 + ' 0 0 1 ' + (x + r) + ' ' + y, '#7a86a3', 'none', 1.8, 1);
  /* 저울 */
  const scale = (x, y, L, R) => st('M' + (x - 62) + ' ' + y + 'H' + (x + 62) + 'M' + x + ' ' + y + 'V' + (y + 26) + 'M' + (x - 20) + ' ' + (y + 26) + 'h40', INK, 'none', 3.5) + st('M' + (x - 88) + ' ' + (y - 4) + 'h52M' + (x + 36) + ' ' + (y - 4) + 'h52', INK, 'none', 4) + b(x - 62, y - 22, L, C.sky, 16) + b(x + 62, y - 22, R, C.rose, 16);
  const X = { wide: (s, z) => lay(say(s), z).w, S, t, b, k, a, l, o, el, st, flow, rows, tb, nl, V, cyl, cone, sph, scale, say, F: FILL, I: INK, B: '#1f5fe0', R: '#e03a4e', O: '#b34700', GR: '#13845a', PU: '#7a4be0', GY: '#5b6785', sk: C.sky, pk: C.rose, yl: C.cream, ye: C.yellow, mn: C.mint, lv: C.lav, pc: C.peach, C };
  MS.keyLib = X; MS.keyArt = {};
  /* f 를 lang 말로 그림. 글자 자리는 MS.keyBoxes 에 남겨 테스트가 겹침을 검사 */
  MS.keyRun = (f, lang) => { en = lang === 'en'; boxes = []; const s = f ? f() : ''; MS.keyBoxes = boxes; en = false; return s; };
  MS.keyFig = (id, i, lang) => MS.keyRun(MS.keyArt[id] && MS.keyArt[id][i], lang);
})(typeof window !== 'undefined' ? window : globalThis);
