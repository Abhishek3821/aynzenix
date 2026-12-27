import { arrow, button, cover, dark, screen, text, title } from './shared';

const people = [
  ['Traders who lead', 'Share a style that others can follow.'],
  ['Clients who follow', 'Pick a trader and set their own amount.'],
  ['Brokers', 'Offer both sides under one brand.'],
  ['Support teams', 'See who follows whom, and explain it.'],
  ['Partners', 'Introduce new clients to a service they can understand.'],
];

export default function Industries() {
  return (
    <section className={`${screen} ${dark}`} aria-labelledby="ac-industry-heading">
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 grid-cols-[1fr_1.1fr] gap-[clamp(18px,2.4vw,40px)] max-md:grid-cols-1 max-md:grid-rows-[1fr_auto] max-md:gap-3.5">
        <div className="flex min-w-0 flex-col gap-[clamp(14px,3.2svh,34px)] max-md:order-2">
          <h2 id="ac-industry-heading" className={`${title} font-normal`}>Built for every side of copy trading</h2>
          <ul className="grid flex-1 grid-cols-2 gap-[clamp(8px,1vw,16px)]">
            {people.map(([name, line], i) => (
              <li key={name} className={`flex flex-col justify-between gap-2 rounded-[clamp(16px,1.6vw,26px)] border p-[clamp(13px,1.5vw,26px)] last:col-span-full ${i === 0 ? 'border-[#568ba4] bg-[#2a4b60]' : 'border-[#2d3e4c] bg-[#17232f]'}`}>
                <h3 className="text-[clamp(15px,min(1.5vw,3svh),26px)] leading-[1.15] font-semibold tracking-[-.035em]">{name}</h3>
                <div className="flex items-end justify-between gap-4">
                  <p className={`${text} text-[#c3d6e0]`}>{line}</p>
                  {i === 4 && <a className={`${button} min-h-[42px]! shrink-0 gap-3! bg-[#d6e8f0] text-[#23404f] hover:bg-white`} href="/contact">Talk to us {arrow}</a>}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative min-h-[15svh] overflow-hidden rounded-[clamp(18px,1.8vw,30px)]">
          <img className={cover} src="/images/sections/talking-hands.webp" alt="Two people talking over an open laptop" loading="lazy" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#101014e6] to-transparent p-[clamp(14px,2vw,32px)] pt-16 text-[clamp(16px,1.7vw,28px)] leading-[1.2] tracking-[-.02em] text-white">Good ideas are worth sharing.</figcaption>
        </figure>
      </div>
    </section>
  );
}
