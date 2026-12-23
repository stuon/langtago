"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface HowItWorksProps {
  onOpenAuditModal: () => void;
}

export default function HowItWorks({ onOpenAuditModal }: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      id: 1,
      title: "Write code and review PRs normally",
      desc: "Engineers open, review and merge pull requests in GitHub, GitLab or Bitbucket as usual, with the Jira issue key in the branch name or title. EvidenceLog reads the merge status that Jira shows. It does not read who approved the pull request, so approval also has to be recorded in Jira.",
      badge: "Step 1",
      detail: "Merge status is read from Jira",
      screenshot: "/images/jira_demo9_ticket_full_tight.png",
      caption: "Demo issue, earlier build: checks still open",
    },
    {
      id: 2,
      title: "Check the issue before it moves to Done",
      desc: "The issue panel shows which of the five checks are met. If a Jira admin adds the EvidenceLog validator to a workflow transition, Jira stops the issue from moving to Done until the required checks pass, and says what is missing. It blocks the Jira status change only, not a merge or a deployment.",
      badge: "Step 2",
      detail: "Five checks per issue",
      screenshot: "/images/jira_compliance_checklist_tight.png",
      caption: "Demo issue, earlier build: the checklist",
    },
    {
      id: 3,
      title: "Certify the issue and copy the evidence out",
      desc: "When all required checks pass, a named person clicks Certify & Save Snapshot. EvidenceLog stores the record with a SHA-256 hash. You can copy it as Markdown, CSV or JSON. Your auditor decides whether it is sufficient evidence.",
      badge: "Step 3",
      detail: "Markdown, CSV and JSON",
      screenshot: "/images/jira_quick_remediation_tight.png",
      caption: "Demo issue, earlier build: fingerprint row",
    },
  ];

  const currentStep = steps[activeStep - 1];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Contis-inspired Section Heading */}
        <div className="tf__common_heading mb-16 max-w-2xl mx-auto text-center">
          <h6 className="text-[#15803d] font-bold text-xs sm:text-sm tracking-widest uppercase mb-2 font-heading">
            HOW IT WORKS
          </h6>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#111013] font-heading leading-tight">
            From pull request to saved evidence in three steps
          </h2>
          <p className="text-sm sm:text-base text-[#5c728e] mt-3">
            Your team keeps working in GitHub, GitLab or Bitbucket. The evidence is checked and stored in Jira.
          </p>
        </div>

        {/* 2-Column Working Process Layout (Left Clean Screenshot, Right Stepper Accordion) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Clean Jira Cloud Screenshot Mockup Frame (col-6) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div
              onClick={onOpenAuditModal}
              className="w-full rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5 overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-slate-300"
            >
              {/* Jira UI Mockup Titlebar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-100 text-[11px] font-mono text-slate-500">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="ml-2 font-sans font-medium text-slate-600 truncate max-w-[220px]">
                    {currentStep.caption}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-[#15803d] bg-emerald-50 border border-emerald-200 rounded px-1.5 py-0.5">
                  Demo site
                </span>
              </div>

              <div className="p-3 sm:p-4 bg-white flex items-center justify-center">
                <Image
                  src={currentStep.screenshot}
                  alt={currentStep.caption}
                  width={515}
                  height={495}
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Contis-Style Vertical Numbered Stepper (col-6) */}
          <div className="lg:col-span-6 space-y-4">
            {steps.map((step) => {
              const isActive = activeStep === step.id;
              return (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`cursor-pointer rounded-xl border transition-all p-5 ${
                    isActive
                      ? "border-[#15803d] bg-white shadow-lg"
                      : "border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Contis Numbered Circle Badge */}
                    <div
                      className={`h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#111013] text-[#dbf1c3]"
                          : "bg-slate-200 text-[#111013]"
                      }`}
                    >
                      {step.id}
                    </div>

                    <div className="flex-1">
                      <h4 className="text-base sm:text-lg font-bold text-[#111013] font-heading">
                        {step.title}
                      </h4>

                      {isActive && (
                        <div className="mt-2.5 space-y-3">
                          <p className="text-sm text-[#5c728e] leading-relaxed">
                            {step.desc}
                          </p>
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenAuditModal();
                              }}
                              className="text-xs font-bold text-[#15803d] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <span>See a Sample Evidence Record</span>
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
