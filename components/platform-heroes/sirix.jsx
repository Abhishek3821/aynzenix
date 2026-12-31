import { lead, Photo, Screen, secondary } from '../platforms/shared';

const bubbles = [
  ['Which pair are you eyeing this morning?', 'self-start rounded-bl-[6px] bg-[#ffd76a] text-[#2a1d00]'],
  ['EUR/USD, right after the ECB headline.', 'self-end rounded-br-[6px] bg-white text-[#10222f]'],
  ['Post your plan. We will compare notes.', 'self-start rounded-bl-[6px] bg-[#bfe9f0] text-[#0d2a35] ml-[8%] max-lg:ml-0'],
];

export default function SirixHero() {
  return (
    <Screen id="sirix-heading" tone="dark" className="hero isolate bg-[#10222f]!">
      <Photo name="sirix-hero" alt="Eight friends sitting by the sea, arms around each other, seen from behind" eager className="-z-10 object-[50%_0%] max-lg:object-[47%_0%]" />
      <div className="absolute inset-0 -z-10 bg-[#a9a3dc] mix-blend-multiply" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#10222fe6] via-[#10222f26] via-58% to-[#10222ff0]" />
      <div className="relative mx-auto flex w-full max-w-[1500px] flex-1 flex-col lg:pt-[3svh]">
        <div className="grid grid-cols-[1.35fr_1fr] items-start gap-[clamp(20px,4vw,72px)] max-lg:flex max-lg:flex-col max-lg:gap-5">
          <h1 id="sirix-heading" className="text-[clamp(40px,min(5.6vw,11svh),106px)] leading-[.98] font-semibold tracking-[-.06em]">Sirix Trading Platform: <span className="text-[#ffd76a]">Trade Together</span></h1>
          <ul className="flex w-full max-w-[470px] flex-col gap-[clamp(8px,1.6svh,14px)] lg:ml-auto lg:pt-[1svh]">
            {bubbles.map(([text, look]) => <li key={text} className={`${look} w-fit rounded-[24px] px-[clamp(16px,1.5vw,24px)] py-[clamp(10px,1.7svh,16px)] text-[clamp(14px,1.25vw,19px)] leading-[1.3]`}>{text}</li>)}
          </ul>
        </div>
        <div className="mt-auto flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start max-lg:gap-5">
          <p className={`${lead} max-w-[56ch] text-[clamp(15px,1.3vw,20px)]! leading-[1.5]! text-white!`}>The Sirix trading platform makes trading a team activity. Clients follow strong performers, discuss setups openly and place their own trades with full control.</p>
          <div className="flex flex-wrap gap-3">
            <a className={`${secondary} border-transparent bg-[#ffd76a] text-[#2a1d00] hover:bg-[#ffe39a]!`} href="/contact">Discuss Sirix</a>
            <a className={`${secondary} border-white/60 text-white`} href="#sirix-together">See how it works</a>
          </div>
        </div>
      </div>
    </Screen>
  );
}
