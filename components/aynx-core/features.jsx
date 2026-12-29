import { Badge, Bar, Icon, Line } from './record';
import { h2, lead, section, wrap } from './ui';

const card = 'rounded-[18px] bg-white p-[clamp(18px,2vw,28px)] shadow-[0_24px_60px_-24px_#4a2d8a59]';

const Records = () => (
  <div className={card}>
    <div className="flex items-center gap-4"><Badge name="person" tone="main" className="size-16" /><span className="grid flex-1 gap-2.5"><Bar className="h-4! w-1/2" /><Bar className="w-1/3" /></span><Badge name="check" tone="good" className="size-10" /></div>
    <div className="mt-6 grid grid-cols-2 gap-3 max-sm:grid-cols-1"><Line icon="person" /><Line icon="paper" /><Line icon="chart" /><Line icon="again" /></div>
  </div>
);

const Identity = () => (
  <div className={`${card} grid grid-cols-2 gap-[clamp(12px,1.6vw,22px)]`}>
    {[['check', 'good', 'border-[#8fd9d6]'], ['again', 'wait', 'border-[#f1cf94]']].map(([state, tone, border]) => (
      <div key={state} className={`relative rounded-2xl border-2 p-[clamp(14px,1.6vw,22px)] ${border}`}>
        <span className="grid aspect-4/3 place-items-center rounded-xl bg-(--brand-purple-soft) text-(--brand-purple-ink)"><Icon name={state === 'check' ? 'person' : 'paper'} className="w-2/5" /></span>
        <span className="mt-4 grid gap-2.5 pr-12"><Bar /><Bar className="w-3/5" /></span>
        <Badge name={state} tone={tone} className="absolute! right-4 bottom-4 size-10" />
      </div>
    ))}
  </div>
);

const Funding = () => (
  <div className={card}>
    <div className="flex items-center gap-4"><Badge name="coin" tone="main" className="size-16" /><span className="grid flex-1 gap-2.5"><Bar className="h-4! w-2/3" /><Bar className="w-2/5" /></span></div>
    <div className="relative mt-10 mb-4 flex justify-between before:absolute before:inset-x-6 before:top-1/2 before:h-1 before:-translate-y-1/2 before:rounded before:bg-[linear-gradient(90deg,var(--brand-primary)_50%,#ddd4ee_50%)]">
      {[['paper', 'main'], ['eye', 'main'], ['clock', 'wait']].map(([icon, tone]) => <span key={icon} className="relative rounded-full bg-white p-1.5"><Badge name={icon} tone={tone} className="size-[clamp(52px,5vw,72px)]" /></span>)}
    </div>
  </div>
);

const Partners = () => (
  <div className={card}>
    <Badge name="link" tone="main" className="mx-auto size-16" />
    <svg className="block h-14 w-full text-(--brand-violet)" viewBox="0 0 300 56" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="3"><path vectorEffect="non-scaling-stroke" d="M150 0V56M50 56V28H250V56" /></svg>
    <div className="grid grid-cols-3 gap-3">{['w-4/5', 'w-3/5', 'w-2/3'].map(width => <span key={width} className="grid justify-items-center gap-3 rounded-2xl bg-(--brand-paper) px-3 py-5"><Badge name="person" className="size-12" /><Bar className={width} /><Badge name="coin" tone="good" className="size-8" /></span>)}</div>
  </div>
);

const Accounts = () => (
  <div className={`${card} grid grid-cols-2 gap-3`}>
    {['main', 'plain', 'plain'].map((tone, i) => <span key={i} className="grid gap-4 rounded-2xl bg-(--brand-paper) p-[clamp(14px,1.6vw,22px)]"><span className="flex justify-between"><Badge name="chart" tone={tone} className="size-12" /><Badge name="check" tone="good" className="size-8" /></span><Bar className="w-4/5" /><Bar className="w-1/2" /></span>)}
    <span className="grid place-items-center rounded-2xl border-2 border-dashed border-(--brand-violet) text-(--brand-primary)"><Icon name="plus" className="size-12" /></span>
  </div>
);

const Reports = () => (
  <div className={card}>
    <span className="flex items-center gap-4"><Badge name="chart" tone="main" className="size-12" /><Bar className="w-1/3" /></span>
    <span className="mt-6 grid h-[clamp(140px,26svh,220px)] grid-cols-6 items-end gap-[clamp(8px,1.4vw,18px)] border-b-2 border-(--brand-border)">
      {['h-[38%]', 'h-[56%]', 'h-[44%]', 'h-[72%]', 'h-[62%]', 'h-[94%]'].map((height, i) => <span key={height} className={`rounded-t-lg ${i === 5 ? 'bg-(--brand-primary)' : 'bg-(--brand-violet)'} ${height}`} />)}
    </span>
  </div>
);

// Radio buttons, so choosing a tool works without JavaScript. Class names are written out for Tailwind.
const tools = [
  ['profiles', 'Client records', 'A client account management system for brokers that keeps contacts, documents, accounts and notes side by side.', Records, 'group-has-[#core-t-profiles:checked]/tools:block'],
  ['verification', 'Identity checks', 'Review submitted files, request a clearer copy and record why each decision was made.', Identity, 'group-has-[#core-t-verification:checked]/tools:block'],
  ['funding', 'Funding requests', 'Follow deposits and withdrawals from submission through review to approval.', Funding, 'group-has-[#core-t-funding:checked]/tools:block'],
  ['partners', 'Partner management', 'Link every referred client to the right introducing broker and keep commission terms visible.', Partners, 'group-has-[#core-t-partners:checked]/tools:block'],
  ['accounts', 'Account setup', 'Open, group and review trading accounts from the client’s profile.', Accounts, 'group-has-[#core-t-accounts:checked]/tools:block'],
  ['reports', 'Reporting', 'A forex broker back office with analytics dashboard helps managers spot funding trends and pending work.', Reports, 'group-has-[#core-t-reports:checked]/tools:block'],
];

export default function Features() {
  return (
    <section id="features" aria-labelledby="core-features-heading" className={`${section} group/tools scroll-mt-20`}>
      <div className={wrap}>
        <h2 id="core-features-heading" className={`${h2} max-w-[17em]`}>Brokerage management software, one client at the centre.</h2>
        <p className={`${lead} text-(--brand-muted)`}>Back office software for forex and crypto brokers should spare your team from copying details between tools. Pick a module to see what it handles.</p>
        <div className="mt-[clamp(24px,3vw,48px)] grid grid-cols-[1fr_1.25fr] items-stretch gap-[clamp(24px,4vw,64px)] max-lg:grid-cols-[minmax(0,1fr)]">
          <fieldset className="flex min-w-0 flex-col justify-between max-lg:grid max-lg:grid-cols-2 max-lg:gap-2">
            <legend className="sr-only">Pick a module</legend>
            {tools.map(([id, name], i) => (
              <label key={id} className="flex flex-1 cursor-pointer items-center rounded-2xl px-[clamp(14px,1.8vw,26px)] py-3 text-[clamp(20px,2.1vw,30px)] leading-tight font-bold tracking-[-.03em] text-(--brand-muted) [transition:background-color_.2s,color_.2s] hover:text-(--brand-ink) has-checked:bg-(--brand-primary) has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--brand-primary) max-lg:bg-white max-lg:text-[15px] max-lg:tracking-[-.01em]">
                <input className="sr-only" type="radio" name="core-tool" id={`core-t-${id}`} defaultChecked={i === 0} />{name}
              </label>
            ))}
          </fieldset>
          <div className="min-w-0 rounded-[28px] bg-[#e3d8fa] p-[clamp(16px,3.4vw,52px)] flex flex-col justify-center lg:min-h-[470px] max-md:rounded-[20px]">
            {tools.map(([id, name, text, Panel, show]) => (
              <div key={id} className={`hidden ${show}`}>
                <h3 className="sr-only">{name}</h3>
                <p className="mb-[clamp(18px,2.2vw,32px)] max-w-[30em] text-[clamp(16px,1.35vw,19px)] leading-[1.5] text-pretty text-[#3a2766]">{text}</p>
                <div aria-hidden="true"><Panel /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
