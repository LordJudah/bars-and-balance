// ─── Firebase Messaging Service Worker ───────────────────────────────────────
// Bars & Balance · True He(ART) Academy
//
// This service worker handles push notifications when the app is in the
// background or closed. It must be served from the root of the domain.
//
// Firebase Messaging SDK version must match the one used in index.html.

importScripts("https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js");

// ─── Config ───────────────────────────────────────────────────────────────────
// The service worker cannot access window.FIREBASE_CONFIG, so we fetch the
// config from the /firebase-init.js endpoint on install and cache it.

let firebaseInitialized = false;

async function initFirebase() {
  if (firebaseInitialized) return;

  try {
    // Fetch config from the server endpoint
    const response = await fetch("/firebase-init.js");
    const scriptText = await response.text();

    // Extract the JSON config object from the script text
    const match = scriptText.match(/window\.FIREBASE_CONFIG\s*=\s*(\{[\s\S]*?\});/);
    if (!match) {
      console.error("[SW] Could not parse FIREBASE_CONFIG from /firebase-init.js");
      return;
    }

    // eslint-disable-next-line no-eval
    const config = JSON.parse(match[1]);

    if (!firebase.apps.length) {
      firebase.initializeApp(config);
    }

    firebase.messaging();
    firebaseInitialized = true;
    console.info("[SW] Firebase Messaging initialized.");
  } catch (err) {
    console.error("[SW] Firebase init error:", err);
  }
}

// ─── Service Worker Lifecycle ─────────────────────────────────────────────────

self.addEventListener("install", (event) => {
  event.waitUntil(initFirebase());
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(clients.claim());
});

// ─── Background Message Handler ───────────────────────────────────────────────
// This fires when a notification arrives while the app is in the background.

self.addEventListener("push", async (event) => {
  await initFirebase();

  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { notification: { title: "Daily Elevation", body: event.data?.text() || "" } };
  }

  const notification = data.notification || {};
  const title = notification.title || "Daily Elevation";
  const options = {
    body: notification.body || "",
    icon: "/logo.png",
    badge: "/logo.png",
    tag: "daily-elevation",
    renotify: true,
    data: {
      url: data.data?.url || "/"
    }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// ─── Notification Click Handler ───────────────────────────────────────────────

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const targetUrl = event.notification.data?.url || "/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      // If the app is already open, focus it
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && "focus" in client) {
          return client.focus();
        }
      }
      // Otherwise open a new window
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
