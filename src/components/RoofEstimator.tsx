import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, CloudLightning, Home, Plus, Wrench } from 'lucide-react';
import { ESTIMATOR_PRICING } from '../data/siteData';

type WorkType = '' | 'replace' | 'repair' | 'storm' | 'new';
type MaterialType = '' | 'shingle' | 'metal' | 'tile' | 'flat';
type StoriesType = '1' | '2' | '3';
type PitchType = 'low' | 'standard' | 'steep';
type LayersType = '1' | '2';

const WORK_OPTIONS = [
  { id: 'replace' as const, label: 'Full roof replacement', sub: 'Tear-off and a complete new roof', icon: Home },
  { id: 'repair' as const, label: 'Roof repair or leak', sub: 'Fix one problem area', icon: Wrench },
  { id: 'storm' as const, label: 'Storm or hail damage', sub: 'Insurance claim help included', icon: CloudLightning },
  { id: 'new' as const, label: 'New construction', sub: 'New home or addition', icon: Plus },
];

const MAT_OPTIONS = [
  { id: 'shingle' as const, label: 'Asphalt shingle', sub: 'Most popular · 25–50 yr' },
  { id: 'metal' as const, label: 'Metal', sub: 'Standing seam · 50+ yr' },
  { id: 'tile' as const, label: 'Tile', sub: 'Clay or concrete · 50+ yr' },
  { id: 'flat' as const, label: 'Flat / low slope', sub: 'TPO, foam or membrane' },
];

const STEP_LABELS = ['Project', 'Roof', 'Home', 'Your estimate'];

function roundMoney(n: number) {
  return '$' + (Math.round(n / 100) * 100).toLocaleString('en-US');
}

export function RoofEstimator() {
  const [step, setStep] = useState(0);
  const [work, setWork] = useState<WorkType>('');
  const [material, setMaterial] = useState<MaterialType>('');
  const [size, setSize] = useState(2000);
  const [stories, setStories] = useState<StoriesType>('1');
  const [pitch, setPitch] = useState<PitchType>('standard');
  const [layers, setLayers] = useState<LayersType>('1');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [zip, setZip] = useState('');
  const [error, setError] = useState('');

  const calculateRange = (): [number, number] => {
    if (work === 'repair') return ESTIMATOR_PRICING.repair;
    const matRates = ESTIMATOR_PRICING.materials[material || 'shingle'];
    const storyNum = Number(stories) || 1;
    const footprint = size / storyNum;
    const pitchFactor =
      material === 'flat' ? 1.05 : { low: 1.12, standard: 1.25, steep: 1.45 }[pitch];
    const squares = (footprint * pitchFactor * 1.08) / 100;
    const storyPct =
      storyNum === 2
        ? ESTIMATOR_PRICING.story2Pct
        : storyNum >= 3
          ? ESTIMATOR_PRICING.story3Pct
          : 0;
    const steepPct = pitch === 'steep' && material !== 'flat' ? ESTIMATOR_PRICING.steepPct : 0;
    const mult = 1 + (storyPct + steepPct) / 100;
    const extra = work !== 'new' && layers === '2' ? squares * ESTIMATOR_PRICING.extraLayerPerSq : 0;

    const lo = Math.max(squares * matRates[0] * mult + extra, ESTIMATOR_PRICING.minimum);
    const hi = Math.max(squares * matRates[1] * mult + extra, ESTIMATOR_PRICING.minimum * 1.25);
    return [lo, hi];
  };

  const [lowPrice, highPrice] = calculateRange();
  const formattedPrice = `${roundMoney(lowPrice)} – ${roundMoney(highPrice)}`;

  const handleSelectWork = (val: WorkType) => {
    setWork(val);
    setTimeout(() => {
      if (val === 'repair') setStep(3);
      else setStep(1);
    }, 220);
  };

  const handleSelectMaterial = (val: MaterialType) => {
    setMaterial(val);
    setTimeout(() => {
      setStep(2);
    }, 220);
  };

  const handleBack = () => {
    if (step === 3 && work === 'repair') setStep(0);
    else setStep((s) => Math.max(0, s - 1));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || (!phone.trim() && !/\S+@\S+\.\S+/.test(email))) {
      setError('Please add your name and a phone number or email.');
      return;
    }
    setError('');
    setStep(4);
  };

  const progressPct = ((Math.min(step, 3) + 1) / STEP_LABELS.length) * 100;

  return (
    <section id="estimate" className="py-20 lg:py-[100px] bg-cream">
      <div className="w-[min(1200px,100%-32px)] sm:w-[min(1200px,100%-48px)] mx-auto">
        <div className="text-center max-w-[720px] mx-auto mb-10">
          <span className="inline-flex items-center gap-3 font-display font-semibold text-[13px] tracking-[0.22em] uppercase text-amber-text eyebrow-line">
            Instant roof estimate
          </span>
          <h2 className="mt-4 mb-3.5 text-[clamp(34px,4.4vw,58px)]">
            What will <em className="not-italic text-amber-text">your roof</em> cost?
          </h2>
          <p className="text-[18.5px] text-muted-txt mx-auto">
            Answer four quick questions and see a price range in under a minute. No obligation, no
            sales call unless you ask for one.
          </p>
        </div>

        {/* Wizard Card */}
        <div className="max-w-[860px] mx-auto bg-white border border-hairline rounded-[16px] shadow-[0_34px_70px_-40px_rgba(10,18,30,0.55)] overflow-hidden">
          {step < 4 && (
            <div className="px-6 sm:px-8 pt-6">
              <div className="flex justify-between gap-2 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.06em] text-muted-txt">
                {STEP_LABELS.map((label, idx) => (
                  <span
                    key={label}
                    className={`${
                      idx === step
                        ? 'text-ink'
                        : idx < step
                          ? 'text-amber-text'
                          : 'text-muted-txt'
                    }`}
                  >
                    <span className="tabular-nums">{idx + 1}.</span> {label}
                  </span>
                ))}
              </div>
              <div className="h-[5px] rounded-full bg-[#EEE9E1] mt-3 overflow-hidden">
                <div
                  className="h-full bg-amber-brand rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="p-6 sm:p-8">
            {/* Step 0: Project type */}
            {step === 0 && (
              <div>
                <h3 className="text-[clamp(26px,3vw,34px)] text-ink mb-1.5">What do you need?</h3>
                <p className="text-[15.5px] text-muted-txt mb-6">
                  Pick the closest match — you can explain the details at the end.
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {WORK_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = work === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectWork(opt.id)}
                        className={`flex items-center gap-4 text-left p-4.5 rounded-[12px] border-[1.5px] transition-all duration-200 cursor-pointer ${
                          active
                            ? 'border-amber-brand bg-amber-soft'
                            : 'border-hairline bg-white hover:border-amber-brand hover:-translate-y-0.5'
                        }`}
                      >
                        <span
                          className={`w-11 h-11 rounded-[10px] grid place-items-center shrink-0 transition-colors ${
                            active ? 'bg-amber-brand text-white' : 'bg-amber-soft text-amber-text'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                        <span>
                          <span className="block font-bold text-[16.5px] text-ink leading-snug">
                            {opt.label}
                          </span>
                          <span className="block text-[13.5px] text-muted-txt">{opt.sub}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-end mt-6">
                  <button
                    type="button"
                    disabled={!work}
                    onClick={() => setStep(work === 'repair' ? 3 : 1)}
                    className="inline-flex items-center gap-2 bg-amber-brand hover:bg-amber-hover disabled:opacity-40 disabled:cursor-not-allowed text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15px] px-7 py-3.5 rounded-[6px] transition-colors cursor-pointer"
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 1: Material */}
            {step === 1 && (
              <div>
                <h3 className="text-[clamp(26px,3vw,34px)] text-ink mb-1.5">What kind of roof?</h3>
                <p className="text-[15.5px] text-muted-txt mb-6">
                  The material you have today, or the one you would like.
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {MAT_OPTIONS.map((opt) => {
                    const active = material === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectMaterial(opt.id)}
                        className={`text-left p-5 rounded-[12px] border-[1.5px] transition-all duration-200 cursor-pointer ${
                          active
                            ? 'border-amber-brand bg-amber-soft'
                            : 'border-hairline bg-white hover:border-amber-brand hover:-translate-y-0.5'
                        }`}
                      >
                        <span className="block font-bold text-[17px] text-ink">{opt.label}</span>
                        <span className="block text-[13.5px] text-muted-txt mt-0.5">{opt.sub}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-between items-center mt-6">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 text-ink font-semibold hover:text-amber-text transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={!material}
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 bg-amber-brand hover:bg-amber-hover disabled:opacity-40 disabled:cursor-not-allowed text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15px] px-7 py-3.5 rounded-[6px] transition-colors cursor-pointer"
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Home Size / Stories / Pitch / Layers */}
            {step === 2 && (
              <div>
                <h3 className="text-[clamp(26px,3vw,34px)] text-ink mb-1.5">
                  Tell us about the home
                </h3>
                <p className="text-[15.5px] text-muted-txt mb-6">
                  A rough idea is enough — we measure precisely during the free inspection.
                </p>

                <div className="mb-7">
                  <div className="flex justify-between items-baseline mb-3">
                    <label
                      htmlFor="rfe-size-range"
                      className="font-semibold text-[15px] text-ink"
                    >
                      Living area
                    </label>
                    <span className="font-display font-bold text-[24px] text-amber-text tabular-nums">
                      {size.toLocaleString('en-US')} sq ft
                    </span>
                  </div>
                  <input
                    id="rfe-size-range"
                    type="range"
                    min={600}
                    max={6000}
                    step={100}
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="rfe-slider"
                  />
                  <div className="flex justify-between text-[12px] text-muted-txt mt-1.5 tabular-nums">
                    <span>600 sq ft</span>
                    <span>6,000 sq ft</span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div>
                    <div className="font-semibold text-[14.5px] text-ink mb-2">Stories</div>
                    <div className="grid grid-cols-3 gap-1.5 bg-[#F4EFE6] p-1 rounded-[10px]">
                      {([
                        ['1', '1'],
                        ['2', '2'],
                        ['3', '3+'],
                      ] as const).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setStories(val)}
                          className={`py-2.5 rounded-[7px] text-[14.5px] font-bold transition-colors cursor-pointer ${
                            stories === val
                              ? 'bg-ink text-white shadow-sm'
                              : 'text-ink hover:bg-white/70'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {material !== 'flat' && (
                    <div>
                      <div className="font-semibold text-[14.5px] text-ink mb-2">Roof pitch</div>
                      <div className="grid grid-cols-3 gap-1.5 bg-[#F4EFE6] p-1 rounded-[10px]">
                        {([
                          ['low', 'Low'],
                          ['standard', 'Standard'],
                          ['steep', 'Steep'],
                        ] as const).map(([val, label]) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setPitch(val)}
                            className={`py-2.5 rounded-[7px] text-[13.5px] font-bold transition-colors cursor-pointer ${
                              pitch === val
                                ? 'bg-ink text-white shadow-sm'
                                : 'text-ink hover:bg-white/70'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {work !== 'new' && (
                    <div>
                      <div className="font-semibold text-[14.5px] text-ink mb-2">
                        Old roof layers
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 bg-[#F4EFE6] p-1 rounded-[10px]">
                        {([
                          ['1', '1'],
                          ['2', '2 or more'],
                        ] as const).map(([val, label]) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setLayers(val)}
                            className={`py-2.5 px-2 rounded-[7px] text-[13.5px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                              layers === val
                                ? 'bg-ink text-white shadow-sm'
                                : 'text-ink hover:bg-white/70'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center mt-8">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 text-ink font-semibold hover:text-amber-text transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15px] px-7 py-3.5 rounded-[6px] transition-colors cursor-pointer"
                  >
                    See my estimate
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Result + Lead Form */}
            {step === 3 && (
              <div>
                <div className="bg-amber-soft border border-amber-brand/35 rounded-[12px] p-6 text-center mb-6">
                  <div className="font-display font-semibold uppercase tracking-[0.14em] text-[13px] text-amber-text">
                    {work === 'repair'
                      ? 'Most repairs like yours'
                      : `Your estimated ${work === 'storm' ? 'storm repair / replacement' : 'roof'} cost`}
                  </div>
                  <div className="font-display font-bold text-[clamp(36px,6vw,56px)] leading-tight text-ink my-1.5 tabular-nums">
                    {formattedPrice}
                  </div>
                  <p className="text-[14px] text-muted-txt max-w-[520px] mx-auto">
                    Estimate only. Your final price is confirmed in writing after a free on-site
                    inspection.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <p className="font-semibold text-[15.5px] text-ink mb-3">
                    Where should we send your written estimate?
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 mb-3">
                    <input
                      type="text"
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-[8px] border border-hairline bg-white text-ink placeholder:text-muted-txt/80 focus:outline-none focus:border-amber-brand"
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] border border-hairline bg-white text-ink placeholder:text-muted-txt/80 focus:outline-none focus:border-amber-brand"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 mb-4">
                    <input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] border border-hairline bg-white text-ink placeholder:text-muted-txt/80 focus:outline-none focus:border-amber-brand"
                    />
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="ZIP code"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      className="w-full px-4 py-3 rounded-[8px] border border-hairline bg-white text-ink placeholder:text-muted-txt/80 focus:outline-none focus:border-amber-brand"
                    />
                  </div>

                  {error && (
                    <p className="text-[14px] font-semibold text-red-700 mb-3" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap justify-between items-center gap-4 mt-4">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-1.5 text-ink font-semibold hover:text-amber-text transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-amber-brand hover:bg-amber-hover text-ink font-display font-semibold uppercase tracking-[0.1em] text-[15px] px-7 py-3.5 rounded-[6px] shadow-[0_14px_30px_-12px_rgba(245,165,36,0.85)] transition-colors cursor-pointer"
                    >
                      Send my estimate
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[13px] text-muted-txt text-center sm:text-right mt-3">
                    No spam, no obligation. We answer within one business day.
                  </p>
                </form>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-amber-brand text-ink grid place-items-center mx-auto mb-5">
                  <Check className="w-8 h-8" strokeWidth={2.5} />
                </div>
                <h3 className="text-[30px] text-ink mb-2">Thank you — request received.</h3>
                <p className="text-[16.5px] text-muted-txt max-w-[460px] mx-auto mb-6">
                  We saved your estimate range (<strong className="text-ink tabular-nums">{formattedPrice}</strong>) and will call you within one business day to confirm your written quote and free inspection.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStep(0);
                    setWork('');
                    setMaterial('');
                    setName('');
                    setPhone('');
                    setEmail('');
                    setZip('');
                  }}
                  className="inline-flex items-center justify-center border-2 border-ink text-ink hover:bg-ink hover:text-white font-display font-semibold uppercase tracking-[0.1em] text-[14.5px] px-6 py-3 rounded-[6px] transition-colors cursor-pointer"
                >
                  Start another estimate
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
