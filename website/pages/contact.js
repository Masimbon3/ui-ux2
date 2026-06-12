import { useState } from "react";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

const serviceAreas = [
  "Governance Advisory",
  "Agentic Security",
  "Partner Deployment",
  "General",
];

const inputClasses =
  "w-full rounded border border-slate-300 px-3 py-2 text-sm text-navy-brand placeholder-slate-brand focus:border-cyan-brand focus:outline-none";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Layout
      title="Contact"
      description="Contact Tai Consultation — info@taiconsultation.co.za, 064 552 3221."
    >
      <PageHeader
        title="Contact"
        lede="Tell us where your institution stands with AI governance, and we will respond with a clear next step."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <h2 className="text-lg font-semibold">Direct</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-brand">
              <li>
                <span className="block font-semibold text-navy-brand">Email</span>
                <a href="mailto:info@taiconsultation.co.za" className="hover:text-cyan-brand">
                  info@taiconsultation.co.za
                </a>
              </li>
              <li>
                <span className="block font-semibold text-navy-brand">Phone</span>
                <a href="tel:+27645523221" className="hover:text-cyan-brand">
                  064 552 3221
                </a>
              </li>
              <li>
                <span className="block font-semibold text-navy-brand">Website</span>
                taiconsultation.co.za
              </li>
              <li>
                <span className="block font-semibold text-navy-brand">Locations</span>
                Klerksdorp and Pretoria, South Africa
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-2">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-semibold">
                  Name
                </label>
                <input id="name" name="name" type="text" required className={inputClasses} />
              </div>
              <div>
                <label htmlFor="organisation" className="mb-1 block text-sm font-semibold">
                  Organisation
                </label>
                <input id="organisation" name="organisation" type="text" required className={inputClasses} />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-semibold">
                  Email
                </label>
                <input id="email" name="email" type="email" required className={inputClasses} />
              </div>
              <div>
                <label htmlFor="serviceArea" className="mb-1 block text-sm font-semibold">
                  Service Area
                </label>
                <select id="serviceArea" name="serviceArea" required className={inputClasses} defaultValue="">
                  <option value="" disabled>
                    Select a service area
                  </option>
                  {serviceAreas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-semibold">
                Message
              </label>
              <textarea id="message" name="message" rows={6} required className={inputClasses} />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded bg-navy-brand px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-cyan-brand hover:text-navy-brand disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>
            {status === "sent" && (
              <p className="text-sm font-medium text-navy-brand">
                Thank you. Your message has been sent — we will respond shortly.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm font-medium text-navy-brand">
                Something went wrong. Please email us directly at info@taiconsultation.co.za.
              </p>
            )}
          </form>
        </div>
      </section>
    </Layout>
  );
}
