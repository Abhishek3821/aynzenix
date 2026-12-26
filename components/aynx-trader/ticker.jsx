// Market ticker along the bottom of the hero. src/aynx-trader.js duplicates the list and nudges the prices.
const quotes = [
  ['EUR/USD', '1.0842', '+0.24%'], ['GBP/USD', '1.2716', '-0.11%'], ['USD/JPY', '156.42', '+0.18%'], ['XAU/USD', '2,381.6', '+0.37%'],
  ['XAG/USD', '28.94', '+0.62%'], ['US 500', '5,214.3', '-0.28%'], ['US TECH 100', '18,206', '-0.19%'], ['GER 40', '18,492', '+0.21%'],
  ['BRENT', '82.47', '-0.41%'], ['NAT GAS', '2.318', '+1.05%'], ['BTC/USD', '64,120', '+1.82%'], ['ETH/USD', '3,152.4', '-0.73%'],
];

const change = 'text-[12px] not-italic before:mr-[4px] before:text-[9px]';
const up = `${change} text-[#3acac8] before:content-['▲']`;
const down = `${change} text-[#dc7d9e] before:content-['▼']`;

export default function Ticker() {
  return (
    <div
      className={[
        'at-tick group/tick relative overflow-hidden border-t border-[#ffffff14] bg-[#ffffff05] py-[11px]',
        'mx-[calc(-1*clamp(20px,3.5vw,64px))] mt-[clamp(10px,1.6vh,18px)] mb-[calc(-1*clamp(14px,2vh,24px))]',
        'max-md:mx-[-18px] max-md:mt-[14px] max-md:mb-[-20px] max-md:py-[9px]',
        '[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]',
        'animate-trader-fade-up motion-safe:[animation-delay:.8s] motion-reduce:animate-none',
      ].join(' ')}
      aria-hidden="true"
    >
      <ul className="at-tick-track flex w-max animate-trader-tick group-[:hover]/tick:[animation-play-state:paused] motion-reduce:animate-none">
        {quotes.map(([symbol, price, move]) => (
          <li key={symbol} className="flex items-baseline gap-[10px] border-r border-[#ffffff12] px-[28px] text-[13px] whitespace-nowrap tabular-nums max-md:px-[18px] max-md:text-[12px]">
            <b className="font-semibold tracking-[.02em] text-white">{symbol}</b>
            <span className="at-tick-p text-[#c9c2d8] [transition:color_.5s] [&.is-down]:text-(--brand-negative) [&.is-down]:[transition:none] [&.is-up]:text-(--brand-cyan) [&.is-up]:[transition:none]">{price}</span>
            <em className={move.startsWith('+') ? up : down}>{move}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}
