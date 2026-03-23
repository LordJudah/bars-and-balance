// ─── Start Checkout (7-day trial → $3/month) ─────────────────────────────────

async function startCheckout() {
  const user = typeof firebase !== 'undefined' ? firebase.auth().currentUser : null;

  if (!user) {
    showModal('modal-login');
    return;
  }

  const btn = document.getElementById('btn-start-trial');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Redirecting to checkout…';
  }

  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      throw new Error(data.error || 'Failed to start checkout');
    }
  } catch (err) {
    console.error('Checkout error:', err);
    showToast('Something went wrong starting checkout. Please try again.');
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Start Free Trial';
    }
  }
}

// ─── Open Billing Portal ──────────────────────────────────────────────────────

async function openBillingPortal() {
  const user = typeof firebase !== 'undefined' ? firebase.auth().currentUser : null;
  if (!user) {
    showModal('modal-login');
    return;
  }

  const btn = document.getElementById('btn-manage');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Loading…';
  }

  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/create-portal-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      throw new Error(data.error || 'Failed to open billing portal');
    }
  } catch (err) {
    console.error('Portal error:', err);
    showToast('Could not open billing portal. Please try again.');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Manage Plan';
    }
  }
}
