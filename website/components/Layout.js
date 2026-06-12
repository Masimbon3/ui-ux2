import Head from "next/head";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ title, description, children }) {
  const pageTitle = title
    ? `${title} | Tai Consultation`
    : "Tai Consultation | AI Governance. Agentic Security. End-to-End Delivery.";
  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content={
            description ||
            "Tai Consultation (Pty) Ltd is a South African AI governance and cybersecurity consultancy serving financial services and public sector clients."
          }
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo.png" />
      </Head>
      <div className="flex min-h-screen flex-col bg-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </>
  );
}
