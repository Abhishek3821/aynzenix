import { primary, button, wrap } from './ui';

const photo = 'h-full w-full rounded-[28px] object-cover shadow-[0_30px_70px_#4a2d8a2e] max-md:rounded-[18px]';

export default function Hero() {
  return (
    <section aria-labelledby="core-heading" className="hero relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#e4d8fb,transparent_62%),radial-gradient(ellipse_at_90%_35%,#d5f3f2,transparent_45%)] pt-[clamp(150px,13vw,200px)] max-md:pt-[124px]">
      <div className={`${wrap} text-center`}>
        <p className="inline-flex items-center gap-2.5 rounded-full border border-(--brand-border) bg-white py-1.5 pr-4 pl-1.5 text-[13px] text-(--brand-muted)"><span className="rounded-full bg-(--brand-primary) px-2.5 py-0.5 text-[12px] font-semibold text-white">AynX Core</span>CRM and back office for brokers</p>
        <h1 id="core-heading" className="mx-auto mt-6 max-w-[900px] text-[clamp(42px,7vw,88px)] leading-[1.02] font-bold tracking-[-.045em] text-balance">Your whole brokerage, in one record.</h1>
        <p className="mx-auto mt-5 max-w-[600px] text-[17px] leading-[1.7] text-pretty text-(--brand-muted)">Clients, trading accounts, funding, partners and reports stay connected, so every team works from the same page.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a className={primary} href="/contact">Request a demo</a>
          <a className={`${button} border border-(--brand-border) bg-white hover:border-(--brand-violet)`} href="#features">See what&apos;s inside</a>
        </div>
      </div>

      <div className={`${wrap} mt-[clamp(36px,5vw,64px)] grid h-[clamp(300px,42vw,540px)] grid-cols-[1fr_2.2fr_1fr] items-end gap-4 max-md:h-auto max-md:grid-cols-2 max-md:gap-2.5`}>
        <img className={`${photo} !h-[78%] max-md:order-2 max-md:aspect-square max-md:!h-auto`} src="/images/core/handshake.jpg" alt="Two people shaking hands across a table." width="1200" height="900" />
        <img className={`${photo} max-md:col-span-2 max-md:aspect-4/3`} src="/images/core/meeting.jpg" alt="Two colleagues celebrating with a high five at their desk." width="1200" height="900" fetchPriority="high" />
        <img className={`${photo} !h-[78%] max-md:order-3 max-md:aspect-square max-md:!h-auto`} src="/images/core/analytics.jpg" alt="A laptop showing charts on a glass table." width="1200" height="900" />
      </div>

      <div className={`${wrap} py-10`}>
        <ul className="flex flex-wrap items-center justify-center gap-2.5 text-[13px]">
          <li className="mr-2 text-(--brand-muted)">Works alongside</li>
          {[['AynX Trader', 'aynx-trader'], ['AynX Connect', 'aynx-connect'], ['AynX Copy', 'aynx-copy'], ['PAMM', 'pamm'], ['MAM', 'mam']].map(([name, slug]) => (
            <li key={slug}><a className="inline-block rounded-full border border-(--brand-border) bg-white px-4 py-2 font-semibold hover:border-(--brand-violet) hover:text-(--brand-primary)" href={`/products/${slug}`}>{name}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
