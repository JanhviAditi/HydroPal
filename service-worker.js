/* ══════════════════════════════════════════════
   HydroPal — Service Worker
   Handles notification scheduling in background
   ══════════════════════════════════════════════ */

const CACHE_NAME = 'hydropal-v1';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './manifest.json',
    './assets/happy.png',
    './assets/neutral.png',
    './assets/worried.png',
    './assets/speaking.png',
    './assets/proud.png'
];

// Mizu's reminder messages (no emoji)
const REMINDER_MESSAGES = [
    "Hey! Mizu here. Time for a sip of water!",
    "Your body needs water. Take a quick drink break!",
    "Hydration check! Have you had some water recently?",
    "Mizu says: a glass of water will make you feel great!",
    "Quick reminder to stay hydrated. Your body will thank you!",
    "Water break! Even a small sip counts.",
    "Don't forget to drink water. Mizu is watching!",
    "Time to refill your glass. Stay fresh, stay hydrated!",
    "Mizu's gentle nudge: drink some water now.",
    "Your hydration goal is waiting. Take a sip!"
];

// ── Install: Cache assets ──
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

// ── Activate: Clean old caches ──
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

// ── Fetch: Serve from cache, fall back to network ──
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(cached => cached || fetch(event.request))
    );
});

// ── Notification click: open or focus the app ──
self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true })
            .then(clients => {
                // If already open, focus it
                for (const client of clients) {
                    if (client.url.includes('index.html') || client.url.endsWith('/')) {
                        return client.focus();
                    }
                }
                // Otherwise open a new window
                return self.clients.openWindow('./');
            })
    );
});

// ── Message handler: schedule/cancel reminders ──
let reminderInterval = null;

self.addEventListener('message', event => {
    const { type, intervalMin } = event.data;

    if (type === 'SCHEDULE_REMINDERS') {
        // Clear any existing interval
        if (reminderInterval) clearInterval(reminderInterval);

        if (intervalMin <= 0) {
            reminderInterval = null;
            return;
        }

        const ms = intervalMin * 60 * 1000;

        reminderInterval = setInterval(() => {
            const msg = REMINDER_MESSAGES[Math.floor(Math.random() * REMINDER_MESSAGES.length)];
            self.registration.showNotification('HydroPal', {
                body: msg,
                icon: './assets/happy.png',
                badge: './assets/icon-192.png',
                tag: 'hydropal-reminder',       // replaces previous, avoids stacking
                renotify: true,
                vibrate: [200, 100, 200],
                actions: [
                    { action: 'drink', title: 'Log Water' },
                    { action: 'dismiss', title: 'Dismiss' }
                ]
            });
        }, ms);
    }

    if (type === 'CANCEL_REMINDERS') {
        if (reminderInterval) {
            clearInterval(reminderInterval);
            reminderInterval = null;
        }
    }
});
