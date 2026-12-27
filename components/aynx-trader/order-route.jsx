import { h2, section, text } from './styles';

const steps = [
  ['Ticket', 'The trader sets size, stop and target, or trades straight from the chart.'],
  ['Checks', 'Margin and your risk rules are applied before anything leaves the platform.'],
  ['Execution', 'The order is routed to your liquidity setup and filled.'],
  ['Confirmation', 'The position appears instantly, with its fill price, on every device.'],
];

const markets = [
  { symbol: 'EUR/USD', name: 'Euro / US Dollar', price: '1.08419', change: '+0.24%', points: '0,25 10,22 20,26 30,14 40,18 50,9 60,12 72,3' },
  { symbol: 'XAU/USD', name: 'Gold / US Dollar', price: '2,342.80', change: '+0.68%', points: '0,28 10,20 20,23 30,15 40,17 50,6 60,10 72,2' },
  { symbol: 'GBP/USD', name: 'Pound / US Dollar', price: '1.26840', change: '−0.12%', negative: true, points: '0,4 10,12 20,8 30,18 40,14 50,23 60,20 72,28' },
];

// Four columns with a dot travelling along the line; below 1100px the track turns vertical.
const track = [
  'relative grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[24px] max-[68.8125rem]:grid-cols-[1fr] max-[68.8125rem]:gap-[30px] max-[68.8125rem]:pl-[36px]',
  "before:absolute before:top-[7px] before:right-[8px] before:left-[8px] before:h-[2px] before:bg-[linear-gradient(90deg,#b899f566,#3acac866)] before:content-['']",
  'max-[68.8125rem]:before:top-[8px] max-[68.8125rem]:before:right-auto max-[68.8125rem]:before:bottom-[8px] max-[68.8125rem]:before:left-[7px]',
  'max-[68.8125rem]:before:h-auto max-[68.8125rem]:before:w-[2px] max-[68.8125rem]:before:bg-[linear-gradient(180deg,#b899f566,#3acac866)]',
  "after:absolute after:top-[3px] after:left-0 after:h-[10px] after:w-[10px] after:rounded-[50%] after:bg-white after:content-['']",
  'after:[box-shadow:0_0_0_5px_#3acac840,0_0_24px_6px_#3acac8] after:animate-trader-travel',
  'max-[68.8125rem]:after:left-[3px] max-[68.8125rem]:after:animate-trader-travel-y motion-reduce:after:hidden motion-reduce:after:animate-none!',
].join(' ');

const node = 'block h-[16px] w-[16px] rounded-[50%] border-2 max-[68.8125rem]:absolute max-[68.8125rem]:top-[3px] max-[68.8125rem]:left-[-36px]';

export default function OrderRoute() {
  return (
    <section className={`${section} mt-[clamp(72px,11vh,140px)] bg-(--brand-background) text-[#f3f0fa] max-md:mt-[64px]`} aria-labelledby="at-route-heading">
      <div className="grid grid-cols-[1fr_1fr] [align-items:end] gap-[40px] max-md:grid-cols-[1fr] max-md:gap-[18px]">
        <h2 id="at-route-heading" className={h2}>From click to confirmation.</h2>
        <p className={`${text} max-w-[44ch] [justify-self:end] text-[#b4aec4] max-md:[justify-self:start]`}>Every order follows the same short path. Traders see each step on screen, so they always know where their trade is.</p>
      </div>
      <div className="mt-[clamp(48px,8vh,88px)] grid grid-cols-[minmax(260px,330px)_1fr] items-center gap-[clamp(32px,6vw,96px)] max-[68.8125rem]:grid-cols-[minmax(260px,320px)_1fr] max-[68.8125rem]:[align-items:start] max-[68.8125rem]:gap-[clamp(28px,5vw,64px)] max-[40.0625rem]:grid-cols-[1fr] max-[40.0625rem]:gap-[44px]">
        <div className="rounded-[20px] border border-[#ffffff14] bg-[linear-gradient(160deg,#1c1b2c,#12121d)] p-[22px] text-[14px] [box-shadow:0_40px_70px_-40px_#000] max-[40.0625rem]:max-w-[420px] max-[25.0625rem]:p-[18px]" aria-hidden="true">
          <div className="flex items-center justify-between gap-[12px]"><strong className="text-[18px]">Market watch</strong><span className="rounded-full bg-[#3acac81a] px-[10px] py-[5px] text-[10px] tracking-[.08em] text-(--brand-cyan)">DEMO</span></div>
          <p className="mt-[8px] text-[12px] text-[#8d86a0]">Your markets. One clear view.</p>
          <div className="mt-[22px]">
            {markets.map(market => (
              <div key={market.symbol} className="grid grid-cols-[1fr_56px_auto] items-center gap-[10px] border-b border-[#ffffff0f] py-[18px]">
                <div><strong className="text-[14px]">{market.symbol}</strong><span className="mt-[4px] block text-[10px] text-[#8d86a0]">{market.name}</span></div>
                <svg viewBox="0 0 72 32" className={`h-[32px] w-[56px] ${market.negative ? 'text-(--brand-negative)' : 'text-(--brand-cyan)'}`}><polyline points={market.points} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <div className="text-right tabular-nums"><b className="text-[13px] font-medium">{market.price}</b><span className={`mt-[4px] block text-[11px] ${market.negative ? 'text-(--brand-negative)' : 'text-(--brand-cyan)'}`}>{market.change}</span></div>
              </div>
            ))}
          </div>
          <div className="mt-[18px] flex items-center gap-[8px] text-[11px] text-[#a59fb6]"><span className="h-[6px] w-[6px] rounded-full bg-(--brand-cyan)" />Illustrative market overview</div>
        </div>
        <ol className={track}>
          {steps.map(([title, detail], i) => (
            <li key={title} className="relative">
              <span className={`${node} ${i === steps.length - 1 ? 'border-(--brand-cyan) bg-(--brand-cyan)' : 'border-(--brand-violet) bg-(--brand-background)'}`} />
              <h3 className="mt-[26px] text-[22px] font-semibold tracking-[-.02em] max-[68.8125rem]:mt-0 max-[68.8125rem]:text-[20px]">{title}</h3>
              <p className="mt-[10px] text-[15px] leading-[1.65] text-[#a59fb6] max-[68.8125rem]:mt-[6px]">{detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
