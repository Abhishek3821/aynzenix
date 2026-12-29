import { h2, lead, section, wrap } from './ui';

const actions = [['Update contact details', 'Client support'], ['Accept identity documents', 'Compliance'], ['Release withdrawals', 'Finance'], ['Create trading accounts', 'Operations'], ['Change partner terms', 'Management']];
const colours = ['bg-[#efe7ff] text-[#4b2396]', 'bg-[#d8f5f3] text-[#0f5f63]', 'bg-[#fdf0d8] text-[#7a4a08]', 'bg-[#fbe0ea] text-[#8a2650]', 'bg-[#1d1433] text-white'];

export default function Control() {
  return (
    <section aria-labelledby="core-control-heading" className={`${section} bg-(--brand-purple-soft)`}>
      <div className={`${wrap} grid grid-cols-[.85fr_1.25fr] items-center gap-[clamp(32px,5vw,84px)] max-lg:grid-cols-[minmax(0,1fr)]`}>
        <div>
          <h2 id="core-control-heading" className={h2}>Your broker admin panel, your rules.</h2>
          <p className={`${lead} text-[#544a6e]`}>Match access to responsibility. Sensitive actions stay with the people accountable for them, and changes leave a clear trail.</p>
        </div>
        <div className="rounded-[24px] bg-white p-[clamp(12px,2.2vw,32px)] max-md:rounded-[18px]">
          <table className="w-full border-collapse text-[clamp(16px,1.35vw,20px)]">
            <thead><tr className="text-left text-[16px] text-(--brand-muted)"><th className="pb-3 font-semibold" scope="col">Action</th><th className="pb-3 font-semibold" scope="col">Typical owner</th></tr></thead>
            <tbody>
              {actions.map(([action, owner], i) => (
                <tr key={action} className="border-t border-(--brand-border)">
                  <th className="py-[clamp(12px,1.3vw,20px)] pr-3 text-left leading-snug font-semibold" scope="row">{action}</th>
                  <td><span className={`inline-block rounded-full px-4 py-2 text-[15px] leading-tight font-semibold ${colours[i]}`}>{owner}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 border-t border-(--brand-border) pt-4 text-[15px] leading-[1.5] text-(--brand-muted)">An example setup. Your roles can be planned around your own structure.</p>
        </div>
      </div>
    </section>
  );
}
