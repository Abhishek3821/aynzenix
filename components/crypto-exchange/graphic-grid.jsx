'use client';

import { useState } from 'react';

const icons = {
  BTC: <text x="12" y="17.2" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">₿</text>,
  ETH: <path d="M12 4 7 12.2l5 3 5-3zM7.4 13.8 12 20l4.600-6.200L12 16.600z" fill="#fff" />,
  SOL: <path d="M8.600 6.500H18l-2.600 2.600H6zM6 10.700h9.400l2.600 2.600H8.600zM8.600 14.900H18l-2.600 2.600H6z" fill="#fff" />,
  XRP: <path d="M6.500 6.500 10 10a2.800 2.800 0 0 0 4 0l3.500-3.500M6.500 17.500 10 14a2.800 2.800 0 0 1 4 0l3.500 3.500" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />,
};

// Example prices. `line` is the day's price as a share of its range, 0 to 1.
const coins = [
  { code: 'BTC', name: 'Bitcoin', price: 64250, digits: 2, change: 2.4, color: '#e08a1e', line: [.12, .2, .16, .3, .26, .38, .34, .3, .44, .52, .47, .6, .56, .5, .62, .72, .66, .78, .74, .86, .8, .92] },
  { code: 'ETH', name: 'Ethereum', price: 3180.4, digits: 2, change: 1.1, color: '#5b6fe0', line: [.4, .34, .44, .5, .42, .36, .28, .34, .46, .42, .54, .6, .55, .64, .58, .52, .6, .7, .66, .74, .7, .78] },
  { code: 'SOL', name: 'Solana', price: 148.25, digits: 2, change: 4.7, color: '#8a4be0', line: [.08, .1, .18, .15, .13, .22, .3, .26, .24, .36, .5, .46, .58, .55, .64, .6, .7, .8, .76, .72, .88, .95] },
  { code: 'XRP', name: 'XRP', price: .612, digits: 4, change: -1.8, color: '#44597a', line: [.86, .9, .82, .76, .8, .7, .72, .62, .66, .58, .48, .54, .5, .4, .44, .36, .4, .3, .24, .3, .2, .22] },
];

// The colour a visitor can give the example exchange: [name, tile, bright line on dark].
const brands = [['Violet', '#7543d6', '#b693ff'], ['Teal', '#167a7c', '#4fe0c0'], ['Rose', '#b2386f', '#ff8fb3'], ['Blue', '#3357c4', '#8fb0ff']];
// How the example portfolio is split, in percent.
const shares = { BTC: 45, ETH: 25, SOL: 20, XRP: 10 };

const money = (value, digits) => value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const focus = 'cursor-pointer focus-visible:[outline:2px_solid_#cbb6ff] focus-visible:[outline-offset:2px]';

/** A smooth line through the points, in a 100 by 100 box. */
function linePath(line) {
  const points = line.map((value, i) => [i / (line.length - 1) * 100, 92 - value * 80]);
  return points.reduce((path, [x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const [px, py] = points[i - 1], middle = (px + x) / 2;
    return `${path}C${middle.toFixed(2)} ${py.toFixed(2)} ${middle.toFixed(2)} ${y.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`;
  }, '');
}

function Icon({ coin, className = 'size-9' }) {
  return <svg viewBox="0 0 24 24" className={`${className} shrink-0 rounded-full`} style={{ background: coin.color }} aria-hidden="true">{icons[coin.code]}</svg>;
}

const tile = 'relative min-h-0 min-w-0 overflow-hidden rounded-[24px] max-lg:rounded-[20px]';
const pad = 'p-[clamp(12px,1.15vw,20px)]';
const label = 'text-[15px] leading-[1.3] font-semibold';

/** Pictures of a branded exchange. Picking a coin or a brand colour updates every tile that uses it. */
export default function GraphicGrid() {
  const [code, setCode] = useState('BTC');
  const [brand, setBrand] = useState(0);
  const [buying, setBuying] = useState(true);
  const coin = coins.find(item => item.code === code), path = linePath(coin.line);
  const [, solid, bright] = brands[brand], units = 500 / coin.price;
  const pay = ['500', 'USD'], get = [units.toFixed(units >= 100 ? 1 : 5), code];
  const rows = buying ? [pay, get] : [get, pay];
  let start = 0;

  return (
    <div className="grid h-full max-h-[660px] min-h-0 min-w-0 grid-cols-3 grid-rows-[repeat(3,minmax(0,1fr))] gap-[clamp(9px,.85vw,14px)] max-lg:mx-auto max-lg:w-full max-lg:max-w-[760px] max-md:grid-cols-2 max-md:grid-rows-[minmax(0,1.35fr)_minmax(0,1fr)]" role="group" aria-label="Pictures of an example exchange with your brand">

      <div className={`${tile} col-span-2 row-span-2 flex flex-col border border-[#e2e5f02e] bg-[linear-gradient(160deg,#2b3448,#151824_60%)] max-md:row-span-1`}>
        <div className={`${pad} flex shrink-0 items-start gap-3 pb-0!`}>
          <div className="min-w-0">
            <p className="text-[15px] leading-[1.3] text-[#d5dbe8]">{coin.name}, example price</p>
            <p className="text-[clamp(23px,2.3vw,40px)] leading-[1.15] font-semibold tracking-[-.035em] tabular-nums">${money(coin.price, coin.digits)}</p>
          </div>
        </div>
        <div className="relative mb-[74px] min-h-0 flex-1 max-md:mb-[66px]">
          <svg key={code} viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full motion-safe:animate-[exchange-reveal_.9s_cubic-bezier(.2,.7,.2,1)]" role="img" aria-label={`Example ${coin.name} price today, ${coin.change > 0 ? 'rising' : 'falling'}`}>
            <defs><linearGradient id="exchange-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor={bright} stopOpacity=".5" /><stop offset="1" stopColor={bright} stopOpacity="0" /></linearGradient></defs>
            <path d={`${path}V100H0Z`} fill="url(#exchange-fill)" />
            <path d={path} fill="none" stroke={bright} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="absolute right-3 bottom-3 left-3 flex gap-1.5 rounded-[17px] border border-[#e2e5f02e] bg-[#12141fcc] p-1.5 backdrop-blur-[10px]">
          {coins.map(item => (
            <button key={item.code} type="button" aria-pressed={item.code === code} aria-label={item.name} onClick={() => setCode(item.code)} className={`${focus} flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-2 rounded-[12px] text-[15px] font-semibold [transition:background-color_.2s] motion-reduce:[transition:none] max-md:min-h-[40px] ${item.code === code ? 'bg-white text-[#12141f]' : 'text-white hover:bg-[#cfddf226]'}`}>
              <Icon coin={item} className="size-6" /><span className="max-xl:hidden md:max-lg:inline">{item.code}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={`${tile} ${pad} flex flex-col justify-between [transition:background-color_.35s] motion-reduce:[transition:none]`} style={{ background: solid }}>
        <svg viewBox="0 0 200 200" className="pointer-events-none absolute -top-[30%] left-[46%] h-[125%] max-w-none" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="16" aria-hidden="true"><circle cx="100" cy="100" r="28" /><circle cx="100" cy="100" r="58" /><circle cx="100" cy="100" r="88" /></svg>
        <p className="relative text-[clamp(19px,1.75vw,30px)] leading-[1.05] font-semibold tracking-[-.035em]">Branded For You.</p>
        <div className="relative flex gap-1" role="group" aria-label="Brand colour">
          {brands.map(([name, color], i) => (
            <button key={name} type="button" aria-label={name} aria-pressed={i === brand} onClick={() => setBrand(i)} className={`${focus} grid size-[30px] place-items-center rounded-full border-2 ${i === brand ? 'border-white' : 'border-transparent hover:border-white/50'}`}>
              <span className="size-5 rounded-full border border-white/70" style={{ background: color }} />
            </button>
          ))}
        </div>
      </div>

      <div className={`${tile} ${pad} row-span-2 flex flex-col bg-[#e9e4f7] text-[#1c1a2b] max-md:hidden`}>
        
        <svg viewBox="0 0 120 120" className="my-2 min-h-0 w-full flex-1" role="img" aria-label="Example portfolio: Bitcoin 45%, Ethereum 25%, Solana 20%, XRP 10%">
          {coins.map(item => {
            const from = start, size = shares[item.code]; start += size;
            return <circle key={item.code} cx="60" cy="60" r="44" fill="none" pathLength="100" stroke={item.color} strokeWidth={item.code === code ? 22 : 14} strokeDasharray={`${size - 1.6} 100`} strokeDashoffset={-from} transform="rotate(-90 60 60)" className="[transition:stroke-width_.3s] motion-reduce:[transition:none]" />;
          })}
          <text x="60" y="68" textAnchor="middle" fontSize="23" fontWeight="700" letterSpacing="-1" fill="#1c1a2b">{shares[code]}%</text>
        </svg>
        <ul className="grid shrink-0 grid-cols-2 gap-x-2 gap-y-1 text-[14px] leading-[1.35]">
          {coins.map(item => <li key={item.code} className={`flex items-center gap-1.5 ${item.code === code ? 'font-bold' : 'text-[#4c4961]'}`}><span className="size-2.5 shrink-0 rounded-full" style={{ background: item.color }} />{item.code}</li>)}
        </ul>
      </div>

      <div className={`${tile} ${pad} flex flex-col justify-center gap-1.5 bg-[#b9ebe2] text-[#0c2f31]`}>
        {rows.map(([value, unit], i) => (
          <p key={i} className="flex min-h-0 flex-1 items-center justify-between gap-1 rounded-[14px] bg-white/75 px-3 text-[clamp(16px,1.35vw,23px)] font-semibold tracking-[-.02em] tabular-nums"><span className="truncate">{value}</span><span className="text-[15px] tracking-normal">{unit}</span></p>
        ))}
        <button type="button" aria-label="Swap the two currencies" onClick={() => setBuying(!buying)} className={`${focus} absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full border-4 border-[#b9ebe2] bg-[#0c2f31] text-white hover:bg-[#165054]`}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 4v15M4 15l4 4 4-4M16 20V5M12 9l4-4 4 4" /></svg>
        </button>
      </div>

      <div className={`${tile} ${pad} flex flex-col justify-end border border-[#e2e5f02e] bg-[#1a1c2a] max-md:hidden`}>
        <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full [mask-image:linear-gradient(#000_58%,transparent_78%)]" aria-hidden="true">
          {[24, 46, 70, 96].map((r, i) => <circle key={r} cx="100" cy="42" r={r} fill="none" stroke={bright} strokeOpacity={.6 - i * .14} strokeWidth="1.5" />)}
          <circle cx="100" cy="42" r="24" fill={solid} />
          <path d="M100 30a8 8 0 0 0-8 8c0 7-3 8-3 10h22c0-2-3-3-3-10a8 8 0 0 0-8-8zM97 51.500a3.200 3.200 0 0 0 6 0" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        
      </div>
    </div>
  );
}
