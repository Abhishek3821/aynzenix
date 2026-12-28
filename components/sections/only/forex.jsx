import { face, inner, lead, Look, name, Section, small } from '../kit';

const notes = [['Bid', 'The price for selling.'], ['Ask', 'The price for buying.'], ['Pip', 'The fourth decimal in most pairs.'], ['Spread', 'The difference. Here, 2 pips.']];

/** One quote taken apart, at the size of a poster. */
export function Quote() {
  const price = 'text-[clamp(60px,min(14.4vw,25svh),250px)] leading-[.86] tabular-nums';
  return (
    <Look colours={['#0b0c14', '#ffd98a', '#c9b3ff', '#9fe8e0', '#f8c9dc', '#ffffff']}>
      <Section id="fx-quote" tone="light" className="pt-[clamp(28px,5svh,60px)]!">
        <div className={`${inner} justify-between gap-6`}>
          <div className="flex items-start justify-between gap-8 max-lg:flex-col"><h2 id="fx-quote" className={name}>Every forex business sells this one line.</h2><p className={`${lead} text-[#4a3a12]!`}>Euro against US dollar, an example quote. Help new clients read it, and every trade after that is easier to follow.</p></div>
          <div className={face}><p className={price}><span className="sr-only">Bid </span>1.084<b className="border-b-[.07em] border-(--brand-primary) font-[inherit] text-(--brand-primary)">2</b></p><p className={`${price} mt-[.12em] max-md:mt-[.4em] text-right max-md:text-left`}><span className="sr-only">Ask </span>1.084<b className="border-b-[.07em] border-(--brand-primary) font-[inherit] text-(--brand-primary)">4</b></p></div>
          <dl className="grid grid-cols-4 gap-[clamp(12px,2vw,36px)] max-md:grid-cols-2">{notes.map(([title, line]) => <div key={title} className="border-t-[3px] border-current pt-3"><dt className={name}>{title}</dt><dd className={`${small} mt-1`}>{line}</dd></div>)}</dl>
        </div>
      </Section>
    </Look>
  );
}
