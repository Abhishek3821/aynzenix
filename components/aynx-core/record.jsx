// Small pieces of the example client record. The hero, the tools and the journey all reuse them.
const tones = {
  good: 'bg-(--brand-cyan-soft) text-[#0f5f63]',
  wait: 'bg-[#fdf0d8] text-[#7a4a08]',
  plain: 'bg-(--brand-purple-soft) text-(--brand-purple-ink)',
};

export function Status({ tone = 'good', children }) {
  return <span className={`inline-block rounded-md px-2 py-1 text-[12px] leading-none font-semibold whitespace-nowrap ${tones[tone]}`}>{children}</span>;
}

export function Initials({ children, className = 'size-11 text-[15px]' }) {
  return <span className={`grid shrink-0 place-items-center rounded-full bg-(--brand-primary) font-bold text-white ${className}`} aria-hidden="true">{children}</span>;
}

/** A label on the left, a value on the right. */
export function Row({ label, detail, children }) {
  return (
    <li className="flex items-center justify-between gap-4 border-t border-(--brand-border) py-3 first:border-t-0">
      <span className="min-w-0"><span className="block text-[14px] font-semibold">{label}</span>{detail && <span className="mt-0.5 block text-[13px] text-(--brand-muted)">{detail}</span>}</span>
      <span className="shrink-0 text-right text-[14px] font-semibold tabular-nums">{children}</span>
    </li>
  );
}
