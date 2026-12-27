import { cover, dark, inner, name, round, screen, text, title } from './shared';

const steps = [
  ['Start with your vision', 'Who you serve, and what you want them to feel.', 'bg-[#251c35] border-[#b899f54d]', 'text-[#c9b6ff]'],
  ['Find the right fit', 'Compare platforms against how you will really work.', 'bg-[#142b32] border-[#3acac84d]', 'text-[#8fe3e0]'],
  ['Shape your ecosystem', 'Bring the workspace, tools and links into one setup.', 'bg-[#142b32] border-[#3acac84d]', 'text-[#8fe3e0]'],
  ['Open your next chapter', 'Agree on who does what, then welcome your first clients.', 'bg-[#251c35] border-[#b899f54d]', 'text-[#c9b6ff]'],
];

export default function Process() {
  return (
    <section className={`${screen} ${dark}`} id="cb-process" aria-labelledby="cb-process-heading">
      <div className={`${inner} gap-[clamp(14px,3.2svh,36px)]`}>
        <header className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-2.5">
          <h2 className={title} id="cb-process-heading">Your vision.<br /><span className="text-(--brand-violet)">A plan to move it forward.</span></h2>
          <p className={`${text} max-w-[380px]`}>It begins with a conversation and ends with a brokerage you recognise as yours.</p>
        </header>
        <div className="grid flex-1 grid-cols-[1fr_1.75fr] gap-[clamp(8px,1vw,16px)] max-md:grid-cols-1 max-md:grid-rows-[1fr_auto]">
          <figure className={`relative min-h-[15svh] overflow-hidden ${round}`}>
            <img className={cover} src="/images/sections/window-meeting.webp" alt="A small team talking around a table by the window" loading="lazy" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0b0c14f2] to-transparent p-[clamp(14px,1.8vw,30px)] pt-20 text-[clamp(18px,min(2.3vw,4.4svh),40px)] leading-[1.1] tracking-[-.035em] text-white max-md:pt-10">Good conversations.<br />Clearer plans.</figcaption>
          </figure>
          <ol className="grid list-none grid-cols-2 grid-rows-2 gap-[clamp(8px,1vw,16px)]">
            {steps.map(([heading, line, box, ink], i) => (
              <li key={heading} className={`flex min-w-0 flex-col justify-between gap-2 border p-[clamp(13px,1.7vw,30px)] ${round} ${box}`}>
                <span className={`text-[clamp(30px,min(4.6vw,9svh),84px)] leading-[.85] font-medium tracking-[-.06em] ${ink}`} aria-hidden="true">{i + 1}</span>
                <div><h3 className={name}>{heading}</h3><p className={`${text} mt-1.5 text-[#cfc6da]!`}>{line}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
