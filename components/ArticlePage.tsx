import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export interface ArticleSection {
  id: string;
  heading: string;
  body: ReactNode;
}

interface ArticlePageProps {
  label: string;
  title: string;
  intro: ReactNode;
  updated: string;
  sections: ArticleSection[];
  related?: { href: string; label: string }[];
  showContents?: boolean;
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  const className = "text-[#15803d] font-semibold hover:underline";
  return href.startsWith("/") && !href.endsWith(".html") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-5 space-y-2">
      {items.map((item, idx) => (
        <li key={idx}>{item}</li>
      ))}
    </ul>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full text-left text-sm border-collapse">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-[#111013] text-xs">
            {head.map((cell) => (
              <th key={cell} className="p-4 font-bold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, rowIdx) => (
            <tr key={rowIdx}>
              {row.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className={`p-4 align-top leading-relaxed ${cellIdx === 0 ? "font-semibold text-[#111013]" : ""}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 leading-relaxed">
      {children}
    </div>
  );
}

export default function ArticlePage({ label, title, intro, updated, sections, related = [], showContents = false }: ArticlePageProps) {
  return (
    <div className="relative min-h-screen bg-white font-sans text-[#5c728e] selection:bg-[#dbf1c3] selection:text-[#0f5132]">
      <Navbar isProductPage={false} />

      <main className="relative pt-12 pb-24 border-t border-slate-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-[#111013] transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>EvidenceLog home</span>
          </Link>

          <header className="space-y-5 mb-12 pb-8 border-b border-slate-100">
            <div className="text-xs font-bold text-[#15803d] uppercase tracking-wider font-heading">{label}</div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111013] font-heading leading-[1.15]">
              {title}
            </h1>
            <div className="text-base sm:text-lg leading-relaxed">{intro}</div>
            <div className="text-xs text-slate-500">Published by Langtago. Updated {updated}.</div>
          </header>

          {showContents && (
            <nav className="mb-12 rounded-2xl border border-slate-200 bg-slate-50 p-5" aria-label="On this page">
              <h2 className="text-sm font-bold text-[#111013] mb-3">On this page</h2>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                {sections.map((section) => (
                  <li key={section.id}>
                    <A href={`#${section.id}`}>{section.heading}</A>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="space-y-12">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4 text-base leading-relaxed">
                <h2 className="text-xl sm:text-2xl font-bold text-[#111013] font-heading">{section.heading}</h2>
                {section.body}
              </section>
            ))}
          </div>

          {related.length > 0 && (
            <nav className="mt-16 pt-8 border-t border-slate-100" aria-label="Related pages">
              <h2 className="text-sm font-bold text-[#111013] mb-3">Related pages</h2>
              <ul className="space-y-2 text-sm">
                {related.map((item) => (
                  <li key={item.href}>
                    <A href={item.href}>{item.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
