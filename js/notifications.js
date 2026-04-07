// ─── Daily Elevation: Push Notification Logic ─────────────────────────────────
// Bars & Balance · True He(ART) Academy
// Depends on: Firebase SDK (compat), firebase-config.js, js/acronyms.js

// ─── FCM Initialization ───────────────────────────────────────────────────────

let messagingInstance = null;

/**
 * Lazily initializes Firebase Messaging.
 * Returns null if the browser does not support it.
 */
function getMessaging() {
  if (messagingInstance) return messagingInstance;

  try {
    if (typeof firebase === "undefined" || !firebase.messaging) return null;
    messagingInstance = firebase.messaging();
    return messagingInstance;
  } catch {
    return null;
  }
}

// ─── Token Management ─────────────────────────────────────────────────────────

/**
 * Requests notification permission, retrieves the FCM token, and saves it
 * to the backend so the server can send scheduled push notifications.
 *
 * @param {string} vapidKey - The VAPID public key from Firebase Console.
 */
async function requestAndSaveFcmToken(vapidKey) {
  const messaging = getMessaging();
  if (!messaging) {
    console.warn("Firebase Messaging is not supported in this browser.");
    return;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.info("Notification permission not granted.");
      updateNotificationUI("denied");
      return;
    }

    const token = await messaging.getToken({ vapidKey });
    if (!token) {
      console.warn("No FCM token received.");
      return;
    }

    await saveFcmTokenToServer(token);
    updateNotificationUI("granted");
  } catch (err) {
    console.error("Error requesting FCM token:", err);
  }
}

/**
 * Sends the FCM token to the backend for storage in Firestore.
 * @param {string} token - The FCM device token.
 */
async function saveFcmTokenToServer(token) {
  const user = firebase.auth().currentUser;
  if (!user) {
    // Store token locally until user signs in
    localStorage.setItem("pending-fcm-token", token);
    return;
  }

  try {
    const idToken = await user.getIdToken();
    const response = await fetch("/api/save-fcm-token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: idToken, fcmToken: token })
    });

    if (!response.ok) {
      const err = await response.json();
      console.error("Failed to save FCM token:", err.error);
    } else {
      console.info("FCM token saved successfully.");
      localStorage.removeItem("pending-fcm-token");
    }
  } catch (err) {
    console.error("Network error saving FCM token:", err);
  }
}

/**
 * If a pending FCM token was stored before the user signed in,
 * attempt to save it now that auth state is known.
 */
async function flushPendingFcmToken() {
  const pending = localStorage.getItem("pending-fcm-token");
  if (pending) {
    await saveFcmTokenToServer(pending);
  }
}

// ─── Foreground Message Handler ───────────────────────────────────────────────

/**
 * Listens for FCM messages while the app is in the foreground and
 * displays them as a toast notification using the app's existing toast system.
 */
function initForegroundMessageHandler() {
  const messaging = getMessaging();
  if (!messaging) return;

  messaging.onMessage((payload) => {
    const title = payload.notification?.title || "Daily Elevation";
    const body = payload.notification?.body || "";
    const message = body ? `${title}: ${body}` : title;

    if (typeof showToast === "function") {
      showToast(message);
    } else {
      console.info("Foreground notification:", message);
    }
  });
}

// ─── UI State Updates ─────────────────────────────────────────────────────────

/**
 * Updates the notification opt-in UI based on current permission state.
 * @param {"granted"|"denied"|"default"} state
 */
function updateNotificationUI(state) {
  const optInContainer = document.getElementById("notification-opt-in");
  if (!optInContainer) return;

  if (state === "granted") {
    optInContainer.innerHTML = `
      <span class="elevation-notif-status">
        <span class="notif-dot active"></span>
        Morning affirmations are on
      </span>
    `;
    optInContainer.style.display = "flex";
  } else if (state === "denied") {
    optInContainer.style.display = "none";
  }
}

// ─── Button Handler ───────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn-enable-notifications");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    btn.disabled = true;
    btn.textContent = "Enabling…";

    // VAPID key is injected via the server's /firebase-init.js endpoint.
    // If window.FIREBASE_VAPID_KEY is not set, fall back to a placeholder.
    const vapidKey = window.FIREBASE_VAPID_KEY || "";

    await requestAndSaveFcmToken(vapidKey);

    btn.disabled = false;
    btn.textContent = "Enable Daily Push Notifications";
  });

  // Initialize foreground message handler
  initForegroundMessageHandler();
});
