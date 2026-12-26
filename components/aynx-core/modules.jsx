const art = 'mb-auto block h-40 w-full';

const clients = (
  <svg className={art} viewBox="0 0 320 150" aria-hidden="true">
    {[['#b899f5', 110, 0.9], ['#3acac8', 88, 0.5], ['#dc7d9e', 126, 0.25]].map(([color, name, badge], i) => (
      <g key={color} transform={`translate(0 ${i * 50})`}>
        <rect width="320" height="40" rx="10" fill="#fff" opacity=".06" />
        <circle cx="24" cy="20" r="11" fill={color} />
        <rect x="46" y="12" width={name} height="6" rx="3" fill="#f3edf8" opacity=".8" />
        <rect x="46" y="24" width="60" height="5" rx="2.5" fill="#f3edf8" opacity=".3" />
        <rect x="250" y="12" width="54" height="17" rx="8.5" fill="#3acac8" opacity={badge} />
      </g>
    ))}
  </svg>
);

const accounts = (
  <svg className={art} viewBox="0 0 320 150" aria-hidden="true">
    {[[60, 10, '#3b2a75'], [35, 35, '#5a3cae'], [10, 60, '#7543d6']].map(([x, y, fill]) => (
      <rect key={fill} x={x} y={y} width="250" height="80" rx="14" fill={fill} stroke="#ffffff30" />
    ))}
    <rect x="30" y="80" width="34" height="24" rx="5" fill="#f3edf8" opacity=".8" />
    <rect x="30" y="118" width="120" height="7" rx="3.5" fill="#fff" opacity=".7" />
    <circle cx="232" cy="120" r="10" fill="#3acac8" />
  </svg>
);

const funding = (
  <svg className={art} viewBox="0 0 320 150" aria-hidden="true">
    {[46, 70, 58, 92, 80, 116, 104, 134].map((height, i) => (
      <rect key={height} x={i * 40 + 6} y={146 - height} width="24" height={height} rx="6" fill={i % 2 ? '#3acac8' : '#7543d6'} />
    ))}
  </svg>
);

const partners = (
  <svg className={art} viewBox="0 0 320 150" aria-hidden="true">
    <path d="M160 28V66M160 66H60v34M160 66h100v34M160 66v34" fill="none" stroke="#b899f5" strokeWidth="2" opacity=".6" />
    <circle cx="160" cy="24" r="20" fill="#7543d6" />
    {[60, 160, 260].map(x => (
      <g key={x}>
        <circle cx={x} cy="118" r="18" fill="#17172a" stroke="#3acac8" strokeWidth="2" />
        <circle cx={x} cy="118" r="6" fill="#3acac8" />
      </g>
    ))}
  </svg>
);

const line = 'M0 120 40 104 80 112 120 72 160 86 200 48 240 62 280 30 320 16';
const reports = (
  <svg className={art} viewBox="0 0 320 150" aria-hidden="true">
    <path d={`${line}V150H0Z`} fill="#7543d6" opacity=".28" />
    <path d={line} fill="none" stroke="#b899f5" strokeWidth="3" />
    <circle cx="200" cy="48" r="6" fill="#3acac8" />
  </svg>
);

const modules = [
  ['Client management', 'Profiles, documents and status for every client.', '1,284', 'sample clients', clients, 'col-span-2'],
  ['Trading accounts', 'Open, group and review accounts.', '1,906', 'sample accounts', accounts, ''],
  ['Deposits and withdrawals', 'Follow each request from submission to approval.', '42', 'requests today', funding, ''],
  ['Introducing brokers', 'See partner networks and how commissions flow.', '36', 'sample partners', partners, ''],
  // The last module fills the rest of its row on wide screens.
  ['Reporting', 'Turn daily activity into a view you can act on.', '12', 'saved report views', reports, 'col-span-3 max-lg:col-auto'],
];

export default function Modules() {
  return (
    <div className="mx-auto grid max-w-[1400px] grid-cols-4 gap-4 max-lg:grid-cols-2 max-[37.5625rem]:grid-cols-[minmax(0,1fr)]">
      {modules.map(([title, text, value, unit, graphic, span]) => (
        <article key={title} className={`flex flex-col gap-3 rounded-[22px] bg-[#17172a] p-6 text-[#f3edf8] max-[37.5625rem]:col-auto ${span}`}>
          {graphic}
          <h3 className="text-[clamp(18px,1.5vw,23px)] font-semibold tracking-[-.02em]">{title}</h3>
          <p className="text-[14px] leading-[1.7] text-[#b4aec4]">{text}</p>
          <p className="mt-1.5 border-t border-[#b899f52b] pt-3.5 text-[13px] leading-[1.7] text-[#b4aec4]">
            <b className="mr-1.5 text-[24px] text-[#3acac8] tabular-nums">{value}</b> {unit}
          </p>
        </article>
      ))}
    </div>
  );
}
