# Video Walkthrough Script: 60-Second 1-Click Developer Remediation

> **Do not publish.** This draft contains claims that are untrue or unsupported, such as hours saved, one-click fixes, checks on pull request reviews, or a working Vanta or Drata connection. EvidenceLog has no users yet and is not on the Marketplace. Rewrite it from `evidencelog-jira/MARKETPLACE.md` before any use.

**Target Audience**: Engineering Managers, Lead Developers, DevOps Engineers, and SOC 2 Compliance Leads.  
**Format**: Loom / Crisp Screen Recording with Picture-in-Picture talking head.  
**Tone**: Technical, empathetic, fast-paced, enterprise-grade.  
**Length**: 60 seconds.  

---

### [00:00 - 00:10] Hook: The Pain of Manual Screenshots
* **Visual**: Quick split screen. On the left, a developer taking endless manual screenshots of GitHub PRs and pasting them into spreadsheets. On the right, Jira open with EvidenceLog installed.
* **Audio / VO**:  
  > "If your engineering team dreads annual SOC 2 audits because senior developers waste 3 hours per ticket gathering PR screenshots and sign-off comments... stop doing it manually."

---

### [00:10 - 00:25] The Problem in Jira: Non-Compliant Transitions Blocked
* **Visual**: Screen cursor attempts to drag ticket `DEMO-10` from "In Review" to "Done". Jira Workflow Gatekeeper modal pops up with an error badge: `Blocked: Missing QA sign-off & unreviewed PR`.
* **Audio / VO**:  
  > "EvidenceLog registers native Jira workflow validators. If a PR isn't independently reviewed, or QA sign-off is missing, the transition to production is blocked automatically. No non-compliant code ever slips into production."

---

### [00:25 - 00:45] The Hero Feature: 1-Click In-Situ Remediation
* **Visual**: Developer looks at the EvidenceLog glance panel on `DEMO-10`. Under the failed QA check, an emerald button appears: `[+ Apply QA Sign-off Label]`. The developer clicks the button.
* **Audio / VO**:  
  > "Here’s the magic: developers don't have to read 40 pages of compliance policy. EvidenceLog renders interactive 1-click remediation buttons right inside the ticket. One click applies the verified QA sign-off and re-evaluates the controls instantly."
* **Visual**: Status updates to `5/5 Controls Verified`. Transition to "Done" succeeds immediately.

---

### [00:45 - 00:60] The Payoff & CTA
* **Visual**: Transition to the Project Audit Hub showing 1-click Batch Certify and the tamper-evident Merkle root hash.
* **Audio / VO**:  
  > "The ticket is sealed with an immutable SHA-256 cryptographic digest. When auditors come knocking, you export the entire release bundle in 5 seconds. EvidenceLog runs 100% natively on Atlassian Forge with zero data egress. Install it free on the Atlassian Marketplace today at langtago.com."

---

### Metadata & Production Notes:
* **Call to Action URL**: `https://marketplace.atlassian.com` (Search: "EvidenceLog")
* **Key Visual Badges**: Forge Native, 5/5 Certified, Zero Data Egress.
* **Aspect Ratio**: 16:9 for YouTube / LinkedIn / Web; 9:16 vertical crop for TikTok / Shorts.
