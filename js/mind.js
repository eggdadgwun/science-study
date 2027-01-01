/* 마인드맵 요약. js/content/mind*.js 의 글을 주제에 붙이고, 가운데 주제에서 가지가 뻗는 그림으로 보여 줌. 언어는 " // " 로 나눔
   @단원id   #주제 번호   = 한 줄 핵심   - 가지 이름: 잎 ; 잎 ; 잎 (주제마다 세 줄)   ! 헷갈리기 쉬운 점   1~3 예제 번호 + 무엇을 묻나 => 푸는 길과 답 */
(function (G) {
  const MS = G.MS, L = MS.L;
  const two = s => { const i = s.indexOf(' // '); if (i < 0) throw new Error('mind: 영어 없음 ' + s); return [s.slice(0, i).trim(), s.slice(i + 4).trim()]; };
  const split = (s, sep) => { const a = two(s).map(x => { const i = x.indexOf(sep); if (i < 0) throw new Error('mind: "' + sep + '" 없음 ' + s); return [x.slice(0, i).trim(), x.slice(i + sep.length).trim()]; }); return [L(a[0][0], a[1][0]), L(a[0][1], a[1][1])]; };
  let u = null, M = null;
  (G.MIND || []).join('\n').split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    const c = line[0], rest = line.slice(1).trim();
    if (c === '@') { u = MS.unit(rest); if (!u) throw new Error('mind: no unit ' + line); M = null; return; }
    if (c === '#') { const t = u.topics[rest - 1]; if (!t || t.mind) throw new Error('mind: ' + u.id + ' ' + line); M = t.mind = { core: null, arms: [], trap: null, ex: [] }; return; }
    if (!M) throw new Error('mind: 주제 없음 ' + line);
    if (c === '=') M.core = L(...two(rest));
    else if (c === '!') M.trap = L(...two(rest));
    else if (c === '-') { const [h, v] = split(rest, ': '), a = v.ko.split(' ; '), b = v.en.split(' ; '); if (a.length !== b.length) throw new Error('mind: 잎 수가 다름 ' + line); M.arms.push({ h, leaves: a.map((x, i) => L(x, b[i])) }); }
    else if (/[1-3]/.test(c) && line[1] === ' ') { const [q, a] = split(rest, ' => '); M.ex[c - 1] = { q, a }; }
    else throw new Error('mind: 모르는 줄 ' + line);
  });

  const node = (k, head, inner, tag = 'div', attr = '') => '<' + tag + ' class="mnode m' + k + (k % 2 ? ' rt' : '') + (k < 2 ? ' up' : '') + '"' + attr + '><b>' + head + '</b>' + inner + '</' + tag + '>';
  const wrap = (center, nodes, foot) => '<div class="mind"><svg class="mlines" aria-hidden="true"></svg><div class="mcore">' + center + '</div>' + nodes.join('') + (foot || '') + '</div>';
  MS.mind = {
    /* 주제 하나: 가지 셋 + 조심할 점, 아래로 예제 셋 */
    topic: (t, T, fmt) => wrap('<strong>' + fmt(t.h) + '</strong><span>' + fmt(t.mind.core) + '</span>',
      t.mind.arms.map((a, i) => node(i, fmt(a.h), '<ul>' + a.leaves.map(x => '<li>' + fmt(x) + '</li>').join('') + '</ul>')).concat(node(3, '⚠️ ' + T('헷갈리지 않기', 'Watch out'), '<p>' + fmt(t.mind.trap) + '</p>')),
      '<div class="mhub">✏️ ' + T('예제', 'Examples') + '</div><ol class="mex">' + t.mind.ex.map((e, i) => '<li><b><i>' + (i + 1) + '</i>' + fmt(e.q) + '</b><p>' + fmt(e.a) + '</p></li>').join('') + '</ol>'),
    /* 단원 전체: 주제마다 가지 하나, 누르면 그 주제의 마인드맵으로 */
    unit: (u, icon, fmt) => wrap(icon + '<strong>' + fmt(u.title) + '</strong>', u.topics.map((t, i) => node(i, '<i>' + (i + 1) + '</i>' + fmt(t.h), '<p>' + fmt(t.mind.core) + '</p>', 'button', ' data-mind="' + i + '"'))),
    /* 가지 선: 글자 크기와 화면 폭에 따라 칸이 달라지므로 그려진 자리를 재서 이음 */
    lines: root => {
      const paint = box => {
        const B = box.getBoundingClientRect(); if (!B.width) return;
        const at = el => { const r = el.getBoundingClientRect(), x = r.left - B.left, y = r.top - B.top; return { x, y, w: r.width, h: r.height, cx: x + r.width / 2, cy: y + r.height / 2, b: y + r.height, r: x + r.width }; };
        const svg = box.querySelector('.mlines'), c = at(box.querySelector('.mcore')), out = [], n = v => v.toFixed(1);
        const line = (d, color, w) => out.push('<path d="' + d + '" stroke="' + color + '" stroke-width="' + w + '"/>');
        const color = el => getComputedStyle(el).borderTopColor;
        box.querySelectorAll('.mnode').forEach(el => {
          const p = at(el), left = p.cx < c.cx;
          if (p.r < c.x || p.x > c.r) { const x0 = left ? c.x + 6 : c.r - 6, x1 = left ? p.r : p.x, m = (x0 + x1) / 2; line('M' + n(x0) + ' ' + n(c.cy) + 'C' + n(m) + ' ' + n(c.cy) + ' ' + n(m) + ' ' + n(p.cy) + ' ' + n(x1) + ' ' + n(p.cy), color(el), 5); return; }
          const up = p.cy < c.cy, y0 = up ? c.y + 6 : c.b - 6;
          if (p.x < c.cx - 20 && p.r > c.cx + 20) { line('M' + n(c.cx) + ' ' + n(y0) + 'V' + n(up ? p.b : p.y), color(el), 4); return; }
          const y1 = up ? Math.max(p.y, p.b - 24) : p.y + 24, x1 = left ? p.r - 1 : p.x + 1;
          line('M' + n(c.cx) + ' ' + n(y0) + 'L' + n(c.cx) + ' ' + n(up ? y1 + 12 : y1 - 12) + 'Q' + n(c.cx) + ' ' + n(y1) + ' ' + n(x1) + ' ' + n(y1), color(el), 4);
        });
        const hub = box.querySelector('.mhub');
        if (hub) { const h = at(hub), col = color(hub); line('M' + n(c.cx) + ' ' + n(c.b - 6) + 'V' + n(h.y), col, 4);
          const ex = [...box.querySelectorAll('.mex>li')].map(at), row = ex.length > 1 && ex[1].y < ex[0].b;
          ex.forEach(p => { if (row) line(Math.abs(p.cx - h.cx) < 2 ? 'M' + n(h.cx) + ' ' + n(h.b) + 'V' + n(p.y) : 'M' + n(h.cx) + ' ' + n(h.b - 4) + 'C' + n(h.cx) + ' ' + n(p.y - 4) + ' ' + n(p.cx) + ' ' + n(h.b) + ' ' + n(p.cx) + ' ' + n(p.y), col, 3);
            else line('M' + n(h.x + 2) + ' ' + n(h.cy) + 'H14Q6 ' + n(h.cy) + ' 6 ' + n(h.cy + 8) + 'V' + n(p.y + 12) + 'Q6 ' + n(p.y + 20) + ' ' + n(p.x) + ' ' + n(p.y + 20), col, 3); }); }
        svg.setAttribute('viewBox', '0 0 ' + n(B.width) + ' ' + n(B.height)); svg.innerHTML = out.reverse().join('');
      };
      if (MS.mind.watch) MS.mind.watch.disconnect();
      const ro = MS.mind.watch = new ResizeObserver(a => a.forEach(e => paint(e.target)));
      root.querySelectorAll('.mind').forEach(el => ro.observe(el));
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
