import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, CheckCircle2, MessageCircle, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICES } from '../data/services';
import { SITE, getWhatsAppLink } from '../data/site';
import { submitBooking } from '../lib/supabase';

const TIME_SLOTS = [
  '10:30 AM IST',
  '12:00 PM IST',
  '02:30 PM IST',
  '04:00 PM IST',
  '06:00 PM IST',
];

function getNextDays(count = 5) {
  const days = [];
  const formatterDay = new Intl.DateTimeFormat('en-IN', { weekday: 'short' });
  const formatterDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' });
  for (let i = 1; i <= count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push({
      id: d.toISOString().split('T')[0],
      day: formatterDay.format(d),
      date: formatterDate.format(d),
    });
  }
  return days;
}

export default function BookingModal({ open, onClose, initialService = '' }) {
  const days = getNextDays(5);
  const [selectedDay, setSelectedDay] = useState(days[0].id);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [service, setService] = useState(initialService || 'website-development');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [business, setBusiness] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const activeDayObj = days.find((d) => d.id === selectedDay) || days[0];
  const activeServiceObj = SERVICES.find((s) => s.slug === service);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      await submitBooking({
        name,
        phone,
        email,
        business,
        serviceSlug: service,
        serviceTitle: activeServiceObj?.title || 'Digital Growth Strategy',
        bookingDate: selectedDay,
        timeSlot: selectedTime,
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err?.message || 'Could not save your booking right now. Please try WhatsApp instead.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    setName('');
    setPhone('');
    setEmail('');
    setBusiness('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-ink/75 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book Your Growth Consultation"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-paper-line bg-ink px-6 py-5 text-white">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-plug">
                  Free 30-Min Strategy Session
                </p>
                <h2 className="mt-1 font-editorial text-3xl tracking-tight">
                  Book Your Growth Consultation
                </h2>
              </div>
              <button
                onClick={resetAndClose}
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-white transition-colors hover:bg-lime-plug hover:text-ink"
                aria-label="Close booking modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-lime-plug text-ink">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-editorial text-4xl text-ink">
                  You&apos;re Booked, {name || 'Founder'}!
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                  We&apos;ve reserved{' '}
                  <strong className="text-ink">
                    {activeDayObj.day}, {activeDayObj.date} at {selectedTime}
                  </strong>{' '}
                  for{' '}
                  <strong className="text-ink">
                    {activeServiceObj?.title || 'Digital Growth Strategy'}
                  </strong>
                  . Our team will reach out on {phone} or {email}.
                </p>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={getWhatsAppLink(
                      `Hi Founders Plug! I just booked a consultation for ${activeDayObj.day}, ${activeDayObj.date} at ${selectedTime}. Name: ${name}, Business: ${business}, Service: ${activeServiceObj?.shortTitle || 'Growth Strategy'}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 bg-lime-plug px-6 text-[11px] font-bold uppercase tracking-[0.14em] text-ink hover:bg-lime-bright"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirm on WhatsApp
                  </a>
                  <button
                    onClick={resetAndClose}
                    className="inline-flex h-11 items-center justify-center border border-paper-line px-6 text-[11px] font-bold uppercase tracking-[0.14em] text-ink hover:bg-paper-soft"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">
                {/* Date Picker */}
                <div>
                  <label className="mb-2.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                    <Calendar className="h-3.5 w-3.5 text-lime-deep" />
                    Select a Day
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {days.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setSelectedDay(d.id)}
                        className={`flex flex-col items-center border py-2.5 text-center transition-colors ${
                          selectedDay === d.id
                            ? 'border-ink bg-lime-plug text-ink'
                            : 'border-paper-line bg-paper-soft text-ink hover:border-ink/40'
                        }`}
                      >
                        <span className="font-mono text-[10px] uppercase opacity-70">
                          {d.day}
                        </span>
                        <span className="mt-0.5 text-xs font-bold">{d.date}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Picker */}
                <div>
                  <label className="mb-2.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                    <Clock className="h-3.5 w-3.5 text-lime-deep" />
                    Select Time Slot
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          selectedTime === slot
                            ? 'border-ink bg-ink text-lime-plug'
                            : 'border-paper-line bg-white text-ink hover:border-ink/40'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Service Select */}
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                    Primary Service Interest
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="h-11 w-full border border-paper-line bg-paper-soft px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.code} — {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Details */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sanket / Aarav"
                      className="h-11 w-full border border-paper-line bg-white px-3.5 text-sm focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="h-11 w-full border border-paper-line bg-white px-3.5 text-sm focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="h-11 w-full border border-paper-line bg-white px-3.5 text-sm focus:border-ink focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                      Business Name
                    </label>
                    <input
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Your Brand / Website"
                      className="h-11 w-full border border-paper-line bg-white px-3.5 text-sm focus:border-ink focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                    {errorMsg}
                  </div>
                )}

                <div className="flex flex-col items-stretch justify-between gap-3 border-t border-paper-line pt-5 sm:flex-row sm:items-center">
                  <p className="text-[11px] text-ink-muted">
                    Prefer instant chat? Call or WhatsApp{' '}
                    <a href={SITE.phoneHref} className="font-semibold text-ink underline">
                      {SITE.phoneDisplay}
                    </a>
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-11 items-center justify-center gap-2 bg-lime-plug px-7 text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-lime-bright disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {submitting ? 'Booking...' : 'Confirm Booking →'}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
