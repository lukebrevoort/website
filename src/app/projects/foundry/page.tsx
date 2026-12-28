import CaseStudy from "../case-study";

export const metadata = { title: "Foundry · Luke Brevoort" };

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
          title: "Grading and replay",
          content: (
            <p>
              I separated grading from the agents that write the code. An
              independent check evaluates each solution, and a replayable trace
              lets me inspect how the team reached it. I compare total run costs
              against the number of verified solutions.
            </p>
          ),
        },
        {
          id: "validation",
          title: "What I verified",
          content: (
            <p>
              I verified the evaluation workflow and ran comparisons across team
              sizes and harnesses. The findings apply to the tasks and
              configurations I tested. A different workload needs its own
              benchmark.
            </p>
          ),
        },
      ]}
    />
  );
}
