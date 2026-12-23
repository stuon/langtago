import ArticlePage, { A, List, Note, Table } from "@/components/ArticlePage";
import { FiveChecks, KnownLimits } from "@/components/ProductFacts";

export const metadata = {
  title: "Documentation | Langtago EvidenceLog",
  description: "What the current build of EvidenceLog for Jira checks, stores and exports, and where it stops.",
};

const Code = ({ children }: { children: string }) => (
  <pre className="overflow-x-auto rounded-xl bg-[#111013] p-4 text-xs text-[#dbf1c3] leading-relaxed">
    <code>{children}</code>
  </pre>
);

export default function DocsPage() {
  return (
    <ArticlePage
      label="Documentation"
      title="EvidenceLog for Jira Cloud"
      updated="December 2026"
      showContents
      intro={
        <p>
          This describes the current build. EvidenceLog is not on the Atlassian Marketplace yet, so you cannot install it from
          there today.
        </p>
      }
      sections={[
        {
          id: "overview",
          heading: "What it is",
          body: (
            <p>
              EvidenceLog is an Atlassian Forge app. It checks each Jira issue for five kinds of change-management evidence,
              can block an issue from moving to Done when evidence is missing, and saves hashed records of the result. It helps
              you collect evidence. It does not make you compliant.
            </p>
          ),
        },
        {
          id: "quickstart",
          heading: "Getting started",
          body: (
            <>
              <p>Once the app is available and installed on your site:</p>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Open a Jira issue and find the EvidenceLog Compliance panel.</li>
                <li>Read which of the five checks are met, and what the open ones need.</li>
                <li>Record the missing evidence, then refresh the panel.</li>
                <li>When every required check is met and the issue is Done, click Certify &amp; Save Snapshot.</li>
                <li>
                  If you want the gatekeeper, ask a Jira admin to add the EvidenceLog SOC 2 Gatekeeper validator to the workflow
                  transition into Done.
                </li>
              </ol>
            </>
          ),
        },
        { id: "five-pillars", heading: "The five checks", body: <FiveChecks /> },
        {
          id: "issue-panel",
          heading: "The issue panel",
          body: (
            <p>
              The panel shows each check, the reason for its result, the change risk rating and the certification state. If an
              issue was certified and the evidence has changed since, the panel shows that as drift.
            </p>
          ),
        },
        {
          id: "quick-remediation",
          heading: "Fixing a missing check",
          body: (
            <p>
              Each open check says what would meet it. The Remediation Templates window has two templates to copy: one for
              acceptance criteria and one for QA sign-off. Fill in the QA template with what you really tested. The app does not
              add labels or sign-offs for you.
            </p>
          ),
        },
        {
          id: "workflow-gatekeeper",
          heading: "The workflow gatekeeper",
          body: (
            <>
              <List
                items={[
                  "It runs only on transitions where a Jira admin has added the validator, and only checks moves into a Done status.",
                  "If a required check is missing, Jira stops the move and shows the reason.",
                  "If the app cannot read the full issue history, it blocks the move.",
                  "It blocks the Jira status. It does not block a merge or a deployment.",
                  "It logs its last 100 decisions for each issue. It does not certify the issue.",
                ]}
              />
              <Note>
                <strong>Emergency changes.</strong> A hotfix or sev1 label does not bypass the gatekeeper. An independent person
                can post a comment that starts with <code>[COMPLIANCE_WAIVER: EMERGENCY_OVERRIDE]</code> and gives a reason. That
                can waive the code, QA and security checks. It cannot waive acceptance criteria or independent approval.
              </Note>
            </>
          ),
        },
        {
          id: "audit-hub",
          heading: "The project audit hub",
          body: (
            <p>
              The hub is a project page that shows results for the 25 most recently created issues in the project. You cannot
              choose a release, sprint or date range yet.
            </p>
          ),
        },
        {
          id: "batch-certification",
          heading: "Certifying several issues",
          body: (
            <p>
              A project admin can certify eligible issues in bulk. It looks at up to 50 recently completed issues and certifies
              the ones that meet every required check.
            </p>
          ),
        },
        {
          id: "auditor-exports",
          heading: "Exports",
          body: (
            <Table
              head={["Where", "What you can copy"]}
              rows={[
                ["Issue panel", "Markdown report, CSV row, JSON in our Vanta and Drata layouts, and the version history."],
                [
                  "Project hub",
                  "Markdown report, CSV table, Merkle root, and HTML for a printable summary. Paste the HTML into a file and open it in a browser to print it.",
                ],
              ]}
            />
          ),
        },
        {
          id: "cryptography-merkle",
          heading: "Hashes and the Merkle root",
          body: (
            <p>
              Each evaluation has a SHA-256 hash. The hub pairs the hashes and hashes them again until one value is left, the
              Merkle root. If one evaluation changes, the root changes. When there is an odd number, the last hash is paired with
              itself. These hashes show change. They are not signatures and do not prove who made a record.
            </p>
          ),
        },
        {
          id: "offline-verifier",
          heading: "The offline verifier",
          body: (
            <p>
              The <A href="/docs/verifier.html">offline verifier</A> is a single web page that makes no network requests. It can
              recompute the Merkle root from the fingerprints in the hub CSV. It can also check a full snapshot JSON, but the app
              does not show that JSON yet, so it cannot fully check a single issue today.
            </p>
          ),
        },
        {
          id: "vanta-drata",
          heading: "Vanta and Drata",
          body: (
            <p>
              The app shows JSON in layouts we designed. It does not connect to either product, and we have not confirmed that
              either one imports it. <A href="/integrations/vanta-drata">See sample output</A>.
            </p>
          ),
        },
        {
          id: "jql-properties",
          heading: "Searching with JQL",
          body: (
            <>
              <p>The app saves its latest result on the issue, so you can search for it:</p>
              <Code>{`project = "PROJ" AND issue.property[evidencelog_compliance].isAuditReady = "true"

project = "PROJ" AND issue.property[evidencelog_compliance].certified = "true"

project = "PROJ" AND issue.property[evidencelog_compliance].riskLevel = "EMERGENCY"`}</Code>
              <p>The value is only as recent as the last time the app checked the issue.</p>
            </>
          ),
        },
        {
          id: "policy-engine",
          heading: "Project settings",
          body: (
            <Table
              head={["Setting", "Default", "What it does"]}
              rows={[
                ["Each of the five checks", "On", "Turn a check off and it is no longer required."],
                ["Merged pull request at Done", "On", "Requires a merged pull request, not just an open one."],
                ["Independent QA", "On", "The QA sign-off must come from someone who did not do the work."],
                ["Strict segregation of duties", "Off", "Rejects approval given only in a comment."],
                ["Scan required for high-risk changes", "Off", "Requires the scan record for high-risk and emergency changes."],
                ["Rollback plan for high-risk changes", "Off", "Requires wording or a label that shows a rollback plan."],
              ]}
            />
          ),
        },
        {
          id: "support-playbook",
          heading: "Common problems",
          body: (
            <>
              <h3 className="font-bold text-[#111013]">The independent approval check fails</h3>
              <p>
                The reporter or an assignee moved the issue, or approval was recorded only in the pull request. Ask someone else
                to approve it in Jira.
              </p>
              <h3 className="font-bold text-[#111013]">The pull request is merged but the code check fails</h3>
              <p>
                Check that the issue&apos;s development panel shows the pull request. The Jira issue key must be in the branch
                name, commit message or pull request title, and your Git tool must be connected to Jira. A pasted link does not
                count by default.
              </p>
              <h3 className="font-bold text-[#111013]">The QA label does not count</h3>
              <p>Labels are not accepted by default, because anyone can add one. Use a sign-off comment, QA step or test report.</p>
            </>
          ),
        },
        { id: "limits", heading: "Current limits", body: <KnownLimits /> },
      ]}
      related={[
        { href: "/docs/user-guide.html", label: "User guide" },
        { href: "/security", label: "Security and data" },
        { href: "/faq", label: "FAQ" },
      ]}
    />
  );
}
