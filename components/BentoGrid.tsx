"use client";

import {
  UserCheck,
  ShieldCheck,
  Share2,
  ArrowRight,
  Check,
  ShieldAlert,
  Zap,
  LayoutDashboard,
} from "lucide-react";

interface BentoGridProps {
  onOpenAuditModal: () => void;
}

export default function BentoGrid({ onOpenAuditModal }: BentoGridProps) {
  const capabilities = [
    {
      icon: ShieldAlert,
      title: "Stop issues reaching Done without evidence",
      description: "Add the EvidenceLog validator to a Jira workflow transition. If a required check is missing, including approval by someone other than the reporter or assignee, Jira blocks the move to Done.",
      bullets: [
        "Needs a Jira admin to add it to the workflow",
        "Blocks the Jira status, not merges or deployments",
      ],
    },
    {
      icon: UserCheck,
      title: "Five checks on every issue",
      description: "Acceptance criteria, a merged pull request linked in Jira, independent approval in Jira, QA sign-off, and a record of a security scan.",
      bullets: [
        "Reads merge status from Jira's development panel",
        "Recognises scan records; does not run scans",
      ],
    },
    {
      icon: Zap,
      title: "Says what is missing",
      description: "Each open check explains what evidence would meet it. Two templates, for acceptance criteria and QA sign-off, are there to copy and fill in.",
      bullets: [
        "Acceptance criteria template",
        "QA sign-off template",
      ],
    },
    {
      icon: LayoutDashboard,
      title: "Copy evidence as Markdown, CSV or JSON",
      description: "The project hub builds a table for the 25 most recently created issues, with the approver, QA signer, status, score and fingerprint for each.",
      bullets: [
        "Covers the latest 25 issues, not a chosen release",
        "Copied as text; there is no file download",
      ],
    },
    {
      icon: ShieldCheck,
      title: "Tamper-evident snapshots",
      description: "Certifying an issue saves a SHA-256 hash of its evaluation. If the evidence later changes, the panel or hub shows drift the next time it checks the issue.",
      bullets: [
        "Stored in Atlassian Forge storage",
        "A hash shows change; it is not a signature",
      ],
    },
    {
      icon: Share2,
      title: "Mapped to common frameworks",
      description: "The checks are our own mapping to change-management themes in SOC 2 and ISO 27001. They can support an audit. They do not make you compliant.",
      bullets: [
        "Copyable JSON for Vanta and Drata",
        "No sync, API connection or partnership",
      ],
      action: onOpenAuditModal,
      actionLabel: "See a Sample Record",
    },
  ];

  return (
    <section id="features" className="bg-gradient-to-r from-[#dbf1c3] to-[#dce7e3] pt-6 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Contis-inspired Section Heading */}
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <h6 className="text-[#15803d] font-bold text-xs sm:text-sm tracking-widest uppercase mb-2 font-heading">
            WHAT IT DOES, AND WHERE IT STOPS
          </h6>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#111013] font-heading leading-tight">
            Change evidence, checked and stored in Jira
          </h2>
        </div>

        {/* Contis-inspired Layout: 6 White Cards (col-9) + 1 Highlight Card (col-3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main 6 Service Cards Grid (9 cols) */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-7 border border-white/80 shadow-md hover:-translate-y-1 hover:shadow-xl hover:border-[#15803d]/30 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Contis signature square icon badge */}
                    <div className="w-12 h-12 rounded-xl bg-[#111013] text-[#dbf1c3] group-hover:bg-[#15803d] group-hover:text-white transition-colors flex items-center justify-center mb-5 shrink-0 shadow-xs">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h4 className="text-lg font-bold text-[#111013] font-heading mb-2 group-hover:text-[#15803d] transition-colors">
                      {cap.title}
                    </h4>

                    <p className="text-sm text-[#5c728e] leading-relaxed mb-4">
                      {cap.description}
                    </p>

                    <ul className="space-y-1.5 pt-3 border-t border-slate-100">
                      {cap.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="text-xs text-[#111013] font-medium flex items-center gap-2"
                        >
                          <Check className="h-3.5 w-3.5 text-[#15803d] shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {cap.action && (
                    <div className="pt-4 mt-2">
                      <button
                        type="button"
                        onClick={cap.action}
                        className="text-xs font-bold text-[#15803d] hover:text-[#111013] transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{cap.actionLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Highlight Promo Card (3 cols - Contis signature tf__single_service_right) */}
          <div className="lg:col-span-3 rounded-2xl bg-[#111013] p-7 text-white flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="inline-block rounded-md bg-[#dbf1c3] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0f5132]">
                Status
              </div>

              <h3 className="text-2xl font-bold font-heading text-white leading-snug">
                Not on the Marketplace yet
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                EvidenceLog is built and tested, but you cannot install it from the Marketplace yet. The documentation describes what the current build does.
              </p>

              <div className="pt-2 space-y-2.5 text-xs font-medium text-slate-200">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#dbf1c3]" />
                  <span>Atlassian Forge Cloud app</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#dbf1c3]" />
                  <span>No servers of our own</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#dbf1c3]" />
                  <span>No outbound network permissions</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <a
                href="/docs"
                className="w-full text-center bg-[#dbf1c3] hover:bg-white text-[#111013] py-3.5 px-4 rounded-xl font-bold text-xs transition-all inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span>Read the Documentation</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
