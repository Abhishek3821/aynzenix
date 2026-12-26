const violet = '[--market-color:#8c67cc] [--market-icon:var(--brand-primary)]';
const cyan = '[--market-color:#259eaa] [--market-icon:var(--brand-cyan-ink)]';
const tones = { forex: violet, stocks: cyan, crypto: violet, commodities: cyan, indices: violet };

const icons = {
  forex: '$',
  stocks: <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="15" width="4" height="6" rx=".6" /><rect x="10" y="10" width="4" height="11" rx=".6" /><rect x="17" y="4" width="4" height="17" rx=".6" /></svg>,
  crypto: '₿',
  commodities: <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor"><path d="m8 4 8 0 2 6H6l2-6ZM4 12h7l1 7H2l2-7Zm9 0h7l2 7H12l1-7Z" /></svg>,
  indices: <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 20h18M4 16l5-5 4 3 7-9" /></svg>,
};

const markets = [
  { key: 'forex', title: 'Forex', text: 'Explore major, minor and exotic currency pairs.', count: '120+', unit: 'Pairs', line: 'M0 54 7 57 15 40 23 42 31 50 39 35 47 27 55 35 63 46 71 38 79 36 87 26 95 30 103 21 111 26 119 16 127 20 135 12 143 16 151 7 159 1' },
  { key: 'stocks', title: 'Stocks', text: 'Discover global stocks and leading companies.', count: '500+', unit: 'Stocks', line: 'M0 57 7 60 15 49 23 53 31 43 39 47 47 28 55 36 63 21 71 29 79 46 87 41 95 32 103 38 111 27 119 31 127 20 135 24 143 12 151 15 159 2' },
  { key: 'crypto', title: 'Crypto', text: 'Explore the world of digital assets and cryptocurrencies.', count: '100+', unit: 'Coins', line: 'M0 55 8 58 16 43 24 46 32 39 40 48 48 30 56 25 64 34 72 19 80 24 88 41 96 33 104 35 112 22 120 29 128 18 136 25 144 19 152 10 159 0' },
  { key: 'commodities', title: 'Commodities', text: 'Discover gold, silver, oil and other global commodities.', count: '25+', unit: 'Commodities', line: 'M0 57 8 59 16 44 24 48 32 35 40 39 48 24 56 34 64 43 72 28 80 36 88 24 96 29 104 19 112 25 120 41 128 33 136 22 144 28 152 13 159 4' },
  { key: 'indices', title: 'Indices', text: 'Follow the performance of global market indices.', count: '15+', unit: 'Indices', line: 'M0 59 8 62 16 47 24 49 32 39 40 44 48 27 56 35 64 24 72 29 80 43 88 32 96 36 104 26 112 29 120 17 128 21 136 11 144 16 152 4 159 0' },
];

const directory = [
  { key: 'forex', title: 'Forex', items: ['EUR / USD', 'GBP / USD', 'USD / JPY', 'AUD / USD'] },
  { key: 'stocks', title: 'Stocks', items: ['Apple', 'Microsoft', 'NVIDIA', 'Amazon'] },
  { key: 'crypto', title: 'Crypto', items: ['Bitcoin', 'Ethereum', 'Solana', 'Litecoin'] },
  { key: 'commodities', title: 'Commodities', items: ['Gold', 'Silver', 'Crude oil', 'Natural gas'] },
  { key: 'indices', title: 'Indices', items: ['S&P 500', 'Nasdaq 100', 'Dow Jones', 'FTSE 100'] },
];

const eyebrow = 'text-[10px] leading-[1.4] font-semibold tracking-[1px] text-(--brand-purple-ink)';
const card = 'flex min-h-[325px] min-w-0 flex-col rounded-[13px] border border-(--brand-border) px-[clamp(13px,1.25vw,21px)] pt-[clamp(15px,1.45vw,24px)] pb-[17px] [background:radial-gradient(ellipse_at_50%_110%,color-mix(in_srgb,var(--market-color)_7%,transparent),transparent_65%),#fff] [box-shadow:0_5px_20px_#2d164a08] [transition:border-color_.25s,transform_.25s] motion-reduce:[transition:none] [&:hover]:[border-color:color-mix(in_srgb,var(--market-color)_35%,transparent)] [&:hover]:[transform:translateY(-4px)] motion-reduce:[&:hover]:[transform:none] max-[75rem]:min-h-[315px] max-[75rem]:px-3.5 max-[75rem]:pt-[18px] max-[75rem]:pb-[15px] max-[56.25rem]:min-h-[300px] max-[37.5rem]:min-h-[305px] max-[37.5rem]:px-4 max-[37.5rem]:pt-[19px] max-[37.5rem]:pb-4 max-[37.5rem]:last:col-span-full max-[37.5rem]:last:min-h-[280px] max-[23.1875rem]:px-3';
const cardIcon = 'mb-[19px] grid size-10 shrink-0 place-items-center rounded-[50%] bg-(--market-icon) text-[29px] leading-none font-normal text-[#f5fff7] [box-shadow:inset_0_1px_2px_#ffffff24] max-[37.5rem]:mb-4 max-[37.5rem]:size-[37px] max-[37.5rem]:text-[27px]';
const cardTitle = 'text-[clamp(15px,1.25vw,20px)] leading-[1.25] font-medium tracking-[-.35px] text-(--brand-ink) max-[56.25rem]:text-[19px] max-[37.5rem]:text-[18px] max-[23.1875rem]:text-[16px]';
const cardText = 'mt-3 min-h-[62px] text-[clamp(10px,.85vw,13px)] leading-[1.75] text-(--brand-muted) max-[75rem]:text-[11px] max-[56.25rem]:min-h-12 max-[56.25rem]:text-[12px] max-[37.5rem]:mt-2.5 max-[37.5rem]:min-h-[57px] max-[37.5rem]:text-[11px] max-[37.5rem]:[article:last-child>&]:min-h-0 max-[23.1875rem]:text-[10px]';
const coverage = 'my-5 text-[clamp(10px,.8vw,12px)] leading-[1.5] whitespace-nowrap text-[color-mix(in_srgb,var(--market-color)_72%,#111827)] max-[56.25rem]:text-[11px] max-[37.5rem]:my-[15px] max-[37.5rem]:text-[10px]';
const chart = 'mt-auto block h-[62px] w-full overflow-visible text-(--market-color) max-[37.5rem]:[article:last-child>&]:h-[70px]';

/** navigation.js opens and closes the market directory dialog. */
export default function GlobalMarkets() {
  return (
    <section id="global-markets" aria-labelledby="global-markets-heading" className="relative z-2 bg-(--brand-paper) px-[clamp(24px,3vw,56px)] pt-[65px] pb-[35px] text-(--brand-ink) max-[56.25rem]:px-[26px] max-[56.25rem]:pt-11 max-[56.25rem]:pb-[30px] max-[37.5rem]:px-5 max-[37.5rem]:pt-10 max-[37.5rem]:pb-[26px] max-[23.1875rem]:px-4">
      <div className="mx-auto grid max-w-[1740px] grid-cols-[minmax(230px,1.65fr)_repeat(5,minmax(0,1fr))] gap-[clamp(12px,1.25vw,22px)] max-[75rem]:grid-cols-5 max-[75rem]:gap-3.5 max-[56.25rem]:grid-cols-3 max-[37.5rem]:grid-cols-2 max-[37.5rem]:gap-3">
        <div className="self-center pt-1.5 pr-[13px] pb-[5px] max-[75rem]:col-span-full max-[75rem]:mb-3 max-[75rem]:grid max-[75rem]:grid-cols-[1fr_1fr] max-[75rem]:gap-[30px] max-[75rem]:pr-0 max-[56.25rem]:mb-[15px] max-[37.5rem]:mb-[17px] max-[37.5rem]:block">
          <div>
            <p className={eyebrow}>GLOBAL MARKETS</p>
            <h2 id="global-markets-heading" className="mt-[15px] text-[clamp(24px,2vw,36px)] leading-[1.2] font-medium tracking-[-.75px] max-[75rem]:text-[30px] max-[37.5rem]:mt-3">Trade a Wide Range<br />of Global Markets</h2>
          </div>
          <div className="mt-[22px] max-[75rem]:mt-0 max-[37.5rem]:mt-[19px]">
            <p className="max-w-[290px] text-[13px] leading-[1.75] text-(--brand-muted) max-[75rem]:max-w-[390px] max-[37.5rem]:max-w-[360px] max-[37.5rem]:text-[12px]">From forex and stocks to crypto and commodities, explore the markets that matter to you in one connected trading experience.</p>
            <button className="mt-[22px] inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-4 rounded-md border border-[#b899f559] bg-(--brand-primary) px-[18px] text-[11px] font-medium text-(--brand-white) [box-shadow:0_6px_20px_#7543d61f] [transition:background_.2s,box-shadow_.2s] motion-reduce:[transition:none] [&:hover]:bg-(--brand-primary-hover) [&:hover]:[box-shadow:0_5px_22px_#6ac45926] max-[37.5rem]:mt-[19px]" id="view-all-markets" type="button">View All Markets <span className="text-[17px] leading-none" aria-hidden="true">→</span></button>
          </div>
        </div>
        {markets.map(market => (
          <article key={market.key} className={`${card} ${tones[market.key]}`}>
            <span className={cardIcon} aria-hidden="true">{icons[market.key]}</span>
            <h3 className={cardTitle}>{market.title}</h3>
            <p className={cardText}>{market.text}</p>
            <p className={coverage}><strong className="mr-0.5 font-medium text-(--brand-ink)">{market.count}</strong>{` ${market.unit}`}</p>
            <svg className={chart} viewBox="0 0 160 64" fill="none" aria-hidden="true">
              <defs><linearGradient id={`${market.key}-chart-fill`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".17" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
              <path d={`${market.line}V64H0Z`} fill={`url(#${market.key}-chart-fill)`} />
              <path d={market.line} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </article>
        ))}
      </div>
      <p className="mx-auto mt-[19px] max-w-[1740px] text-right text-[8px] tracking-[.2px] text-[#7b8593] max-[37.5rem]:text-left max-[37.5rem]:text-[7px]">Sample coverage · Chart visuals are illustrative.</p>
      <dialog className="fixed inset-0 m-auto max-h-[calc(100svh_-_48px)] w-[calc(100%_-_44px)] max-w-[1050px] overflow-auto rounded-[18px] border border-(--brand-border) bg-(--brand-white) px-[35px] pt-[42px] pb-9 text-(--brand-ink) [box-shadow:0_35px_120px_#14233840] backdrop:bg-[#19233388] backdrop:[backdrop-filter:blur(6px)] max-[37.5rem]:w-[calc(100%_-_28px)] max-[37.5rem]:px-[22px] max-[37.5rem]:pb-[26px]" id="market-directory" aria-labelledby="market-directory-heading">
        <button className="absolute top-[13px] right-[15px] grid size-8 cursor-pointer place-items-center rounded-[50%] border border-[#dde4ed] bg-[#f5f7fa] text-[23px] leading-none text-[#536174]" id="market-directory-close" type="button" aria-label="Close market directory">×</button>
        <p className={eyebrow}>GLOBAL MARKETS</p>
        <h2 id="market-directory-heading" className="mt-3 text-[clamp(28px,3vw,38px)] font-medium tracking-[-1px]">Find your market.</h2>
        <p className="mt-3 text-[12px] leading-[1.6] text-(--brand-muted)">Explore a sample selection across five asset classes.</p>
        <div className="mt-[30px] grid grid-cols-5 gap-3.5 max-[56.25rem]:grid-cols-3 max-[37.5rem]:grid-cols-2 max-[37.5rem]:gap-2.5">
          {directory.map(group => (
            <div key={group.key} className={`rounded-[10px] border border-[#e4e9f0] bg-[#f7f9fc] px-4 py-5 max-[37.5rem]:px-[13px] max-[37.5rem]:py-[17px] ${tones[group.key]}`}>
              <h3 className="text-[14px] font-medium text-[color-mix(in_srgb,var(--market-color)_72%,#111827)]">{group.title}</h3>
              <ul className="mt-5 flex list-none flex-col gap-3 text-[11px] text-[#5f6b7a]">
                {group.items.map(item => <li key={item} className="text-(--brand-muted)">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </dialog>
    </section>
  );
}
