import { Badge, Bar, Line } from './record';
import { button, wrap } from './ui';

const title = 'text-[16px] font-bold';
const profile = [['Profile status', 'check', 'good'], ['Assigned manager', 'person', 'plain'], ['Referral source', 'link', 'plain']];
const trail = ['check', 'coin', 'paper', 'person'];

/** A drawing of one client's card: real labels, no invented people or figures. */
function ClientRecord() {
  return (
    <figure className="animate-trader-fade-up motion-reduce:animate-none">
      <figcaption className="mb-3 text-[16px] font-semibold text-white">Sample client card</figcaption>
      <div className="grid grid-cols-[.9fr_1.25fr_.9fr] overflow-hidden rounded-[24px] bg-white text-(--brand-ink) shadow-[0_40px_90px_-20px_#24104f66] max-lg:grid-cols-2 max-md:grid-cols-[minmax(0,1fr)] max-md:rounded-[18px]">
        <div className="bg-[#f6f2fe] p-[clamp(20px,2.2vw,32px)] max-lg:col-span-2 max-md:col-span-1">
          <div className="flex items-center gap-4"><Badge name="person" tone="main" className="size-16" /><span className="grid flex-1 gap-2.5"><Bar className="h-4! w-4/5" /><Bar className="w-1/2" /></span></div>
          <ul className="mt-6 grid gap-3 max-lg:grid-cols-3 max-md:grid-cols-1">
            {profile.map(([label, icon, tone]) => <li key={label} className="flex items-center gap-3 rounded-xl bg-white p-3"><Badge name={icon} tone={tone} className="size-10" /><span className="grid flex-1 gap-2"><span className={title}>{label}</span><Bar className="w-3/5" /></span></li>)}
          </ul>
        </div>
        <div className="grid content-between gap-5 p-[clamp(20px,2.2vw,32px)]">
          <div><h2 className={title}>Trading accounts</h2><div className="mt-3 grid gap-2.5"><Line icon="chart" tone="main" state="check" /><Line icon="chart" tone="plain" state="check" widths={['w-1/2', 'w-1/3']} /></div></div>
          <div><h2 className={title}>Funding requests</h2><div className="mt-3 grid gap-2.5"><Line icon="coin" tone="plain" state="clock" stateTone="wait" widths={['w-2/3', 'w-2/5']} /></div></div>
        </div>
        <div className="border-l border-(--brand-border) p-[clamp(20px,2.2vw,32px)] max-md:border-t max-md:border-l-0">
          <h2 className={title}>Activity trail</h2>
          <ol className="mt-4" aria-hidden="true">
            {trail.map((icon, i) => <li key={icon} className="relative flex gap-3.5 pb-5 last:pb-0 before:absolute before:top-9 before:bottom-0 before:left-[17px] before:w-0.5 before:bg-(--brand-purple-soft) last:before:hidden"><Badge name={icon} tone={i ? 'plain' : 'main'} className="size-9" /><span className="grid flex-1 content-center gap-2"><Bar className={['w-4/5', 'w-3/5', 'w-11/12', 'w-2/3'][i]} /><Bar className="h-2! w-2/5 opacity-60" /></span></li>)}
          </ol>
        </div>
      </div>
    </figure>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="core-heading" className="hero relative isolate pt-[clamp(128px,18svh,176px)] max-md:pt-[124px]">
      <div className="absolute inset-x-0 top-0 bottom-[150px] -z-10 bg-(--brand-primary-hover) max-md:bottom-[420px]" aria-hidden="true" />
      <div className={wrap}>
        <div className="grid grid-cols-[1.55fr_1fr] items-end gap-x-[clamp(28px,5vw,80px)] gap-y-7 text-white max-lg:grid-cols-[minmax(0,1fr)]">
          <h1 id="core-heading" className="text-[clamp(38px,min(4.9vw,9.5svh),84px)] leading-[1] font-bold tracking-[-.05em] text-balance">Forex Back Office Software <span className="block text-[#d9c4ff]">That Keeps Teams Aligned.</span></h1>
          <div className="lg:pb-2">
            <p className="max-w-[32em] text-[clamp(16px,1.3vw,19px)] leading-[1.6] text-pretty text-[#efe8ff]">AynX Core is forex back office software that brings client records, approvals, accounts and partner activity into one workspace, so work moves without chasing colleagues.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className={`${button} bg-white text-[#2c1d55] hover:bg-[#ece4fc]`} href="/contact">Book a walkthrough</a>
              <a className={`${button} border border-[#ffffff80] hover:bg-[#ffffff1f]`} href="#features">Explore the modules</a>
            </div>
          </div>
        </div>
        <div className="mt-[clamp(28px,4.4svh,56px)]"><ClientRecord /></div>
      </div>
    </section>
  );
}
