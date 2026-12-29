import { accents, face, head, huge, ink, inner, lead, name, Section, small } from '../kit';

const lanes = [['Strategy managers', 'Lead the trading.', 'ml-[52%]'], ['Fund investors', 'Choose whom to follow.', 'ml-[18%]'], ['Broker admins', 'Approve and configure.', 'ml-[38%]'], ['Client support', 'Answers from one record.', 'ml-[6%]'], ['Accounts team', 'Checks fees and payouts.', 'ml-[46%]'], ['Introducing brokers', 'Bring in new clients.', 'ml-[26%]']];

/** A swimming pool from above, with a lane for everyone. */
export function Lanes() {
  return (
    <Section id="pamm-lanes" tone="dark" className="px-0! pb-0!">
      <h2 id="pamm-lanes" className={`${head} mx-auto mb-[clamp(18px,4svh,46px)] w-full max-w-[1500px] px-[clamp(16px,3.5vw,56px)] min-[1613px]:px-0`}>A Role for Every Broker</h2>
      <ul className="grid flex-1 border-t-[clamp(10px,2svh,22px)] border-[#f1ead9] bg-[#137e93]">{lanes.map(([title, line, at], i) => <li key={title} className="relative flex items-center border-b-[5px] border-dashed border-white/70 px-[clamp(16px,3.5vw,56px)] py-2 last:border-0"><span className="absolute inset-x-0 top-1/2 h-[30%] -translate-y-1/2 bg-[#0e6779]" aria-hidden="true" /><div className={`relative flex items-center gap-[clamp(12px,1.4vw,24px)] max-md:ml-0! ${at}`}><span className="relative h-[clamp(34px,6svh,58px)] w-[clamp(60px,7vw,116px)] shrink-0" aria-hidden="true"><i className="absolute top-1/2 right-[70%] h-[60%] w-[70%] -translate-y-1/2 bg-linear-to-l from-white/60 to-transparent [clip-path:polygon(100%_35%,100%_65%,0_100%,0_0)]" /><i className={`absolute inset-y-0 right-0 aspect-square rounded-full border-4 border-white ${accents[i % 4]}`} /></span><div><h3 className={name}>{title}</h3><p className={small}>{line}</p></div></div></li>)}</ul>
    </Section>
  );
}

function Choice({ label, options, look }) {
  return <select aria-label={label} className={`${look} ${ink} mx-[.1em] max-w-full cursor-pointer rounded-[.25em] border-0 px-[.25em] py-[.04em] [font:inherit] [letter-spacing:inherit] focus-visible:outline-3 focus-visible:outline-offset-2`}>{options.map(option => <option key={option} className="text-[18px]">{option}</option>)}</select>;
}

/** The pool rules as one long sentence with answers to choose. */
export function Rules() {
  return (
    <Section id="pamm-rules" tone="light">
      <div className={`${inner} justify-between gap-7`}>
        <h2 id="pamm-rules" className={head}>Protect Trust From the Start.</h2>
        <p className={`${face} text-[clamp(26px,min(4.5vw,8.2svh),80px)] leading-[1.34]`}>Managers are <span className="whitespace-nowrap"><Choice label="Manager approval" look="bg-(--c1)" options={['reviewed before listing', 'verified by documents', 'invited by the broker']} />,</span> investors can see <span className="whitespace-nowrap"><Choice label="Investor visibility" look="bg-(--c2)" options={['every closed trade', 'open positions', 'a regular statement']} />,</span> risk is guarded by <span className="whitespace-nowrap"><Choice label="Risk guard" look="bg-(--c3)" options={['an equity stop', 'instrument limits', 'broker oversight']} />,</span> and terms change <span className="whitespace-nowrap"><Choice label="Term changes" look="bg-(--c4)" options={['only with notice', 'after investor consent', 'at the next rollover']} />.</span></p>
        <p className={lead}>Clear safeguards help investors decide with confidence. Choose the ones your brokerage can deliver; none of them removes trading risk.</p>
      </div>
    </Section>
  );
}

/** A large ring of unequal shares around the last invitation. */
export function Shares() {
  const parts = [[0, 40, '--c1'], [41, 27, '--c2'], [69, 17, '--c3'], [87, 12, '--c4']];
  return (
    <Section id="pamm-shares" tone="light">
      <div className={`${inner} items-center justify-center`}>
        <svg className="absolute top-1/2 left-1/2 h-[min(150svh,120vw)] -translate-1/2 -rotate-90 max-md:h-[96svh]" viewBox="0 0 200 200" aria-hidden="true">{parts.map(([from, size, colour]) => <circle key={from} cx="100" cy="100" r="80" fill="none" stroke={`var(${colour})`} strokeWidth="26" pathLength="100" strokeDasharray={`${size} 100`} strokeDashoffset={-from} />)}</svg>
        <div className="relative flex max-w-[800px] flex-col items-center gap-[clamp(14px,3svh,32px)] text-center max-md:max-w-[62vw]"><h2 id="pamm-shares" className={`${huge} max-md:text-[38px]!`}>What should your PAMM do?</h2><p className={lead}>PAMM software price depends on your platform, integrations and branding needs. Share your scope and ask for a quote with a PAMM software demo.</p></div>
      </div>
    </Section>
  );
}
