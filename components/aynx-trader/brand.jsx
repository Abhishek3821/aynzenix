import { h2, ring, section, text } from './styles';

const accents = [['Violet', '#7543d6'], ['Teal', '#3acac8'], ['Amber', '#e0a43b'], ['Rose', '#e2557a'], ['Blue', '#4b7bec']];

const watch = [
  ['EUR/USD', '1.0842', 'up'], ['XAU/USD', '2,381.6', 'up'], ['US 500', '5,214.3', 'down'], ['BRENT', '82.47', 'down'], ['BTC/USD', '64,120', 'up'],
];

const label = 'mb-[10px] block text-[13px] text-[#8d86a0]';
const fieldset = 'flex flex-wrap gap-[10px]';
const radio = `peer pointer-events-none absolute opacity-0 ${ring} focus-visible:outline-(--brand-primary)`;
const radioRing = 'peer-focus-visible:outline-2 peer-focus-visible:outline-solid peer-focus-visible:outline-(--brand-violet) peer-focus-visible:outline-offset-3';
const action = 'rounded-[10px] p-[12px] text-center text-[13px] font-semibold';
const chart = 'M0 140 L30 128 L55 134 L80 110 L110 118 L140 92 L165 100 L195 76 L225 84 L255 60 L285 70 L315 48 L345 56 L375 34 L400 40';

// src/aynx-trader.js updates the name and logo, sets --accent on the section and toggles is-light on the preview.
export default function Brand() {
  return (
    <section className={`at-brand ${section} grid grid-cols-[.85fr_1.15fr] items-center gap-[clamp(32px,5vw,88px)] bg-(--brand-background) text-[#f3f0fa] [--accent:#7543d6] max-[56.3125rem]:grid-cols-[1fr]`} aria-labelledby="at-brand-heading">
      <div>
        <h2 id="at-brand-heading" className={h2}>Make it yours in a minute.</h2>
        <p className={`${text} mt-[22px] max-w-[42ch] text-[#b4aec4]`}>Try it: type your brokerage name and pick a colour. This is how far white-labelling goes in AynX Trader. The whole platform follows.</p>
        <form className="mt-[36px] grid gap-[26px] max-[56.3125rem]:grid-cols-[1fr_1fr] max-[56.3125rem]:gap-x-[32px] max-md:grid-cols-[1fr]" id="at-brand-form">
          <div className="max-[56.3125rem]:col-span-full">
            <label className={label} htmlFor="at-brand-name">Brokerage name</label>
            <input className="w-full max-w-[360px] rounded-[12px] border border-[#ffffff24] bg-[#ffffff0a] px-[16px] py-[14px] text-[16px] text-white focus:border-(--accent) focus:[outline:none] focus:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--accent)_35%,transparent)] max-md:max-w-none" id="at-brand-name" type="text" maxLength="18" defaultValue="Northwind Markets" autoComplete="off" />
          </div>
          <fieldset className={fieldset}>
            <legend className={`${label} w-full`}>Brand colour</legend>
            {accents.map(([name, value], i) => (
              <label key={value} className="relative cursor-pointer" style={{ '--sw': value }}>
                <input className={radio} type="radio" name="at-accent" value={value} defaultChecked={i === 0} />
                <span className={`block h-[38px] w-[38px] rounded-[50%] bg-(--sw) text-[0px] [box-shadow:inset_0_0_0_2px_#0b0c14] outline-2 outline-offset-2 outline-transparent outline-solid [transition:outline-color_.2s] peer-checked:outline-white ${radioRing} max-[25.0625rem]:h-[34px] max-[25.0625rem]:w-[34px]`}>{name}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className={fieldset}>
            <legend className={`${label} w-full`}>Theme</legend>
            <div className="flex w-max rounded-[999px] border border-[#ffffff24] p-[4px]">
              {['dark', 'light'].map(mode => (
                <label key={mode} className="cursor-pointer">
                  <input className={radio} type="radio" name="at-mode" value={mode} defaultChecked={mode === 'dark'} />
                  <span className={`block rounded-[999px] px-[18px] py-[8px] text-[14px] text-[#b4aec4] peer-checked:bg-[#f3f0fa] peer-checked:text-(--brand-background) ${radioRing}`}>{mode === 'dark' ? 'Dark' : 'Light'}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </form>
      </div>

      <div
        className={[
          '[perspective:1400px] [--bg:#11121c] [--dim:#8d86a0] [--fg:#eeeaf6] [--panel:#181927] [--rule:#ffffff12]',
          '[&.is-light]:[--bg:#ffffff] [&.is-light]:[--dim:#7a7489] [&.is-light]:[--fg:#1d1a2b] [&.is-light]:[--panel:#f4f3f8] [&.is-light]:[--rule:#0000000f]',
          'max-[56.3125rem]:mx-auto max-[56.3125rem]:w-full max-[56.3125rem]:max-w-[720px]',
        ].join(' ')}
        id="at-brand-preview"
        aria-label="Live preview of a white-labelled trading screen"
        role="img"
      >
        <div className="overflow-hidden rounded-[22px] bg-(--bg) text-(--fg) [box-shadow:0_60px_100px_-50px_color-mix(in_srgb,var(--accent)_60%,#000),0_0_0_1px_#ffffff14] [transform:rotateY(-8deg)_rotateX(4deg)] [transition:background_.35s,color_.35s,box-shadow_.35s] motion-reduce:[transition:none] motion-reduce:[&_*]:[transition:none] max-md:rounded-[18px] max-md:[transform:none]">
          <div className="flex items-center gap-[12px] border-b border-(--rule) px-[20px] py-[16px]">
            <span className="grid h-[32px] w-[32px] place-items-center rounded-[9px] bg-(--accent) font-bold text-white [transition:background_.35s]" id="at-app-logo">N</span>
            <strong className="truncate text-[16px] tracking-[-.01em]" id="at-app-name">Northwind Markets</strong>
            <span className="ml-auto flex gap-[18px] text-[13px] text-(--dim) max-md:hidden">
              <i className="text-(--accent) not-italic">Trade</i><i className="not-italic">Markets</i><i className="not-italic">Account</i>
            </span>
          </div>
          <div className="grid min-h-[300px] grid-cols-[170px_1fr] max-md:min-h-0 max-md:grid-cols-[1fr]">
            <ul className="border-r border-(--rule) bg-(--panel) p-[10px] [transition:background_.35s] max-md:flex max-md:gap-[6px] max-md:overflow-x-auto max-md:border-r-0 max-md:border-b max-md:[scrollbar-width:none]">
              {watch.map(([symbol, price, move], i) => (
                <li key={symbol} className={`flex justify-between rounded-[10px] px-[10px] py-[11px] text-[13px] max-md:flex-none max-md:gap-[10px] ${i === 0 ? 'bg-[color-mix(in_srgb,var(--accent)_18%,transparent)]' : ''}`}>
                  <span>{symbol}</span><b className={`font-medium tabular-nums ${move === 'up' ? 'text-[#1fb3a6]' : 'text-[#d36a8f]'}`}>{price}</b>
                </li>
              ))}
            </ul>
            <div className="flex flex-col p-[18px] text-(--accent)">
              <svg className="min-h-[190px] w-full flex-1 [transition:color_.35s]! max-md:min-h-[150px]" viewBox="0 0 400 180" preserveAspectRatio="none">
                <defs><linearGradient id="at-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".35" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
                <path d={`${chart} L400 180 L0 180Z`} fill="url(#at-fill)" />
                <path d={chart} fill="none" stroke="currentColor" strokeWidth="2.5" />
              </svg>
              <div className="mt-[14px] grid grid-cols-[1fr_1fr] gap-[10px]">
                <span className={`${action} border border-(--rule) text-(--fg)`}>Sell 1.0841</span>
                <span className={`${action} bg-(--accent) text-white [transition:background_.35s]`}>Buy 1.0842</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
