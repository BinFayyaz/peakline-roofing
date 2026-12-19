import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { GoogleWordmark } from './BrandMark';
import { IMAGES, REVIEWS } from '../data/siteData';

export function ReviewsAndSlider() {
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <>
      {/* Reviews Section */}
      <section id="reviews" className="py-20 lg:py-[100px] bg-white overflow-hidden">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto flex flex-wrap justify-between items-end gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-text eyebrow-line">
              What neighbors say
            </span>
            <h2 className="mt-4 text-[clamp(34px,4.4vw,58px)]">
              Rated 4.9 by <em className="not-italic text-amber-text">Denver homeowners</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3.5">
              <GoogleWordmark className="text-[24px]" />
              <span className="font-display font-bold text-[34px] leading-none text-ink tabular-nums">
                4.9
              </span>
              <div>
                <div className="text-[#F5A524] tracking-[1px] text-[15px] leading-none">
                  ★★★★★
                </div>
                <div className="text-[13px] text-muted-txt font-medium mt-1">
                  527 verified Google reviews
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowAllGrid((prev) => !prev)}
              className="inline-flex items-center justify-center border-2 border-ink hover:bg-ink hover:text-white text-ink font-display font-semibold uppercase tracking-[0.1em] text-[14px] px-6 py-3 rounded-[6px] transition-colors cursor-pointer whitespace-nowrap"
            >
              {showAllGrid ? 'Scrolling view' : 'All reviews'}
            </button>
          </div>
        </div>

        {/* Toggle between Marquee strip and Full 3-Column Grid */}
        {showAllGrid ? (
          <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <article
                key={review.name}
                className="bg-cream/60 border border-hairline rounded-[14px] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[#F5A524] tracking-[2px] text-[15px] mb-3">★★★★★</div>
                  <p className="text-[16px] leading-[1.6] text-ink mb-5">{review.quote}</p>
                </div>
                <div className="flex items-center gap-3 border-t border-hairline pt-4">
                  <span className="w-10 h-10 rounded-full bg-ink text-amber-brand font-bold text-[13.5px] grid place-items-center shrink-0">
                    {review.initials}
                  </span>
                  <div>
                    <div className="font-bold text-ink text-[15px] leading-tight">
                      {review.name}
                    </div>
                    <div className="text-[13px] text-muted-txt">{review.meta}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="marquee-pause marquee-mask overflow-hidden">
            <div className="flex gap-6 w-max animate-marquee-reviews px-4">
              {[...REVIEWS, ...REVIEWS].map((review, idx) => (
                <article
                  key={`${review.name}-${idx}`}
                  className="w-[340px] sm:w-[370px] shrink-0 bg-cream/60 border border-hairline rounded-[14px] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[#F5A524] tracking-[2px] text-[15px] mb-3">★★★★★</div>
                    <p className="text-[16px] leading-[1.6] text-ink mb-5">{review.quote}</p>
                  </div>
                  <div className="flex items-center gap-3 border-t border-hairline pt-4">
                    <span className="w-10 h-10 rounded-full bg-ink text-amber-brand font-bold text-[13.5px] grid place-items-center shrink-0">
                      {review.initials}
                    </span>
                    <div>
                      <div className="font-bold text-ink text-[15px] leading-tight">
                        {review.name}
                      </div>
                      <div className="text-[13px] text-muted-txt">{review.meta}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Before & After Comparison Slider */}
      <section className="py-20 lg:py-[100px] bg-cream-dark">
        <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-text eyebrow-line">
                Before &amp; after
              </span>
              <h2 className="mt-4 text-[clamp(34px,4.4vw,58px)]">
                See the difference <em className="not-italic text-amber-text">in Centennial</em>
              </h2>
            </div>
            <p className="text-[18px] text-muted-txt max-w-[460px]">
              Drag the slider: a hail-bruised 18-year-old roof, and the Class 4 system that
              replaced it in one day.
            </p>
          </div>

          <div className="relative aspect-[16/9] w-full max-h-[600px] rounded-[16px] overflow-hidden select-none shadow-[0_34px_70px_-38px_rgba(13,24,40,0.65)] bg-ink-deep">
            {/* After Image (Full crisp color) */}
            <img
              src={IMAGES.shingle}
              alt="After: Newly installed Class 4 impact-resistant shingle roof in Centennial"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Before Image (Clipped with weathered aging filter) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={IMAGES.shingle}
                alt="Before: Weathered hail-bruised 18-year-old shingle roof"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                style={{
                  filter: 'grayscale(0.68) sepia(0.28) contrast(0.88) brightness(0.8)',
                }}
              />
              {/* Subtle hail-bruise weathering overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-25 mix-blend-multiply"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 22% 38%, rgba(20,20,20,0.7) 0 2px, transparent 3px), radial-gradient(circle at 46% 31%, rgba(20,20,20,0.6) 0 2px, transparent 3px), radial-gradient(circle at 38% 49%, rgba(20,20,20,0.6) 0 1.8px, transparent 3px)',
                  backgroundSize: '90px 70px',
                }}
              />
            </div>

            {/* Labels */}
            <span className="absolute left-5 top-5 bg-ink-deep/85 text-white font-display font-semibold uppercase tracking-[0.14em] text-[13px] px-4 py-1.5 rounded-full backdrop-blur-sm pointer-events-none">
              Before
            </span>
            <span className="absolute right-5 top-5 bg-amber-brand text-ink font-display font-semibold uppercase tracking-[0.14em] text-[13px] px-4 py-1.5 rounded-full pointer-events-none">
              After
            </span>

            {/* Vertical Divider & Handle */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 w-[3px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)] pointer-events-none"
              style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="w-12 h-12 rounded-full bg-amber-brand border-[3px] border-white text-ink grid place-items-center shadow-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>

            {/* Invisible interactive range input covering entire frame */}
            <input
              type="range"
              min={0}
              max={100}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Compare before and after roof"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
            />
          </div>
        </div>
      </section>
    </>
  );
}
