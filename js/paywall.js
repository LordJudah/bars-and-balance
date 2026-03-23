// ─── Modal helpers ────────────────────────────────────────────────────────────

function showModal(id) {
  document.querySelectorAll('.modal-overlay').forEach((m) => m.classList.remove('active'));
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    const first = modal.querySelector('input, button');
    if (first) setTimeout(() => first.focus(), 80);
  }
}

function hideModals() {
  document.querySelectorAll('.modal-overlay').forEach((m) => m.classList.remove('active'));
  document.body.classList.remove('modal-open');
  clearModalErrors();
}

function clearModalErrors() {
  document.querySelectorAll('.modal-error').forEach((el) => {
    el.textContent = '';
    el.style.display = 'none';
  });
}

function setModalError(id, message) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = message;
    el.style.display = 'block';
  }
}

// ─── Access check ─────────────────────────────────────────────────────────────

async function hasPaidAccess() {
  if (typeof firebase === 'undefined') return false;
  const user = firebase.auth().currentUser;
  if (!user) return false;

  try {
    const doc = await firebase.firestore().collection('users').doc(user.uid).get();
    if (!doc.exists) return false;
    const data = doc.data();

    if (data.subscription === 'active') return true;

    if (data.subscription === 'trial' && data.trialStart) {
      const trialEnd =
        data.trialStart.toDate().getTime() + 7 * 24 * 60 * 60 * 1000;
      return Date.now() < trialEnd;
    }

    return false;
  } catch (err) {
    console.error('Access check error:', err);
    return false;
  }
}

// ─── Show paywall ─────────────────────────────────────────────────────────────

function showPaywall() {
  if (typeof firebase !== 'undefined' && firebase.auth().currentUser) {
    showModal('modal-paywall');
  } else {
    showModal('modal-login');
  }
}

// ─── Auth UI state ────────────────────────────────────────────────────────────

function updateAuthUI(user) {
  const loggedOut = document.getElementById('auth-logged-out');
  const loggedIn = document.getElementById('auth-logged-in');
  const emailEl = document.getElementById('auth-email');

  if (user) {
    if (loggedOut) loggedOut.style.display = 'none';
    if (loggedIn) loggedIn.style.display = 'flex';
    if (emailEl) emailEl.textContent = user.email;
  } else {
    if (loggedOut) loggedOut.style.display = 'flex';
    if (loggedIn) loggedIn.style.display = 'none';
  }
}

// ─── DOM event wiring ─────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Backdrop click to close
  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) hideModals();
    });
  });

  // ESC to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideModals();
  });

  // Modal switches
  document.getElementById('switch-to-signup')?.addEventListener('click', (e) => {
    e.preventDefault();
    clearModalErrors();
    showModal('modal-signup');
  });

  document.getElementById('switch-to-login')?.addEventListener('click', (e) => {
    e.preventDefault();
    clearModalErrors();
    showModal('modal-login');
  });

  document.getElementById('paywall-to-login')?.addEventListener('click', (e) => {
    e.preventDefault();
    showModal('modal-login');
  });

  // Topbar auth buttons
  document.getElementById('btn-signin')?.addEventListener('click', () => showModal('modal-login'));
  document.getElementById('btn-signup')?.addEventListener('click', () => showModal('modal-signup'));
  document.getElementById('btn-logout')?.addEventListener('click', () => {
    if (typeof signOut === 'function') signOut();
  });
  document.getElementById('btn-manage')?.addEventListener('click', () => {
    if (typeof openBillingPortal === 'function') openBillingPortal();
  });

  // Paywall CTA
  document.getElementById('btn-start-trial')?.addEventListener('click', () => {
    if (typeof startCheckout === 'function') startCheckout();
  });

  // Post-checkout success redirect
  const params = new URLSearchParams(window.location.search);
  if (params.get('subscribed') === '1') {
    window.history.replaceState({}, '', '/');
    setTimeout(
      () => showToast('Welcome! Your 7-day trial has started. Enjoy Bars & Balance!'),
      600
    );
  }
});
