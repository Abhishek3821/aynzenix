import { accents, face, head, huge, ink, inner, lead, Look, name, Section, small } from '../kit';

const colours = ['#0b0c14', '#f7f5fc', '#c9b3ff', '#9fe8e0', '#f8c9dc', '#ffe0a3'];
const accounts = [['Account A', '50,000', '5.0', 'w-full'], ['Account B', '30,000', '3.0', 'w-[60%]'], ['Account C', '15,000', '1.5', 'w-[30%]'], ['Account D', '5,000', '0.5', 'w-[10%]']];

/** One order of ten lots, split two ways. The two radio buttons change the bars. */
export function Allocation() {
  return (
    <Look colours={colours} serif>
      <Section id="mam-split" tone="light">
        <div className={`${inner} group/split justify-between gap-6`}>
          <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id="mam-split" className={huge}>Ten lots, four accounts.</h2><fieldset className="flex gap-2"><legend className="sr-only">Sizing method</legend>{[['equity', 'By equity'], ['equal', 'Equal lots']].map(([key, label], i) => <label key={key} className="cursor-pointer rounded-full border border-[#9a7ad880] px-5 py-3 text-[15px] has-checked:bg-(--brand-primary) has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2"><input className="sr-only" type="radio" name="mam-split" data-way={key} defaultChecked={!i} />{label}</label>)}</fieldset></div>
          <ul className="grid flex-1 gap-[clamp(6px,1.2svh,12px)]">{accounts.map(([title, equity, lots, width], i) => <li key={title} className="grid grid-cols-[clamp(96px,14vw,220px)_1fr] items-center gap-4"><p><b className={`${name} block`}>{title}</b><span className={small}>{equity} equity</span></p><div className="relative h-full min-h-[64px]"><div className={`absolute inset-y-0 left-0 rounded-r-[clamp(12px,1.4vw,24px)] transition-[width] duration-500 motion-reduce:transition-none ${width} ${accents[i]} group-has-[[data-way=equal]:checked]/split:w-1/2`} /><p className={`${face} ${ink} absolute inset-y-0 left-3 flex items-center text-[clamp(30px,min(4.6vw,8svh),76px)] whitespace-nowrap`}><span className="group-has-[[data-way=equal]:checked]/split:hidden">{lots}</span><span className="hidden group-has-[[data-way=equal]:checked]/split:inline">2.5</span></p></div></li>)}</ul>
          <p className={lead}>An example. By equity, larger accounts take a larger part. With equal lots, every account takes the same, which weighs much more on a small one.</p>
        </div>
      </Section>
    </Look>
  );
}

const lines = [['Opening balance', '30,000.00', 'Where the month began.'], ['Trading result', '+600.00', 'All closed trades, after commission and swap.'], ['Performance fee, 20%', '−120.00', 'Taken from the profit, as agreed.'], ['Closing balance', '30,480.00', 'What the investor has now.']];

/** A statement on paper, with a plain-language note beside each line. */
export function StatementPaper() {
  return (
    <Look colours={colours} serif>
      <Section id="mam-paper" tone="dark" className="pb-0!">
        <div className={`${inner} gap-[clamp(18px,4svh,46px)]`}>
          <h2 id="mam-paper" className={`${head} text-center`}>A statement an investor can read alone.</h2>
          <div className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col rounded-t-[10px] bg-[#fffdf8] px-[clamp(18px,4.6vw,80px)] pt-[clamp(20px,5svh,56px)] pb-6 text-[#222033]"><div className="flex justify-between gap-5 border-b-2 border-[#222033] pb-4"><p className={name}>Account B</p><p className={`${small} text-right`}>Example statement<br />One month</p></div><dl className="flex flex-1 flex-col">{lines.map(([title, amount, note], i) => <div key={title} className={`grid flex-1 grid-cols-[1.2fr_1fr_1.2fr] items-center gap-x-5 border-b border-[#ddd6e6] py-3 last:border-0 max-md:grid-cols-[1fr_auto] ${i === 3 ? 'font-bold' : ''}`}><dt className="text-[clamp(16px,1.6vw,24px)]">{title}</dt><dd className="text-right text-[clamp(22px,min(3vw,5.4svh),48px)] tracking-[-.03em] tabular-nums">{amount}</dd><dd className="border-l-4 border-(--c1) pl-4 text-[clamp(14px,1.2vw,18px)] leading-snug font-normal text-[#593c87] max-md:col-span-2 max-md:mt-1.5">{note}</dd></div>)}</dl></div>
        </div>
      </Section>
    </Look>
  );
}
