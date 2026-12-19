import { Award, Clock, Phone, ShieldCheck } from 'lucide-react';
import { GoogleWordmark } from './BrandMark';
import { IMAGES, LICENSE, PHONE_HREF } from '../data/siteData';

const CREDENTIALS = [
  { type: 'google' as const, sub: '4.9 · 527 reviews' },
  { label: 'GAF', sub: 'Master Elite®' },
  { label: 'Owens Corning', sub: 'Platinum Preferred' },
  { label: 'BBB', sub: 'A+ Accredited' },
  { label: 'Angi', sub: 'Super Service' },
  { label: 'facebook', sub: '5.0 · 140 reviews' },
  { label: 'Yelp', sub: '4.8 stars' },
  { label: 'CertainTeed', sub: 'ShingleMaster™' },
];

export function Hero() {
  return (
    <>
      <section
        id="top"
        className="relative isolate min-h-[max(100vh,820px)] flex items-center text-white overflow-hidden bg-ink-deep"
      >
        {/* Background photo with subtle Ken Burns zoom */}
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <img
            src={IMAGES.hero}
            alt="Denver craftsman home with new charcoal shingle roof in front of the Rocky Mountains"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center animate-kb"
          />
        </div>

        {/* Deep navy gradient scrim for strong text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,24,40,0.93) 0%, rgba(13,24,40,0.74) 48%, rgba(13,24,40,0.34) 100%), linear-gradient(0deg, rgba(13,24,40,0.72) 0%, transparent 42%)',
          }}
        />

        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto pt-[152px] pb-[92px] lg:pt-[180px] lg:pb-[108px] grid lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-12 items-end">
          {/* Left Hero Column */}
          <div>
            <div className="inline-flex items-center gap-2.5 bg-white/10 border border-amber-brand/55 text-amber-brand rounded-full px-4 py-2 text-[13.5px] font-semibold mb-6">
              <ShieldCheck className="w-[17px] h-[17px] shrink-0" />
              <span>{LICENSE} · Since 2003</span>
            </div>

            <h1 className="text-white font-display font-bold uppercase text-[clamp(44px,6vw,84px)] leading-[1.01] max-w-[780px] mb-6">
              Denver’s hail-ready{' '}
              <em className="not-italic text-amber-brand">roofing contractor</em>
            </h1>

            <p className="text-[18.5px] sm:text-[19.5px] leading-[1.6] text-[#D6DDE6] max-w-[610px] mb-9">
              Peakline Roofing repairs and replaces shingle, metal and tile roofs across the Denver
              metro and the Front Range. To get started, call us or request a free inspection and
              estimate — most visits happen the same week.
            </p>

            <div className="flex flex-wrap gap-3.5">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2.5 bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15.5px] px-7 py-4 rounded-[6px] shadow-[0_14px_30px_-12px_rgba(245,165,36,0.85)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Phone className="w-[18px] h-[18px]" />
                Call for Free Estimate
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center border-2 border-white/75 hover:bg-white hover:text-ink text-white font-display font-semibold uppercase tracking-[0.1em] text-[15.5px] px-7 py-4 rounded-[6px] transition-all duration-200 whitespace-nowrap"
              >
                View Our Work
              </a>
            </div>

            {/* Hero Trust Stats */}
            <div className="flex flex-wrap gap-x-9 gap-y-5 mt-12">
              <div className="flex items-center gap-3.5">
                <span className="w-[52px] h-[52px] rounded-full bg-amber-brand/15 border-[1.5px] border-amber-brand text-amber-brand grid place-items-center shrink-0">
                  <Clock className="w-[22px] h-[22px]" />
                </span>
                <div>
                  <div className="font-display font-bold text-[28px] leading-none text-white tabular-nums">
                    21+
                  </div>
                  <div className="text-[14.5px] text-[#C4CDD8] mt-1">Years on Denver roofs</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="w-[52px] h-[52px] rounded-full bg-amber-brand/15 border-[1.5px] border-amber-brand text-amber-brand grid place-items-center shrink-0">
                  <ShieldCheck className="w-[22px] h-[22px]" />
                </span>
                <div>
                  <div className="font-display font-bold text-[28px] leading-none text-white">
                    A+
                  </div>
                  <div className="text-[14.5px] text-[#C4CDD8] mt-1">Licensed, bonded &amp; insured</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="w-[52px] h-[52px] rounded-full bg-amber-brand/15 border-[1.5px] border-amber-brand text-amber-brand grid place-items-center shrink-0">
                  <Award className="w-[22px] h-[22px]" />
                </span>
                <div>
                  <div className="font-display font-bold text-[28px] leading-none text-white tabular-nums">
                    4.9★
                  </div>
                  <div className="text-[14.5px] text-[#C4CDD8] mt-1">527 Google reviews</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Floating Glass Review Card */}
          <div className="lg:justify-self-end w-full max-w-[380px] bg-white/10 backdrop-blur-md border border-white/20 rounded-[18px] p-6 pb-5 animate-float-card">
            <div className="flex items-center gap-2 text-white font-semibold text-[14px] mb-1">
              <GoogleWordmark className="text-[16px]" />
              <span>review</span>
            </div>
            <div className="text-[#FFC542] tracking-[2px] text-[15px]" aria-label="5 out of 5 stars">
              ★★★★★
            </div>
            <p className="text-[16.5px] leading-[1.55] text-white mt-3 mb-4">
              “The May hailstorm shredded our roof. Peakline had a tarp on the same evening and a
              new roof on in one day.”
            </p>
            <div className="flex items-center gap-3 border-t border-white/20 pt-3.5">
              <span className="w-10 h-10 rounded-full bg-amber-brand text-ink font-bold text-[14px] grid place-items-center shrink-0">
                JK
              </span>
              <div>
                <div className="text-white font-semibold text-[15px] leading-tight">Jenna K.</div>
                <div className="text-[#C4CDD8] text-[13px]">Aurora · Hail replacement</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos & Credentials Marquee */}
      <section className="bg-white border-b border-hairline py-6 overflow-hidden marquee-pause">
        <div className="marquee-mask overflow-hidden">
          <div className="flex items-center gap-16 w-max animate-marquee">
            {[...CREDENTIALS, ...CREDENTIALS].map((item, idx) => (
              <div
                key={`${item.sub}-${idx}`}
                className="flex items-center gap-2.5 whitespace-nowrap text-[#5E6878] opacity-90"
              >
                {item.type === 'google' ? (
                  <GoogleWordmark className="text-[22px]" />
                ) : (
                  <span className="font-bold text-[21px] tracking-tight">{item.label}</span>
                )}
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-txt">
                  {item.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
