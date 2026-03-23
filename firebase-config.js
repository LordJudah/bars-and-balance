// Firebase client SDK initialization
// window.FIREBASE_CONFIG is injected by the server at /firebase-init.js
(function () {
  if (typeof firebase === 'undefined') {
    console.error('Firebase SDK not loaded');
    return;
  }
  if (!firebase.apps.length) {
    if (!window.FIREBASE_CONFIG || !window.FIREBASE_CONFIG.apiKey) {
      console.error('Firebase config missing — check server environment variables');
      return;
    }
    firebase.initializeApp(window.FIREBASE_CONFIG);
  }
})();
