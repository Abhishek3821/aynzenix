import { huge, inner, lead, Look, Section } from '../kit';

const alerts = [['Price alert', 'Gold reached the level you set.', '08:31', 'bg-white'], ['Order filled', 'Buy 0.50 EUR/USD at 1.0842.', '08:20', 'bg-white/85'], ['Margin reminder', 'You are using more than half of your margin.', '08:04', 'bg-white/70'], ['Before the news', 'A calendar event starts in 30 minutes.', '07:30', 'bg-white/55']];

/** A phone lock screen with a short stack of alerts. */
export function LockScreen() {
  return (
    <Look colours={['#7543d6', '#f7f7fb', '#cdb5ff', '#9fe8e0', '#ffd98a', '#f8c9dc']}>
      <Section id="at-lock" tone="dark" className="pb-0!">
        <div className={`${inner} grid grid-cols-[1fr_1fr] gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1`}>
          <div className="flex flex-col justify-center gap-[clamp(14px,3svh,34px)]"><h2 id="at-lock" className={huge}>Only the news that matters.</h2><p className={`${lead} text-white!`}>Traders pick what may interrupt them: a price, a fill, a margin level or a calendar event. Everything else waits inside the app.</p></div>
          <div className="mx-auto mt-auto flex w-[min(100%,460px)] flex-col rounded-t-[56px] border-[12px] border-b-0 border-[#120d20] bg-[linear-gradient(160deg,#2a1857,#0f4a55)] px-4 pt-6 pb-[clamp(24px,6svh,70px)]">
            <p className="text-center text-[clamp(60px,11svh,104px)] leading-none font-semibold tracking-[-.05em]">8:32</p>
            <ul className="mt-[clamp(16px,4svh,44px)] grid gap-2.5">{alerts.map(([title, line, time, look]) => <li key={title} className={`rounded-[20px] px-4 py-[clamp(10px,1.8svh,16px)] text-[#1d1a2b] ${look}`}><p className="flex justify-between text-[15px]"><b>{title}</b><time>{time}</time></p><p className="mt-0.5 text-[14px] leading-snug">{line}</p></li>)}</ul>
            <p className="mt-4 text-center text-[13px]">Example alerts</p>
          </div>
        </div>
      </Section>
    </Look>
  );
}
