import CaseStudy from "../case-study";

export const metadata = { title: "Folio · Luke Brevoort" };

export default function FolioPage() {
  return (
    <CaseStudy
      slug="folio"
      introduction="I’m building Folio around the basics of writing on an iPad. I want to trust the ink on the page and find my way back to a note easily."
      caption="From a single stroke to the whole library."
      sections={[
        {
          id: "overview",
          title: "What makes a notebook useful?",
          content: (
            <p>
              Writing is only part of taking notes. I also want to move between
              pages, find the right notebook in my library and revise what I drew.
            </p>
          ),
        },
        {
          id: "workflow",
          title: "What I’m building",
          content: (
            <p>
              I started with ink and navigation between pages and notebooks. I’m
              also working on how to select ink with a lasso, erase marks and work
              with PDFs.
            </p>
          ),
        },
        {
          id: "validation",
          title: "What I’ve tested",
          content: (
            <p>
              I tested the core app on an iPad. Later features still need
              acceptance testing in the native app before I can call them ready.
            </p>
          ),
        },
      ]}
    />
  );
}
