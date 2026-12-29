import { accents, head, ink, inner, Look, name, Section, small } from '../kit';

const colours = ['#0b0c14', '#f7f5fc', '#c9b3ff', '#9fe8e0', '#f8c9dc', '#ffe0a3'];
const methods = [['Balance weighted', 'Accounts with few positions', 'Open losses are not reflected', [100, 60, 30]], ['Equity weighted', 'Active strategies', 'Sizes move with the market', [84, 70, 38]], ['Matched volume', 'Similar accounts', 'Smaller accounts carry relative risk', [60, 60, 60]], ['Manual volume', 'Individual mandates', 'Needs careful checking', [45, 95, 25]]];

/** Four sizing methods side by side: a small drawing of the sizes, who each suits and what to watch. */
export function Allocation() {
  const row = 'grid grid-cols-[clamp(84px,11vw,170px)_1.1fr_1fr_1.2fr] items-center gap-x-[clamp(12px,2.4vw,44px)] max-md:grid-cols-[72px_1fr_1fr]';
  return (
    <Look colours={colours} serif>
      <Section id="mam-split" tone="light">
        <div className={`${inner} gap-[clamp(14px,3svh,34px)]`}>
          <h2 id="mam-split" className={`${head} max-w-[22ch]`}>Multi Account Manager Forex Allocation Methods</h2>
          <div className="grid flex-1 grid-rows-[auto_repeat(4,1fr)] gap-[clamp(6px,1.2svh,12px)]" role="table" aria-labelledby="mam-split">
            <div className={`${row} px-[clamp(12px,1.6vw,28px)] text-[16px] font-semibold text-[#593c87]`} role="row"><span aria-hidden="true" /><span role="columnheader" className="max-md:hidden">Method</span><span role="columnheader">Suits</span><span role="columnheader">Watch for</span></div>
            {methods.map(([method, suits, watch, sizes], i) => <div key={method} role="row" className={`${row} ${accents[i]} ${ink} rounded-[clamp(14px,1.4vw,24px)] px-[clamp(12px,1.6vw,28px)] py-3 max-md:gap-y-1.5`}><span className="flex h-[clamp(36px,7svh,64px)] items-end gap-1.5 max-md:row-span-2" aria-hidden="true">{sizes.map((size, k) => <i key={k} className="flex-1 rounded-t-md bg-[#16131f]/80" style={{ height: `${size}%` }} />)}</span><b role="rowheader" className={`${name} max-md:col-span-2`}>{method}</b><span role="cell" className={small}>{suits}</span><span role="cell" className={small}>{watch}</span></div>)}
          </div>
        </div>
      </Section>
    </Look>
  );
}

const lines = [['Starting position', 'Where the reporting period began.'], ['Trading activity', 'Closed trades and their costs.'], ['Manager charges', 'Fees applied under the agreed terms.'], ['Current position', 'What the account holds now, including open exposure.']];
const bars = [72, 94, 26, 84];

/** A statement on paper, with a plain-language note beside each line. */
export function StatementPaper() {
  return (
    <Look colours={colours} serif>
      <Section id="mam-paper" tone="dark" className="pb-0!">
        <div className={`${inner} gap-[clamp(18px,4svh,46px)]`}>
          <h2 id="mam-paper" className={`${head} text-center`}>Transparent Investor Reporting and Statements</h2>
          <div className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col rounded-t-[10px] bg-[#fffdf8] px-[clamp(18px,4.6vw,80px)] pt-[clamp(20px,5svh,56px)] pb-6 text-[#222033]"><dl className="flex flex-1 flex-col">{lines.map(([title, note], i) => <div key={title} className={`grid flex-1 grid-cols-[1.2fr_1fr_1.2fr] items-center gap-x-5 border-b border-[#ddd6e6] py-3 last:border-0 max-md:grid-cols-1 font-semibold`}><dt className="text-[clamp(18px,1.7vw,27px)]">{title}</dt><dd className="flex h-4 items-center max-md:hidden" aria-hidden="true"><i className={`h-full rounded-full ${accents[i]}`} style={{ width: `${bars[i]}%` }} /></dd><dd className="border-l-4 border-(--c1) pl-4 text-[clamp(16px,1.25vw,20px)] leading-snug font-normal text-[#593c87] max-md:mt-1.5">{note}</dd></div>)}</dl><p className="mt-3 border-t-2 border-[#222033] pt-4 text-[clamp(16px,1.25vw,20px)] font-semibold">Built for MT5 environments too: ask us about MAM software for MT5 brokers.</p></div>
        </div>
      </Section>
    </Look>
  );
}
