/** An abstract drawing. The line ends level with where it starts on purpose: it makes no claim about results. */
export function MarketsIllustration({ label, className }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 240 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className={className}>
      <rect width="240" height="240" fill="#111113" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M34 62H206M34 166H206" stroke="#8e8e93" strokeWidth="2" strokeDasharray="1 8" />
        <path d="M34 114l18-14 16 24 20-42 20 30 18 34 22-46 20 34 18-20h8" stroke="#f5f5f7" strokeWidth="4" />
      </g>
      <circle cx="206" cy="114" r="7" fill="#f5f5f7" />
    </svg>
  );
}
