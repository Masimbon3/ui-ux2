import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

const projects = [
  {
    title: "NexaBank AI Governance and Security Platform",
    body: "A 14-domain enterprise architecture covering adversarial ML defence, LLM security, secure MLOps, and POPIA/FSCA/SARB compliance. FastAPI backend with a 14-tab dashboard.",
    tags: ["Enterprise Architecture", "Financial Services", "FastAPI"],
  },
  {
    title: "AI Security Agent Platform",
    body: "Full-stack threat detection across email, network, and cloud storage. Packaged with full technical documentation.",
    tags: ["Threat Detection", "Full-Stack", "Documentation"],
  },
  {
    title: "AI Governance Suite",
    body: "Five-document package covering governance model, risk assessment template, pre-deployment checklist, AI System Register, and vendor risk template.",
    tags: ["Governance Artefacts", "Risk", "Compliance"],
  },
];

export default function Portfolio() {
  return (
    <Layout
      title="Portfolio"
      description="Selected work: governance platforms, agentic security tooling, and governance documentation suites."
    >
      <PageHeader
        title="Portfolio"
        lede="Selected work demonstrating the firm's range — from enterprise governance architecture to packaged governance artefacts."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="flex flex-col border border-slate-200 bg-white p-6 transition-colors hover:border-cyan-brand"
            >
              <h2 className="text-lg font-semibold leading-snug">{p.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-brand">{p.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded border border-slate-300 px-2 py-1 text-xs font-medium text-slate-brand"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
