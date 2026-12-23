import ArticlePage, { List, Note, Table } from "@/components/ArticlePage";
import GrcPayloadViewer from "@/components/GrcPayloadViewer";

export const metadata = {
  title: "EvidenceLog exports for Vanta and Drata",
  description:
    "EvidenceLog produces copyable JSON intended for Vanta and Drata users. There is no sync, API connection or partnership.",
  openGraph: {
    title: "EvidenceLog exports for Vanta and Drata",
    description: "Copyable JSON from Jira. No sync, API connection or partnership.",
    url: "https://langtago.com/integrations/vanta-drata",
    siteName: "Langtago: EvidenceLog for Jira",
  },
};

export default function VantaDrataPage() {
  return (
    <ArticlePage
      label="Exports"
      title="Using EvidenceLog with Vanta or Drata"
      updated="December 2026"
      intro={
        <p>
          EvidenceLog shows a JSON record for each issue that you can copy. It does not connect to Vanta or Drata. We are not
          a partner of either company, and neither has reviewed the app.
        </p>
      }
      sections={[
        {
          id: "what-exists",
          heading: "What exists today",
          body: (
            <Table
              head={["Item", "Status"]}
              rows={[
                ["JSON layouts labelled Vanta and Drata", "Available to copy from the issue panel."],
                ["CSV row and Markdown report", "Available to copy from the issue panel."],
                ["Automatic sync or API connection", "Does not exist."],
                ["Confirmed import into Vanta or Drata", "Not confirmed. The layouts are our own design."],
                ["Secureframe, Sprinto, Thoropass or other tools", "No specific format."],
              ]}
            />
          ),
        },
        {
          id: "how-to-use",
          heading: "How you could use it",
          body: (
            <List
              items={[
                "Copy the Markdown, CSV or JSON for an issue.",
                "Save it as a file and attach it as evidence in your GRC tool, if your process and auditor accept that.",
                "Keep using your GRC tool's own Jira and Git integrations. EvidenceLog does not replace them or change their test results.",
              ]}
            />
          ),
        },
        {
          id: "grc-inspector",
          heading: "Sample output",
          body: (
            <>
              <Note>
                <strong>Fictional sample.</strong> We ran the app&apos;s export code on an invented issue. The people and the
                change are not real.
              </Note>
              <GrcPayloadViewer />
              <p>
                The <code>ticketUrl</code> value in the Drata layout is a generic Atlassian address in the current build. It
                does not open your issue.
              </p>
            </>
          ),
        },
      ]}
      related={[
        { href: "/docs", label: "Product documentation" },
        { href: "/frameworks/soc2-cc81", label: "SOC 2 CC8.1 and Jira" },
      ]}
    />
  );
}
