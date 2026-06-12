import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

export default function About() {
  return (
    <Layout
      title="About"
      description="Tai Consultation (Pty) Ltd — founder background, firm registration, and Claude Partner Network status."
    >
      <PageHeader
        title="About the Firm"
        lede="A boutique AI governance and cybersecurity consultancy operating at the governance and control plane layer, serving financial services and public sector clients in South Africa."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight">Founder</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-brand">
              <strong className="text-navy-brand">Simphiwe Makama, Founder and CEO</strong>, brings
              approximately 14 years of self-directed technology experience across AI
              governance framework design, cloud platforms (Azure, AWS, OCI),
              cybersecurity architecture, and South African regulatory compliance.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-brand">
              That experience shapes how the firm works: governance artefacts that
              stand up to audit, security architecture grounded in recognised threat
              frameworks, and deployment guidance that accounts for POPIA, FSCA, and
              SARB obligations from the outset rather than as an afterthought.
            </p>

            <h2 className="mt-12 text-2xl font-bold tracking-tight">The Firm</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-brand">
              Tai Consultation (Pty) Ltd was registered in March 2023. The firm holds
              confirmed Claude Partner Network (CPN) Services Track status with
              Anthropic, and delivers engagements from Klerksdorp and Pretoria,
              South Africa.
            </p>
          </div>

          <aside className="h-fit border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-brand">
              Firm Details
            </h3>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-navy-brand">Registered</dt>
                <dd className="text-slate-brand">March 2023</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-brand">Registration Number</dt>
                <dd className="text-slate-brand">2023/658969/07</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-brand">CSD</dt>
                <dd className="text-slate-brand">MAAA1523218</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-brand">Partner Status</dt>
                <dd className="text-slate-brand">
                  Claude Partner Network (CPN) Services Track — confirmed
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-brand">Locations</dt>
                <dd className="text-slate-brand">Klerksdorp and Pretoria, South Africa</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
