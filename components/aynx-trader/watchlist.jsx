const rows = [
  ['EUR/USD', 'Forex', '1.0842', '+0.24%', '0.0,26.0 9.3,21.2 18.7,23.1 28.0,16.4 37.3,17.4 46.7,11.6 56.0,13.5 65.3,6.8 74.7,7.8 84.0,2.0'],
  ['XAU/USD', 'Metals', '2,381.6', '+0.37%', '0.0,26.0 9.3,22.0 18.7,18.0 28.0,20.4 37.3,14.0 46.7,10.8 56.0,13.2 65.3,7.6 74.7,4.4 84.0,2.0'],
  ['US 500', 'Indices', '5,214.3', '-0.28%', '0.0,2.0 9.3,5.6 18.7,3.2 28.0,10.4 37.3,9.2 46.7,16.4 56.0,14.0 65.3,21.2 74.7,20.0 84.0,26.0'],
  ['BRENT', 'Energies', '82.47', '-0.41%', '0.0,6.0 9.3,2.0 18.7,7.3 28.0,11.3 37.3,8.7 46.7,16.7 56.0,14.0 65.3,22.0 74.7,24.7 84.0,26.0'],
  ['BTC/USD', 'Crypto', '64,120', '+1.82%', '0.0,26.0 9.3,21.2 18.7,22.6 28.0,16.4 37.3,18.5 46.7,12.3 56.0,7.5 65.3,9.5 74.7,4.7 84.0,2.0'],
];

const line = '26.1,121.9 52.2,127.0 78.3,111.8 104.3,116.9 130.4,99.2 156.5,104.3 182.6,109.3 208.7,91.7 234.8,96.7 260.9,81.6 287.0,86.6 313.0,69.0 339.1,74.0 365.2,76.5 391.3,58.9 417.4,63.9 443.5,48.8 469.6,53.8 495.7,36.2 521.7,41.2 547.8,26.1 573.9,31.1';
const area = `M0,140 L0.0,132.0 ${line.split(' ').map(point => `L${point}`).join(' ')} L600.0,16.0 L600,140 Z`;

const grid = 'grid grid-cols-[1.3fr_1fr_.9fr_.8fr] items-center gap-[14px] max-md:grid-cols-[1fr_70px_auto] max-md:gap-[10px]';
const row = `${grid} rounded-[14px] border px-[16px] py-[13px] [transition:background_.25s,border-color_.25s] [&:hover]:bg-[#ffffff0f] max-md:p-[12px]`;
const chip = '[justify-self:end] rounded-[8px] px-[9px] py-[4px] text-right text-[12px] font-semibold tabular-nums';
const rise = `${chip} bg-[#3acac81f] text-(--brand-cyan)`;
const fall = `${chip} bg-[#dc7d9e1f] text-(--brand-negative)`;
const right = '[justify-self:end] text-right';

export default function Watchlist() {
  return (
    <>
      <div className="mt-[clamp(24px,3.4vh,40px)] rounded-[18px] border border-[#ffffff12] bg-[linear-gradient(180deg,#ffffff0a,#ffffff03)] px-[20px] pt-[20px] pb-[14px] max-md:px-[14px] max-md:pt-[16px] max-md:pb-[12px]" aria-hidden="true">
        <div className="flex items-start justify-between gap-[16px]">
          <span className="grid gap-[3px]"><b className="text-[16px]">EUR/USD</b><small className="text-[12px] text-[#8d86a0]">Euro / US Dollar</small></span>
          <span className="flex items-center gap-[10px] text-[clamp(24px,2.2vw,34px)] font-semibold tracking-[-.03em] tabular-nums max-md:text-[22px]">1.0842<em className={`${rise} tracking-[0] not-italic`}>+0.24%</em></span>
        </div>
        <svg className="mt-[14px] block h-[clamp(110px,14vh,160px)] w-full" viewBox="0 0 600 140" preserveAspectRatio="none">
          <defs><linearGradient id="at-wl-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3acac8" stopOpacity=".32" /><stop offset="1" stopColor="#3acac8" stopOpacity="0" /></linearGradient></defs>
          <g>{[35, 70, 105].map(y => <line key={y} className="stroke-[#ffffff10] [stroke-dasharray:4_6]" x1="0" y1={y} x2="600" y2={y} />)}</g>
          <path d={area} fill="url(#at-wl-fill)" />
          <polyline points={`0.0,132.0 ${line} 600.0,16.0`} fill="none" stroke="#3acac8" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
        <div className="mt-[10px] flex gap-[6px]">
          {['1H', '1D', '1W', '1M'].map(frame => <span key={frame} className={`rounded-[8px] px-[11px] py-[5px] text-[12px] ${frame === '1D' ? 'bg-[#ffffff14] text-[#f3f0fa]' : 'text-[#8d86a0]'}`}>{frame}</span>)}
        </div>
      </div>
      <div className="mt-auto pt-[22px]" aria-label="Example watchlist" role="img">
        <div className={`${grid} px-[16px] pb-[10px] text-[12px] text-[#6f6984] max-md:hidden`} aria-hidden="true">
          <span>Instrument</span><span>Today</span><span className={right}>Price</span><span className={right}>Change</span>
        </div>
        <ul className="grid gap-[6px]" aria-hidden="true">
          {rows.map(([symbol, market, price, move, points], i) => (
            <li key={symbol} className={`${row} ${i === 0 ? 'border-[#b899f533] bg-[#7543d61f]' : 'border-[#ffffff0d] bg-[#ffffff06]'}`}>
              <span className="grid gap-[2px]"><b className="text-[15px] font-semibold">{symbol}</b><small className="text-[12px] text-[#8d86a0]">{market}</small></span>
              <svg className="h-[28px] w-full max-w-[110px] overflow-visible" viewBox="0 0 84 28" aria-hidden="true">
                <polyline className={`fill-none stroke-2 [stroke-linecap:round] [stroke-linejoin:round] ${move.startsWith('+') ? 'stroke-(--brand-cyan)' : 'stroke-(--brand-negative)'}`} points={points} />
              </svg>
              <span className={`${right} text-[15px] tabular-nums max-md:hidden`}>{price}</span>
              <span className={move.startsWith('+') ? rise : fall}>{move}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
