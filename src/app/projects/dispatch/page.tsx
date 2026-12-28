import CaseStudy from "../case-study";

export const metadata = { title: "Dispatch · Luke Brevoort" };

export default function DispatchPage() {
  return (
    <CaseStudy
      slug="dispatch"
      introduction="I built the collaborative whiteboard in Dispatch. A person and a coding agent can sketch a plan on the same canvas and see each other’s edits as they happen."
      caption="One board for each agent."
      sections={[
        {
          id: "overview",
          title: "Sharing a sketch",
          content: (
            <>
              <p>
                A terminal can show what an agent is doing. What if you want to
                draw how the pieces fit together? I gave each agent its own
                tldraw canvas alongside the terminal.
              </p>
              <p>
                People draw directly on the board. Agents use an MCP drawing
                tool called <code>whiteboard_update</code>. Server-sent events
                keep the board in sync as both sides make changes.
              </p>
            </>
          ),
        },
        {
          id: "focus",
          title: "Where my work fits",
          content: (
            <>
              <p>
                Brad at selfcontained built the core agent infrastructure.
                Dispatch runs multiple coding sessions in one local workspace.
                Each browser terminal uses xterm.js and connects to a tmux
                session that survives a browser disconnect. Separate Git
                worktrees keep changes apart.
              </p>
              <p>
                Sessions can run Claude, Codex, Cursor, OpenCode or a plain
                terminal. Dispatch supports scheduled jobs, reusable review
                personas, live status updates, browser streaming, media sharing,
                pins, notifications and activity analytics. The whiteboard
                adds drawing to the project’s existing MCP tools.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
