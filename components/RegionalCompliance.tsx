"use client";

import Link from "next/link";
import { ArrowRight, Lock, Globe2 } from "lucide-react";

export default function RegionalCompliance() {
  const frameworks = [
    {
      code: "US",
      name: "SOC 2 Type II",
      control: "Criterion CC8.1",
      summary: "How each of the five checks relates to the change-management criterion, and what your auditor will still test.",
      link: "/frameworks/soc2-cc81",
    },
    {
      code: "GLOBAL",
      name: "ISO/IEC 27001:2022",
      control: "Annex Control A.8.32",
      summary: "How the checks relate to the Annex A control on change management, and where you need other evidence.",
      link: "/frameworks/iso-27001-a832",
    },
    {
      code: "AU",
      name: "APRA CPS 234",
      control: "Information security",
      summary: "CPS 234 does not prescribe Jira change controls. What the app can and cannot contribute.",
      link: "/frameworks/apra-cps-234",
    },
    {
      code: "EU",
      name: "DORA",
      control: "EU 2022/2554",
      summary: "How the checks relate to the EU technical standard on ICT change management, and what is out of scope.",
      link: "/frameworks/dora-compliance",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dbf1c3]/70 border border-[#b8e29a] text-[#15803d] font-bold text-xs uppercase tracking-wider mb-3 font-heading">
            <Globe2 className="h-3.5 w-3.5 text-[#15803d]" />
            <span>FRAMEWORK NOTES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111013] font-heading leading-tight">
            How the checks relate to common frameworks
          </h2>
          <p className="text-sm sm:text-base text-[#5c728e] mt-2.5 leading-relaxed">
            These frameworks differ, and none of them certifies software like EvidenceLog. The mappings here are our own reading. <span className="font-semibold text-[#111013]">Check them with your auditor or adviser</span> before you rely on them.
          </p>
        </div>

        {/* 4 Sleek Framework Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {frameworks.map((item, idx) => (
            <Link
              key={idx}
              href={item.link}
              className="group rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-[#15803d]/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-100">
                  <span className="text-[10px] font-extrabold font-mono px-2 py-0.5 rounded bg-slate-900 text-[#dbf1c3] uppercase tracking-wider">
                    [{item.code}]
                  </span>
                  <span className="text-[11px] font-mono text-[#5c728e]">
                    {item.control}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#111013] mb-1.5 font-heading group-hover:text-[#15803d] transition-colors">
                  {item.name}
                </h3>

                <p className="text-xs text-[#5c728e] leading-relaxed mb-4">
                  {item.summary}
                </p>
              </div>

              <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#15803d] group-hover:text-[#111013] transition-colors">
                <span>Read the Notes</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>

        {/* Where the app runs */}
        <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold">
              <Lock className="h-3.5 w-3.5 text-emerald-300" />
              <span>BUILT ON ATLASSIAN FORGE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
              We run no servers for it.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              EvidenceLog runs on Atlassian Forge and stores its records in Forge storage. Atlassian lets customers pin that storage to a supported region, but it does not promise that app code always runs in the same region.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/security"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#dbf1c3] text-[#111013] hover:bg-white font-bold text-xs transition-all shadow-md cursor-pointer whitespace-nowrap"
            >
              <span>Read About Security</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
