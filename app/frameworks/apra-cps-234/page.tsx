import ArticlePage, { A, List, Note } from "@/components/ArticlePage";
import { FiveChecks, KnownLimits } from "@/components/ProductFacts";

export const metadata = {
  title: "APRA CPS 234 and Jira change records",
  description:
    "CPS 234 does not prescribe Jira change controls. What EvidenceLog can contribute, and what it cannot.",
  openGraph: {
    title: "APRA CPS 234 and Jira change records",
    description: "What EvidenceLog can contribute under CPS 234, and what it cannot.",
    url: "https://langtago.com/frameworks/apra-cps-234",
    siteName: "Langtago: EvidenceLog for Jira",
  },
};

export default function ApraCps234Page() {
  return (
    <ArticlePage
      label="APRA CPS 234 notes"
      title="APRA CPS 234 and Jira change records"
      updated="December 2026"
      intro={
        <p>
          CPS 234 is APRA&apos;s prudential standard on information security. It applies to APRA-regulated entities. It does
          not prescribe how to manage changes in Jira, and no app satisfies it for you.
        </p>
      }
      sections={[
        {
          id: "what-it-covers",
          heading: "What CPS 234 covers",
          body: (
            <>
              <p>
                The standard covers roles and responsibilities, information security capability, a policy framework,
                classifying assets, putting controls in place, incident management, testing controls, internal audit and
                notifying APRA. It does not mention pull requests, rollback plans or segregation of duties.
              </p>
              <p>
                APRA&apos;s separate practice guide, CPG 234, discusses change management and segregation of duties. It is
                guidance, not a list of requirements for a tool.
              </p>
            </>
          ),
        },
        {
          id: "contribution",
          heading: "What EvidenceLog can contribute",
          body: (
            <>
              <p>
                If your organisation has a change control that says each software change needs a description, independent
                approval, testing and a scan, EvidenceLog can record whether a Jira issue shows those things. You could use
                that record when you test the control.
              </p>
              <Note>APRA has not reviewed or endorsed EvidenceLog. Ask your risk team or adviser how it fits your framework.</Note>
            </>
          ),
        },
        { id: "checks", heading: "What each check accepts", body: <FiveChecks /> },
        {
          id: "data-residency",
          heading: "Data residency and third parties",
          body: (
            <List
              items={[
                "EvidenceLog stores its records in Atlassian Forge storage. We run no servers for it.",
                <>
                  Atlassian supports pinning Forge storage to certain locations, including Australia. It does not promise
                  that app code always runs in the pinned location. See{" "}
                  <A href="https://developer.atlassian.com/platform/forge/data-residency/">Atlassian&apos;s documentation</A>.
                </>,
                "Using a Marketplace app may still need a third-party or service-provider assessment. That is your organisation's decision.",
              ]}
            />
          ),
        },
        {
          id: "out-of-scope",
          heading: "What it does not cover",
          body: (
            <p>
              EvidenceLog does not handle incident notification, control testing programs, internal audit or the Essential
              Eight. It has no APRA report format.
            </p>
          ),
        },
        { id: "limits", heading: "Current limits", body: <KnownLimits /> },
        {
          id: "source",
          heading: "Sources",
          body: (
            <p>
              <A href="https://apra.gov.au/sites/default/files/cps_234_july_2019_for_public_release.pdf">CPS 234</A> and{" "}
              <A href="https://handbook.apra.gov.au/">APRA&apos;s prudential handbook</A>. The summary above is ours.
            </p>
          ),
        },
      ]}
      related={[
        { href: "/security", label: "Security and data" },
        { href: "/docs", label: "Product documentation" },
      ]}
    />
  );
}
