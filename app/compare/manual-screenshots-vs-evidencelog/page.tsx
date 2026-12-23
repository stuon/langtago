import ArticlePage, { Note } from "@/components/ArticlePage";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import { KnownLimits } from "@/components/ProductFacts";

export const metadata = {
  title: "Collecting screenshots by hand or using EvidenceLog",
  description:
    "A plain comparison of collecting change evidence by hand and using EvidenceLog for Jira, including what stays manual.",
  openGraph: {
    title: "Collecting screenshots by hand or using EvidenceLog",
    description: "What changes with EvidenceLog, and what stays manual.",
    url: "https://langtago.com/compare/manual-screenshots-vs-evidencelog",
    siteName: "Langtago: EvidenceLog for Jira",
  },
};

export default function ComparePage() {
  return (
    <ArticlePage
      label="Comparison"
      title="Collecting screenshots by hand or using EvidenceLog"
      updated="December 2026"
      intro={
        <p>
          EvidenceLog moves some evidence collection onto the Jira issue. It does not remove the work of reviewing, testing and
          approving changes.
        </p>
      }
      sections={[
        { id: "matrix", heading: "Side by side", body: <ComparisonMatrix /> },
        {
          id: "savings",
          heading: "How much time does it save?",
          body: (
            <>
              <p>
                We do not know yet. We have no measured results to share, so we do not publish a saving or a return on
                investment.
              </p>
              <p>
                To make your own estimate, time how long it takes to gather evidence for one sampled change today, and multiply
                by your auditor&apos;s sample size.
              </p>
            </>
          ),
        },
        {
          id: "auditors",
          heading: "Will my auditor accept it?",
          body: (
            <Note>
              Ask them first. No audit firm has reviewed or endorsed EvidenceLog. Your auditor may still want to see the pull
              request, the test results or the system itself.
            </Note>
          ),
        },
        { id: "limits", heading: "Current limits", body: <KnownLimits /> },
      ]}
      related={[
        { href: "/docs", label: "Product documentation" },
        { href: "/frameworks/soc2-cc81", label: "SOC 2 CC8.1 and Jira" },
      ]}
    />
  );
}
