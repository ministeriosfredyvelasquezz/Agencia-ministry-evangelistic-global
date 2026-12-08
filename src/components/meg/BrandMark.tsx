export function BrandMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" className="fill-brand-deep" />
      <g fill="none" className="stroke-gold" strokeLinecap="round">
        <circle cx="32" cy="32" r="17" strokeWidth="3.5" />
        <path d="M32 15v34M15 32h34" strokeWidth="3.5" />
        <path d="M32 15c-9 9-9 25 0 34M32 15c9 9 9 25 0 34" strokeWidth="2.5" />
      </g>
    </svg>
  );
}
