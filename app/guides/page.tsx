import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  BookOpen,
} from "lucide-react";

export const metadata = {
  title: "Guides | Langtago EvidenceLog",
  description:
    "Guides and framework notes on change-management evidence in Jira Cloud.",
  openGraph: {
    title: "Guides | Langtago",
    description: "Guides and framework notes on change-management evidence in Jira Cloud.",
    url: "https://langtago.com/guides",
    siteName: "Langtago: EvidenceLog for Jira",
  },
};

export default function GuidesHubPage() {
  const articles = [
    {
      category: "GUIDE",
      title: "GitHub branch protection and SOC 2: what it records, and what it leaves out",
      description: "What branch protection covers, the questions to check, and how to agree the evidence with your auditor.",
      href: "/guides/why-github-branch-protection-fails-soc2",
      date: "Updated Dec 2026",
      featured: true,
      tag: "Guide",
    },
    {
      category: "GUIDE",
      title: "Preparing for a SOC 2 change-management sample",
      description: "What to have ready when your auditor samples software changes, and which parts EvidenceLog can record.",
      href: "/guides/soc2-change-management-40-sample-audit",
      date: "Updated Dec 2026",
      featured: true,
      tag: "Guide",
    },
    {
      category: "FRAMEWORK NOTES",
      title: "SOC 2 CC8.1 and Jira",
      description: "How the five checks relate to the change-management criterion, and what your auditor will still test.",
      href: "/frameworks/soc2-cc81",
      date: "Updated Dec 2026",
      featured: false,
      tag: "SOC 2",
    },
    {
      category: "FRAMEWORK NOTES",
      title: "ISO 27001 A.8.32 and Jira",
      description: "How the five checks relate to the Annex A change-management control.",
      href: "/frameworks/iso-27001-a832",
      date: "Updated Dec 2026",
      featured: false,
      tag: "ISO 27001",
    },
    {
      category: "FRAMEWORK NOTES",
      title: "APRA CPS 234 and Jira change records",
      description: "CPS 234 does not prescribe Jira change controls. What the app can contribute.",
      href: "/frameworks/apra-cps-234",
      date: "Updated Dec 2026",
      featured: false,
      tag: "APRA CPS 234",
    },
    {
      category: "FRAMEWORK NOTES",
      title: "DORA ICT change management and Jira",
      description: "How the checks relate to the EU technical standard, and what is out of scope.",
      href: "/frameworks/dora-compliance",
      date: "Updated Dec 2026",
      featured: false,
      tag: "DORA",
    },
    {
      category: "COMPARISON",
      title: "Collecting screenshots by hand or using EvidenceLog",
      description: "What changes with EvidenceLog, and what stays manual.",
      href: "/compare/manual-screenshots-vs-evidencelog",
      date: "Updated Dec 2026",
      featured: false,
      tag: "Comparison",
    },
  ];

  return (
    <div className="relative min-h-screen bg-white font-sans text-[#5c728e] selection:bg-[#dbf1c3] selection:text-[#0f5132]">
      {/* Global Navigation */}
      <Navbar isProductPage={false} />

      <main className="relative pt-10 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold text-[#5c728e] mb-6">
            <Link href="/" className="hover:text-[#111013] transition-colors flex items-center gap-1">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>EvidenceLog</span>
            </Link>
            <span>/</span>
            <span className="text-[#111013] font-bold">Engineering Guides</span>
          </div>

          {/* Section Header */}
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dbf1c3]/70 border border-[#b8e29a] text-[#15803d] font-bold text-xs uppercase tracking-wider mb-4 font-heading">
              <BookOpen className="h-3.5 w-3.5 text-[#15803d]" />
              <span>GUIDES</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111013] font-heading leading-tight mb-4">
              Guides to change-management evidence
            </h1>
            <p className="text-base sm:text-lg text-[#5c728e] leading-relaxed">
              General information to help you prepare questions for your auditor. It is not audit or legal advice.
            </p>
          </div>

          {/* Featured Article Card */}
          {articles
            .filter((a) => a.featured)
            .map((article, idx) => (
              <div
                key={idx}
                className="mb-12 rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-white to-emerald-50/20 p-8 sm:p-10 shadow-md hover:shadow-xl hover:border-[#15803d]/40 transition-all duration-300"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111013] text-[#dbf1c3] text-xs font-bold font-mono">
                    <Sparkles className="h-3 w-3" />
                    <span>{article.tag}</span>
                  </span>
                  <div className="flex items-center gap-3 text-xs text-[#5c728e]">
                    <span>{article.date}</span>
                  </div>
                </div>

                <Link href={article.href} className="group block">
                  <h2 className="text-2xl sm:text-4xl font-bold text-[#111013] font-heading leading-snug group-hover:text-[#15803d] transition-colors mb-4">
                    {article.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#5c728e] leading-relaxed mb-6 max-w-4xl">
                    {article.description}
                  </p>
                </Link>

                <div className="flex items-center gap-4 pt-2">
                  <Link
                    href={article.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111013] text-white hover:bg-[#15803d] font-semibold text-xs transition-all shadow-xs"
                  >
                    <span>Read the Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}

          {/* Grid of Other Guides */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles
              .filter((a) => !a.featured)
              .map((article, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-[#15803d]/40 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-bold font-mono text-[#15803d] uppercase tracking-wider">
                        {article.category}
                      </span>
                    </div>

                    <Link href={article.href} className="block">
                      <h3 className="text-base sm:text-lg font-bold text-[#111013] font-heading leading-snug group-hover:text-[#15803d] transition-colors mb-2.5">
                        {article.title}
                      </h3>
                      <p className="text-xs text-[#5c728e] leading-relaxed mb-4">
                        {article.description}
                      </p>
                    </Link>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-medium">{article.date}</span>
                    <Link
                      href={article.href}
                      className="text-xs font-bold text-[#15803d] group-hover:text-[#111013] transition-colors inline-flex items-center gap-1"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
          </div>

          {/* Bottom Callout */}
          <div className="mt-16 rounded-2xl bg-slate-900 text-white p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold font-heading text-white mb-2">
                See what the app does today
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                EvidenceLog is not on the Atlassian Marketplace yet. The documentation covers what the current build checks and where it stops.
              </p>
            </div>
            <a
              href="/docs"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#dbf1c3] text-[#111013] hover:bg-white font-bold text-xs transition-all shadow-md cursor-pointer whitespace-nowrap"
            >
              <span>Read the Documentation</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
