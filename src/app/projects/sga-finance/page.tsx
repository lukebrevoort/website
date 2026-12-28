import Image from "next/image";
import interfaceImage from "../../../../public/images/sgafinancewebsite.png";
import CaseStudy from "../case-study";

export const metadata = { title: "SGA Finance · Luke Brevoort" };

export default function SGAFinancePage() {
  return (
    <CaseStudy
      slug="sga-finance"
      introduction="I built a web app for Stevens SGA Finance that turns one CampusGroups export into a weekly review spreadsheet and a Senate presentation."
      caption="One request, two ways to review it."
      sections={[
        {
          id: "overview",
          title: "Why two formats?",
          content: (
            <>
              <p>
                <strong>Finance reviewers</strong> check individual line items against
                the total. <strong>Senators</strong> need to understand what the
                request is for. Copying figures by hand makes it easy for the two
                documents to disagree.
              </p>
              <figure>
                <Image src={interfaceImage} alt="SGA Finance web interface for managing budget requests"
                  sizes="(max-width: 768px) 90vw, 720px" />
                <figcaption>The budget request interface.</figcaption>
              </figure>
            </>
          ),
        },
        {
          id: "workflow",
          title: "From export to review",
          content: (
            <ol className="list-decimal space-y-3 pl-5">
              <li><strong>Validate.</strong> The app checks required fields in the CampusGroups request.</li>
              <li><strong>Organize.</strong> The app maps line items and totals to Google Sheets for weekly reconciliation.</li>
              <li><strong>Present.</strong> The same fields and the request narrative fill a Google Slides template for the Senate.</li>
              <li><strong>Share.</strong> The team sends both documents for review and approval.</li>
            </ol>
          ),
        },
        {
          id: "impact",
          title: "What changed",
          content: (
            <p>
              Reviewers get consistent documents across committees and
              semesters. The templates cut repetitive formatting and keep
              the figures in both documents aligned. The team can run the
              workflow in a browser without installing local tools.
            </p>
          ),
        },
      ]}
    />
  );
}
