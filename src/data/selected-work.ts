export const selectedWork = [
  {
    slug: "foundry",
    name: "Foundry",
    headline: "Benchmark coding agents.",
    summary: "I built a platform to compare teams of 1–5 agents by cost per verified result.",
  },
  {
    slug: "sga-finance",
    name: "SGA Finance",
    headline: "Automate budget reporting.",
    summary: "I turned one export into reports supporting oversight of $2.3M in funding.",
  },
  {
    slug: "blackbox",
    name: "Blackbox",
    headline: "Replay robot telemetry.",
    summary: "I built a Rust recorder to investigate simulated incidents offline.",
  },
  {
    slug: "folio",
    name: "Folio",
    headline: "Write and revise on iPad.",
    summary: "I integrated PencilKit ink, editing and page navigation in a native notebook.",
  },
] as const;

export type SelectedSlug = (typeof selectedWork)[number]["slug"];
