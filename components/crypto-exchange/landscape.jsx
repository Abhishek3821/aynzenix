// Small pictures for the three panels, each in a 120 by 72 box.
const candles = [[10, 44, 16, 6], [27, 36, 20, 7], [44, 40, 12, 9], [61, 24, 22, 6], [78, 28, 12, 8], [95, 10, 24, 6]];

const panels = [
  {
    title: 'Markets', text: 'Chosen for your users.', href: '/products/aynx-trader',
    art: candles.map(([x, y, height, wick], i) => (
      <g key={x} stroke={i === 2 || i === 4 ? '#ff9dbd' : '#63e6c8'} fill={i === 2 || i === 4 ? '#ff9dbd' : '#63e6c8'} strokeWidth="2.500" strokeLinecap="round">
        <path d={`M${x + 6} ${y - wick}V${y + height + wick}`} /><rect x={x + 1} y={y} width="10" height={height} rx="2" />
      </g>
    )),
  },
  {
    title: 'Controls', text: 'Clear for your team.', href: '/products/aynx-core',
    art: (
      <g fill="none" stroke="#c3a6ff" strokeWidth="2.500">
        <path d="M60 36 20 14M60 36 20 58M60 36l40-22M60 36l40 22" strokeOpacity=".7" />
        <circle cx="60" cy="36" r="14" fill="#7543d6" />
        {[[20, 14], [20, 58], [100, 14], [100, 58]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="8" fill="#2a2150" />)}
        <path d="m54 36 4.500 4.500 8-8.500" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    title: 'Launch', text: 'Planned step by step.', href: '/products/aynx-connect',
    art: (
      <g strokeWidth="2" strokeLinejoin="round">
        <path d="m60 38 42 14-42 14-42-14z" fill="#2c4d78" stroke="#8fc4ff" />
        <path d="m60 22 42 14-42 14-42-14z" fill="#3f6fae" stroke="#8fc4ff" />
        <path d="m60 6 42 14-42 14-42-14z" fill="#8fc4ff" stroke="#d8ebff" />
      </g>
    ),
  },
];

export default function Landscape() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end gap-[clamp(26px,6.5svh,72px)] overflow-hidden bg-[#0b0c14] px-[clamp(24px,4.6vw,88px)] pt-[clamp(90px,14svh,150px)] pb-[clamp(24px,5svh,54px)] text-white max-md:px-4 max-md:pt-[36svh]" aria-labelledby="ce-quality-title">
      <img className="absolute inset-0 -z-2 h-full w-full object-cover object-[center_43%] max-md:h-[58%] max-md:object-[48%_center]" src="/images/project-team.jpg" alt="A team working together on laptops around one table." loading="lazy" decoding="async" />
      <div className="absolute inset-0 -z-1 bg-[linear-gradient(90deg,#0b0c14f0_8%,#130f26b8_38%,#1a123300_72%),linear-gradient(0deg,#0b0c14f5_6%,#130f268c_36%,transparent_64%),linear-gradient(#5a35a83d,#5a35a83d)] max-md:bg-[linear-gradient(0deg,#0b0c14_42%,#130f2699_60%,#1a123333_85%)]" aria-hidden="true" />
      <div>
        <p className="mb-4 text-[15px] font-semibold text-[#e3d6ff]">FOR FOUNDERS WITH A MARKET IN MIND</p>
        <h2 id="ce-quality-title" className="text-[clamp(38px,min(5vw,10.5svh),96px)] leading-[1.02] font-[700] tracking-[-.045em] max-lg:text-[clamp(30px,8.6vw,76px)]">Crypto exchange development starts with your users.</h2>
        <p className="mt-[clamp(14px,2.6svh,26px)] text-[clamp(17px,1.35vw,23px)] leading-[1.5] text-[#e4e0f0]">Who they are. What they trade. How they fund their accounts.</p>
      </div>
      <ul className="grid grid-cols-3 gap-[clamp(10px,1vw,18px)] max-md:grid-cols-1">
        {panels.map(panel => (
          <li key={panel.title}>
            <a href={panel.href} className="group flex h-full items-center justify-between gap-4 rounded-[26px] border border-[#e2e5f02e] bg-[linear-gradient(115deg,#252e30cc,#344255c4_65%,#556078bf)] px-[clamp(18px,1.8vw,32px)] py-[clamp(16px,2.8svh,30px)] shadow-[inset_0_1px_0_#ffffff12] backdrop-blur-[24px] [transition:border-color_.25s] hover:border-[#c3a6ffb3] focus-visible:[outline:2px_solid_#fff] focus-visible:[outline-offset:3px] motion-reduce:[transition:none] md:max-lg:flex-col-reverse md:max-lg:items-start max-md:rounded-[21px] max-md:py-3.5">
              <span>
                <b className="block text-[clamp(20px,1.75vw,30px)] leading-[1.15] font-semibold tracking-[-.03em]">{panel.title}</b>
                <span className="mt-1.5 block text-[clamp(15px,1.15vw,19px)] leading-[1.4] text-[#dfe4ee]">{panel.text}</span>
              </span>
              <svg viewBox="0 0 120 72" className="w-[34%] max-w-[150px] shrink-0 [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)] motion-safe:group-hover:scale-[1.07] max-lg:w-[92px]" aria-hidden="true">{panel.art}</svg>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
