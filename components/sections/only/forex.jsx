import { face, inner, lead, Look, name, Section, small } from '../kit';

const notes = [['Bid', 'What your client gets when selling.'], ['Ask', 'What your client pays when buying.'], ['Pip', 'The small step traders count moves in.'], ['Spread', 'The gap between the two, and a cost to know.']];

/** One quote taken apart, at the size of a poster. */
export function Quote() {
  const price = 'text-[clamp(60px,min(14.4vw,25svh),250px)] leading-[.86] tabular-nums';
  return (
    <Look colours={['#0b0c14', '#ffd98a', '#c9b3ff', '#9fe8e0', '#f8c9dc', '#ffffff']}>
      <Section id="fx-quote" tone="light" className="pt-[clamp(28px,5svh,60px)]!">
        <div className={`${inner} justify-between gap-6`}>
          <div className="flex items-start justify-between gap-8 max-lg:flex-col"><h2 id="fx-quote" className={name}>Two prices. Your brokerage between them.</h2><p className={`${lead} text-[clamp(16px,1.2vw,20px)]! text-[#4a3a12]!`}>A sample euro and dollar quote. Show clients what each side means, so their first order on your platform feels familiar.</p></div>
          <div className={face}><p className={price}><span className="sr-only">Bid </span>1.084<b className="border-b-[.07em] border-(--brand-primary) font-[inherit] text-(--brand-primary)">2</b></p><p className={`${price} mt-[.12em] max-md:mt-[.4em] text-right max-md:text-left`}><span className="sr-only">Ask </span>1.084<b className="border-b-[.07em] border-(--brand-primary) font-[inherit] text-(--brand-primary)">4</b></p></div>
          <dl className="grid grid-cols-4 gap-[clamp(12px,2vw,36px)] max-md:grid-cols-2">{notes.map(([title, line]) => <div key={title} className="border-t-[3px] border-current pt-3"><dt className={name}>{title}</dt><dd className={`${small} mt-1 text-[clamp(15px,1.2vw,20px)]!`}>{line}</dd></div>)}</dl>
        </div>
      </Section>
    </Look>
  );
}
