# Daily Elevation Implementation Plan

## Overview
The "Daily Elevation" feature will introduce a daily and monthly acronym display to the Bars & Balance app, serving as a morning affirmation and mental anchor for users. It will also include a push notification system to deliver the daily acronym directly to users.

## 1. Data Structure (`js/acronyms.js`)
Create a new file to store the acronym data cleanly, separating content from logic.

```javascript
const dailyAcronyms = {
  "Sunday": "S.U.N.D.A.Y — Sanctify, Unwind, Nurture Dreams Always Yearning",
  "Monday": "M.O.N.D.A.Y — Make Original Noise, Dominate All Year",
  "Tuesday": "T.U.E.S.D.A.Y — Train Until Excellence Sets Dreams Above Yesterday",
  "Wednesday": "W.E.D.N.E.S.D.A.Y — We Elevate Daily, Never Escape, Stay Dedicated Always Yearning",
  "Thursday": "T.H.U.R.S.D.A.Y — Think Higher, Uplift, Rise Strong, Dominate All Year",
  "Friday": "F.R.I.D.A.Y — Focus, Rise Intentionally, Deliver All Your energy",
  "Saturday": "S.A.T.U.R.D.A.Y — Stay Authentic, Teach, Uplift, Represent, Dominate Always Yearlong"
};

const monthlyAcronyms = {
  0: "J.A.N.U.A.R.Y — Just Advance, Never Underestimate, Always Rise Yearly",
  1: "F.E.B.R.U.A.R.Y — Focus, Elevate, Build, Rise Up And Reinvent You",
  2: "M.A.R.C.H — Move Accordingly, Remain Consistent, Hustle",
  3: "A.P.R.I.L — Always Progress, Reinvent, Improve, Level-up",
  4: "M.A.Y — Maintain, Advance, Yearn",
  5: "J.U.N.E — Journey Up, Never Ease",
  6: "J.U.L.Y — Just Unapologetically Live You",
  7: "A.U.G.U.S.T — Always Uplift, Give, Unite, Stay True",
  8: "S.E.P.T.E.M.B.E.R — Stay Elevated, Push Through, Every Month Builds Endless Rewards",
  9: "O.C.T.O.B.E.R — Own Creativity, Take Over, Build, Elevate, Rise",
  10: "N.O.V.E.M.B.E.R — Never Overlook Victory, Elevate, Master, Build, Express, Rise",
  11: "D.E.C.E.M.B.E.R — Dedicate, Elevate, Create, Express, Master, Build, End Right"
};
```

## 2. UI Component (`index.html` & `styles.css`)
Add a new section in `index.html` right below the hero section or above the activities grid to display the Daily Elevation.

**HTML Addition:**
```html
<section class="panel elevation-panel" id="daily-elevation">
  <div class="section-heading">
    <div>
      <p class="section-label">Daily Elevation</p>
      <h3>Set the tone for the day.</h3>
    </div>
  </div>
  <div class="elevation-content">
    <div class="elevation-card daily">
      <span class="elevation-tag">Today</span>
      <h4 id="elevation-daily-text">Loading...</h4>
    </div>
    <div class="elevation-card monthly">
      <span class="elevation-tag">This Month</span>
      <h4 id="elevation-monthly-text">Loading...</h4>
    </div>
  </div>
  <div class="notification-opt-in" id="notification-opt-in" style="display: none;">
    <button class="button button-secondary btn-sm" id="btn-enable-notifications">Enable Daily Push Notifications</button>
  </div>
</section>
```

**CSS Additions:**
Style the `.elevation-panel`, `.elevation-content`, and `.elevation-card` to match the existing design system (using `--panel`, `--line`, `--accent`, etc.).

## 3. Logic (`js/elevation.js`)
Create a new script to handle the logic for determining the current day/month and updating the UI.

- Get current date.
- Extract day of week and month.
- Lookup corresponding acronyms from `js/acronyms.js`.
- Update DOM elements `#elevation-daily-text` and `#elevation-monthly-text`.

## 4. Push Notifications (`js/notifications.js` & `server/index.js`)
Implement Firebase Cloud Messaging (FCM) for push notifications.

**Client-side (`js/notifications.js`):**
- Request notification permission from the user.
- Get FCM device token.
- Send token to the backend to be stored with the user's profile in Firestore.
- Handle incoming messages when the app is in the foreground.

**Service Worker (`firebase-messaging-sw.js`):**
- Required by Firebase to handle background notifications.

**Backend (`server/index.js`):**
- Add an endpoint to receive and store FCM tokens (`/api/save-fcm-token`).
- Create a scheduled job (e.g., using `node-cron` or a simple `setInterval` for now, though a real cron job or Firebase Cloud Function is better for production) to send the daily acronym to all registered tokens every morning.
- *Note: For this implementation, we will add a trigger endpoint `/api/trigger-daily-elevation` to manually test the notification sending, as setting up a robust cron job in this environment might be overkill.*

## 5. Integration
- Include the new scripts (`js/acronyms.js`, `js/elevation.js`, `js/notifications.js`) in `index.html`.
- Update `app.js` or `auth.js` to initialize the elevation logic and check notification permissions when the user logs in.

## Execution Steps
1. Create `js/acronyms.js`.
2. Update `index.html` with the UI structure.
3. Update `styles.css` with the new styles.
4. Create `js/elevation.js` to populate the UI.
5. Create `firebase-messaging-sw.js` for background notifications.
6. Create `js/notifications.js` for client-side FCM logic.
7. Update `server/index.js` to handle token storage and sending notifications.
8. Test the UI and notification flow.
9. Commit and push to `feature/daily-elevation`.
