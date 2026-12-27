import { cover, dark, screen } from './shared';

const reasons = [
  ['A gentle start', 'New clients can watch and follow before they trade alone.'],
  ['A role for skill', 'Experienced clients get a place to share how they trade.'],
  ['Limits that stay', 'Each client keeps their own amount and their own exit.'],
  ['One brand', 'Leaders and followers meet inside your name.'],
];

export default function Banks() {
  return (
    <section className={`${screen} ${dark}`} aria-labelledby="ac-banks-heading">
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 grid-cols-[1fr_1.1fr] grid-rows-[auto_1fr] gap-x-[clamp(24px,4.4vw,80px)] gap-y-[clamp(14px,4svh,44px)] max-md:grid-cols-1 max-md:grid-rows-[auto_1fr_auto]">
        <h2 id="ac-banks-heading" className="col-span-full text-[clamp(34px,min(5vw,9.6svh),92px)] leading-[1.03] font-semibold tracking-[-.05em]">Why brokers add <span className="text-[#cdbd84]">copy trading</span></h2>
        <figure className="relative min-h-[14svh] overflow-hidden rounded-[clamp(18px,1.8vw,30px)]"><img className={cover} src="/images/sections/boardroom.webp" alt="A team meeting around a long table with laptops" loading="lazy" /></figure>
        <div className="flex flex-col gap-[clamp(12px,3svh,32px)]">
          <div className="flex items-center gap-[clamp(14px,2vw,34px)]">
            <strong className="text-[clamp(48px,min(6.6vw,13svh),124px)] leading-[.85] font-semibold tracking-[-.06em] text-[#cdbd84]">4</strong>
            <p className="text-[clamp(15px,min(1.5vw,3svh),26px)] leading-[1.35] tracking-[-.015em]">reasons to place it beside your trading platform.</p>
          </div>
          <ul className="grid flex-1 grid-cols-2 gap-x-[clamp(16px,2.2vw,40px)] gap-y-[clamp(10px,2.4svh,28px)]">
            {reasons.map(([name, line]) => (
              <li key={name} className="border-t-2 border-[#a49763] pt-[clamp(9px,2svh,22px)]">
                <h3 className="text-[clamp(17px,min(1.9vw,3.7svh),32px)] leading-[1.1] font-semibold tracking-[-.035em]">{name}</h3>
                <p className="mt-2 max-w-[30ch] text-[clamp(13px,min(1.4vw,2.7svh),23px)] leading-[1.5] text-[#c6c8bf]">{line}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
