import ArticlePage, { A, List, Note, Table } from "@/components/ArticlePage";

export const metadata = {
  title: "Preparing for a SOC 2 change-management sample",
  description:
    "What to have ready when your auditor samples software changes for SOC 2, and which parts EvidenceLog for Jira can record.",
  openGraph: {
    title: "Preparing for a SOC 2 change-management sample",
    description: "What to have ready when your auditor samples software changes.",
    url: "https://langtago.com/guides/soc2-change-management-40-sample-audit",
    siteName: "Langtago: EvidenceLog for Jira",
  },
};

export default function SampleAuditGuidePage() {
  return (
    <ArticlePage
      label="Guide"
      title="Preparing for a SOC 2 change-management sample"
      updated="December 2026"
      intro={
        <p>
          In a SOC 2 Type II audit, the auditor usually picks a set of changes from the audit period and asks for evidence on
          each one. The number and the evidence depend on your auditor, your controls and how many changes you make.
        </p>
      }
      sections={[
        {
          id: "prepare",
          heading: "Before the sample arrives",
          body: (
            <List
              items={[
                "Write down your change control in words your team really follows.",
                "Ask the auditor which list they will sample from, and how large the sample is likely to be.",
                "Make sure you can produce a complete list of changes for the period.",
                "Try it yourself. Pick a few old changes and time how long the evidence takes to find.",
              ]}
            />
          ),
        },
        {
          id: "evidence",
          heading: "Evidence that is often asked for",
          body: (
            <>
              <Table
                head={["Question", "Typical evidence", "Can EvidenceLog record it?"]}
                rows={[
                  ["What was the change for?", "The ticket and its acceptance criteria", "Yes, if it is on the Jira issue."],
                  ["Which code changed?", "The linked pull request", "It records that a merged pull request is linked."],
                  ["Who approved it?", "Pull request approval, or approval on the ticket", "Only approval recorded in Jira."],
                  ["Was it tested?", "Test results or QA sign-off", "It records a sign-off or an attached report. It does not check CI results."],
                  ["Was it scanned?", "Scanner output", "It records a result that someone or something posts. It does not scan."],
                  ["When was it deployed?", "Deployment log", "No."],
                ]}
              />
              <Note>This table is general information, not audit advice. Follow your auditor&apos;s request list.</Note>
            </>
          ),
        },
        {
          id: "exceptions",
          heading: "If something is missing",
          body: (
            <p>
              Do not recreate evidence to look as if it was there at the time. Tell the auditor what happened, show any later
              review, and record how you will prevent it next time.
            </p>
          ),
        },
        {
          id: "evidencelog",
          heading: "Where EvidenceLog fits",
          body: (
            <p>
              EvidenceLog shows gaps on the Jira issue while the work is still fresh, and saves a hashed snapshot when someone
              certifies it. It is not on the Marketplace yet. <A href="/docs">Read the documentation</A>.
            </p>
          ),
        },
      ]}
      related={[
        { href: "/guides/why-github-branch-protection-fails-soc2", label: "GitHub branch protection and SOC 2" },
        { href: "/frameworks/soc2-cc81", label: "SOC 2 CC8.1 and Jira" },
      ]}
    />
  );
}
