import { Link } from 'react-router-dom';

export default function TypographyPreviewPage() {
  return (
    <main className="mx-auto w-full max-w-[1280px] px-4 pb-20 pt-12 md:px-6">
      <div className="mb-10 flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--silver)]">Design review</p>
          <h1 className="mt-3 font-serif text-4xl uppercase tracking-[-0.05em] text-white md:text-6xl">Typography preview</h1>
        </div>
        <Link to="/" className="inline-flex items-center border border-white/10 bg-white/5 px-4 py-3 text-[10px] uppercase tracking-[0.2em] text-white">Back home</Link>
      </div>

      <section className="grid gap-6 border border-white/10 bg-[var(--card)] p-6 md:grid-cols-2 md:p-8">
        <div className="space-y-4 border border-white/10 p-5">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--silver)]">Display serif</p>
          <h2 className="font-serif text-4xl uppercase leading-none tracking-[-0.05em] text-white md:text-6xl">The Dwarica Group</h2>
          <p className="text-base leading-8 text-white/75">A premium contemporary voice grounded in institutional clarity, market authority, and measured conviction.</p>
        </div>

        <div className="space-y-4 border border-white/10 p-5">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--silver)]">Body sans</p>
          <p className="font-sans text-xl leading-8 text-white">The body type should read with clarity, rhythm, and composure across premium editorial layouts, private portal surfaces, and operational forms.</p>
          <p className="font-sans text-base leading-8 text-white/70">This pass keeps the tone elevated and legible without drifting into the overly decorative or casual.</p>
        </div>
      </section>

      <section className="mt-8 grid gap-6 border border-white/10 bg-[var(--card)] p-6 md:p-8">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--silver)]">Type scale</p>
        </div>
        <div className="space-y-3">
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-white/60">Section kicker</h3>
          <h4 className="text-2xl font-semibold uppercase tracking-[0.12em] text-white md:text-4xl">Section title</h4>
          <p className="max-w-[70ch] text-base leading-8 text-white/70">This preview intentionally keeps the wider site background quiet and spacious so the typography feels architectural, balanced, and high-trust rather than flamboyant.</p>
        </div>
      </section>
    </main>
  );
}
