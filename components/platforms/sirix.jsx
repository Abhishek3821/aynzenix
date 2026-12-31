import { body, gap, inner, lead, Photo, primary, sans, Screen, secondary, serif, slide, swipe } from './shared';
import SirixCarousel from './sirix-carousel';

export function Together() {
  const point = 'text-[clamp(24px,min(3vw,5.6svh),50px)] leading-[1.08] font-semibold tracking-[-.04em] text-balance';
  return (
    <Screen id="sirix-together" tone="light" className="bg-[#efeff3]!">
      <div className={`${inner} gap-[clamp(14px,3svh,32px)]`}>
      <h2 id="sirix-together" className={sans}>Sirix Social Trading, Built Around People</h2>
      <div className="grid flex-1 grid-cols-12 grid-rows-2 gap-[clamp(12px,3svh,32px)] max-md:flex max-md:flex-col">
        <div className="relative col-span-7 min-h-[130px] overflow-hidden rounded-[clamp(60px,9vw,160px)] rounded-tr-[40px] max-md:flex-1"><Photo name="sirix-banking-app" alt="Two phones on lilac glass plinths" /></div>
        <div className="col-span-5 flex flex-col justify-center pl-[3vw] max-md:pl-0">
          <h3 className={point}>See the thinking behind every trade.</h3>
          <p className={`${lead} mt-3`}>Clients can follow seasoned traders and read the reasoning behind each position, openly and in real time.</p>
        </div>
        <div className="col-span-5 flex flex-col justify-center pl-[2vw] max-md:order-last max-md:pl-0">
          <h3 className={point}>Choose your own path.</h3>
          <p className={`${lead} mt-3`}>Copying is always optional. Each client holds a personal account with personal risk limits.</p>
        </div>
        <div className="relative col-span-7 min-h-[130px] overflow-hidden rounded-[clamp(60px,9vw,160px)] rounded-bl-[40px] max-md:flex-1"><Photo name="sirix-design-workflow" alt="A phone surrounded by floating lilac panels" className="object-[50%_45%]" /></div>
      </div>
      </div>
    </Screen>
  );
}

export function Circle() {
  return (
    <Screen id="sirix-circle" tone="dark" className="bg-[#10222f]!">
      <div className={`${inner} min-w-0 items-center justify-center gap-[clamp(24px,5svh,56px)] text-center`}>
        <SirixCarousel />
        <div className="relative max-w-[720px]">
          <h2 id="sirix-circle" className={serif}>A Sirix Platform That Never Trades Alone</h2>
          <p className={`${lead} mx-auto mt-4`}>Beginners progress faster with company around them. The Sirix trading platform with social trading gives new users mentors and live examples from their very first login.</p>
        </div>
      </div>
    </Screen>
  );
}

export function Panels() {
  const card = 'flex min-w-0 flex-col justify-between gap-5 rounded-[28px] p-[clamp(18px,2vw,34px)]';
  const name = 'text-[clamp(22px,2.1vw,36px)] font-medium tracking-[-.03em]';
  const art = 'min-h-0 w-full flex-1 basis-[180px]';
  return (
    <Screen id="sirix-panels" tone="light">
      <div className={`${inner} gap-[clamp(16px,4svh,40px)]`}>
        <h2 id="sirix-panels" className={`${sans} max-w-[24ch]`}>Sirix WebTrader: Follow, Mirror or Trade Solo</h2>
        <ul className={`${swipe} ${gap} flex-1 md:grid md:grid-cols-3`}>
          <li className={`${slide} ${card} bg-[#17181c] text-white`}>
            <svg className={art} viewBox="0 0 300 240" aria-hidden="true">
              <rect x="40" y="16" width="170" height="170" rx="22" fill="#0b2a6b" /><rect x="62" y="32" width="170" height="170" rx="22" fill="#2b62f0" /><rect x="86" y="50" width="176" height="176" rx="22" fill="#ffa31a" />
              <g transform="translate(174 138)">{Array.from({ length: 8 }, (_, i) => <rect key={i} x="-9" y="-62" width="18" height="124" rx="9" fill="#ff7a00" transform={`rotate(${i * 22.5})`} />)}<circle r="34" fill="#ff7a00" /></g>
            </svg>
            <div><h3 className={name}>Observe</h3><p className="mt-2 text-[clamp(13px,1.05vw,16px)] leading-[1.55] text-[#c9cad2]">Track traders whose approach suits your own.</p></div>
          </li>
          <li className={`${slide} ${card} bg-[#dfe3ec]`}>
            <svg className={art} viewBox="0 0 300 240" aria-hidden="true">
              <rect x="20" y="30" width="260" height="180" rx="26" fill="#2a1a16" /><path d="M66 66v108l78-54zM150 66v108l78-54z" fill="#ff9c73" /><circle cx="248" cy="196" r="34" fill="#5f3df0" /><path d="m234 197 10 10 19-22" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div><h3 className={name}>Mirror</h3><p className="mt-2 text-[clamp(13px,1.05vw,16px)] leading-[1.55] text-[#4c4f5c]">Let your account replicate theirs at a size you pick.</p></div>
          </li>
          <li className={`${slide} ${card} bg-[#5b35e6] text-white`}>
            <svg className={art} viewBox="0 0 300 240" aria-hidden="true">
              {[[70, 60], [150, 60], [230, 60], [30, 125], [110, 125], [190, 125], [270, 125], [70, 190], [150, 190], [230, 190]].map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y})`}><circle r="28" fill={i === 5 ? '#ffd23f' : '#8464f2'} /><circle cy="-6" r="9" fill={i === 5 ? '#5b35e6' : '#d9cdfd'} /><path d="M-15 18a15 13 0 0 1 30 0z" fill={i === 5 ? '#5b35e6' : '#d9cdfd'} /></g>
              ))}
            </svg>
            <div><h3 className={name}>Solo</h3><p className="mt-2 text-[clamp(13px,1.05vw,16px)] leading-[1.55] text-[#ddd5fd]">Stop copying at any time and take manual control.</p></div>
          </li>
        </ul>
      </div>
    </Screen>
  );
}

const columns = [
  ['Friendly', 'A first screen that needs no manual.', 'user-research', '#bce6ed', 'lg:pt-0'],
  ['Open', 'Strategies are published, not buried.', 'technical-audit', '#d8c7f1', 'lg:pt-[17svh]'],
  ['Everywhere', 'One Sirix web and mobile trading platform keeps the community on phone and desktop alike.', 'banking-app', '#f6d58a', 'lg:pt-[25svh]'],
  ['In control', 'Risk limits remain with each account holder.', 'seo-team', '#d8c7f1', 'lg:pt-[17svh]'],
  ['Branded', 'Your logo, your community and your name on every screen.', 'product-team', '#bce6ed', 'lg:pt-0'],
];

export function Valley() {
  return (
    <Screen id="sirix-valley" tone="dark">
      <div className={inner}>
        <div className="mx-auto max-w-[58%] text-center lg:absolute lg:inset-x-0 lg:top-0 max-lg:mb-5 max-lg:max-w-none">
          <h2 id="sirix-valley" className={serif}>Sirix for Brokers: Why Clients Stay</h2>
        </div>
        <ul className={`${swipe} ${gap} flex-1 md:grid md:grid-cols-5`}>
          {columns.map(([name, text, image, colour, drop]) => (
            <li key={name} className={`${slide} ${drop} flex min-w-0 flex-col gap-2`}>
              <div className="relative min-h-[90px] flex-1 overflow-hidden rounded-[20px]"><Photo name={`sirix-${image}`} /></div>
              <div className="rounded-[20px] p-[clamp(12px,1.3vw,22px)] text-(--brand-ink)" style={{ background: colour }}>
                <h3 className="text-[clamp(18px,1.6vw,27px)] font-semibold tracking-[-.03em]">{name}</h3>
                <p className="mt-1.5 text-[clamp(13px,1vw,15px)] leading-[1.45]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}

const notes = [
  ['Discuss', 'Share your client profile and what traders need from each other. A Sirix white label for forex brokers starts with this call.', '#ffe6d3', '#f2703a', '-rotate-5'],
  ['Plan', 'We set up branding, accounts and follow permissions. Sirix white label price depends on your setup, so we quote after the first conversation.', '#dde4fd', '#3f66e0', 'rotate-4 lg:mt-[7svh]'],
  ['Pilot', 'A small group tests first and shows us what to refine. Ask for a Sirix platform demo at this stage.', '#eedffb', '#8e45d6', '-rotate-3'],
  ['Launch', 'The platform opens to all clients with our team close by.', '#dcf3e4', '#1f8f57', 'rotate-5 lg:mt-[7svh]'],
];

export function Closing() {
  return (
    <Screen id="sirix-closing" tone="light" className="bg-[#f2f1ee]!">
      <div className={`${inner} gap-[clamp(18px,5svh,56px)]`}>
        <div className="flex items-end justify-between gap-6 max-md:flex-col max-md:items-start">
          <h2 id="sirix-closing" className={`${sans} max-w-[20ch]`}>Sirix White Label: Four Steps to Launch</h2>
          <div className="flex flex-wrap gap-3">
            <a className={primary} href="/contact">Discuss Sirix</a>
            <a className={secondary} href="/products/aynx-copy">Explore copy trading</a>
          </div>
        </div>
        <div className="relative flex flex-1 flex-col">
          <svg className="absolute inset-0 h-full w-full max-lg:hidden" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M12 30Q25 5 38 45T63 35T88 50" fill="none" stroke="#a9a4b5" strokeWidth="2" strokeDasharray="7 7" vectorEffect="non-scaling-stroke" /></svg>
          <ol className="relative grid flex-1 grid-cols-4 gap-[clamp(14px,2.6vw,44px)] pt-5 max-lg:grid-cols-2 max-lg:grid-rows-2 max-sm:grid-cols-1 max-sm:grid-rows-none max-sm:gap-8">
            {notes.map(([name, text, colour, pin, tilt]) => (
              <li key={name} className={`relative flex flex-col lg:max-h-[430px] bg-white p-[clamp(8px,.9vw,14px)] pb-[clamp(18px,3svh,36px)] shadow-[0_16px_34px_#22203326] ${tilt}`}>
                <svg className="absolute -top-5 left-1/2 w-9 -translate-x-1/2" viewBox="0 0 36 44" aria-hidden="true"><path d="M18 26v16" stroke="#777" strokeWidth="2.5" /><ellipse cx="18" cy="25" rx="14" ry="5" fill={pin} /><path d="M11 24 13 10h10l2 14z" fill={pin} /><ellipse cx="18" cy="9" rx="11" ry="5" fill={pin} /><ellipse cx="16" cy="8" rx="5" ry="1.8" fill="#fff" opacity=".5" /></svg>
                <div className="flex flex-1 flex-col justify-end p-[clamp(10px,1.3vw,22px)]" style={{ background: colour }}>
                  <h3 className="font-[Georgia,serif] text-[clamp(24px,2.8vw,48px)] italic">{name}</h3>
                  <p className={`${body} mt-2 text-[#4b4758]!`}>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Screen>
  );
}
