import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import ActionButton from '../components/ActionButton';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';

export default function ServicesPage({ onOpenBooking }) {
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = SERVICES.filter((s) => {
    const matchesCat = activeCat === 'all' || s.category === activeCat;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.tagline.toLowerCase().includes(q) ||
      s.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="border-b border-paper-line bg-ink py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow dark>All 15 Capabilities</Eyebrow>
          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h1 className="max-w-4xl font-editorial text-6xl leading-[0.88] sm:text-7xl lg:text-8xl">
              ONE STRATEGY. FIFTEEN WAYS TO GROW.
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Every service at Founders Plug is engineered to plug into the
              others—creating compounding visibility, higher conversion, and
              measurable ROI across India.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-16 z-30 border-b border-paper-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-col items-stretch justify-between gap-4 px-5 py-4 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: `All (${SERVICES.length})` },
              ...SERVICE_CATEGORIES.map((c) => ({ id: c.id, label: c.shortTitle })),
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCat(tab.id)}
                className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  activeCat === tab.id
                    ? 'bg-ink text-lime-plug'
                    : 'border border-paper-line bg-paper-soft text-ink hover:border-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services..."
              className="h-10 w-full border border-paper-line bg-paper-soft pl-9 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-paper-soft py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {filtered.length === 0 ? (
            <div className="border border-paper-line bg-white p-12 text-center">
              <p className="font-editorial text-3xl text-ink">No services matched "{query}"</p>
              <button
                onClick={() => {
                  setQuery('');
                  setActiveCat('all');
                }}
                className="mt-4 bg-lime-plug px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="group flex flex-col justify-between border border-paper-line bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-ink hover:shadow-editorial"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-lime-deep">
                        {s.code}
                      </span>
                      <span className="bg-paper-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                        {s.categoryLabel}
                      </span>
                    </div>
                    <h2 className="mt-5 font-editorial text-3xl leading-[0.95] text-ink">
                      {s.title}
                    </h2>
                    <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                      {s.tagline}
                    </p>
                    <div className="mt-5 flex items-baseline gap-2 border-t border-paper-line pt-4">
                      <span className="font-editorial text-3xl text-ink">
                        {s.heroMetric}
                      </span>
                      <span className="text-[11px] text-ink-muted">
                        {s.heroMetricLabel}
                      </span>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                      View Details
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center bg-paper-soft text-ink transition-colors group-hover:bg-lime-plug">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-ink bg-lime-plug p-8 sm:flex-row sm:items-center sm:p-12">
            <div>
              <h3 className="font-editorial text-4xl leading-none text-ink sm:text-5xl">
                NOT SURE WHERE TO START?
              </h3>
              <p className="mt-2 text-sm text-ink/80">
                Book a free 30-minute strategy call and we&apos;ll map the highest-ROI plan for your business.
              </p>
            </div>
            <ActionButton variant="dark" onClick={onOpenBooking}>
              Book Free Call
            </ActionButton>
          </div>
        </div>
      </section>
    </main>
  );
}
