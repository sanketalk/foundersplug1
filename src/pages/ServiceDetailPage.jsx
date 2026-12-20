import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import ActionButton from '../components/ActionButton';
import { getServiceBySlug, SERVICES } from '../data/services';
import { getWhatsAppLink } from '../data/site';

export default function ServiceDetailPage({ onOpenBooking }) {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState(0);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const sameCat = SERVICES.filter(
    (s) => s.category === service.category && s.slug !== service.slug
  );
  const complementary = SERVICES.filter(
    (s) => s.category !== service.category && s.slug !== service.slug
  );
  const related = [...sameCat, ...complementary].slice(0, 3);

  return (
    <main className="pt-16">
      {/* Split Editorial Hero */}
      <section className="border-b border-paper-line bg-ink text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between px-5 py-16 sm:px-8 lg:col-span-7 lg:px-12 lg:py-24">
            <div>
              <Link
                to="/services"
                className="mb-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60 transition-colors hover:text-lime-plug"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to All 15 Services
              </Link>
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow dark>
                  {service.code} · {service.categoryLabel}
                </Eyebrow>
              </div>
              <h1 className="mt-6 font-editorial text-5xl leading-[0.88] text-white sm:text-6xl lg:text-7xl">
                {service.title}
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                {service.tagline}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ActionButton
                variant="lime"
                onClick={() => onOpenBooking(service.slug)}
              >
                Get Started Now
              </ActionButton>
              <a
                href={getWhatsAppLink(
                  `Hi Founders Plug, I'm interested in ${service.title}. Could we discuss scope and pricing?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-white/25 px-5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-lime-plug hover:text-lime-plug"
              >
                <MessageCircle className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Metric & Visual Card */}
          <div className="relative flex flex-col justify-between bg-lime-plug p-6 text-ink lg:col-span-5 lg:p-10">
            <div className="editorial-img-wrap aspect-[4/3] w-full overflow-hidden rounded-xl bg-white shadow-xl">
              <img
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-6 border-t border-ink/20 pt-5">
              <p className="font-editorial text-6xl leading-none text-ink sm:text-7xl">
                {service.heroMetric}
              </p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink/80">
                {service.heroMetricLabel}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & What We Do */}
      <section className="border-b border-paper-line bg-paper py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <Eyebrow>Overview</Eyebrow>
            <h2 className="mt-4 font-editorial text-4xl leading-[0.95] text-ink sm:text-5xl">
              What we do inside this engagement.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {service.summary}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {service.whatWeDo.map((item, idx) => (
              <div
                key={idx}
                className="border border-paper-line bg-paper-soft p-6"
              >
                <span className="font-mono text-xs font-bold text-lime-deep">
                  0{idx + 1}
                </span>
                <p className="mt-3 text-sm font-medium leading-relaxed text-ink">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Benefits Your Business */}
      <section className="border-b border-paper-line bg-paper-soft py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Business Impact</Eyebrow>
              <h2 className="mt-4 font-editorial text-4xl leading-none text-ink sm:text-5xl">
                HOW THIS BENEFITS YOUR BUSINESS
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {service.benefits.map((b, i) => (
              <div
                key={b.title}
                className="border border-paper-line bg-white p-7"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center bg-lime-plug font-mono text-xs font-bold text-ink">
                  0{i + 1}
                </span>
                <h3 className="mt-5 font-editorial text-3xl text-ink">
                  {b.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process + Deliverables */}
      <section className="border-b border-paper-line bg-ink py-16 text-white lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <Eyebrow dark>How Clients Get Started</Eyebrow>
            <h2 className="mt-4 font-editorial text-4xl leading-[0.9] text-white sm:text-5xl">
              OUR 4-STEP EXECUTION FLOW
            </h2>
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {service.process.map((p) => (
                <div key={p.step} className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline">
                  <span className="font-mono text-xs font-semibold text-lime-plug sm:col-span-2">
                    STEP {p.step}
                  </span>
                  <h3 className="font-editorial text-2xl text-white sm:col-span-4">
                    {p.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-white/70 sm:col-span-6">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-white/15 bg-white/5 p-7 lg:col-span-5 lg:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime-plug">
              Key Deliverables
            </p>
            <h3 className="mt-2 font-editorial text-3xl text-white">
              What You Receive
            </h3>
            <ul className="mt-6 space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-3 text-sm text-white/85">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-lime-plug text-ink">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/15 pt-6">
              <ActionButton
                variant="lime"
                onClick={() => onOpenBooking(service.slug)}
                className="w-full justify-center"
              >
                Book Free Discovery Call
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs?.length > 0 && (
        <section className="border-b border-paper-line bg-paper py-16">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="text-center">
              <Eyebrow>Quick Answers</Eyebrow>
              <h2 className="mt-4 font-editorial text-4xl text-ink sm:text-5xl">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="mt-8 divide-y divide-paper-line border-y border-paper-line">
              {service.faqs.map((faq, idx) => (
                <div key={faq.q}>
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="flex w-full items-center justify-between py-5 text-left"
                  >
                    <span className="text-sm font-bold text-ink">{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-ink-muted transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="pb-5 text-sm leading-relaxed text-ink-muted">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="bg-paper-soft py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-editorial text-4xl text-ink">
              RELATED SERVICES
            </h2>
            <Link
              to="/services"
              className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink underline hover:text-lime-deep"
            >
              View All 15
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/services/${r.slug}`}
                className="group flex flex-col justify-between border border-paper-line bg-white p-6 transition-all hover:border-ink"
              >
                <div>
                  <span className="font-mono text-xs text-lime-deep">{r.code}</span>
                  <h3 className="mt-3 font-editorial text-3xl text-ink">
                    {r.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs text-ink-muted">{r.tagline}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
                  Explore <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
