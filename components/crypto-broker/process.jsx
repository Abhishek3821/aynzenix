import { cover, dark, inner, name, round, screen, text, title } from './shared';

const steps = [
  ['01 DEFINE', 'Pick your clients.', 'Choose who you will serve, where they live and how you want them to trade.', 'Your market sets the brief.', 'bg-[#251c35] border-[#b899f54d]', 'text-[#c9b6ff]'],
  ['02 COMPARE', 'Choose your tools.', 'Weigh platform, back office and provider options against the features you need.', 'Buy what you will use.', 'bg-[#142b32] border-[#3acac84d]', 'text-[#8fe3e0]'],
  ['03 ASSEMBLE', 'Join the pieces.', 'Set up branding, accounts and integrations, then test the client journey.', 'Fix gaps before clients do.', 'bg-[#142b32] border-[#3acac84d]', 'text-[#8fe3e0]'],
  ['04 OPEN', 'Go live with a plan.', 'Agree who handles support, checks and updates once real orders arrive.', 'Every task has an owner.', 'bg-[#251c35] border-[#b899f54d]', 'text-[#c9b6ff]'],
];

export default function Process() {
  return (
    <section className={`${screen} ${dark}`} id="cb-process" aria-labelledby="cb-process-heading">
      <div className={`${inner} gap-[clamp(12px,2.6svh,36px)]`}>
        <header className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-2.5">
          <div><p className="mb-2 text-[15px] font-semibold text-[#c9b6ff]">FOUR STEPS TO OPENING DAY</p><h2 className={title} id="cb-process-heading">Start a crypto brokerage.<br /><span className="text-(--brand-violet)">Know your next move.</span></h2></div>
          <p className={`${text} max-w-[380px]`}>Settle the big choices early. Spend your budget where it matters.</p>
        </header>
        <div className="grid flex-1 grid-cols-[1fr_1.75fr] gap-[clamp(8px,1vw,16px)] max-md:grid-cols-1 max-md:grid-rows-[1fr_auto]">
          <figure className={`relative min-h-[15svh] overflow-hidden ${round}`}>
            <img className={cover} src="/images/sections/window-meeting.webp" alt="A small team talking around a table by the window" loading="lazy" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0b0c14f2] to-transparent p-[clamp(14px,1.8vw,30px)] pt-20 text-[clamp(18px,min(2.3vw,4.4svh),40px)] leading-[1.1] tracking-[-.035em] text-white max-md:pt-10"><span className="mb-2 block text-[15px] font-semibold tracking-normal">HOW WE WORK<br />PLANNING WITH YOU</span>Questions first.<br />Technology second.</figcaption>
          </figure>
          <ol className="grid list-none grid-cols-2 grid-rows-2 gap-[clamp(8px,1vw,16px)]">
            {steps.map(([stage, heading, line, note, box, ink]) => (
              <li key={heading} className={`flex min-w-0 flex-col justify-between gap-2 border p-[clamp(13px,min(1.7vw,2.6svh),30px)] ${round} ${box}`}>
                <span className={`text-[clamp(16px,min(1.5vw,3svh),26px)] font-bold ${ink}`}>{stage}</span>
                <div><h3 className={name}>{heading}</h3><p className={`${text} mt-1.5 text-[#cfc6da]!`}>{line}</p><p className={`mt-2 text-[clamp(15px,min(1.1vw,2.3svh),18px)] font-semibold ${ink}`}>{note}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
