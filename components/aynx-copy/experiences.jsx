import { arrow, button, cover, light, screen, text, title } from './shared';

const cards = [
  ['copy-reference/experience-ai', 'A violet glass ribbon passing through a row of rings', 'Linked', 'A trade in the lead account passes to the accounts that follow it.'],
  ['copy-reference/experience-crm', 'A lavender glass cloud connected to a ring of small blocks', 'One to many', 'One trader can have many followers, each with their own amount.'],
  ['platforms/ctrader-app-signups', 'A phone showing a large tick', 'In control', 'Clients can pause, change or stop from the same screen.'],
];

export default function Experiences() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="ac-experience-heading">
      <header className="mx-auto flex w-full max-w-[1500px] items-end justify-between gap-6 max-md:flex-col max-md:items-start max-md:gap-3">
        <div>
          <h2 id="ac-experience-heading" className={`${title} font-normal text-[#24212a]`}>Copying, made <span className="inline-block bg-[linear-gradient(100deg,#7b4cc2,#8f6fd0)] px-[.2em] pb-[.06em] text-white">visible</span></h2>
          <p className={`${text} mt-3 max-w-[560px] text-[#51456c]`}>Mirroring happens in the background. These are the three ideas a client needs to see.</p>
        </div>
        <a className={`${button} shrink-0 bg-[#17151c] text-white hover:bg-[#38333f]`} href="/contact">Ask us how {arrow}</a>
      </header>
      <ul className="mx-auto mt-[clamp(14px,3svh,34px)] grid w-full max-w-[1500px] flex-1 grid-cols-[1fr_1.2fr_1fr] gap-[clamp(10px,1.2vw,20px)] max-md:grid-cols-1 max-md:grid-rows-3">
        {cards.map(([image, alt, name, line], i) => (
          <li key={name} className={`relative flex min-w-0 flex-col justify-end overflow-hidden rounded-[clamp(18px,1.8vw,30px)] p-[clamp(9px,1vw,18px)] max-md:min-h-[120px] ${i === 1 ? '' : 'md:mt-[clamp(20px,6svh,64px)]'}`}>
            <img className={cover} src={`/images/${image}.webp`} alt={alt} loading="lazy" />
            <div className="relative rounded-[clamp(12px,1.2vw,20px)] bg-white p-[clamp(12px,1.5vw,26px)] text-[#28204e] max-md:w-[62%] max-md:self-end">
              <h3 className="text-[clamp(17px,min(1.9vw,3.6svh),32px)] leading-[1.1] font-medium tracking-[-.035em]">{name}</h3>
              <p className={`${text} mt-1.5 text-[#55476a]`}>{line}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
