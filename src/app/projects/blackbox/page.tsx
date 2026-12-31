import CaseStudy from "../case-study";

export const metadata = {
  title: "Blackbox · Robot telemetry · Luke Brevoort",
  description: "A Rust recorder for investigating simulated robot incidents. Trace a finding to the recorded sample and replay it offline.",
};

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
              I linked each finding to the recorded sample behind it. A signal
              can change before a rule confirms an incident, so I show those
              moments separately. Selecting a citation now shows the source row
              beside the explanation. To inspect the surrounding signals,
              open that sample in replay.
            </p>
          ),
        },
        {
          id: "validation",
          title: "Simulation testing",
          content: (
            <p>
              I tested the investigation on Linux with saved simulated incidents
              and synthetic signals. I could check the first change and its
              confirmation without closing and reopening the explanation. A
              proposed cause remains a hypothesis. Timing and reliability still
              need physical hardware tests.
            </p>
          ),
        },
      ]}
    />
  );
}
