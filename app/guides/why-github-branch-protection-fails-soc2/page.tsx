import ArticlePage, { A, List, Table } from "@/components/ArticlePage";

export const metadata = {
  title: "GitHub branch protection and SOC 2: what it records",
  description:
    "Branch protection can support SOC 2 change-management controls. What it records, what it leaves out, and what to agree with your auditor.",
  openGraph: {
    title: "GitHub branch protection and SOC 2: what it records",
    description: "What branch protection records, what it leaves out, and what to agree with your auditor.",
    url: "https://langtago.com/guides/why-github-branch-protection-fails-soc2",
    siteName: "Langtago: EvidenceLog for Jira",
  },
};

export default function BranchProtectionGuidePage() {
  return (
    <ArticlePage
      label="Guide"
      title="GitHub branch protection and SOC 2: what it records, and what it leaves out"
      updated="December 2026"
      intro={
        <p>
          Branch protection is a useful control, and it can support a SOC 2 audit. An earlier version of this page said that it
          fails audits. That was wrong. What matters is whether your evidence covers the whole of the change control you
          described to your auditor.
        </p>
      }
      sections={[
        {
          id: "covers",
          heading: "What it does well",
          body: (
            <List
              items={[
                "It can require a pull request and one or more approvals before a merge.",
                "It can require status checks, such as CI tests, to pass.",
                "GitHub does not let people approve their own pull requests.",
                "The pull request keeps a record of the reviews, checks and merge.",
              ]}
            />
          ),
        },
        {
          id: "gaps",
          heading: "What to check",
          body: (
            <Table
              head={["Question", "Why it matters"]}
              rows={[
                ["Can admins bypass the rules?", "If so, your auditor may ask how you detect and approve bypasses."],
                ["Were the rules on for the whole period?", "The current setting does not show what it was six months ago. Keep the audit log or configuration history."],
                ["Does every change link to a request?", "Branch protection does not check that a pull request matches an authorized ticket."],
                ["Where is QA or business approval recorded?", "If it happens in Jira or chat, the pull request will not show it."],
                ["How do emergency changes work?", "Your process should say who approves them and when they are reviewed."],
              ]}
            />
          ),
        },
        {
          id: "auditor",
          heading: "Agree the evidence with your auditor",
          body: (
            <p>
              Ask which system they will sample from, and what they need for each change. Some will work from Git, some from your
              ticketing system, and some from your GRC tool. If Git covers your control, you may not need anything else.
            </p>
          ),
        },
        {
          id: "evidencelog",
          heading: "Where EvidenceLog fits",
          body: (
            <p>
              EvidenceLog checks the Jira side: acceptance criteria, a linked merged pull request, independent approval in Jira,
              QA sign-off and a scan record. It does not read pull request approvals or branch protection settings, so it works
              beside them and does not replace them. It is not on the Marketplace yet. <A href="/docs">Read the documentation</A>.
            </p>
          ),
        },
        {
          id: "source",
          heading: "Source",
          body: (
            <p>
              <A href="https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches">
                GitHub documentation: About protected branches
              </A>
              .
            </p>
          ),
        },
      ]}
      related={[
        { href: "/guides/soc2-change-management-40-sample-audit", label: "Preparing for a SOC 2 change sample" },
        { href: "/frameworks/soc2-cc81", label: "SOC 2 CC8.1 and Jira" },
      ]}
    />
  );
}
