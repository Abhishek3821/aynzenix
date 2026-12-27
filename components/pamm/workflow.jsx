import { body, inner, light, screen, title } from './shared';

// Each step sits on the ribbon: its column, its height on the curve, and its colours.
const steps = [
  ['Connect your ecosystem', 'Connect master and investor accounts to your brokerage, then define permissions and reporting needs with our team.', '16.67%', '68%', '#cbb2fb,#7543d6 55%,#3d1c86'],
  ['Configure your allocations', 'Define participation, allocation methods and fee structures to suit your brokerage model.', '50%', '34%', '#8fe9e6,#167a7f 55%,#0a4348'],
  ['Monitor and manage', 'Review strategy activity and investor reporting, then refine your workflows as your network grows.', '83.33%', '60%', '#f4b6cb,#a94a6c 55%,#5f1f3a'],
];

export default function Workflow() {
  return (
    <section className={`${screen} ${light}`} id="pamm-workflow" aria-labelledby="pamm-workflow-heading">
      <div className={inner}>
        <h2 id="pamm-workflow-heading" className={title}>From connection to clarity, in three steps.</h2>
        <div className="relative my-[clamp(8px,2svh,24px)] min-h-[150px] flex-1" aria-hidden="true">
          <svg className="absolute inset-y-0 left-1/2 h-full w-screen -translate-x-1/2 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
            <defs>
              <linearGradient id="pamm-path" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#e4d8fc" /><stop offset=".2" stopColor="#a87ff0" /><stop offset=".5" stopColor="#3acac8" /><stop offset=".83" stopColor="#dc7d9e" /><stop offset="1" stopColor="#f8d9e3" /></linearGradient>
            </defs>
            <path d="M0 40C6 60 10 68 18 68C32 68 36 34 50 34S68 60 82 60C90 60 95 46 100 34" stroke="url(#pamm-path)" strokeWidth="26" vectorEffect="non-scaling-stroke" />
          </svg>
          {steps.map(([name, , left, top, colours], i) => (
            <span key={name} className="absolute flex size-[clamp(72px,min(13vw,24svh),210px)] -translate-1/2 items-center justify-center rounded-full font-[Georgia,serif] text-[clamp(30px,min(5vw,9svh),84px)] text-white shadow-[0_24px_50px_#4a20a040]" style={{ left, top, background: `radial-gradient(circle at 32% 26%, ${colours})` }}>{i + 1}</span>
          ))}
        </div>
        <ol className="grid grid-cols-3 gap-[clamp(16px,3vw,48px)] max-md:grid-cols-1 max-md:gap-3">
          {steps.map(([name, text]) => (
            <li key={name} className="md:text-center">
              <h3 className="font-[Georgia,serif] text-[clamp(19px,2vw,33px)] leading-[1.2]">{name}</h3>
              <p className={`${body} mt-1.5`}>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
