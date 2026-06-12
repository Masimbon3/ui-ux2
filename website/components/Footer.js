import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-brand text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Tai Consultation logo" className="h-8 w-auto" />
            <span className="font-semibold">Tai Consultation (Pty) Ltd</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-brand">
            AI governance and cybersecurity consultancy operating at the governance
            and control plane layer. Klerksdorp and Pretoria, South Africa.
          </p>
          <p className="mt-3 text-sm text-slate-brand">
            Reg. 2023/658969/07 · CSD MAAA1523218
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-brand">Navigate</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/about", "About"],
              ["/services", "Services"],
              ["/portfolio", "Portfolio"],
              ["/credentials", "Credentials"],
              ["/partners", "Partners"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-slate-brand transition-colors hover:text-cyan-brand">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-brand">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-brand">
            <li>
              <a href="mailto:info@taiconsultation.co.za" className="transition-colors hover:text-cyan-brand">
                info@taiconsultation.co.za
              </a>
            </li>
            <li>
              <a href="tel:+27645523221" className="transition-colors hover:text-cyan-brand">
                064 552 3221
              </a>
            </li>
            <li>taiconsultation.co.za</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-brand sm:px-6">
          © {new Date().getFullYear()} Tai Consultation (Pty) Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
