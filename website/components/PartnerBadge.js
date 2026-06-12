export default function PartnerBadge({ name, dark = false }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-4 py-2 text-sm font-semibold tracking-wide ${
        dark
          ? "border-white/20 text-white"
          : "border-slate-300 text-navy-brand"
      }`}
    >
      {name}
    </span>
  );
}
