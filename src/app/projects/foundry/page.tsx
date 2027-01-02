import CaseStudy from "../case-study";

export const metadata = {
  title: "Foundry · Coding agent benchmarks · Luke Brevoort",
  description: "Compare coding agents across tasks with independent grading, replayable traces and cost per verified result. See how Foundry handles incomplete runs.",
};

export default function FoundryPage() {
  return (
    <CaseStudy
      slug="foundry"
      introduction="I built Foundry to benchmark teams of 1–5 coding agents across different harnesses and skill configurations. It measures cost per independently verified result."
      caption="Follow a run from setup to verdict."
      sections={[
        {
          id: "overview",
          title: "Experiment design",
          content: (
            <p>
              Adding agents changes both the cost of a run and how the team
              solves a task. I made team size, harness and skills configurable
              so I could repeat the same task and isolate what changed.
            </p>
          ),
        },
        {
          id: "workflow",
          title: "Comparing runs",
          content: (
            <p>
              I built a comparison view that puts independent verdicts beside
              generation speed, token counts and reported cost. Across tasks, I
              count passes against all scheduled attempts, flag missing results
              and exclude rechecks. If cost data is incomplete, I leave out the
              ratio.
            </p>
          ),
        },
        {
          id: "validation",
          title: "What I verified",
          content: (
            <>
              <p>
                On one Python task, five patches passed all 197 upstream tests
                but failed checks for the requested behavior, and the other
                five failed to load.
              </p>
              <p>
                I used saved runs and synthetic browser tests on Linux to
                verify how Foundry reports partial results. It identifies the
                first missed step from a saved trace without rerunning the
                agent. These checks don’t rank agents on new tasks.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
