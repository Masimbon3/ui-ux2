import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import PartnerBadge from "../components/PartnerBadge";

const partners = [
  {
    name: "Tarsus Distribution",
    blurb: "Enables licensed procurement and distribution of enterprise software and cloud services across South Africa.",
  },
  {
    name: "Cloud on Demand",
    blurb: "Provides the cloud distribution channel through which client deployments are provisioned and supported.",
  },
  {
    name: "Microsoft Cloud Services",
    blurb: "Gives clients governed access to Microsoft Azure platforms, including Copilot and Azure AI.",
  },
  {
    name: "AWS",
    blurb: "Supports deployment and configuration of AWS AI services, including Bedrock and SageMaker.",
  },
  {
    name: "Anthropic",
    blurb: "Confirmed Claude Partner Network (CPN) Services Track status enables Claude API and enterprise deployments delivered under formal partner standing.",
  },
];

export default function Partners() {
  return (
    <Layout
      title="Partners"
      description="Tai Consultation's delivery partner network: Tarsus Distribution, Cloud on Demand, Microsoft Cloud Services, AWS, and Anthropic."
    >
      <PageHeader
        title="Partners"
        lede="Tai Consultation delivers through an established partner network, giving clients a single accountable point from strategy through to licensed deployment."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => (
            <article key={p.name} className="border-t-2 border-cyan-brand pt-6">
              <PartnerBadge name={p.name} />
              <p className="mt-4 text-sm leading-relaxed text-slate-brand">{p.blurb}</p>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
