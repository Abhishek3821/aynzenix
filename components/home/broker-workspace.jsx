/** The example trading workspace shown in broker.jsx. All prices and balances are example data. */
const up = 'text-[#3fdcc4]';
const down = 'text-[#ff8fb3]';
const quiet = 'text-[#a9a3c2]';
const panel = 'rounded-[16px] border border-[#ffffff14] bg-[#17152a]';

// A fixed number sequence, so the server and the browser draw the same candles.
const candles = (() => {
  let seed = 41;
  const next = () => { seed = (seed * 1103 + 12345) % 65536; return seed / 65536; };
  const list = [];
  let price = 65980;
  for (let i = 0; i < 46; i++) {
    const open = price;
    const drift = i < 10 ? 28 : i < 17 ? -34 : i < 32 ? 62 : i < 38 ? -30 : 48;
    const close = Math.round(open + drift + (next() - .5) * 190);
    list.push({ open, close, high: Math.round(Math.max(open, close) + next() * 85), low: Math.round(Math.min(open, close) - next() * 85), volume: Math.round(24 + next() * 76) });
    price = close;
  }
  // Lean the walk so that it ends on the price shown everywhere else.
  const gap = 67432 - price;
  return list.map((candle, i) => {
    const before = Math.round((gap * i) / 46), after = Math.round((gap * (i + 1)) / 46);
    return { ...candle, open: candle.open + before, close: candle.close + after, high: candle.high + Math.max(before, after), low: candle.low + Math.min(before, after) };
  });
})();
const highest = Math.max(68050, ...candles.map(candle => candle.high)) + 60;
const lowest = Math.min(...candles.map(candle => candle.low)) - 60;
const at = price => Number((((highest - price) / (highest - lowest)) * 100).toFixed(2));
const step = 100 / candles.length;
const average = candles.map((_, index) => {
  const slice = candles.slice(Math.max(0, index - 6), index + 1);
  return `${(index * step + step / 2).toFixed(2)} ${at(slice.reduce((sum, candle) => sum + candle.close, 0) / slice.length)}`;
}).join('L');
const gridPrices = [66000, 66500, 67000, 67500, 68000].filter(price => price > lowest && price < highest);

const markets = [
  ['EUR/USD', '1.0842', '+0.24%', '0 14 8 11 16 13 24 8 32 10 40 6 48 7 56 3'],
  ['BTC/USD', '67,432', '+1.82%', '0 16 8 14 16 15 24 9 32 11 40 5 48 6 56 2'],
  ['XAU/USD', '2,318', '+0.37%', '0 12 8 14 16 10 24 11 32 7 40 9 48 5 56 5'],
  ['NAS100', '18,246', '−0.32%', '0 4 8 6 16 3 24 8 32 7 40 12 48 10 56 14'],
  ['GBP/USD', '1.2648', '+0.18%', '0 13 8 10 16 12 24 9 32 9 40 7 48 8 56 5'],
  ['ETH/USD', '3,421', '−0.64%', '0 3 8 5 16 4 24 9 32 8 40 13 48 12 56 15'],
];
const tone = change => (change.startsWith('+') ? up : down);

function Chart() {
  return (
    <div className="relative min-h-0 flex-1">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 left-0 h-full w-[calc(100%-68px)]" aria-hidden="true">
        {gridPrices.map(price => <path key={price} d={`M0 ${at(price)}H100`} stroke="#ffffff12" vectorEffect="non-scaling-stroke" />)}
        {[20, 40, 60, 80].map(x => <path key={x} d={`M${x} 0V100`} stroke="#ffffff0b" vectorEffect="non-scaling-stroke" />)}
        {candles.map((candle, index) => {
          const color = candle.close >= candle.open ? '#2fc9b2' : '#f0709a';
          const x = Number((index * step).toFixed(2));
          return (
            <g key={index} fill={color} stroke={color}>
              <rect x={x + .4} y={100 - candle.volume * .16} width={step - .8} height={candle.volume * .16} opacity=".28" stroke="none" />
              <path d={`M${(x + step / 2).toFixed(2)} ${at(candle.high)}V${at(candle.low)}`} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <rect x={x + .35} y={at(Math.max(candle.open, candle.close))} width={step - .7} height={Math.max(.5, Number(Math.abs(at(candle.open) - at(candle.close)).toFixed(2)))} stroke="none" />
            </g>
          );
        })}
        <path d={`M${average}`} fill="none" stroke="#b899f5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {gridPrices.filter(price => Math.abs(price - 67432) > 150).map(price => <span key={price} style={{ top: `${at(price)}%` }} className={`absolute right-3 -translate-y-1/2 text-[13px] tabular-nums ${quiet}`}>{price.toLocaleString('en-US')}</span>)}
      <Level price={67432} label="" color="#2fc9b2" ink="#06251f" />
      <Level price={68000} label="Take profit" color="#2fc9b2" ink="#06251f" view="chart" />
      <Level price={66700} label="Stop loss" color="#f0709a" ink="#33071a" view="chart" />
      <Level price={67400} label="Your alert" color="#b899f5" ink="#1d0f3d" view="alerts" />
    </div>
  );
}

/** With `view`, the line only shows while that feature is selected. */
function Level({ price, label, color, ink, view }) {
  const shown = { chart: 'opacity-0 group-data-[view=chart]/stage:opacity-100', alerts: 'opacity-0 group-data-[view=alerts]/stage:opacity-100' }[view] ?? 'group-data-[view=alerts]/stage:opacity-0';
  return (
    <div style={{ top: `${at(price)}%`, '--c': color, '--i': ink }} className={`absolute inset-x-0 border-t border-dashed border-(--c) [transition:opacity_.4s_.25s] motion-reduce:[transition:none] ${shown}`}>
      {label && <span className="absolute left-3 -translate-y-1/2 rounded-[8px] bg-(--c) px-2.5 py-1 text-[14px] font-semibold text-(--i)">{label}</span>}
      <span className="absolute right-1.5 -translate-y-1/2 rounded-[7px] bg-(--c) px-1.5 py-0.5 text-[13px] font-semibold text-(--i) tabular-nums">{price.toLocaleString('en-US')}</span>
    </div>
  );
}

const lift = '[transition:transform_.8s_cubic-bezier(.2,.8,.2,1)] motion-reduce:[transition:none]';
const field = 'flex items-center justify-between rounded-[10px] bg-[#0f0d1e] px-3 py-2.5 text-[14px]';

export function Terminal() {
  return (
    <div className="flex h-full flex-col gap-2 rounded-[24px] border border-[#ffffff1f] bg-[#0c0a18] p-2 text-white [box-shadow:0_50px_90px_-20px_#2b1564a6,0_0_0_1px_#0c0a18] [transform-style:preserve-3d]">
      <div className={`${panel} ${lift} flex h-14 shrink-0 items-center gap-5 px-4 group-data-[view=design]/stage:[transform:translateZ(60px)_translateY(-10px)]`}>
        <img src="/images/aynzenixLogo2-BY5WS16M.webp" alt="" width="1024" height="1024" className="size-10 shrink-0 object-contain" loading="lazy" decoding="async" />
        <b className="text-[17px] font-semibold whitespace-nowrap">BTC/USD</b>
        <span className="text-[17px] font-semibold tabular-nums">67,432 <span className={`ml-1 text-[14px] ${up}`}>+1.82%</span></span>
        <span className="ml-auto flex gap-1 text-[14px] max-lg:hidden">{['15m', '1h', '4h', '1d'].map(item => <span key={item} className={`rounded-[8px] px-3 py-1.5 ${item === '1h' ? 'bg-[#7543d6] font-semibold' : quiet}`}>{item}</span>)}</span>
      </div>
      <div className="flex min-h-0 flex-1 gap-2 [transform-style:preserve-3d]">
        <div className={`${panel} ${lift} w-[230px] shrink-0 overflow-hidden p-2 group-data-[view=design]/stage:[transform:translateZ(75px)_translateX(-12px)_translateY(14px)] max-xl:hidden`}>
          <span className="block px-2.5 pt-2 pb-2 text-[15px] font-semibold">Markets</span>
          {markets.map(([pair, price, change, spark]) => (
            <div key={pair} className={`grid grid-cols-[1fr_auto] items-center gap-x-2 rounded-[11px] px-2.5 py-2 ${pair === 'BTC/USD' ? 'bg-[#7543d64d]' : ''}`}>
              <span className="text-[14px] font-semibold">{pair}</span><span className="text-right text-[14px] tabular-nums">{price}</span>
              <svg width="58" height="18" viewBox="-1 0 58 18" fill="none" aria-hidden="true"><polyline points={spark} stroke={change.startsWith('+') ? '#2fc9b2' : '#f0709a'} strokeWidth="1.6" strokeLinejoin="round" /></svg>
              <span className={`text-right text-[13px] tabular-nums ${tone(change)}`}>{change}</span>
            </div>
          ))}
        </div>
        <div className={`${panel} ${lift} flex min-w-0 flex-1 flex-col overflow-hidden group-data-[view=design]/stage:[transform:translateZ(30px)]`}><Chart /></div>
        <div className={`${panel} ${lift} flex w-[232px] shrink-0 flex-col gap-2 overflow-hidden p-3 group-data-[view=design]/stage:[transform:translateZ(75px)_translateX(12px)_translateY(14px)] max-lg:hidden`}>
          <span className="grid grid-cols-2 gap-1 rounded-[11px] bg-[#0f0d1e] p-1 text-center text-[15px] font-semibold"><span className="rounded-[8px] bg-[#2fc9b2] py-2 text-[#06251f]">Buy</span><span className={`py-2 ${quiet}`}>Sell</span></span>
          {[['Amount', '0.05 BTC'], ['Price', '67,432'], ['Take profit', '68,000'], ['Stop loss', '66,700']].map(([label, value]) => <span key={label} className={field}><span className={quiet}>{label}</span><b className="font-semibold tabular-nums">{value}</b></span>)}
          <span className={`${field} mt-auto [@media(max-height:780px)]:hidden`}><span className={quiet}>Order value</span><b className="font-semibold tabular-nums">$3,371.60</b></span>
          <span className="rounded-[11px] bg-[#2fc9b2] [@media(max-height:780px)]:mt-auto py-3 text-center text-[15px] font-semibold text-[#06251f]">Place buy order</span>
        </div>
      </div>
    </div>
  );
}

export function Phone() {
  return (
    <div className="h-full rounded-[44px] border border-[#ffffff30] bg-[#0c0a18] p-2 text-white [box-shadow:0_40px_70px_-10px_#2b1564b3]">
      <div className="flex h-full flex-col overflow-hidden rounded-[36px] bg-[#17152a] p-3.5 [background:radial-gradient(ellipse_at_50%_0,#7543d680,transparent_55%),#17152a]">
        <span className="mx-auto mb-3 block h-[22px] w-[84px] shrink-0 rounded-full bg-[#0c0a18]" />
        <span className="px-1 text-[14px] text-[#cfc7e8]">BTC/USD</span>
        <b className="px-1 text-[34px] leading-[1.1] font-semibold tracking-[-.035em] tabular-nums">67,432</b>
        <span className={`px-1 text-[14px] font-semibold ${up}`}>+1.82% today</span>
        <svg viewBox="0 0 240 90" preserveAspectRatio="none" className="-mx-3.5 mt-2 h-[84px] w-[calc(100%+28px)] shrink-0" aria-hidden="true">
          <path d="M0 74 18 66 34 70 52 52 70 58 88 40 106 47 124 34 142 44 160 26 178 32 196 18 214 24 240 8V90H0Z" fill="#7543d659" />
          <path d="M0 74 18 66 34 70 52 52 70 58 88 40 106 47 124 34 142 44 160 26 178 32 196 18 214 24 240 8" fill="none" stroke="#b899f5" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="my-3 grid shrink-0 grid-cols-2 gap-2 text-center text-[15px] font-semibold"><span className="rounded-[12px] bg-[#f0709a] py-2.5 text-[#33071a]">Sell</span><span className="rounded-[12px] bg-[#2fc9b2] py-2.5 text-[#06251f]">Buy</span></span>
        {markets.filter(([pair]) => pair !== 'BTC/USD').map(([pair, price, change]) => (
          <span key={pair} className="flex shrink-0 items-center justify-between border-t border-[#ffffff14] px-1 py-2.5 text-[14px]"><b className="font-semibold">{pair}</b><span className="tabular-nums">{price} <span className={`ml-1 ${tone(change)}`}>{change}</span></span></span>
        ))}
      </div>
    </div>
  );
}

export function Account({ name, currency, balance, className }) {
  return (
    <div className={`relative flex aspect-[1.6] flex-col justify-between overflow-hidden rounded-[22px] p-5 [box-shadow:0_30px_55px_-12px_#2b1564a6] before:absolute before:-top-[60%] before:-right-[25%] before:aspect-square before:w-[85%] before:rounded-full before:border-[26px] before:border-[#ffffff1f] before:content-[''] ${className}`}>
      <span className="relative flex items-center justify-between text-[16px] font-semibold"><span>{name}</span><span>{currency}</span></span>
      <span className="relative"><span className="block text-[14px]">Practice balance</span><b className="text-[clamp(24px,2vw,34px)] leading-[1.15] font-semibold tracking-[-.03em] tabular-nums">{balance}</b></span>
    </div>
  );
}

export function Alert() {
  return (
    <div className="flex items-center gap-3.5 rounded-[20px] bg-white p-4 text-(--brand-ink) [box-shadow:0_30px_55px_-12px_#2b1564a6]">
      <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-(--brand-primary) text-white">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9M10 20a2.2 2.2 0 0 0 4 0" /></svg>
      </span>
      <span><b className="block text-[16px] leading-tight font-semibold">BTC/USD passed 67,400</b><span className="mt-1 block text-[14px] text-[#5f5972]">You asked to be told at this price.</span></span>
    </div>
  );
}
