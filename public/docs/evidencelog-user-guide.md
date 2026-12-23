# EvidenceLog for Jira: User Guide

Published by Langtago. [langtago.com](https://langtago.com). [support@langtago.com](mailto:support@langtago.com)

Updated December 2026. This guide describes the current build. EvidenceLog is not on the Atlassian Marketplace yet.

## 1. Product Overview

EvidenceLog is an Atlassian Forge app for Jira Cloud. It checks each issue for five kinds of change-management evidence. It can stop an issue moving to Done when evidence is missing, and it saves a hashed record of the result.

It helps you collect evidence for an audit. It does not make you compliant, and your auditor decides what is sufficient. The links to SOC 2 and ISO 27001 controls are our own mapping.

## 2. Quickstart

1. Open a Jira issue and find the **EvidenceLog Compliance** panel.
2. Read which checks are met. Each open check says what it needs.
3. Record the missing evidence on the issue, then refresh the panel.
4. When the issue is Done and every required check is met, click **Certify & Save Snapshot**.

Certifying is always a manual click. Moving an issue to Done does not save a snapshot.

## 3. The Five Checks

| Check | Related controls | What meets it by default |
| --- | --- | --- |
| 1. Acceptance criteria | SOC 2 CC8.1, ISO 27001 A.8.32 | Given/When/Then text, a definition of done, or a checklist on the issue |
| 2. Code linkage | SOC 2 CC8.1, ISO 27001 A.8.32 | A merged pull request in Jira's development panel |
| 3. Independent approval | SOC 2 CC8.1, ISO 27001 A.5.3 | Someone other than the reporter and assignees moves the issue to Done, comments their approval, or approves it in an approver field or Jira Service Management |
| 4. QA sign-off | SOC 2 CC8.1, ISO 27001 A.8.29 | A QA workflow step, sign-off comment, attached test report or QA field, from an independent person |
| 5. Security scan record | SOC 2 CC7.1, ISO 27001 A.8.8 | A scan result recorded by a scanner account or an independent person, or an attached report |

Things to know:

- The app does not read pull request approvals from GitHub, GitLab or Bitbucket. Approval has to be recorded in Jira.
- A pasted web link does not count as code linkage by default.
- Labels such as `qa-verified` do not count by default, because anyone can add one.
- The app does not run tests or scans, and a failed CI build does not fail a check.
- When a person types a scan result, the record says it was attested manually.

## 4. Issue Panel

The panel shows each check, the reason for its result, a change risk rating and the certification state. If the evidence changes after certification, the panel shows drift the next time it checks the issue. No alert is sent.

**Remediation Templates** has two templates to copy, for acceptance criteria and QA sign-off. Fill in the QA template with what you really tested.

The export window has four tabs. You copy the text from each one. There is no file download.

- Markdown
- CSV
- Vanta and Drata JSON, in our own layouts. We have not confirmed that either product imports them.
- History, with up to 100 saved versions

## 5. Workflow Gatekeeper

A Jira admin can add the **EvidenceLog SOC 2 Gatekeeper** validator to a workflow transition. It checks moves into a Done status. If a required check is missing, Jira stops the move and shows the reason.

- It works only on transitions where it has been added.
- It blocks the Jira status, not a merge or a deployment.
- It blocks the move if the app cannot read the full issue history.
- It logs its last 100 decisions for each issue. It does not certify the issue.

**Emergency changes.** A `hotfix` or `sev1` label does not bypass the gatekeeper. Someone independent can post a comment that starts with `[COMPLIANCE_WAIVER: EMERGENCY_OVERRIDE]` and gives a reason. That can waive the code, QA and security checks. It cannot waive acceptance criteria or independent approval. The app does not set or track a review deadline.

## 6. Project Audit Hub

The hub shows results for the 25 most recently created issues in the project. You cannot choose a release, sprint or date range yet.

You can copy a Markdown report, a CSV table, a Merkle root, and HTML for a printable summary. To print the summary, paste the HTML into a file and open it in a browser.

A project admin can certify in bulk. This looks at up to 50 recently completed issues and certifies the ones that meet every required check.

## 7. For Auditors

The app saves its latest result on each issue, so you can search with JQL:

```
project = "DEMO" AND status = Done AND issue.property[evidencelog_compliance].isAuditReady = "true"
project = "DEMO" AND status = Done AND issue.property[evidencelog_compliance].isAuditReady = "false"
project = "DEMO" AND issue.property[evidencelog_compliance].riskLevel = "EMERGENCY"
project = "DEMO" AND issue.property[evidencelog_compliance].certified = "true"
```

The value is only as recent as the last time the app checked the issue. EvidenceLog evaluates what is recorded in Jira. Test the source records too.

## 8. Hashes and the Offline Verifier

Each evaluation has a SHA-256 hash. The hub combines the hashes into one Merkle root. If an evaluation changes, its hash and the root change. A hash is not a signature. It does not prove who created a record or when.

The [offline verifier](verifier.html) is one web page that makes no network requests. It can recompute the Merkle root from the fingerprints in the hub CSV. It can also check a full snapshot JSON, but the app does not show that JSON yet. A single issue cannot be fully checked offline today.

## 9. Administration

| Setting | Default | What it does |
| --- | --- | --- |
| `requireAcceptanceCriteria` | `true` | Requires check 1 |
| `requireDevLinks` | `true` | Requires check 2 |
| `requireMergedPrForRelease` | `true` | The pull request must be merged |
| `requirePeerReview` | `true` | Requires check 3 |
| `strictSegregationOfDuties` | `false` | Rejects approval given only in a comment |
| `requireQASignoff` | `true` | Requires check 4 |
| `requireIndependentQA` | `true` | QA must come from someone who did not do the work |
| `requireSecurityScan` | `true` | Requires check 5 |
| `requireSASTForHighRisk` | `false` | Requires the scan record for high-risk and emergency changes |
| `requireRollbackPlanForHighRisk` | `false` | Requires signs of a rollback plan for high-risk and emergency changes |

Records are kept in Atlassian Forge storage, with a short status record on the Jira issue. The app has no permission to call services outside Atlassian. Its Forge logs can include issue and project keys, and Langtago can read those logs.

Atlassian lets customers pin Forge storage to certain locations. It does not promise that app code always runs in the pinned location.

The app asks for six permissions: `read:jira-work`, `write:jira-work`, `read:jira-user`, `read:issue-details:jira`, `read:servicedesk-request` and `storage:app`.

## 10. FAQ and Troubleshooting

**The independent approval check fails.** The reporter or an assignee moved the issue, or approval was recorded only in the pull request. Ask someone else to approve it in Jira.

**The pull request is merged but the code check fails.** Check that the issue's development panel shows it. The issue key must be in the branch name, commit message or pull request title, and your Git tool must be connected to Jira.

**Can our auditor use this without a Jira account?** You can copy reports out for them. Ask first whether they will accept them.

**What happens if someone edits an issue after certification?** The saved snapshot does not change. The panel or hub shows drift the next time it checks the issue, if the evidence has changed.
