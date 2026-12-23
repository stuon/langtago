import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Lock, Server, ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Langtago & EvidenceLog for Jira",
  description: "What data EvidenceLog for Jira and langtago.com process, and where it is stored.",
};

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen bg-white font-sans text-[#5c728e] selection:bg-[#dbf1c3] selection:text-[#0f5132]">
      <Navbar isProductPage={false} />

      <main className="relative pt-12 pb-24 border-t border-slate-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb / Back Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5c728e] hover:text-[#111013] transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to EvidenceLog Home</span>
          </Link>

          {/* Header */}
          <div className="space-y-4 border-b border-slate-100 pb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dbf1c3]/70 border border-[#b8e29a] text-[#15803d] font-bold text-xs uppercase tracking-wider font-heading">
              <ShieldCheck className="h-3.5 w-3.5 text-[#15803d]" />
              <span>Privacy</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111013] font-heading leading-tight">
              Privacy Policy
            </h1>
            <p className="text-xs text-[#5c728e] font-mono">
              Last updated: December 23, 2026
            </p>
          </div>

          {/* Summary */}
          <div className="my-10 rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-white p-2.5 text-[#15803d] border border-emerald-200 shadow-xs shrink-0">
                <Shield className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h2 className="text-base font-bold text-[#111013] font-heading">In short</h2>
                <p className="text-xs sm:text-sm text-[#5c728e] leading-relaxed">
                  <strong className="text-[#111013]">EvidenceLog for Jira</strong> runs on Atlassian Forge, Atlassian&apos;s hosting platform for apps.
                  It reads Jira issue data to run its checks, and it stores evidence records in Forge storage. Those records include people&apos;s names and Atlassian account IDs.
                  <strong className="text-[#111013]"> We run no servers or databases for the app, and it has no permission to send data to services outside Atlassian. Forge does give us access to the app&apos;s error logs, as described below.</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Privacy Clauses */}
          <div className="space-y-12 text-sm text-[#5c728e] leading-relaxed">
            {/* Section 1 */}
            <section className="space-y-3">
              <h3 className="text-lg font-bold text-[#111013] font-heading flex items-center gap-2">
                <span className="text-[#15803d] font-mono text-base">1.</span>
                <span>Scope &amp; Applicability</span>
              </h3>
              <p>
                This Privacy Policy applies to all users of software applications published by Langtago (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), including <strong className="text-[#111013]">EvidenceLog for Jira</strong>, and our website at <Link href="https://langtago.com" className="text-[#15803d] hover:underline font-medium">langtago.com</Link>.
              </p>
              <p>
                EvidenceLog is not on the Atlassian Marketplace yet. The app sections describe how the current build works.
              </p>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h3 className="text-lg font-bold text-[#111013] font-heading flex items-center gap-2">
                <span className="text-[#15803d] font-mono text-base">2.</span>
                <span>Data Processed by EvidenceLog for Jira</span>
              </h3>
              <p>
                To run its checks, EvidenceLog for Jira reads this data through Jira&apos;s APIs:
              </p>
              <ul className="space-y-2 pl-4 list-disc text-[#5c728e]">
                <li><strong className="text-[#111013]">Issue content:</strong> Issue fields such as key, summary, description, type, priority, labels and status, plus comments and attachment details.</li>
                <li><strong className="text-[#111013]">Development links:</strong> Pull request counts and status shown by Jira, and links on the issue.</li>
                <li><strong className="text-[#111013]">People:</strong> Names and account IDs of the creator, reporter, assignees, commenters, approvers and the people who moved the issue.</li>
                <li><strong className="text-[#111013]">Sign-offs:</strong> QA and security sign-off comments, reports and Jira Service Management approvals.</li>
              </ul>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-slate-700 mt-3">
                <span className="text-[#15803d] font-bold">Where it is stored:</span> Snapshots, decision logs, project settings and weekly summaries are kept in Forge storage (<code className="bg-slate-200/80 px-1.5 py-0.5 rounded text-[#111013]">@forge/kvs</code>). A short status record is kept on the Jira issue. Atlassian encrypts Forge storage at rest. The app does not send this data to us.
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h3 className="text-lg font-bold text-[#111013] font-heading flex items-center gap-2">
                <span className="text-[#15803d] font-mono text-base">3.</span>
                <span>Outside services and error logs</span>
              </h3>
              <p>
                The app has no permission to call services outside Atlassian. It does write error messages to its Forge logs. Those messages can include issue keys, project keys and error text from Jira, and we can read the logs to fix problems:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[#111013] font-semibold text-xs">
                    <Lock className="h-4 w-4 text-[#15803d]" />
                    <span>No AI services</span>
                  </div>
                  <p className="text-xs text-[#5c728e]">
                    The app does not send your data to any AI or machine learning service. The checks are ordinary rules.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[#111013] font-semibold text-xs">
                    <Server className="h-4 w-4 text-[#15803d]" />
                    <span>No storage of our own</span>
                  </div>
                  <p className="text-xs text-[#5c728e]">
                    We keep no database or storage bucket of our own that holds customer Jira data.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h3 className="text-lg font-bold text-[#111013] font-heading flex items-center gap-2">
                <span className="text-[#15803d] font-mono text-base">4.</span>
                <span>Data residency</span>
              </h3>
              <p>
                Atlassian lets customers pin Forge storage to certain locations. Atlassian does not promise that app code always runs in the pinned location, so we do not promise it either. See Atlassian&apos;s Forge data residency documentation for the current list and limits.
              </p>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h3 className="text-lg font-bold text-[#111013] font-heading flex items-center gap-2">
                <span className="text-[#15803d] font-mono text-base">5.</span>
                <span>Website Analytics (langtago.com)</span>
              </h3>
              <p>
                When you visit our marketing website (<Link href="https://langtago.com" className="text-[#15803d] hover:underline font-medium">langtago.com</Link>), we use Google Analytics to see page views and where visitors come from. Google Analytics uses cookies and sends information about your visit, such as the pages you view, your browser and your approximate location, to Google. You can block it with your browser settings or an ad blocker. We do not link it to Jira data.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-3">
              <h3 className="text-lg font-bold text-[#111013] font-heading flex items-center gap-2">
                <span className="text-[#15803d] font-mono text-base">6.</span>
                <span>Your rights</span>
              </h3>
              <div className="space-y-2 text-[#5c728e]">
                <p>
                  <strong className="text-[#111013]">Access and deletion:</strong> Evidence records contain personal data. Changing or deleting a Jira issue does not remove snapshots already saved in Forge storage. The app has no delete button for them today. Email us about access or deletion requests.
                </p>
                <p>
                  <strong className="text-[#111013]">Sale of data:</strong> We do not sell personal data.
                </p>
              </div>
            </section>

            {/* Section 7 */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h3 className="text-lg font-bold text-[#111013] font-heading flex items-center gap-2">
                <span className="text-[#15803d] font-mono text-base">7.</span>
                <span>Contact &amp; Privacy Inquiries</span>
              </h3>
              <p>
                For questions about this policy, contact us:
              </p>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs space-y-1 text-slate-700">
                <div>Email: <a href="mailto:support@langtago.com" className="text-[#15803d] hover:underline">support@langtago.com</a></div>
                <div>Vendor: <span className="text-[#111013] font-semibold">Langtago</span></div>
                <div>Website: <Link href="https://langtago.com" className="text-[#111013] hover:underline">langtago.com</Link></div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
