/* 앱으로 설치했을 때 인터넷 없이도 열리게 하는 파일 / service worker.
   js/version.js 의 숫자가 바뀌면 브라우저가 새 버전으로 보고 모든 파일을 새로 받습니다.
   받아 둘 목록은 index.html 에서 읽으므로 스크립트를 더해도 여기를 고칠 필요가 없습니다. */
'use strict';
self.window = self;
importScripts('js/version.js');
/* 같은 주소(github.io)를 다른 과목 앱도 함께 쓰므로 이 앱 이름이 붙은 저장소만 다룸 */
const PREFIX = 'science-study-', CACHE = PREFIX + self.APP_VERSION;
/* 역사 이야기 그림은 많아서 미리 받지 않고, 한 번 본 것만 따로 모아 둠. 새 버전이 나와도 지우지 않음 */
const PICS = PREFIX + 'pics', ispic = p => p.includes('/img/story/');

async function fill() {
  const get = async f => { const r = await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw new Error(f + ' ' + r.status); return r; };
  const page = await get('./'), html = await page.clone().text();
  const files = [...new Set([...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map(m => m[1]))];
  const got = await Promise.all(files.map(async f => [f, await get(f)]));
  /* 배포 도중이라 예전 파일이 섞여 있으면 저장하지 않고 다음에 다시 받음 */
  const version = await got.find(([f]) => f === 'js/version.js')[1].clone().text();
  if (!version.includes("'" + self.APP_VERSION + "'")) throw new Error('version mismatch');
  const cache = await caches.open(CACHE);
  await Promise.all([['./', page], ...got].map(([f, r]) => cache.put(f, r)));
}

self.addEventListener('install', e => e.waitUntil(fill()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE && k !== PICS) await caches.delete(k);
  await self.clients.claim();
})()));
/* 업데이트 단추를 누르면 기다리던 새 버전으로 바로 바꿈 */
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  /* no-store 는 새 버전 확인(js/update.js)이라 저장본을 주지 않음 */
  if (req.method !== 'GET' || url.origin !== location.origin || req.cache === 'no-store' || req.cache === 'reload') return;
  const root = new URL('./', location.href).pathname;
  const key = url.pathname === root + 'index.html' ? root : url.pathname;
  if (req.mode === 'navigate' && key !== root) return;
  if (ispic(key)) {
    e.respondWith((async () => {
      const box = await caches.open(PICS), old = await box.match(key);
      if (old) return old;
      const r = await fetch(req);
      if (r.status === 200) await box.put(key, r.clone()).catch(() => {});
      return r;
    })());
    return;
  }
  e.respondWith((async () => (await (await caches.open(CACHE)).match(key)) || fetch(req))());
});
