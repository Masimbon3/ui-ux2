// Vercel-compatible contact form handler.
// Sends submissions to info@taiconsultation.co.za via the Resend API.
// Required environment variables (set in Vercel project settings):
//   RESEND_API_KEY  - API key from https://resend.com
//   CONTACT_FROM    - verified sender, e.g. "website@taiconsultation.co.za"

const CONTACT_TO = "info@taiconsultation.co.za";
const SERVICE_AREAS = [
  "Governance Advisory",
  "Agentic Security",
  "Partner Deployment",
  "General",
];

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, organisation, email, message, serviceArea } = req.body || {};

  if (!name || !organisation || !email || !message || !serviceArea) {
    return res.status(400).json({ error: "All fields are required." });
  }
  if (!SERVICE_AREAS.includes(serviceArea)) {
    return res.status(400).json({ error: "Invalid service area." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email address." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Email service is not configured." });
  }

  const escape = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "website@taiconsultation.co.za",
      to: [CONTACT_TO],
      reply_to: email,
      subject: `Website enquiry — ${serviceArea} — ${name}`,
      html: `
        <p><strong>Name:</strong> ${escape(name)}</p>
        <p><strong>Organisation:</strong> ${escape(organisation)}</p>
        <p><strong>Email:</strong> ${escape(email)}</p>
        <p><strong>Service area:</strong> ${escape(serviceArea)}</p>
        <p><strong>Message:</strong></p>
        <p>${escape(message).replace(/\n/g, "<br/>")}</p>
      `,
    }),
  });

  if (!response.ok) {
    return res.status(502).json({ error: "Failed to send message." });
  }

  return res.status(200).json({ ok: true });
}
