const processGrid = [
  { liClass: 'bg-[#15131f] bg-[linear-gradient(125deg,#b899f509,transparent_65%)] border-[#b899f521]', spanClass: 'text-[#bc9de4]', text: '01', text2: 'DISCOVER', title: 'Start with your vision.', body: 'Your business, your audience, your ambition. Begin with the experience you want to create.', text3: 'The starting point: your priorities.' },
  { liClass: 'bg-[#13171f] bg-[linear-gradient(125deg,#3acac805,transparent_65%)] border-[#8fc2cd21]', spanClass: 'text-[#84c4c7]', text: '02', text2: 'EXPLORE', title: 'Find the right perspective.', body: 'Explore platform and technology options. Consider what fits the way your brokerage will work.', text3: 'A clearer view of the possibilities.' },
  { liClass: 'bg-[#15131f] bg-[linear-gradient(125deg,#b899f509,transparent_65%)] border-[#b899f521]', spanClass: 'text-[#bc9de4]', text: '03', text2: 'CONNECT', title: 'Shape your ecosystem.', body: 'Bring your trading workspace, operational tools, and integrations into one considered setup.', text3: 'Every piece, part of the bigger picture.' },
  { liClass: 'bg-[#13171f] bg-[linear-gradient(125deg,#3acac805,transparent_65%)] border-[#8fc2cd21]', spanClass: 'text-[#84c4c7]', text: '04', text2: 'MOVE FORWARD', title: 'Define your next chapter.', body: 'Discuss the next steps, responsibilities, and implementation priorities with a shared direction.', text3: 'A practical plan for what comes next.' },
];

const processGridLiClass = 'flex flex-col items-start min-w-0 rounded-[18px] max-md:rounded-[15px] px-[clamp(22px,2.2vw,34px)] max-md:px-[24px] md:max-[68.8125rem]:px-[19px] py-[clamp(22px,2.2vw,34px)] max-md:py-[24px] md:max-[68.8125rem]:py-[23px] border';
const processCardTopSpanClass = 'text-[23px] font-normal leading-none tracking-[-1px]';

export default function Process() {
  return (
    <section className="text-(--brand-text) bg-(--brand-background) bg-[radial-gradient(ellipse_at_85%_40%,#7543d60d,transparent_65%)] px-[clamp(18px,3vw,55px)] max-md:px-[14px] md:max-[68.8125rem]:px-[25px] py-[clamp(48px,6vw,100px)] max-md:py-[43px]" id="cb-process" aria-labelledby="cb-process-heading">
      <header className="flex items-end max-md:items-start justify-between max-md:flex-col gap-[35px] max-md:gap-[20px]">
        <div>
          <p className="text-[#ab91c9] text-[8px] max-md:text-[7px] font-medium tracking-[1.4px] max-md:tracking-[1px] leading-[1.7]">A CLEARER PATH FROM IDEA TO ECOSYSTEM</p>
          <h2 className="mt-[18px] max-md:mt-[16px] text-[clamp(34px,3.3vw,53px)] max-md:text-[clamp(33px,8vw,47px)] leading-[1.08] tracking-[-.045em] max-md:tracking-[-1.4px] font-medium" id="cb-process-heading">Your vision.<br /><span className="text-(--brand-violet)">A plan to move it forward.</span></h2>
        </div>
        <p className="max-w-[350px] max-md:max-w-[480px] text-[12px] leading-[1.85] max-md:leading-[1.8] text-[#aaa0b7]">Start with a conversation. Explore the possibilities.<br className="max-md:hidden" />Bring every part of your brokerage into focus.</p>
      </header>
      <div className="grid grid-cols-[.82fr_1.65fr] max-md:grid-cols-[1fr] md:max-[68.8125rem]:grid-cols-[.8fr_1.7fr] mt-[36px] max-md:mt-[28px] gap-[22px] max-md:gap-[18px] md:max-[68.8125rem]:gap-[16px]">
        <figure className="relative min-w-0 min-h-[500px] max-md:min-h-[300px] rounded-[21px] max-md:rounded-[17px] bg-[#21182d] overflow-hidden after:content-[''] after:absolute after:bg-[linear-gradient(transparent_35%,#0c0b19e6),linear-gradient(100deg,#7543d617,#3acac808)] after:pointer-events-none after:inset-0">
          <img className="absolute block w-full h-full object-cover object-[40%_center] [filter:saturate(.5)_brightness(.8)] inset-0" src="/images/project-team.jpg" alt="A team working through ideas around a shared laptop." width="1200" height="720" loading="lazy" decoding="async" />
          <span className="absolute z-1 top-[20px] left-[20px] rounded-[20px] bg-[#1c152b66] text-[#d4c5e5] text-[6px] tracking-[1px] [backdrop-filter:blur(10px)] px-[10px] py-[8px] border border-[#e6d9fa40]">THE AYNZENIX APPROACH</span>
          <figcaption className="absolute z-1 bottom-[28px] max-[68.8125rem]:bottom-[22px] left-[26px] max-md:left-[22px] md:max-[68.8125rem]:left-[20px] right-[20px]">
            <span className="block text-[6px] tracking-[1.4px] text-[#b09bc2]">BUILT ON A SHARED VISION</span>
            <strong className="block mt-[15px] text-[#eee6f7] font-normal text-[clamp(24px,2.5vw,37px)] max-md:text-[30px] md:max-[68.8125rem]:text-[27px] leading-[1.1] tracking-[-1.3px]">Good conversations.<br />Clearer possibilities.</strong>
          </figcaption>
        </figure>
        <ol className="grid grid-cols-[repeat(2,minmax(0,1fr))] max-md:grid-cols-[1fr] list-none min-w-0 gap-[16px] max-[68.8125rem]:gap-[12px]">
          {processGrid.map((item) => (
            <li key={item.text} className={`${processGridLiClass} ${item.liClass}`}>
              <div className="flex items-center justify-between w-full gap-[18px]">
                <span className={`${processCardTopSpanClass} ${item.spanClass}`}>{item.text}</span>
                <span className="text-[#877596] text-[6px] md:max-[68.8125rem]:text-[5px] leading-[1.4] tracking-[1.3px] md:max-[68.8125rem]:tracking-[.7px] text-right">{item.text2}</span>
              </div>
              <h3 className="mt-[28px] max-md:mt-[20px] text-[#e1d7ed] text-[clamp(17px,1.6vw,24px)] max-md:text-[23px] md:max-[68.8125rem]:text-[19px] font-medium leading-[1.2] tracking-[-.5px]">{item.title}</h3>
              <p className="mt-[15px] max-md:mt-[13px] max-w-[335px] max-md:max-w-[500px] text-[#a99db5] text-[11px] max-md:text-[12px] leading-[1.85]">{item.body}</p>
              <span className="block w-full mt-auto pt-[22px] max-md:pt-[20px] text-[8px] max-md:text-[9px] leading-[1.6] text-[#80738e] before:content-[''] before:block before:h-px before:w-[28px] before:mb-[12px] max-md:before:mb-[10px] before:bg-[#a889cb55]">{item.text3}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
