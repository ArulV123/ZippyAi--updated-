// Zippy AI — background helper for reminders.
// Put this file in the same folder as index.html. It only shows notifications
// and opens Zippy when one is tapped; it does not cache or change the page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const open = all.find(c => 'focus' in c);
    if (open) return open.focus();
    return self.clients.openWindow(self.registration.scope);
  })());
});
