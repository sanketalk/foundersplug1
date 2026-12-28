import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Star,
  Plus,
  Quote,
  MessageCircle,
  Phone,
} from 'lucide-react';
import ActionButton from '../components/ActionButton';
import Eyebrow from '../components/Eyebrow';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';
import { CASE_STUDIES, PROCESS_STEPS, TESTIMONIALS } from '../data/caseStudies';
import { SITE } from '../data/site';

export default function HomePage({ onOpenBooking }) {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeStepIdx, setActiveStepIdx] = useState(1); // start on 02 FIND like the reference!
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  const activeCase = CASE_STUDIES[activeCaseIdx];
  const filteredServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeFilter);

  const nextPillar = () =>
    setActivePillarIdx((i) => (i + 1) % SERVICE_CATEGORIES.length);
  const prevPillar = () =>
    setActivePillarIdx(
      (i) => (i - 1 + SERVICE_CATEGORIES.length) % SERVICE_CATEGORIES.length
    );

  const nextStep = () =>
    setActiveStepIdx((i) => (i + 1) % PROCESS_STEPS.length);
  const prevStep = () =>
    setActiveStepIdx(
      (i) => (i - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length
    );

  const nextCase = () =>
    setActiveCaseIdx((i) => (i + 1) % CASE_STUDIES.length);

  return (
    <main className="w-full overflow-x-clip">
      {/* 1. FULL-BLEED EDITORIAL HERO */}
      <section className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#5B9BD5] md:min-h-screen">
        {/* Background Editorial Photography */}
        <img
          src="/images/hero-editorial.jpg"
          alt="Founders Plug — Digital Growth Agency"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Subtle top gradient for crisp navbar contrast & bottom readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />

        {/* Spacer for fixed header */}
        <div className="h-20" />

        {/* Monumental Display Typography flanking the surrealist centerpiece */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12">
          {/* Top micro tags */}
          <div className="mb-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-white/90 sm:text-[11px]">
            <span className="border-l-2 border-lime-plug pl-2">
              Serving Across India
            </span>
            <span className="border-r-2 border-lime-plug pr-2 text-right">
              AI · Web · Marketing · SEO
            </span>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row sm:items-center">
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-[22vw] leading-[0.82] tracking-[-0.03em] text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.18)] sm:text-[14vw] lg:text-[13.5vw]"
            >
              BUILD
            </motion.h1>

            <motion.span
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-[22vw] leading-[0.82] tracking-[-0.03em] text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.18)] sm:text-[14vw] lg:text-[13.5vw]"
            >
              GROWTH
            </motion.span>
          </div>
        </div>

        {/* Bottom Hero Metadata Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 px-5 pb-8 pt-6 sm:flex-row sm:items-end sm:px-8 sm:pb-12 lg:px-12">
          <div className="max-w-xs text-white">
            <p className="text-xs font-medium leading-relaxed text-white/95 drop-shadow sm:text-sm">
              Your complete digital growth partner for websites, AI automation,
              SEO/AEO/GEO, paid ads, and unmistakable brand building.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:pr-14">
            <ActionButton variant="white" onClick={onOpenBooking}>
              Book Free Consultation
            </ActionButton>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL STATEMENT BAND (MATCHING REFERENCE) */}
      <section className="relative border-b border-paper-line bg-paper py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-10"
            >
              <h2 className="font-editorial text-[2.6rem] leading-[0.94] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.6rem]">
                WE WORK WITH FOUNDERS THAT DON&apos;T JUST WANT MORE TRAFFIC.{' '}
                <span className="text-ink-faint">
                  THEY WANT STRONGER RECOGNITION, BETTER CONVERSATIONS, AND
                  MEASURABLE MOMENTUM.
                </span>
              </h2>
            </motion.div>

            <div className="flex items-start lg:col-span-2 lg:justify-end">
              <Eyebrow>About Us</Eyebrow>
            </div>
          </div>

          {/* Bottom Row: Button + Avatar Stack + Big Metric */}
          <div className="mt-12 flex flex-col items-start justify-between gap-8 border-t border-paper-line pt-8 sm:flex-row sm:items-end">
            <div className="flex flex-wrap items-center gap-6">
              <ActionButton to="/about" variant="lime">
                Learn More
              </ActionButton>

              <div className="flex items-center">
                <div className="flex -space-x-2.5">
                  {['RM', 'AD', 'VN'].map((initials, idx) => (
                    <div
                      key={initials}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold ${
                        idx === 1
                          ? 'bg-lime-plug text-ink'
                          : 'bg-ink text-white'
                      }`}
                    >
                      {initials}
                    </div>
                  ))}
                  <button
                    onClick={onOpenBooking}
                    aria-label="Work with Founders Plug"
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-ink text-white transition-colors hover:bg-lime-plug hover:text-ink"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="ml-3 text-[11px] font-medium text-ink-muted">
                  Trusted by founders<br />across India
                </span>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="font-editorial text-6xl leading-none text-ink sm:text-7xl">
                120+
              </p>
              <p className="mt-1.5 text-[11px] font-medium leading-tight text-ink-muted">
                Businesses &amp; Brands<br />Scaled Across India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION ("ONE STRATEGY. MANY WAYS TO MOVE.") */}
      <section id="services" className="border-b border-paper-line bg-paper-soft py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Header Grid matching reference */}
          <div className="grid grid-cols-1 gap-8 border-b border-paper-line pb-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>What We Do</Eyebrow>
            </div>
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-5xl leading-[0.9] text-ink sm:text-6xl lg:text-7xl">
                ONE STRATEGY. MANY WAYS TO MOVE.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted">
                From websites and AI automation to SEO, AEO, GEO, and paid
                acquisition—every capability works together under one roof to
                turn attention into revenue.
              </p>
            </div>
          </div>

          {/* 4-Pillar Editorial Card Carousel matching reference acid-lime framed card */}
          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Active Large Acid-Lime Framed Card */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {SERVICE_CATEGORIES[activePillarIdx].fullBleedImage ? (
                  <motion.div
                    key={SERVICE_CATEGORIES[activePillarIdx].id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="editorial-img-wrap h-full w-full overflow-hidden rounded-card bg-ink shadow-lime"
                  >
                    <img
                      src={SERVICE_CATEGORIES[activePillarIdx].image}
                      alt={SERVICE_CATEGORIES[activePillarIdx].title}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={SERVICE_CATEGORIES[activePillarIdx].id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-full flex-col justify-between rounded-card border-[4px] border-lime-plug bg-lime-plug p-4 shadow-lime"
                  >
                    <div className="editorial-img-wrap aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                      <img
                        src={SERVICE_CATEGORIES[activePillarIdx].image}
                        alt={SERVICE_CATEGORIES[activePillarIdx].title}
                        className="h-full w-full object-cover grayscale contrast-125"
                      />
                    </div>
                    <div className="mt-5 flex items-end justify-between gap-4 px-1 pb-1">
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/70">
                          Pillar {SERVICE_CATEGORIES[activePillarIdx].code} / 04
                        </p>
                        <h3 className="mt-1 font-editorial text-4xl leading-none text-ink">
                          {SERVICE_CATEGORIES[activePillarIdx].title}
                        </h3>
                        <p className="mt-2 max-w-sm text-xs leading-relaxed text-ink/80">
                          {SERVICE_CATEGORIES[activePillarIdx].description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Interactive Pillar Index & Controls */}
            <div className="flex flex-col justify-between lg:col-span-7 lg:pl-6">
              <div className="divide-y divide-paper-line border-y border-paper-line">
                {SERVICE_CATEGORIES.map((cat, idx) => {
                  const isActive = idx === activePillarIdx;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActivePillarIdx(idx)}
                      className={`group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors ${
                        isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isActive ? 'text-lime-deep' : 'text-ink-faint'
                          }`}
                        >
                          {cat.code}
                        </span>
                        <span className="font-editorial text-3xl leading-none sm:text-4xl">
                          {cat.title}
                        </span>
                      </div>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-lime-plug text-ink'
                            : 'border border-paper-line bg-white text-ink-muted group-hover:border-ink group-hover:text-ink'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Included services quick links for active pillar + Arrows */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {SERVICE_CATEGORIES[activePillarIdx].slugs.map((slug) => {
                    const s = SERVICES.find((x) => x.slug === slug);
                    if (!s) return null;
                    return (
                      <Link
                        key={slug}
                        to={`/services/${slug}`}
                        className="inline-flex items-center gap-1 border border-paper-line bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink hover:bg-lime-plug"
                      >
                        {s.shortTitle}
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevPillar}
                    aria-label="Previous capability pillar"
                    className="flex h-10 w-10 items-center justify-center border border-paper-line bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={nextPillar}
                    aria-label="Next capability pillar"
                    className="flex h-10 w-10 items-center justify-center border border-paper-line bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ALL 15 SERVICES INTERACTIVE DIRECTORY */}
          <div className="mt-16 border-t border-paper-line pt-12">
            <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-lime-deep">
                  Complete Capability Index
                </p>
                <h3 className="mt-1 font-editorial text-4xl text-ink sm:text-5xl">
                  All 15 Services We Offer
                </h3>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'All (15)' },
                  ...SERVICE_CATEGORIES.map((c) => ({
                    id: c.id,
                    label: c.shortTitle,
                  })),
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors ${
                      activeFilter === tab.id
                        ? 'bg-ink text-lime-plug'
                        : 'border border-paper-line bg-white text-ink hover:border-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group flex flex-col justify-between border border-paper-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-editorial"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-lime-deep">
                        {service.code}
                      </span>
                      <span className="bg-paper-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                        {service.categoryLabel}
                      </span>
                    </div>
                    <h4 className="mt-4 font-editorial text-3xl leading-[0.95] text-ink group-hover:text-ink">
                      {service.title}
                    </h4>
                    <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-paper-line pt-4">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
                      Explore Service
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center bg-paper-soft text-ink transition-colors group-hover:bg-lime-plug">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. DARK PROCESS SECTION ("WE DON'T START WITH ADS. WE START WITH WHY.") */}
      <section id="process" className="relative overflow-hidden bg-ink py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Header Row matching reference */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-editorial text-5xl leading-[0.88] tracking-[-0.02em] text-white sm:text-7xl lg:text-[5.2rem]">
                WE DON&apos;T START WITH ADS. WE START WITH WHY.
              </h2>
            </div>
            <div className="flex flex-col items-start justify-between gap-5 lg:col-span-4 lg:items-end lg:text-right">
              <Eyebrow dark>Our Approach</Eyebrow>
              <p className="max-w-xs text-xs leading-relaxed text-white/65">
                Every growth engagement begins with understanding your market,
                buyer psychology, and revenue goals—before a single rupee goes
                into campaigns.
              </p>
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-lime-plug transition-opacity hover:opacity-80"
              >
                Book Strategy Call <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive 4-Step Timeline */}
          <div className="mt-16 grid grid-cols-1 items-end gap-8 md:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeStepIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className="group flex flex-col text-left focus:outline-none"
                >
                  <span
                    className={`mb-3 font-editorial text-5xl leading-none transition-colors ${
                      isActive
                        ? 'text-lime-plug'
                        : 'text-white/25 group-hover:text-white/60'
                    }`}
                  >
                    {step.number}
                  </span>

                  <AnimatePresence mode="wait">
                    {isActive ? (
                      <motion.div
                        key={`active-${step.number}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25 }}
                        className="mb-5 w-full overflow-hidden rounded-2xl border border-white/15 bg-white/5"
                      >
                        <div className="aspect-square w-full overflow-hidden">
                          <img
                            src={step.image}
                            alt={step.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-lime-plug">
                            {step.deliverable}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                            {step.description}
                          </p>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="mb-5 hidden h-28 flex-col justify-end border-l border-white/10 pl-4 md:flex">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                          {step.eyebrow}
                        </p>
                      </div>
                    )}
                  </AnimatePresence>

                  <span
                    className={`font-editorial text-2xl tracking-wide transition-colors ${
                      isActive ? 'text-white' : 'text-white/45 group-hover:text-white/80'
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Continuous Acid-Lime Progress Line & Controls */}
          <div className="mt-8 flex items-center gap-4">
            <div className="relative h-[3px] flex-1 bg-white/15">
              <motion.div
                className="absolute left-0 top-0 h-full bg-lime-plug"
                animate={{
                  width: `${((activeStepIdx + 1) / PROCESS_STEPS.length) * 100}%`,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={prevStep}
                aria-label="Previous process step"
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:border-lime-plug hover:bg-lime-plug hover:text-ink"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={nextStep}
                aria-label="Next process step"
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:border-lime-plug hover:bg-lime-plug hover:text-ink"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VIBRANT LIME SWIRL CASE STUDIES BAND ("IDEAS THAT LEFT THE FEED") */}
      <section id="work" className="lime-swirl-bg relative overflow-hidden py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <Eyebrow dark className="border-white/25 bg-black/20">
                Work We Did
              </Eyebrow>
              <h2 className="mt-6 font-editorial text-5xl leading-[0.88] text-white sm:text-6xl lg:text-[4.6rem]">
                IDEAS THAT LEFT THE FEED AND MADE AN IMPACT.
              </h2>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCase.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6"
                >
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    {activeCase.client} — {activeCase.industry}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/95">
                    {activeCase.title}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-6 border-t border-white/25 pt-4">
                    <div>
                      <p className="font-editorial text-4xl text-ink">
                        {activeCase.metric}
                      </p>
                    </div>
                    <div>
                      <p className="font-editorial text-4xl text-white">
                        {activeCase.secondaryMetric}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8">
                <ActionButton to="/work" variant="white">
                  Explore Our Work
                </ActionButton>
              </div>
            </div>

            {/* Right Showcase Card + Selectable Case List */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCase.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="editorial-img-wrap aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-white shadow-2xl"
                >
                  <img
                    src={activeCase.image}
                    alt={activeCase.client}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Case Switcher Tabs */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {CASE_STUDIES.map((cs, idx) => (
                    <button
                      key={cs.id}
                      onClick={() => setActiveCaseIdx(idx)}
                      className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-all ${
                        idx === activeCaseIdx
                          ? 'bg-ink text-lime-plug'
                          : 'bg-black/15 text-white hover:bg-black/30'
                      }`}
                    >
                      0{idx + 1} · {cs.client}
                    </button>
                  ))}
                </div>
                <button
                  onClick={nextCase}
                  aria-label="Next case study"
                  className="flex h-10 w-10 items-center justify-center bg-ink text-white transition-colors hover:bg-white hover:text-ink"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS BAND WITH FAINT WATERMARK ("REVIEWS") */}
      <section className="relative overflow-hidden border-b border-paper-line bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <Eyebrow>Testimonials</Eyebrow>
            <h2 className="mx-auto mt-5 max-w-3xl font-editorial text-5xl leading-[0.9] text-ink sm:text-6xl lg:text-7xl">
              GOOD MARKETING SHOULD MOVE THE NUMBERS.
            </h2>
          </div>

          {/* Faint Giant Watermark */}
          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="pointer-events-none select-none text-center font-editorial text-[22vw] leading-none tracking-[-0.02em] text-lime-soft"
            >
              REVIEWS
            </div>

            {/* Tilted Editorial Cards overlapping watermark */}
            <div className="relative z-10 -mt-12 grid grid-cols-1 gap-5 sm:-mt-20 md:grid-cols-2 lg:grid-cols-4">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className={`flex flex-col justify-between rounded-xl border border-paper-line bg-white p-6 shadow-editorial transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${t.tilt}`}
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-lime-plug">
                          {t.initials}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-ink">{t.name}</p>
                          <p className="text-[10px] text-ink-muted">{t.role}</p>
                        </div>
                      </div>
                      <Quote className="h-4 w-4 text-ink-faint" />
                    </div>
                    <p className="mt-5 text-xs font-medium leading-relaxed text-ink">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-paper-line pt-3">
                    <div className="flex gap-0.5 text-amber-400">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] uppercase text-ink-muted">
                      {t.city}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 text-center">
            <ActionButton variant="dark" icon="up-right" onClick={onOpenBooking}>
              Work With Us
            </ActionButton>
          </div>
        </div>
      </section>

      {/* 7. CONVERSION CTA BAND */}
      <section className="bg-lime-plug py-14 text-ink lg:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70">
              Ready to scale across India?
            </p>
            <h2 className="mt-2 font-editorial text-5xl leading-[0.9] text-ink sm:text-6xl">
              LET&apos;S BUILD YOUR NEXT GROWTH ENGINE.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ActionButton variant="dark" onClick={onOpenBooking}>
              Book Free Call
            </ActionButton>
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 border border-ink bg-transparent px-5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={SITE.phoneHref}
              className="inline-flex h-11 items-center gap-2 border border-ink/30 bg-white/60 px-5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-white"
            >
              <Phone className="h-4 w-4" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
