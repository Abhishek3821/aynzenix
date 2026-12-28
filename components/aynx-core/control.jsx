import { h2, lead, section, wrap } from './ui';

const roles = ['Operations', 'Compliance', 'Finance', 'Sales'];
const actions = [
  ['View client profiles', [1, 1, 1, 1]],
  ['Approve documents', [0, 1, 0, 0]],
  ['Approve withdrawals', [0, 0, 1, 0]],
  ['Open trading accounts', [1, 0, 0, 0]],
  ['Edit partner commission', [0, 0, 1, 0]],
];

const Mark = ({ allowed }) => (
  <>
    <span className="sr-only">{allowed ? 'Allowed' : 'Not allowed'}</span>
    {allowed
      ? <svg className="mx-auto size-8 rounded-full bg-(--brand-primary) p-2 text-white max-md:size-6 max-md:p-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 12 6 6L20 6" /></svg>
      : <span className="mx-auto block h-0.5 w-3.5 rounded bg-[#8d7bb3]" aria-hidden="true" />}
  </>
);

export default function Control() {
  return (
    <section aria-labelledby="core-control-heading" className={`${section} bg-(--brand-purple-soft)`}>
      <div className={`${wrap} grid grid-cols-[.85fr_1.25fr] items-center gap-[clamp(32px,5vw,84px)] max-lg:grid-cols-[minmax(0,1fr)]`}>
        <div>
          <h2 id="core-control-heading" className={h2}>You decide who can do what</h2>
          <p className={`${lead} text-[#544a6e]`}>Give each team its own permissions, and keep sensitive actions with the people responsible for them.</p>
          <p className={`${lead} text-[#544a6e]`}>Every approval and edit is written to the client’s history, with a name and a time.</p>
        </div>
        <div className="rounded-[24px] bg-white p-[clamp(12px,2.2vw,32px)] max-md:rounded-[18px]">
          <table className="w-full table-fixed border-collapse text-[clamp(12px,1.1vw,15px)]">
            <caption className="sr-only">Example permissions for four teams</caption>
            <thead>
              <tr>
                <th className="w-[32%] pb-4 text-left font-normal text-(--brand-muted)" scope="col">Example setup</th>
                {roles.map(role => <th key={role} className="pb-4 text-center font-bold max-md:h-[104px] max-md:align-bottom" scope="col"><span className="max-md:inline-block max-md:rotate-180 max-md:[writing-mode:vertical-rl]">{role}</span></th>)}
              </tr>
            </thead>
            <tbody>
              {actions.map(([action, allowed]) => (
                <tr key={action} className="border-t border-(--brand-border)">
                  <th className="py-[clamp(14px,1.5vw,22px)] pr-2 text-left leading-snug font-semibold" scope="row">{action}</th>
                  {allowed.map((value, i) => <td key={roles[i]} className="text-center"><Mark allowed={value === 1} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
