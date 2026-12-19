export function PeaklineLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <svg
        aria-hidden="true"
        viewBox="0 0 46 40"
        className={compact ? 'w-9 h-8' : 'w-[46px] h-[40px]'}
      >
        <path
          d="M2 36 18 8l8 13 5-7 13 22z"
          fill="none"
          stroke="#ffffff"
          strokeLinejoin="round"
          strokeWidth="3.5"
        />
        <path d="M18 8l-5 9h10z" fill="#F5A524" />
        <path
          d="M2 36h42"
          stroke="#F5A524"
          strokeLinecap="round"
          strokeWidth="3.5"
        />
      </svg>
      <span className="leading-none">
        <span className="block font-display font-bold text-[24px] leading-none tracking-[0.08em] text-white">
          PEAKLINE
        </span>
        <span className="block font-display font-semibold text-[10px] tracking-[0.42em] text-amber-brand mt-1">
          ROOFING
        </span>
      </span>
    </span>
  );
}

export function GoogleWordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-bold tracking-tight ${className}`} aria-label="Google">
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </span>
  );
}
