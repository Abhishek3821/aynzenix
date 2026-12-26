const services = [
  { articleClass: 'grid-cols-[.9fr_1.4fr] bg-[#251c35] border-[#b899f52e]', divClass: '', spanClass: 'text-[#ab92c8]', text: '01 / THE TRADING WORKSPACE', title: 'Put your traders\'', title2: 'perspective first.', pClass: 'text-[#b7a9c9]', body: 'Bring charts, watchlists, and market tools into an organized interface. Explore a workspace that connects desktop and mobile experiences.', aClass: 'text-[#e1ccfa] border-[#b899f54d]', href: '/products/aynx-trader', text2: 'Explore AynX Trader ', figureClass: 'bg-[#18121f] bg-[radial-gradient(ellipse_at_50%_30%,#b899f526,transparent_65%)]', src: '/images/platform-overview.svg', alt: 'Illustrative AynX Trader platform with charts and market watchlists.' },
  { articleClass: 'grid-cols-[1.4fr_.9fr] bg-[#162b32] border-[#3acac826]', divClass: 'md:col-[2] md:row-[1]', spanClass: 'text-[#77bcbf]', text: '02 / THE BIGGER PICTURE', title: 'Your operations.', title2: 'Your ecosystem.', pClass: 'text-[#a0bbbf]', body: 'Consider account management and integrations as part of the same setup. Make room for the technology that supports your business behind the trading screen.', aClass: 'text-[#a9e3e3] border-[#3acac84d]', href: '/products/aynx-core', text2: 'Explore AynX Core ', figureClass: 'bg-[#102026] bg-[radial-gradient(ellipse_at_50%_30%,#3acac81c,transparent_65%)] md:col-[1] md:row-[1]', src: '/images/platform-accounts.svg', alt: 'Illustrative account and brokerage management interface.' },
];

const servicePanelClass = 'grid max-md:grid-cols-[1fr] md:max-[68.8125rem]:grid-cols-[1fr_1.2fr] mt-[23px] max-md:mt-[19px] rounded-[20px] max-md:rounded-[17px] p-[13px] max-md:p-[10px] border gap-[35px] max-[68.8125rem]:gap-[15px]';
const servicePanelDivClass = 'flex flex-col items-start pt-[24px] max-[68.8125rem]:pt-[20px] pb-[24px] max-md:pb-[7px] md:max-[68.8125rem]:pb-[20px] px-[24px] max-md:px-[14px] md:max-[68.8125rem]:px-[20px]';
const serviceIndexClass = 'text-[7px] tracking-[1.3px]';
const itemsPClass = 'mt-[22px] max-md:mt-[19px] max-w-[330px] max-md:max-w-[500px] text-[12px] leading-[1.85]';
const itemsAClass = 'inline-flex items-center mt-[29px] max-md:mt-[23px] rounded-[25px] text-[10px] px-[15px] py-[10px] border gap-[25px] [&:hover]:bg-[#b899f515]';
const servicePanelFigureClass = 'relative flex items-center min-w-0 min-h-[350px] max-md:min-h-[220px] pt-[25px] max-md:pt-[21px] md:max-[68.8125rem]:pt-[17px] pb-[25px] max-md:pb-[27px] md:max-[68.8125rem]:pb-[17px] rounded-[13px] max-md:rounded-[11px] px-[25px] max-md:px-[13px] md:max-[68.8125rem]:px-[17px] overflow-hidden';

export default function Services() {
  return (
    <section className="text-(--brand-text) bg-(--brand-background) px-[clamp(18px,3vw,55px)] max-md:px-[14px] md:max-[68.8125rem]:px-[25px] py-[clamp(48px,6vw,100px)] max-md:py-[43px]" aria-labelledby="cb-services-heading">
      <header className="max-w-[800px] mb-[37px] max-md:mb-[28px]">
        <p className="text-(--brand-violet) text-[8px] max-md:text-[7px] font-medium tracking-[1.4px] max-md:tracking-[1px] leading-[1.7]">THE PIECES BEHIND YOUR PLATFORM</p>
        <h2 className="mt-[19px] text-[clamp(32px,3.5vw,56px)] max-md:text-[clamp(33px,8.1vw,48px)] leading-[1.08] tracking-[-.045em] max-md:tracking-[-1.4px] font-medium" id="cb-services-heading">Connected technology.<br /><span className="text-(--brand-violet)">A considered experience.</span></h2>
        <p className="mt-[23px] max-w-[480px] text-(--brand-muted-dark) text-[13px] max-md:text-[12px] leading-[1.8]">Explore the platform and operational perspectives that bring a crypto brokerage together.</p>
      </header>
      {services.map((item) => (
        <article key={item.articleClass} className={`${servicePanelClass} ${item.articleClass}`}>
          <div className={`${servicePanelDivClass} ${item.divClass}`}>
            <span className={`${serviceIndexClass} ${item.spanClass}`}>{item.text}</span>
            <h3 className="mt-[25px] max-md:mt-[20px] text-[clamp(27px,2.7vw,43px)] max-md:text-[32px] md:max-[68.8125rem]:text-[29px] font-normal leading-[1.1] tracking-[-1.3px]">{item.title}<br />{item.title2}</h3>
            <p className={`${itemsPClass} ${item.pClass}`}>{item.body}</p>
            <a className={`${itemsAClass} ${item.aClass}`} href={item.href}>{item.text2}<span aria-hidden="true">↗</span></a>
          </div>
          <figure className={`${servicePanelFigureClass} ${item.figureClass}`}>
            <img className="block w-full h-auto rounded-[8px] [box-shadow:0_18px_35px_#0005] border border-[#b899f538]" src={item.src} alt={item.alt} width="1280" height="660" loading="lazy" decoding="async" />
            <figcaption className="absolute bottom-[13px] max-md:bottom-[10px] text-right text-[5px] max-md:text-[4px] tracking-[1px] text-[#9d8aae] inset-x-[20px]">ILLUSTRATIVE DEMO WORKSPACE</figcaption>
          </figure>
        </article>
      ))}
    </section>
  );
}
