const activities = [
  {
    id: 1,
    mode: "Bars",
    title: "Breath-Based Freestyle",
    summary: "Freestyle with conscious breath control as the foundation.",
    steps: [
      "Set a metronome or beat between 75 and 85 BPM.",
      "Take 3 deep breaths before starting.",
      "Freestyle for 16 bars while exhaling on the beat.",
      "If breath breaks, reset and start again.",
      "Gradually increase speed as control improves."
    ],
    why: "Most MCs rap from the throat. This trains diaphragm power, stamina, and control.",
    log: "Track duration, tempo, breakthrough moments, and when the breath broke."
  },
  {
    id: 2,
    mode: "Bars",
    title: "Meditative Writing",
    summary: "Write immediately after meditation while the nervous system is calm.",
    steps: [
      "Complete 10 to 15 minutes of meditation.",
      "Avoid your phone and outside conversation.",
      "Open a notebook right away.",
      "Write nonstop for 20 minutes.",
      "Review later and circle the lines that land."
    ],
    why: "Meditation lowers the inner critic so raw, unfiltered bars can surface.",
    log: "Note meditation time, writing time, best lines, and emotional shift."
  },
  {
    id: 3,
    mode: "Bars",
    title: "Yoga Flow Cypher",
    summary: "Trade bars while moving through yoga poses with a group.",
    steps: [
      "Gather 3 to 5 MCs in a circle.",
      "Start in Mountain Pose.",
      "Spit 4 bars while transitioning into a pose.",
      "Hold while the next MC comes in.",
      "Pass the mic if you lose balance or breath."
    ],
    why: "It mimics stage pressure by combining physical demand with vocal focus.",
    log: "Track poses completed, bars traded, and moments you lost rhythm."
  },
  {
    id: 4,
    mode: "Bars",
    title: "Lyric Analysis Meditation",
    summary: "Study master MCs through breath, rhythm, and emotional listening.",
    steps: [
      "Choose a legendary track.",
      "Listen once with no analysis.",
      "Listen again for breath control.",
      "Listen a third time for emotional arc.",
      "Journal what you noticed."
    ],
    why: "You learn how great MCs breathe and carry message, not just what they say.",
    log: "Capture the track, what you learned, and how it changed your writing."
  },
  {
    id: 5,
    mode: "Bars",
    title: "Mantra Rap",
    summary: "Turn affirmations into verses and hooks with rhyme and rhythm.",
    steps: [
      "Choose an affirmation.",
      "Repeat it like a mantra for 2 minutes.",
      "Write 8 bars that say the same thing with style.",
      "Use the mantra as the hook.",
      "Record it over a simple beat."
    ],
    why: "It blends self-programming with lyric craft so the message becomes personal medicine.",
    log: "Save the mantra, bars written, and any mindset shift after performance."
  },
  {
    id: 6,
    mode: "Bars",
    title: "Sensory Deprivation Writing",
    summary: "Write in complete silence and darkness to hear your internal voice.",
    steps: [
      "Find a quiet dark room or use an eye mask and earplugs.",
      "Set a timer for 25 minutes.",
      "Use pen and paper only.",
      "Write without external input.",
      "Slowly reintroduce light and review what came up."
    ],
    why: "Silence removes stimulation and helps the bars come from a deeper place.",
    log: "Note duration, surprises, and what emerged from the stillness."
  },
  {
    id: 7,
    mode: "Balance",
    title: "MC Meditation",
    summary: "A seated meditation designed for vocal artists and performers.",
    steps: [
      "Sit comfortably with a long spine.",
      "Close your eyes or soften your gaze.",
      "Focus on the throat and chest.",
      "Notice the vibration of the breath.",
      "Return to that sensation whenever thoughts arise."
    ],
    why: "It builds awareness of your voice as an instrument even in silence.",
    log: "Record duration, technique, focus quality, and how your voice felt after."
  },
  {
    id: 8,
    mode: "Balance",
    title: "Hip-Hop Flow Yoga",
    summary: "A yoga sequence that opens the body for stronger performance.",
    steps: [
      "Begin with centering and intention setting.",
      "Warm up the neck, shoulders, and hips.",
      "Move through Sun Salutation A.",
      "Work a warrior sequence and balance poses.",
      "Close with hip openers, backbends, and savasana."
    ],
    why: "It opens the chest, throat, and hips so breath and delivery have more room.",
    log: "Note the sequence, challenging poses, emotional release, and breath quality."
  },
  {
    id: 9,
    mode: "Balance",
    title: "Box Breath Rap",
    summary: "Use a 4-4-4-4 breath pattern while delivering short lines.",
    steps: [
      "Practice box breathing for 3 rounds without rapping.",
      "Add a simple rhyme on the exhale.",
      "Keep the inhale, hold, exhale, hold structure.",
      "Increase complexity gradually.",
      "Eventually freestyle while maintaining the pattern."
    ],
    why: "It creates economy of language and teaches powerful delivery on a controlled exhale.",
    log: "Track completed rounds, lines delivered, and where rhythm slipped."
  },
  {
    id: 10,
    mode: "Balance",
    title: "Walking Meditation Verse",
    summary: "Compose while walking slowly and coordinating breath with steps.",
    steps: [
      "Choose a short walking path.",
      "Walk heel to toe with a slow rhythm.",
      "Inhale for 3 steps and exhale for 3.",
      "Let a verse form without forcing it.",
      "Stop after 10 minutes and write it down."
    ],
    why: "The rhythm of movement becomes the rhythm of the bars.",
    log: "Note duration, setting, and the quality of the ideas that arrived."
  },
  {
    id: 11,
    mode: "Balance",
    title: "Restorative Rap",
    summary: "Rest in supported poses while listening to or creating spoken word.",
    steps: [
      "Set up blankets, bolsters, or blocks.",
      "Get into a restorative pose.",
      "Play a beat or spoken word track.",
      "Let the body relax while the mind engages.",
      "Transition out slowly and freewrite."
    ],
    why: "Relaxation lowers resistance and lets creativity come through without forcing.",
    log: "Track the pose, the track, what emerged, and your relaxation level."
  },
  {
    id: 12,
    mode: "Balance",
    title: "Breath of Fire Freestyle",
    summary: "Use energizing breath work right before freestyling.",
    steps: [
      "Practice Breath of Fire for 30 to 60 seconds.",
      "Immediately freestyle for 16 bars.",
      "Notice energy and clarity.",
      "Rest for 1 minute.",
      "Repeat for 3 to 5 rounds."
    ],
    why: "It clears mental fog and boosts energy before creative output.",
    log: "Write down breath duration, freestyle quality, energy level, and any dizziness."
  },
  {
    id: 13,
    mode: "Fusion",
    title: "The Full Session",
    summary: "A complete 90-minute Bars & Balance arc from grounding to expression.",
    steps: [
      "Open with intention setting and breath awareness.",
      "Complete 30 minutes of Hip-Hop Flow Yoga.",
      "Take 5 minutes to integrate in stillness.",
      "Spend 30 minutes writing or freestyling.",
      "Close with reflection, sharing, and gratitude."
    ],
    why: "It creates a full cycle from body to creativity to integration.",
    log: "Track what you created, breakthroughs, and next intentions."
  },
  {
    id: 14,
    mode: "Fusion",
    title: "The Daily 20",
    summary: "A short practice for busy days when consistency matters most.",
    steps: [
      "Start with 5 minutes of box breathing or meditation.",
      "Write or freestyle for 10 minutes.",
      "Close with 5 minutes of gentle stretching or savasana."
    ],
    why: "Consistency beats intensity when building a real practice.",
    log: "Mark whether you completed it, what you created, and how you felt after."
  },
  {
    id: 15,
    mode: "Fusion",
    title: "Weekly Cypher Circle",
    summary: "A community session that blends check-in, movement, writing, and sharing.",
    steps: [
      "Check in on weekly wins and challenges.",
      "Move through a 20-minute group flow.",
      "Spend 20 minutes in a writing lab.",
      "Share and trade bars in the cypher.",
      "Close with commitments for next week."
    ],
    why: "Community builds accountability, feedback, and momentum.",
    log: "Track attendance, what you shared, feedback, and new connections."
  }
];

const sampleWeek = [
  { day: "Monday", title: "The Daily 20", detail: "Writing focus and consistency." },
  { day: "Tuesday", title: "Hip-Hop Flow Yoga + Walking Meditation Verse", detail: "Movement opens ideas." },
  { day: "Wednesday", title: "The Daily 20", detail: "Freestyle focus." },
  { day: "Thursday", title: "Restorative Rap + Lyric Analysis Meditation", detail: "Recover and listen deeper." },
  { day: "Friday", title: "Yoga Flow Cypher or Breath of Fire Freestyle", detail: "Group or solo activation." },
  { day: "Saturday", title: "The Full Session", detail: "Full 90-minute immersion." },
  { day: "Sunday", title: "Rest or Gentle Practice", detail: "Restore, reflect, reset." }
];

const storageKey = "bars-and-balance-logbook";

const activityGrid = document.getElementById("activityGrid");
const template = document.getElementById("activityCardTemplate");
const filters = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");
const activitySelect = document.getElementById("activitySelect");
const practiceForm = document.getElementById("practiceForm");
const entryList = document.getElementById("entryList");
const scheduleGrid = document.getElementById("scheduleGrid");
const exportJsonButton = document.getElementById("exportJson");
const exportCsvButton = document.getElementById("exportCsv");
const sessionCountEl = document.getElementById("sessionCount");
const toastEl = document.getElementById("toast");

let activeFilter = "all";
let toastTimer = null;

function initialize() {
  populateActivitySelect();
  renderActivities();
  renderSchedule();
  renderEntries();
  renderLogSection();
  if (practiceForm && practiceForm.practiceDate) {
    practiceForm.practiceDate.valueAsDate = new Date();
  }
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3500);
}

function populateActivitySelect() {
  if (!activitySelect) return;
  activitySelect.innerHTML = "";
  activities.forEach((activity) => {
    const option = document.createElement("option");
    option.value = activity.title;
    option.textContent = `${activity.id}. ${activity.title} (${activity.mode})`;
    activitySelect.append(option);
  });
}

// ─── Gated: Activities ────────────────────────────────────────────────────────

async function renderActivities() {
  const hasAccess = typeof hasPaidAccess === "function" ? await hasPaidAccess() : false;

  if (!hasAccess) {
    activityGrid.innerHTML = `
      <div class="activity-paywall-gate">
        <div class="gate-content">
          <div class="gate-icon">🎙️&nbsp;🧘</div>
          <h3>Unlock All 15 Activities</h3>
          <p>Start your 7-day free trial to access every Bars &amp; Balance practice. No card required during your trial.</p>
          <button class="button button-primary" onclick="showPaywall()">Start Free Trial</button>
          <p class="gate-note">$3/month after trial &middot; Cancel any time</p>
        </div>
      </div>
    `;
    return;
  }

  const query = searchInput.value.trim().toLowerCase();
  const visibleActivities = activities.filter((activity) => {
    const matchesFilter = activeFilter === "all" || activity.mode === activeFilter;
    const searchable = [
      activity.title,
      activity.summary,
      activity.mode,
      activity.why,
      activity.log,
      activity.steps.join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return matchesFilter && searchable.includes(query);
  });

  activityGrid.innerHTML = "";

  if (visibleActivities.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    emptyState.textContent = "No activities match that filter. Try a different search or mode.";
    activityGrid.append(emptyState);
    return;
  }

  visibleActivities.forEach((activity) => {
    const clone = template.content.cloneNode(true);
    clone.querySelector(".activity-tag").textContent = activity.mode;
    clone.querySelector(".activity-id").textContent = `Activity ${activity.id}`;
    clone.querySelector(".activity-title").textContent = activity.title;
    clone.querySelector(".activity-summary").textContent = activity.summary;
    clone.querySelector(".activity-why").textContent = `Why it works: ${activity.why}`;
    clone.querySelector(".activity-log").textContent = `Log it: ${activity.log}`;

    const stepsList = clone.querySelector(".activity-steps");
    activity.steps.forEach((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      stepsList.append(item);
    });

    activityGrid.append(clone);
  });
}

// ─── Gated: Practice Log ──────────────────────────────────────────────────────

async function renderLogSection() {
  const hasAccess = typeof hasPaidAccess === "function" ? await hasPaidAccess() : false;
  const form = document.getElementById("practiceForm");
  const gate = document.getElementById("log-gate");

  if (form) form.style.display = hasAccess ? "" : "none";
  if (gate) gate.style.display = hasAccess ? "none" : "block";
}

// ─── Schedule ─────────────────────────────────────────────────────────────────

function renderSchedule() {
  sampleWeek.forEach((item) => {
    const card = document.createElement("article");
    card.className = "schedule-card";
    card.innerHTML = `
      <span class="schedule-day">${item.day}</span>
      <h4>${item.title}</h4>
      <p>${item.detail}</p>
    `;
    scheduleGrid.append(card);
  });
}

// ─── Practice Log entries ─────────────────────────────────────────────────────

function getEntries() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
}

function saveEntries(entries) {
  localStorage.setItem(storageKey, JSON.stringify(entries));
}

function deleteEntry(index) {
  const entries = getEntries();
  entries.splice(index, 1);
  saveEntries(entries);
  renderEntries();
  showToast("Entry deleted.");
}

function renderEntries() {
  const allEntries = getEntries();
  if (sessionCountEl) sessionCountEl.textContent = allEntries.length;

  entryList.innerHTML = "";

  if (allEntries.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    emptyState.textContent = "Your saved sessions will show up here after the first log entry.";
    entryList.append(emptyState);
    return;
  }

  [...allEntries].reverse().slice(0, 6).forEach((entry, reversedIndex) => {
    const originalIndex = allEntries.length - 1 - reversedIndex;
    const card = document.createElement("article");
    card.className = "entry-card";
    card.innerHTML = `
      <div class="entry-card-top">
        <small>${entry.practiceDate}</small>
        <small>Energy ${entry.energyLevel}/10</small>
      </div>
      <h4>${entry.activityTitle}</h4>
      <p><strong>${entry.participantName}</strong> &middot; ${entry.session}</p>
      <p>${entry.reflection}</p>
      ${entry.wins ? `<p class="entry-wins"><strong>Wins:</strong> ${entry.wins}</p>` : ""}
      <button class="delete-entry" data-index="${originalIndex}" aria-label="Delete entry">&#x2715; Delete</button>
    `;
    entryList.append(card);
  });
}

// ─── Download helper ──────────────────────────────────────────────────────────

function downloadFile(content, fileName, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

// ─── Nav scroll ───────────────────────────────────────────────────────────────

document.querySelectorAll("[data-scroll]").forEach((el) => {
  el.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.getElementById(el.dataset.scroll);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ─── Filters & Search ─────────────────────────────────────────────────────────

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  [...filters.querySelectorAll(".filter-chip")].forEach((chip) => {
    chip.classList.toggle("active", chip === button);
  });
  renderActivities();
});

searchInput.addEventListener("input", () => renderActivities());

// ─── Practice form submit ─────────────────────────────────────────────────────

practiceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(practiceForm);
  const entry = Object.fromEntries(formData.entries());
  const entries = getEntries();
  entries.push(entry);
  saveEntries(entries);
  renderEntries();
  showToast("Session saved! Keep going.");
  practiceForm.reset();
  if (practiceForm.practiceDate) practiceForm.practiceDate.valueAsDate = new Date();
  if (practiceForm.energyLevel) practiceForm.energyLevel.value = 7;
});

// ─── Entry list actions ───────────────────────────────────────────────────────

entryList.addEventListener("click", (event) => {
  const btn = event.target.closest(".delete-entry");
  if (btn) deleteEntry(Number(btn.dataset.index));
});

// ─── Export ───────────────────────────────────────────────────────────────────

exportJsonButton.addEventListener("click", () => {
  downloadFile(
    JSON.stringify(getEntries(), null, 2),
    "bars-and-balance-log.json",
    "application/json"
  );
});

exportCsvButton.addEventListener("click", () => {
  const entries = getEntries();
  if (!entries.length) return;
  const headers = Object.keys(entries[0]);
  const rows = entries.map((entry) =>
    headers
      .map((h) => `"${String(entry[h] ?? "").replaceAll('"', '""')}"`)
      .join(",")
  );
  downloadFile(
    [headers.join(","), ...rows].join("\n"),
    "bars-and-balance-log.csv",
    "text/csv;charset=utf-8"
  );
});

// ─── Back to top ──────────────────────────────────────────────────────────────

const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTopButton.classList.toggle("visible", window.scrollY > 400);
}, { passive: true });

backToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ─── Boot ─────────────────────────────────────────────────────────────────────

initialize();
