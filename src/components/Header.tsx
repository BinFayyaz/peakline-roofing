import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { PeaklineLogo } from './BrandMark';
import { LICENSE, PHONE_DISPLAY, PHONE_HREF } from '../data/siteData';

const SERVICE_LINKS = [
  { label: 'Roof Replacement', href: '#services' },
  { label: 'Hail & Storm Damage', href: '#hail' },
  { label: 'Roof Repair', href: '#services' },
  { label: 'Instant Estimate', href: '#estimate' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Top Utility Strip */}
      <div className="bg-ink-deep text-[#9FAABA] text-[13.5px] relative z-50">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto flex flex-wrap justify-between items-center gap-x-6 gap-y-1 py-2">
          <div className="truncate">
            <strong className="text-white font-semibold">Free hail inspections</strong>{' '}
            <span aria-hidden="true">·</span> same-week visits across the Denver metro
          </div>
          <div className="hidden md:block whitespace-nowrap shrink-0">
            {LICENSE} <span aria-hidden="true">·</span> Licensed, bonded &amp; insured
          </div>
        </div>
      </div>

      {/* Floating Glass Header Bar */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'top-3' : 'top-[48px] md:top-[46px]'
        }`}
      >
        <div
          className={`w-[min(1260px,100%-24px)] sm:w-[min(1260px,100%-32px)] mx-auto flex items-center justify-between gap-6 h-[68px] md:h-[72px] pl-5 pr-3 md:pl-7 md:pr-3.5 rounded-full border transition-all duration-300 ${
            scrolled
              ? 'bg-ink-deep/95 border-white/15 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md'
              : 'bg-ink/60 border-white/20 backdrop-blur-md'
          }`}
        >
          {/* Logo */}
          <a href="#top" aria-label="Peakline Roofing Home" className="shrink-0 focus-visible:outline-2 focus-visible:outline-amber-brand rounded">
            <PeaklineLogo compact />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-[15.5px] font-medium text-white">
            <a
              href="#top"
              className="text-amber-brand hover:text-amber-brand transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Home
            </a>

            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <a
                href="#services"
                onFocus={() => setDropdownOpen(true)}
                className="inline-flex items-center gap-1 hover:text-amber-brand transition-colors whitespace-nowrap shrink-0 py-2"
              >
                Services
                <ChevronDown className="w-4 h-4 opacity-80" />
              </a>

              <div
                className={`absolute left-0 top-full pt-2 w-60 transition-all duration-200 ${
                  dropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2 pointer-events-none'
                }`}
              >
                <div className="bg-white rounded-xl p-2 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)] border border-hairline">
                  {SERVICE_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className="block px-3.5 py-2.5 rounded-lg text-[15px] font-semibold text-ink hover:bg-cream transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="#projects"
              className="hover:text-amber-brand transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Projects
            </a>
            <a
              href="#about"
              className="hover:text-amber-brand transition-colors whitespace-nowrap shrink-0 py-2"
            >
              About
            </a>
            <a
              href="#reviews"
              className="hover:text-amber-brand transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Reviews
            </a>
            <a
              href="#quote"
              className="hover:text-amber-brand transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Contact Us
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 md:gap-5 shrink-0">
            <a
              href={PHONE_HREF}
              className="hidden sm:inline-flex items-center gap-2 text-white font-semibold text-[15px] hover:text-amber-brand transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-[17px] h-[17px] text-amber-brand" />
              <span>{PHONE_DISPLAY}</span>
            </a>

            <a
              href="#quote"
              className="hidden sm:inline-flex items-center justify-center bg-amber-brand hover:bg-amber-hover text-ink font-semibold text-[14.5px] px-5 py-2.5 rounded-full shadow-[0_10px_24px_-10px_rgba(245,165,36,0.9)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              Free Estimate
            </a>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-11 h-11 rounded-full border border-white/30 text-white grid place-items-center hover:border-amber-brand hover:text-amber-brand transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[90] bg-ink-deep flex flex-col p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="flex items-center justify-between mb-6">
            <PeaklineLogo compact />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="w-11 h-11 rounded-full border border-[#2B3D57] text-white grid place-items-center hover:border-amber-brand cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col">
            {[
              { label: 'Home', href: '#top', active: true },
              { label: 'Services', href: '#services' },
              { label: 'Hail & Storm Damage', href: '#hail' },
              { label: 'How It Works', href: '#process' },
              { label: 'Projects', href: '#projects' },
              { label: 'Instant Estimate', href: '#estimate' },
              { label: 'Reviews', href: '#reviews' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Contact Us', href: '#quote' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`font-display text-[26px] font-semibold uppercase py-3 border-b border-[#1D2E46] transition-colors ${
                  item.active ? 'text-amber-brand' : 'text-white hover:text-amber-brand'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#quote"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[16px] py-4 rounded-md"
            >
              Get a Free Estimate
            </a>
            <a
              href={PHONE_HREF}
              className="w-full inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold py-3.5 rounded-md tabular-nums"
            >
              <Phone className="w-4 h-4 text-amber-brand" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
