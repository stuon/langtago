const rows = [
  {
    topic: "Collecting evidence",
    manual: "Someone looks up each sampled issue, finds the pull request and captures the approval and test results.",
    evidencelog: "The issue panel shows five checks. Someone still has to record the approval, QA sign-off and scan result in Jira.",
  },
  {
    topic: "Independent approval",
    manual: "Usually a screenshot of the pull request approval.",
    evidencelog: "Checks that approval in Jira came from someone other than the reporter and assignee. It does not read pull request approvals.",
  },
  {
    topic: "Finding gaps",
    manual: "Often found when the sample is pulled.",
    evidencelog: "Shown on the issue. If the gatekeeper is on the workflow, the issue cannot move to Done until required checks pass.",
  },
  {
    topic: "Detecting later changes",
    manual: "A screenshot has no built-in way to show that it was edited.",
    evidencelog: "A certified snapshot has a SHA-256 hash. The hash shows change, but it is not a signature and does not prove who made the record.",
  },
  {
    topic: "Handing over to an auditor",
    manual: "Files in a shared folder or GRC tool.",
    evidencelog: "Markdown, CSV or JSON that you copy out. There is no file download and no sync to a GRC tool.",
  },
  {
    topic: "Where the evidence is kept",
    manual: "Wherever your team saves the files.",
    evidencelog: "In Atlassian Forge storage and a property on the Jira issue.",
  },
  {
    topic: "Emergency changes",
    manual: "Handled by your own process.",
    evidencelog: "Flagged by label or wording. An independent person can waive some checks with a written reason. There are no reminders or deadlines.",
  },
  {
    topic: "Setup",
    manual: "None.",
    evidencelog: "Needs the app installed and, for the gatekeeper, a Jira admin to change the workflow. The app is not on the Marketplace yet.",
  },
];

export default function ComparisonMatrix() {
  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xs">
      <table className="w-full text-left text-sm border-collapse">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-[#111013] font-heading text-xs">
            <th className="p-4 sm:p-5 w-1/5">Topic</th>
            <th className="p-4 sm:p-5 w-2/5 border-x border-slate-200">Collecting screenshots by hand</th>
            <th className="p-4 sm:p-5 w-2/5">EvidenceLog for Jira</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row) => (
            <tr key={row.topic}>
              <td className="p-4 sm:p-5 font-bold text-[#111013] align-top">{row.topic}</td>
              <td className="p-4 sm:p-5 border-x border-slate-100 align-top leading-relaxed">{row.manual}</td>
              <td className="p-4 sm:p-5 align-top leading-relaxed text-slate-700">{row.evidencelog}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
