const CACHE='star-station-v23';self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./gacha-machine.png','./fire-truck-card.png','./excavator-story-card.png','./bulldozer-card.png','./beetle-card.png','./pickup-card.jpg','./jeep-card.jpg','./recycle-card.jpg','./breaker-card.png','./dump-card.png','./wheeled-excavator-card.png','./mixer-card.png','./giraffe-crane-card.png','./welcome-art.png','./star-icon.png','./album-icon.png','./parent-icon.png','./launcher-192.png','./launcher-512.png','./launcher-v2-192.png','./launcher-v2-512.png','./railway-welcome.png','./launcher-v3-192.png','./launcher-v3-512.png','./ladder-card.jpg','./ambulance-card.jpg','./recovery-card.jpg','./highspeed-card.jpg','./steam-card.jpg','./metro-card.jpg','./bus-card.jpg','./japan-garbage-card.jpg','./orange-cat-card.jpg','./black-cat-card.jpg','./animal-dog.png','./animal-giraffe.png','./sprite-giraffe.png','./sprite-crane-giraffe.png','./animal-crane-giraffe.png','./animal-orange-cat.png','./animal-black-cat.png','./animal-leopard-cat.png','./animal-bear.png','./animal-pangolin.png','./animal-magpie.png']))));self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});







