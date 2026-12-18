/* 차계부 서비스 워커
   새 버전을 올릴 때는 아래 VERSION 숫자만 올리면 됩니다 (예: 1.1.0 → 1.1.1).
   휴대폰은 앱을 열 때 이 파일이 바뀐 것을 알아채고 새 버전을 받아, 화면 위쪽에 "새 버전이 있어요"를 띄웁니다. */
const VERSION='1.6.0';
const APP='chagyebu-app-'+VERSION;
const OCR='chagyebu-ocr-pp1';   // 글자 읽기 도구는 크기가 커서 따로 보관 (앱 업데이트 때 다시 받지 않음)
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./addr/admin.json'];

self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==APP&&k!==OCR&&k.startsWith('chagyebu')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{
  if(e.data==='skip')self.skipWaiting();
  else if(e.data==='version')e.ports[0]?.postMessage(VERSION);
});
const put=(name,req,res)=>{if(res&&res.ok){const c=res.clone();caches.open(name).then(x=>x.put(req,c))}return res};
self.addEventListener('fetch',e=>{
  const req=e.request,u=new URL(req.url);
  if(req.method!=='GET')return;
  if(u.origin===location.origin){
    if(u.pathname.includes('/ocr/')){ // 글자 읽기 도구: 한 번 받으면 저장본 사용
      e.respondWith(caches.open(OCR).then(c=>c.match(req)).then(r=>r||fetch(req).then(n=>put(OCR,req,n))));return}
    if(req.mode==='navigate'){ // 앱 화면: 이 버전에 저장된 것 사용 (업데이트는 서비스 워커가 담당)
      e.respondWith(caches.open(APP).then(c=>c.match(req,{ignoreSearch:true})).then(r=>r||fetch(req).then(n=>put(APP,req,n)).catch(()=>caches.open(APP).then(c=>c.match('./index.html')))));return}
    e.respondWith(caches.open(APP).then(c=>c.match(req,{ignoreSearch:true})).then(r=>r||fetch(req).then(n=>put(APP,req,n))));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){ // 글꼴: 저장본 우선
    e.respondWith(caches.match(req).then(r=>r||fetch(req).then(n=>put(APP,req,n))).catch(()=>new Response('',{status:504})));
  }
});
