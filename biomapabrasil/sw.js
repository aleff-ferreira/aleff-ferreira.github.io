// BioMapaBrasil, um produto da Amazonia Works. Licenciado conforme LICENSE e NOTICE.md.
// O site mudou para https://amazoniaworks.com/biomapabrasil/. Quem visitou este endereço tem uma cópia guardada para
// abrir sem rede. Este service worker apaga essa cópia e retira-se.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((ks) => Promise.all(ks.filter((k) => k.startsWith('bmb-')).map((k) => caches.delete(k))))
  .then(() => self.registration.unregister())));
