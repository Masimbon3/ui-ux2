import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

const certifications = [
  "Claude Partner Network, CPN Services Track (Anthropic)",
  "AI Agent Security Specialist (Proofpoint, April 2026)",
  "AI Data Security Specialist (Proofpoint, April 2026)",
  "AI Email Security Specialist (Proofpoint, April 2026)",
  "OCI Multicloud Architect Professional",
  "OCI Generative AI Professional",
  "AWS Bedrock",
  "Cisco Certified Ethical Hacker",
  "Cisco Cyber Threat Management",
  "Securiti AI Security and Governance",
];

const frameworks = [
  "MAESTRO (seven-layer)",
  "MITRE ATLAS",
  "OWASP Agentic Top 10",
  "IBAC",
  "OBO token architecture",
  "Shadow AI",
  "Drift Score",
  "Ghost Mandate",
];

export default function Credentials() {
  return (
    <Layout
      title="Credentials"
      description="Certifications and frameworks in active use at Tai Consultation."
    >
      <PageHeader
        title="Credentials"
        lede="The certifications behind the firm's advice, and the frameworks applied in every security engagement."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight">Certifications</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {certifications.map((cert) => (
            <li
              key={cert}
              className="border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-navy-brand"
            >
              {cert}
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-2xl font-bold tracking-tight">Frameworks in Active Use</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {frameworks.map((fw) => (
            <li
              key={fw}
              className="rounded border border-cyan-brand px-4 py-2 text-sm font-semibold text-navy-brand"
            >
              {fw}
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
