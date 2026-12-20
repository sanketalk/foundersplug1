import React from 'react';
import Eyebrow from '../components/Eyebrow';
import ActionButton from '../components/ActionButton';
import { CASE_STUDIES } from '../data/caseStudies';

export default function WorkPage({ onOpenBooking }) {
  return (
    <main className="pt-16">
      <section className="lime-swirl-bg py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow dark className="border-white/25 bg-black/20">
            Case Studies
          </Eyebrow>
          <h1 className="mt-6 max-w-4xl font-editorial text-6xl leading-[0.88] text-white sm:text-7xl lg:text-8xl">
            PROOF OVER PROMISES. REAL NUMBERS.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/95">
            Sample growth engagements illustrating how Founders Plug combines
            websites, AI automation, SEO/AEO/GEO, and performance ads to scale
            Indian businesses.
          </p>
        </div>
      </section>

      <section className="bg-paper-soft py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] space-y-10 px-5 sm:px-8 lg:px-12">
          {CASE_STUDIES.map((cs, idx) => (
            <article
              key={cs.id}
              className="grid grid-cols-1 overflow-hidden border border-paper-line bg-white lg:grid-cols-12"
            >
              <div
                className={`editorial-img-wrap aspect-[4/3] w-full overflow-hidden lg:col-span-5 lg:aspect-auto ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={cs.image}
                  alt={cs.client}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {cs.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-lime-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                    {cs.client} · {cs.industry}
                  </p>
                  <h2 className="mt-2 font-editorial text-4xl leading-[0.95] text-ink sm:text-5xl">
                    {cs.title}
                  </h2>

                  <div className="mt-6 grid grid-cols-1 gap-5 border-t border-paper-line pt-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                        The Challenge
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink">
                        {cs.challenge}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                        Our Solution
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink">
                        {cs.solution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-paper-line pt-6">
                  {cs.results.map((r) => (
                    <div key={r.label}>
                      <p className="font-editorial text-3xl text-ink sm:text-4xl">
                        {r.value}
                      </p>
                      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                        {r.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}

          <div className="flex flex-col items-start justify-between gap-6 bg-ink p-8 text-white sm:flex-row sm:items-center sm:p-12">
            <div>
              <h3 className="font-editorial text-4xl leading-none sm:text-5xl">
                WANT TO BE OUR NEXT CASE STUDY?
              </h3>
              <p className="mt-2 text-sm text-white/70">
                Let&apos;s audit your current presence and build your growth roadmap.
              </p>
            </div>
            <ActionButton variant="lime" onClick={onOpenBooking}>
              Book Strategy Call
            </ActionButton>
          </div>
        </div>
      </section>
    </main>
  );
}
