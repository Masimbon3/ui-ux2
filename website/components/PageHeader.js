export default function PageHeader({ title, lede }) {
  return (
    <section className="bg-navy-brand text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {lede && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-brand">{lede}</p>}
      </div>
    </section>
  );
}
