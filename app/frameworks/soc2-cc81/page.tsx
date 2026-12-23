import ArticlePage, { A, Note, Table } from "@/components/ArticlePage";
import { FiveChecks, KnownLimits } from "@/components/ProductFacts";

export const metadata = {
  title: "SOC 2 CC8.1 and Jira: what EvidenceLog checks",
  description:
    "How EvidenceLog's five Jira checks relate to the SOC 2 change-management criterion CC8.1, and what your auditor will still test.",
  openGraph: {
    title: "SOC 2 CC8.1 and Jira: what EvidenceLog checks",
    description: "How the five Jira checks relate to CC8.1, and what they leave out.",
    url: "https://langtago.com/frameworks/soc2-cc81",
    siteName: "Langtago: EvidenceLog for Jira",
  },
};

export default function Soc2Cc81FrameworkPage() {
  return (
    <ArticlePage
      label="SOC 2 notes"
      title="SOC 2 CC8.1 and Jira"
      updated="December 2026"
      intro={
        <p>
          CC8.1 is the change-management criterion in the AICPA Trust Services Criteria. EvidenceLog can help you collect
          some of the evidence for it. It does not make you compliant, and your auditor decides what is sufficient.
        </p>
      }
      sections={[
        {
          id: "what-it-covers",
          heading: "What CC8.1 covers",
          body: (
            <>
              <p>
                In short, it asks whether changes to systems, data, software and procedures are authorized, designed,
                tested, approved and put in place in a controlled way. It does not name Jira, pull requests or any tool, and
                it does not set a list of numbered sub-requirements for tickets.
              </p>
              <p>
                You define your own change controls. The auditor then tests whether you followed them. For a Type II report,
                that means looking at how the controls operated over a period, usually by sampling changes.
              </p>
            </>
          ),
        },
        {
          id: "mapping",
          heading: "How the five checks relate to it",
          body: (
            <>
              <Table
                head={["Check", "Related criterion", "How it can help"]}
                rows={[
                  ["Acceptance criteria", "CC8.1", "Shows the change was described before release."],
                  ["Code linkage", "CC8.1", "Connects the issue to a merged pull request."],
                  ["Independent approval", "CC8.1", "Shows someone else approved the change in Jira."],
                  ["QA sign-off", "CC8.1", "Records who confirmed testing."],
                  ["Security scan record", "CC7.1", "Records that a scan result was attached or attested."],
                ]}
              />
              <Note>This mapping is ours. The AICPA has not reviewed it. Agree your control wording with your auditor.</Note>
            </>
          ),
        },
        { id: "checks", heading: "What each check accepts", body: <FiveChecks /> },
        {
          id: "segregation-of-duties",
          heading: "Segregation of duties",
          body: (
            <>
              <p>
                EvidenceLog compares people in Jira. The approver must not be the reporter, the assignee or an earlier
                assignee. It cannot see who wrote or reviewed the pull request, so keep branch protection switched on and
                keep the Git approval as evidence too.
              </p>
              <p>
                If your policy says approval happens in the pull request, the approver also needs to record it in Jira for
                this check to pass.
              </p>
            </>
          ),
        },
        {
          id: "security-scanning",
          heading: "Security scanning",
          body: (
            <p>
              EvidenceLog does not scan anything. It looks for a result that your scanner, or an independent person, has
              recorded on the issue. A result typed by a person is weaker evidence than a scanner report, so the record says
              which one it was. Attach the report where you can.
            </p>
          ),
        },
        { id: "limits", heading: "Current limits", body: <KnownLimits /> },
        {
          id: "source",
          heading: "Source",
          body: (
            <p>
              Read the full criteria in the{" "}
              <A href="https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022">
                AICPA Trust Services Criteria
              </A>
              . The summary above is ours.
            </p>
          ),
        },
      ]}
      related={[
        { href: "/guides/soc2-change-management-40-sample-audit", label: "Preparing for a SOC 2 change sample" },
        { href: "/guides/why-github-branch-protection-fails-soc2", label: "What branch protection records" },
        { href: "/docs", label: "Product documentation" },
      ]}
    />
  );
}
