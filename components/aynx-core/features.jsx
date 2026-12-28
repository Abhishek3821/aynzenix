import { Initials, Row, Status } from './record';
import { h2, lead, section, wrap } from './ui';

const card = 'rounded-[18px] bg-white p-[clamp(18px,2vw,28px)] shadow-[0_24px_60px_-24px_#4a2d8a59]';

const Profiles = () => (
  <div className={card}>
    <p className="rounded-xl border-2 border-(--brand-primary) px-4 py-3 text-[16px]">mar</p>
    <ul className="mt-3">
      {[['EM', 'Elena Marsh', 'Client 20418', 'Verified', 'good'], ['MO', 'Marta Oliveira', 'Client 20377', 'In review', 'wait'], ['JM', 'Jon Marlowe', 'Client 19864', 'Verified', 'good']].map(([initials, name, id, status, tone]) => (
        <li key={id} className="flex items-center gap-3.5 border-t border-(--brand-border) py-3.5 first:border-t-0">
          <Initials>{initials}</Initials>
          <span className="min-w-0 flex-1"><span className="block text-[15px] font-semibold">{name}</span><span className="text-[13px] text-(--brand-muted)">{id}</span></span>
          <Status tone={tone}>{status}</Status>
        </li>
      ))}
    </ul>
    <div className="mt-3 rounded-xl bg-(--brand-paper) p-4">
      <p className="text-[14px] font-semibold">Elena Marsh, at a glance</p>
      <dl className="mt-3 grid grid-cols-3 gap-2">
        {[['Accounts', 2], ['Documents', 2], ['Open requests', 1]].map(([label, value]) => <div key={label} className="flex flex-col-reverse justify-end"><dt className="text-[13px] leading-snug text-(--brand-muted)">{label}</dt><dd className="text-[26px] leading-tight font-bold tracking-[-.03em]">{value}</dd></div>)}
      </dl>
    </div>
  </div>
);

const Verification = () => (
  <div className={card}>
    <div className="grid grid-cols-2 gap-3">
      <div className="flex aspect-4/3 flex-col justify-between rounded-xl bg-(--brand-purple-ink) p-[clamp(12px,1.4vw,20px)] text-white" aria-hidden="true">
        <span className="size-[38%] rounded-lg bg-[#ffffff33] [aspect-ratio:4/5]" />
        <span className="grid gap-1.5"><span className="h-1.5 w-3/4 rounded bg-[#ffffff80]" /><span className="h-1.5 w-1/2 rounded bg-[#ffffff4d]" /></span>
      </div>
      <div className="grid aspect-4/3 content-center gap-2 rounded-xl bg-(--brand-cyan-soft) p-[clamp(12px,1.4vw,20px)]" aria-hidden="true">
        {['w-1/2', 'w-full', 'w-5/6', 'w-full', 'w-2/3'].map((width, i) => <span key={i} className={`h-1.5 rounded bg-[#167a7f66] ${width}`} />)}
      </div>
    </div>
    <ul className="mt-3">
      <Row label="Passport" detail="Accepted by Marc"><Status>Accepted</Status></Row>
      <Row label="Proof of address" detail="Uploaded this morning"><Status tone="wait">To review</Status></Row>
    </ul>
    <p className="mt-2 rounded-xl bg-(--brand-paper) p-4 text-[14px] leading-[1.6]"><span className="font-semibold">Note from Marc:</span> name matches the passport. Checking the date on the utility bill.</p>
  </div>
);

const Funding = () => (
  <div className={card}>
    <p className="text-[14px] text-(--brand-muted)">Withdrawal for Elena Marsh</p>
    <p className="mt-1 text-[clamp(34px,4vw,54px)] leading-none font-bold tracking-[-.04em] tabular-nums">1,200.00 <span className="text-[.45em] tracking-normal text-(--brand-muted)">USD</span></p>
    <ol className="mt-8 grid grid-cols-3 gap-2 text-[14px] font-semibold">
      {[['Submitted', '11:42', true], ['Checked', '11:58', true], ['Approved', 'Waiting', false]].map(([step, time, done]) => (
        <li key={step} className={`border-t-4 pt-3 ${done ? 'border-(--brand-primary)' : 'border-(--brand-border)'}`}>{step}<span className="mt-0.5 block text-[13px] font-normal text-(--brand-muted)">{time}</span></li>
      ))}
    </ol>
    <ul className="mt-6"><Row label="Balance after withdrawal">11,280.00 USD</Row><Row label="Sent to">Card ending 4471</Row></ul>
  </div>
);

const Partners = () => (
  <div className={card}>
    <div className="flex items-center gap-3.5"><Initials>NP</Initials><span className="flex-1"><span className="block text-[16px] font-bold">Northline Partners</span><span className="text-[13px] text-(--brand-muted)">Introducing broker</span></span><span className="text-[14px] font-semibold">64 clients</span></div>
    <ul className="mt-2 ml-[21px]">
      {[['Harbour Desk', 31], ['Lena Fischer', 21], ['Atlas Trading Club', 12]].map(([name, clients]) => (
        <li key={name} className="relative border-l-2 border-(--brand-violet) pt-4 pl-7 last:border-transparent before:absolute before:top-0 before:-left-0.5 before:h-[42px] before:w-6 before:rounded-bl-xl before:border-b-2 before:border-l-2 before:border-(--brand-violet)">
          <span className="flex justify-between gap-3 rounded-xl bg-(--brand-paper) px-4 py-3.5 text-[14px] font-semibold">{name}<span className="shrink-0 font-normal text-(--brand-muted)">{clients} clients</span></span>
        </li>
      ))}
    </ul>
    <ul className="mt-5 border-t border-(--brand-border)"><Row label="Commission this month">3,140.00 USD</Row></ul>
  </div>
);

const Accounts = () => (
  <div className={card}>
    {[['Standard', [['500218', 'Elena Marsh', '12,480.00'], ['500204', 'Jon Marlowe', '3,905.50']]], ['Professional', [['710033', 'Harbour Desk', '88,210.00']]]].map(([group, accounts]) => (
      <div key={group} className="mt-6 first:mt-0">
        <h4 className="flex justify-between text-[16px] font-bold">{group}<span className="text-[13px] font-normal text-(--brand-muted)">USD</span></h4>
        <ul className="mt-1.5">{accounts.map(([id, name, balance]) => <Row key={id} label={id} detail={name}>{balance}</Row>)}</ul>
      </div>
    ))}
    <p className="mt-3 rounded-xl border-2 border-dashed border-(--brand-violet) py-3.5 text-center text-[14px] font-semibold text-(--brand-purple-ink)">Open another account for this client</p>
  </div>
);

const Reports = () => (
  <div className={card}>
    <p className="text-[16px] font-bold">Deposits this week</p>
    <p className="text-[13px] text-(--brand-muted)">Thousand USD</p>
    <ul className="mt-6 grid h-[230px] grid-cols-5 items-end gap-[clamp(8px,1.4vw,18px)] text-center text-[13px]">
      {[['Mon', 42, 'h-[95px]'], ['Tue', 58, 'h-[131px]'], ['Wed', 35, 'h-[79px]'], ['Thu', 71, 'h-[160px]'], ['Fri', 64, 'h-[144px]']].map(([day, value, height]) => (
        <li key={day}><span className="font-semibold tabular-nums">{value}</span><span className={`my-1.5 block rounded-t-md bg-(--brand-primary) ${height}`} aria-hidden="true" /><span className="text-(--brand-muted)">{day}</span></li>
      ))}
    </ul>
  </div>
);

// Radio buttons, so choosing a tool works without JavaScript. Class names are written out for Tailwind.
const tools = [
  ['profiles', 'Client profiles', 'Search a name and open the contact details, documents, accounts and history together.', Profiles, 'group-has-[#core-t-profiles:checked]/tools:block'],
  ['verification', 'Verification', 'Review documents beside the profile and record the reason for each decision.', Verification, 'group-has-[#core-t-verification:checked]/tools:block'],
  ['funding', 'Deposits and withdrawals', 'Follow each request from the moment it is submitted until someone approves it.', Funding, 'group-has-[#core-t-funding:checked]/tools:block'],
  ['partners', 'Introducing brokers', 'See who introduced whom, and the commission that follows.', Partners, 'group-has-[#core-t-partners:checked]/tools:block'],
  ['accounts', 'Trading accounts', 'Open, group and review accounts without leaving the client.', Accounts, 'group-has-[#core-t-accounts:checked]/tools:block'],
  ['reports', 'Reports', 'Turn the day’s activity into a view you can act on.', Reports, 'group-has-[#core-t-reports:checked]/tools:block'],
];

export default function Features() {
  return (
    <section id="features" aria-labelledby="core-features-heading" className={`${section} group/tools scroll-mt-20`}>
      <div className={wrap}>
        <h2 id="core-features-heading" className={`${h2} max-w-[13em]`}>Six tools that share the same client</h2>
        <p className={`${lead} text-(--brand-muted)`}>Nothing to export from one system and paste into another. Choose a tool to look inside.</p>
        <div className="mt-[clamp(32px,4.5vw,64px)] grid grid-cols-[1fr_1.25fr] items-stretch gap-[clamp(24px,4vw,64px)] max-lg:grid-cols-[minmax(0,1fr)]">
          <fieldset className="flex min-w-0 flex-col justify-between max-lg:grid max-lg:grid-cols-2 max-lg:gap-2">
            <legend className="sr-only">Choose a tool</legend>
            {tools.map(([id, name], i) => (
              <label key={id} className="flex flex-1 cursor-pointer items-center rounded-2xl px-[clamp(14px,1.8vw,26px)] py-3 text-[clamp(20px,2.1vw,30px)] leading-tight font-bold tracking-[-.03em] text-(--brand-muted) [transition:background-color_.2s,color_.2s] hover:text-(--brand-ink) has-checked:bg-(--brand-primary) has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--brand-primary) max-lg:bg-white max-lg:text-[15px] max-lg:tracking-[-.01em]">
                <input className="sr-only" type="radio" name="core-tool" id={`core-t-${id}`} defaultChecked={i === 0} />{name}
              </label>
            ))}
          </fieldset>
          <div className="min-w-0 rounded-[28px] bg-[#e3d8fa] p-[clamp(16px,3.4vw,52px)] lg:min-h-[664px] max-md:rounded-[20px]">
            {tools.map(([id, name, text, Panel, show]) => (
              <div key={id} className={`hidden ${show}`}>
                <h3 className="sr-only">{name}</h3>
                <p className="mb-[clamp(18px,2.2vw,32px)] max-w-[30em] text-[clamp(16px,1.35vw,19px)] leading-[1.5] text-pretty text-[#3a2766]">{text}</p>
                <Panel />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
