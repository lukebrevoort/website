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
            <>
              <p>
                I moved file writes off the capture thread. In two 30-minute
                MuJoCo walks on Linux, the longest gap between the first two
                receipts after file rollover fell from 432.397 ms to 22.075 ms.
                Both runs matched all 90,000 observer samples.
              </p>
              <p>
                I checked the first change and its confirmation in one view
                with simulated incidents and synthetic signals. Causes remain
                hypotheses. Timing and reliability need physical hardware tests.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
