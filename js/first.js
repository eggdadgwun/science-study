/* 먼저 알아 둘 말과 기호. 주제마다 개념 설명보다 앞에 보여 줌.
   js/content/first*.js 문법: @단원id   #주제 번호   " 여는 이야기   . 용어 | 뜻 | 덧붙임   , 기호 | 이름 | 왜 이 글자인지 | 덧붙임
   ; 말로 쓴 관계 => 식   1~3 예제 번호 + 계산 전에 할 생각        언어는 " // " 로 나눔
   아래 BASE 는 어느 단원에서나 뜻이 같은 단위, 수학 기호, 원소, 물질. 주제에서 따로 정한 뜻이 늘 먼저 */
(function (G) {
  const MS = G.MS, L = MS.L;
  const two = s => { const i = s.indexOf(' // '); return i < 0 ? [s.trim(), s.trim()] : [s.slice(0, i).trim(), s.slice(i + 4).trim()]; };
  const cells = s => { const [a, b] = two(s).map(x => x.split(' | ').map(y => y.trim())); if (a.length !== b.length) throw new Error('first: 칸 수가 다름 ' + s); return a.map((x, i) => L(x, b[i])); };
  let T = null, u = null;
  (G.FIRST || []).join('\n').split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    const c = line[0], rest = line.slice(1).trim();
    if (c === '@') { u = MS.unit(rest); if (!u) throw new Error('first: no unit ' + line); T = null; return; }
    if (c === '#') { const t = u.topics[rest - 1]; if (!t || t.first) throw new Error('first: ' + u.id + ' ' + line); T = t.first = { words: [], syms: [], forms: [], think: {} }; return; }
    if (!T) throw new Error('first: 주제 없음 ' + line);
    if (c === '"') T.open = L(...two(rest));
    else if (c === '.') { const [w, d, n] = cells(rest); T.words.push({ w, d, n }); }
    else if (c === ',') { const [k, name, why, note] = cells(rest); T.syms.push({ k, name, why, note, keys: [...new Set((k.ko + ' ' + k.en).split(' '))] }); }
    else if (c === ';') { const [a, b] = two(rest).map(s => { const i = s.lastIndexOf(' => '); if (i < 0) throw new Error('first: => 없음 ' + line); return [s.slice(0, i), s.slice(i + 4)]; }); T.forms.push({ say: L(a[0], b[0]), f: L(a[1], b[1]) }); }
    else if (/[1-5]/.test(c) && line[1] === ' ') T.think[c - 1] = L(...two(rest));
    else throw new Error('first: 모르는 줄 ' + line);
  });
  /* 본문 뒤에 따로 있던 용어 가운데 위에서 풀지 않은 것도 앞으로 옮김 */
  MS.units.forEach(u => u.topics.forEach((t, i) => { if (!t.first) return; const has = new Set(t.first.words.flatMap(x => [x.w.ko, x.w.en.toLowerCase()])); const syn = s => s.replace(/\(.*\)/, '').trim();
    u.terms.filter(x => x.topic === i && !has.has(x.w.ko) && !has.has(syn(x.w.ko)) && !has.has(x.w.en.toLowerCase())).forEach(x => t.first.words.push({ w: x.w, d: x.d })); }));

  const table = s => { const o = new Map(); s.trim().split('\n').forEach(l => { const [k, a, b] = l.trim().split(' | '); k.split(' ').forEach(x => o.set(x, L(a, b))); }); return o; };
  /* 수 바로 뒤에 오는 단위 */
  const UNIT = table(`
m | 미터, 길이의 단위 | metre, a unit of length
km | 킬로미터, 1000 m | kilometre, 1000 m
cm | 센티미터, 100분의 1 m | centimetre, one hundredth of a metre
mm | 밀리미터, 1000분의 1 m | millimetre, one thousandth of a metre
μm | 마이크로미터, 백만분의 1 m | micrometre, one millionth of a metre
nm | 나노미터, 10억분의 1 m | nanometre, one billionth of a metre
g | 그램, 질량의 단위 | gram, a unit of mass
kg | 킬로그램, 1000 g | kilogram, 1000 g
mg | 밀리그램, 1000분의 1 g | milligram, one thousandth of a gram
u | 원자 질량 단위, 양성자 하나의 질량쯤 | atomic mass unit, about the mass of one proton
L | 리터, 우유 한 갑쯤의 부피 | litre, a unit of volume
mL | 밀리리터, 1000분의 1 L | millilitre, one thousandth of a litre
s | 초 | second
ms | 밀리초, 1000분의 1초 | millisecond, one thousandth of a second
μs | 마이크로초, 백만분의 1초 | microsecond, one millionth of a second
min | 분 | minute
h | 시간 (hour) | hour
°C | 섭씨 온도 | degrees Celsius
K | 켈빈, −273 °C를 0으로 센 온도 | kelvin, temperature counted from −273 °C
° | 도, 각의 크기 | degree, size of an angle
N | 뉴턴, 힘의 단위 | newton, unit of force
kN | 킬로뉴턴, 1000 N | kilonewton, 1000 N
J | 줄, 에너지의 단위 | joule, unit of energy
kJ | 킬로줄, 1000 J | kilojoule, 1000 J
MJ | 메가줄, 백만 J | megajoule, one million J
W | 와트, 1초에 1 J | watt, 1 J each second
kW | 킬로와트, 1000 W | kilowatt, 1000 W
MW | 메가와트, 백만 W | megawatt, one million W
kWh | 1 kW를 1시간 쓴 에너지 | energy of 1 kW used for 1 hour
Pa | 파스칼, 압력의 단위 | pascal, unit of pressure
kPa | 킬로파스칼, 1000 Pa | kilopascal, 1000 Pa
MPa | 메가파스칼, 백만 Pa | megapascal, one million Pa
mmHg | 수은 기둥 높이로 나타낸 압력 | pressure as the height of a mercury column
V | 볼트, 전압의 단위 | volt, unit of voltage
kV | 킬로볼트, 1000 V | kilovolt, 1000 V
mV | 밀리볼트, 1000분의 1 V | millivolt, one thousandth of a volt
A | 암페어, 전류의 단위 | ampere, unit of current
mA | 밀리암페어, 1000분의 1 A | milliampere, one thousandth of an ampere
Ω | 옴, 저항의 단위 | ohm, unit of resistance
C | 쿨롱, 전하의 단위 | coulomb, unit of charge
μC | 마이크로쿨롱, 백만분의 1 C | microcoulomb, one millionth of a coulomb
T | 테슬라, 자기장 세기의 단위 | tesla, unit of magnetic field
Hz | 헤르츠, 1초에 몇 번 | hertz, times per second
MHz | 메가헤르츠, 1초에 백만 번 | megahertz, a million times per second
dB | 데시벨, 소리의 세기를 나타내는 눈금 | decibel, a scale for loudness
mol | 몰, 입자 6.02 × 10^23개 묶음 | mole, a bundle of 6.02 × 10^23 particles
M | 1 L에 몇 mol (mol/L) | moles in each litre (mol/L)
eV | 전자볼트, 전자 하나가 1 V를 지날 때 얻는 에너지 | electronvolt, energy one electron gains across 1 V
keV | 킬로전자볼트, 1000 eV | kiloelectronvolt, 1000 eV
MeV | 메가전자볼트, 백만 eV | megaelectronvolt, one million eV
AU | 천문단위, 지구와 태양 사이의 거리 | astronomical unit, Earth to Sun
pc | 파섹, 약 3.26광년 | parsec, about 3.26 light-years
Mpc | 메가파섹, 백만 pc | megaparsec, one million pc
ppm | 100만 개 중 몇 개 | parts per million
rpm | 1분에 몇 바퀴 | turns per minute
hPa | 헥토파스칼, 100 Pa | hectopascal, 100 Pa
kcal | 킬로칼로리, 음식 에너지의 단위 | kilocalorie, a unit of food energy
bp | DNA 염기쌍의 개수 | number of DNA base pairs
kb | DNA 염기쌍 1000개 | 1000 DNA base pairs
kg·m/s | 운동량의 단위, 질량 × 속도 | unit of momentum, mass × velocity
m/s² | 1초마다 속도가 몇 m/s씩 바뀌는지 | how many m/s the velocity changes each second
m³/s² | G × 질량의 단위, 외울 필요 없음 | unit of G × mass, no need to memorize
ha | 헥타르, 가로세로 100 m인 땅 | hectare, 100 m by 100 m`);
  /* 수학 기호와 어디서나 같은 줄임말 */
  const MATH = table(`
√ | 루트, 제곱하면 안의 수가 되는 수 | square root, the number that squares to what is inside
π | 파이, 원의 둘레 ÷ 지름, 약 3.14 | pi, circumference ÷ diameter, about 3.14
Σ | 시그마, 모두 더하라는 뜻 | sigma, "add them all up"
Δ | 델타, 변한 양 (나중 − 처음) | delta, the change (final − initial)
½ | 2분의 1 | one half
sin | 사인, 직각삼각형의 높이 ÷ 빗변 | sine, opposite ÷ hypotenuse of a right triangle
cos | 코사인, 직각삼각형의 밑변 ÷ 빗변 | cosine, adjacent ÷ hypotenuse of a right triangle
tan | 탄젠트, 직각삼각형의 높이 ÷ 밑변 | tangent, opposite ÷ adjacent of a right triangle
log | 로그, 10을 몇 번 곱한 수인지 | logarithm, how many tens are multiplied
∝ | 비례한다 | is proportional to
≈ | 거의 같다 | is about equal to
⇌ | 양쪽으로 함께 일어나는 반응 | a reaction going both ways
→ | 바뀐다 | turns into
≥ | 크거나 같다 | is greater than or equal to
≤ | 작거나 같다 | is less than or equal to
pH | 산성의 세기, 작을수록 산성 | how acidic, smaller is more acidic
DNA | 유전 정보가 적힌 긴 분자 | the long molecule carrying genetic information
RNA | DNA의 정보를 옮겨 적은 분자 | the molecule that copies DNA's information
ATP | 세포가 바로 쓰는 에너지 충전지 같은 분자 | the cell's ready-to-use energy molecule
LED | 전기를 바로 빛으로 바꾸는 부품 | a part turning electricity straight into light
GPS | 위성으로 위치를 알아내는 장치 | finds position using satellites
UV | 자외선, 눈에 안 보이는 센 빛 | ultraviolet, strong invisible light
EM | 전자기 | electromagnetic
LCM | 최소공배수 | least common multiple
D | 차원, 2D는 가로와 세로 | dimensions, 2D means across and up
CT | X선을 여러 방향에서 찍어 만든 단면 영상 | slice images from many X-rays
MRI | 센 자석으로 몸속을 보는 영상 | body images made with strong magnets`);
  const EASY = new Set(['m', 'km', 'cm', 'mm', 'g', 'kg', 'mL', 'L', '°C', 's', 'min', 'h', '°', '%', '→', '½', 'pH', 'DNA', 'LED', 'GPS']);
  const ELEM = table(`
H | 수소 | hydrogen
He | 헬륨 | helium
Li | 리튬 | lithium
Be | 베릴륨 | beryllium
B | 붕소 | boron
C | 탄소 | carbon
N | 질소 | nitrogen
O | 산소 | oxygen
F | 플루오린 | fluorine
Ne | 네온 | neon
Na | 나트륨 | sodium
Mg | 마그네슘 | magnesium
Al | 알루미늄 | aluminum
Si | 규소 | silicon
P | 인 | phosphorus
S | 황 | sulfur
Cl | 염소 | chlorine
Ar | 아르곤 | argon
K | 칼륨 | potassium
Ca | 칼슘 | calcium
Cr | 크로뮴 | chromium
Mn | 망가니즈 | manganese
Fe | 철 | iron
Ni | 니켈 | nickel
Cu | 구리 | copper
Zn | 아연 | zinc
Br | 브로민 | bromine
Ag | 은 | silver
Sn | 주석 | tin
I | 아이오딘 | iodine
Ba | 바륨 | barium
Au | 금 | gold
Hg | 수은 | mercury
Pb | 납 | lead
Rn | 라돈 | radon
Th | 토륨 | thorium
U | 우라늄 | uranium`);
  const NAME = table(`
H₂O | 물 | water
CO₂ | 이산화탄소 | carbon dioxide
CO | 일산화탄소 | carbon monoxide
O₂ | 산소 기체 | oxygen gas
O₃ | 오존 | ozone
H₂ | 수소 기체 | hydrogen gas
N₂ | 질소 기체 | nitrogen gas
Cl₂ | 염소 기체 | chlorine gas
CH₄ | 메테인 | methane
C₂H₆ | 에테인 | ethane
C₃H₈ | 프로페인 | propane
C₄H₁₀ | 뷰테인 | butane
C₆H₁₂O₆ | 포도당 | glucose
NaCl | 염화 나트륨 (소금) | sodium chloride (table salt)
HCl | 염화 수소 (물에 녹으면 염산) | hydrogen chloride (hydrochloric acid in water)
H₂SO₄ | 황산 | sulfuric acid
H₂SO₃ | 아황산 | sulfurous acid
HNO₃ | 질산 | nitric acid
H₂CO₃ | 탄산 | carbonic acid
H₂O₂ | 과산화 수소 | hydrogen peroxide
NH₃ | 암모니아 | ammonia
NaOH | 수산화 나트륨 | sodium hydroxide
Ca(OH)₂ | 수산화 칼슘 | calcium hydroxide
CaCO₃ | 탄산 칼슘 (석회석) | calcium carbonate (limestone)
CaO | 산화 칼슘 (생석회) | calcium oxide (quicklime)
SO₂ | 이산화 황 | sulfur dioxide
SO₃ | 삼산화 황 | sulfur trioxide
NO | 일산화 질소 | nitrogen monoxide
NO₂ | 이산화 질소 | nitrogen dioxide
N₂O | 아산화 질소 | nitrous oxide
SiO₂ | 이산화 규소 (석영) | silicon dioxide (quartz)
AgCl | 염화 은 | silver chloride
OH⁻ | 수산화 이온 | hydroxide ion
H⁺ | 수소 이온 | hydrogen ion
H₃O⁺ | 하이드로늄 이온 (물 + H⁺) | hydronium ion (water + H⁺)
SO₄²⁻ | 황산 이온 | sulfate ion
NO₃⁻ | 질산 이온 | nitrate ion
CO₃²⁻ | 탄산 이온 | carbonate ion
HCO₃⁻ | 탄산수소 이온 | hydrogen carbonate ion
PO₄³⁻ | 인산 이온 | phosphate ion
NH₄⁺ | 암모늄 이온 | ammonium ion
MnO₄⁻ | 과망가니즈산 이온 | permanganate ion
Cr₂O₇²⁻ | 다이크로뮴산 이온 | dichromate ion
e⁻ | 전자, 음전하 하나 | electron, one negative charge
KCl | 염화 칼륨 | potassium chloride
CuSO₄ | 황산 구리 | copper sulfate
AgNO₃ | 질산 은 | silver nitrate
MgO | 산화 마그네슘 | magnesium oxide
Al₂O₃ | 산화 알루미늄 | aluminum oxide
CaCl₂ | 염화 칼슘 | calcium chloride`);
  /* 화학식이면 이름과 든 원소를 알려 줌. 끝의 (s) (l) (g) (aq) 는 상태 */
  const SUB = '₀₁₂₃₄₅₆₇₈₉', chem = s => {
    s = s.replace(/^\d+/, '').replace(/\((s|l|g|aq)\)$/, ''); const m = /^((?:\(?(?:[A-Z][a-z]?)[₀-₉ₙ]*\)?[₀-₉ₙ]*)+)([⁰¹²³⁴-⁹]*[⁺⁻])?$/.exec(s); if (!m) return s === 'e⁻' ? NAME.get(s) : null;
    const q = (m[2] || '').replace(/[⁰¹²³⁴-⁹]/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(x)), ch = !q ? '' : (q.endsWith('⁺') ? '+' : '−') + (q.slice(0, -1) || 1), el = [...new Set(m[1].match(/[A-Z][a-z]?/g))]; if (el.some(x => !ELEM.has(x))) return null;
    const nm = NAME.get(s), list = l => el.map(x => x + ' ' + ELEM.get(x)[l]).join(', ');
    if (el.length === 1 && !nm) { const e = ELEM.get(el[0]); return m[2] ? L(e.ko + ' 이온, 전하 ' + ch, e.en + ' ion, charge ' + ch) : e; }
    return nm ? (el.length === 1 || m[2] ? nm : L(nm.ko + ': ' + list('ko'), nm.en + ': ' + list('en'))) : L((m[2] ? '이온: ' : '') + list('ko'), (m[2] ? 'ion: ' : '') + list('en'));
  };
  MS.chem = chem;
  /* 글 속의 기호를 찾음. num 은 수 바로 뒤에 왔는지(그러면 단위) */
  const CH = 'A-Za-zΑ-Ωα-ωμµ', TAIL = "₀-₉ₐ-ₜᵢⱼₓⁿₙ⁰¹²³⁴-⁹⁺⁻°′½";
  const RE = new RegExp('(\\d\\)?\\s?|%)?((?:[Δ∆](?=[A-Za-z]))?[' + CH + '°](?:[' + CH + TAIL + '()]|_[A-Za-z가-힣∥⊥]+|_\\([^)]*\\)|\\^-?\\d+|\\^[A-Za-z]|[·/](?=[A-Za-z(°]))*|[√ΣΔ∝≈⇌≥≤½π])', 'gu');
  const trim = s => { s = s.replace(/^([^(]*)\).*$/, '$1').replace(/^°(?=[A-Z])(?!C)/, ''); let a = (s.match(/\(/g) || []).length, b = (s.match(/\)/g) || []).length; while (b > a && s.endsWith(')')) { s = s.slice(0, -1); b--; } while (a > b && s.includes('(')) { s = s.slice(0, s.lastIndexOf('(')); a = (s.match(/\(/g) || []).length; b = (s.match(/\)/g) || []).length; } return s; };
  /* 영어의 't, 's 와 문장 속 관사 A, a, 그리고 X선의 X 는 기호가 아님 */
  const clean = s => s.replace(/(?<=[A-Za-z])['’](t|s|re|ll|ve|d|m)\b/g, '').replace(/\bE\. coli/g, '').replace(/\b[Aa](?= (?!(?:and|is|or|was|has|to|from|with|in|gives|goes)\b)(?:\d|v–t|[A-Za-z]{2,}[ ,.?!:;)-]|[A-Zμ][-–. ]))/g, '').replace(/\bX(?=선|-ray| ?무늬|-shaped| pattern| shape)/g, '');
  MS.tokens = text => [...clean(text).matchAll(RE)].map(m => ({ s: trim(m[2]), num: !!m[1] && !(/\) $/.test(m[1]) && m[2][0] === 'C'), glue: /[\d)]$/.test(m[1] || '') })).filter(t => t.s);
  /* 단위 묶음은 '1 cm³마다 몇 g' 처럼 읽는 법으로 풂 */
  const EACH = { s: ['1초', '1 second'], min: ['1분', '1 minute'], h: ['1시간', '1 hour'], mol: ['1몰', '1 mole'] };
  const units = s => { if (UNIT.has(s)) return UNIT.get(s); const parts = s.replace(/[()]/g, '').split(/[·/]/).map(x => x.replace(/[²³⁻¹]+$|\^-?\d+$/, '')); if (!parts.every(p => UNIT.has(p)) || !/[·/²³⁻^]/.test(s)) return null;
    if (/^[^·/]+$/.test(s)) return /²$/.test(s) ? L('넓이, 한 변이 1 ' + parts[0] + '인 네모 몇 개', 'area, how many squares 1 ' + parts[0] + ' wide') : /³$/.test(s) ? L('부피, 한 변이 1 ' + parts[0] + '인 상자 몇 개', 'volume, how many cubes 1 ' + parts[0] + ' wide') : UNIT.get(parts[0]);
    const i = s.indexOf('/'); if (i < 0) return L(s.replace(/·/g, ' × ') + '를 곱한 단위', 'units multiplied: ' + s.replace(/·/g, ' × '));
    const low = s.slice(i + 1).replace(/[()]/g, '').split('·'), up = s.slice(0, i), one = v => low.map(x => EACH[x] ? EACH[x][v] : '1 ' + x);
    return L(one(0).join(', ') + '마다 몇 ' + up, 'how many ' + up + ' for each ' + one(1).join(' and each ')); };
  MS.unitName = units;
  /* 영어 글의 보통 낱말은 기호가 아님 */
  const PLAIN = new Set('a I am an as at be by do go he if in is it me my no of on or so to up us we ad ox di re One Two Too Not Now Its The Any How Why Use You All Are Air Oil Wet Dry Fat Fix Net Non Ask Add Cut Sex For But Can Hot Ice Big Old New Low Red Sun Gas Set Put See Per She Her His Our Out Off Yes And Was Has Had Get Let May End Way Far Few Day Try Six Sea Run Yet Gal Cod Tie Tin Era Bay Cis de'.split(' ').flatMap(w => w === 'I' ? [w] : [w, w[0].toUpperCase() + w.slice(1)]).filter(w => !/^[A-Z]$/.test(w)));
  const near = (u, i) => { const a = []; for (let k = i; k >= 0; k--) a.push(u.topics[k]); return a.map(t => t.first).filter(Boolean); };
  const norm = k => k.replace(/\^(\d)/g, (_, d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).replace(/_\(([^)]*)\)|_/g, '$1'), KR = /[가-힣]/;
  const show = (k, l) => { let a = k.split(' '); a = l === 'en' ? a.filter(x => !KR.test(x)) : a.some(x => KR.test(x)) ? a.filter(x => KR.test(x) || !/(_|°)[A-Za-z]{3,}|_Sun/.test(x)) : a; const seen = new Set(); return a.filter(x => { const n = norm(x).replace(/ₙ/g, 'n'); return !seen.has(n) && seen.add(n); }); };
  MS.units.forEach(u => u.topics.forEach(t => t.first && t.first.syms.forEach(s => { s.k = L(show(s.k.ko, 'ko').join('  '), show(s.k.en, 'en').join('  ')); })));
  const DEP = [/^(그|둘|셋|염기|물의|나중|거기|이름)/, /^(and )?(its?|that|twice|of|their|two|three|the \w+ multiplied|base|second|final|dissolved|after|before|water|and)\b|multiplied$/];
  const short = (s, x) => { const whole = s.name.ko.split(', ').some(y => DEP[0].test(y)) || s.name.en.split(', ').some(y => DEP[1].test(y)) || s.name.ko.split(', ').length !== s.name.en.split(', ').length; const pick = l => { const a = s.k[l].split('  '), n = s.name[l].split(', '), i = a.findIndex(y => norm(y) === norm(x)); return !whole && a.length > 1 && a.length === n.length && i >= 0 ? [a[i], n[i].replace(/^and /, '')] : [s.k[l], s.name[l]]; }, a = pick('ko'), b = pick('en'); return { k: L(a[0], b[0]), d: L(a[1], b[1]) }; };
  /* 한 기호의 뜻: 이 주제 → 앞 주제 → 단위, 수학, 물질 */
  const CHEM = /^(g7|g8|snc|sch|sbi|ses)/;
  MS.symOf = (u, i, t) => {
    const own = () => { for (const f of near(u, i)) for (const s of f.syms) if (s.keys.includes(t.s) || t.num && s.keys.some(k => /^\d/.test(k) && k.replace(/^\d+/, '') === t.s) || s.keys.some(k => k.replace(/\u00a0/g, ' ') === t.s)) return short(s, t.s); return null; };
    const mk = d => d && { k: L(t.s, t.s), d, easy: EASY.has(t.s) };
    if (t.num && (t.glue || t.s.length > 1 && t.s !== 'mg')) { const o = own(); if (o) return o; }
    if (t.num && !(t.s === 'C' && CHEM.test(u.id) && !/^(sch4u-f|snc1w-d)$/.test(u.id))) { const v = units(t.s); if (v && t.s !== '½') return mk(v); }
    const o = own(); if (o) return o;
    if (MATH.has(t.s)) return mk(MATH.get(t.s));
    const c = (t.s.length > 1 || CHEM.test(u.id)) && chem(t.s); if (c) return mk(c);
    if (/[·/]|^(kg|km|cm|mm|nm|mol|mL|kPa|Pa|kJ|Hz|°C|dB|kWh|eV|MeV|ppm|rpm|AU|pc|Mpc|mmHg|°)/.test(t.s)) { const v = units(t.s); if (v) return mk(v); }
    if (/^Δ/.test(t.s)) { const r = MS.symOf(u, i, { s: t.s.slice(1) }); if (r) return { k: L(t.s, t.s), d: L(r.d.ko + '의 변화', 'change in ' + r.d.en) }; }
    const words = near(u, i).flatMap(f => f.words).find(w => w.w.en === t.s || /^[A-Z]{2,}$/.test(t.s) && w.w.en.split(/[ ,()]+/).includes(t.s) || w.w.ko === t.s || w.w.ko.includes(t.s) && t.s.length > 1); if (words) return { k: words.w, d: words.d };
    return null;
  };
  /* mgh, IR, v₁t 처럼 붙여 쓴 것은 낱낱의 기호로 풀어 줌. 모르는 것이 하나라도 있으면 null */
  const SUBN = { '₁': L('첫째', 'first'), '₂': L('둘째', 'second'), '₃': L('셋째', 'third'), '₀': L('처음', 'starting') };
  MS.symsOf = (u, i, t) => {
    if (/^[A-Za-z]?[a-z]{3,}(\([IV]+\))?$/.test(t.s) && !MATH.has(t.s) && !UNIT.has(t.s) || PLAIN.has(t.s) && !(t.s === 'a' && MS.symOf(u, i, t)) || /^\d*[ab]$/.test(t.s) && t.num) return [];
    const one = MS.symOf(u, i, t); if (one) return [one];
    /* 거듭제곱(v^2)이나 괄호 이름표 t(°C) 를 떼고 다시 찾음 */
    const base = t.s.replace(/\^[-\dn]+$|[²³]$/, '').replace(/^\((.*)\)$/, '$1'), tag = /^([A-Za-z]+)\((°C|K|total|beat|loss|pc|″)\)$/.exec(t.s), b0 = base !== t.s ? MS.symOf(u, i, { s: base }) : tag ? MS.symOf(u, i, { s: tag[1] + '_' + tag[2] }) || MS.symOf(u, i, { s: tag[1] }) : null; if (b0) return [b0];
    const more = /^(.+)\((\S+)\)$/.exec(t.s) || /^([A-Z]+)·([A-Z]+)$/.exec(t.s), both = more && [more[1], more[2]].map(x => MS.symOf(u, i, { s: x })); if (both && both[0]) return both.filter(Boolean);
    const cut = t.s.replace(/^Σ(?=[a-zΔ])/, '').replace(/(?<=[A-Z]{3})s$/, ''); if (cut !== t.s) return MS.symsOf(u, i, { s: cut });
    const part = s => { const r = MS.symOf(u, i, { s }); if (r) return r; const m = /^(.+?)([₀-₃])$/.exec(s), b = m && MS.symOf(u, i, { s: m[1] }); return b && !/, /.test(b.k.ko) ? { k: L(s, s), d: L(SUBN[m[2]].ko + ' ' + b.d.ko, SUBN[m[2]].en + ' ' + b.d.en) } : null; };
    const whole = part(t.s); if (whole) return [whole];
    const bits = t.s.replace(/[()]/g, '').match(/Δ?(?:sin|cos|tan|log|[A-Za-zΑ-Ωα-ω½π])(?:_(?:[A-Z](?![a-z])|[A-Z](?=[A-Za-z]_)|[a-z](?=[A-Z])|[A-Za-z가-힣∥⊥]+)|[₀-₉ₐ-ₜᵢⱼₓⁿₙ])*[′°]?/gu) || [], out = bits.map(part);
    if (bits.length > 1 && out.every(Boolean)) return out;
    const un = units(t.s); return un ? [{ k: L(t.s, t.s), d: un, easy: EASY.has(t.s) }] : null;
  };
  /* 예제 앞에 보여 줄 말과 기호: 물음에 나온 용어, 물음과 풀이에 나온 기호 */
  MS.lexOf = (u, e, lang) => {
    const i = e.topic, out = new Map(), q = e.q[lang], low = q.toLowerCase();
    near(u, i).forEach((f, k) => f.words.forEach(w => { const s = w.w[lang].replace(/\(.*\)/, '').trim(), hit = lang === 'ko' ? s.length > 1 && q.includes(s) : s.length > 2 && new RegExp('\\b' + s.toLowerCase().replace(/[^\w\s-]/g, '.') + '(s|es)?\\b').test(low); if (hit && ![...out.values()].some(x => x.word && x.k[lang].includes(s))) out.set('w' + s, { k: w.w, d: w.d, word: 1 }); }));
    const seen = new Set();
    [q, ...e.steps.map(s => s[lang])].forEach(t => MS.tokens(t).forEach(x => { (MS.symsOf(u, i, x) || []).forEach(r => { if (r.easy || out.has('w' + r.k[lang])) return; const id = r.k[lang]; if (!seen.has(id)) { seen.add(id); out.set('s' + id, r); } }); }));
    return [...out.values()];
  };
})(typeof window !== 'undefined' ? window : globalThis);
