import { accents, face, head, huge, ink, inner, Item, lead, Section, small } from '../kit';

const board = [['CURRENCIES', 'Major, minor and exotic pairs.'], ['EQUITIES', 'Share CFDs or exchange-listed stocks.'], ['CONTRACTS', 'Futures with expiry and margin rules.'], ['OFFSETTING', 'One net position per instrument.'], ['PARALLEL', 'Long and short positions held together.'], ['ROBOTS', 'MQL5 Expert Advisors with backtesting.']];

/** A station departure board that spells out what is inside. */
function Departures() {
  return (
    <Section id="mt5-board" tone="light">
      <div className={`${inner} gap-[clamp(16px,3.4svh,38px)]`}>
        <h2 id="mt5-board" className={head}>MT5 Multi Asset Platform: What’s Aboard</h2>
        <ul className="grid flex-1 rounded-[clamp(14px,1.6vw,28px)] bg-[#14141a] p-[clamp(14px,2.2vw,40px)] text-white">{board.map(([word, line]) => <li key={word} className="flex items-center justify-between gap-5 border-b border-white/15 py-2 last:border-0 max-md:flex-col max-md:items-start max-md:gap-1.5"><h3 className="flex gap-[clamp(2px,.3vw,5px)] font-mono text-[clamp(22px,min(3.6vw,6.4svh),64px)] leading-none"><span className="sr-only">{word}</span>{[...word].map((letter, i) => <span key={i} aria-hidden="true" className="relative rounded-[.12em] bg-[#2b2b35] px-[.16em] py-[.14em] text-(--c1) after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-black">{letter}</span>)}</h3><p className={`${small} md:text-right`}>{line}</p></li>)}</ul>
      </div>
    </Section>
  );
}

const keys = [['Trader', 'Places orders, manages positions, reviews history.', 'M0 0H78V16H70V30H60V18H50V26H40V16H0Z'], ['Dealer', 'Handles execution queues and live exposure.', 'M0 0H78V28H66V18H56V30H46V16H0Z'], ['Manager', 'Opens accounts, processes balances, pulls reports.', 'M0 0H78V22H72V16H64V32H54V20H46V26H38V16H0Z'], ['Administrator', 'Configures servers, groups, symbols and permissions.', 'M0 0H78V30H70V18H62V26H54V18H46V32H38V16H0Z']];

/** Four keys, each cut for a different door. */
function Keys() {
  return (
    <Section id="mt5-keys" tone="dark" fit={0.76}>
      <div className={`${inner} grid grid-cols-[.75fr_1.5fr] gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <div className="flex flex-col justify-between gap-5"><h2 id="mt5-keys" className={huge}>Your MT5 White Label, Four Keys</h2><p className={lead}>Access follows responsibility. Nobody needs the whole control room to do one part of the work well.</p></div>
        <ul className="grid content-evenly gap-4">{keys.map(([title, line, cut], i) => <li key={title} className="flex items-center gap-[clamp(16px,3vw,54px)]"><svg className={`w-[clamp(120px,22vw,360px)] shrink-0 ${['text-(--c1)', 'text-(--c2)', 'text-(--c3)', 'text-(--c4)'][i]}`} viewBox="0 0 136 60" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M30 0a30 30 0 1 0 0 60 30 30 0 0 0 0-60Zm-9 20a10 10 0 1 1 0 20 10 10 0 0 1 0-20Z" /><g transform="translate(56 22)"><path d={cut} /></g></svg><Item of={[title, line]} size={`${face} text-[clamp(24px,3vw,52px)] leading-none`} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** The two position systems, drawn trade by trade. */
function TwoBooks() {
  const trade = (label, look) => <span className={`${ink} ${look} flex items-center justify-center rounded-lg px-2 text-[clamp(13px,1.2vw,19px)] font-semibold`}>{label}</span>;
  return (
    <Section id="mt5-books" tone="light">
      <div className={`${inner} gap-[clamp(18px,4svh,46px)]`}>
        <h2 id="mt5-books" className={`${huge} text-center`}>Buy 5, sell 2. What’s left?</h2>
        <div className="grid flex-1 grid-cols-2 gap-[clamp(14px,2vw,36px)] max-md:grid-cols-1">{[['Netting', 'Three lots remain long, merged into one line.', <div key="n" className="flex min-h-[90px] flex-1 items-stretch gap-2">{trade('Buy 3', 'w-3/7 bg-(--c1)')}</div>], ['Hedging', 'Five long and two short stay listed separately.', <div key="h" className="flex min-h-[90px] flex-1 items-stretch gap-2">{trade('Buy 5', 'w-5/7 bg-(--c1)')}{trade('Sell 2', 'w-2/7 bg-(--c2)')}</div>]].map(([title, line, picture]) => <article key={title} className="flex flex-col gap-6 rounded-[clamp(20px,2.2vw,36px)] bg-(--pm-panel) p-[clamp(18px,2.6vw,46px)]">{picture}<Item of={[title, line]} size={`${face} text-[clamp(30px,4.4vw,78px)] leading-none`} /></article>)}</div>
        <p className={`${lead} mx-auto text-center`}>Position accounting is set per account type. Confirm margin treatment with our team before going live.</p>
      </div>
    </Section>
  );
}

const boxes = [['Carry over', 'Client records, account structures and branding, after clearing duplicates and dormant entries.', 'h-[46svh]'], ['Rewrite', 'MQL4 indicators and robots need fresh MQL5 code, then careful testing.', 'h-[37svh]'], ['Retire', 'Unused groups, stale symbols and plugins nobody can explain anymore.', 'h-[29svh]']];

/** Three packing boxes for a move from MT4. */
function Boxes() {
  return (
    <Section id="mt5-boxes" tone="dark" fit={0.56}>
      <div className={`${inner} justify-between gap-6`}>
        <div className="flex items-start justify-between gap-8 max-lg:flex-col"><h2 id="mt5-boxes" className={huge}>Switching From MT4? Question Your MT5 White Label Provider</h2><p className={lead}>Move deliberately, never all in one rush.</p></div>
        <ul className="flex min-h-[280px] flex-1 items-end gap-[clamp(10px,1.6vw,28px)] border-b-8 border-white/25 max-md:flex-col max-md:items-stretch">{boxes.map(([title, line, tall], i) => <li key={title} className={`relative flex flex-1 flex-col justify-end ${tall} max-md:h-auto max-md:flex-none ${ink}`}><span className={`mx-[2%] h-[clamp(16px,3svh,34px)] ${accents[i]} brightness-75 [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)]`} aria-hidden="true" /><div className={`${accents[i]} relative flex flex-1 flex-col justify-end p-[clamp(14px,2vw,36px)]`}><span className="absolute top-0 left-1/2 h-[clamp(20px,5svh,52px)] w-[14%] -translate-x-1/2 bg-[#ffffff8c] max-md:hidden" aria-hidden="true" /><Item of={[title, line]} size={`${face} text-[clamp(24px,3.4vw,58px)] leading-none`} /></div></li>)}</ul>
      </div>
    </Section>
  );
}

export default function Mt5Extra() { return <><Departures /><Keys /><TwoBooks /><Boxes /></>; }
