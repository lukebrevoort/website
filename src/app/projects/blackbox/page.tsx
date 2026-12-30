import CaseStudy from "../case-study";

export const metadata = { title: "Blackbox · Luke Brevoort" };

export default function BlackboxPage() {
  return (
    <CaseStudy
      slug="blackbox"
      introduction="I built Blackbox in Rust to record robot telemetry and replay simulated incidents offline. I added rule-based analysis so each finding points back to the recorded signals."
      caption="Rewind an incident, one recording at a time."
      sections={[
        {
          id: "overview",
          title: "Incident analysis",
          content: (
            <p>
              A robot’s final state can hide the sequence that led to a failure.
              I wanted to inspect the moments before an incident without having
              to reproduce the fault on demand.
            </p>
          ),
        },
        {
          id: "workflow",
          title: "Capture and replay",
          content: (
            <p>
              I built an offline replay tool that links each observation to the
              recorded samples behind it. A signal can change before a rule
              confirms an incident. I show those moments separately and leave
              the order open when readings are missing.
            </p>
          ),
        },
        {
          id: "validation",
          title: "Simulation testing",
          content: (
            <p>
              I tested the analysis on Linux using saved simulated incidents and
              synthetic signals. A suggested cause is a hypothesis to
              investigate. Timing and reliability on physical robots still need
              hardware tests.
            </p>
          ),
        },
      ]}
    />
  );
}
