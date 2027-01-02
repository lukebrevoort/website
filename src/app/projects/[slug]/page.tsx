"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ProjectBulletList,
  ProjectHero,
  ProjectMedia,
  ProjectPageShell,
  ProjectSection,
  ProjectTagList,
} from "@/components/project-detail";
import { getProjectBySlug } from "@/data/projects";

const projectHighlights: Record<string, string[]> = {
  foundry: [
    "I made the team size, coding harness and skill setup configurable so I could compare runs on the same task.",
    "An independent grader checks the submitted patch. Replayable traces connect the outcome to the run and its reported cost.",
  ],
  blackbox: [
    "I built a recorder in Rust and an offline viewer to trace a simulated incident back to its telemetry.",
    "File rollover could interrupt capture. I moved file writes off the capture thread and compared two 30-minute Linux MuJoCo walks.",
  ],
  folio: [
    "I integrated PencilKit handwriting with page and library navigation in a native iPad notebook.",
    "The editing workflow includes lasso selection, erasing and working with PDF pages.",
  ],
  malcom: [
    "Acts as the controlled execution layer for a remote Mac-based personal coding and assistant host, while Hermes remains the conversational orchestrator.",
    "Maintains the source-of-truth session registry, workspace layout, logs, and policy controls so long-running work stays inspectable and recoverable.",
    "Uses stable CLI commands to start and track manual, Codex, OpenCode, and Cursor harnesses without tying the controller to one provider.",
    "Connects services such as GitHub, Notion, and Linear through adapters, keeping credentials and recurring automation deliberately constrained.",
  ],
  "orca-mail": [
    "Connects Gmail and Outlook through read-first OAuth — read-only by default, with a narrow gmail.compose grant requested only through an explicit consent upgrade when you send, reply, or forward.",
    "Normalizes provider mail into one clean local model on SQLite — threads, labels, contacts, drafts, pins, and reminders — kept current by a cursor-based sync engine with Gmail Pub/Sub push notifications.",
    "Separates human from machine mail with Human Signal: a deterministic local classifier with evidence, user overrides, and correction surfaces, presented in a tidal inbox with collections and contact signatures.",
    "Ships as a Bun monorepo — React 19/Vite web app, Hono API, shared Zod schemas — with a vendored feedback kit that files issues to Linear, deployed on Vercel with a Hono bridge.",
  ],
  dispatch: [
    "Runs and manages multiple long-lived coding agents—Claude, Codex, Cursor, OpenCode, or a plain terminal—without losing them when a browser disconnects.",
    "Pairs interactive xterm.js browser terminals with tmux-backed persistence, Git worktree isolation, lifecycle controls, scheduled jobs, and reusable review personas.",
    "Surfaces the context that makes parallel work usable: live status events, media sharing, browser streaming, project-scoped MCP tools, pins, notifications, and activity analytics.",
    "What I contributed: the collaborative whiteboard system — per-agent tldraw canvases with MCP drawing tools (whiteboard_update) and live SSE sync that let users and agents draw together. Brad at selfcontained built the core agent infrastructure.",
  ],
};

const findings: Record<string, string> = {
  foundry: "On one Python task, five patches passed all 197 upstream tests but failed the requested-behavior checks. The other five did not load. This example shows why I check the requested change separately. It cannot rank the agents.",
  blackbox: "The longest observed gap between the first two receipts after rollover fell from 432.397 ms to 22.075 ms. Each run matched all 90,000 observer records. These are simulated walks, and hardware reliability remains unverified.",
  folio: "I tested the core notebook on an iPad. Later editing and PDF workflows still need device-level acceptance testing.",
  dispatch: "This project is archived. The original collaboration work is preserved here for reference.",
};

const projectMedia: Record<string, { src: string; alt: string; caption: string }> = {
  malcom: {
    src: "/images/malcom-architecture.svg",
    alt: "MALCOM architecture diagram",
    caption: "Hermes coordinates the conversation; MALCOM controls the remote execution layer, adapters, and Mac runtime.",
  },
  "orca-mail": {
    src: "/images/orca-tidal-inbox.png",
    alt: "Orca's tidal inbox separating human-written mail from machine mail",
    caption: "Orca's tidal inbox: Human Signal separates human-written threads from machine mail, with an attention queue built for the conversations that matter.",
  },
};

export default function ProjectPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const [active, setActive] = useState("#overview");
  const project = getProjectBySlug(params.slug);

  if (!project) {
    router.replace("/projects");
    return null;
  }

  const finding = findings[project.slug];
  const focus = project.status === "archived" ? "Archive" : finding ? "Validation" : "Focus";
  const highlights = projectHighlights[project.slug] ?? [project.description];
  const media = projectMedia[project.slug];
  const navigation = [
    { name: "Overview", href: "#overview" },
    { name: focus, href: "#focus" },
    { name: "Stack", href: "#stack" },
  ];

  return (
    <ProjectPageShell
      project={project}
      navigation={navigation}
      activeItem={active}
      onItemClick={setActive}
    >
      <ProjectHero
        eyebrow={`${project.category} · ${project.status.replace("-", " ")}`}
        title={project.title}
        description={project.description}
        accentColor={project.primaryColor}
      />
      <ProjectSection id="overview" eyebrow="Overview" title="The work">
        <div className="space-y-8">
          <ProjectBulletList items={highlights} />
          {media && <ProjectMedia {...media} />}
        </div>
      </ProjectSection>
      <ProjectSection id="focus" eyebrow={finding ? "Status" : "Now"} title={finding ? focus : "Current focus"}>
        <p>{finding ?? "This is active work. The portfolio entry will evolve as the project reaches new milestones and there is more to share."}</p>
      </ProjectSection>
      <ProjectSection id="stack" eyebrow="Tools" title="Built with">
        <ProjectTagList items={project.technologies} />
      </ProjectSection>
    </ProjectPageShell>
  );
}
