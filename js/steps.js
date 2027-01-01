/* 작은 질문 계단: 아는 것에서 응용·심화까지 한 칸씩. 글은 js/content/step*.js (STP)
     @단원   #a1 응용 카드 1 · #d2 심화 카드 2 · #t4 개념 4 (응용·심화에 쓰는데 개념에 없던 내용)
     ? 물음 | 답 :: 까닭 // Question | answer :: reason      ~그림종류 내용 (없어도 됨)
   ~pt 8,10 은 1~20번 주기율표. 적은 번호를 굵게 표시 */
(function (G) {
  const MS = G.MS, L = MS.L, K = MS.picKinds.KIND, X = MS.keyLib, { S, t, k, I } = X, { figOf } = MS.paperText;
  const EL = 'H 수소 Hydrogen,He 헬륨 Helium,Li 리튬 Lithium,Be 베릴륨 Beryllium,B 붕소 Boron,C 탄소 Carbon,N 질소 Nitrogen,O 산소 Oxygen,F 플루오린 Fluorine,Ne 네온 Neon,Na 나트륨 Sodium,Mg 마그네슘 Magnesium,Al 알루미늄 Aluminum,Si 규소 Silicon,P 인 Phosphorus,S 황 Sulfur,Cl 염소 Chlorine,Ar 아르곤 Argon,K 칼륨 Potassium,Ca 칼슘 Calcium'.split(',').map(s => s.split(' '));
  /* 세로줄: 1, 2, 13~18족 */
  const at = n => (n === 1 ? [0, 0] : n === 2 ? [7, 0] : n <= 10 ? [n - 3, 1] : n <= 18 ? [n - 11, 2] : [n - 19, 3]);
  K.pt = s => { const on = (s.match(/\d+/g) || []).map(Number), w = 42, h = 52;
    return S(262, ['1', '2', '13', '14', '15', '16', '17', '18'].map((g, i) => t(33 + i * w, 17, g + '족//' + g, 11.5, '#5b6785')).join('') + EL.map((e, i) => { const [c, r] = at(i + 1), x = 12 + c * w, y = 24 + r * h, hot = on.includes(i + 1);
      return k(x + 1, y + 1, w - 2, h - 2, hot ? '#ffe27a' : c === 7 ? '#efe6ff' : c < 2 && i ? '#ffe9e4' : '#eaf3ff', hot ? '#d1477a' : '#9fb0d4', 5) + t(x + w / 2, y + 14, String(i + 1), 11.5, I) + t(x + w / 2, y + 31, e[0], 16, hot ? '#b3225a' : I) + t(x + w / 2, y + 44, e[1] + '//' + e[2], X.say(e[1] + '//' + e[2]).length > 6 ? 8 : e[1].length > 3 ? 9.5 : 10.5, '#3c4664', w - 5); }).join('') + t(224, 212, '칸 위의 수 = 원자번호 = 양성자 수//number on top = atomic number = protons', 11.5, I) + t(224, 232, '세로줄이 같으면 바깥 전자 수가 같아요//same column = same number of outer electrons', 11.5, '#5b6785')); };
  let u, list = null;
  (G.STP || []).join('\n').split('\n').forEach(s => { s = s.trim(); if (!s) return; const fail = () => { throw new Error('steps: ' + (u && u.id) + ' ' + s.slice(0, 60)); };
    if (s[0] === '@') { u = MS.unit(s.slice(1)); list = null; if (!u) fail(); return; }
    if (s[0] === '#') { const o = u[{ a: 'apply', d: 'deep', t: 'topics' }[s[1]]][s.slice(2) - 1]; if (!o || o.steps) fail(); list = o.steps = { fig: null, qs: [] }; return; }
    if (!list) fail();
    if (s[0] === '~') { list.fig = figOf(s.slice(1)); return; }
    const p = s.slice(2).split(' // ').map(x => /^(.+?) \| (.+?) :: (.+)$/.exec(x)); if (s.slice(0, 2) !== '? ' || p.length !== 2 || !p[0] || !p[1]) fail();
    list.qs.push({ q: L(p[0][1], p[1][1]), a: L(p[0][2], p[1][2]), why: L(p[0][3], p[1][3]) }); });
})(typeof window !== 'undefined' ? window : globalThis);
