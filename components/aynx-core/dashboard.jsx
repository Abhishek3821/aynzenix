const stats = [['Active clients', '1,284'], ['Pending checks', '18'], ['Requests today', '42']];
const rows = [
  ['CL', 'A', 'Deposit', '$2,500', 'Approved'],
  ['RK', 'B', 'Withdrawal', '$800', 'Pending'],
  ['MS', 'C', 'Identity check', '—', 'Review'],
  ['JP', 'D', 'New account', '—', 'Approved'],
  ['AN', 'E', 'Deposit', '$5,000', 'Pending'],
];
const tone = { Approved: 'bg-[#3acac81f] text-[#3acac8]', Pending: 'bg-[#b899f526] text-[#c9aefc]', Review: 'bg-[#dc7d9e26] text-[#f0a0bb]' };
const cell = 'border-t border-[#ffffff12] px-1.5 py-2.5';
const head = 'px-1.5 pb-2.5 font-medium text-[#9a93ad]';
const amount = 'max-[37.5625rem]:hidden';
const trend = 'M0 160C60 150 80 108 140 118S230 150 290 96 390 84 440 62 540 56 600 20';

export default function Dashboard() {
  return (
    <figure className="min-w-0">
      <div role="img" aria-label="Illustrative dashboard with client, funding and verification figures." className="grid grid-cols-[56px_minmax(0,1fr)] overflow-hidden rounded-[20px] bg-[#121322] text-[#f3edf8] shadow-[0_34px_80px_#3b265b40] max-[37.5625rem]:grid-cols-[minmax(0,1fr)]">
        <aside className="flex flex-col items-center gap-[18px] bg-[#0b0c14] py-6 max-[37.5625rem]:hidden">
          {['bg-[#b899f5]', ...Array(4).fill('bg-[#ffffff1f]')].map((color, i) => <i key={i} className={`size-5 rounded-md ${color}`} />)}
        </aside>
        <div className="grid min-w-0 gap-[18px] p-[22px] max-[37.5625rem]:p-3.5">
          <div className="grid grid-cols-3 gap-3 max-[37.5625rem]:grid-cols-[minmax(0,1fr)]">
            {stats.map(([label, value]) => (
              <span key={label} className="rounded-xl bg-[#ffffff0c] p-3.5 text-[12px] text-[#9a93ad]">
                {label}<b className="mt-1.5 block text-[clamp(20px,2vw,30px)] text-[#f3edf8] tabular-nums">{value}</b>
              </span>
            ))}
          </div>
          <svg className="block h-[190px] w-full" viewBox="0 0 600 190" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 40H600M0 95H600M0 150H600" stroke="#ffffff12" />
            <path d={`${trend}V190H0Z`} fill="#7543d640" />
            <path d={trend} fill="none" stroke="#b899f5" strokeWidth="3" />
            <path d="M0 172C90 164 150 140 230 150S380 130 450 120 560 100 600 90" fill="none" stroke="#3acac8" strokeWidth="2" />
          </svg>
          <table className="w-full border-collapse text-left text-[12px]">
            <thead><tr><th className={head}>Client</th><th className={head}>Request</th><th className={`${head} ${amount}`}>Amount</th><th className={head}>Status</th></tr></thead>
            <tbody>
              {rows.map(([initials, letter, request, value, status]) => (
                <tr key={letter}>
                  <td className={cell}><i className="mr-[9px] inline-grid size-[26px] place-items-center rounded-full bg-[#7543d6] text-[9px] font-semibold not-italic max-[37.5625rem]:hidden">{initials}</i>Sample Client {letter}</td>
                  <td className={cell}>{request}</td>
                  <td className={`${cell} ${amount}`}>{value}</td>
                  <td className={cell}><em className={`rounded-[20px] px-2.5 py-1 text-[11px] not-italic ${tone[status]}`}>{status}</em></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <figcaption className="mt-3 text-[11px] text-[#6c687b]">Illustrative demo data.</figcaption>
    </figure>
  );
}
