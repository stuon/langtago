"use client";

import { useEffect, useState } from "react";
import {
  X,
  CheckCircle2,
  Copy,
  Check,
  FileText,
  Code2,
  ArrowRight,
} from "lucide-react";

// Output of the app's own evaluation code for an invented issue. Nothing here is a real change or person.
import sample from "@/lib/sampleEvidence.json";

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuditModal({ isOpen, onClose }: AuditModalProps) {
  const [activeTab, setActiveTab] = useState<"certificate" | "json">("certificate");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(sample.vanta, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fictional sample evidence record"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden font-sans text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal Clean Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-white">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("certificate")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "certificate"
                  ? "bg-[#111013] text-white shadow-xs"
                  : "text-[#5c728e] hover:text-[#111013] bg-slate-100"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Sample Record</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("json")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "json"
                  ? "bg-[#111013] text-white shadow-xs"
                  : "text-[#5c728e] hover:text-[#111013] bg-slate-100"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Sample JSON</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-slate-50/40">
          {activeTab === "certificate" ? (
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-6">
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 leading-relaxed">
                <strong>Fictional sample.</strong> We ran the app&apos;s checks on an invented issue. The people and the change are not real.
              </div>

              <div className="flex items-start justify-between border-b border-slate-100 pb-5">
                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-bold text-[#111013] font-heading">
                    Sample evidence record
                  </h3>
                  <p className="text-xs text-[#5c728e] font-mono">
                    {sample.vanta.metadata.ticketKey} &bull; {sample.vanta.metadata.summary}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#15803d] border border-emerald-200 shrink-0 font-mono">
                  5/5 CHECKS MET
                </span>
              </div>

              <div className="divide-y divide-slate-100 rounded-lg border border-slate-200/80 bg-slate-50/50 text-xs">
                {sample.checks.map((check) => (
                  <div key={check.title} className="flex items-center justify-between gap-3 p-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <div>
                        <div className="font-semibold text-[#111013]">{check.title}</div>
                        <div className="text-[11px] text-[#5c728e]">{check.notes}</div>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-emerald-700">PASS</span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#111013] p-4 text-white space-y-2">
                <div className="text-xs text-slate-400 font-mono">SHA-256 fingerprint of the evaluation</div>
                <code className="block text-[11px] font-mono text-[#dbf1c3] break-all">{sample.fingerprint}</code>
                <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                  The hash shows whether the record has changed. It is not a signature or a certification.
                </div>
              </div>
            </div>
          ) : (
            /* Tab 2: Raw Canonical JSON */
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500">
                  Fictional sample: the JSON offered for Vanta
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-md border border-slate-200 bg-white text-xs font-semibold text-[#111013] hover:bg-slate-50"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3 text-slate-500" />}
                  <span>{copied ? "Copied!" : "Copy JSON"}</span>
                </button>
              </div>
              <pre className="overflow-x-auto rounded-xl bg-[#111013] p-4 font-mono text-xs text-[#dbf1c3] leading-relaxed max-h-[420px]">
                {JSON.stringify(sample.vanta, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end border-t border-slate-100 bg-white px-6 py-3.5 text-xs">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 text-[#111013] hover:bg-slate-50 font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
            <a
              href="/docs"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#111013] text-white hover:bg-[#15803d] font-semibold transition-colors shadow-xs cursor-pointer"
            >
              <span>Read the Documentation</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
