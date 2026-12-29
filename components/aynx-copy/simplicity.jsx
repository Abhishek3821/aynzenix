import { arrow, button, cover, light, screen, text } from './shared';

const marks = ['M5 19 19 5M8 5h11v11', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z', 'M12 3v18M4 7.5l16 9M20 7.5l-16 9'];

export default function Simplicity() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="ac-simplicity-heading">
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 grid-cols-[1.1fr_1fr_1fr] gap-[clamp(14px,2vw,34px)] max-lg:grid-cols-2 max-lg:grid-rows-[auto_1fr] max-md:gap-2.5">
        <div className="flex flex-col max-lg:col-span-full">
          <h2 id="ac-simplicity-heading" className="text-[clamp(38px,min(5vw,10svh),92px)] leading-none font-bold tracking-[-.06em]">CLARITY.</h2>
          <h3 className="mt-[clamp(8px,2.4svh,34px)] font-medium text-[clamp(20px,min(2.2vw,4.4svh),38px)] leading-[1.25] tracking-[-.03em] text-balance">Social Trading Platform<span className="block text-[#a4512a]">for Brokers</span></h3>
          <div className="my-[clamp(12px,3svh,30px)] flex gap-2.5 border-b border-[#dfcfc4] pb-[clamp(12px,3svh,30px)] text-[#c96f3f] max-md:hidden" aria-hidden="true">
            {marks.map(d => <span key={d} className="grid aspect-square w-[clamp(36px,3.4vw,56px)] place-items-center rounded-[28%] border-2 border-[#e6a07a]"><svg className="w-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg></span>)}
          </div>
          <p className="max-w-[36ch] text-[clamp(17px,min(1.5vw,2.9svh),25px)] leading-[1.4] font-medium max-md:mt-2">Clients should know what they are copying.</p>
          <p className="mt-2 mb-4 max-w-[40ch] text-[clamp(16px,min(1.25vw,2.5svh),21px)] leading-[1.5] text-[#59616a]">Show strategy history, risk and charges in plain view before anyone presses follow.</p>
          <a className={`${button} mt-auto rounded-[10px]! bg-[#e6a07a] text-[#2b2f35] hover:bg-[#eeb091] max-lg:mt-4 max-md:mt-3`} href="/contact">Contact us {arrow}</a>
        </div>
        <figure className="relative min-h-[15svh] overflow-hidden rounded-[clamp(12px,1.2vw,20px)]"><img className={`${cover} object-[70%_center]`} src="/images/sections/tap-phone.webp" alt="A person in a white shirt tapping a phone" loading="lazy" /></figure>
        <div className="flex min-w-0 flex-col overflow-hidden rounded-[clamp(12px,1.2vw,20px)]">
          <div className="flex items-start justify-between gap-3 bg-[#eceef0] p-[clamp(14px,2vw,34px)]">
            <div><h3 className="text-[clamp(18px,min(2.1vw,4.2svh),36px)] leading-[1.1] font-semibold tracking-[-.035em]">Control stays close</h3><p className={`${text} mt-2`}>Follow, pause or stop.</p></div>
            <span className="grid aspect-square w-[clamp(34px,3.6vw,60px)] shrink-0 place-items-center rounded-full bg-[#e6a07a] text-[#2b2f35] max-md:hidden" aria-hidden="true"><svg className="w-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V4M5 11l7-7 7 7" /></svg></span>
          </div>
          <article className="relative isolate flex flex-1 flex-col justify-end p-[clamp(14px,2vw,34px)] text-white">
            <img className={`${cover} -z-20`} src="/images/sections/misty-hills.webp" alt="" loading="lazy" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#262b31f2] from-35% to-[#262b3140]" />
            <p className="mb-2 text-[15px] font-semibold text-[#ffc7a5]">COPY TRADING SOLUTION</p>
            <h3 className="text-[clamp(18px,min(2vw,4svh),34px)] leading-[1.15] font-normal tracking-[-.03em]">A copy trading solution<span className="block">clients can read.</span></h3>
            <p className={`${text} mt-2 text-[#e3e6ea]`}>Clear limits and visible fees help your support team answer questions before they become complaints.</p>
            <a className={`${button} mt-4 rounded-[10px]! gap-3! whitespace-nowrap bg-white text-[#2b2f35] hover:bg-[#f3e4da]`} href="/contact">Contact us {arrow}</a>
          </article>
        </div>
      </div>
    </section>
  );
}
