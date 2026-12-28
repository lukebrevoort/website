export const selectedWork = [
  {
    slug: "foundry",
    name: "Foundry",
    headline: "What does a correct result cost?",
    summary: "I compare coding agents with repeatable runs and independent checks.",
  },
  {
    slug: "sga-finance",
    name: "SGA Finance",
    headline: "Make budgets legible.",
    summary: "One export turns into weekly spreadsheets and slides for the Senate.",
  },
  {
    slug: "blackbox",
    name: "Blackbox",
    headline: "Rewind a robot incident.",
    summary: "I built a Rust recorder to replay telemetry from simulated incidents.",
  },
  {
    slug: "folio",
    name: "Folio",
    headline: "Where did I leave that note?",
    summary: "An iPad notebook for writing by hand and finding your way back to the page.",
  },
] as const;

export type SelectedSlug = (typeof selectedWork)[number]["slug"];
