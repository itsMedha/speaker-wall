// Only job: catch songs shared from other apps and hand them to a room that is already open.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

const ask = (client, share) => new Promise(done => {
  const c = new MessageChannel();
  c.port1.onmessage = e => done({ client, app: e.data.app });
  setTimeout(() => done(null), 700);
  client.postMessage({ share }, [c.port2]);
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const text = ['share_text', 'share_url', 'share_title'].map(k => u.searchParams.get(k) || '').join(' ').trim();
  if (e.request.mode !== 'navigate' || !text) return;
  e.respondWith((async () => {
    const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const host = (await Promise.all(open.map(c => ask(c, text)))).find(Boolean);
    if (!host) return fetch(self.registration.scope);
    if (host.app) return new Response(null, { status: 204 });   // stay on the open room; the song is already in its queue
    return new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Added</title><body style="margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;padding:24px;background:#ffc62b;color:#1d1712;font:18px system-ui"><h1 style="margin:0">Added</h1><p>The song is in your queue. Go back to the browser tab where your room is open.', { headers: { 'content-type': 'text/html' } });
  })());
});
