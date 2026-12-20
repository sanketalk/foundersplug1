import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import ActionButton from '../components/ActionButton';
import { SERVICES } from '../data/services';
import { SITE, getWhatsAppLink } from '../data/site';
import { submitContactEnquiry } from '../lib/supabase';

export default function ContactPage({ onOpenBooking }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: SERVICES[0].slug,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const selectedService = SERVICES.find((s) => s.slug === form.service);
      await submitContactEnquiry({
        name: form.name,
        phone: form.phone,
        email: form.email,
        serviceSlug: form.service,
        serviceTitle: selectedService?.title || form.service,
        message: form.message,
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err?.message || 'Could not submit your enquiry right now. Please try WhatsApp instead.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="pt-16">
      <section className="border-b border-paper-line bg-ink py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow dark>Contact Us</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-editorial text-6xl leading-[0.88] sm:text-7xl lg:text-8xl">
            LET&apos;S TALK GROWTH.
          </h1>
          <p className="mt-4 max-w-xl text-sm text-white/70">
            Serving ambitious founders and businesses across India. Call,
            WhatsApp, email, or send your brief below—we respond fast.
          </p>
        </div>
      </section>

      <section className="bg-paper-soft py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          {/* Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={SITE.phoneHref}
              className="flex items-center gap-4 border border-paper-line bg-white p-6 transition-colors hover:border-ink"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-lime-plug text-ink">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Phone Number
                </p>
                <p className="mt-0.5 text-lg font-bold text-ink">
                  {SITE.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border border-paper-line bg-white p-6 transition-colors hover:border-ink"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-lime-plug">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  WhatsApp Direct
                </p>
                <p className="mt-0.5 text-lg font-bold text-ink">
                  {SITE.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={SITE.emailHref}
              className="flex items-center gap-4 border border-paper-line bg-white p-6 transition-colors hover:border-ink"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-paper-soft text-ink">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Email Address
                </p>
                <p className="mt-0.5 text-sm font-bold text-ink sm:text-base">
                  {SITE.email}
                </p>
              </div>
            </a>

            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border border-paper-line bg-white p-6 transition-colors hover:border-ink"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-paper-soft text-ink">
                <Instagram className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Instagram
                </p>
                <p className="mt-0.5 text-base font-bold text-ink">
                  {SITE.instagramHandle}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 border border-paper-line bg-white p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-paper-soft text-ink">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Coverage
                </p>
                <p className="mt-0.5 text-base font-bold text-ink">
                  {SITE.location}
                </p>
              </div>
            </div>

            <div className="bg-lime-plug p-6">
              <h3 className="font-editorial text-3xl text-ink">
                Prefer a Live Slot?
              </h3>
              <p className="mt-1 text-xs text-ink/80">
                Schedule a 30-minute consultation directly on our calendar.
              </p>
              <div className="mt-4">
                <ActionButton variant="dark" onClick={onOpenBooking}>
                  Open Booking Calendar
                </ActionButton>
              </div>
            </div>
          </div>

          {/* Lead Generation Form */}
          <div className="border border-paper-line bg-white p-7 sm:p-10 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center bg-lime-plug text-ink">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-5 font-editorial text-4xl text-ink">
                  Message Received!
                </h2>
                <p className="mt-2 max-w-md text-sm text-ink-muted">
                  Thanks {form.name}! Our growth team will reach out shortly at{' '}
                  <strong className="text-ink">{form.phone}</strong>.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={getWhatsAppLink(
                      `Hi Founders Plug! I submitted an enquiry on your website.\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nMessage: ${form.message}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 bg-lime-plug px-6 text-[11px] font-bold uppercase tracking-[0.14em] text-ink"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Fast-Track on WhatsApp
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="h-11 border border-paper-line px-6 text-[11px] font-bold uppercase tracking-[0.14em] text-ink"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-editorial text-4xl text-ink">
                    SEND YOUR PROJECT BRIEF
                  </h2>
                  <p className="mt-1 text-xs text-ink-muted">
                    Tell us about your business and goals—we&apos;ll reply with concrete ideas.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="h-11 w-full border border-paper-line bg-paper-soft px-3.5 text-sm focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="h-11 w-full border border-paper-line bg-paper-soft px-3.5 text-sm focus:border-ink focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="founder@company.com"
                      className="h-11 w-full border border-paper-line bg-paper-soft px-3.5 text-sm focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                      Service Needed
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="h-11 w-full border border-paper-line bg-paper-soft px-3.5 text-sm focus:border-ink focus:outline-none"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.shortTitle}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                    Tell Us About Your Goals *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your website, current challenges, or what you'd like to grow in the next 90 days..."
                    className="w-full border border-paper-line bg-paper-soft p-3.5 text-sm focus:border-ink focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div className="border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                    {errorMsg}
                  </div>
                )}

                <ActionButton type="submit" variant="lime">
                  {submitting ? 'Sending...' : 'Send Enquiry'}
                </ActionButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
