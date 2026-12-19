import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ClipboardCheck, Droplets, Wind, X, Zap } from 'lucide-react';
import {
  IMAGES,
  PHONE_HREF,
  PRIMARY_SERVICES,
  PROCESS_STEPS,
  SECONDARY_SERVICES,
  type ServiceCardItem,
} from '../data/siteData';

const SECONDARY_ICONS = {
  zap: Zap,
  wind: Wind,
  droplets: Droplets,
  clipboard: ClipboardCheck,
};

export function IntroAndServices() {
  const [selectedService, setSelectedService] = useState<ServiceCardItem | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const processRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = processRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.72 - rect.top) / (rect.height * 0.85)));
      const stepIdx = Math.min(3, Math.floor(progress * 4));
      setActiveStep(stepIdx);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Split About / Intro Section */}
      <section id="about" className="py-20 lg:py-[100px] bg-cream">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-text eyebrow-line">
              Residential &amp; storm roofing
            </span>
            <h2 className="mt-4 mb-5 text-[clamp(34px,4.4vw,58px)]">
              Roofing services <em className="not-italic text-amber-text">in the Denver metro</em>
            </h2>
            <p className="text-[18.5px] text-muted-txt leading-[1.6] max-w-[620px]">
              Many Denver homes were roofed for a gentler climate than the one they live in today.
              The most common reasons people call us are hail bruising after a spring storm,
              shingles lifted by Chinook winds, ice dams at the eaves and roofs simply worn out by
              high-altitude sun.
            </p>
            <p className="mt-4 text-[17px] text-body-txt leading-[1.65] max-w-[620px]">
              Every job is permitted and inspected. We work on homes across Denver, Aurora,
              Lakewood, Littleton, Centennial, Arvada and the foothills — with our own crews, never
              subcontractors.
            </p>
            <div className="flex flex-wrap gap-3.5 mt-8">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2.5 bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15.5px] px-7 py-4 rounded-[6px] shadow-[0_14px_30px_-12px_rgba(245,165,36,0.85)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                Request Estimate
                <ArrowRight className="w-[18px] h-[18px]" />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center border-2 border-ink hover:bg-ink hover:text-white text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15.5px] px-7 py-4 rounded-[6px] transition-all duration-200 whitespace-nowrap"
              >
                Call Now
              </a>
            </div>
          </div>

          <div className="relative isolate">
            <div className="split-photo-frame relative">
              <img
                src={IMAGES.crew}
                alt="Peakline Roofing certified crew working on a Denver home"
                referrerPolicy="no-referrer"
                className="w-full aspect-square object-cover rounded-[10px] shadow-[0_34px_60px_-34px_rgba(19,36,58,0.55)]"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-left-7 sm:bottom-10 bg-ink text-white rounded-[10px] px-6 py-5 flex items-center gap-4 shadow-[0_24px_44px_-20px_rgba(0,0,0,0.5)] max-w-[300px]">
              <span className="font-display font-bold text-[42px] leading-none text-amber-brand tabular-nums">
                3,400
              </span>
              <span className="text-[14px] leading-[1.3] text-[#C4CDD8] font-medium">
                roofs rebuilt across the Front Range
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-[100px] bg-cream-dark">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto">
          <div className="mb-12">
            <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-text eyebrow-line">
              Residential roofing
            </span>
            <h2 className="mt-4 mb-4 text-[clamp(34px,4.4vw,58px)]">
              Roofing services <em className="not-italic text-amber-text">built for Colorado</em>
            </h2>
            <p className="text-[18.5px] text-muted-txt max-w-[660px] leading-[1.6]">
              These are the four jobs we are called for most often, along with the other work that
              keeps a Front Range roof tight through hail, wind, snow and high-altitude sun.
            </p>
          </div>

          {/* 4 Main Image Service Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRIMARY_SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setSelectedService(service)}
                className="group text-left bg-white border border-hairline rounded-[8px] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_50px_-30px_rgba(19,36,58,0.55)] cursor-pointer"
              >
                <div className="h-[200px] w-full overflow-hidden bg-ink-deep">
                  <img
                    src={service.image}
                    alt={service.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-[22px] mb-2.5 text-ink">{service.title}</h3>
                  <p className="text-[15.5px] leading-[1.55] text-muted-txt flex-1">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-display font-semibold uppercase tracking-[0.14em] text-[13.5px] text-amber-text">
                    Learn more
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* 4 Compact Secondary Service Tiles */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {SECONDARY_SERVICES.map((item) => {
              const Icon = SECONDARY_ICONS[item.icon];
              return (
                <a
                  key={item.title}
                  href="#quote"
                  className="bg-white/80 hover:bg-white border border-hairline rounded-[8px] p-5 flex items-start gap-4 transition-all duration-200 hover:border-amber-brand/70"
                >
                  <span className="w-11 h-11 rounded-full bg-amber-soft text-amber-text grid place-items-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="font-display font-bold uppercase text-[17px] text-ink leading-tight mb-1">
                      {item.title}
                    </div>
                    <p className="text-[14.5px] leading-[1.45] text-muted-txt">
                      {item.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Metrics Band */}
      <section className="relative bg-ink-deep text-white py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(700px 400px at 85% 0%, rgba(245,165,36,0.16), transparent 60%)',
          }}
        />
        <div className="relative w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-y-8">
          {[
            { num: '3,400', suffix: '+', label: 'Roofs rebuilt' },
            { num: '527', suffix: '', label: 'Five-star reviews' },
            { num: '21', suffix: ' yrs', label: 'On Front Range roofs' },
            { num: '1', suffix: ' day', label: 'Typical install' },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={`${idx > 0 ? 'lg:border-l lg:border-white/12 lg:pl-8' : ''} pr-6`}
            >
              <div className="font-display font-bold text-[clamp(44px,5.2vw,74px)] leading-none text-white tabular-nums">
                {stat.num}
                {stat.suffix && (
                  <em className="not-italic text-amber-brand">{stat.suffix}</em>
                )}
              </div>
              <div className="font-display font-semibold uppercase tracking-[0.18em] text-[13.5px] text-[#9FAABA] mt-2.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4-Step Process Section */}
      <section id="process" ref={processRef} className="py-20 lg:py-[100px] bg-cream">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-6 mb-14">
            <div>
              <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-text eyebrow-line">
                How it works
              </span>
              <h2 className="mt-4 text-[clamp(34px,4.4vw,58px)]">
                From first call to <em className="not-italic text-amber-text">final walkthrough</em>
              </h2>
            </div>
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2.5 bg-ink hover:bg-ink-mid text-white font-display font-semibold uppercase tracking-[0.1em] text-[15px] px-7 py-4 rounded-[6px] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              Start with a free inspection
              <ArrowRight className="w-[18px] h-[18px]" />
            </a>
          </div>

          <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
            {/* Horizontal connecting progress line (desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 right-0 top-[34px] h-[3px] bg-hairline"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 top-[34px] h-[3px] bg-amber-brand transition-all duration-500"
              style={{ width: `${((activeStep + 1) / 4) * 100}%` }}
            />

            {PROCESS_STEPS.map((step, idx) => {
              const isOn = idx <= activeStep;
              return (
                <div
                  key={step.number}
                  onMouseEnter={() => setActiveStep(idx)}
                  className="relative z-10 cursor-default"
                >
                  <div
                    className={`w-[70px] h-[70px] rounded-full grid place-items-center font-display font-bold text-[26px] border-[3px] mb-6 transition-all duration-300 tabular-nums ${
                      isOn
                        ? 'bg-amber-brand border-amber-brand text-ink shadow-[0_0_0_8px_rgba(245,165,36,0.2)]'
                        : 'bg-cream border-hairline text-ink'
                    }`}
                  >
                    {step.number}
                  </div>
                  <div className="font-display font-semibold uppercase tracking-[0.16em] text-[12.5px] text-amber-text mb-1.5">
                    {step.timing}
                  </div>
                  <h3 className="text-[24px] mb-2.5 text-ink">{step.title}</h3>
                  <p className="text-[16px] text-body-txt leading-[1.6]">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-[100] bg-ink-deep/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-[14px] max-w-[580px] w-full overflow-hidden shadow-2xl border border-hairline"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 bg-ink-deep">
              <img
                src={selectedService.image}
                alt={selectedService.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close service details"
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 w-10 h-10 rounded-full bg-ink-deep/80 text-white grid place-items-center hover:bg-amber-brand hover:text-ink transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-7">
              <div className="font-display font-semibold uppercase tracking-[0.16em] text-[12.5px] text-amber-text mb-1.5">
                Typical turnaround · {selectedService.turnaround}
              </div>
              <h3 className="text-[30px] text-ink mb-3">{selectedService.title}</h3>
              <p className="text-[16.5px] text-muted-txt mb-5">{selectedService.description}</p>
              <ul className="space-y-2.5 mb-7">
                {selectedService.details.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-[15.5px] text-ink font-medium">
                    <span className="mt-2 w-2 h-2 rounded-full bg-amber-brand shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a
                  href={selectedService.href}
                  onClick={() => setSelectedService(null)}
                  className="inline-flex items-center gap-2 bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[14.5px] px-6 py-3.5 rounded-[6px]"
                >
                  Request Estimate
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 border-2 border-ink text-ink hover:bg-ink hover:text-white font-display font-semibold uppercase tracking-[0.1em] text-[14.5px] px-6 py-3.5 rounded-[6px] transition-colors"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
