export const playgroundSection = {
  heading: "AI products,\nfor your business",
  note: "Sample data only. Nothing leaves this page.",
};

export const playgroundTabs = [
  { id: "agents", label: "Agents" },
  { id: "speech", label: "Speech" },
];

export const agentsDemo = {
  title: "Claims desk",
  lines: [
    { speaker: "Caller", text: "The policy question is still open on the hospital claim." },
    { speaker: "Agent", text: "I have the clause. It stays in your environment. I can read the relevant lines." },
    { speaker: "Caller", text: "Read the exclusion, then draft the reply." },
    { speaker: "Agent", text: "Exclusion 4.2 applies. The reply is ready for your review." },
  ],
};

export const whatsappDemo = {
  name: "Apna Labs",
  account: "Business account",
  notice: "Messages to this business stay on your infrastructure.",
  voice: {
    quote: "How did the hospital claims close this week?",
    duration: "0:04",
    time: "8:06 PM",
  },
  reply: {
    text: "A steady week. 42 claims closed. One question is still open on the hospital claim.",
    time: "8:06 PM",
  },
  suggestions: ["Draft the reply", "Read the clause"],
  sent: { text: "Draft the reply", time: "8:07 PM" },
  close: {
    text: "Done. Exclusion 4.2 applies. The reply is ready for your review.",
    time: "8:07 PM",
  },
};

export const speechDemo = {
  text: "The model stays on your infrastructure. The claims note never leaves the building.",
  voices: [
    { id: "meera", name: "Meera", detail: "Clear, measured" },
    { id: "arun", name: "Arun", detail: "Low, steady" },
  ],
};
