import { actions, arrow, button, kicker, primary, text, title, wrap } from './shared';

export default function Orbit() {
  return (
    <section className={`${wrap} grid grid-cols-[1fr_1fr] items-center gap-[clamp(24px,4vw,64px)] border-b border-[#39304b] max-[50.0625rem]:grid-cols-[1fr] max-[50.0625rem]:gap-6`} aria-labelledby="pamm-engine-heading">
      <figure className="w-full min-w-0 bg-[radial-gradient(ellipse,#39216a66,transparent_70%)] max-[50.0625rem]:m-auto max-[50.0625rem]:w-[min(100%,360px)] max-[50.0625rem]:max-w-[450px]"><img className="block aspect-6/5 h-auto max-h-[320px] w-full object-contain max-[50.0625rem]:max-h-[260px]" src="/images/hero-pamm-art.svg" alt="Purple PAMM allocation sculpture with interconnected allocation rings" width="1200" height="1000" loading="lazy" /></figure>
      <div className="min-w-0">
        <span className={kicker}>One engine. Every allocation.</span>
        <h2 id="pamm-engine-heading" className={`${title} mb-[22px] scroll-mt-[125px]`}>A smarter orbit<br />for your capital.</h2>
        <p className={`${text} mb-7 max-w-[580px] text-[14px]`}>Connect money managers and investors through one allocation engine. Bring trade distribution, performance reporting and account management into a clearer workflow.</p>
        <div className={actions}>
          <a className={primary} href="#pamm-features">Explore features {arrow}</a>
          <a className={`${button} border-[#565064] bg-transparent`} href="/contact">Let’s talk {arrow}</a>
        </div>
      </div>
    </section>
  );
}
