// Do not cache login, guest links, API responses, or participant/payment data.
// The app requires an online connection for synchronization.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate'||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(fetch(e.request).catch(()=>new Response(
    '<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RAKURAKU SUISUI</title><body style="background:#101010;color:#f5f5f5;font:16px system-ui;padding:30px"><h1>RAKURAKU SUISUI</h1><p>インターネットに接続するとイベントを読み込めます。</p><button onclick="location.reload()" style="background:#f5f5f5;color:#101010;border:0;border-radius:10px;padding:14px">再読み込み</button></body></html>',
    {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
