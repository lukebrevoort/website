import CaseStudy from "../case-study";

export const metadata = { title: "Foundry · Luke Brevoort" };

export default function FoundryPage() {
  return (
    <CaseStudy
      slug="foundry"
      introduction="I built Foundry to answer a practical question about coding agents. What does it cost to get a result that passes an independent check?"
      caption="Follow a run from setup to verdict."
      sections={[
        {
          id: "overview",
          title: "What changed?",
          content: (
            <p>
              An agent, its harness and its skills can all change between runs. To
              make a comparison meaningful, I need to know which setup produced
              each result and be able to repeat the experiment.
            </p>
          ),
        },
        {
          id: "workflow",
          title: "How I compare runs",
          content: (
            <p>
              I made the setup configurable and the runs reproducible. Independent
              checks determine whether the answer is correct. I can replay the
              trace to see how the agent arrived at it, then compare costs per
              verified result.
            </p>
          ),
        },
        {
          id: "validation",
          title: "What I verified",
          content: (
            <p>
              I verified the benchmarking infrastructure. The results are
              experimental and apply to the setups I tested. I’d need to repeat
              the comparison under different conditions before drawing a broader
              conclusion.
            </p>
          ),
        },
      ]}
    />
  );
}
