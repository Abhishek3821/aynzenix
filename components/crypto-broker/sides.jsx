const sides = [
  ['Make trading feel easy.', 'Give clients a crypto brokerage platform for following prices and placing orders, at home or on the move.', '/products/aynx-trader', 'Explore AynX Trader', 'bg-[linear-gradient(140deg,#7543d6,#43277e)]', <><rect x="34" y="8" width="52" height="84" rx="11" /><path d="m44 60 10-14 9 8 14-22M44 76h32" /></>],
  ['Keep the business in order.', 'Crypto brokerage back office software for client accounts, requests and everyday checks.', '/products/aynx-core', 'Explore AynX Core', 'bg-[linear-gradient(140deg,#17757a,#123b4d)]', <><rect x="12" y="16" width="96" height="66" rx="10" /><path d="M12 34h96M26 50l6 6 11-12M56 50h38M26 68h68" /></>],
];

/** The two sides of one brokerage: what clients do, and what the team looks after. */
export default function Sides() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center gap-[clamp(20px,4svh,44px)] bg-(--brand-paper) px-[clamp(16px,3.5vw,56px)] pt-[clamp(88px,13svh,112px)] pb-[clamp(24px,4.5svh,48px)] text-(--brand-ink)" aria-labelledby="cb-sides-heading">
      <header className="mx-auto w-full max-w-[1500px] text-center">
        <h2 id="cb-sides-heading" className="text-[clamp(32px,min(4.2vw,8svh),76px)] leading-[1.04] font-bold tracking-[-.05em] text-balance">Your clients trade.<br /><span className="text-(--brand-purple-ink)">Your team takes care.</span></h2>
        <p className="mt-3 text-[clamp(16px,1.25vw,21px)] text-(--brand-muted)">One brokerage, seen from the front desk and the back.</p>
      </header>
      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-2 gap-4 max-md:grid-cols-1">
        {sides.map(([title, line, href, link, look, art]) => (
          <article key={href} className={`grid min-h-[clamp(250px,42svh,460px)] grid-cols-[1fr_auto] items-center gap-6 rounded-[30px] p-[clamp(22px,2.6vw,48px)] text-white max-md:rounded-[22px] ${look}`}>
            <div className="flex h-full flex-col items-start justify-between gap-6">
              <h3 className="text-[clamp(26px,2.6vw,46px)] leading-[1.06] font-semibold tracking-[-.045em] text-balance">{title}</h3>
              <div><p className="max-w-[34em] text-[clamp(16px,1.15vw,20px)] leading-[1.5]">{line}</p><a className="mt-5 inline-flex min-h-[48px] items-center rounded-[14px] bg-white px-5 text-[16px] font-semibold text-[#241a38] hover:opacity-85" href={href}>{link}</a></div>
            </div>
            <svg className="w-[clamp(100px,12vw,220px)] max-lg:hidden" viewBox="0 0 120 100" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{art}</svg>
          </article>
        ))}
      </div>
    </section>
  );
}
