"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  HelpCircle,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  Lock,
  ExternalLink,
  Search,
} from "lucide-react";

interface FAQItem {
  id: string;
  category: "security" | "workflow" | "frameworks" | "grc" | "billing";
  categoryLabel: string;
  q: string;
  answer: string;
  link?: { href: string; label: string };
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "availability": true,
    "data-residency": true,
  });

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const faqs: FAQItem[] = [
    {
      id: "availability",
      category: "billing",
      categoryLabel: "Availability & Pricing",
      q: "Can I install EvidenceLog today?",
      answer:
        "No. It is not on the Atlassian Marketplace yet. The app is built and tested, and the documentation describes what the current build does.",
      link: { href: "/docs", label: "Read the documentation" },
    },
    {
      id: "data-residency",
      category: "security",
      categoryLabel: "Security & Data",
      q: "Does EvidenceLog send our code or tickets outside Atlassian?",
      answer:
        "No. It runs on Atlassian Forge and has no permission to call services outside Atlassian. It does not read source code. We run no servers for it. Error messages in the app's Forge logs can include issue and project keys, and we can read those logs.",
      link: { href: "/security", label: "Read about security and data" },
    },
    {
      id: "tamper-evidence",
      category: "security",
      categoryLabel: "Security & Data",
      q: "What happens if someone changes an issue after it is certified?",
      answer:
        "The saved snapshot keeps its original SHA-256 hash. The next time the panel or project hub checks the issue, it compares the results and shows drift if the evidence has changed. It does not send an alert. The hash covers the evaluation results, not every word of the issue.",
    },
    {
      id: "data-sovereignty",
      category: "security",
      categoryLabel: "Security & Data",
      q: "Can we keep the data in our region?",
      answer:
        "Atlassian lets customers pin Forge storage to certain locations, including Australia, the EU and the UK. Atlassian does not promise that app code always runs in the pinned location, so we do not promise it either.",
      link: { href: "/security", label: "Read about data residency" },
    },
    {
      id: "branch-protection",
      category: "workflow",
      categoryLabel: "Git & Gatekeeping",
      q: "Why would I need EvidenceLog if we have branch protection in GitHub or GitLab?",
      answer:
        "You may not. Branch protection enforces review in Git, and that may be enough for your auditor. EvidenceLog helps when you also want approval, QA sign-off and scan records on the Jira issue. It does not read pull request approvals.",
      link: { href: "/guides/why-github-branch-protection-fails-soc2", label: "Read what branch protection records" },
    },
    {
      id: "preventive-gatekeeper",
      category: "workflow",
      categoryLabel: "Git & Gatekeeping",
      q: "Does the gatekeeper stop unreviewed code reaching production?",
      answer:
        "Not directly. A Jira admin can add the validator to a workflow transition. It then blocks the issue from moving to Done until the required checks pass. It does not block merges or deployments, and it does not see who reviewed the pull request.",
    },
    {
      id: "emergency",
      category: "workflow",
      categoryLabel: "Git & Gatekeeping",
      q: "What happens with an emergency fix?",
      answer:
        "EvidenceLog flags issues with labels such as hotfix or sev1, but the label does not bypass the gatekeeper. An independent person can post a waiver comment with a reason, which can cover the code, QA and security checks. It cannot waive acceptance criteria or independent approval. The app does not set or track a review deadline.",
    },
    {
      id: "remediation",
      category: "workflow",
      categoryLabel: "Git & Gatekeeping",
      q: "Does the app fix missing evidence for us?",
      answer:
        "No. Each open check explains what would meet it, and there are two templates to copy, for acceptance criteria and QA sign-off. Your team has to do the work and record it.",
    },
    {
      id: "git-integrations",
      category: "workflow",
      categoryLabel: "Git & Gatekeeping",
      q: "Which Git tools and security scanners does it work with?",
      answer:
        "It reads the pull request status that Jira shows in its development panel, so it depends on your Git tool's own Jira integration. It recognises results from scanners such as Snyk, SonarQube, Trivy, Dependabot and OWASP ZAP when they are recorded on the issue. It does not connect to those tools or run scans.",
    },
    {
      id: "soc2-cc81",
      category: "frameworks",
      categoryLabel: "Compliance Frameworks",
      q: "Does EvidenceLog satisfy SOC 2 CC8.1?",
      answer:
        "No tool satisfies a criterion by itself. EvidenceLog can record evidence that relates to CC8.1. Your auditor tests your controls and decides what is sufficient.",
      link: { href: "/frameworks/soc2-cc81", label: "Read the SOC 2 notes" },
    },
    {
      id: "iso-27001",
      category: "frameworks",
      categoryLabel: "Compliance Frameworks",
      q: "Does it cover ISO 27001 A.8.32?",
      answer:
        "It can help show that individual changes followed your change procedure. It does not write the procedure, assess the impact of a change or certify you.",
      link: { href: "/frameworks/iso-27001-a832", label: "Read the ISO 27001 notes" },
    },
    {
      id: "apra-cps-234",
      category: "frameworks",
      categoryLabel: "Compliance Frameworks",
      q: "Does it satisfy APRA CPS 234 or the Essential Eight?",
      answer:
        "No. CPS 234 does not prescribe Jira change controls, and the app does not address the Essential Eight. Its records could support a change control you have defined yourself.",
      link: { href: "/frameworks/apra-cps-234", label: "Read the CPS 234 notes" },
    },
    {
      id: "dora-compliance",
      category: "frameworks",
      categoryLabel: "Compliance Frameworks",
      q: "Does it satisfy DORA?",
      answer:
        "No. It can record some evidence that relates to ICT change management. DORA covers much more than that.",
      link: { href: "/frameworks/dora-compliance", label: "Read the DORA notes" },
    },
    {
      id: "vanta-drata",
      category: "grc",
      categoryLabel: "Exports & Auditors",
      q: "Does it integrate with Vanta, Drata or Secureframe?",
      answer:
        "No. It shows JSON in layouts we designed for Vanta and Drata users, which you copy by hand. We have not confirmed that either product imports it. There is no Secureframe format, and we are not a partner of any of these companies.",
      link: { href: "/integrations/vanta-drata", label: "See sample output" },
    },
    {
      id: "auditor-workpaper",
      category: "grc",
      categoryLabel: "Exports & Auditors",
      q: "What can we give our auditor?",
      answer:
        "You can copy Markdown, a CSV row or JSON for one issue, and Markdown, CSV or a printable HTML summary for the 25 most recently created issues in a project. There is no file or PDF download. Ask your auditor first whether they will accept it.",
    },
    {
      id: "offline-verifier",
      category: "grc",
      categoryLabel: "Exports & Auditors",
      q: "Can an auditor check the records without Jira?",
      answer:
        "Partly. The offline verifier page can recompute the combined hash from the fingerprints in the project CSV. It cannot fully check a single issue yet, because the app does not show the full snapshot JSON. A matching hash shows the data has not changed since it was hashed. It does not prove who created it.",
      link: { href: "/docs/verifier.html", label: "Open the offline verifier" },
    },
    {
      id: "pricing-billing",
      category: "billing",
      categoryLabel: "Availability & Pricing",
      q: "What will it cost?",
      answer:
        "We plan a free plan for up to 10 users and a per-user price above that, billed through Atlassian. Nothing is on sale yet and prices may change before launch.",
    },
    {
      id: "roi-savings",
      category: "billing",
      categoryLabel: "Availability & Pricing",
      q: "How much time will it save us?",
      answer:
        "We do not know yet. We have no measured results to share.",
    },
  ];

  const categories = [
    { key: "all", label: "All Questions" },
    { key: "security", label: "Security & Data" },
    { key: "workflow", label: "Git & Gatekeeping" },
    { key: "frameworks", label: "Compliance Frameworks" },
    { key: "grc", label: "Exports & Auditors" },
    { key: "billing", label: "Availability & Pricing" },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <div className="relative min-h-screen bg-white font-sans text-[#5c728e] selection:bg-[#dbf1c3] selection:text-[#0f5132]">
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar isProductPage={false} />

      <main className="relative pt-10 pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold text-[#5c728e] mb-6">
            <Link href="/" className="hover:text-[#111013] transition-colors flex items-center gap-1">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>EvidenceLog</span>
            </Link>
            <span>/</span>
            <span className="text-[#111013] font-bold">Frequently Asked Questions</span>
          </div>

          {/* Section Header */}
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dbf1c3]/70 border border-[#b8e29a] text-[#15803d] font-bold text-xs uppercase tracking-wider mb-4 font-heading">
              <HelpCircle className="h-3.5 w-3.5 text-[#15803d]" />
              <span>FAQ</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111013] font-heading leading-tight mb-4">
              Frequently asked questions
            </h1>
            <p className="text-base sm:text-lg text-[#5c728e] leading-relaxed">
              What EvidenceLog for Jira does, and where it stops.
            </p>
          </div>

          {/* Search Bar & Category Filter Pills */}
          <div className="mb-10 space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search questions (e.g. data residency, branch protection, APRA, Vanta, pricing)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-[#111013] placeholder:text-slate-400 focus:outline-none focus:border-[#15803d] focus:bg-white transition-all shadow-2xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeCategory === cat.key
                      ? "bg-[#111013] text-white shadow-xs"
                      : "bg-slate-100 text-[#5c728e] hover:bg-slate-200 hover:text-[#111013]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-4">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
                No questions found matching &quot;{searchQuery}&quot;. Try searching for &quot;data&quot;, &quot;GitHub&quot;, or &quot;pricing&quot;.
              </div>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = !!openIds[faq.id];
                return (
                  <div
                    key={faq.id}
                    id={`faq-${faq.id}`}
                    className="rounded-2xl border border-slate-200/90 bg-white shadow-xs overflow-hidden transition-all scroll-mt-24"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer group"
                    >
                      <div className="space-y-1 pr-4">
                        <span className="text-[10px] font-bold font-mono text-[#15803d] uppercase tracking-wider block">
                          {faq.categoryLabel}
                        </span>
                        <span className="text-base sm:text-lg font-bold text-[#111013] font-heading group-hover:text-[#15803d] transition-colors block">
                          {faq.q}
                        </span>
                      </div>
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen ? "bg-[#111013] text-[#dbf1c3]" : "bg-slate-100 text-[#111013] group-hover:bg-[#dbf1c3]"
                        }`}
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 border-t border-slate-100">
                        <p className="text-sm leading-relaxed pt-3">{faq.answer}</p>
                        {faq.link && (
                          <a
                            href={faq.link.href}
                            className="mt-3 inline-block text-sm text-[#15803d] font-semibold hover:underline"
                          >
                            {faq.link.label}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Bottom Callout & Support Card */}
          <div className="mt-16 rounded-3xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold">
                <Lock className="h-3.5 w-3.5 text-emerald-300" />
                <span>CONTACT</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                Have a question we have not answered?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                Email us. We can explain how the app works. We do not give audit or legal advice.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <a
                href="mailto:support@langtago.com"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#dbf1c3] text-[#111013] hover:bg-white font-bold text-xs transition-all shadow-md whitespace-nowrap cursor-pointer"
              >
                <span>Email Us</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/docs"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white hover:border-slate-500 font-semibold text-xs transition-all whitespace-nowrap"
              >
                <span>Read the Documentation</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
