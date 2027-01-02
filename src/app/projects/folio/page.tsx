import CaseStudy from "../case-study";

export const metadata = {
  title: "Folio · iPad notebook · Luke Brevoort",
  description: "A native iPad notebook built with PencilKit. See the writing and navigation workflow, what I tested on device and what still needs verification.",
};

export default function FolioPage() {
  return (
    <CaseStudy
      slug="folio"
      introduction="I built a native iPad notebook with PencilKit. Folio brings handwriting, editing and page navigation into one writing screen."
      caption="From a single stroke to the whole library."
      sections={[
        {
          id: "overview",
          title: "Writing and navigation",
          content: (
            <p>
              Taking notes often means jumping back a page to check a sketch,
              then returning to the current thought. I put page selection and
              creation alongside the writing tools so both stay within reach.
            </p>
          ),
        },
        {
          id: "workflow",
          title: "Ink and editing",
          content: (
            <p>
              I integrated pen settings, undo and redo with save feedback. I’m
              extending the workflow to include notebook library navigation,
              lasso selection, erasing and PDF annotation.
            </p>
          ),
        },
        {
          id: "validation",
          title: "On-device testing",
          content: (
            <p>
              I tested the core writing app on an iPad. The newer library,
              editing and PDF workflows still need on-device acceptance testing.
            </p>
          ),
        },
      ]}
    />
  );
}
