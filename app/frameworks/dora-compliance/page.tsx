import ArticlePage, { A, List, Note, Table } from "@/components/ArticlePage";
import { FiveChecks, KnownLimits } from "@/components/ProductFacts";

export const metadata = {
  title: "DORA ICT change management and Jira",
  description:
    "How EvidenceLog's Jira checks relate to the change-management article in the DORA technical standards, and what is out of scope.",
  openGraph: {
    title: "DORA ICT change management and Jira",
    description: "What EvidenceLog can contribute to ICT change management under DORA, and what it cannot.",
    url: "https://langtago.com/frameworks/dora-compliance",
    siteName: "Langtago: EvidenceLog for Jira",
  },
};

export default function DoraCompliancePage() {
  return (
    <ArticlePage
      label="DORA notes"
      title="DORA ICT change management and Jira"
      updated="December 2026"
      intro={
        <p>
          DORA is the EU&apos;s Digital Operational Resilience Act for the financial sector, Regulation (EU) 2022/2554.
          EvidenceLog can help record some change-management evidence. It does not make a financial entity compliant.
        </p>
      }
      sections={[
        {
          id: "what-it-covers",
          heading: "Where change management appears",
          body: (
            <p>
              The detail is in Article 17 of Delegated Regulation (EU) 2024/1774, which sets technical standards under DORA.
              Its themes include keeping approvers independent from the people who request and build a change, documenting
              the change, planning a fallback, and reassessing emergency changes afterwards.
            </p>
          ),
        },
        {
          id: "mapping",
          heading: "How EvidenceLog relates to those themes",
          body: (
            <>
              <Table
                head={["Theme", "What the app does", "What stays with you"]}
                rows={[
                  [
                    "Independent approval",
                    "Checks that the Jira approver is not the reporter or an assignee.",
                    "Defining who may approve, and checking who built the change in Git.",
                  ],
                  ["Documentation", "Checks for acceptance criteria and a linked merged pull request.", "Scope, timing and expected outcomes."],
                  ["Testing", "Records QA sign-off and a security scan result.", "Running the tests and judging the results."],
                  ["Fallback", "Can look for a rollback plan on high-risk changes. Off by default.", "Writing, testing and running the plan."],
                  ["Emergency changes", "Flags them. An independent person can waive some checks with a reason.", "The follow-up assessment and approval."],
                ]}
              />
              <Note>This mapping is ours. No EU authority has reviewed or endorsed it.</Note>
            </>
          ),
        },
        { id: "checks", heading: "What each check accepts", body: <FiveChecks /> },
        {
          id: "out-of-scope",
          heading: "What it does not cover",
          body: (
            <List
              items={[
                "Incident reporting, resilience testing, threat-led penetration testing and the register of information.",
                "Third-party risk duties. Using EvidenceLog may itself need to be assessed under your third-party process.",
                "Reports in any regulator's format. The app has none.",
                "UK operational resilience rules. These notes do not cover them.",
              ]}
            />
          ),
        },
        {
          id: "data-residency",
          heading: "Data residency",
          body: (
            <p>
              Atlassian supports pinning Forge storage to certain locations, including the EU and Germany. It does not promise
              that app code always runs in the pinned location. See{" "}
              <A href="https://developer.atlassian.com/platform/forge/data-residency/">Atlassian&apos;s documentation</A>.
            </p>
          ),
        },
        { id: "limits", heading: "Current limits", body: <KnownLimits /> },
        {
          id: "source",
          heading: "Sources",
          body: (
            <p>
              <A href="https://eur-lex.europa.eu/eli/reg/2022/2554/oj">Regulation (EU) 2022/2554</A> and{" "}
              <A href="https://eur-lex.europa.eu/eli/reg_del/2024/1774/oj">Delegated Regulation (EU) 2024/1774</A>. The summary
              above is ours.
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
