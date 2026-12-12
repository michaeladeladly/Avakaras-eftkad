// بدون تخزين: البرنامج دايمًا بيتحمّل من النت فالتحديثات بتوصل على طول
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',()=>{});
