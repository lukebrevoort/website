import CaseStudy from "../case-study";

export const metadata = { title: "Blackbox · Luke Brevoort" };

export default function BlackboxPage() {
  return (
    <CaseStudy
      slug="blackbox"
      introduction="I built Blackbox in Rust so I could go back through a simulated robot incident and see what the telemetry showed as it unfolded."
      caption="Rewind an incident, one recording at a time."
      sections={[
        {
          id: "overview",
          title: "What happened first?",
          content: (
            <p>
              When a robot behaves unexpectedly, the order of events matters. I
              wanted to revisit the lead-up to an incident without having to
              reproduce it live.
            </p>
          ),
        },
        {
          id: "workflow",
          title: "Record and replay",
          content: (
            <p>
              I built a recorder that captures robot telemetry and a way to replay
              it offline. I can inspect the recording visually and revisit the
              same sequence as questions come up.
            </p>
          ),
        },
        {
          id: "validation",
          title: "Where I tested it",
          content: (
            <p>
              I developed and validated Blackbox using simulated robot incidents.
              Physical hardware reliability and performance still need separate
              testing.
            </p>
          ),
        },
      ]}
    />
  );
}
