import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Instagram, Mail, Phone, MessageCircle } from 'lucide-react';
import { SITE } from '../data/site';
import { subscribeNewsletter } from '../lib/supabase';

export default function Footer({ onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setErrorMsg('');
    setSubmitting(true);
    try {
      const result = await subscribeNewsletter(email, 'footer');
      setStatusNote(
        result.alreadySubscribed
          ? "You're already subscribed to Growth Dispatch!"
          : 'Subscribed! Watch your inbox for weekly growth playbooks.'
      );
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      setErrorMsg(err?.message || 'Could not subscribe right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      {/* Top 3 Columns matching reference */}
      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid grid-cols-2 gap-10 border-b border-white/10 pb-14 md:grid-cols-3">
          {/* Column 1 */}
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
              [ Company ]
            </p>
            <ul className="space-y-2.5 font-editorial text-2xl tracking-wide text-white sm:text-3xl">
              <li>
                <Link to="/" className="transition-colors hover:text-lime-plug">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-lime-plug">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/work" className="transition-colors hover:text-lime-plug">
                  Case Studies
                </Link>
              </li>
              <li>
                <button
                  onClick={onOpenBooking}
                  className="uppercase transition-colors hover:text-lime-plug"
                >
                  Book a Call
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
              [ Services ]
            </p>
            <ul className="space-y-2.5 font-editorial text-2xl tracking-wide text-white sm:text-3xl">
              <li>
                <Link
                  to="/services/website-development"
                  className="transition-colors hover:text-lime-plug"
                >
                  Web &amp; AI Systems
                </Link>
              </li>
              <li>
                <Link
                  to="/services/seo"
                  className="transition-colors hover:text-lime-plug"
                >
                  SEO, AEO &amp; GEO
                </Link>
              </li>
              <li>
                <Link
                  to="/services/meta-ads"
                  className="transition-colors hover:text-lime-plug"
                >
                  Performance Ads
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-lime-plug transition-opacity hover:opacity-80"
                >
                  View All 15 →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-span-2 md:col-span-1">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
              [ Connect ]
            </p>
            <ul className="space-y-2.5 font-editorial text-2xl tracking-wide text-white sm:text-3xl">
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-lime-plug"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-lime-plug"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={SITE.phoneHref}
                  className="transition-colors hover:text-lime-plug"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE.emailHref}
                  className="text-xl normal-case font-sans font-medium tracking-normal text-white/75 transition-colors hover:text-lime-plug sm:text-base"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Watermark + Centered Newsletter Card */}
        <div className="relative py-16 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none text-center font-editorial text-[16vw] leading-none tracking-[-0.03em] text-white/[0.045]"
          >
            FOUNDERS PLUG
          </div>

          {/* Centered Newsletter Prompt overlapping watermark */}
          <div className="relative -mt-12 flex flex-col items-center text-center sm:-mt-20">
            <div className="mb-4 h-16 w-16 overflow-hidden rounded-lg border border-white/15 shadow-2xl">
              <img
                src="/images/hero-editorial.jpg"
                alt="Founders Plug Growth Dispatch"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
              Join Our
            </p>
            <h3 className="mt-1 font-editorial text-3xl text-white sm:text-4xl">
              Growth Dispatch
            </h3>

            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 border border-lime-plug/40 bg-lime-plug/10 px-4 py-2.5 text-xs font-medium text-lime-plug">
                <Check className="h-4 w-4" />
                {statusNote}
              </div>
            ) : (
              <div className="mt-4 w-full max-w-sm">
                <form
                  onSubmit={handleSubscribe}
                  className="flex w-full items-stretch gap-1"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="h-10 flex-1 border border-white/15 bg-white/10 px-3.5 text-xs text-white placeholder:text-white/40 focus:border-lime-plug focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="h-10 bg-lime-plug px-5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-lime-bright disabled:opacity-60"
                  >
                    {submitting ? '...' : 'Submit'}
                  </button>
                </form>
                {errorMsg && (
                  <p className="mt-2 text-[11px] text-red-400">{errorMsg}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-white/45 sm:flex-row sm:pr-14">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>{SITE.location}</span>
            <span className="hidden sm:inline">•</span>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              {SITE.instagramHandle}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href={SITE.phoneHref} aria-label="Call" className="hover:text-lime-plug"><Phone className="h-3.5 w-3.5" /></a>
            <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-lime-plug"><MessageCircle className="h-3.5 w-3.5" /></a>
            <a href={SITE.emailHref} aria-label="Email" className="hover:text-lime-plug"><Mail className="h-3.5 w-3.5" /></a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-lime-plug"><Instagram className="h-3.5 w-3.5" /></a>
          </div>
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
