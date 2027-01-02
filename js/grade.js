/* 서술형·계산 답안의 1차 채점. 인터넷이나 AI 없이 기기 안에서 채점 기준마다 답에 그 내용이 있는지 봄.
   판정은 셋: yes(찾음, 1점) · maybe(비슷하지만 앱이 정하지 못함, 0점) · no(못 찾음, 0점)
   보는 것: 핵심 낱말(비슷한말, 한국어 끝바꿈, 영어 낱말도 함께), 숫자와 단위, 늘고 주는 방향, 견주는 차례, 부정말.
   뜻을 이해하는 것은 아니므로 확실하지 않으면 maybe 로 남겨 사람이 정하게 함.
   MS.gradeShort(q, 답) → [판정…]   MS.gradeCalc(q, [주어진 것, 구할 것, 식, 풀이, 답]) → [판정 4개] */
(function (G) {
  const MS = G.MS, HAN = /[가-힣]/;
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺', SUB = '₀₁₂₃₄₅₆₇₈₉₋₊', FLAT = '0123456789-+';
  /* 표기를 하나로: 분수, 위·아래 글자, 빼기표, 자주 쓰는 물질 이름 */
  const norm = s => String(s || '').normalize('NFC')
    .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '($1)/($2)')
    .replace(/[⁰¹²³⁴-⁹⁺⁻]+/g, m => '^' + [...m].map(c => FLAT[SUP.indexOf(c)]).join(''))
    .replace(/[₀-₉₊₋]/g, c => FLAT[SUB.indexOf(c)])
    .replace(/[−–]/g, '-').replace(/[’‘]/g, "'").toLowerCase()
    .replace(/(\d)[ \u00a0\u202f,](?=\d{3}(?!\d))/g, '$1')
    .replace(/퍼센트|\bper ?cent\b/g, '%')
    .replace(/이산화\s*탄소|carbon dioxide|\bco2\b/g, ' co2 ').replace(/온실\s*(?:기체|가스)|greenhouse gas(?:es)?/g, ' ghg ');
  const nfd = s => s.normalize('NFD');

  /* ---------- 비슷한말과 방향 ---------- */
  /* [이름, 방향(+1/-1, 없으면 0), 방향의 갈래, 한국어 첫머리, 영어] */
  const C = [
    ['up', 1, 'any', '늘어|늘었|늘린|늘리|늘려|늘고|늘면|늘며|는다$|증가|상승|올라|올리|올린|오르|오른|키우|키운', 'increas|ris(?:e|es|ing|en)$|rose$|rais|grow|grew|gain|climb|boost'],
    ['down', -1, 'any', '줄[어고면인이여었지며]|줄다|준다|감소|내려|내리|내린|떨어|하강', 'decreas|reduc|less$|less(?:en|er)|fall|fell$|drop|declin|lower(?:s|ed|ing)$|shrink|shrank|lessen|cut$|cuts$'],
    ['big', 1, 'amt', '크$|크고|크다|크며|크면|크므|크기가|큰|클|커|컸|더크|넓|길[다고어게면]|긴$', 'denser$|big|larg|great|wide|long(?:er|est)?$'],
    ['small', -1, 'amt', '작[은다고게아지으을았]|작$|좁|짧', 'small|little|tiny|narrow|short(?:er|est)?$'],
    ['many', 1, 'amt', '많|풍부|넉넉|자주|잦', 'more$|most$|many$|much$|plenty|often|frequent|abundan'],
    ['few', -1, 'amt', '적다|적어|적은|적게|적고|적을|적으|드물|부족|덜$', 'less$|least$|few|rare|scarc|lack'],
    ['high', 1, 'amt', '높', 'high'], ['low', -1, 'amt', '낮[은아다고추을게지으출]', 'low$|lower$|lowest$'],
    ['fast', 1, 'speed', '빠르|빠른|빨라|빨리|빨랐|빠를', 'fast|quick|rapid|speed(?:s|ing)?$'], ['slow', -1, 'speed', '느리|느린|느려|천천', 'slow'],
    ['strong', 1, 'force', '세게|세다|세고|세지|세진|세져|강하|강한|강해|강할|격렬|활발', 'strong|hard(?:er)?$|violent|vigorous|intens'], ['weak', -1, 'force', '약하|약한|약해|약할', 'weak|gentl'],
    ['hot', 1, 'temp', '뜨거|뜨겁|더워|덥|따뜻|데우|데워|데운|가열|더운', 'hot|warm|heat(?:s|ed|ing)$'], ['cold', -1, 'temp', '차가|차갑|찬$|추우|추운|추워|춥|식어|식으|식는|시원|냉각', 'cold|cool'],
    ['easy', 1, 'ease', '쉽|쉬운|쉬워', 'eas(?:y|ily|ier)$|readily'], ['hard', -1, 'ease', '어렵|어려', 'difficult'],
    ['far', 1, 'dist', '멀|먼$', 'far$|farther|further|distan'], ['near', -1, 'dist', '가까', 'near|close(?:r|st)?$'],
    ['heavy', 1, 'mass', '무거|무겁', 'heav'], ['light', -1, 'mass', '가벼|가볍', 'lighter$'],
    ['same', 0, '', '같|똑같|일정|그대로|변함없|동일|변하지', 'same$|equal|constant|unchang|identical|conserv|remain'],
    ['diff', 0, '', '다르|다른|달라|차이', 'differ'],
    ['change', 0, '', '바뀌|바뀐|바꾸|바꾼|바꿔|바뀔|변하|변한|변해|변화|전환', 'chang|convert|turn(?:s|ed)?$|transform|becom'],
    ['make', 0, '', '만들|만든|생기|생긴|생겨|생성|생산|이루', 'mak|made$|form(?:s|ed|ing)?$|produc|creat|generat'],
    ['move', 0, '', '움직|이동|옮|빨라지|빨라져|느려지|느려져', 'mov|speeds?$|slow(?:s|ed)?$|travel|transfer'],
    ['hit', 0, '', '부딪|부딪히|충돌|때리|때려', 'hit|bang|bump|collid|collision|strik|struck'],
    ['stop', 0, '', '막[아는고다을혀힌으히]|막$|차단|방지|예방|못하게|억제|억누', 'prevent|stop|block|inhibit|protect|hold(?:s|ing)?$'],
    ['take', 0, '', '흡수|빨아|붙잡|받아들', 'absorb|soak|tak(?:e|es|ing)$|trap|captur|catch|caught'],
    ['give', 0, '', '방출|내보|내뿜|배출|나온|나와|나오', 'releas|emit|giv|escap|discharg'],
    ['out', 0, '', '빠져|새어|새는|날아|달아', 'escap|got$|went$|leak|lost$|los(?:e|es|ing)$'],
    ['vanish', 0, '', '사라|없어지|없어져|없어졌|없애|제거', 'disappear|vanish|remov|destroy|eliminat'],
    ['need', 0, '', '필요|있어야', 'need|requir|necess|must$'],
    ['repeat', 0, '', '되풀이|반복|여러번|여러', 'repeat|trials?$|several'],
    ['measure', 0, '', '잰|재고|재어|재서|잽|측정|기록', 'measur|record|weigh'],
    ['break', 0, '', '분해|쪼개|쪼갠|부수|부서|끊', 'break|broke|split|decompos|digest'],
    ['join', 0, '', '합쳐|합치|결합|붙', 'join|combin|bond|bind|attach|fus(?:e|es|ed|ion)$'],
    ['block', 0, '', '가리|가려|가린', 'shield|cover'],
    ['germ', 0, '', '세균|박테리아', 'bacteri'], ['sun', 0, '', '태양|햇빛|햇볕', 'sun|solar'],
    ['oxygen', 0, '', '산소', 'oxygen$|o2$'], ['water', 0, '', '물$|물이|물은|물을|물에|물의|물로|물보다|물과', 'water$|h2o$'],
    ['plant', 0, '', '식물|풀$|풀이|풀을|나무', 'plant|grass|tree'],
    ['spread', 0, '', '퍼지|퍼진|퍼져|확산|번지|번져', 'spread|diffus'],
    ['expand', 0, '', '팽창|부풀', 'expan|swell'], ['shrink', 0, '', '수축', 'contract'],
    ['speed', 0, '', '속력|속도|빠르기', 'speed$|veloc'], ['place', 0, '', '장소|곳', 'place|locat|site'],
    ['pick', 0, '', '고르|고른|골라|선택|추천', 'choos|chose|select|recommend|pick'],
    ['living', 0, '', '생물|생명', 'organism|living|species'], ['person', 0, '', '사람|인간', 'people|human|person'],
    ['ratio', 0, '', '비율|비$|비가|비는|비례', 'ratio|proportion'], ['average', 0, '', '평균', 'averag|mean$'],
    ['cheap', 0, '', '비용|값싸|싸다|싼$', 'cost|cheap|price|expens'], ['danger', 0, '', '위험|해롭|해로', 'danger|harm|risk|hazard|unsafe'],
    ['gene', 0, '', '유전자|대립유전자', 'gene$|genes$|allele'], ['acid', 0, '', '산성|ph$|ph가|ph로', 'acid|ph$'], ['breed', 0, '', '번식|증식|늘어나|늘어났|자라', 'multipl|reproduc|grow'], ['target', 0, '', '노리|공격|목표', 'target|attack'],
    ['alive', 0, '', '살아|살[다고게아려수기지]|살$|생존', 'liv(?:e|es|ing)$|alive|surviv'], ['wall', 0, '', '벽', 'walls?$|sides?$'], ['soil', 0, '', '흙|토양', 'soil|dirt'], ['nofx', 0, '', '소용없|소용이|효과가|듣지', 'work$|works$|effect|useless'], ['freeze', 0, '', '얼[어지고면다음]|언다', 'freez|froze'], ['charge', 0, '', '전하', 'charg'],
    ['use', 0, '', '이용|사용|활용', 'us(?:e|es|ed|ing)$|utiliz']
  ].map(([id, sign, axis, ko, en]) => ({ id, sign, axis, ko: new RegExp('^(?:' + ko + ')'), en: new RegExp('^(?:' + en + ')') }));
  const memo = new Map();
  const concept = w => { let c = memo.get(w); if (c === undefined) { c = C.filter(x => (HAN.test(w) ? x.ko : x.en).test(w)); if (memo.size > 60000) memo.clear(); memo.set(w, c); } return c; };

  /* ---------- 낱말의 줄기 ---------- */
  const JOSA = /(?:에서는|으로는|에서도|이라고|이라는|까지|부터|보다|처럼|마다|에게|에는|에서|에도|으로|라고|다고|라는|다는|이나|이며|이고|이라|인지|인데|이다|하고|밖에|만큼|끼리|은|는|이|가|을|를|의|에|로|와|과|도|만|나)$/;
  const VERB = /(?:시킨다고|시킨다|시켜서|시키는|시키고|시켜|한다고|한다|하였다|했다|했으며|하므로|하니까|하니|하며|하여|해서|해야|하면|하는|하지|하기|하게|하도록|하고|할|한|함|해요|해|된다고|된다|되므로|되며|되어서|되어|되고|되면|되는|되기|되지|됐다|됨|돼요|돼서|돼|된|될|입니다|합니다|됩니다|진다|지므로|지며|지면|지고|지는|지게|져서|졌다|져요|져|집니다|지기)$/;
  const END = [nfd('었기'), nfd('았기'), nfd('는다'), 'ᆫ다', nfd('었다'), nfd('았다'), 'ᆻ다', nfd('어요'), nfd('아요'), nfd('어서'), nfd('아서'), nfd('으면'), nfd('으며'), nfd('으니'), nfd('으므로'), nfd('지만'), nfd('므로'), nfd('도록'), nfd('다'), nfd('고'), nfd('며'), nfd('면'), nfd('게'), nfd('지'), nfd('기'), nfd('니'), nfd('은'), nfd('는'), nfd('을'), nfd('어'), nfd('아'), nfd('서'), 'ᆫ', 'ᆯ', 'ᆷ'].map(nfd);
  const stemKo = w => {
    const a = w.replace(VERB, ''); if (a !== w && a.length >= 2) return nfd(a);
    const b = w.replace(JOSA, ''); if (b !== w && b.length >= 1) { if (b.length >= 2 || !/[는은가이나로]$/.test(w) || w.length === 2) return nfd(b); }
    const d = nfd(w); for (const e of END) if (d.endsWith(e) && d.length - e.length >= 3) return d.slice(0, -e.length);
    return d;
  };
  const stemEn = w => { let s = w.replace(/'s$/, ''); if (s.length > 4) s = s.replace(/(?:ingly|edly|ations?|ations|ating|ated|ates|ate|ings?|ness|ments?|ions?|ive|ers?|est|ies|ied|ed|es|ly|al|s|y|e)$/, ''); else if (s.length === 4) s = s.replace(/[^s]s$/, m => m[0]); return s.length < 2 ? w : s; };
  const STOP = new Set(('the a an of to in on at by for with from as is are was were be been being it its they them their this that these those and or so than then which who what when where while because since if into out over under about both each every only also very can could will would may might should has have had do does did not no nor but there here such one some any all same own other another he she you your we our i my me how why up down off per via just still even too either using between during after before within ' +
    '그 이 저 것 수 때 더 덜 등 및 또 또는 그리고 그래서 그러나 하지만 즉 곧 및 위해 위한 대한 대해 때문 때문에 때문이다 까닭 이유 모두 서로 함께 있다 있는 있어 있고 있음 있으면 없다 없는 없이 않다 않는 않는다 않고 아니다 아니라 된다 한다 하는 하고 이다 것이다 것을 것은 것이 수가 하나 둘 셋 가지 두 세 네 한 번 잘 매우 아주 가장 약 만약 그러면 따라서 여기 거기 이것 그것 이런 그런 어떤 예 예를 들어 같은 와 로 가 는 은 를 을 의 에 에서 도 안 밖에 일이 주는 가운데 정도 쪽 쪽으로 훨씬 너무').split(' '));
  /* 기준에서 "~라고 쓴다", "States that"처럼 답에 나올 까닭이 없는 말 */
  const FRAME = /^(?:쓴다|썼다|쓰고|적는다|적었다|구한다|구했다|설명한다|설명했다|설명|말한다|말했다|견준다|비교한다|비교했다|판단한다|판단했다|예상한다|예측한다|잇는다|연결한다|제안한다|추론한다|추리한다|든다|준다|고른다|보인다|밝힌다|구별한다|해석한다|정한다|답한다|조언한다|바로잡는다|찾는다|읽는다|본다|확인한다|놓았다|놓는다|나타낸다|바르게|알맞게|알맞은|바른|정확히|분명히|분명한|차례로|맞다|결론|근거|근거를|까닭을|점을|뜻을|함을|임을|됨을|있음을|까닭과|이유를)$/;
  const FRAME_EN = /^(?:states?|finds?|explains?|gives?|predicts?|compares?|links?|suggests?|names?|infers?|judges?|writes?|identif(?:y|ies)|describes?|correct|correctly|notes?|mentions?|concludes?|shows?|reads?|includes?|proposes?|advises?|says?|sets?|clear|clearly|contrasts?|interprets?|considers?|corrects?|evidence|reason|reasons|answers?|points?|decides?|rejects?|draws?|supports?|distinguish(?:es)?)$/;

  /* 전문 용어의 한국어와 영어 짝. 한국어 답에 영어 용어를 섞어 써도 알아보게 */
  let TERM = null;
  const terms = () => { if (TERM) return TERM; TERM = new Map(); const add = (k, v) => { if (!TERM.has(k)) TERM.set(k, []); TERM.get(k).push(v); };
    for (const u of MS.units) for (const t of u.terms) { const k = norm(t.w.ko).replace(/\(.*?\)/g, '').trim(), e = norm(t.w.en).replace(/\(.*?\)/g, '').trim(); if (/^[가-힣]{2,}$/.test(k) && /^[a-z]{4,}$/.test(e)) { add(nfd(k), stemEn(e)); add(stemEn(e), nfd(k)); } }
    return TERM; };

  /* 글 → 낱말. 숫자는 따로 봄 */
  const words = s => (norm(s).replace(/[a-z가-힣]*\d+(?:\.\d+)?(?:\s*(?:×|x|\*)\s*10\^?\(?[-+]?\d+\)?)?/g, m => (/^[a-z]+\d/.test(m) ? m : ' ')).match(/[a-z]+(?:'[a-z]+)?\d*[a-z]*\d*|[가-힣]+/g) || []);
  const tok = w => { const ko = HAN.test(w), c = concept(w); return { w, ko, s: ko ? stemKo(w) : stemEn(w), c: c.map(x => x.id), sign: c.filter(x => x.sign) }; };
  const toks = s => words(s).filter(w => !STOP.has(w) && !(w.length < 2 && !HAN.test(w) && !/[a-z]/.test(w))).map(tok);
  const hit = (k, a) => {
    if (k.c.length && k.c.some(x => a.c.includes(x))) return 1;
    /* 늘다·줄다는 높다·낮다, 크다·작다와 방향이 같으면 거의 같은 말로 */
    if (k.sign.length && a.sign.length && k.sign.some(x => a.sign.some(y => x.sign === y.sign && (x.axis === 'any' || y.axis === 'any')))) return 0.9;
    if (k.ko !== a.ko) { const t = terms().get(k.s); return t && t.includes(a.s) ? 1 : 0; }
    if (k.s === a.s) return 1;
    if (k.ko) { const d = nfd(a.w), n = k.s.length; if (n >= 5 && d.startsWith(k.s)) return 1; if (n >= 6 && /[\u1161-\u1175]$/.test(k.s) && d.startsWith(k.s.slice(0, -1))) return 0.9; if (a.s.length >= 5 && k.s.endsWith(a.s)) return 0.8; return n >= 5 && d.includes(k.s) ? 0.8 : 0; }
    const n = Math.min(k.s.length, a.s.length); return n >= 4 && (k.s.startsWith(a.s) || a.s.startsWith(k.s)) && Math.abs(k.s.length - a.s.length) <= 3 ? 1 : 0;
  };

  /* ---------- 숫자 ---------- */
  const NUM = /(?<![a-z\d.^])(-?\d+(?:\.\d+)?)(?:\s*(?:×|x|\*)\s*10\s*\^?\s*\(?\s*([-+]?\d+)\s*\)?|e([-+]?\d+))?/g;
  const nums = s => [...norm(s).replace(/(\d)\s*-\s*(?=\d)/g, '$1 - ').replace(/- (?=\d)/g, '– ').matchAll(NUM)].map(m => +m[1] * Math.pow(10, +(m[2] || m[3] || 0)));
  const near = (a, b, t) => (b === 0 ? Math.abs(a) < 1e-9 : Math.abs(a - b) <= Math.abs(b) * (t || 0.011) + 1e-12);
  const has = (list, v, t) => list.some(a => near(a, v, t) || (v < 0 && near(-a, v, t)));

  /* ---------- 문장 ---------- */
  const NEG = /않|없|못하|못한|못해|못했|아니|(?:^|\s)안 |\bnot?\b|n't\b|never|without|cannot/;
  /* "A가 아니라 B", "not A but B"의 부정은 B의 뜻을 뒤집지 않음. 끝없이·틀림없이 같은 말도 */
  const neg = s => NEG.test(s.replace(/[가-힣a-z\d]+ 아니라|(?:틀림|끊임|끝|상관)없|않으면 안|뿐만? 아니라|not only|no matter|\bnot [a-z ]{2,30}? but\b|\bno\. /g, ' '));
  const PASS = 0.57;
  const split = s => norm(s).split(/(?:[.!?。](?=\s|$)|[\n;])+/).map(x => x.trim()).filter(Boolean);
  const clauses = s => s.split(/,\s|(?<=[가-힣](?:지만|므로|니까|는데|어서|아서|해서|져서|고|며|면|니))\s|\s(?=because |so |but |and |while |since |which |if |when )/).map(x => x.trim()).filter(Boolean);
  let IDF = null;
  const keyOf = t => t.c[0] || t.s;
  const idf = k => { if (!IDF) { const n = new Map(); let all = 0; for (const u of MS.units) for (const q of [].concat(u.tasks || [], u.essays || [], u.deepq || [])) for (const p of q.pts) for (const l of ['ko', 'en']) { all++; new Set(toks(p[l]).map(keyOf)).forEach(x => n.set(x, (n.get(x) || 0) + 1)); } IDF = { n, all: all / 2 }; }
    return Math.min(1, Math.log(IDF.all / ((IDF.n.get(k) || 0) + 1)) / 7); };

  /* 채점 기준 하나를 언어마다 한 번 풀어 둠 */
  function prep(text, q, l) {
    const raw = norm(text), ex = (raw.match(/\((?:예:?|e\.g\.,?|for example,?)([^)]*)\)/) || [])[1], body = raw.replace(/\((?:예:?|e\.g\.,?|for example,?)[^)]*\)/, ' ');
    let w = words(body); w = w.filter((x, i) => !(l === 'ko' ? FRAME.test(x) : FRAME_EN.test(x) && i < 3) && !STOP.has(x));
    const inQ = toks(q[l]), T = [];
    for (const x of w) { const t = tok(x); if (T.some(y => keyOf(y) === keyOf(t))) continue; t.q = inQ.some(a => hit(t, a) >= 0.9); t.wt = (0.35 + 0.65 * idf(keyOf(t))) * (t.q ? 0.5 : 1); T.push(t); }
    const qn = nums(q[l]), n = nums(body), eq = /[=≈]/.test(body) ? nums(body.slice(Math.max(body.lastIndexOf('='), body.lastIndexOf('≈')))) : [];
    const key = eq.length ? eq.slice(0, 1) : [...new Set(n)].filter(v => !has(qn, v));
    return { T, neg: neg(body), key, small: !eq.length && key.every(v => Number.isInteger(v) && Math.abs(v) < 10), eq: eq.length > 0, sign: T.flatMap(t => t.sign), than: than(body, l), ex: ex ? toks(ex) : [] };
  }
  /* "A가 B보다 크다"에서 견주는 대상 B */
  const than = (s, l) => { const m = l === 'ko' ? /([가-힣a-z\d]+)보다/.exec(s) : /\bthan (?:the |a |an |that of |in |those of )*([a-z\d]+)/.exec(s); return m && !STOP.has(m[1]) ? tok(m[1]) : null; };

  /* 답(또는 모범 답안)의 이어진 절 묶음 가운데 기준과 가장 잘 맞는 곳 */
  function best(K, units) {
    const total = K.T.reduce((a, t) => a + t.wt, 0); let top = { cov: 0, at: [], got: [] };
    if (!total) return top;
    for (let i = 0; i < units.length; i++) for (let n = 1; n <= 4 && i + n <= units.length; n++) {
      const part = units.slice(i, i + n), T = part.flatMap(u => u.T); let s = 0; const got = [];
      for (const k of K.T) { let m = 0; for (const a of T) { m = Math.max(m, hit(k, a)); if (m === 1) break; } if (m) { s += m * k.wt; got.push(k); } }
      const cov = s / total - (n - 1) * 0.02; if (cov > top.cov + 1e-9) top = { cov, at: part, got };
    }
    return top;
  }
  /* 부정은 기준의 낱말이 가장 많이 든 절에서만 봄 */
  const flipped = (near, K, b) => { const n = u => b.got.filter(k => u.T.some(a => hit(k, a))).reduce((a, k) => a + k.wt, 0), top = Math.max(...near.map(n)), all = b.got.reduce((a, k) => a + k.wt, 0);
    if (K.neg) return !near.some(u => neg(u.s)) && !b.at.some(u => neg(u.s)); return near.filter(u => n(u) > top - 1e-9 && n(u) >= all * 0.5).some(u => neg(u.s)); };
  /* 방향이 거꾸로이거나, 견주는 차례가 뒤집혔거나, 부정이 어긋나는지 */
  function clash(K, b, l) {
    const near = b.at.filter(u => u.T.some(a => b.got.some(k => hit(k, a)))), S = near.flatMap(u => u.T.flatMap(t => t.sign)); let flip = false;
    for (const s of K.sign) { const same = x => x.sign === s.sign && (x.axis === s.axis || x.axis === 'any' || s.axis === 'any'), op = x => x.sign === -s.sign && (x.axis === s.axis || x.axis === 'any' || s.axis === 'any'); if (!S.some(same) && S.some(op)) flip = true; }
    if (K.than) { const t = near.map(u => than(u.s, l)).find(Boolean); if (t && !hit(K.than, t) && K.T.some(k => k !== K.than && !k.sign.length && hit(k, t))) flip = !flip; }
    return { flip, neg: near.length > 0 && flipped(near, K, b) };
  }
  const cut = (s, l) => split(s).flatMap(x => clauses(x)).map(s => ({ s, T: toks(s) }));
  /* 문제를 그대로 옮겨 적은 문장은 답으로 보지 않음 */
  const fresh = (ans, q) => { const Q = ['ko', 'en'].map(l => toks(q[l]).map(t => t.s)); return split(ans).filter(x => { if (/모르|몰라|\b(?:do not|don't|dont|not|no) (?:know|sure|idea)\b|\bidk\b/.test(x) && x.split(/\s+/).length < 6) return false; const t = toks(x); if (t.length < 4 || nums(x).some(v => !has(nums(q.ko + ' ' + q.en), v))) return true; return !Q.some(S => t.filter(a => S.includes(a.s)).length / t.length > 0.85); }).join('\n'); };

  /* "얼음은 물보다 가볍다" = "물은 얼음보다 무겁다": 차례와 방향이 둘 다 뒤집히면 같은 뜻 */
  const mirror = (K, units, l) => { if (!K.than || !K.sign.length) return 0; let m = 0; const all = K.T.reduce((a, t) => a + t.wt, 0);
    for (const u of units) { const t = than(u.s, l); if (!t || hit(K.than, t) || neg(u.s) || !K.T.some(k => !k.sign.length && k !== K.than && hit(k, t))) continue; const S = u.T.flatMap(x => x.sign);
      if (K.sign.some(s => S.some(x => x.sign === -s.sign)) && !K.sign.some(s => S.some(x => x.sign === s.sign))) m = Math.max(m, K.T.filter(k => k.sign.length || u.T.some(a => hit(k, a))).reduce((a, k) => a + k.wt, 0) / all); }
    return m; };
  function one(K, units, N, l, model) {
    if (mirror(K, units, l) >= PASS) return 'yes';
    const b = best(K, units), c = clash(K, b, l); let cov = b.cov, M = 0;
    /* 모범 답안에서 이 기준을 말한 곳과도 견줌. 기준과 다른 말로 써도 알아보게 */
    if (model && model.cov >= 0.45) { const W = model.T.reduce((a, t) => a + t.wt, 0); if (W) { const m = best({ T: model.T }, units); M = m.cov; if (m.cov > 0.5 && !b.at.length) b.at = m.at; } }
    if (K.ex.length && units.some(u => u.T.some(a => K.ex.some(k => hit(k, a))))) cov += 0.15;
    const s = Math.max(cov, 0.55 * cov + 0.6 * M), own = b.got.some(t => !t.q) || !K.T.some(t => !t.q);
    if (K.key.length) {
      const k = K.key.filter(v => has(N, v)).length / K.key.length;
      if (k >= 0.6 && (K.eq || cov >= 0.25 || K.T.length < 2 || (k === 1 && K.key.some(v => Math.abs(v) >= 100 || !Number.isInteger(v))))) return c.flip ? 'maybe' : 'yes';
      if (!K.small) return k > 0 || K.key.some(v => has(N, v, 0.05)) || s >= 0.75 ? 'maybe' : 'no';
    }
    if (K.T.length === 0) return 'maybe';
    if (s >= PASS && own) return c.flip || c.neg ? 'maybe' : 'yes';
    return s >= 0.4 ? 'maybe' : 'no';
  }

  const RANK = { no: 0, maybe: 1, yes: 2 };
  MS.gradeShort = (q, answer) => {
    const text = fresh(answer, q.q), units = cut(text), N = nums(text), mass = units.reduce((a, u) => a + u.T.length, 0);
    if (!mass && !N.length) return q.pts.map(() => 'no');
    const about = ['ko', 'en'].some(l => { const R = toks([q.q[l], q.model ? q.model[l] : '', ...q.pts.map(p => p[l])].join(' ')); return new Set(units.flatMap(u => u.T).filter(a => !a.sign.length && R.some(r => hit(r, a) >= 0.9)).map(keyOf)).size >= 3; });
    return q.pts.map(p => {
      let v = 'no';
      for (const l of ['ko', 'en']) {
        if (!units.some(u => HAN.test(u.s) === (l === 'ko')) && N.length === 0) continue;
        const K = prep(p[l], q.q, l); let model = null, sure = true;
        if (q.model) { const U = cut(q.model[l]), m = best(K, U), T = []; for (const t of m.at.flatMap(u => u.T)) if (!T.some(x => keyOf(x) === keyOf(t))) T.push(Object.assign({}, t, { wt: (0.35 + 0.65 * idf(keyOf(t))) * (toks(q.q[l]).some(a => hit(t, a) >= 0.9) ? 0.4 : 1) })); model = { cov: m.cov, T }; sure = m.cov >= 0.4 || K.key.length > 0; }
        let r = one(K, units, N, l, model);
        /* 모범 답안에서도 낱말로 찾지 못하는 기준(쉬운 말로 썼다, 방법 두 가지)은 앱이 정하지 않음 */
        if (r === 'no' && !sure && about) r = 'maybe';
        if (RANK[r] > RANK[v]) v = r;
      }
      return v;
    });
  };
  /* ---------- 계산 문제: 식, 대입, 값, 단위와 문장 ---------- */
  const UNIT = { 그램: 'g', 킬로그램: 'kg', 미터: 'm', 센티미터: 'cm', 킬로미터: 'km', 초: 's', 줄: 'j', 뉴턴: 'n', 와트: 'w', 옴: 'ω', 볼트: 'v', 암페어: 'a', 몰: 'mol', 리터: 'l', 밀리리터: 'ml', 헤르츠: 'hz', 파스칼: 'pa', 배: '', 도: '°', gram: 'g', kilogram: 'kg', metre: 'm', meter: 'm', second: 's', sec: 's', joule: 'j', newton: 'n', watt: 'w', ohm: 'ω', volt: 'v', amp: 'a', ampere: 'a', mole: 'mol', litre: 'l', liter: 'l', hertz: 'hz', pascal: 'pa', degree: '°' };
  const UW = new RegExp('(\\d\\s*)(' + Object.keys(UNIT).sort((a, b) => b.length - a.length).join('|') + ')s?(?![a-z])', 'g');
  const tidy = s => norm(s).replace(/½/g, '0.5').replace(UW, (m, d, u) => d + UNIT[u]).replace(/[ωΩ]/g, 'ω').replace(/μ/g, 'µ');
  /* 숫자만 남긴 식의 값. 사칙, 거듭제곱, 괄호, 제곱근만 앎. 읽지 못하면 null */
  function value(src) {
    const s = src.replace(/(?<=[\d)])\s*[a-zωµ°″%]+(?:\^?-?\d+)?(?:\s*[/·]\s*[a-zωµ°]+(?:\^?-?\d+)?)*/g, ' ').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/\[|\{/g, '(').replace(/\]|\}/g, ')').replace(/\s+/g, '');
    if (!/^[\d.+\-*/^()√]+$/.test(s) || !/\d.*[+\-*/^√].*\d|√/.test(s)) return null;
    let i = 0; const fail = () => { throw new Error('x'); };
    const atom = () => { if (s[i] === '-') { i++; return -power(); } if (s[i] === '√') { i++; return Math.sqrt(atom()); } if (s[i] === '(') { i++; const v = sum(); if (s[i++] !== ')') fail(); return v; } const m = /^\d+(?:\.\d+)?|^\.\d+/.exec(s.slice(i)); if (!m) fail(); i += m[0].length; return +m[0]; };
    const power = () => { const a = atom(); if (s[i] === '^') { i++; return Math.pow(a, power()); } return a; };
    const mul = () => { let a = power(); for (;;) { if (s[i] === '*') { i++; a *= power(); } else if (s[i] === '/') { i++; a /= power(); } else if (s[i] === '(') a *= power(); else return a; } };
    const sum = () => { let a = mul(); for (;;) { if (s[i] === '+') { i++; a += mul(); } else if (s[i] === '-') { i++; a -= mul(); } else return a; } };
    try { const v = sum(); return i === s.length && isFinite(v) ? v : null; } catch (e) { return null; }
  }
  const tens = (a, b) => { if (!a || !b) return false; const r = Math.log10(Math.abs(a / b)); return Math.abs(r - Math.round(r)) < 0.005; };
  /* 식에 나오는 기호의 모음. 순서나 꼴(E = mgh, h = E/mg)이 달라도 같은 식으로 봄 */
  const symset = s => { const t = tidy(s); return /=/.test(t) ? [...new Set(t.match(/[a-zα-ω]+_?[a-z\d]*|[가-힣]{2,}/g) || [])].sort().join(' ') : ''; };
  MS.gradeCalc = (q, box) => {
    const B = [0, 1, 2, 3, 4].map(j => tidy(box[j] || '').trim()), none = ['no', 'no', 'no', 'no'];
    if (!B.join('')) return none;
    const A = ['ko', 'en'].map(l => tidy(q.choices[q.answer][l])), want = nums(A[0]), work = [B[2], B[3], B[4]].join('\n'), last = B[4] || B[3].split(/[=≈\n]/).pop(), lastN = nums(last);
    /* 답이 숫자가 아니면 그 말이 들어 있는지 봄 */
    const seq = (W, t) => W.length && lastN.some((_, i) => W.every((v, j) => i + j < lastN.length && near(lastN[i + j], v, t))), bare = t => t.replace(/[^a-z\d가-힣]/g, ''), put = a => bare(last).includes(bare(a));
    /* 다른 보기(흔한 오답)와 더 잘 맞으면 정답으로 보지 않음. 75.4 와 76.6, 3 과 1/3, 2-8-8 과 2-8-8-1 */
    const rival = q.choices.some((c, i) => { if (i === q.answer) return false; const o = nums(tidy(c.ko)); return o.length ? seq(o, 0.001) && (o.length > want.length || !seq(want, 0.001)) : put(tidy(c.ko)) || put(tidy(c.en)); });
    const ok = !rival && (want.length ? seq(want, 0.02) : A.some(put));
    const val = ok ? 'yes' : want.length === 1 && lastN.some(v => near(-v, want[0]) || (!rival && (tens(v, want[0]) || near(v, want[0], 0.05)))) ? 'maybe' : 'no';
    const exprs = work.replace(/([\d)a-zω])\s*[x*]\s+(?=[\d(.√-])|(?<=[\d)])\s*[x*]\s*(?=[\d(.√-])/g, (m, a) => (a || '') + ' × ').split(/[=≈→\n,;]|[가-힣]+/).map(value).filter(v => v !== null);
    const right = want.length === 1 && exprs.some(v => near(v, want[0], 0.02) || (v && near(1 / v, want[0], 0.02))), close = want.length === 1 && exprs.some(v => tens(v, want[0])), given = [...new Set(nums(q.q.ko))].filter(v => has(nums(B[3] + '\n' + B[2]), v)).length;
    const sub = right ? 'yes' : close || (given >= 2 && /[+\-*/×÷=]/.test(B[3] + B[2])) || (!want.length && B[3]) || (want.length > 1 && B[3]) ? 'maybe' : 'no';
    const mine = (B[2] + '\n' + B[3]).split(/\n|,\s/).map(symset).filter(x => x.includes(' ')), known = new Set([q.explain.ko, q.explain.en].flatMap(t => norm(t).match(/[a-zδλθµ_\d^½/()\s×÷+\-·]*=[a-zδλθµ_\d^½/()\s×÷+\-·]*/g) || []).concat(MS.formulas([q.unit]).flatMap(f => [f.ko, f.en].map(t => t.replace(/^[^:]*: /, '')))).map(symset).filter(x => x.includes(' ')));
    const form = right || mine.some(x => known.has(x)) ? 'yes' : /=/.test(B[2]) || sub === 'maybe' ? 'maybe' : 'no';
    /* 단위: 정답의 마지막 숫자 뒤에 붙은 말. 숫자가 틀려도 단위와 문장은 따로 봄 */
    const flat = t => t.replace(/[\s^·()]/g, '').replace(/\/s\/s/, '/s2'), unit = A.map(a => flat((/-?[\d.]+(?:\s*×\s*10\^?\(?-?\d+\)?)?\s*([^\d\s][^가-힣,]*)?$/.exec(a) || [])[1] || '')), U = unit.find(Boolean) || '';
    const S = flat(B[4]), at = U ? [...S.matchAll(/\d/g)].some(m => { const r = S.slice(m.index + 1); return r.startsWith(U) && !/^[a-z/]/.test(r.slice(U.length)) || r.startsWith(U) && /\s|$/.test(B[4]) && new RegExp('\\d\\s*' + U.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&') + '(?![a-z/])').test(B[4].replace(/\^/g, '')); }) : lastN.length > 0 || !want.length;
    const said = (B[4].replace(/[\d.]+\s*[a-zω°%/^\d-]*/g, ' ').match(/[가-힣]{2,}|[a-z]{2,}/g) || []).length >= (HAN.test(B[4]) ? 1 : 2);
    const tell = !B[4] ? 'no' : at && said ? 'yes' : at || (said && !want.length) ? 'maybe' : 'no';
    return [form, sub, val, tell];
  };
})(window);
