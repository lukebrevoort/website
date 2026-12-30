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
              I separated grading from code generation. I paired independent
              verdicts with replayable traces so I can inspect how each solution
              was generated. I built a side-by-side view of matched runs that
              shows verdicts, generation speed, token counts and reported cost.
              Missing cost stays distinct from zero.
            </p>
          ),
        },
        {
          id: "validation",
          title: "What I verified",
          content: (
            <p>
              I tested the comparison view on Linux with saved outputs, scripted
              browser checks and offline grading. These checks cover how Foundry
              compares runs. They don’t establish which team will perform best
              on a new task.
            </p>
          ),
        },
      ]}
    />
  );
}
