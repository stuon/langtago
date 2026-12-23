import { List, Table } from "@/components/ArticlePage";

/** What the current build checks. Keep in step with evidencelog-jira/src/verifier/pillars. */
export function FiveChecks() {
  return (
    <Table
      head={["Check", "What meets it by default", "What it does not do"]}
      rows={[
        [
          "Acceptance criteria",
          "Given/When/Then text, a definition of done or a checklist on the issue.",
          "Judge whether the criteria are good ones.",
        ],
        [
          "Code linkage",
          "At least one merged pull request in Jira's own development panel for issues being released.",
          "Read the code, the pull request author or the pull request reviewers. A pasted web link does not count.",
        ],
        [
          "Independent approval",
          "Someone other than the reporter and assignees moves the issue to Done, writes an approval comment, or approves it in an approver field or Jira Service Management.",
          "Read approvals made in GitHub, GitLab or Bitbucket.",
        ],
        [
          "QA sign-off",
          "A QA workflow step, sign-off comment, attached test report or QA field, from an independent person.",
          "Run tests, or fail an issue because a CI build failed.",
        ],
        [
          "Security scan record",
          "A scan result recorded by a scanner account or an independent person, or an attached report.",
          "Run a scan. When a person types the result, the record says it was attested manually.",
        ],
      ]}
    />
  );
}

export function KnownLimits() {
  return (
    <List
      items={[
        "It is not on the Atlassian Marketplace yet.",
        "Certifying is a manual click by a named person. Moving an issue to Done does not create a snapshot.",
        "The gatekeeper works only on workflow transitions where a Jira admin has added it. It blocks the Jira status, not merges or deployments.",
        "Changes after certification show up the next time the panel or hub checks the issue. No alert is sent.",
        "Exports are text you copy. Nothing is sent to Vanta, Drata or any other tool.",
        "The project hub report covers the 25 most recently created issues, not a chosen release or date range.",
        "The offline verifier can recompute the combined hash from the project CSV. It cannot fully check a single issue yet, because the app does not show the full snapshot JSON.",
      ]}
    />
  );
}
