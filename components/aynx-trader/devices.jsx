import { h2, section, text } from './styles';

const sync = [
  ['At the desk:', 'study several charts in detail.'],
  ['In a browser:', 'sign in and trade, nothing to install.'],
  ['On the phone:', 'act on alerts wherever you are.'],
];

const device = 'absolute overflow-hidden border-solid border-[#191a26] bg-[#0f1019] [box-shadow:0_60px_80px_-40px_#2a1b4dd9]';

export default function Devices() {
  return (
    <section className={`${section} grid min-h-[min(100svh,880px)] grid-cols-[.8fr_1.2fr] items-center gap-[clamp(24px,4vw,64px)] bg-[linear-gradient(180deg,#efeaf8_0%,var(--brand-paper)_100%)] text-[#1d1a2b] max-[56.3125rem]:min-h-0 max-[56.3125rem]:grid-cols-[1fr]`} aria-labelledby="at-devices-heading">
      <div>
        <h2 id="at-devices-heading" className={`${h2} text-[clamp(32px,3.5vw,60px)]! text-balance`}>One multi asset trading platform on desktop, web and mobile</h2>
        <p className={`${text} mt-[22px] max-w-[40ch] text-(--brand-muted)`}>Offer a white label trading app for iOS and Android, backed by the same account on desktop and web.</p>
        <ul className="mt-[34px] border-t border-[#e3ddec]">
          {sync.map(([what, rest]) => <li key={what} className="border-b border-[#e3ddec] py-[16px] text-[15px] text-(--brand-muted)"><b className="font-semibold text-[#1d1a2b]">{what}</b> {rest}</li>)}
        </ul>
      </div>
      <div className="relative h-[clamp(380px,60vh,600px)] [perspective:1600px] max-[56.3125rem]:mx-auto max-[56.3125rem]:h-[clamp(320px,62vw,520px)] max-[56.3125rem]:w-full max-[56.3125rem]:max-w-[720px] max-md:h-[clamp(260px,78vw,400px)]" id="at-devices-stage">
        {/* src/aynx-trader.js tilts the rig by setting --rx and --ry */}
        <div className="at-devices-rig absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(var(--rx,10deg))_rotateY(var(--ry,-18deg))] [transition:transform_.5s_cubic-bezier(.2,.7,.2,1)] motion-reduce:[transition:none] max-md:[--rx:6deg] max-md:[--ry:-6deg]">
          <figure className={`${device} top-[6%] left-[4%] aspect-[16/10] w-[78%] rounded-[18px] border-[10px] [transform:translateZ(-60px)] max-md:left-[14%] max-md:w-[82%] max-md:rounded-[12px] max-md:border-[6px]`}>
            <img className="h-full w-full object-cover" src="/images/showcase-overview.svg" alt="AynX Trader on a desktop screen." width="1280" height="660" loading="lazy" decoding="async" />
          </figure>
          <figure className={`${device} right-[2%] bottom-[8%] aspect-[4/3] w-[40%] rounded-[22px] border-[9px] [transform:translateZ(60px)] max-md:rounded-[14px] max-md:border-[6px]`}>
            <img className="h-full w-full object-cover" src="/images/showcase-chart.svg" alt="AynX Trader charting on a tablet." width="1280" height="660" loading="lazy" decoding="async" />
          </figure>
          <figure className={`${device} bottom-[2%] left-0 aspect-[258/495] w-[19%] rounded-[26px] border-[7px] [transform:translateZ(130px)] max-md:left-[3%] max-md:w-[22%] max-md:rounded-[16px] max-md:border-[4px]`}>
            <img className="absolute top-[-17.2%] left-[-217%] h-auto w-[496%] max-w-none object-cover" src="/images/showcase-mobile.svg" alt="AynX Trader on a phone." width="1280" height="660" loading="lazy" decoding="async" />
          </figure>
        </div>
      </div>
    </section>
  );
}
