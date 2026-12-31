import CaseStudy from "../case-study";

export const metadata = {
  title: "Dispatch · Archived case study · Luke Brevoort",
  description: "My contribution to Dispatch, a shared tldraw whiteboard that lets people and coding agents sketch together alongside a terminal.",
};

export default function DispatchPage() {
  return (
    <CaseStudy
      slug="dispatch"
      introduction="I added a shared whiteboard to Dispatch so people and coding agents can sketch a plan together in real time."
      caption="One board for each agent."
      sections={[
        {
          id: "overview",
          title: "How the board works",
          content: (
            <>
              <p>
                The terminal shows what an agent is doing. To show how the pieces fit
                together, I gave each agent a tldraw canvas alongside its terminal.
              </p>
              <ol className="list-decimal space-y-3 pl-5">
                <li><strong>Draw.</strong> People sketch directly on the board.</li>
                <li><strong>Respond.</strong> Agents edit the sketch with an MCP tool called <code>whiteboard_update</code>.</li>
                <li><strong>Sync.</strong> Server-sent events carry changes as either side draws.</li>
              </ol>
            </>
          ),
        },
        {
          id: "focus",
          title: "Where my work fits",
          content: (
            <>
              <p>
                Brad at selfcontained built the core infrastructure for running
                multiple coding sessions in one local workspace. My whiteboard
                added drawing to Dispatch’s existing MCP tools.
              </p>
              <p>
                <strong>Keeping work alive.</strong> Each xterm.js browser terminal
                connects to a tmux session that survives a disconnect. Separate
                Git worktrees keep changes apart.
              </p>
              <p>
                <strong>Managing sessions.</strong> Dispatch runs Claude, Codex,
                Cursor, OpenCode or a plain terminal. It supports scheduled jobs,
                reusable review personas, live status updates, browser streaming,
                media sharing, pins, notifications and activity analytics.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
