/* 자료실: 실제 표와 상수 모음. 글은 js/content/ref-*.js (REF), 원소는 js/content/ptable.js (ELS)
     @이름 | 이모지 | 제목 // Title
     = 단원:주제번호,…            그 주제와 그 주제를 쓰는 응용·심화 화면에서 바로 열림
     > 읽는 법 // how to read      # 작은 제목 // subheading      ! 주의 // note
     | 머리 | 머리~Head            표의 머리줄 (새 표가 시작됨)
     - 칸 | 한국어~English | …      표의 줄 (머리줄은 없어도 됨). 한글이 없는 칸은 두 말에 같이 쓰고, ~ 는 범위(1~5)
     * ptable · trends · shells · codon · trig · hr · plot …   모양이 따로 있는 자료
   분수는 칸을 가르는 | 대신 ∣ 로 {위∣아래}. 칸 앞의 %flame 같은 말은 WHMIS 그림 */
(function (G) {
  const MS = G.MS, L = MS.L, K = MS.picKinds.KIND, { S, t, V, o, st, I, GY } = MS.keyLib;
  const HAN = /[가-힣]/, two = s => { const i = s.lastIndexOf(' // '); return i < 0 ? L(s, s) : L(s.slice(0, i).trim(), s.slice(i + 4).trim()); };
  const cell = s => { s = s.trim().replace(/\{([^{}∣]+)∣([^{}]+)\}/g, '{$1|$2}').replace(/(\d) (?=\d{3}(?!\d))| (?=[×–−] ?10)|(× )(?=10)/g, (m, a, b) => (a || (b ? '×' : '')) + '\u00a0'); const i = s.lastIndexOf('~'); return HAN.test(s) && i >= 0 ? L(s.slice(0, i).trim(), s.slice(i + 1).trim()) : L(s, s.replace(/~/g, '–')); };
  const cells = s => s.slice(1).split(/ \|(?: |$)/).map(cell);

  /* ---------- 원소 / elements ---------- */
  const els = (G.ELS || '').trim().split('\n').map((s, i) => { const p = s.split('|'); return { z: i + 1, sym: p[0], ko: p[1], en: p[2], mass: p[3], cat: p[4], eneg: p[5], ie: p[6], rad: p[7], shell: p[8].split('.').map(Number), conf: p[9].replace(/_/g, ' ') }; });
  const NOBLE = [0, 2, 10, 18, 36, 54, 86, 118];
  els.forEach(e => { const r = e.row = NOBLE.findIndex(n => e.z <= n), k = e.z - NOBLE[r - 1], f = r > 5 && k > 2 && k < 18; e.f = f; e.col = f ? k : r === 1 ? (k === 1 ? 1 : 18) : r < 4 ? (k < 3 ? k : k + 10) : r < 6 ? k : k < 3 ? k : k - 14; });
  const CAT = { a: [L('알칼리 금속', 'Alkali metal'), '#ffc9c2'], e: [L('알칼리 토금속', 'Alkaline earth metal'), '#ffdfb0'], t: [L('전이 금속', 'Transition metal'), '#fff0a8'], p: [L('그 밖의 금속', 'Other metal'), '#d3ecc0'], m: [L('준금속', 'Metalloid'), '#b9ead9'], n: [L('비금속', 'Non-metal'), '#bfe3fb'], h: [L('할로젠', 'Halogen'), '#c9d2ff'], g: [L('비활성 기체', 'Noble gas'), '#e3cdfb'], l: [L('란타넘족', 'Lanthanide'), '#fbd3e6'], c: [L('악티늄족', 'Actinide'), '#f0d5cc'], u: [L('성질을 아직 모름', 'Not yet known'), '#e6e8ef'] };
  const GAS = 'H He N O F Ne Cl Ar Kr Xe Rn'.split(' '), LIQ = ['Br', 'Hg'];
  const state = e => (GAS.includes(e.sym) ? L('기체', 'gas') : LIQ.includes(e.sym) ? L('액체', 'liquid') : e.z > 99 ? L('너무 적게 만들어 아직 모름', 'not known, too little made') : L('고체', 'solid'));
  const sup = s => s.replace(/([spdf])(\d+)/g, '$1<sup>$2</sup>');
  const HEAT = { eneg: [L('전기 음성도', 'Electronegativity'), 0.7, 4, ''], ie: [L('이온화 에너지', 'Ionization energy'), 375, 2400, ' kJ/mol'], rad: [L('원자 반지름', 'Atomic radius'), 30, 235, ' pm'] };
  const heat = (e, k) => { const v = +e[k], h = HEAT[k]; if (!(v > 0)) return '#eceef3'; const q = Math.max(0, Math.min(1, (v - h[1]) / (h[2] - h[1]))); return 'hsl(' + Math.round(205 - 190 * q) + ' 85% ' + Math.round(90 - 16 * q) + '%)'; };
  const info = (e, H) => { const { T, P } = H, row = (a, b) => '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>', v = (x, u) => (x === '-' ? '—' : x + u);
    const rad = e.mass[0] === '[';
    return '<div class="elhead" style="background:' + CAT[e.cat][1] + '"><b>' + e.sym + '</b><span><strong>' + T(e.ko, e.en) + '</strong><small>' + T(e.en, '') + ' ' + P(CAT[e.cat][0]) + '</small></span></div><dl class="elinfo">' +
      row(T('원자번호 = 양성자 수', 'Atomic number = protons'), e.z) + row(rad ? T('가장 오래가는 동위 원소의 질량수', 'Mass number of longest-lived isotope') : T('원자량 = 몰 질량', 'Atomic mass = molar mass'), rad ? e.mass : e.mass + ' g/mol') +
      row(T('자리', 'Place'), T(e.row + '주기 ' + (e.f ? CAT[e.cat][0].ko : e.col + '족'), 'Period ' + e.row + ', ' + (e.f ? CAT[e.cat][0].en.toLowerCase() + ' row' : 'group ' + e.col))) + row(T('실온에서', 'At room temperature'), P(state(e))) +
      row(T('껍질마다 전자', 'Electrons in each shell'), e.shell.join(', ')) + row(T('전자 배치', 'Electron configuration'), sup(e.conf)) +
      row(T('전기 음성도', 'Electronegativity'), v(e.eneg, '')) + row(T('이온화 에너지', 'Ionization energy'), v(e.ie, ' kJ/mol')) + row(T('원자 반지름', 'Atomic radius'), v(e.rad, ' pm')) + '</dl>' +
      (rad ? '<p class="small muted">' + T('안정한 동위 원소가 없는 방사성 원소예요.', 'Radioactive: it has no stable isotope.') + '</p>' : ''); };
  const ptable = H => { const { T, P } = H, box = (c, r, h) => h.replace('>', ' style="grid-column:' + c + ';grid-row:' + r + '">');
    return '<div class="pt"><div class="ptbar"><input type="search" class="ptq" maxlength="20" placeholder="' + T('찾기: 철, Fe, 26', 'Find: iron, Fe, 26') + '" aria-label="' + T('원소 찾기', 'Find an element') + '"><label>' + T('색으로 보기', 'Colour by') + ' <select class="pth"><option value="">' + T('원소의 무리', 'Element family') + '</option>' + Object.keys(HEAT).map(k => '<option value="' + k + '">' + P(HEAT[k][0]) + '</option>').join('') + '</select></label></div>' +
      '<div class="elbox" aria-live="polite">' + info(els[5], H) + '</div>' +
      '<p class="small muted ptswipe">👉 ' + T('표를 옆으로 밀면 18족까지 보여요.', 'Swipe the table sideways to see all 18 groups.') + '</p><div class="ptwrap" tabindex="0" role="group" aria-label="' + T('주기율표', 'Periodic table') + '"><div class="ptgrid">' +
      Array.from({ length: 18 }, (_, i) => box(i + 2, 1, '<i>' + (i + 1) + '</i>')).join('') + Array.from({ length: 7 }, (_, i) => box(1, i + 2, '<i>' + (i + 1) + '</i>')).join('') +
      els.map(e => '<button data-el="' + e.z + '" style="grid-column:' + (e.col + 1) + ';grid-row:' + (e.f ? e.row + 4 : e.row + 1) + ';background:' + CAT[e.cat][1] + '" aria-label="' + e.z + ' ' + T(e.ko, e.en) + '"><small>' + e.z + '</small><b>' + e.sym + '</b><span' + (T(e.ko, e.en).length > T(5, 9) ? ' class="long"' : '') + '>' + T(e.ko, e.en) + '</span><em>' + e.mass + '</em></button>').join('') +
      box(4, 7, '<u>57–71<br>↓</u>') + box(4, 8, '<u>89–103<br>↓</u>') + '<s style="grid-row:9;grid-column:1/20"></s></div></div>' +
      '<div class="ptkey">' + Object.values(CAT).map(c => '<span><i style="background:' + c[1] + '"></i>' + P(c[0]) + '</span>').join('') + '</div></div>'; };
  const ptOn = (root, H) => root.querySelectorAll('.pt').forEach(pt => {
    const out = pt.querySelector('.elbox'), wrap = pt.querySelector('.ptwrap'), q = pt.querySelector('.ptq'), sel = pt.querySelector('.pth'), key = pt.querySelector('.ptkey'), keep = key.innerHTML, btn = z => pt.querySelector('[data-el="' + z + '"]');
    const pick = (z, move) => { pt.querySelectorAll('.on').forEach(x => x.classList.remove('on')); const b = btn(z); b.classList.add('on'); out.innerHTML = info(els[z - 1], H); if (move) wrap.scrollTo({ left: b.offsetLeft - wrap.clientWidth / 2 + b.offsetWidth / 2 }); };
    pt.onclick = e => { const b = e.target.closest('[data-el]'); if (b) pick(+b.dataset.el); };
    q.oninput = () => { const s = q.value.trim().toLowerCase(), all = f => els.find(f); if (!s) return; const e = all(x => String(x.z) === s) || all(x => x.sym.toLowerCase() === s) || all(x => x.ko === s || x.en.toLowerCase() === s) || all(x => x.ko.startsWith(s) || x.en.toLowerCase().startsWith(s)); if (e) pick(e.z, true); else out.innerHTML = '<p class="muted">' + H.T('그런 원소를 찾지 못했어요. 이름, 기호, 번호를 확인해 보세요.', 'No such element. Check the name, symbol or number.') + '</p>'; };
    sel.onchange = () => { const k = sel.value; els.forEach(e => { const b = btn(e.z); b.style.background = k ? heat(e, k) : CAT[e.cat][1]; b.querySelector('em').textContent = k ? (e[k] === '-' ? '—' : e[k]) : e.mass; });
      key.innerHTML = k ? '<span><i style="background:' + heat({ [k]: HEAT[k][1] }, k) + '"></i>' + H.T('작음', 'small') + '</span><span><i style="background:' + heat({ [k]: HEAT[k][2] }, k) + '"></i>' + H.T('큼', 'large') + '</span><span><i style="background:#eceef3"></i>' + H.T('값 없음', 'no value') + '</span><span>' + H.T('칸 아래의 수', 'Number at the bottom') + ': ' + H.P(HEAT[k][0]) + HEAT[k][3] + '</span>' : keep; };
    btn(6).classList.add('on'); });

  /* ---------- 표 / tables ---------- */
  const N = s => L(String(s), String(s)), tab = (head, rows) => ({ k: 'table', head, rows });
  const trends = () => tab([N('Z'), L('원소', 'Element'), L('전기 음성도', 'Electronegativity'), L('이온화 에너지 (kJ/mol)', 'Ionization energy (kJ/mol)'), L('원자 반지름 (pm)', 'Atomic radius (pm)')], els.filter(e => e.z < 21 || [35, 36, 37, 38, 53, 54, 55, 56].includes(e.z)).map(e => [N(e.z), L(e.sym + ' ' + e.ko, e.sym + ' ' + e.en.toLowerCase()), ...[e.eneg, e.ie, e.rad].map(v => N(v === '-' ? '—' : v))]));
  const shells = () => tab([N('Z'), L('원소', 'Element'), L('껍질마다 전자', 'Shells'), L('전자 배치', 'Configuration')], els.slice(0, 36).map(e => [N(e.z), L(e.sym + ' ' + e.ko, e.sym + ' ' + e.en.toLowerCase()), N(e.shell.join(', ')), N(e.conf.replace(/([spdf])(\d+)/g, '$1^$2'))]));
  const trig = () => { const f = v => N(v.toFixed(3)), r = a => { const x = a * Math.PI / 180; return [N(a + '°'), f(Math.sin(x)), f(Math.cos(x)), a === 90 ? N('—') : f(Math.tan(x))]; }, h = [L('각', 'Angle'), N('sin'), N('cos'), N('tan')]; return tab([...h, ...h], Array.from({ length: 10 }, (_, i) => [...r(i * 5), ...(i * 5 + 45 <= 90 ? r(i * 5 + 45) : [])])); };
  const AA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', THREE = { A: 'Ala 알라닌', R: 'Arg 아르지닌', N: 'Asn 아스파라진', D: 'Asp 아스파트산', C: 'Cys 시스테인', Q: 'Gln 글루타민', E: 'Glu 글루탐산', G: 'Gly 글라이신', H: 'His 히스티딘', I: 'Ile 아이소류신', L: 'Leu 류신', K: 'Lys 라이신', M: 'Met 메싸이오닌', F: 'Phe 페닐알라닌', P: 'Pro 프롤린', S: 'Ser 세린', T: 'Thr 트레오닌', W: 'Trp 트립토판', Y: 'Tyr 타이로신', V: 'Val 발린', '*': '멈춤' };
  const codon = a => { const i = [...a].reduce((n, c) => n * 4 + 'UCAG'.indexOf(c), 0); return AA[i]; };
  const codons = () => tab([L('첫째', '1st'), N('U'), N('C'), N('A'), N('G'), L('셋째', '3rd')], [...'UCAG'].flatMap(x => [...'UCAG'].map(z => [N(x), ...[...'UCAG'].map(y => { const c = codon(x + y + z), s = x + y + z + ' '; return c === '*' ? L(s + '멈춤', s + 'STOP') : L(s + THREE[c], s + THREE[c].slice(0, 3)); }), N(z)])));

  /* ---------- 그래프 / graphs ---------- */
  const COL = ['#2f6bff', '#e03a4e', '#13845a', '#b34700'], ticks = (a, b) => { const s = [1, 2, 2.5, 5, 10, 20, 25, 50, 100].find(x => (b - a) / x <= 6), out = []; for (let v = Math.ceil(a / s) * s; v <= b; v += s) out.push(v); return out; };
  const axes = (v, r, xs, ys, xl, yl) => xs.map(([x, s]) => st('M' + v.X(x).toFixed(1) + ' ' + v.Y(r[2]) + 'V' + v.Y(r[3]), '#e1e6f2', 'none', 1) + t(v.X(x), v.Y(r[2]) + 17, s, 12, GY)).join('') + ys.map(([y, s]) => st('M' + v.X(r[0]) + ' ' + v.Y(y).toFixed(1) + 'H' + v.X(r[1]), '#e1e6f2', 'none', 1) + t(v.X(r[0]) - 5, v.Y(y) + 4, s, 12, GY, 'e')).join('') + st('M' + v.X(r[0]) + ' ' + v.Y(r[3]) + 'V' + v.Y(r[2]) + 'H' + v.X(r[1]), I, 'none', 2) + t((v.X(r[0]) + v.X(r[1])) / 2, v.Y(r[2]) + 35, xl, 13) + t(8, 18, yl, 13, I, 's');
  const sl = s => { const c = cell(s); return c.ko + '//' + c.en; };
  K.refplot = s => { const [xl, yl, xr, yr, ser] = s.split(' | '), r = [...xr.split(','), ...yr.split(',')].map(Number), v = V(44, 30, 300, 210, r), list = ser.split(' ; ');
    return S(300 + Math.ceil(list.length / 3) * 20, axes(v, r, ticks(r[0], r[1]).map(x => [x, String(x)]), ticks(r[2], r[3]).map(y => [y, String(y)]), sl(xl), sl(yl)) + list.map((p, i) => { const j = p.lastIndexOf(':'), pts = p.slice(j + 1).trim().split(' ').map(q => q.split(',').map(Number)), c = COL[i], one = list.length === 1;
      return st('M' + pts.map(q => v.X(q[0]).toFixed(1) + ' ' + v.Y(q[1]).toFixed(1)).join('L'), c, 'none', 3) + pts.map(q => o(v.X(q[0]), v.Y(q[1]), 4, c)).join('') + o(one ? 52 : 52 + (i % 3) * 104, 295 + Math.floor(i / 3) * 20, 5, c) + t(one ? 62 : 62 + (i % 3) * 104, 300 + Math.floor(i / 3) * 20, sl(p.slice(0, j)), 13, I, 's'); }).join('')); };
  /* 별의 색과 밝기: 자료실의 실제 별 표에서 읽음 */
  const NAMES = { Sun: 's', 'Sirius A': 'e', 'Sirius B': 's', Betelgeuse: 'e', Rigel: 's', Vega: 's', 'Proxima Centauri': 'e', Arcturus: 'e', Spica: 's', Aldebaran: 's' };
  K.hr = () => { const r = [-4.5, -3.4, -4, 6], v = V(50, 30, 295, 260, r), num = s => +String(s).replace(/[^\d.]/g, ''), X = T => -Math.log10(T), rows = sheet('stars').parts.find(p => p.k === 'table' && p.head[2].en.startsWith('Temp')).rows;
    const col = T => (T > 15000 ? '#8fb4ff' : T > 9000 ? '#bcd6ff' : T > 7300 ? '#eef3ff' : T > 6000 ? '#fff6cf' : T > 5200 ? '#ffe066' : T > 3750 ? '#ffae57' : '#ff6f5e');
    return S(340, axes(v, r, [30000, 20000, 10000, 6000, 4000, 3000].map(T => [X(T), T.toLocaleString('en').replace(',', ' ')]), [-4, -2, 0, 2, 4, 6].map(y => [y, y === 0 ? '1' : '10^(' + (y < 0 ? '−' : '') + Math.abs(y) + ')']), '← 뜨거움   겉 온도 (K)   덜 뜨거움 →//← hotter   surface temperature (K)   cooler →', '광도 (태양 = 1)//luminosity (Sun = 1)') +
      st('M' + [[-4.48, 4.9], [-4.2, 3], [-3.95, 1.3], [-3.76, 0], [-3.6, -1.2], [-3.45, -3]].map(p => v.X(p[0]).toFixed(1) + ' ' + v.Y(p[1]).toFixed(1)).join('L'), '#e6ebff', 'none', 22) + t(v.X(-3.95), v.Y(-0.5), '주계열//main sequence', 12.5, GY) + t(v.X(-3.56), v.Y(3.3), '거성//giants', 12.5, GY) + t(v.X(-3.75), v.Y(5.5), '초거성//supergiants', 12.5, GY) + t(v.X(-4.22), v.Y(-2.5), '백색 왜성//white dwarfs', 12.5, GY) +
      rows.map(w => { const T = num(w[2].en), lum = Math.log10(num(w[3].en)), x = v.X(X(T)), y = v.Y(lum), side = NAMES[w[0].en]; return o(x, y, lum > 4 ? 9 : lum > 2 ? 7 : lum < -2 ? 3.5 : 5, col(T), I, 1.2) + (side ? t(x + (side === 's' ? 11 : -11), y + (w[0].en === 'Vega' ? 0 : w[0].en === 'Sirius A' ? 9 : 5), w[0].ko + '//' + w[0].en.replace(' Centauri', ''), 11.5, I, side) : ''); }).join('')); };

  /* ---------- WHMIS 그림 ---------- */
  const FL = 'M50 22C54 33 66 37 64 52C63 61 57 65 50 65C42 65 36 60 36 51C36 44 41 42 42 35C45 38 46 41 46 44C50 38 52 31 50 22Z', WH = {
    flame: '<path d="' + FL + '"/><path d="M34 70H66" stroke="#111" stroke-width="4"/>',
    oxid: '<path d="M50 14C53 24 62 27 61 38C60 46 56 49 50 49C44 49 39 45 39 38C39 32 43 30 44 25C48 29 51 23 50 14Z"/><circle cx="50" cy="59" r="12" fill="none" stroke="#111" stroke-width="5"/><path d="M36 76H64" stroke="#111" stroke-width="4"/>',
    gas: '<path d="M24 60L62 34Q72 29 75 36Q77 43 69 48L32 71Q26 73 23 68Q21 63 24 60Z"/>',
    bomb: '<circle cx="46" cy="58" r="13"/><path d="M52 46L60 34M62 30l8 -6M66 36l10 1M54 28l-2 -9M40 40l-8 -12M30 50l-10 -4M60 62l12 6M56 70l6 8" stroke="#111" stroke-width="4" fill="none"/>',
    corr: '<path d="M26 32L46 26L48 31L28 38ZM74 32L54 26L52 31L72 38ZM22 66H46V72H22ZM56 62Q66 55 78 62V70H56Z"/><path d="M44 36v6M44 47v5M56 36v5M56 46v5M34 58l4 6M66 50l3 4" stroke="#111" stroke-width="3"/>',
    skull: '<path d="M50 22C37 22 31 31 32 41C32 47 36 50 39 52V59H61V52C64 50 68 47 68 41C69 31 63 22 50 22Z"/><circle cx="43" cy="40" r="5" fill="#fff"/><circle cx="57" cy="40" r="5" fill="#fff"/><path d="M50 46l-3 6h6Z" fill="#fff"/><path d="M28 62L72 78M72 62L28 78" stroke="#111" stroke-width="5"/>',
    health: '<circle cx="50" cy="26" r="9"/><path d="M30 74V54Q31 38 50 38Q69 38 70 54V74Z"/><path d="M50 44l3 9 9 -4 -4 8 9 4 -9 4 4 8 -9 -4 -3 8 -3 -8 -9 4 4 -8 -9 -4 9 -4 -4 -8 9 4Z" fill="#fff"/>',
    excl: '<path d="M44 22H56L54 58H46Z"/><circle cx="50" cy="69" r="6.5"/>',
    bio: '<g fill="none" stroke="#111" stroke-width="6"><circle cx="50" cy="35" r="14"/><circle cx="36" cy="60" r="14"/><circle cx="64" cy="60" r="14"/></g><path d="M44 17H56V27H44ZM17 66l6 -9 8 6 -7 9ZM83 66l-6 -9 -8 6 7 9Z" fill="#fff"/><circle cx="50" cy="52" r="5" fill="#fff"/><circle cx="50" cy="52" r="10" fill="none" stroke="#111" stroke-width="3"/>' };
  const sign = k => '<svg class="whm" viewBox="0 0 100 100" aria-hidden="true">' + (k === 'bio' ? '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#111" stroke-width="5"/>' : '<path d="M50 3L97 50L50 97L3 50Z" fill="#fff" stroke="#d6202b" stroke-width="6" stroke-linejoin="round"/>') + WH[k] + '</svg>';

  /* ---------- 읽기 / parse ---------- */
  const sheets = []; let s, tb;
  (G.REF || []).join('\n').split('\n').forEach(x => { x = x.trim(); if (!x) return; const fail = m => { throw new Error('ref: ' + (s && s.id) + ' ' + m + ' ' + x.slice(0, 60)); }, c = x[0], v = x.slice(1).trim();
    if (c === '@') { const p = v.split(' | '); if (p.length !== 3) fail('제목'); s = { id: p[0], emo: p[1], name: two(p[2]), at: [], parts: [] }; tb = null; if (sheets.some(y => y.id === s.id)) fail('두 번'); sheets.push(s); return; }
    if (!s) fail('시작'); const add = (k, d) => s.parts.push({ k, t: d });
    if (c === '=') v.split(' ').forEach(p => { const [u, n] = p.split(':'), un = MS.unit(u); if (!un) fail('단원 ' + u); n.split(',').forEach(i => { if (!un.topics[i - 1]) fail('주제 ' + p); s.at.push(u + '/' + (i - 1)); }); });
    else if (c === '>') add('how', two(v)); else if (c === '!') add('note', two(v)); else if (c === '#') { add('sub', two(v)); tb = null; }
    else if (c === '|') s.parts.push(tb = tab(cells(x), []));
    else if (c === '-') { const r = cells(x); if (!tb) s.parts.push(tb = tab([], [])); if (r.length !== (tb.head.length || tb.rows[0]?.length || r.length)) fail('칸 수 ' + r.length); tb.rows.push(r); }
    else if (c === '*') { const k = v.split(' ')[0], f = { trends, shells, trig, codon: codons }[k]; if (f) s.parts.push(f()); else if (k === 'ptable') s.parts.push({ k }); else if (k === 'hr' || k === 'plot') { const a = v.slice(k.length + 1); s.parts.push({ k: 'pic', fig: { kind: k === 'hr' ? 'hr' : 'refplot', ko: a, en: a } }); } else fail('모양'); }
    else fail('모르는 줄'); });
  const sheet = id => sheets.find(x => x.id === id);

  /* 자료실 첫 화면의 차례 (js/content/ref-order.js) */
  const shelves = [];
  (G.REFORDER || '').split('\n').forEach(x => { x = x.trim(); if (!x) return; const v = x.slice(1).trim(), i = v.indexOf(' | '), sf = shelves[shelves.length - 1];
    if (x[0] === '@') { const [id, emo] = v.slice(0, i).split(' '); shelves.push({ id, emo, name: two(v.slice(i + 3)), groups: [] }); } else if (x[0] === '#') sf.groups.push({ name: two(v), ids: [] });
    else { const y = sheet(v.slice(0, i)); if (!y || y.short) throw new Error('ref 차례: ' + x); y.short = two(v.slice(i + 3)); y.shelf = sf.id; y.grades = [...new Set(y.at.map(a => MS.courses.find(c => c.id === MS.unit(a.split('/')[0]).course).g + 6))].sort((a, b) => a - b); sf.groups[sf.groups.length - 1].ids.push(y.id); } });

  const html = (sh, H) => { const { T, P, fmt } = H, td = (c, i) => { const v = P(c), m = /^%(\w+) /.exec(v); return '<' + (i ? 'td' : 'th scope="row"') + '>' + (m ? sign(m[1]) + fmt(v.slice(m[0].length)) : fmt(c)) + '</' + (i ? 'td' : 'th') + '>'; };
    return sh.parts.map(p => (p.k === 'how' ? '<p class="how">👀 ' + fmt(p.t) + '</p>' : p.k === 'note' ? '<p class="rnote">⚠️ ' + fmt(p.t) + '</p>' : p.k === 'sub' ? '<h5>' + fmt(p.t) + '</h5>' : p.k === 'pic' ? MS.picFig(p.fig, H.lang) : p.k === 'ptable' ? ptable(H) :
      '<div class="rt" tabindex="0" role="group" aria-label="' + T('표', 'Table') + '"><table>' + (p.head.length ? '<thead><tr>' + p.head.map(c => '<th scope="col">' + fmt(c) + '</th>').join('') + '</tr></thead>' : '') + '<tbody>' + p.rows.map(r => '<tr>' + r.map(td).join('') + '</tr>').join('') + '</tbody></table></div>')).join(''); };
  MS.ref = { shelves, sheets, sheet, els, html, on: ptOn, codon, WH: Object.keys(WH), of: (id, tops) => sheets.filter(x => tops.some(i => x.at.includes(id + '/' + i))) };
})(typeof window !== 'undefined' ? window : globalThis);
