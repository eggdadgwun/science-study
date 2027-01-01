/* 역사 이야기. js/content/story*.js 의 글과 js/content/storypic.js 의 그림을 주제에 붙임. 언어는 " // " 로 나눔
   @단원id   #주제 번호   T 제목   (앞 글자 없는 줄) 이야기   > 그래서 무엇이 달라졌나   = 무슨 뜻이 있나
   그림: 단원id#주제 | 파일(img/story/) | 가로x세로 | 무슨 그림 (한국어 // English) | 만든 이 | 이용 조건 | 원본 주소 */
(function (G) {
  const MS = G.MS, L = MS.L;
  const two = s => { const i = s.indexOf(' // '); if (i < 0) throw new Error('story: 영어 없음 ' + s); return L(s.slice(0, i).trim(), s.slice(i + 4).trim()); };
  let u = null, S = null;
  (G.STORY || []).join('\n').split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    if (line[0] === '@') { u = MS.unit(line.slice(1)); if (!u) throw new Error('story: no unit ' + line); S = null; return; }
    if (line[0] === '#') { const t = u.topics[line.slice(1) - 1]; if (!t || t.story) throw new Error('story: ' + u.id + ' ' + line); S = t.story = { title: null, body: [], after: null, mean: null, pic: null }; return; }
    const key = { T: 'title', '>': 'after', '=': 'mean' }[line[0]];
    if (key && line[1] === ' ') S[key] = two(line.slice(2)); else S.body.push(two(line));
  });
  (G.STORYPIC || []).join('\n').split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    const [at, file, size, cap, by, lic, url] = line.split(' | '), [id, n] = at.split('#'), t = MS.unit(id) && MS.unit(id).topics[n - 1];
    if (!t || !t.story || t.story.pic || !url) throw new Error('storypic: ' + line);
    const [w, h] = size.split('x').map(Number); t.story.pic = { file: 'img/story/' + file, w, h, cap: two(cap), by, lic, url };
  });
})(typeof window !== 'undefined' ? window : globalThis);
