import ArticlePage, { A, List, Table } from "@/components/ArticlePage";

export const metadata = {
  title: "Security and data | Langtago",
  description: "Where EvidenceLog for Jira runs, what it stores, which permissions it asks for, and what we do not promise.",
};

export default function SecurityPage() {
  return (
    <ArticlePage
      label="Security"
      title="Where EvidenceLog runs, and what it stores"
      updated="December 2026"
      intro={
        <p>
          EvidenceLog runs on Atlassian Forge. We operate no servers or databases for it. We do not claim any security
          certification, such as SOC 2 or ISO 27001, for Langtago or the app.
        </p>
      }
      sections={[
        {
          id: "network",
          heading: "No calls outside Atlassian",
          body: (
            <p>
              The app asks for no permission to call outside services, and its code makes no such calls. It uses no AI
              services. The checks are ordinary rules written in JavaScript.
            </p>
          ),
        },
        {
          id: "storage",
          heading: "What is stored",
          body: (
            <>
              <List
                items={[
                  "Saved snapshots of the evaluation, including names and Atlassian account IDs. Up to 100 versions for each issue.",
                  "The last 100 gatekeeper decisions for each issue.",
                  "Project settings and a log of changes to them.",
                  "A weekly summary of recently completed issues. The current build stores it but does not show or send it.",
                  "A short status record on the Jira issue, so you can search with JQL.",
                ]}
              />
              <p>
                Apart from the status record, this is kept in Forge storage. Atlassian says it encrypts Forge app storage at
                rest, uses TLS for traffic, and keeps each customer&apos;s data separate. See{" "}
                <A href="https://developer.atlassian.com/platform/forge/shared-responsibility-model/">
                  Atlassian&apos;s shared responsibility model
                </A>
                , which also lists what app developers like us are responsible for.
              </p>
            </>
          ),
        },
        {
          id: "logs",
          heading: "What we can see",
          body: (
            <p>
              The app writes error and status messages to its Forge logs. They can include issue keys, project keys and error
              text from Jira, and we can read them. The app does not send us your snapshots or issue content.
            </p>
          ),
        },
        {
          id: "data-residency",
          heading: "Data residency",
          body: (
            <p>
              Atlassian lets customers pin Forge storage to certain locations. It does not promise that app code always runs in
              the pinned location, so we do not promise it either. See{" "}
              <A href="https://developer.atlassian.com/platform/forge/data-residency/">Atlassian&apos;s documentation</A>.
            </p>
          ),
        },
        {
          id: "hashes",
          heading: "What the hashes prove",
          body: (
            <>
              <p>
                Each snapshot has a SHA-256 hash of its evaluation result. If the result changes, the hash changes. The project
                hub combines hashes into one Merkle root.
              </p>
              <p>
                A hash is not a signature. It does not prove who created a record or when. Someone who can change both the
                record and the hash could replace them together, so keep a copy of the hash somewhere separate if that matters
                to you.
              </p>
            </>
          ),
        },
        {
          id: "permissions",
          heading: "Permissions the app asks for",
          body: (
            <Table
              head={["Scope", "Why it is needed"]}
              rows={[
                ["read:jira-work", "Read issue fields, comments, statuses and search results, and check the user's Jira permissions."],
                ["write:jira-work", "Save the status record on the issue. The scope itself allows wider changes to issues than the app makes."],
                ["read:jira-user", "Identify who approved, tested and certified."],
                ["read:issue-details:jira", "Read issue history and links."],
                ["read:servicedesk-request", "Read approvals in Jira Service Management."],
                ["storage:app", "Save records in Forge storage."],
              ]}
            />
          ),
        },
        {
          id: "access",
          heading: "Who can use it in Jira",
          body: (
            <List
              items={[
                "Viewing needs permission to browse the project.",
                "Certifying one issue needs permission to edit it.",
                "Changing project settings and certifying in bulk need project admin permission.",
              ]}
            />
          ),
        },
        {
          id: "assessment",
          heading: "Vendor assessment",
          body: (
            <p>
              Running on Forge does not remove Langtago as a vendor. Whether you need a vendor review or a data processing
              agreement is for your organisation to decide. We do not offer a HIPAA business associate agreement or an uptime
              guarantee.
            </p>
          ),
        },
        {
          id: "contact",
          heading: "Report a problem",
          body: (
            <p>
              Email <A href="mailto:support@langtago.com">support@langtago.com</A>.
            </p>
          ),
        },
      ]}
      related={[
        { href: "/privacy", label: "Privacy policy" },
        { href: "/docs", label: "Product documentation" },
      ]}
    />
  );
}
