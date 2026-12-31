import Image from "next/image";
import interfaceImage from "../../../../public/images/sgafinancewebsite.png";
import CaseStudy from "../case-study";

export const metadata = {
  title: "SGA Finance · Budget reporting · Luke Brevoort",
  description: "How a TypeScript app turns a CampusGroups export into review spreadsheets and Senate presentations for oversight of $2.3M in funding.",
};

export default function SGAFinancePage() {
  return (
    <CaseStudy
      slug="sga-finance"
      introduction="I built a TypeScript web app for Stevens SGA Finance to support oversight of $2.3M in funding. It generates a weekly review spreadsheet and Senate presentation from one CampusGroups export."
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
          title: "Reporting impact",
          content: (
            <p>
              I mapped both templates to the same request data. Finance
              reviewers can reconcile line items in Sheets while senators see
              the matching figures in Slides. The team prepares both documents
              in a browser without retyping amounts or formatting each request
              by hand.
            </p>
          ),
        },
      ]}
    />
  );
}
