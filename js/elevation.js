// ─── Daily Elevation: UI Logic ────────────────────────────────────────────────
// Bars & Balance · True He(ART) Academy
// Depends on: js/acronyms.js (must be loaded first)

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Returns the current day name (e.g. "Monday") based on local time.
 */
function getCurrentDayName() {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[new Date().getDay()];
}

/**
 * Returns the current month index (0–11) based on local time.
 */
function getCurrentMonthIndex() {
  return new Date().getMonth();
}

/**
 * Builds the letter-by-letter breakdown HTML for an acronym.
 * @param {Array} letters - Array of { letter, word } objects.
 * @returns {string} HTML string.
 */
function buildLetterBreakdown(letters) {
  return letters
    .map(
      ({ letter, word }) =>
        `<span class="elevation-letter"><strong>${letter}</strong><span>${word}</span></span>`
    )
    .join("");
}

// ─── Render ───────────────────────────────────────────────────────────────────

/**
 * Populates the Daily Elevation section with today's day and month acronyms.
 */
function renderDailyElevation() {
  const dayName = getCurrentDayName();
  const monthIndex = getCurrentMonthIndex();

  const dayData = dailyAcronyms[dayName];
  const monthData = monthlyAcronyms[monthIndex];

  // Day card
  const dailyAbbrevEl = document.getElementById("elevation-daily-abbrev");
  const dailyExpandedEl = document.getElementById("elevation-daily-expanded");
  const dailyLettersEl = document.getElementById("elevation-daily-letters");
  const dailyDayLabelEl = document.getElementById("elevation-day-label");

  if (dailyAbbrevEl && dayData) {
    dailyAbbrevEl.textContent = dayData.abbreviated;
  }
  if (dailyExpandedEl && dayData) {
    dailyExpandedEl.textContent = dayData.expanded;
  }
  if (dailyLettersEl && dayData) {
    dailyLettersEl.innerHTML = buildLetterBreakdown(dayData.letters);
  }
  if (dailyDayLabelEl) {
    dailyDayLabelEl.textContent = dayName;
  }

  // Month card
  const monthlyAbbrevEl = document.getElementById("elevation-monthly-abbrev");
  const monthlyExpandedEl = document.getElementById("elevation-monthly-expanded");
  const monthlyLettersEl = document.getElementById("elevation-monthly-letters");
  const monthlyMonthLabelEl = document.getElementById("elevation-month-label");

  if (monthlyAbbrevEl && monthData) {
    monthlyAbbrevEl.textContent = monthData.abbreviated;
  }
  if (monthlyExpandedEl && monthData) {
    monthlyExpandedEl.textContent = monthData.expanded;
  }
  if (monthlyLettersEl && monthData) {
    monthlyLettersEl.innerHTML = buildLetterBreakdown(monthData.letters);
  }
  if (monthlyMonthLabelEl) {
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    monthlyMonthLabelEl.textContent = monthNames[monthIndex];
  }
}

// ─── Notification opt-in visibility ──────────────────────────────────────────

/**
 * Shows the notification opt-in button if the browser supports notifications
 * and permission has not yet been granted or denied.
 */
function initNotificationOptIn() {
  const optInContainer = document.getElementById("notification-opt-in");
  if (!optInContainer) return;

  if (!("Notification" in window) || !("serviceWorker" in navigator)) {
    // Browser does not support notifications — keep button hidden
    return;
  }

  if (Notification.permission === "default") {
    optInContainer.style.display = "flex";
  } else if (Notification.permission === "granted") {
    // Already granted — show the status indicator instead
    optInContainer.innerHTML = `
      <span class="elevation-notif-status">
        <span class="notif-dot active"></span>
        Morning affirmations are on
      </span>
    `;
    optInContainer.style.display = "flex";
  }
  // If "denied", keep hidden — don't nag the user
}

// ─── Boot ─────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  renderDailyElevation();
  initNotificationOptIn();
});
