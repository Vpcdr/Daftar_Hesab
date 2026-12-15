var C='sanad-v17',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].concat(['doc','docs','cust','rep','bal','notes','inst','tools','mgmt','vpcdr-light','vpcdr-dark'].map(function(n){return 'icons/'+n+'.webp'}));
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(A.map(function(u){return fetch(u,{cache:'reload'}).then(function(r){if(r&&r.ok)return c.put(u,r)}).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
function put(q,r){if(r&&r.ok&&r.type=='basic'){var cp=r.clone();caches.open(C).then(function(c){c.put(q,cp)})}return r}
self.addEventListener('fetch',function(e){var q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 if(/\/icons\//.test(q.url)){e.respondWith(caches.match(q).then(function(m){return m||fetch(q).then(function(r){return put(q,r)})}));return}
 // صفحه و فایل‌های اصلی: اول شبکه (با مهلت ۲٫۵ ثانیه)، وگرنه حافظه؛ تا برنامه هم تازه بماند هم سریع باز شود
 e.respondWith(Promise.race([fetch(q).then(function(r){return put(q,r)}),new Promise(function(_,rej){setTimeout(rej,2500)})]).catch(function(){return caches.match(q).then(function(m){return m||caches.match('index.html')})}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(function(l){return l.length?l[0].focus():clients.openWindow('./')}))});
