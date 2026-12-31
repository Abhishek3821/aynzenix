import { lead, Photo, primary, Screen, secondary } from '../platforms/shared';

export default function MarketHero() {
  return (
    <Screen id="market-heading" tone="light" className="hero isolate pb-0!">
      <Photo name="market-hero" alt="A rowing boat crossing a clear mountain lake in the morning" eager className="-z-10 object-[42%_38%] max-lg:object-[36%_100%]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[72%] bg-linear-to-b from-(--brand-paper) from-22% to-transparent" />
      <h1 id="market-heading" className="mx-auto max-w-[17ch] text-center text-[clamp(40px,min(5.9vw,11svh),112px)] leading-[.98] font-semibold tracking-[-.06em] text-[#0c3b40] text-balance lg:pt-[3.5svh]">A multi market trading platform, made simple.</h1>
      {/* The page colour rises into the corner of the photo and carries the text. */}
      <div className="relative mt-auto ml-auto w-[min(46vw,640px)] rounded-tl-[clamp(36px,4.5vw,72px)] bg-(--brand-paper) -mr-[clamp(16px,3.5vw,56px)] py-[clamp(20px,4svh,40px)] pr-[clamp(16px,3.5vw,56px)] pl-[clamp(24px,3.4vw,56px)] max-lg:w-[min(88vw,620px)]">
        <p className={`${lead} text-[clamp(15px,1.3vw,20px)]! leading-[1.55]! text-[#2f4a4d]!`}>AynX Market is a multi market trading platform that gives your clients forex, indices, commodities and digital assets in a single, easy-to-read view.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a className={primary} href="/contact">Plan your workspace</a>
          <a className={secondary} href="#market-range">See the markets</a>
        </div>
      </div>
    </Screen>
  );
}
