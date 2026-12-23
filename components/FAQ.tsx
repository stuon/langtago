"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, HelpCircle, ArrowRight } from "lucide-react";

interface FAQItem {
  id: string;
  q: string;
  a: React.ReactNode;
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const homeFaqs: FAQItem[] = [
    {
      id: "availability",
      q: "Can I install EvidenceLog today?",
      a: (
        <div className="space-y-2">
          <p>
            No. It is not on the Atlassian Marketplace yet. The app is built and tested, and the documentation describes what the current build does.
          </p>
        </div>
      ),
    },
    {
      id: "branch-protection",
      q: "Why would I need this if we already have branch protection?",
      a: (
        <div className="space-y-2">
          <p>
            You may not. Branch protection enforces review in Git, and your auditor may be happy to work from Git records.
          </p>
          <p>
            EvidenceLog helps when you want the approval, QA sign-off and other change evidence on the Jira issue as well. It does not read pull request approvals from GitHub, GitLab or Bitbucket.{" "}
            <Link href="/guides/why-github-branch-protection-fails-soc2" className="text-[#15803d] font-semibold hover:underline">
              Read what branch protection does and does not record
            </Link>.
          </p>
        </div>
      ),
    },
    {
      id: "data-residency",
      q: "Does EvidenceLog send our data outside Atlassian?",
      a: (
        <div className="space-y-2">
          <p>
            No. It runs on Atlassian Forge, has no permission to call outside services, and stores its records in Forge storage and on the Jira issue. We run no servers for it.{" "}
            <Link href="/security" className="text-[#15803d] font-semibold hover:underline">
              Read about security and data residency
            </Link>.
          </p>
        </div>
      ),
    },
    {
      id: "preventive-gatekeeper",
      q: "Does it stop unreviewed code reaching production?",
      a: (
        <div className="space-y-2">
          <p>
            Not directly. A Jira admin can add the EvidenceLog validator to a workflow transition. It then blocks the Jira issue from moving to Done until the required checks pass. It does not block merges or deployments.
          </p>
        </div>
      ),
    },
    {
      id: "regional-frameworks",
      q: "Does it make us compliant with SOC 2, ISO 27001, APRA CPS 234 or DORA?",
      a: (
        <div className="space-y-2">
          <p>
            No software does. EvidenceLog helps you collect some change-management evidence. The mappings are our own, and your auditor decides what is sufficient.
          </p>
          <p>
            Read our notes on{" "}
            <Link href="/frameworks/soc2-cc81" className="text-[#15803d] font-semibold hover:underline">
              SOC 2
            </Link>,{" "}
            <Link href="/frameworks/iso-27001-a832" className="text-[#15803d] font-semibold hover:underline">
              ISO 27001
            </Link>,{" "}
            <Link href="/frameworks/apra-cps-234" className="text-[#15803d] font-semibold hover:underline">
              APRA CPS 234
            </Link> and{" "}
            <Link href="/frameworks/dora-compliance" className="text-[#15803d] font-semibold hover:underline">
              DORA
            </Link>.
          </p>
        </div>
      ),
    },
    {
      id: "pricing-billing",
      q: "What will it cost?",
      a: (
        <div className="space-y-2">
          <p>
            We plan a free plan for up to 10 users and a per-user price above that, billed through Atlassian. Nothing is on sale yet and prices may change before launch.
          </p>
        </div>
      ),
    },
  ];

  return (
    <section id="faq" className="bg-gradient-to-r from-[#dbf1c3] to-[#dce7e3] rounded-t-[40px] pt-20 pb-24 px-4 sm:px-6 lg:px-8 border-t border-white/60">
      <div className="mx-auto max-w-4xl">
        {/* Styled Section Heading Badge */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-[#b8e29a] text-[#15803d] font-bold text-xs uppercase tracking-wider mb-3 font-heading shadow-2xs">
            <HelpCircle className="h-3.5 w-3.5 text-[#15803d]" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#111013] font-heading leading-tight">
            Frequently asked questions
          </h2>
          <p className="text-sm sm:text-base text-[#5c728e] mt-3 max-w-xl mx-auto">
            Short answers for engineering and compliance teams.
          </p>
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-4">
          {homeFaqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.id}
                id={`faq-${faq.id}`}
                className="rounded-2xl border border-white/80 bg-white shadow-xs overflow-hidden transition-all scroll-mt-24"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-bold text-[#111013] font-heading pr-4 group-hover:text-[#15803d] transition-colors">
                    {faq.q}
                  </span>
                  <div
                    className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? "bg-[#111013] text-[#dbf1c3]" : "bg-slate-100 text-[#111013] group-hover:bg-[#dbf1c3]"
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-[#5c728e] leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* View All Questions in Dedicated FAQ Hub CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-[#111013] hover:border-[#111013] font-bold text-xs transition-all shadow-xs group"
          >
            <span>View All Questions</span>
            <ArrowRight className="h-4 w-4 text-[#15803d] group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
