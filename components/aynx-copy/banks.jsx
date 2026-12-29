import { cover, dark, screen } from './shared';

const reasons = [
  ['Follower limits', 'Decide which allocation sizes and stop levels clients can set.'],
  ['Fee settings', 'Plan how performance or volume fees are charged and shared.'],
  ['Platform fit', 'Ask about a multi platform copy trading solution for your setup.'],
  ['Clear records', 'Keep a history of copied orders that your team can check.'],
];

export default function Banks() {
  return (
    <section className={`${screen} ${dark}`} aria-labelledby="ac-banks-heading">
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 grid-cols-[1fr_1.1fr] grid-rows-[auto_1fr] gap-x-[clamp(24px,4.4vw,80px)] gap-y-[clamp(14px,4svh,44px)] max-md:grid-cols-1 max-md:grid-rows-[auto_1fr_auto]">
        <header className="col-span-full flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-3"><div><p className="mb-2 text-[15px] font-semibold text-[#cdbd84]">WHY AYNX COPY</p><h2 id="ac-banks-heading" className="text-[clamp(30px,min(3.9vw,7.4svh),76px)] leading-[1.03] font-semibold tracking-[-.05em]">Forex copy trading software<span className="block text-[#cdbd84]">with purpose</span></h2></div><p className="max-w-[36ch] text-[clamp(16px,1.15vw,20px)] leading-[1.5] text-[#c6c8bf]">Copy trading software for forex and crypto brokers should be judged on control as much as speed.</p></header>
        <figure className="relative min-h-[14svh] overflow-hidden rounded-[clamp(18px,1.8vw,30px)]"><img className={cover} src="/images/sections/boardroom.webp" alt="A team meeting around a long table with laptops" loading="lazy" /></figure>
        <div className="flex flex-col gap-[clamp(12px,3svh,32px)]">
          <div className="flex items-center gap-[clamp(14px,2vw,34px)]">
            <strong className="text-[clamp(48px,min(6.6vw,13svh),124px)] leading-[.85] font-semibold tracking-[-.06em] text-[#cdbd84]">04</strong>
            <p className="text-[clamp(15px,min(1.5vw,3svh),26px)] leading-[1.35] tracking-[-.015em]">checks before you switch it on</p>
          </div>
          <ul className="grid flex-1 grid-cols-2 gap-x-[clamp(16px,2.2vw,40px)] gap-y-[clamp(10px,2.4svh,28px)]">
            {reasons.map(([name, line]) => (
              <li key={name} className="border-t-2 border-[#a49763] pt-[clamp(9px,2svh,22px)]">
                <h3 className="text-[clamp(17px,min(1.9vw,3.7svh),32px)] leading-[1.1] font-semibold tracking-[-.035em]">{name}</h3>
                <p className="mt-2 max-w-[34ch] text-[clamp(15px,min(1.25vw,2.5svh),21px)] leading-[1.5] text-[#c6c8bf]">{line}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
