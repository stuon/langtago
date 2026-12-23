"use client";

import Image from "next/image";
import { ArrowRight, FileCheck, ShieldCheck } from "lucide-react";

interface HeroProps {
  onOpenAuditModal: () => void;
}

export default function Hero({ onOpenAuditModal }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-24 bg-white">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        {/* Split 2-Column Hero: 100% Above-the-Fold Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Value Proposition, Headlines & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dbf1c3]/60 border border-[#b8e29a] text-[#15803d] font-bold text-xs tracking-wider uppercase mb-5 font-heading">
              <ShieldCheck className="h-3.5 w-3.5 text-[#15803d]" />
              <span>EVIDENCELOG FOR JIRA CLOUD</span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-[#111013] leading-[1.12] mb-5 font-heading">
              Keep change-management evidence on the Jira issue
            </h1>

            <p className="text-base sm:text-lg text-[#5c728e] leading-relaxed font-normal mb-8 max-w-xl">
              EvidenceLog checks each Jira issue for five things: acceptance criteria, a linked merged pull request, independent approval in Jira, QA sign-off, and a security scan record. When the checks pass, you can save a hashed snapshot and copy it out for your auditor. The app is built and tested, but it is not on the Atlassian Marketplace yet.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="/docs"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111013] text-white hover:bg-[#15803d] font-semibold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <span>Read the Documentation</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenAuditModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#111013] border border-slate-300 hover:border-[#111013] font-semibold text-sm transition-all shadow-xs cursor-pointer"
              >
                <FileCheck className="h-4 w-4 text-[#15803d]" />
                <span>See a Sample Evidence Record</span>
              </button>
            </div>
          </div>

          {/* Right Column: screenshot of an earlier build on a demo issue */}
          <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center">
            <div
              onClick={onOpenAuditModal}
              className="w-full max-w-lg cursor-pointer rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xl shadow-slate-900/5 transition-all duration-300 hover:shadow-2xl hover:border-slate-300"
            >
              {/* Minimal Clean Ticket Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#111013] font-mono">DEMO-9</span>
                  <span className="text-slate-300">&bull;</span>
                  <span className="text-slate-700 font-medium truncate max-w-[220px]">
                    Demo issue
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-bold border border-amber-200 font-mono">
                  2 of 5 checks met
                </span>
              </div>

              {/* Demo-site screenshot. Three of the five checks are still open in this image. */}
              <Image
                src="/images/jira_demo9_ticket_full_tight.png"
                alt="EvidenceLog panel from an earlier build on demo issue DEMO-9, with two checks verified and three needing action"
                width={515}
                height={510}
                priority
                className="w-full h-auto object-contain rounded-lg"
              />
              <p className="mt-3 text-[11px] text-[#5c728e] leading-relaxed">
                Screenshot of an earlier build on our own demo Jira site. Some buttons and control labels have changed since.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
