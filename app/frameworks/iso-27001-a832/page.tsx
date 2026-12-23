import ArticlePage, { A, Note, Table } from "@/components/ArticlePage";
import { FiveChecks, KnownLimits } from "@/components/ProductFacts";

export const metadata = {
  title: "ISO 27001 A.8.32 and Jira: what EvidenceLog checks",
  description:
    "How EvidenceLog's five Jira checks relate to ISO/IEC 27001:2022 Annex A control 8.32 on change management, and what they leave out.",
  openGraph: {
    title: "ISO 27001 A.8.32 and Jira: what EvidenceLog checks",
    description: "How the five Jira checks relate to A.8.32, and what they leave out.",
    url: "https://langtago.com/frameworks/iso-27001-a832",
    siteName: "Langtago: EvidenceLog for Jira",
  },
};

export default function Iso27001A832Page() {
  return (
    <ArticlePage
      label="ISO 27001 notes"
      title="ISO 27001 A.8.32 and Jira"
      updated="December 2026"
      intro={
        <p>
          Annex A control 8.32 covers change management. EvidenceLog can help you show that individual changes followed your
          procedure. It is not ISO certified, and it does not make you ready for certification by itself.
        </p>
      }
      sections={[
        {
          id: "what-it-covers",
          heading: "What A.8.32 covers",
          body: (
            <>
              <p>
                The control is short. It asks that changes to information systems and processing facilities go through change
                management procedures. ISO/IEC 27002 gives guidance on what those procedures can include, such as assessing
                impact, authorizing, testing, planning a fallback and keeping records.
              </p>
              <p>
                You choose which Annex A controls apply and explain the choice in your Statement of Applicability. Your
                certification body assesses the whole management system, not a Jira app.
              </p>
            </>
          ),
        },
        {
          id: "mapping",
          heading: "How the five checks relate to it",
          body: (
            <>
              <Table
                head={["Check", "Related Annex A control", "How it can help"]}
                rows={[
                  ["Acceptance criteria", "A.8.32", "Shows the change was described."],
                  ["Code linkage", "A.8.32", "Connects the issue to a merged pull request."],
                  ["Independent approval", "A.5.3, A.8.32", "Shows someone else approved the change in Jira."],
                  ["QA sign-off", "A.8.29", "Records who confirmed testing."],
                  ["Security scan record", "A.8.8, A.8.28", "Records that a scan result was attached or attested."],
                ]}
              />
              <Note>This mapping is ours. No certification body has reviewed it.</Note>
            </>
          ),
        },
        { id: "checks", heading: "What each check accepts", body: <FiveChecks /> },
        {
          id: "testing",
          heading: "Testing before release",
          body: (
            <p>
              EvidenceLog records that an independent person signed off testing, or that a test report was attached. It does
              not run tests, read the results for you, or stop an issue because a CI build failed.
            </p>
          ),
        },
        {
          id: "rollback",
          heading: "Fallback plans",
          body: (
            <p>
              The app looks for wording or labels that suggest a rollback plan. A project admin can require one for high-risk
              and emergency changes. That setting is off by default. The app does not judge the plan or carry it out.
            </p>
          ),
        },
        { id: "limits", heading: "Current limits", body: <KnownLimits /> },
        {
          id: "source",
          heading: "Source",
          body: (
            <p>
              The standard is sold by <A href="https://www.iso.org/standard/27001">ISO</A>. The summary above is ours.
            </p>
          ),
        },
      ]}
      related={[
        { href: "/frameworks/soc2-cc81", label: "SOC 2 CC8.1 and Jira" },
        { href: "/docs", label: "Product documentation" },
      ]}
    />
  );
}
