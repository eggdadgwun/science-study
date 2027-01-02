/* node tests/test.mjs — 콘텐츠·문제은행·그림·시험 검사 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
globalThis.window = globalThis;
const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
for (const f of scripts) if (!/\/(app|update|install)\.js$/.test(f)) vm.runInThisContext(read(f), { filename: f });
const MS = globalThis.MS, errs = new Map(), KO = /[가-힣]/;
if (new Set(scripts).size !== scripts.length) errs.set('index.html :: 같은 스크립트를 두 번 읽음', 1);
const bad = (where, what) => errs.set(where + ' :: ' + what, 1);
/* 네 영역이 고른지: 어느 영역도 전체의 15%(짧은 단원 시험은 10%)보다 적거나 45%보다 많지 않게 */
const even = (p, W, lo = 0.15, hi = 0.45) => { const m = MS.paperMarks(p), all = Object.values(m).reduce((a, b) => a + b, 0); for (const c of 'KTCA') if (m[c] < all * lo || m[c] > all * hi) bad(W, '영역 치우침 ' + JSON.stringify(m)); };
/* 응용·심화 객관식과 서술형의 수 [객 응용, 객 심화, 서 응용, 서 심화], 객관식에서는 맨 뒤에 */
const tiers = (p, W, want) => { const n = [p.mc, p.short].flatMap(a => ['apply', 'deep'].map(t => a.filter(q => q.tier === t).length)); if (n.join() !== want.join()) bad(W, '응용·심화 구성 ' + n); if (p.mc.some((q, i) => q.tier && i < p.mc.length - want[0] - want[1])) bad(W, '객관식 응용·심화 차례'); };
const both = (o, w) => {
  if (!o || typeof o.ko !== 'string' || typeof o.en !== 'string' || !o.ko.trim() || !o.en.trim()) return bad(w, '빈 글 ' + JSON.stringify(o));
  if (KO.test(o.en)) bad(w, '영어에 한글: ' + o.en.slice(0, 80));
  for (const s of [o.ko, o.en]) { if (/undefined|NaN(?![A-Z₃])|Infinity|\[object/.test(s)) bad(w, '깨진 값: ' + s.slice(0, 80)); if (/\s(\/\/|→\s*$)/.test(s)) bad(w, '구분자 남음: ' + s.slice(0, 80)); }
};
const item = (it, w) => {
  both(it.q, w); both(it.explain, w);
  if (it.choices.length !== 4) bad(w, '보기 ' + it.choices.length + '개: ' + it.q.ko);
  it.choices.forEach(c => both(c, w));
  for (const l of ['ko', 'en']) if (new Set(it.choices.map(c => c[l])).size !== 4) bad(w, l + ' 보기 중복: ' + it.id);
  if (!(it.answer >= 0 && it.answer < 4)) bad(w, '정답 번호');
  if (it.topic !== undefined && !MS.unit(it.unit).topics[it.topic]) bad(w, '주제 번호 ' + it.topic);
};
/* 그림: 글자끼리 겹치거나 화면 밖으로 나가는지 */
const pics = (p, w) => { for (const l of ['ko', 'en']) { let s; try { s = MS.picFig(p, l); } catch (e) { bad(w, '그림 오류 ' + p.kind + ' ' + e.message); continue; }
  if (!/^<svg/.test(s) || /NaN(?![A-Z₃])|undefined/.test(s)) bad(w, l + ' 그림 깨짐 ' + p.kind);
  if (l === 'en' && KO.test(s)) bad(w, '영어 그림에 한글 ' + p.kind);
  const vb = (s.match(/viewBox="([^"]+)"/) || [])[1].split(' ').map(Number), b = MS.keyBoxes;
  b.forEach((a, i) => { if (a.x0 < vb[0] - 1 || a.x1 > vb[0] + vb[2] + 1 || a.y0 < vb[1] - 2 || a.y1 > vb[1] + vb[3] + 2) bad(w, l + ' ' + p.kind + ' 밖으로 나감: ' + a.s);
    for (const c of b.slice(i + 1)) { const x = Math.min(a.x1, c.x1) - Math.max(a.x0, c.x0), y = Math.min(a.y1, c.y1) - Math.max(a.y0, c.y0); if (x > 3 && y > 4) bad(w, l + ' ' + p.kind + ' 겹침: ' + a.s + ' × ' + c.s); } }); } };
const draw = (f, w, s) => { try { const r = f(); if (/NaN(?![A-Z₃])|undefined|[가-힣]/.test(r)) bad(w, '장면 깨짐 ' + s); } catch (e) { bad(w, '장면 오류 ' + e.message + ' : ' + s); } };
if (MS.units.length !== 51) bad('전체', '단원 ' + MS.units.length);
const counts = [], forms = [];
for (const u of MS.units) {
  const w = u.id; both(u.title, w);
  if (u.topics.length < 4) bad(w, '주제 ' + u.topics.length);
  u.topics.forEach((t, i) => { both(t.h, w); if (!t.body.length) bad(w, '설명 없는 주제 ' + t.h.ko); t.body.forEach(b => both(b.t, w)); if (!t.pic) bad(w, '그림 없음 ' + t.h.ko); else pics(t.pic, w + ' #' + (i + 1)); });
  if (new Set(u.terms.map(t => t.w.en.toLowerCase())).size !== u.terms.length) bad(w, '용어 중복');
  if (u.terms.length < 6) bad(w, '용어 ' + u.terms.length); u.terms.forEach(t => { both(t.w, w); both(t.d, w); });
  u.topics.forEach((t, i) => { const n = u.examples.filter(e => e.topic === i).length; if (n < 3) bad(w, '예제 ' + n + '개: ' + t.h.ko); if (t.body.filter(b => !b.f).length < 3) bad(w, '설명 부족: ' + t.h.ko); }); u.topics.forEach(t => { if (!t.why || t.why.length < 2 || !t.from) return bad(w, '유도·기원 없음: ' + t.h.ko); t.why.forEach(s => { both(s.t, w); if (s.f) both(s.f, w); }); both(t.from, w); if (process.argv.includes('-p') && !t.comic) return; if (!t.comic || t.comic.length !== 4) return bad(w, '만화 4칸 아님: ' + t.h.ko); t.comic.forEach(p => { both(p.t, w); if (/ \| /.test(p.t.ko + p.t.en)) bad(w, '칸 구분자 남음 ' + p.t.ko); draw(() => MS.comic.panel(p.s, { bg: 'day', text: p.t.ko }).svg, w, p.s); }); if (!t.past) bad(w, '역사 장면 없음: ' + t.h.ko); else { both(t.past.y, w); both(t.past.n, w); draw(() => MS.scene.past(t.past.y.en, t.past.n.en, t.past.s), w, t.past.s); } }); u.examples.forEach(e => { if (process.argv.includes('-p') && !e.scene) return; if (!e.scene || !e.pic) return bad(w, '예제 그림 없음: ' + e.q.ko); draw(() => MS.scene.strip(e.scene), w, e.scene); const W = w + ' 예제 ' + e.q.ko.slice(0, 14), P = e.pic, c = l => P[l].split(' ; '); pics(P, W); if (c('ko').length !== c('en').length) bad(W, '한·영 칸 수 다름'); for (const l of ['ko', 'en']) { if (/^(vs|rows|time)$/.test(P.kind) && c(l).some(v => !/: ./.test(v))) bad(W, l + ' 값 없는 칸 ' + P[l]); if (/^(bars|pie)$/.test(P.kind) && c(l).filter(v => v.includes('=')).length < 2) bad(W, l + ' 막대 부족 ' + P[l]); } }); if (new Set(u.examples.map(e => e.q.ko)).size !== u.examples.length) bad(w, '예제 중복'); u.examples.forEach(e => { both(e.q, w); if (e.steps.length < 2) bad(w, '풀이 짧음'); e.steps.forEach(s => both(s, w)); });
  /* 마인드맵 요약: 주제마다 핵심 한 줄, 가지 셋, 조심할 점, 예제 셋 */
  u.topics.forEach((t, i) => { const m = t.mind, W = w + ' 마인드맵 ' + (i + 1); if (!m) return bad(W, '없음'); both(m.core, W); both(m.trap, W);
    if (m.arms.length !== 3) bad(W, '가지 ' + m.arms.length); m.arms.forEach(a => { both(a.h, W); a.leaves.forEach(x => both(x, W)); });
    for (const k of [0, 1, 2]) { if (!m.ex[k]) { bad(W, '예제 ' + (k + 1) + ' 없음'); continue; } both(m.ex[k].q, W); both(m.ex[k].a, W); } });
  /* 뜻을 먼저: 주제마다 여는 말과 용어가 있고, 설명과 예제에 나오는 기호는 모두 풀이가 있어야 함 */
  u.topics.forEach((t, i) => { const f = t.first, W = w + ' 먼저 ' + (i + 1); if (!f || !f.open || (f.words.length < 1)) return bad(W, '먼저 알아 둘 말 없음'); both(f.open, W);
    f.words.forEach(x => [x.w, x.d, x.n].filter(Boolean).forEach(o => both(o, W))); f.syms.forEach(x => [x.k, x.name, x.why, x.note].filter(Boolean).forEach(o => both(o, W))); f.forms.forEach(x => { both(x.say, W); both(x.f, W); }); Object.keys(f.think).forEach(k => { both(f.think[k], W); if (!u.examples.filter(e => e.topic === i)[k]) bad(W, '없는 예제 번호 ' + k); });
    const ex = u.examples.filter(e => e.topic === i);
    for (const l of ['ko', 'en']) { [...t.body.map(b => b.t[l]), ...t.why.flatMap(y => [y.t[l], y.f ? y.f[l] : '']), ...ex.flatMap(e => [e.q[l], ...e.steps.map(x => x[l])])].forEach(x => MS.tokens(x).forEach(k => { if (!MS.symsOf(u, i, k)) bad(W, l + ' 뜻 없이 나온 기호 ' + k.s); }));
      ex.forEach(e => MS.lexOf(u, e, l).forEach(r => { if (!r.k[l] || !r.d[l] || (l === 'en' && KO.test(r.k.en + r.d.en))) bad(W, l + ' 기호 풀이 깨짐 ' + JSON.stringify(r)); })); } });
  if (!u.traps.length) bad(w, '실수 없음'); u.traps.forEach(t => { both(t.bad, w); both(t.good, w); });
  if (u.ox.filter(o => o.ok).length < 3 || u.ox.filter(o => !o.ok).length < 3) bad(w, 'OX 부족'); u.ox.forEach(o => { both(o.t, w); if (!o.ok) both(o.why, w); });
  const n = [0, 1, 2].map(l => { const b = MS.bankOf(u.id, l); if (b.length < 10) bad(w, '은행 ' + l + ' ' + b.length); if (new Set(b.map(q => q.id)).size !== b.length) bad(w, '은행 중복'); b.forEach(q => item(q, w + ' L' + l)); return b.length; });
  counts.push(w + ' ' + n.join('/'));
  for (let l = 0; l < 3; l++) for (let k = 0; k < 15; k++) { const p = MS.practice(u.id, l, 10); if (p.length !== 10 || new Set(p.map(q => q.id)).size !== 10) bad(w, '연습 L' + l + ' ' + p.length); p.forEach(q => { item(q, w + ' 연습'); const s = MS.similar(q, new Set([q.id])); item(s, w + ' 비슷한'); if (s.id === q.id) bad(w, '비슷한 문제가 같음'); }); }
  /* 그림 문제와 시험지 */
  u.topics.forEach((t, i) => { if (!u.figs.some(f => f.topic === i && !f.grp)) bad(w, '그림 문제 없음: ' + t.h.ko); if (!u.tasks.some(f => f.topic === i)) bad(w, '그림 서술형 없음: ' + t.h.ko); });
  u.figs.forEach(f => { if (!f.fig || !f.pool || !f.explain) return bad(w, '그림 문제 빠진 것 ' + f.id); pics(f.fig, w + ' ' + f.id); both(f.explain, w + ' ' + f.id); if (f.pool.some(p => /\u20E3/.test(p.en + p.ko))) bad(w, '보기에 번호 그림 ' + f.id); if (f.pool.length < 4) bad(w, '보기 부족 ' + f.id); });
  u.tasks.forEach(f => { both(f.q, f.id); if (!/^[KTCA]$/.test(f.cat) || f.pts.length < 2 || (!f.fig && /\b(shown|(the|this) (graph|table|diagram))\b/i.test(f.q.en) && !/design|plan/i.test(f.q.en))) bad(w, '서술형 기준 ' + f.id); f.pts.forEach(p => both(p, f.id)); });
  { const O = u.tasks.filter(f => /:o/.test(f.id)); if (O.length < 3 || O.some(f => f.pts.length !== 3)) bad(w, '평가표 서술형 ' + O.length); if (new Set(u.tasks.map(f => f.id)).size !== u.tasks.length || new Set(u.tasks.map(f => f.q.en)).size !== u.tasks.length) bad(w, '서술형 중복'); O.forEach(f => { if (!f.model) return bad(w, '모범 답안 없음 ' + f.id); both(f.model, w); if (f.model.ko.length < 120 || f.model.en.length < 200) bad(w, '모범 답안이 짧음 ' + f.id); }); if ('TCA'.split('').some(c => !u.tasks.some(f => f.cat === c))) bad(w, '서술형에 없는 영역'); }
  const F = MS.formulas([u.id]); F.forEach(f => both(f, w + ' 공식표')); if (new Set(F.map(f => f.en)).size !== F.length) bad(w, '공식 중복');
  /* 계산 문제가 있으면 공식표도 있어야 함. sbi4u-d는 외울 규칙뿐이라 뺌 */
  if (u.gens.length && !F.length && u.id !== 'sbi4u-d') bad(w, '계산 문제는 있는데 공식표가 빔');
  let leak = 0; const sheet = (p, W, n) => { p.mc.forEach(q => { item(q, W); if (!q.cat) bad(W, '영역 없음 ' + q.id); }); if (p.mc.length !== n) bad(W, '객관식 ' + p.mc.length); if (new Set(p.mc.map(q => q.id)).size !== n) bad(W, '객관식 중복'); const f = p.mc.filter(q => q.fig).length, L = new Set(p.mc.filter(q => /:[lp]/.test(q.id)).map(q => q.unit + q.topic)); if (p.mc.some(q => !q.fig && /:r/.test(q.id) && L.has(q.unit + q.topic))) leak++; if (f < n * 0.6) bad(W, '그림 문항 ' + f + '/' + n); };
  for (let k = 0; k < 6; k++) { const p = MS.unitPaper(u.id); sheet(p, w + ' 단원 시험', 8); even(p, w + ' 단원 시험', 0.1, 0.5); tiers(p, w + ' 단원 시험', [1, 1, 2, 0]); if (p.match.terms.length !== 4 || p.short.length !== 4) bad(w, '단원 시험 구성'); }
  /* 고정 단원 시험 10회: 늘 같고, 응용·심화가 들어 있고, 둘씩 한 묶음 안에서는 서술형이 겹치지 않음 */
  { const F = Array.from({ length: MS.UNIT_FORMS }, (_, n) => { const p = MS.unitForm(u.id, n), W = w + ' 단원 시험 ' + (n + 1) + '회'; if (JSON.stringify(p) !== JSON.stringify(MS.unitForm(u.id, n))) bad(W, '매번 다름'); sheet(p, W, 8); even(p, W, 0.1, 0.5); tiers(p, W, [1, 1, 2, 0]); p.calc.forEach(q => item(q, W)); if (p.match.terms.length !== 4 || new Set(p.match.terms.map(t => t.id)).size !== 4 || p.short.length !== 4 || new Set(p.short.map(q => q.id)).size !== 4 || p.calc.length !== (u.gens.some(g => g[0] === 2) ? 1 : 0) || p.minutes !== 45) bad(W, '구성'); if ('TCA'.split('').some(c => !p.short.some(q => q.cat === c))) bad(W, '서술형 영역'); return p; });
    if (F.length !== 10) bad(w, '단원 시험 회차 ' + F.length);
    let most = 0; F.forEach((b, i) => F.slice(0, i).forEach((a, j) => { const same = f => { const I = new Set(f(a).map(q => q.id)); return f(b).filter(q => I.has(q.id)).length; }, W = w + ' 단원 시험 ' + (j + 1) + '·' + (i + 1) + '회', pair = i % 2 && j === i - 1; most = Math.max(most, same(p => p.mc));
      if (pair ? same(p => p.short) : same(p => p.short) > 3) bad(W, '서술형 겹침 ' + same(p => p.short)); if (same(p => p.mc) > (pair ? 3 : 7)) bad(W, '객관식 겹침 ' + same(p => p.mc)); if (pair && same(p => p.match.terms) > Math.max(0, 8 - u.terms.length)) bad(W, '용어 겹침'); }));
    for (const q of [...u.essays, ...u.hard]) if (!F.some(p => p.short.concat(p.mc).some(x => x.id === q.id))) bad(w, '단원 시험에 한 번도 안 나온 문제 ' + q.id); forms.push(u.id + ' ' + most); }
  if (leak) bad(w, '빈칸 그림에 다른 문항의 답이 보임 ' + leak + '/6');
  const e = MS.writtenPaper(u.id); if (e.short.length !== 3 || e.short.map(q => q && q.cat).join('') !== 'TCA') bad(w, '서술형 ' + e.short.length);
  for (const [, f] of MS.gen[u.id] || []) for (let k = 0; k < 400; k++) { const q = f(); q.unit = u.id; item(q, w + ' 생성'); if (q.explain.ko.length < 45 || /@|\$\d/.test(q.explain.ko + q.explain.en)) bad(w, '숫자 문제 해설에 까닭이 없음: ' + q.explain.ko); if (k < 40) { const g = MS.gfig(u.id, MS.gen[u.id].findIndex(v => v[1] === f), q); if (!g) bad(w, '숫자 문제 그림 없음'); else pics(g, w + ' ' + q.q.en.slice(0, 30)); } }
}
for (const id of Object.keys(MS.gen)) if (!MS.unit(id)) bad('생성기', '없는 단원 ' + id);
for (const c of MS.courses) {
  for (const k of ['mid', 'fin']) {
    const K = MS.KIND[k], us = MS.examUnits(c.id, k).map(u => u.id), all = MS.units.filter(u => u.course === c.id).map(u => u.id), used = [], shared = (x, y, f) => { const I = new Set(f(y).map(q => q.id)); return f(x).filter(q => I.has(q.id)).length; };
    if (K.n !== 10) bad(c.id, k + ' 회차 수 ' + K.n);
    if (k === 'mid' && (us.length < 2 || us.length > all.length / 2 || us.some((id, i) => id !== all[i]))) bad(c.id, '중간고사 범위 ' + us);
    const check = (a, W) => { even(a, W); tiers(a, W, k === 'mid' ? [2, 1, 2, 1] : [3, 2, 2, 2]); if (a.mc.length !== K.size) bad(W, '객관식 ' + a.mc.length); if (a.mc.filter(q => q.fig).length < K.size * 0.6) bad(W, '그림 부족 ' + a.mc.filter(q => q.fig).length); if (a.short.length !== K.short || a.match.terms.length !== K.terms || a.minutes !== K.minutes) bad(W, '구성'); for (const t of ['apply', 'deep']) if (a.short.filter(q => q.tier === t).length !== K[t]) bad(W, t + ' 문제 ' + a.short.filter(q => q.tier === t).length); if (a.short.some((q, i) => i && (q.tier === 'deep' ? 2 : q.tier ? 1 : 0) < (a.short[i - 1].tier === 'deep' ? 2 : a.short[i - 1].tier ? 1 : 0))) bad(W, '기본·응용·심화 차례'); a.mc.concat(a.calc).forEach(q => item(q, W)); const ids = a.mc.concat(a.short, a.calc, a.match.terms); if (ids.some(q => !us.includes(q.unit))) bad(W, '범위 밖 문제'); if (us.some(id => !ids.some(q => q.unit === id))) bad(W, '빠진 단원'); if (new Set(a.mc.map(q => q.id)).size !== a.mc.length) bad(W, '객관식 중복'); };
    for (let n = 0; n < K.n; n++) { const a = MS.examPaper(c.id, k, n), W = c.id + ' ' + k + ' ' + (n + 1) + '회'; if (JSON.stringify(a) !== JSON.stringify(MS.examPaper(c.id, k, n))) bad(W, '매번 다름'); check(a, W); used.forEach((b, j) => { const every = shared(a, b, p => p.mc.concat(p.short, p.calc, p.match.terms)); if (Math.floor(j / K.block) === Math.floor(n / K.block) && every) bad(W, (j + 1) + '회와 겹침 ' + every); if (shared(a, b, p => p.short) > (k === 'mid' ? 0 : Math.ceil(K.short / 2)) || shared(a, b, p => p.mc) > K.size / 2) bad(W, (j + 1) + '회와 너무 비슷함 ' + shared(a, b, p => p.short) + ' ' + shared(a, b, p => p.mc)); }); used.push(a); if (a.calc.length !== Math.min(K.calc, us.reduce((t, id) => t + MS.unit(id).gens.filter(g => g[0] === 2).length, 0))) bad(W, '계산 문제 ' + a.calc.length); const pool = MS.units.filter(u => us.includes(u.id)).flatMap(u => u.tasks); if (k === 'mid' && 'TCA'.split('').some(c => pool.filter(q => q.cat === c).length >= K.block && !a.short.some(q => q.cat === c))) bad(W, '서술형 영역 ' + a.short.map(q => q.cat)); }
    for (let r = 0; r < 20; r++) check(MS.randomPaper(c.id, k), c.id + ' ' + k + ' 랜덤');
  }
}
/* 그림에 쓰는 이모지는 모두 삽화가 있어야 하고, 그린 결과에 이모지 글자가 남으면 안 됨 */
{ const A = MS.art, RX = /\p{Emoji_Presentation}|\p{Extended_Pictographic}\ufe0f|\u20e3|[\u{1F1E6}-\u{1F1FF}]/u;
  for (const k of A.glyphKeys) try { if (/NaN|undefined/.test(A.glyph(k))) bad('삽화', k); } catch (e) { bad('삽화', k + ' ' + e.message); }
  const look = (s, w) => { for (const m of s.matchAll(/<text[^>]*>([^<]*)</g)) if (RX.test(m[1])) bad(w, '이모지가 삽화로 안 바뀜 ' + m[1]); };
  const pic = (p, w) => p && ['ko', 'en'].forEach(L => look(MS.picFig(p, L), w));
  /* 새로 그린 만화와 문제 그림: 주제마다 네 칸, 예제마다 한 장. 두 말 모두 깨지지 않아야 함 */
  const scene = (svg, w, L) => { look(svg, w); if (/NaN|undefined/.test(svg)) bad(w, L + ' 깨진 장면'); if (L === 'en' && KO.test(svg)) bad(w, '영어 장면에 한글 ' + svg.match(/[^>]*[가-힣][^<]*/)[0].slice(0, 40)); };
  for (const u of MS.units) u.topics.forEach((t, i) => { const id = u.id + '/' + i, n = u.examples.filter(e => e.topic === i).length, d = MS.comic.drawn[id], x = MS.comic.asked[id];
    if (!d && !(t.comic || []).every(p => p.s[0] === '@')) bad(id, '그린 만화 없음'); if (d && d.length !== 4) bad(id, '만화 ' + d.length + '칸'); if (!x || x.length !== n) bad(id, '문제 그림 ' + (x ? x.length : 0) + '장, 예제 ' + n + '개');
    for (const L of ['ko', 'en']) { const o = { id, av: i, en: L === 'en', bg: 'day' }; try { (d || []).forEach((_, j) => scene(MS.comic.panel('', { ...o, i: j }).svg, id + ' 만화 ' + (j + 1), L)); (x || []).forEach((_, j) => scene(MS.comic.exam(id, j, o), id + ' 문제 그림 ' + (j + 1), L)); } catch (e) { bad(id, '장면 오류 ' + e.message); } } });
  for (const id of [...Object.keys(MS.comic.drawn), ...Object.keys(MS.comic.asked)]) { const [u, i] = id.split('/'); if (!MS.unit(u) || !MS.unit(u).topics[i]) bad(id, '없는 주제의 장면'); }
  for (const u of MS.units) { look(A.icon(u.id), u.id);
    u.topics.forEach((t, i) => { (t.comic || []).forEach((p, j) => { const c = MS.comic.panel(p.s, { bg: 'day', i: j, last: j === t.comic.length - 1, av: j, text: p.t.ko }), w = u.id + ' 만화 ' + i + '-' + (j + 1); look(c.svg, w); if (/NaN|undefined/.test(c.svg)) bad(w, '깨진 그림'); }); if (t.past) look(MS.scene.past(1900, t.past.n.en, t.past.s), u.id + ' 역사 ' + i); pic(t.pic, u.id + ' 개념 ' + i); });
    u.examples.forEach((e, i) => { if (e.scene) look(MS.scene.strip(e.scene), u.id + ' 예제 ' + i); pic(e.pic, u.id + ' 풀이 ' + i); });
    [...u.apply, ...u.deep].forEach((c, i) => pic(c.fig, u.id + ' 응용·심화 ' + i)); [...u.figs, ...u.tasks, ...u.essays, ...u.deepq, ...u.hard].forEach(q => pic(q.fig, u.id + ' 문제 ' + (q.id || ''))); } }
/* 음성 설명: 대본이 있는 단원은 주제를 모두 갖추고, 말에는 기호를 쓰지 않음 */
let talks = 0;
const sayOk = (x, w) => { both(x.say, w); if (x.f) both(x.f, w); for (const s of [x.say.ko, x.say.en]) { const m = /(?<![a-z])-|-(?![a-z])|[^가-힣a-zA-Z0-9\s.,?!'-]|\d(?:g|kg|mL|cm|m|km|N|J)\b/.exec(s); if (m) bad(w, '말에 기호 ' + m[0] + ': ' + s.slice(0, 60)); if (s.length > 420) bad(w, '한 문장 묶음이 김 ' + s.length); } };
try { const all = MS.talk.load();
  for (const id in all) { const u = MS.unit(id); if (!u) { bad(id, '음성 설명: 없는 단원'); continue; }
    const names = all[id].map(p => p.name), want = u.topics.map(t => t.h.ko); if (names.join('|') !== want.join('|')) bad(id, '음성 설명 제목이 주제와 다름: ' + names.filter((n, i) => n !== want[i]).join(', ') + ' / ' + names.length + '개');
    all[id].forEach(p => { talks++; const w = id + ' 음성 ' + p.name, n = p.lines.length;
      if (n < 9 || n > 15) bad(w, '줄 수 ' + n); if (p.lines.filter(x => x.ask).length !== 1) bad(w, '생각할 물음은 하나'); if (p.lines[0].f || p.lines[0].ask || p.lines[n - 1].f || p.lines[n - 1].ask) bad(w, '처음과 끝은 말로');
      p.lines.forEach(x => sayOk(x, w)); }); }
} catch (e) { bad('음성 설명', e.message); }
/* 1차 채점: 모범 답안은 점수를 받고, 빈 답·엉뚱한 답·문제를 베낀 답은 받지 않아야 함. 수는 모두 기준의 개수 */
{ const Q = MS.units.flatMap(u => [...u.tasks, ...u.essays, ...u.deepq]).filter(q => q.model), n = { all: 0, good: 0, miss: 0, other: 0, copy: 0 }, yes = v => v.filter(x => x === 'yes').length, byId = id => MS.units.flatMap(u => [...u.tasks, ...u.essays, ...u.deepq]).find(q => q.id === id);
  Q.forEach((q, i) => { if (MS.gradeShort(q, ' \n').some(v => v !== 'no') || MS.gradeShort(q, '모르겠어요. I do not know.').some(v => v !== 'no')) bad(q.id, '빈 답에 점수'); if (i % 6) return;
    const o = Q.find((x, j) => j > i && x.unit !== q.unit) || Q[0]; for (const l of ['ko', 'en']) { const v = MS.gradeShort(q, q.model[l]); n.all += v.length; n.good += yes(v); n.miss += v.filter(x => x === 'no').length; n.other += yes(MS.gradeShort(q, o.model[l])); n.copy += yes(MS.gradeShort(q, q.q[l])); } });
  if (n.good < n.all * 0.6 || n.miss > n.all * 0.02 || n.other > n.all * 0.02 || n.copy > n.all * 0.01) bad('1차 채점', JSON.stringify(n));
  const is = (id, a, want) => { const q = byId(id), v = MS.gradeShort(q, a).map(x => x[0]).join(''); if (!new RegExp('^' + want + '$').test(v)) bad('1차 채점 ' + id, a.slice(0, 30) + ' → ' + v + ', 바람 ' + want); };
  is('g8-c:o16', '얼음은 물보다 밀도가 작아서 물에 떠요. 위에 있는 얼음이 찬 공기를 막아서 아래 물은 안 얼어요. 그래서 물고기가 겨울에도 살 수 있어요.', 'yyy');
  is('g8-c:o16', '물은 얼음보다 밀도가 크다.', 'ynn'); is('g8-c:o16', 'Water is denser than ice.', 'ynn');
  for (const a of ['얼음은 물보다 밀도가 커서 떠요.', '물은 얼음보다 밀도가 작다.', '얼음은 물보다 밀도가 작지 않다.', 'Ice is denser than water.']) is('g8-c:o16', a, '[mn]nn');
  is('sbi3u-b:d1', '세균이에요. 항생제를 먹으면 나아요.', 'nnnn'); is('sph3u-c:w3', '정지 마찰 계수는 0.3, 운동 마찰 계수는 0.24, 알짜힘은 26N', 'yyy'); is('snc2d-e:w3', 'di = 20 cm, M = -0.7', '[mn]{3}');
  for (const u of MS.units) for (const [lv, f] of MS.gen[u.id] || []) if (lv === 2) for (let k = 0; k < 10; k++) { const q = f(); q.unit = u.id; const say = c => MS.gradeCalc(q, ['', '', '', '', '답은 ' + c.ko + '이다.']), v = say(q.choices[q.answer]), w = say(q.choices[(q.answer + 1) % 4]); if (v[2] !== 'yes' || v[3] !== 'yes') bad(u.id, '계산 1차 채점이 정답을 놓침 ' + q.choices[q.answer].ko + ' ' + v); if (w[2] === 'yes') bad(u.id, '계산 1차 채점이 오답을 맞다고 함 ' + q.choices[(q.answer + 1) % 4].ko); if (MS.gradeCalc(q, ['', '', '', '', '']).some(x => x !== 'no')) bad(u.id, '빈 계산에 점수'); } }
/* 응용 카드와 새 서술형: 넣은 단원은 카드 3장과 서술형 10문제를 모두 갖춤 */
for (const u of MS.units) {
  if (u.apply.length && u.apply.length !== 3) bad(u.id, '응용 카드 ' + u.apply.length + '장');
  if (u.essays.length !== (u.apply.length ? 10 : 0)) bad(u.id, '새 서술형 ' + u.essays.length + '개');
  /* 응용·심화 객관식 3 + 3문제 */
  if (['apply', 'deep'].some(t => u.hard.filter(q => q.tier === t).length !== 3)) bad(u.id, '응용·심화 객관식 ' + u.hard.length + '개');
  u.hard.forEach(q => { const w = q.id; both(q.q, w); if (!q.explain || !q.pool || q.pool.length !== 4) return bad(w, '보기나 해설이 모자람'); both(q.explain, w); q.pool.forEach(c => both(c, w)); for (const l of ['ko', 'en']) if (new Set(q.pool.map(c => c[l])).size !== 4) bad(w, '보기 중복'); if (q.fig) pics(q.fig, w); if (q.explain.ko.length < 30) bad(w, '해설이 짧음'); if ((q.tier === 'deep') !== (q.topics.length > 1)) bad(w, '심화는 개념 둘 이상'); });
  /* 심화: 카드 2장(개념 둘 이상)과 시험 심화 문제. 중간고사 단원은 5문제 넘게 있어 10회 내내 겹치지 않음 */
  const nd = MS.examUnits(u.course, 'mid').includes(u) ? 5 : 3;
  if (u.deep.length !== 2) bad(u.id, '심화 카드 ' + u.deep.length + '장'); if (u.deepq.length < nd) bad(u.id, '시험 심화 문제 ' + u.deepq.length + '개');
  u.deep.forEach(c => { if (c.use.length < 2) bad(u.id, '심화 카드는 개념 둘 이상: ' + c.name.ko); });
  u.deepq.forEach(q => { if (q.topics.length < 2 || q.pts.length < 4 || q.pts.length > 5) bad(q.id, '심화 문제는 개념 둘 이상, 4~5점'); });
  [...u.apply, ...u.deep].forEach(c => { const w = u.id + (u.deep.includes(c) ? ' 심화 ' : ' 응용 ') + c.name.ko, n = c.talk.lines.length;
    if (!c.use.length || c.use.some(i => !u.topics[i])) bad(w, '쓰는 개념 번호'); if (!c.fig) bad(w, '그림 없음'); else pics(c.fig, w);
    if (c.ex.length !== 3 || c.ex.some(e => e.steps.length < 2)) bad(w, '문제 3개와 풀이 두 줄 이상'); if (c.plan.length < 2) bad(w, '계획');
    [c.name, c.hook, c.check, c.sum, c.bad && c.bad.bad, c.bad && c.bad.good, ...c.plan].forEach(t => both(t, w)); c.ex.forEach(e => { both(e.q, w); e.steps.forEach(s => { both(s.t, w); if (s.f) both(s.f, w); }); });
    if (n < 7 || n > 11) bad(w, '음성 줄 수 ' + n); if (c.talk.lines.filter(x => x.ask).length !== 1) bad(w, '생각할 물음은 하나'); if (c.talk.lines[0].f || c.talk.lines[0].ask || c.talk.lines[n - 1].f || c.talk.lines[n - 1].ask) bad(w, '처음과 끝은 말로'); c.talk.lines.forEach(x => sayOk(x, w)); });
  [...u.essays, ...u.deepq].forEach(q => { both(q.q, q.id); if (q.fig) pics(q.fig, q.id); if (q.pts.length < 3 || q.pts.length > 5) bad(q.id, '채점 기준 ' + q.pts.length); q.pts.forEach(p => both(p, q.id)); if (!q.model) return bad(q.id, '모범 답안 없음'); both(q.model, q.id); if (q.model.ko.length < 120 || q.model.en.length < 200) bad(q.id, '모범 답안이 짧음'); if (u.tasks.some(t => t.q.en === q.q.en)) bad(q.id, '서술형 중복'); });
  if (u.essays.length) { if ('TCA'.split('').some(c => u.essays.filter(q => q.cat === c).length < 3)) bad(u.id, '새 서술형 영역 치우침'); if (u.topics.some((t, i) => !u.essays.some(q => q.topic === i))) bad(u.id, '새 서술형 없는 주제'); }
}
/* 작은 질문 계단: 응용·심화 카드마다 물음 셋 이상, 그림은 두 말 모두 */
{ const st = (x, w, n = 3) => { if (!x || x.qs.length < n) return bad(w, '작은 질문 ' + (x ? x.qs.length : 0) + '개'); if (x.fig) pics(x.fig, w); x.qs.forEach(q => { both(q.q, w); both(q.a, w); both(q.why, w); }); };
  for (const u of MS.units) { u.apply.forEach((c, i) => st(c.steps, u.id + ' 응용 계단 ' + (i + 1))); u.deep.forEach((c, i) => st(c.steps, u.id + ' 심화 계단 ' + (i + 1))); u.topics.forEach((t, i) => t.steps && st(t.steps, u.id + ' 개념 계단 ' + (i + 1), 2)); } }
/* 자료실: 두 말이 모두 있고, 그림이 그려지고, 원소 118개의 전자 수가 원자번호와 같음 */
{ const R = MS.ref, H = l => ({ T: (k, e) => (l === 'ko' ? k : e), P: o => o[l], fmt: o => (typeof o === 'string' ? o : o[l]), lang: l });
  R.shelves.forEach(f => { both(f.name, '자료실'); f.groups.forEach(g => { both(g.name, '자료실'); if (!g.ids.length) bad('자료실', '빈 묶음 ' + g.name.ko); }); });
  R.sheets.forEach(s => { const w = '자료 ' + s.id; both(s.name, w); if (!s.short) bad(w, '자료실 차례에 없음 (js/content/ref-order.js)'); else { both(s.short, w); if (s.short.ko.length > 15) bad(w, '짧은 이름이 김'); } if (!s.at.length) bad(w, '쓰는 단원 없음'); if (!s.parts.some(p => p.k !== 'how' && p.k !== 'note' && p.k !== 'sub')) bad(w, '표 없음');
    s.parts.forEach(p => { if (p.t) both(p.t, w); if (p.fig) pics(p.fig, w); if (p.k === 'table') { if (!p.rows.length) bad(w, '빈 표'); [p.head, ...p.rows].forEach(r => r.forEach(c => { if (c.ko || c.en) both(c, w); for (const v of [c.ko, c.en]) { const m = /^%(\w*)/.exec(v); if (m && !R.WH.includes(m[1])) bad(w, '없는 그림 ' + v); } })); } });
    for (const l of ['ko', 'en']) { const h = R.html(s, H(l)); if (/NaN|undefined/.test(h)) bad(w, '깨진 화면'); if (l === 'en' && KO.test(h)) bad(w, '영어 화면에 한글 ' + h.match(/[^>]*[가-힣][^<]*/)[0].slice(0, 40)); } });
  if (R.els.length !== 118 || ['sym', 'ko', 'en'].some(k => new Set(R.els.map(e => e[k])).size !== 118)) bad('주기율표', '118개가 아님'); if (new Set(R.els.map(e => [e.f, e.row, e.col].join())).size !== 118) bad('주기율표', '자리 겹침');
  R.els.forEach(e => { if (e.shell.reduce((a, b) => a + b, 0) !== e.z) bad('주기율표 ' + e.sym, '전자 수'); const core = { He: 2, Ne: 10, Ar: 18, Kr: 36, Xe: 54, Rn: 86 }[(/\[(\w+)\]/.exec(e.conf) || [])[1]] || 0; if (core + [...e.conf.matchAll(/[spdf](\d+)/g)].reduce((a, m) => a + +m[1], 0) !== e.z) bad('주기율표 ' + e.sym, '전자 배치 ' + e.conf); if (!(parseFloat(e.mass.replace('[', '')) >= e.z)) bad('주기율표 ' + e.sym, '원자량'); }); }
/* 개념 더 깊이와 수식 풀이: 주제마다 물음 하나 이상, 식마다 뜻과 유도 두 줄 이상. 수식 표시가 풀리지 않고 남지 않는지도 봄 */
for (const u of MS.units) u.topics.forEach((t, i) => {
  const P = t.prove, w = u.id + ' #' + (i + 1) + ' 수식 풀이'; if (!P) return bad(w, '없음');
  if (P.qa.length < 1 || P.qa.length + P.forms.length < 2) bad(w, '설명이 적음');
  if (t.body.some(b => b.f) && !P.forms.length) bad(w, '식은 있는데 풀이가 없음');
  const eq = (o, w) => { both(o, w); for (const s of [o.ko, o.en]) if ((s.match(/\{/g) || []).length !== (s.match(/\}/g) || []).length || (s.match(/\(/g) || []).length !== (s.match(/\)/g) || []).length) bad(w, '괄호 짝이 안 맞음: ' + s.slice(0, 80)); };
  P.qa.forEach(x => { both(x.q, w); both(x.a, w); });
  P.syms.forEach(x => { both(x.k, w); both(x.d, w); });
  P.forms.forEach(f => { eq(f.f, w); both(f.name, w); if (f.say) both(f.say, w); else bad(w, '말로 읽기 없음: ' + f.name.ko); if (f.steps.length < 2) bad(w, '유도 한 줄뿐: ' + f.name.ko);
    f.steps.forEach(x => { both(x.t, w); if (x.f) eq(x.f, w); }); [...f.nums, ...f.units, ...f.scale, ...f.warn].forEach(x => both(x, w)); if (f.fig) pics(f.fig, w); });
});
/* 역사 이야기: 주제마다 제목, 이야기, 달라진 것, 뜻. 그림은 파일이 있고 출처와 이용 조건이 적혀 있어야 함 */
const storyPics = new Set();
for (const u of MS.units) u.topics.forEach((t, i) => {
  const S = t.story, w = u.id + ' #' + (i + 1) + ' 역사 이야기'; if (!S || !S.title || !S.after || !S.mean || !S.body.length) return bad(w, '빠진 칸');
  [S.title, S.after, S.mean, ...S.body].forEach(x => both(x, w)); if (S.body.reduce((n, x) => n + x.ko.length, 0) < 150) bad(w, '이야기가 짧음');
  const p = S.pic; if (!p) return; both(p.cap, w); storyPics.add(p.file.split('/').pop());
  if (!fs.existsSync(path.join(root, p.file))) return bad(w, '그림 파일 없음 ' + p.file); if (fs.statSync(path.join(root, p.file)).size > 120000) bad(w, '그림이 큼 ' + p.file);
  if (!p.by || !p.lic || !/^https:\/\//.test(p.url) || !(p.w > 0 && p.h > 0)) bad(w, '그림 출처');
});
if (fs.existsSync(path.join(root, 'img/story'))) for (const f of fs.readdirSync(path.join(root, 'img/story'))) if (!storyPics.has(f)) bad('역사 이야기', '안 쓰는 그림 ' + f);
if (process.argv.includes('-v')) console.log('음성 설명 ' + talks + '개');
/* AI에게 붙여넣을 글: 문제, 기준, 내 답이 빠짐없이 들어 있고 앱 안의 표시가 남지 않아야 함 */
for (const u of MS.units) for (const q of [...u.tasks, ...(u.essays || []), ...(u.deepq || [])]) for (const l of ['ko', 'en']) {
  const w = u.id + ' AI 채점 글 ' + q.id, s = MS.askText({ course: u.title, cats: q.cat, q: q.q, fig: q.fig, pts: q.pts, model: q.model, answer: 'MY-ANSWER', lang: l, to: l });
  if (/undefined|\[object|NaN(?![A-Z₃])|\{[^{}]*\|/.test(s)) bad(w, '깨진 글'); if (l === 'en' && KO.test(s)) bad(w, '영어에 한글');
  if (!s.includes('MY-ANSWER') || !s.includes('\n' + q.pts.length + '. ')) bad(w, '빠진 칸'); if (!MS.AI_CATS[q.cat] || !s.includes('OCDSB') || !s.includes('95')) bad(w, '성취 평가표 빠짐'); if (q.fig && !MS.figText(q.fig, l).trim()) bad(w, '그림 글 없음');
}
/* 앱 안의 AI 채점: 모양이 틀린 답은 버리고, 보내는 글에 키가 섞이지 않고, 주소는 CSP 에 허락된 곳뿐이어야 함 */
{
  const A = MS.ai, good = { points: [{ n: 2, got: false, why: 'b' }, { n: 1, got: true, why: 'a' }], levels: [{ cat: 'K', level: '3+', why: 'c' }], good: 'g', fix: 'f', better: 'h' }, no = (f, w) => { try { f(); } catch (e) { if (e.code) return; } bad('AI 채점', w); };
  if (A.check(JSON.stringify(good), 2, 'K').got.join() !== 'true,false') bad('AI 채점', '기준 차례');
  no(() => A.check('{', 2, 'K'), '깨진 글'); no(() => A.check('null', 2, 'K'), '빈 답'); no(() => A.check(JSON.stringify(good), 3, 'K'), '기준 수'); no(() => A.check(JSON.stringify(good), 2, 'AC'), '영역'); no(() => A.check(JSON.stringify({ ...good, levels: [{ cat: 'K', level: '5', why: '' }] }), 2, 'K'), '수준');
  for (const [k, w] of Object.entries(A.WHO)) { for (const u of [w.list, w.post]) if (!html.includes(new URL(u).origin)) bad('AI 채점', 'CSP 에 없는 주소 ' + u); const b = JSON.stringify(w.body(w.models[0][0], 'ASK', 'AC')); if (!b.includes('ASK') || /sk-/.test(b)) bad('AI 채점', k + ' 요청'); }
  if (A.looks('claude', 'sk-ant-admin01-x') || !A.looks('claude', 'sk-ant-api03-x') || A.looks('openai', 'sk-ant-api03-x') || !A.looks('openai', 'sk-proj-x')) bad('AI 채점', '키 모양');
  for (const l of ['ko', 'en']) { const s = MS.askText({ api: true, course: 'X', cats: 'K', q: 'Q', pts: ['a', 'b'], answer: 'MY', lang: l, to: l }); if (!s.includes('points:') || !s.includes('better:') || /undefined/.test(s) || (l === 'en' && KO.test(s))) bad('AI 채점', '부탁하는 글 ' + l); }
  Object.entries(A.say).forEach(([k, x]) => both(x, 'AI 채점 말 ' + k));
}
const v = globalThis.APP_VERSION || (globalThis.window && window.APP_VERSION), top = (read('CHANGELOG.md').match(/v(\d+\.\d+\.\d+)/) || [])[1];
if (v !== top) bad('버전', v + ' ≠ ' + top);
/* 앱 설치: 하나라도 없으면 설치나 오프라인 저장이 통째로 실패함 */
const app = JSON.parse(read('manifest.webmanifest')), size = f => { const b = fs.readFileSync(path.join(root, f)); return b.readUInt32BE(16) + 'x' + b.readUInt32BE(20); };
for (const f of [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map(m => m[1]).concat(app.icons.map(i => i.src))) if (!fs.existsSync(path.join(root, f))) bad('앱 설치', '없는 파일 ' + f);
for (const i of app.icons) if (size(i.src) !== i.sizes) bad('앱 설치', '아이콘 크기 ' + i.src);
const list = [...errs.keys()];
if (process.argv.includes('-v')) console.log('그림 문제 ' + MS.units.reduce((s, u) => s + u.figs.length, 0) + '개, 그림 서술형 ' + MS.units.reduce((s, u) => s + u.tasks.length, 0) + '개');
if (process.argv.includes('-v')) console.log(counts.join('\n'));
if (process.argv.includes('-v')) console.log('단원 시험 1·2회 겹침 (객관식/용어): ' + forms.filter(f => !f.endsWith(' 0/0')).join(', '));
if (list.length) { console.log(list.slice(0, 120).join('\n')); console.log('문제 ' + list.length + '건'); process.exit(1); }
console.log('통과: 과목 ' + MS.courses.length + '개, 단원 ' + MS.units.length + '개, 문제 ' + MS.units.reduce((s, u) => s + [0, 1, 2].reduce((t, l) => t + MS.bankOf(u.id, l).length, 0), 0) + '개');
