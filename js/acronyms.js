// ─── Daily Elevation: Acronym Data ───────────────────────────────────────────
// Bars & Balance · True He(ART) Academy
// Author: Lord Judah
//
// Each acronym is stored as an object with:
//   - abbreviated: the dot-separated acronym (e.g. "M.O.N.D.A.Y")
//   - expanded:    the full phrase expansion
//   - letters:     array of { letter, word } pairs for animated/detailed display

const dailyAcronyms = {
  Sunday: {
    abbreviated: "S.U.N.D.A.Y",
    expanded: "Sanctify, Unwind, Nurture Dreams Always Yearning",
    letters: [
      { letter: "S", word: "Sanctify" },
      { letter: "U", word: "Unwind" },
      { letter: "N", word: "Nurture" },
      { letter: "D", word: "Dreams" },
      { letter: "A", word: "Always" },
      { letter: "Y", word: "Yearning" }
    ]
  },
  Monday: {
    abbreviated: "M.O.N.D.A.Y",
    expanded: "Make Original Noise, Dominate All Year",
    letters: [
      { letter: "M", word: "Make" },
      { letter: "O", word: "Original" },
      { letter: "N", word: "Noise" },
      { letter: "D", word: "Dominate" },
      { letter: "A", word: "All" },
      { letter: "Y", word: "Year" }
    ]
  },
  Tuesday: {
    abbreviated: "T.U.E.S.D.A.Y",
    expanded: "Train Until Excellence Sets Dreams Above Yesterday",
    letters: [
      { letter: "T", word: "Train" },
      { letter: "U", word: "Until" },
      { letter: "E", word: "Excellence" },
      { letter: "S", word: "Sets" },
      { letter: "D", word: "Dreams" },
      { letter: "A", word: "Above" },
      { letter: "Y", word: "Yesterday" }
    ]
  },
  Wednesday: {
    abbreviated: "W.E.D.N.E.S.D.A.Y",
    expanded: "We Elevate Daily, Never Escape, Stay Dedicated Always Yearning",
    letters: [
      { letter: "W", word: "We" },
      { letter: "E", word: "Elevate" },
      { letter: "D", word: "Daily" },
      { letter: "N", word: "Never" },
      { letter: "E", word: "Escape" },
      { letter: "S", word: "Stay" },
      { letter: "D", word: "Dedicated" },
      { letter: "A", word: "Always" },
      { letter: "Y", word: "Yearning" }
    ]
  },
  Thursday: {
    abbreviated: "T.H.U.R.S.D.A.Y",
    expanded: "Think Higher, Uplift, Rise Strong, Dominate All Year",
    letters: [
      { letter: "T", word: "Think" },
      { letter: "H", word: "Higher" },
      { letter: "U", word: "Uplift" },
      { letter: "R", word: "Rise" },
      { letter: "S", word: "Strong" },
      { letter: "D", word: "Dominate" },
      { letter: "A", word: "All" },
      { letter: "Y", word: "Year" }
    ]
  },
  Friday: {
    abbreviated: "F.R.I.D.A.Y",
    expanded: "Focus, Rise Intentionally, Deliver All Your Energy",
    letters: [
      { letter: "F", word: "Focus" },
      { letter: "R", word: "Rise" },
      { letter: "I", word: "Intentionally" },
      { letter: "D", word: "Deliver" },
      { letter: "A", word: "All" },
      { letter: "Y", word: "Your Energy" }
    ]
  },
  Saturday: {
    abbreviated: "S.A.T.U.R.D.A.Y",
    expanded: "Stay Authentic, Teach, Uplift, Represent, Dominate Always Yearlong",
    letters: [
      { letter: "S", word: "Stay" },
      { letter: "A", word: "Authentic" },
      { letter: "T", word: "Teach" },
      { letter: "U", word: "Uplift" },
      { letter: "R", word: "Represent" },
      { letter: "D", word: "Dominate" },
      { letter: "A", word: "Always" },
      { letter: "Y", word: "Yearlong" }
    ]
  }
};

const monthlyAcronyms = {
  0: {
    abbreviated: "J.A.N.U.A.R.Y",
    expanded: "Just Advance, Never Underestimate, Always Rise Yearly",
    letters: [
      { letter: "J", word: "Just" },
      { letter: "A", word: "Advance" },
      { letter: "N", word: "Never" },
      { letter: "U", word: "Underestimate" },
      { letter: "A", word: "Always" },
      { letter: "R", word: "Rise" },
      { letter: "Y", word: "Yearly" }
    ]
  },
  1: {
    abbreviated: "F.E.B.R.U.A.R.Y",
    expanded: "Focus, Elevate, Build, Rise Up And Reinvent You",
    letters: [
      { letter: "F", word: "Focus" },
      { letter: "E", word: "Elevate" },
      { letter: "B", word: "Build" },
      { letter: "R", word: "Rise" },
      { letter: "U", word: "Up" },
      { letter: "A", word: "And" },
      { letter: "R", word: "Reinvent" },
      { letter: "Y", word: "You" }
    ]
  },
  2: {
    abbreviated: "M.A.R.C.H",
    expanded: "Move Accordingly, Remain Consistent, Hustle",
    letters: [
      { letter: "M", word: "Move" },
      { letter: "A", word: "Accordingly" },
      { letter: "R", word: "Remain" },
      { letter: "C", word: "Consistent" },
      { letter: "H", word: "Hustle" }
    ]
  },
  3: {
    abbreviated: "A.P.R.I.L",
    expanded: "Always Progress, Reinvent, Improve, Level-up",
    letters: [
      { letter: "A", word: "Always" },
      { letter: "P", word: "Progress" },
      { letter: "R", word: "Reinvent" },
      { letter: "I", word: "Improve" },
      { letter: "L", word: "Level-up" }
    ]
  },
  4: {
    abbreviated: "M.A.Y",
    expanded: "Maintain, Advance, Yearn",
    letters: [
      { letter: "M", word: "Maintain" },
      { letter: "A", word: "Advance" },
      { letter: "Y", word: "Yearn" }
    ]
  },
  5: {
    abbreviated: "J.U.N.E",
    expanded: "Journey Up, Never Ease",
    letters: [
      { letter: "J", word: "Journey" },
      { letter: "U", word: "Up" },
      { letter: "N", word: "Never" },
      { letter: "E", word: "Ease" }
    ]
  },
  6: {
    abbreviated: "J.U.L.Y",
    expanded: "Just Unapologetically Live You",
    letters: [
      { letter: "J", word: "Just" },
      { letter: "U", word: "Unapologetically" },
      { letter: "L", word: "Live" },
      { letter: "Y", word: "You" }
    ]
  },
  7: {
    abbreviated: "A.U.G.U.S.T",
    expanded: "Always Uplift, Give, Unite, Stay True",
    letters: [
      { letter: "A", word: "Always" },
      { letter: "U", word: "Uplift" },
      { letter: "G", word: "Give" },
      { letter: "U", word: "Unite" },
      { letter: "S", word: "Stay" },
      { letter: "T", word: "True" }
    ]
  },
  8: {
    abbreviated: "S.E.P.T.E.M.B.E.R",
    expanded: "Stay Elevated, Push Through, Every Month Builds Endless Rewards",
    letters: [
      { letter: "S", word: "Stay" },
      { letter: "E", word: "Elevated" },
      { letter: "P", word: "Push" },
      { letter: "T", word: "Through" },
      { letter: "E", word: "Every" },
      { letter: "M", word: "Month" },
      { letter: "B", word: "Builds" },
      { letter: "E", word: "Endless" },
      { letter: "R", word: "Rewards" }
    ]
  },
  9: {
    abbreviated: "O.C.T.O.B.E.R",
    expanded: "Own Creativity, Take Over, Build, Elevate, Rise",
    letters: [
      { letter: "O", word: "Own" },
      { letter: "C", word: "Creativity" },
      { letter: "T", word: "Take" },
      { letter: "O", word: "Over" },
      { letter: "B", word: "Build" },
      { letter: "E", word: "Elevate" },
      { letter: "R", word: "Rise" }
    ]
  },
  10: {
    abbreviated: "N.O.V.E.M.B.E.R",
    expanded: "Never Overlook Victory, Elevate, Master, Build, Express, Rise",
    letters: [
      { letter: "N", word: "Never" },
      { letter: "O", word: "Overlook" },
      { letter: "V", word: "Victory" },
      { letter: "E", word: "Elevate" },
      { letter: "M", word: "Master" },
      { letter: "B", word: "Build" },
      { letter: "E", word: "Express" },
      { letter: "R", word: "Rise" }
    ]
  },
  11: {
    abbreviated: "D.E.C.E.M.B.E.R",
    expanded: "Dedicate, Elevate, Create, Express, Master, Build, End Right",
    letters: [
      { letter: "D", word: "Dedicate" },
      { letter: "E", word: "Elevate" },
      { letter: "C", word: "Create" },
      { letter: "E", word: "Express" },
      { letter: "M", word: "Master" },
      { letter: "B", word: "Build" },
      { letter: "E", word: "End" },
      { letter: "R", word: "Right" }
    ]
  }
};
