import Link from "next/link";
import Layout from "../components/Layout";
import PartnerBadge from "../components/PartnerBadge";

const pillars = [
  {
    title: "AI Governance Advisory",
    body: "Governance frameworks, risk assessments, and regulatory alignment with POPIA, FSCA, SARB, and ISO/IEC 42001 — designed for board-level accountability and audit readiness.",
    href: "/services#governance",
  },
  {
    title: "Agentic AI Security",
    body: "Threat modelling with the MAESTRO seven-layer framework, MITRE ATLAS mapping, and OWASP Agentic Top 10 assessments. Control-plane security for autonomous and agentic systems.",
    href: "/services#agentic",
  },
  {
    title: "Partner-Powered Deployment",
    body: "Procurement, configuration, and governed deployment of AI platforms across Microsoft Azure, AWS, and Anthropic Claude — from strategy through to licensed deployment.",
    href: "/services#deployment",
  },
];

const partners = [
  "Tarsus Distribution",
  "Cloud on Demand",
  "Microsoft Cloud Services",
  "AWS",
  "Anthropic",
];

const trustSignals = [
  "CPN Services Track",
  "Proofpoint AI Certifications",
  "ISO 42001",
  "POPIA Compliance",
];

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-navy-brand text-white">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-brand">
            Tai Consultation (Pty) Ltd
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            AI Governance. Agentic Security. End-to-End Delivery.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-brand">
            A South African consultancy operating at the governance and control plane
            layer — above the execution plane — for financial services and public
            sector institutions deploying AI.
          </p>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-block rounded bg-cyan-brand px-8 py-3 text-base font-semibold text-navy-brand transition-colors hover:bg-white"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>

      {/* Service pillars */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What We Do</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="flex flex-col border-t-2 border-cyan-brand pt-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-brand">{p.body}</p>
              <Link
                href={p.href}
                className="mt-4 text-sm font-semibold text-navy-brand transition-colors hover:text-cyan-brand"
              >
                Learn more →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Partner strip */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-slate-brand">
            Delivery Partners
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            {partners.map((name) => (
              <PartnerBadge key={name} name={name} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust signal row */}
      <section className="bg-navy-brand text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-4 py-10 sm:px-6">
          {trustSignals.map((signal) => (
            <span key={signal} className="text-sm font-semibold tracking-wide">
              <span className="mr-2 text-cyan-brand">{"{"}</span>
              {signal}
              <span className="ml-2 text-cyan-brand">{"}"}</span>
            </span>
          ))}
        </div>
      </section>
    </Layout>
  );
}
