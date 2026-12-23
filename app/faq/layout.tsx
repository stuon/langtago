import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | Langtago EvidenceLog",
  description:
    "Answers about what EvidenceLog for Jira checks, where data is stored, exports and planned pricing.",
  keywords: [
    "EvidenceLog FAQ",
    "SOC 2 Jira audit questions",
    "segregation of duties Jira automation",
    "auditor change sample questions",
  ],
  alternates: {
    canonical: "https://www.langtago.com/faq",
  },
  openGraph: {
    title: "FAQ | Langtago EvidenceLog",
    description:
      "What EvidenceLog for Jira checks, and where it stops.",
    url: "https://www.langtago.com/faq",
    siteName: "Langtago — EvidenceLog for Jira",
  },
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

