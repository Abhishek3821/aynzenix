const audienceGrid = [
  { figureClass: '[transform:rotate(-3deg)]', src: '/images/project-team.jpg', alt: 'A collaborative planning meeting.', title: 'New brokerages', body: 'Every idea starts somewhere. Take the first step, explore the possibilities, and see where your vision can lead.' },
  { figureClass: '[transform:rotate(3deg)]', src: '/images/learning-workspace.jpg', alt: 'Colleagues discussing a digital platform.', title: 'Growing businesses', body: 'Build on what you have today and make room for the ideas that come next.' },
  { figureClass: '[transform:rotate(-2deg)]', src: '/images/vortex-institutional.jpg', alt: 'Architecture in a global financial district.', title: 'Established operations', body: 'Bring your experience and ambition together with a broader view of the possibilities.' },
];

const itemsFigureClass = 'mt-[7px] mb-[28px] max-md:mb-[27px] relative h-[clamp(225px,35svh,390px)] max-md:h-[285px] md:max-[68.8125rem]:h-[245px] min-[68.8125rem]:[@media(max-height:800px)]:h-[235px] pt-[10px] md:max-[68.8125rem]:pt-[7px] pb-[30px] md:max-[68.8125rem]:pb-[28px] bg-[#fff] [box-shadow:0_15px_30px_#38203c1a] px-[10px] md:max-[68.8125rem]:px-[7px]';

export default function Audiences() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center bg-[#f7f5fa] text-[#312439] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[27px] py-[clamp(40px,6svh,75px)] max-md:py-[40px] md:[@media(max-height:800px)]:py-[35px] overflow-hidden" aria-labelledby="lp-audiences-heading">
      <header className="text-center max-md:text-left mb-[42px] [@media(max-height:800px)]:mb-[30px] max-md:mb-[30px] mx-auto max-md:mx-0">
        <h2 className="mt-[17px] max-md:mt-[14px] text-[clamp(39px,5vw,88px)] max-md:text-[42px] md:max-[68.8125rem]:text-[57px] min-[68.8125rem]:[@media(max-height:800px)]:text-[54px] leading-[1.05] font-[650] tracking-[-.055em]" id="lp-audiences-heading">BUILT AROUND YOU</h2>
        <p className="mt-[16px] max-md:mt-[15px] text-[12px] max-md:text-[11px] leading-[1.8] text-[#84718f]">Different journeys. New perspectives. One place to begin.</p>
      </header>
      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] max-md:grid-cols-[1fr] px-[10px] max-md:px-[5px] gap-[clamp(24px,4vw,75px)] max-md:gap-[32px] md:max-[68.8125rem]:gap-[24px]">
        {audienceGrid.map((item) => (
          <article key={item.figureClass}>
            <figure className={`${itemsFigureClass} ${item.figureClass}`}>
              <img className="block w-full h-full object-cover" src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            </figure>
            <h3 className="text-[27px] max-md:text-[28px] md:max-[68.8125rem]:text-[24px] leading-[1.15] font-normal tracking-[-.035em] font-[Georgia,serif] text-[#34273e]">{item.title}</h3>
            <p className="mt-[16px] max-md:mt-[12px] text-[11px] md:max-[68.8125rem]:text-[10px] leading-[1.8] text-[#84718f]">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
