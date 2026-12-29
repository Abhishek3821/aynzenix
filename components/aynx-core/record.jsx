// Wordless pieces of the sample client card. The hero, the modules and the journey all reuse them.
const tones = {
  good: 'bg-(--brand-cyan-soft) text-[#0f5f63]',
  wait: 'bg-[#fdf0d8] text-[#8a5408]',
  plain: 'bg-(--brand-purple-soft) text-(--brand-purple-ink)',
  main: 'bg-(--brand-primary) text-white',
};

const icons = {
  check: 'm5 12.5 4.5 4.5L19 7.5',
  clock: 'M12 7v5.5l3.5 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  again: 'M19 5v5h-5M18.4 10A7.5 7.5 0 1 0 19.5 14',
  person: 'M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5c.6-4 3.6-6 7.5-6s6.9 2 7.5 6',
  link: 'M9.5 14.5 14.5 9.5M11 7l2-2a4.2 4.2 0 0 1 6 6l-2 2M13 17l-2 2a4.2 4.2 0 0 1-6-6l2-2',
  paper: 'M6 3.5h8l4 4v13H6ZM14 3.5v4h4M9 12h6M9 16h4',
  coin: 'M12 7v10M15 9.2c-.6-1-1.7-1.4-3-1.4-1.700 0-3 .8-3 2.100 0 3 6 1.300 6 4.300 0 1.300-1.300 2.100-3 2.100-1.400 0-2.500-.5-3.100-1.500M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  chart: 'M4 20h16M7 16v-5M12 16V6M17 16v-8',
  plus: 'M12 5v14M5 12h14',
  eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
};

export const Icon = ({ name, className = 'size-6' }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;

export const Badge = ({ name, tone = 'plain', className = 'size-11' }) => <span className={`grid shrink-0 place-items-center rounded-full ${tones[tone]} ${className}`} aria-hidden="true"><Icon name={name} className="size-[52%]" /></span>;

/** A grey bar that stands in for a line of text. */
export const Bar = ({ className = 'w-full' }) => <span className={`block h-2.5 rounded-full bg-[#ddd4ee] ${className}`} aria-hidden="true" />;

/** An icon, two bars and a state: one row of a list. */
export const Line = ({ icon, tone, state, stateTone = 'good', widths = ['w-3/5', 'w-2/5'] }) => (
  <span className="flex items-center gap-3.5 rounded-xl bg-(--brand-paper) p-3" aria-hidden="true">
    <Badge name={icon} tone={tone} className="size-10" />
    <span className="grid flex-1 gap-2"><Bar className={widths[0]} /><Bar className={`${widths[1]} h-2! opacity-60`} /></span>
    {state && <Badge name={state} tone={stateTone} className="size-8" />}
  </span>
);
