import Image from "next/image";
import interfaceImage from "../../../../public/images/sgafinancewebsite.png";
import CaseStudy from "../case-study";

export const metadata = { title: "SGA Finance · Luke Brevoort" };

export default function SGAFinancePage() {
  return (
    <CaseStudy
      slug="sga-finance"
      introduction="Stevens SGA Finance needs weekly spreadsheets for review and slides for the Senate. I built a web app that generates both from the same CampusGroups export."
      caption="One request, two ways to review it."
      sections={[
        {
          id: "overview",
          title: "Two audiences",
          content: (
            <>
              <p>
                A finance reviewer needs to check individual line items against
                the total. A senator needs to understand what the request is
                for. Copying the same numbers into two documents by hand
                makes it easy for them to drift apart.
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
              <li>Start with the CampusGroups request data. The app checks required fields before review.</li>
              <li>Map line items and totals to a Google Sheets layout for weekly reconciliation.</li>
              <li>Use the same fields and the request narrative to fill a Google Slides template for the Senate.</li>
              <li>Share the generated documents for review and approval.</li>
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
