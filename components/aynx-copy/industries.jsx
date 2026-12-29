import { arrow, button, cover, dark, focus, screen, text, title } from './shared';

const people = [
  ['Forex brokers', 'Give currency traders a new reason to stay active.'],
  ['Crypto brokers', 'Let followers track strategies in digital assets.'],
  ['New brokerages', 'Offer a community feature from your early days.'],
  ['Introducing brokers', 'Give referred clients something to come back to.'],
  ['Multi-asset firms'],
];

export default function Industries() {
  return (
    <section className={`${screen} ${dark}`} aria-labelledby="ac-industry-heading">
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 grid-cols-[1fr_1.1fr] gap-[clamp(18px,2.4vw,40px)] max-md:grid-cols-1 max-md:grid-rows-[1fr_auto] max-md:gap-3.5">
        <div className="flex min-w-0 flex-col gap-[clamp(14px,3.2svh,34px)] max-md:order-2">
          <div><p className="mb-2 text-[15px] font-semibold text-[#9cc6da]">WHO IT SERVES</p><h2 id="ac-industry-heading" className={`${title} text-[clamp(27px,min(3.2vw,6.2svh),60px)]! font-normal`}>White label copy trading platform<span className="block text-[#9cc6da]">for every kind of broker</span></h2></div>
          <ul className="grid flex-1 grid-cols-2 gap-[clamp(8px,1vw,16px)]">
            {people.map(([name, line], i) => (
              <li key={name} className={`flex flex-col justify-between gap-2 rounded-[clamp(16px,1.6vw,26px)] border p-[clamp(13px,1.5vw,26px)] last:col-span-full last:flex-row last:items-center ${i === 0 ? 'border-[#568ba4] bg-[#2a4b60]' : 'border-[#2d3e4c] bg-[#17232f]'}`}>
                <h3 className="text-[clamp(15px,min(1.5vw,3svh),26px)] leading-[1.15] font-semibold tracking-[-.035em]">{name}</h3>
                {line && <p className={`${text} text-[#c3d6e0]`}>{line}</p>}
                <a className={i === 4 ? `${button} min-h-[42px]! shrink-0 gap-3! bg-[#d6e8f0] text-[#23404f] hover:bg-white` : `w-fit rounded-sm text-[15px] font-semibold text-[#d6e8f0] underline-offset-4 hover:underline ${focus}`} href="/contact">Contact us {i === 4 && arrow}</a>
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative min-h-[15svh] overflow-hidden rounded-[clamp(18px,1.8vw,30px)]">
          <img className={cover} src="/images/sections/talking-hands.webp" alt="Two people talking over an open laptop" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
