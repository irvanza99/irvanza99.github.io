// Penghapus service worker lama (Scanner LJK dulu dipasang di alamat utama).
// Membersihkan cache lama lalu melepas diri, agar tidak mengganggu aplikasi di sub-alamat.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k.startsWith('scanner-ljk-v')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach(c => { try { c.navigate(c.url); } catch (err) {} });
  })());
});
