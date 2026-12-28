import CaseStudy from "../case-study";

export const metadata = { title: "Blackbox · Luke Brevoort" };

export default function BlackboxPage() {
  return (
    <CaseStudy
      slug="blackbox"
      introduction="I built Blackbox in Rust to record robot telemetry and replay incidents offline. I validated the recorder and visual analysis workflow in simulation."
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
              I separated telemetry capture from visual analysis. The recorder
              preserves the sequence of readings, and the replay tool lets me
              revisit the same interval offline to see which signals changed
              first.
            </p>
          ),
        },
        {
          id: "validation",
          title: "Simulation testing",
          content: (
            <p>
              I used simulated robot incidents to test the path from recording
              to replay. Reliability and timing on physical robots still require
              hardware testing.
            </p>
          ),
        },
      ]}
    />
  );
}
