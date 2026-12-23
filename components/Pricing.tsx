"use client";

import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";

interface PricingProps {
  onOpenAuditModal?: () => void;
}

export default function Pricing({ onOpenAuditModal }: PricingProps = {}) {
  void onOpenAuditModal;
  const [annualBilling, setAnnualBilling] = useState(true);

  const tiers = [
    {
      name: "Free",
      subtitle: "Planned for up to 10 Jira Cloud users",
      priceMonthly: "$0",
      priceAnnual: "$0",
      period: "up to 10 users",
      cta: "Read the Documentation",
      features: [
        "Five evidence checks on each issue",
        "Workflow gatekeeper",
        "Hashed snapshots and version history",
        "Markdown, CSV and JSON to copy",
      ],
      isPopular: false,
    },
    {
      name: "Paid",
      subtitle: "Planned for more than 10 Jira Cloud users",
      priceMonthly: "$3.50",
      priceAnnual: "$2.50",
      period: "/ user / month",
      cta: "Read the Documentation",
      features: [
        "The same features as the free plan",
        "Email support at support@langtago.com",
      ],
      isPopular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Contis-inspired Section Heading */}
        <div className="tf__common_heading mb-14 max-w-2xl mx-auto">
          <h6 className="text-[#15803d] font-bold text-xs sm:text-sm tracking-widest uppercase mb-2 font-heading">
            PLANNED PRICING
          </h6>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#111013] font-heading leading-tight">
            What we plan to charge
          </h2>
          <p className="text-sm sm:text-base text-[#5c728e] mt-3">
            EvidenceLog is not on sale yet. These are the prices we plan to list on the Atlassian Marketplace, and they may change before launch. Billing would be through Atlassian.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="pt-6 flex items-center justify-center gap-3">
            <span
              className={`text-xs sm:text-sm font-semibold cursor-pointer ${
                !annualBilling ? "text-[#111013]" : "text-[#5c728e]"
              }`}
              onClick={() => setAnnualBilling(false)}
            >
              Monthly Billing
            </span>
            <button
              type="button"
              onClick={() => setAnnualBilling(!annualBilling)}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-[#111013] transition-colors"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  annualBilling ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
            <span
              className={`text-xs sm:text-sm font-semibold cursor-pointer flex items-center gap-1.5 ${
                annualBilling ? "text-[#111013]" : "text-[#5c728e]"
              }`}
              onClick={() => setAnnualBilling(true)}
            >
              <span>Annual Billing</span>
              <span className="rounded-full bg-[#dbf1c3] text-[#0f5132] px-2.5 py-0.5 text-[10px] font-extrabold">
                Save 28%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards (Contis tf__single_pricing style) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
          {tiers.map((tier, idx) => {
            const price = annualBilling ? tier.priceAnnual : tier.priceMonthly;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all p-8 flex flex-col justify-between group ${
                  tier.isPopular
                    ? "border-[#15803d] border-2 bg-white shadow-xl relative"
                    : "border-slate-200 bg-white hover:border-[#111013] shadow-sm"
                }`}
              >

                <div>
                  <h4 className="text-xl font-bold text-[#111013] font-heading mb-1">
                    {tier.name}
                  </h4>
                  <p className="text-xs text-[#5c728e] mb-6">{tier.subtitle}</p>

                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-4xl sm:text-5xl font-extrabold text-[#111013] font-heading">
                      {price}
                    </span>
                    <span className="text-xs text-[#5c728e] font-medium">{tier.period}</span>
                  </div>

                  <a
                    href="/docs"
                    className={`w-full text-center py-3 px-4 rounded-xl font-semibold text-xs transition-all inline-flex items-center justify-center gap-2 mb-8 ${
                      tier.isPopular
                        ? "bg-[#111013] text-white hover:bg-[#15803d]"
                        : "bg-slate-100 text-[#111013] hover:bg-[#111013] hover:text-white"
                    }`}
                  >
                    <span>{tier.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>

                  <div className="border-t border-slate-100 pt-6">
                    <div className="text-[11px] font-bold text-[#111013] uppercase tracking-wider mb-3">
                      Planned to include:
                    </div>
                    <ul className="space-y-2.5">
                      {tier.features.map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2 text-xs text-[#5c728e] font-medium"
                        >
                          <Check className="h-4 w-4 text-[#15803d] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
