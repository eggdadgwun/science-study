/* 새 버전 확인 / update check. 버전 파일만 읽고 학생 정보는 보내지 않습니다. */
(function () {
  'use strict';
  /* 웹주소로 열었을 때만 같은 사이트의 최신 version.js 를 확인. 파일로 열면 확인하지 않음 */
  if (!/^https?:$/.test(location.protocol)) return;
  const SRC = 'js/version.js';
  const button = document.getElementById('update');
  const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
  const ko = () => document.documentElement.lang !== 'en';
  let latest = null, last = 0;
  /* 앱 설치와 인터넷 없이 열기 (sw.js). 못 쓰는 브라우저에서는 null */
  const worker = 'serviceWorker' in navigator ? navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => null) : Promise.resolve(null);
  /* 새 버전 파일을 모두 받을 때까지 기다렸다가 바꿈 */
  async function swap(reg) {
    if (!reg.waiting) await reg.update();
    const next = reg.waiting || reg.installing;
    if (!next) return;
    await new Promise((ok, no) => {
      const see = () => { if (next.state === 'installed') next.postMessage('skip'); else if (next.state === 'activated') ok(); else if (next.state === 'redundant') no(new Error('install failed')); };
      next.addEventListener('statechange', see); see();
    });
  }

  const label = () => { if (latest) button.textContent = '🔄 ' + (ko() ? '업데이트가 있어요' : 'Update available') + ' (v' + latest + ')'; };
  async function check() {
    if (latest || Date.now() - last < 60000) return;
    last = Date.now();
    try {
      const res = await fetch(SRC, { cache: 'no-store' });
      const m = res.ok && /APP_VERSION = '(\d+\.\d+\.\d+)'/.exec(await res.text());
      if (m && newer(m[1], window.APP_VERSION)) { latest = m[1]; label(); button.hidden = false; }
    } catch (e) { /* 인터넷이 없으면 조용히 넘어감 */ }
  }

  button.onclick = async () => {
    if (location.hash === '#/play' && !confirm(ko() ? '지금 풀던 문제는 처음부터 다시 풀어야 해요. 업데이트할까요?' : 'You will lose your place in this question set. Update now?')) return;
    button.disabled = true;
    button.textContent = '⏳ ' + (ko() ? '새 버전을 받는 중이에요' : 'Downloading the update');
    /* 브라우저에 저장된 예전 파일을 새 파일로 바꾼 뒤 다시 열기 */
    const files = [location.pathname].concat([...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e => e.src || e.href));
    try {
      const reg = await worker;
      if (reg && reg.active) { await swap(reg); location.reload(); return; }
      const page = await (await fetch(location.pathname, { cache: 'reload' })).text();
      new DOMParser().parseFromString(page, 'text/html').querySelectorAll('script[src]').forEach(e => files.push(e.getAttribute('src')));
      await Promise.all([...new Set(files.map(f => new URL(f, location.href).href))].map(f => fetch(f, { cache: 'reload' })));
      location.reload();
    } catch (e) { button.disabled = false; label(); alert(ko() ? '업데이트하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.' : 'Update failed. Check your connection and try again.'); }
  };

  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  setInterval(check, 30 * 60000);
  check();
})();
