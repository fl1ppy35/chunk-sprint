/* Service worker: rede primeiro, cópia local como reserva.
   Com internet, sempre carrega a versão mais nova do GitHub Pages;
   sem internet, abre a última versão que ficou guardada no aparelho. */
var CACHE = 'chunk-sprint-v6';
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  // cache:'no-cache' faz o navegador perguntar ao GitHub Pages se o arquivo mudou
  // (resposta curta quando não mudou). Sem isso ele reaproveita a cópia por até
  // 10 minutos e pode juntar arquivo novo com arquivo velho logo depois de um push.
  var same = new URL(e.request.url).origin === self.location.origin;
  var net = same ? fetch(e.request.url, {cache:'no-cache', credentials:'same-origin'}) : fetch(e.request);
  e.respondWith(net.then(function(res){
    if(res && res.ok && (res.type === 'basic' || res.type === 'cors')){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
    }
    return res;
  }).catch(function(){
    return caches.match(e.request).then(function(hit){ return hit || caches.match('./'); });
  }));
});
