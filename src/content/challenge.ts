export const challenge = {
  name: "30-Day Carnivore Challenge",
  price: "$97",
  headline: "Thirty days. One protocol. A body you can trust again.",
  summary:
    "A structured reset for people who are tired of guessing. You get the exact food list, daily structure, troubleshooting, and accountability to finish — not just start.",
  includes: [
    "Daily video briefings and a printed-style protocol PDF",
    "A simple shopping list that removes decision fatigue",
    "Private challenge community for questions and wins",
    "Week-by-week troubleshooting for energy, digestion, and cravings",
    "Closing week plan so you do not bounce back into old habits",
  ],
  weeks: [
    {
      week: "Week 1",
      title: "Strip it back",
      body: "Remove the noise. Establish meals, salt, sleep, and a steak-first rhythm.",
    },
    {
      week: "Week 2",
      title: "Stabilize",
      body: "Energy returns. Hunger quiets. You learn how to eat enough without snacking.",
    },
    {
      week: "Week 3",
      title: "Sharpen",
      body: "Training, fasting windows, and fat/protein ratios get personalized.",
    },
    {
      week: "Week 4",
      title: "Lock it in",
      body: "Exit plan, social eating, and a 90-day continuation map.",
    },
  ],
} as const;
