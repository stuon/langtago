"use client";

import { useState } from "react";
import { Check, Copy, Code2, FileSpreadsheet, Terminal, ShieldCheck } from "lucide-react";

// Output of the app's own export code for an invented issue. Nothing here is a real change or person.
import sample from "@/lib/sampleEvidence.json";

type PayloadTab = "vanta" | "drata" | "csv" | "jql";

export default function GrcPayloadViewer() {
  const [activeTab, setActiveTab] = useState<PayloadTab>("vanta");
  const [copied, setCopied] = useState(false);

  const jqlQueries = `-- Issues that meet every required check
project = "PROJ" AND status = Done AND issue.property[evidencelog_compliance].isAuditReady = "true"

-- Issues with a check still open
project = "PROJ" AND status = Done AND issue.property[evidencelog_compliance].isAuditReady = "false"

-- Issues rated as emergency changes
project = "PROJ" AND issue.property[evidencelog_compliance].riskLevel = "EMERGENCY"

-- Certified issues
project = "PROJ" AND issue.property[evidencelog_compliance].certified = "true"`;

  const getCurrentText = () => {
    switch (activeTab) {
      case "vanta":
        return JSON.stringify(sample.vanta, null, 2);
      case "drata":
        return JSON.stringify(sample.drata, null, 2);
      case "csv":
        return `IssueKey,Summary,Reporter,Approver,QASigner,Status,Score,Fingerprint,Timestamp\n${sample.csv}`;
      case "jql":
        return jqlQueries;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCurrentText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-[#111013] text-white shadow-2xl overflow-hidden">
      {/* Top Bar with Tabs */}
      <div className="border-b border-white/10 px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#18171b]">
        {/* Format Tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 md:pb-0">
          <button
            type="button"
            onClick={() => setActiveTab("vanta")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === "vanta"
                ? "bg-[#dbf1c3] text-[#111013] shadow-xs"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Vanta JSON</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("drata")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === "drata"
                ? "bg-[#dbf1c3] text-[#111013] shadow-xs"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Drata JSON</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("csv")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === "csv"
                ? "bg-[#dbf1c3] text-[#111013] shadow-xs"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            <span>CSV Row</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("jql")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === "jql"
                ? "bg-[#dbf1c3] text-[#111013] shadow-xs"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>JQL Examples</span>
          </button>
        </div>

        {/* Copy Button */}
        <div className="flex items-center gap-3 shrink-0">

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all cursor-pointer border border-white/10"
            title="Copy payload to clipboard"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300 font-bold">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-300" />
                <span>Copy Payload</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Payload Display Area */}
      <div className="relative p-4 sm:p-6 font-mono text-xs overflow-x-auto max-h-[460px] bg-[#111013]/90 select-text">
        <pre className="text-slate-200 leading-relaxed font-mono">
          <code>{getCurrentText()}</code>
        </pre>
      </div>

      {/* Bottom Explanatory Banner */}
      <div className="border-t border-white/10 bg-[#18171b] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#dbf1c3] shrink-0" />
          <span>
            {activeTab === "vanta" && "Fictional sample. This is our own JSON layout. We have not confirmed that Vanta imports it."}
            {activeTab === "drata" && "Fictional sample. This is our own JSON layout. We have not confirmed that Drata imports it."}
            {activeTab === "csv" && "Fictional sample. The CSV row offered for a single issue."}
            {activeTab === "jql" && "EvidenceLog writes these values to an indexed Jira issue property."}
          </span>
        </div>
      </div>
    </div>
  );
}
