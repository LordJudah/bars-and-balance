// ─── Sign Up ─────────────────────────────────────────────────────────────────

async function signUp(name, email, password) {
  const cred = await firebase.auth().createUserWithEmailAndPassword(email, password);
  const user = cred.user;

  await user.updateProfile({ displayName: name });

  await firebase.firestore().collection('users').doc(user.uid).set({
    email,
    name,
    subscription: 'trial',
    trialStart: firebase.firestore.FieldValue.serverTimestamp(),
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
  });

  return user;
}

// ─── Sign In ──────────────────────────────────────────────────────────────────

async function signIn(email, password) {
  const cred = await firebase.auth().signInWithEmailAndPassword(email, password);
  return cred.user;
}

// ─── Sign Out ─────────────────────────────────────────────────────────────────

async function signOut() {
  await firebase.auth().signOut();
  updateAuthUI(null);
  if (typeof renderActivities === 'function') renderActivities();
  if (typeof renderLogSection === 'function') renderLogSection();
  showToast('You have been signed out.');
}

// ─── Password Reset ───────────────────────────────────────────────────────────

async function resetPassword(email) {
  await firebase.auth().sendPasswordResetEmail(email);
}

// ─── Auth state listener ──────────────────────────────────────────────────────

firebase.auth().onAuthStateChanged(async (user) => {
  updateAuthUI(user);
  if (typeof renderActivities === 'function') await renderActivities();
  if (typeof renderLogSection === 'function') await renderLogSection();
});

// ─── Form handlers ────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Login form
  document.getElementById('form-login')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const btn = e.target.querySelector('[type="submit"]');

    try {
      btn.disabled = true;
      btn.textContent = 'Signing in…';
      await signIn(email, password);
      hideModals();
      showToast('Welcome back!');
    } catch (err) {
      setModalError('login-error', friendlyAuthError(err));
    } finally {
      btn.disabled = false;
      btn.textContent = 'Sign In';
    }
  });

  // Signup form
  document.getElementById('form-signup')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const btn = e.target.querySelector('[type="submit"]');

    try {
      btn.disabled = true;
      btn.textContent = 'Creating account…';
      await signUp(name, email, password);
      hideModals();
      showToast('Account created! Your 7-day free trial has started.');
      if (typeof renderActivities === 'function') renderActivities();
      if (typeof renderLogSection === 'function') renderLogSection();
    } catch (err) {
      setModalError('signup-error', friendlyAuthError(err));
    } finally {
      btn.disabled = false;
      btn.textContent = 'Start Free Trial';
    }
  });

  // Forgot password
  document.getElementById('btn-forgot-password')?.addEventListener('click', async () => {
    const email = document.getElementById('login-email').value.trim();
    if (!email) {
      setModalError('login-error', 'Enter your email address above first.');
      return;
    }
    try {
      await resetPassword(email);
      setModalError('login-error', '');
      showToast('Password reset email sent — check your inbox.');
    } catch (err) {
      setModalError('login-error', friendlyAuthError(err));
    }
  });
});

// ─── Error messages ───────────────────────────────────────────────────────────

function friendlyAuthError(err) {
  const map = {
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/user-not-found': 'No account found with that email.',
    'auth/wrong-password': 'Incorrect password. Try again or reset it.',
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
    'auth/invalid-credential': 'Incorrect email or password. Please try again.',
    'auth/network-request-failed': 'Network error. Check your connection.',
  };
  return map[err.code] || err.message || 'Something went wrong. Please try again.';
}
