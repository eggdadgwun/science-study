/* 공통 도구 / shared helpers */
(function (G) {
  const MS = G.MS = G.MS || { units: [] };

  let seed = null;
  MS.setSeed = s => { seed = s; };
  const rnd = () => {
    if (seed === null) return Math.random();
    seed = (seed * 48271) % 2147483647;
    return seed / 2147483647;
  };
  const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const nz = (a, b) => { let v; do v = int(a, b); while (v === 0); return v; };
  const pick = arr => arr[int(0, arr.length - 1)];
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };

  /* 기약분수 문자열 / reduced fraction */
  const frac = (n, d = 1) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    if (d === 1) return String(n);
    return (n < 0 ? '-' : '') + '{' + Math.abs(n) + '|' + d + '}';
  };

  /* 다항식: poly([3,'x^2'], [-1,'x'], [4,'']) -> 3x^2 - x + 4 */
  const poly = (...terms) => {
    let out = '';
    for (const [c, v] of terms) {
      if (!c) continue;
      const abs = Math.abs(c);
      const body = (abs === 1 && v ? '' : abs) + v;
      out += out ? (c < 0 ? ' - ' : ' + ') + body : (c < 0 ? '-' : '') + body;
    }
    return out || '0';
  };

  /* k√m 간단히 / simplify sqrt(n) */
  const root = (n, coef = 1) => {
    let k = 1, m = n;
    for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) if (m % (i * i) === 0) { k *= i; m /= i * i; }
    k *= coef;
    if (m === 1) return String(k);
    return (k === 1 ? '' : k === -1 ? '-' : k) + '√(' + m + ')';
  };

  const L = (ko, en) => ({ ko, en });
  const same = s => ({ ko: String(s), en: String(s) });
  const lang2 = v => (v && typeof v === 'object') ? v : same(v);

  /* 객관식 문제 만들기. wrongs 중 중복/정답은 제거 / build a 4-choice question */
  const mc = (q, correct, wrongs, explain) => {
    const c = lang2(correct);
    const seen = new Set([c.ko]);
    const list = [c];
    for (const w of wrongs.map(lang2)) {
      if (list.length === 4) break;
      if (!seen.has(w.ko)) { seen.add(w.ko); list.push(w); }
    }
    /* 숫자 정답인데 오답이 모자라면 주변 값으로 채움 */
    for (let k = 1; list.length < 4; k++) {
      const m = /^-?\d+/.exec(c.ko);
      const cand = m ? c.ko.replace(m[0], String(Number(m[0]) + (k % 2 ? 1 : -1) * Math.ceil(k / 2))) : null;
      if (cand === null) throw new Error('not enough distractors: ' + q.ko);
      if (!seen.has(cand)) { seen.add(cand); list.push(c.en === c.ko ? same(cand) : L(cand, c.en.replace(m[0], cand.match(/^-?\d+/)[0]))); }
    }
    const mixed = shuffle(list);
    return { q, choices: mixed, answer: mixed.indexOf(c), explain };
  };

  Object.assign(MS, { rnd, int, nz, pick, shuffle, gcd, frac, poly, root, L, mc });
})(typeof window !== 'undefined' ? window : globalThis);
