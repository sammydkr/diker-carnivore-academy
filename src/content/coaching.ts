export const coachingTiers = [
  {
    name: "Foundation",
    price: "$197 / month",
    duration: "Minimum 8 weeks",
    description:
      "For self-starters who want a coach in their corner, not a full-time handler.",
    features: [
      "Kickoff call and custom food protocol",
      "Weekly check-in via voice or written notes",
      "Message access 5 days a week",
      "Adjustments for training, travel, and social life",
    ],
  },
  {
    name: "Academy",
    price: "$497 / month",
    duration: "12-week container",
    featured: true,
    description:
      "The flagship. High-touch coaching for people who want visible change and a plan they will actually follow.",
    features: [
      "Bi-weekly 45-minute strategy calls",
      "Daily accountability in a private channel",
      "Body composition and lab interpretation guidance",
      "Custom training overlay if you lift",
      "Priority access to new Academy materials",
    ],
  },
  {
    name: "Private",
    price: "By application",
    duration: "90 days",
    description:
      "One client at a time energy. For executives, athletes, and anyone who wants the work done with them.",
    features: [
      "Weekly live sessions",
      "Direct line to Diker",
      "Meal and travel planning for your calendar",
      "Family / partner onboarding if needed",
    ],
  },
] as const;
