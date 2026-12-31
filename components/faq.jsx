// Questions and answers, with an optional closing call to action.
// Three layouts so pages do not share one look: "split", "rail" and "cards".
// Colours come from each page through `tone`, `accent` and `panel`.

const tones = {
  dark: 'bg-(--faq-bg,var(--brand-background)) text-[#f5f1fb] [--faq-soft:#d3cce0] [--faq-line:#ffffff26] [--faq-card:#ffffff0d]',
  light: 'bg-(--faq-bg,var(--brand-paper)) text-[#221a30] [--faq-soft:#55495f] [--faq-line:#2a1a4024] [--faq-card:#ffffff]',
};
const heading = 'text-[clamp(32px,min(3.6vw,7svh),64px)] leading-[1.06] font-bold tracking-[-.045em] text-balance';
const copy = 'text-[clamp(16px,1.1vw,19px)] leading-[1.6]';
const button = 'inline-flex min-h-[50px] items-center justify-center rounded-[15px] px-6 text-[16px] font-semibold [transition:opacity_.2s] hover:opacity-85 focus-visible:[outline:3px_solid_#9a7ad8] focus-visible:[outline-offset:3px] motion-reduce:[transition:none]';

function Accordion({ items, name }) {
  return (
    <div className="border-b border-(--faq-line)">
      {items.map(([question, answer], i) => (
        <details key={question} name={name} className="group/faq border-t border-(--faq-line)" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-[clamp(14px,2.2svh,22px)] text-[clamp(18px,1.35vw,23px)] leading-[1.3] font-semibold tracking-[-.02em] focus-visible:[outline:3px_solid_#9a7ad8] [&::-webkit-details-marker]:hidden">{question}<span className="relative h-4 w-4 shrink-0 before:absolute before:top-[7px] before:left-0 before:h-0.5 before:w-4 before:bg-(--faq-accent) before:content-[''] after:absolute after:top-0 after:left-[7px] after:h-4 after:w-0.5 after:bg-(--faq-accent) after:content-[''] group-open/faq:after:hidden" aria-hidden="true" /></summary>
          <p className={`${copy} max-w-[62ch] pb-[clamp(16px,2.4svh,26px)] text-(--faq-soft)`}>{answer}</p>
        </details>
      ))}
    </div>
  );
}

function Closing({ title, sub, text, note, actions = [], wide }) {
  return (
    <aside className={`rounded-[28px] bg-(image:--faq-panel) p-[clamp(24px,2.8vw,48px)] text-white max-md:rounded-[22px] ${wide ? 'grid grid-cols-[1.4fr_1fr] items-end gap-x-12 gap-y-6 max-md:grid-cols-1' : 'flex flex-col'}`}>
      <div>
        {title && <h2 className="text-[clamp(26px,2.5vw,44px)] leading-[1.1] font-bold tracking-[-.04em] text-balance">{title}{sub && <span className="block text-(--faq-accent-soft)">{sub}</span>}</h2>}
        {text && <p className={`${title ? 'mt-4' : ''} max-w-[36em] ${title ? copy : 'text-[clamp(19px,1.6vw,27px)] leading-[1.45]'} text-[#f1ebfa]`}>{text}</p>}
      </div>
      <div className={wide ? '' : 'mt-6'}>
        {note && <p className={`${copy} mb-4 font-medium`}>{note}</p>}
        <div className="flex flex-wrap gap-3">{actions.map(([href, label], i) => <a key={label} href={href} className={`${button} ${i ? 'border border-white/50' : 'bg-white text-[#221a30]'}`}>{label}</a>)}</div>
      </div>
    </aside>
  );
}

/** The closing as a section of its own, for pages where other sections come between it and the questions. */
export function ClosingBand({ id, tone = 'light', background, accentSoft = '#d9c4ff', panel, ...closing }) {
  return (
    <section id={id} className={`px-[clamp(18px,4vw,76px)] py-[clamp(44px,8svh,90px)] ${tones[tone]}`} style={{ '--faq-accent-soft': accentSoft, '--faq-panel': panel, ...(background && { '--faq-bg': background }) }}>
      <div className="mx-auto max-w-[1700px]"><Closing {...closing} wide /></div>
    </section>
  );
}

/** `closingAt` puts the closing on its own row, "before" or "after" the questions; without it the closing sits beside them. */
export default function Faq({ id, title, items, closing, closingAt, layout = 'split', tone = 'light', accent = '#7543d6', accentSoft = '#d9c4ff', background, panel = 'linear-gradient(135deg,#1f1636,#4b2b8a)', className = '' }) {
  const style = { '--faq-accent': accent, '--faq-accent-soft': accentSoft, '--faq-panel': panel, ...(background && { '--faq-bg': background }) };
  const h = <h2 id={id} className={heading}>{title}</h2>;
  const cta = closing && <Closing {...closing} wide={layout === 'cards' || Boolean(closingAt)} />;
  const shell = `px-[clamp(18px,4vw,76px)] pt-[clamp(90px,13svh,120px)] pb-[clamp(44px,7svh,90px)] ${tones[tone]} ${className}`;

  if (layout === 'cards') {
    return (
      <section className={shell} style={style} aria-labelledby={id}>
        <div className="mx-auto grid max-w-[1700px] gap-[clamp(22px,4svh,44px)]">
          {closingAt === 'before' && cta}
          {h}
          <div className={`${items.length === 3 ? 'columns-3 max-lg:columns-1' : 'columns-2'} gap-4 max-md:columns-1`}>{items.map(([question, answer]) => <article key={question} className="mb-4 break-inside-avoid rounded-[22px] border border-(--faq-line) bg-(--faq-card) p-[clamp(18px,1.8vw,32px)]"><h3 className="text-[clamp(18px,1.4vw,24px)] leading-[1.25] font-semibold tracking-[-.025em]">{question}</h3><p className={`${copy} mt-3 text-(--faq-soft)`}>{answer}</p></article>)}</div>
          {closingAt !== 'before' && cta}
        </div>
      </section>
    );
  }
  if (closingAt) {
    return (
      <section className={shell} style={style} aria-labelledby={id}>
        <div className="mx-auto grid max-w-[1700px] gap-[clamp(40px,8svh,84px)]">
          {closingAt === 'before' && cta}
          <div className="grid grid-cols-[.8fr_1.2fr] items-start gap-[clamp(28px,5vw,96px)] max-lg:grid-cols-1">{h}<Accordion items={items} name={id} /></div>
          {closingAt === 'after' && cta}
        </div>
      </section>
    );
  }
  const rail = layout === 'rail';
  return (
    <section className={shell} style={style} aria-labelledby={id}>
      <div className={`mx-auto grid max-w-[1700px] items-start gap-[clamp(28px,5vw,96px)] max-lg:grid-cols-1 ${rail ? 'grid-cols-[.8fr_1.2fr]' : 'grid-cols-[1.35fr_.75fr]'}`}>
        <div className="grid gap-[clamp(22px,4svh,44px)]">{h}{rail ? cta : <Accordion items={items} name={id} />}</div>
        {rail ? <Accordion items={items} name={id} /> : cta}
      </div>
    </section>
  );
}
