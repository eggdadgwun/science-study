/* 선생님 음성 설명. 주제마다 칠판에 핵심어와 식을 한 줄씩 쓰며 말로 풀어 줌. 대본은 js/content/talk*.js (TALK 에 넣음)
   @단원id   # 주제 제목(한국어, 개념 화면과 같게)   : 말 // English   $ 칠판 글 || 영어 칠판 글 :: 말 // English   ? 생각할 물음 // English (잠깐 기다림)
   칠판에는 기호를 쓰고, 말에는 기호 대신 읽는 대로 씀 */
(function (G) {
  const MS = G.MS, L = MS.L;
  const two = s => { const p = s.split(' // '); if (p.length !== 2) throw new Error('talk: ' + s); return L(p[0].trim(), p[1].trim()); };
  /* 대본 한 줄 → { say, f, ask }. 응용 카드(js/apply.js)도 함께 씀 */
  const parse = line => { const c = line[0], s = line.slice(1).trim();
    if (c === ':') return { say: two(s) };
    if (c === '?') return { say: two(s), ask: true };
    if (c === '$') { const k = s.indexOf(' :: '); if (k < 0) throw new Error('talk: ' + s); const f = s.slice(0, k).split(' || '); return { f: L(f[0].trim(), (f[1] || f[0]).trim()), say: two(s.slice(k + 4)) }; }
    return null; };
  /* 처음 필요할 때 한 번만 읽음: { 단원: [{ name, lines }] } */
  let all = null;
  const load = () => { if (all) return all; all = {}; let out = null; (G.TALK || []).join('\n').split('\n').forEach(line => {
    line = line.trim(); if (!line) return; const c = line[0], s = line.slice(1).trim();
    if (c === '@') { if (all[s]) throw new Error('talk: 단원 두 번 ' + s); out = all[s] = []; return; }
    if (c === '#') { out.push({ name: s, lines: [] }); return; }
    const p = out[out.length - 1];
    const x = parse(line); if (!x) throw new Error('talk: 모르는 줄 ' + line); p.lines.push(x);
  }); return all; };
  const of = (id, i) => { const u = MS.unit(id), t = u.topics[i]; return (t && (load()[id] || []).find(x => x.name === t.h.ko)) || null; };
  MS.talk = { load, of, line: parse, stop: () => {} };
  if (typeof document === 'undefined') return;

  const synth = G.speechSynthesis, KEY = 'sciencestudy.voice';
  const pref = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const keep = v => { try { localStorage.setItem(KEY, JSON.stringify({ ...pref(), ...v })); } catch (e) { /* 저장이 막혀도 재생은 됨 */ } };
  /* 자연스러운 음성일수록 높은 점수 */
  const score = v => (/natural|neural/i.test(v.name) ? 100 : /premium|enhanced|siri/i.test(v.name) ? 80 : /google/i.test(v.name) ? 60 : /yuna|samantha|sunhi|heami/i.test(v.name) ? 40 : 0) + ({ 'en-CA': 15, 'en-US': 10, 'en-GB': 5 }[v.lang.replace('_', '-')] || 0)
    - (/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i.test(v.name) && !/natural/i.test(v.name) ? 200 : 0);
  const voices = (lang, local) => (synth ? synth.getVoices() : []).filter(v => v.lang.toLowerCase().startsWith(lang) && score(v) > -100 && (!local || v.localService)).sort((a, b) => score(b) - score(a));
  const pick = (lang, local) => { const l = voices(lang, local); return l.find(v => v.name === pref()[lang]) || l[0] || null; };
  if (synth) synth.getVoices();

  let run = 0, held = null, timer = 0;
  const stop = () => { run++; clearTimeout(timer); held = null; if (synth) synth.cancel(); };
  G.addEventListener('pagehide', stop); G.addEventListener('hashchange', stop);

  /* 칠판을 box 안에 만들고 재생을 맡음. T, fmt 는 app.js 의 것 */
  function open(box, talk, fig, lang, T, fmt) {
    const N = talk.lines.length; let at = 0, on = false;
    box.innerHTML = '<div class="board"><div class="bfig">' + fig + '</div><div class="blines">' + talk.lines.map((x, i) => x.f ? '<button class="bl" data-at="' + i + '" hidden>' + fmt(x.f) + '</button>' : '').join('') + '</div></div>' +
      '<div class="tsay">' + MS.art.mascot('happy') + '<p class="bubble" aria-live="off"></p></div><div class="tbar"><i></i></div>' +
      '<div class="tctl"><button data-t="back" aria-label="' + T('앞 문장', 'Previous line') + '">⏮</button><button class="primary" data-t="play"></button><button data-t="next" aria-label="' + T('다음 문장', 'Next line') + '">⏭</button><span class="tn"></span>' +
      '<label>' + T('빠르기', 'Speed') + ' <select data-t="rate">' + [[0.8, T('천천히', 'Slow')], [1, T('보통', 'Normal')], [1.2, T('빠르게', 'Fast')]].map(([v, n]) => '<option value="' + v + '"' + ((pref().rate || 1) === v ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label><label class="tv" hidden>' + T('목소리', 'Voice') + ' <select data-t="voice"></select></label></div><p class="tmsg muted small" hidden></p>';
    const q = s => box.querySelector(s), btn = q('[data-t="play"]'), msg = q('.tmsg');
    const list = () => { const l = voices(lang), now = pick(lang); q('.tv').hidden = l.length < 2; q('[data-t="voice"]').innerHTML = l.map(v => '<option' + (v === now ? ' selected' : '') + '></option>').join(''); [...q('[data-t="voice"]').options].forEach((o, i) => { o.value = l[i].name; o.textContent = l[i].name.replace(/^Microsoft |\s*\(.*\)|Online/g, '').replace(/ - .*/, '').trim(); }); };
    const face = () => { btn.textContent = on ? '⏸ ' + T('멈춤', 'Pause') : at >= N - 1 && box.dataset.end ? '🔁 ' + T('처음부터', 'Again') : '▶ ' + T('듣기', 'Play'); };
    const show = i => { at = i; const x = talk.lines[i];
      box.querySelectorAll('.bl').forEach(b => { const k = +b.dataset.at; b.hidden = k > i; b.classList.toggle('now', k === i); });
      const now = q('.bl.now'), bl = q('.blines'); if (now) bl.scrollTop = now.offsetTop - bl.clientHeight + now.offsetHeight + 12;
      const b = q('.bubble'); b.textContent = (x.ask ? '🤔 ' : '') + (lang === 'ko' ? x.say.ko : x.say.en); q('.tbar i').style.width = 100 * (i + 1) / N + '%'; q('.tn').textContent = (i + 1) + ' / ' + N; face(); };
    /* 설명하는 곳이 늘 보이게: 칠판이 다 들어가면 위에 맞추고, 화면이 작으면 지금 말하는 글까지 보이게 */
    const follow = () => { const head = document.querySelector('header'), h = head && /sticky|fixed/.test(getComputedStyle(head).position) ? head.offsetHeight : 0, r = box.getBoundingClientRect(), room = innerHeight - h - 16;
      const end = r.height <= room ? r.bottom : q('.tsay').getBoundingClientRect().bottom; if (r.top >= h && end <= innerHeight) return;
      const y = scrollY + (r.height <= room || end - r.top <= room ? r.top - h - 8 : end - innerHeight + 8);
      if (Math.abs(y - scrollY) > 4) window.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    const fail = () => { stop(); on = false; msg.hidden = false; msg.textContent = lang === 'ko' ? '이 브라우저에서 한국어 음성을 재생하지 못했어요. 컴퓨터에서는 Edge나 Chrome으로 열어 보세요. 휴대폰에서는 음성(TTS) 설정에 한국어를 추가하면 돼요. ⏭ 를 누르면 글로 읽을 수 있어요.' : 'This browser could not play an English voice. On a computer, try Edge or Chrome. On a phone, add English in the text-to-speech settings. Press ⏭ to read it line by line.'; face(); };
    const say = (i, local) => {
      stop(); show(i); follow(); if (!on) return;
      const id = run, x = talk.lines[i], v = pick(lang, local); if (!synth || (!v && synth.getVoices().length)) { fail(); return; }
      const u = held = new SpeechSynthesisUtterance(lang === 'ko' ? x.say.ko : x.say.en); if (v) u.voice = v; u.lang = v ? v.lang : lang === 'ko' ? 'ko-KR' : 'en-CA'; u.rate = pref().rate || 1;
      let began = false; const t0 = Date.now(); u.onstart = () => { began = true; msg.hidden = true; };
      u.onend = () => { if (id !== run) return; if (!began && Date.now() - t0 < 80) { fail(); return; }
        timer = setTimeout(() => { if (id !== run) return; if (i < N - 1) say(i + 1, local); else { on = false; box.dataset.end = 1; face(); } }, x.ask ? 3500 : x.f ? 650 : 400); };
      u.onerror = e => { if (id !== run || /cancel|interrupt/.test(e.error)) return; if (!local && voices(lang, true).length) say(i, true); else fail(); };
      synth.speak(u);
    };
    const go = i => say(Math.max(0, Math.min(N - 1, i)));
    btn.onclick = () => { if (on) { stop(); on = false; face(); return; } on = true; const again = box.dataset.end && at >= N - 1; delete box.dataset.end; go(again ? 0 : at); };
    q('[data-t="back"]').onclick = () => go(at - 1); q('[data-t="next"]').onclick = () => go(at + 1);
    box.querySelectorAll('.bl').forEach(b => b.onclick = () => go(+b.dataset.at));
    q('[data-t="rate"]').onchange = e => { keep({ rate: +e.target.value }); if (on) go(at); };
    q('[data-t="voice"]').onchange = e => { keep({ [lang]: e.target.value }); if (on) go(at); };
    list(); if (synth && !voices(lang).length) synth.onvoiceschanged = () => { if (box.isConnected) list(); };
    on = true; go(0);
  }
  /* 대략 걸리는 시간(분) */
  const mins = (talk, lang) => Math.max(1, Math.round(talk.lines.reduce((s, x) => s + (lang === 'ko' ? x.say.ko.length / 5.5 : x.say.en.length / 14) + (x.ask ? 3.5 : 0.6), 0) / 60));
  Object.assign(MS.talk, { open, stop, mins });
})(typeof window !== 'undefined' ? window : globalThis);
