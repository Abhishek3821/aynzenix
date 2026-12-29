import { huge, inner, lead, Look, Section } from '../kit';

const alerts = [['Target reached', 'EUR/USD hit your take profit level.', 'bg-white'], ['Stop triggered', 'Your GBP/USD trade has closed.', 'bg-white/85'], ['Funds received', 'Your deposit is now in your account.', 'bg-white/70'], ['Market open', 'London is open. Check your watchlist.', 'bg-white/55']];

/** A phone lock screen with a short stack of alerts. */
export function LockScreen() {
  return (
    <Look colours={['#7543d6', '#f7f7fb', '#cdb5ff', '#9fe8e0', '#ffd98a', '#f8c9dc']}>
      <Section id="at-lock" tone="dark" className="pb-0!">
        <div className={`${inner} grid grid-cols-[1fr_1fr] gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1`}>
          <div className="flex flex-col justify-center gap-[clamp(14px,3svh,34px)]"><h2 id="at-lock" className={huge}>Your brand, on <span className="block text-(--c3)">their lock screen.</span></h2><p className={`${lead} text-white!`}>Give forex traders a white label trading app that alerts them to the moments they choose, with your brokerage name on every message.</p></div>
          <div className="mx-auto mt-auto flex w-[min(100%,460px)] flex-col rounded-t-[56px] border-[12px] border-b-0 border-[#120d20] bg-[linear-gradient(160deg,#2a1857,#0f4a55)] px-4 pt-6 pb-[clamp(24px,6svh,70px)]">
            <p className="text-center text-[clamp(60px,11svh,104px)] leading-none font-semibold tracking-[-.05em]" aria-hidden="true">8:32</p>
            <ul className="mt-[clamp(16px,4svh,44px)] grid gap-2.5">{alerts.map(([title, line, look]) => <li key={title} className={`rounded-[20px] px-4 py-[clamp(10px,1.8svh,16px)] text-[#1d1a2b] ${look}`}><p className="text-[16px]"><b>{title}</b></p><p className="mt-0.5 text-[15px] leading-snug">{line}</p></li>)}</ul>
          </div>
        </div>
      </Section>
    </Look>
  );
}
