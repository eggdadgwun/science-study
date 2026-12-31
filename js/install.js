/* 앱 설치 단추 / install button. 브라우저가 설치할 수 있다고 알려 줄 때만 홈 화면에 나옵니다. */
(function () {
  'use strict';
  const button = document.getElementById('install');
  let ask = null;
  const show = () => {
    button.textContent = '📲 ' + (document.documentElement.lang !== 'en' ? '앱으로 설치하기' : 'Install as an app');
    button.hidden = !ask || (location.hash || '#/') !== '#/';
  };
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; show(); });
  window.addEventListener('appinstalled', () => { ask = null; show(); });
  window.addEventListener('hashchange', show);
  new MutationObserver(show).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  /* 한 번 물어본 뒤에는 같은 알림을 다시 쓸 수 없음 */
  button.onclick = () => { const e = ask; ask = null; show(); if (e) e.prompt(); };
})();
