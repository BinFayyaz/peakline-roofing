import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, ChevronDown, Phone } from 'lucide-react';
import { PeaklineLogo } from './BrandMark';
import { EMAIL, FAQS, IMAGES, LICENSE, PHONE_DISPLAY, PHONE_HREF } from '../data/siteData';

const NEED_OPTIONS = [
  'Roof replacement',
  'Roof repair or leak',
  'Storm or hail damage',
  'Free roof inspection',
  'Gutters, skylights or other',
];

const ROOF_OPTIONS = ['Asphalt shingle', 'Tile', 'Metal', 'Flat / low slope', 'Not sure'];

const TIMELINE_OPTIONS = ['As soon as possible', 'Within a month', 'In 1–3 months', 'Just planning'];

export function QuoteFaqFooter() {
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Quote Form state
  const [need, setNeed] = useState(NEED_OPTIONS[0]);
  const [roofType, setRoofType] = useState(ROOF_OPTIONS[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleQuoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setFormError('Please enter your full name and phone number.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <>
      {/* Quote Request Section */}
      <section id="quote" className="py-20 lg:py-[100px] bg-cream">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-start">
          {/* Left Form Column */}
          <div>
            <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-text eyebrow-line">
              Request a quote
            </span>
            <h2 className="mt-4 mb-4 text-[clamp(34px,4.4vw,56px)]">
              Tell us about <em className="not-italic text-amber-text">your roof</em>
            </h2>
            <p className="text-[17.5px] text-muted-txt max-w-[600px] mb-8">
              The more detail you give us, the more accurate the estimate will be. Photos of the
              problem area are especially helpful — we will ask for them by text.
            </p>

            <div className="bg-white border border-hairline rounded-[16px] p-6 sm:p-8 shadow-[0_24px_50px_-36px_rgba(19,36,58,0.45)]">
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-amber-brand text-ink grid place-items-center mx-auto mb-5">
                    <Check className="w-8 h-8" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-[30px] text-ink mb-2">Request received</h3>
                  <p className="text-[16.5px] text-muted-txt max-w-[440px] mx-auto mb-6">
                    Thanks, <strong className="text-ink">{fullName}</strong>. A Denver project
                    manager will reach out at <strong className="text-ink tabular-nums">{phone}</strong> to
                    schedule your free 21-point roof inspection for {need.toLowerCase()}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setPhone('');
                      setEmail('');
                      setAddress('');
                      setNotes('');
                    }}
                    className="border-2 border-ink text-ink hover:bg-ink hover:text-white font-display font-semibold uppercase tracking-[0.1em] text-[14px] px-6 py-3 rounded-[6px] transition-colors cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} noValidate className="space-y-6">
                  {/* What do you need? */}
                  <div>
                    <label className="block font-bold text-[15px] text-ink mb-2.5">
                      What do you need? <span className="text-amber-text">*</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {NEED_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setNeed(opt)}
                          className={`px-4 py-2 rounded-[8px] text-[14px] font-semibold border transition-colors cursor-pointer ${
                            need === opt
                              ? 'bg-ink text-white border-ink'
                              : 'bg-cream/50 text-ink border-hairline hover:border-amber-brand'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Your roof today */}
                  <div>
                    <label className="block font-bold text-[15px] text-ink mb-2.5">
                      Your roof today <span className="text-amber-text">*</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ROOF_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setRoofType(opt)}
                          className={`px-4 py-2 rounded-[8px] text-[14px] font-semibold border transition-colors cursor-pointer ${
                            roofType === opt
                              ? 'bg-ink text-white border-ink'
                              : 'bg-cream/50 text-ink border-hairline hover:border-amber-brand'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="block font-bold text-[15px] text-ink mb-2.5">
                      When would you like it done?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TIMELINE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setTimeline(opt)}
                          className={`px-4 py-2 rounded-[8px] text-[14px] font-semibold border transition-colors cursor-pointer ${
                            timeline === opt
                              ? 'bg-amber-soft text-ink border-amber-brand'
                              : 'bg-cream/50 text-ink border-hairline hover:border-amber-brand'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="q-name" className="block text-[14px] font-semibold text-ink mb-1.5">
                        Full name <span className="text-amber-text">*</span>
                      </label>
                      <input
                        id="q-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-[8px] border border-hairline bg-white text-ink focus:outline-none focus:border-amber-brand"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-phone" className="block text-[14px] font-semibold text-ink mb-1.5">
                        Phone <span className="text-amber-text">*</span>
                      </label>
                      <input
                        id="q-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-[8px] border border-hairline bg-white text-ink focus:outline-none focus:border-amber-brand"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="q-email" className="block text-[14px] font-semibold text-ink mb-1.5">
                        Email
                      </label>
                      <input
                        id="q-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-[8px] border border-hairline bg-white text-ink focus:outline-none focus:border-amber-brand"
                      />
                    </div>
                    <div>
                      <label htmlFor="q-addr" className="block text-[14px] font-semibold text-ink mb-1.5">
                        Property address or ZIP code
                      </label>
                      <input
                        id="q-addr"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-4 py-3 rounded-[8px] border border-hairline bg-white text-ink focus:outline-none focus:border-amber-brand"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="q-notes" className="block text-[14px] font-semibold text-ink mb-1.5">
                      Anything we should know? (optional)
                    </label>
                    <textarea
                      id="q-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] border border-hairline bg-white text-ink focus:outline-none focus:border-amber-brand resize-y"
                    />
                  </div>

                  {formError && (
                    <p className="text-[14px] font-semibold text-red-700" role="alert">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15.5px] px-8 py-4 rounded-[6px] shadow-[0_14px_30px_-12px_rgba(245,165,36,0.85)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  >
                    Send my request
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Emergency Sidebar */}
          <div className="space-y-6 lg:mt-16">
            <div className="bg-ink-deep text-white rounded-[16px] p-8 shadow-[0_28px_56px_-30px_rgba(13,24,40,0.65)]">
              <h3 className="text-white text-[26px] mb-3">
                For emergencies, call us directly
              </h3>
              <p className="text-[#C4CDD8] text-[16px] leading-[1.6] mb-6">
                If a storm has opened your roof or water is reaching the ceiling, skip the form.
                Our emergency crew tarps active leaks the same day — evenings and weekends
                included.
              </p>
              <a
                href={PHONE_HREF}
                className="flex items-center gap-2.5 font-display font-bold text-[30px] text-amber-brand hover:text-white transition-colors tabular-nums mb-5"
              >
                <Phone className="w-6 h-6" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={PHONE_HREF}
                className="w-full inline-flex items-center justify-center bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15px] py-3.5 rounded-[6px] transition-colors"
              >
                Call now
              </a>
              <p className="text-[13px] text-[#9FAABA] mt-5 border-t border-white/15 pt-4">
                {LICENSE} · Licensed, bonded &amp; insured · Free estimates, no obligation
              </p>
            </div>

            <div className="rounded-[16px] overflow-hidden border border-hairline shadow-md">
              <img
                src={IMAGES.crew}
                alt="Peakline Roofing crew working on a residential roof in Denver"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 lg:py-[100px] bg-white">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
          <div>
            <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-text eyebrow-line">
              FAQ
            </span>
            <h2 className="mt-4 mb-4 text-[clamp(34px,4.2vw,54px)]">
              Questions <em className="not-italic text-amber-text">we hear every day</em>
            </h2>
            <p className="text-[17.5px] text-muted-txt mb-7 max-w-[420px]">
              What to expect from the inspection, the estimate, the install and the paperwork.
            </p>
            <div className="inline-flex items-center gap-3.5 bg-cream border border-hairline rounded-[12px] px-5 py-4">
              <span className="w-11 h-11 rounded-full bg-ink text-amber-brand grid place-items-center shrink-0">
                <Phone className="w-5 h-5" />
              </span>
              <div>
                <div className="text-[13px] text-muted-txt font-semibold">
                  Still have a question?
                </div>
                <a
                  href={PHONE_HREF}
                  className="font-display font-bold text-[22px] text-ink hover:text-amber-text transition-colors tabular-nums"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-hairline">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-hairline">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display font-bold uppercase text-[20px] sm:text-[22px] text-ink group-hover:text-amber-text transition-colors leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-amber-text shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-[16.5px] leading-[1.6] text-muted-txt max-w-[65ch]">
                      {item.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Full-Bleed Dark CTA Banner */}
      <section className="relative isolate py-24 lg:py-28 text-white overflow-hidden bg-ink-deep">
        <img
          src={IMAGES.hero}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover -z-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,24,40,0.94) 0%, rgba(13,24,40,0.82) 55%, rgba(13,24,40,0.6) 100%)',
          }}
        />
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto flex flex-wrap justify-between items-center gap-8">
          <div className="max-w-[660px]">
            <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-brand eyebrow-line">
              Free estimates for every roof
            </span>
            <h2 className="mt-4 mb-4 text-white text-[clamp(36px,4.8vw,64px)]">
              Request a quote <em className="not-italic text-amber-brand">for your home</em>
            </h2>
            <p className="text-[18.5px] text-[#D6DDE6] leading-[1.6]">
              Send us the address and what you are seeing. A project manager walks the roof,
              photographs everything and sends a written estimate within 48 hours.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-4">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2.5 font-display font-bold text-[30px] text-amber-brand hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-6 h-6" />
              {PHONE_DISPLAY}
            </a>
            <div className="flex flex-wrap gap-3.5">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15px] px-7 py-4 rounded-[6px] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                Request Estimate
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center border-2 border-white/75 hover:bg-white hover:text-ink text-white font-display font-semibold uppercase tracking-[0.1em] text-[15px] px-7 py-4 rounded-[6px] transition-colors whitespace-nowrap"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink-footer text-[#929EAF] text-[15.5px] pb-20 md:pb-0">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)] gap-10 py-16 lg:py-20">
            <div>
              <a href="#top" className="inline-block mb-5">
                <PeaklineLogo />
              </a>
              <p className="leading-[1.6] max-w-[300px] mb-5">
                Family-owned roofing contractor serving Denver and the Front Range since 2003.
                Licensed, bonded and insured.
              </p>
              <a
                href={PHONE_HREF}
                className="font-display font-bold text-[22px] text-amber-brand hover:text-white transition-colors tabular-nums"
              >
                {PHONE_DISPLAY}
              </a>
            </div>

            <div>
              <h4 className="font-display font-semibold text-[15px] tracking-[0.16em] text-white mb-4">
                Services
              </h4>
              <ul className="space-y-2.5">
                <li><a href="#services" className="hover:text-amber-brand transition-colors">Roof replacement</a></li>
                <li><a href="#hail" className="hover:text-amber-brand transition-colors">Hail &amp; storm damage</a></li>
                <li><a href="#services" className="hover:text-amber-brand transition-colors">Roof repair</a></li>
                <li><a href="#projects" className="hover:text-amber-brand transition-colors">Metal &amp; tile roofs</a></li>
                <li><a href="#estimate" className="hover:text-amber-brand transition-colors">Instant estimate</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold text-[15px] tracking-[0.16em] text-white mb-4">
                Service areas
              </h4>
              <ul className="space-y-2.5">
                <li><a href="#about" className="hover:text-amber-brand transition-colors">Denver</a></li>
                <li><a href="#about" className="hover:text-amber-brand transition-colors">Aurora</a></li>
                <li><a href="#about" className="hover:text-amber-brand transition-colors">Lakewood</a></li>
                <li><a href="#about" className="hover:text-amber-brand transition-colors">Littleton</a></li>
                <li><a href="#about" className="hover:text-amber-brand transition-colors">Boulder County</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold text-[15px] tracking-[0.16em] text-white mb-4">
                Company
              </h4>
              <ul className="space-y-2.5">
                <li><a href="#about" className="hover:text-amber-brand transition-colors">About us</a></li>
                <li><a href="#process" className="hover:text-amber-brand transition-colors">How it works</a></li>
                <li><a href="#projects" className="hover:text-amber-brand transition-colors">Projects</a></li>
                <li><a href="#reviews" className="hover:text-amber-brand transition-colors">Reviews</a></li>
                <li><a href="#faq" className="hover:text-amber-brand transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold text-[15px] tracking-[0.16em] text-white mb-4">
                Visit
              </h4>
              <ul className="space-y-2.5">
                <li>1850 W Evans Ave</li>
                <li>Denver, CO 80223</li>
                <li>Mon–Sat · 7am – 6pm</li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="hover:text-amber-brand transition-colors break-all">
                    {EMAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#16233A] py-6 flex flex-wrap justify-between items-center gap-4 text-[14px]">
            <div>© 2026 Peakline Roofing · {LICENSE}</div>
            <div className="flex gap-3">
              <a href="#faq" className="hover:text-amber-brand transition-colors">Privacy</a>
              <span aria-hidden="true">·</span>
              <a href="#faq" className="hover:text-amber-brand transition-colors">Terms</a>
              <span aria-hidden="true">·</span>
              <a href="#faq" className="hover:text-amber-brand transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Sticky Action Bar (compact <= 64px) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-ink-deep border-t border-white/15 grid grid-cols-2 p-2.5 gap-2.5 shadow-[0_-10px_28px_rgba(0,0,0,0.45)]">
        <a
          href={PHONE_HREF}
          className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-display font-semibold uppercase tracking-[0.08em] text-[14px] py-2.5 rounded-[6px]"
        >
          <Phone className="w-4 h-4 text-amber-brand" />
          Call now
        </a>
        <a
          href="#quote"
          className="inline-flex items-center justify-center bg-amber-brand text-ink font-display font-semibold uppercase tracking-[0.08em] text-[14px] py-2.5 rounded-[6px]"
        >
          Free estimate
        </a>
      </div>
    </>
  );
}
