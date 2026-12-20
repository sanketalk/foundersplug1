import React from 'react';
import Eyebrow from '../components/Eyebrow';
import ActionButton from '../components/ActionButton';
import { SITE } from '../data/site';

export default function AboutPage({ onOpenBooking }) {
  return (
    <main className="pt-16">
      <section className="border-b border-paper-line bg-paper py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <Eyebrow>About Founders Plug</Eyebrow>
            <h1 className="mt-6 font-editorial text-6xl leading-[0.88] text-ink sm:text-7xl lg:text-8xl">
              BUILT FOR FOUNDERS WHO CARE ABOUT REAL GROWTH.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted">
              {SITE.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionButton variant="lime" onClick={onOpenBooking}>
                Work With Us
              </ActionButton>
              <ActionButton to="/services" variant="outline">
                Explore 15 Services
              </ActionButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border-[4px] border-lime-plug bg-lime-plug p-3 shadow-lime">
              <img
                src="/images/process-cloud.jpg"
                alt="Founders Plug Philosophy"
                className="aspect-square w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink py-16 text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-8 px-5 sm:px-8 md:grid-cols-4 lg:px-12">
          {SITE.stats.map((s) => (
            <div key={s.label} className="border-l border-white/15 pl-5">
              <p className="font-editorial text-5xl text-lime-plug sm:text-6xl">
                {s.value}
              </p>
              <p className="mt-1.5 text-xs text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="bg-paper-soft py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow>How We Think</Eyebrow>
          <h2 className="mt-4 font-editorial text-5xl text-ink sm:text-6xl">
            NO FLUFF. NO SILOS. FULL OWNERSHIP.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Revenue Over Vanity',
                desc: 'Impressions and likes look nice on slides, but we measure success in qualified leads, booked calls, and closed revenue.',
              },
              {
                num: '02',
                title: 'AI-Native Execution',
                desc: 'We integrate modern AI automation, content pipelines, AEO, and GEO so your business moves faster than slower incumbents.',
              },
              {
                num: '03',
                title: 'Built For India',
                desc: 'From WhatsApp-first buyer journeys to local Google Maps dominance and tier-1/tier-2 ad targeting, we understand how India buys.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="border border-paper-line bg-white p-8"
              >
                <span className="font-mono text-xs font-bold text-lime-deep">
                  {item.num}
                </span>
                <h3 className="mt-4 font-editorial text-3xl text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
