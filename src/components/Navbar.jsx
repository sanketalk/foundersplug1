import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';
import { SITE } from '../data/site';

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  const solidHeader = scrolled || !isHome || mobileOpen || servicesOpen;

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          solidHeader
            ? 'border-b border-paper-line bg-white/95 text-ink backdrop-blur-md'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.14em]"
          >
            <span
              className={`flex h-6 w-6 items-center justify-center transition-colors ${
                solidHeader ? 'bg-ink text-lime-plug' : 'bg-white text-ink'
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
              </svg>
            </span>
            <span className="font-editorial text-xl tracking-[0.04em]">
              Founders Plug
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                to="/services"
                className="flex items-center gap-1 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>
            </div>
            <Link
              to="/work"
              className="py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
            >
              Work
            </Link>
            <Link
              to="/#process"
              className="py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
            >
              Process
            </Link>
            <Link
              to="/about"
              className="py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-70"
            >
              Contact
            </Link>
          </nav>

          {/* Right CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={onOpenBooking}
              className={`px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-all duration-200 ${
                solidHeader
                  ? 'bg-ink text-white hover:bg-lime-plug hover:text-ink'
                  : 'bg-white text-ink hover:bg-lime-plug'
              }`}
            >
              Book a Call
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Desktop Mega Menu for all 15 Services */}
        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              className="hidden border-t border-paper-line bg-white text-ink shadow-editorial md:block"
            >
              <div className="mx-auto max-w-[1440px] px-8 py-8 lg:px-12">
                <div className="mb-5 flex items-center justify-between border-b border-paper-line pb-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                    15 Integrated Digital Growth Services
                  </span>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink hover:text-lime-deep"
                  >
                    Explore All Services <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-4 gap-8">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const items = SERVICES.filter((s) => s.category === cat.id);
                    return (
                      <div key={cat.id}>
                        <div className="mb-3 flex items-center gap-2">
                          <span className="font-mono text-[10px] font-semibold text-lime-deep">
                            {cat.code}
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
                            {cat.shortTitle}
                          </span>
                        </div>
                        <ul className="space-y-2">
                          {items.map((service) => (
                            <li key={service.slug}>
                              <Link
                                to={`/services/${service.slug}`}
                                className="group flex items-center justify-between text-xs text-ink-muted transition-colors hover:text-ink"
                              >
                                <span className="truncate">{service.shortTitle}</span>
                                <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink px-6 pb-10 pt-24 text-white md:hidden"
          >
            <nav className="flex flex-col divide-y divide-white/10">
              {[
                { label: 'Home', to: '/' },
                { label: 'All 15 Services', to: '/services' },
                { label: 'Case Studies', to: '/work' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-4 font-editorial text-4xl tracking-tight text-white hover:text-lime-plug"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-8 space-y-3">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="flex h-12 w-full items-center justify-center bg-lime-plug text-xs font-bold uppercase tracking-[0.14em] text-ink"
              >
                Book Free Consultation
              </button>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-full items-center justify-center border border-white/25 text-xs font-bold uppercase tracking-[0.14em] text-white"
              >
                WhatsApp · {SITE.phoneDisplay}
              </a>
            </div>
            <div className="mt-8 text-xs text-white/60">
              <p>{SITE.email}</p>
              <p className="mt-1">{SITE.instagramHandle} · {SITE.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
