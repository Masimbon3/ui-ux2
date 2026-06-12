import Link from "next/link";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

function Lane({ id, number, title, children }) {
  return (
    <section id={id} className="border-t border-slate-200 py-14 first:border-t-0">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-brand">
            Lane {number}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">{title}</h2>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <Layout
      title="Services"
      description="Three lanes of service: governance and advisory, agentic AI security, and partner-powered deployment."
    >
      <PageHeader
        title="Services"
        lede="Three lanes of work, each with a defined deliverable set. Engagements can run in a single lane or carry through all three — from governance framework to governed, licensed deployment."
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Lane id="governance" number={1} title="Governance and Advisory">
          <p className="text-base leading-relaxed text-slate-brand">
            We design the governance layer your institution needs before, during, and
            after AI deployment: AI governance framework design, risk assessments,
            pre-deployment checklists, an AI System Register, and vendor risk
            templates. All artefacts are built for regulatory alignment with POPIA,
            FSCA, SARB, and ISO/IEC 42001, so that what your board approves is what
            your auditors can verify.
          </p>
          <ul className="mt-6 grid gap-3 text-sm text-navy-brand sm:grid-cols-2">
            {[
              "AI governance framework design",
              "Risk assessments",
              "Pre-deployment checklists",
              "AI System Register",
              "Vendor risk templates",
              "POPIA, FSCA, SARB, ISO/IEC 42001 alignment",
            ].map((item) => (
              <li key={item} className="border-l-2 border-cyan-brand pl-3">
                {item}
              </li>
            ))}
          </ul>
        </Lane>

        <Lane id="agentic" number={2} title="Agentic AI Security">
          <p className="text-base leading-relaxed text-slate-brand">
            Agentic systems introduce risks that conventional application security
            does not cover. We conduct threat modelling using the MAESTRO seven-layer
            framework, map findings to MITRE ATLAS, and run OWASP Agentic Top 10
            assessments. On the architecture side, we design IBAC and OBO token
            architecture so agent authority is bounded and traceable. Ongoing
            assurance covers Shadow AI detection, Drift Score monitoring, and Ghost
            Mandate risk identification.
          </p>
          <ul className="mt-6 grid gap-3 text-sm text-navy-brand sm:grid-cols-2">
            {[
              "MAESTRO seven-layer threat modelling",
              "MITRE ATLAS mapping",
              "OWASP Agentic Top 10 assessments",
              "IBAC and OBO token architecture design",
              "Shadow AI detection",
              "Drift Score monitoring",
              "Ghost Mandate risk identification",
            ].map((item) => (
              <li key={item} className="border-l-2 border-cyan-brand pl-3">
                {item}
              </li>
            ))}
          </ul>
        </Lane>

        <Lane id="deployment" number={3} title="Partner-Powered Deployment">
          <p className="text-base leading-relaxed text-slate-brand">
            Through its partner network, Tai Consultation procures, configures, and
            governs AI solutions across Microsoft Azure (Copilot, Azure AI), AWS
            (Bedrock, SageMaker), and Anthropic Claude (API and enterprise
            deployments). Distribution is supported through Tarsus Distribution and
            Cloud on Demand. This is end-to-end capability, from strategy through to
            licensed deployment and ongoing governance.
          </p>
          <ul className="mt-6 grid gap-3 text-sm text-navy-brand sm:grid-cols-2">
            {[
              "Microsoft Azure — Copilot, Azure AI",
              "AWS — Bedrock, SageMaker",
              "Anthropic Claude — API and enterprise deployments",
              "Distribution via Tarsus Distribution and Cloud on Demand",
            ].map((item) => (
              <li key={item} className="border-l-2 border-cyan-brand pl-3">
                {item}
              </li>
            ))}
          </ul>
        </Lane>
      </div>

      <section className="bg-navy-brand text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="max-w-2xl text-lg">
            Discuss which lane fits your institution&apos;s current position.
          </p>
          <Link
            href="/contact"
            className="rounded bg-cyan-brand px-8 py-3 font-semibold text-navy-brand transition-colors hover:bg-white"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </Layout>
  );
}
