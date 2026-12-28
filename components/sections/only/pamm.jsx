import { accents, Actions, face, head, huge, ink, inner, lead, name, Section, small } from '../kit';

const lanes = [['Managers', 'Trade one master account.', 'ml-[52%]'], ['Investors', 'Join with their own amount.', 'ml-[18%]'], ['Your brokerage', 'Sets the rules.', 'ml-[38%]'], ['Support', 'Can explain each share.', 'ml-[6%]'], ['Finance', 'Sees joins and exits.', 'ml-[46%]'], ['Partners', 'Introduce new investors.', 'ml-[26%]']];

/** A swimming pool from above, with a lane for everyone. */
export function Lanes() {
  return (
    <Section id="pamm-lanes" tone="dark" className="px-0! pb-0!">
      <h2 id="pamm-lanes" className={`${head} mx-auto mb-[clamp(18px,4svh,46px)] w-full max-w-[1500px] px-[clamp(16px,3.5vw,56px)] min-[1613px]:px-0`}>Everyone in the same pool.</h2>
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
        <h2 id="pamm-rules" className={name}>Agree on these before day one.</h2>
        <p className={`${face} text-[clamp(28px,min(5vw,8.8svh),88px)] leading-[1.32]`}>Investors can join <Choice label="When investors can join" look="bg-(--c1)" options={['every Monday', 'on any day', 'once a month']} /> and leave <Choice label="When investors can leave" look="bg-(--c2)" options={['at month end', 'every Friday', 'on any day']} />. The manager earns <Choice label="What the manager earns" look="bg-(--c3)" options={['a share', 'a fixed fee', 'nothing yet']} />, paid <Choice label="When the manager is paid" look="bg-(--c4)" options={['monthly', 'every quarter', 'on exit']} />.</p>
        <p className={lead}>Change the coloured words and read the sentence aloud. If it sounds unclear to you, it will be unclear to an investor. These are ideas for a conversation, not advice.</p>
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
        <div className="relative flex max-w-[800px] flex-col items-center gap-[clamp(14px,3svh,32px)] text-center max-md:max-w-[62vw]"><h2 id="pamm-shares" className={`${huge} max-md:text-[38px]!`}>Which share is yours to build?</h2><p className={lead}>Tell us about your managers and investors. We will plan the PAMM setup around them.</p><Actions className="justify-center" actions={[['/contact', 'Plan your PAMM'], ['/products/mam', 'Compare with MAM']]} /></div>
      </div>
    </Section>
  );
}
