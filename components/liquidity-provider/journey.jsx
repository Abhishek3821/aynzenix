const journeySteps = [
  { liClass: 'bg-[#ffffffd9] text-[#24182e] [box-shadow:0_18px_40px_-30px_#3b23508c] border-[#5c397a1f] [&:hover]:[box-shadow:0_30px_60px_-30px_#5c397aa6] [&:hover]:border-[#8e5caa66]', spanClass: 'text-[#6b4590] bg-[#f7f1fb] border-[#8e5caa59] group-[:hover]/li:text-[#fff] group-[:hover]/li:bg-[#5c397a] group-[:hover]/li:border-[#5c397a]', text: '01', h3Class: 'text-[#24182e]', title: 'Discover your priorities.', pClass: 'text-[#7a6886]', body: 'Share your starting point and the ideas you would like to explore.' },
  { liClass: 'bg-[#ffffffd9] text-[#24182e] [box-shadow:0_18px_40px_-30px_#3b23508c] border-[#5c397a1f] [&:hover]:[box-shadow:0_30px_60px_-30px_#5c397aa6] [&:hover]:border-[#8e5caa66]', spanClass: 'text-[#6b4590] bg-[#f7f1fb] border-[#8e5caa59] group-[:hover]/li:text-[#fff] group-[:hover]/li:bg-[#5c397a] group-[:hover]/li:border-[#5c397a]', text: '02', h3Class: 'text-[#24182e]', title: 'Explore your ecosystem.', pClass: 'text-[#7a6886]', body: 'Bring the pieces together and look at the possibilities from a fresh perspective.' },
  { liClass: 'bg-[linear-gradient(145deg,#4a2c66_0%,#6b3f93_60%,#8e5caa_100%)] text-[#fff] [box-shadow:0_30px_60px_-28px_#4a2c66cc] border-transparent', spanClass: 'text-[#fff] bg-[#ffffff1f] border-[#ffffff59] group-[:hover]/li:text-[#5c397a] group-[:hover]/li:bg-[#fff]', text: '03', h3Class: 'text-[#fff]', title: 'Define the next steps.', pClass: 'text-[#e5d6f0]', body: 'Choose a direction and take the next considered step.' },
];

const journeyStepsLiClass = 'group/li pt-[28px] max-md:pt-[20px] md:max-[68.8125rem]:pt-[22px] pb-[30px] max-md:pb-[20px] md:max-[68.8125rem]:pb-[24px] rounded-[24px] relative z-1 flex max-md:grid flex-col [backdrop-filter:blur(10px)] [transition:transform_.35s_ease,box-shadow_.35s_ease,border-color_.35s_ease] motion-reduce:[transition:none] max-md:grid-cols-[42px_1fr] max-md:gap-x-[16px] px-[28px] max-[68.8125rem]:px-[20px] border motion-reduce:[&:hover]:[transform:none] motion-safe:[&:hover]:[transform:translateY(-6px)]';
const journeyNumClass = 'grid text-[13px] leading-none tracking-[.02em] place-items-center w-[42px] h-[42px] rounded-[50%] font-semibold [transition:background_.35s,color_.35s,border-color_.35s] max-md:row-[span_2] border';
const itemsH3Class = 'mt-[26px] max-md:mt-[8px] md:max-[68.8125rem]:mt-[20px] text-[clamp(19px,1.5vw,24px)] max-md:text-[19px] md:max-[68.8125rem]:text-[18px] leading-[1.15] font-semibold tracking-[-.035em]';
const itemsPClass = 'mt-[12px] max-md:mt-[8px] text-[13px] max-md:text-[12px] md:max-[68.8125rem]:text-[11px] leading-[1.7]';

export default function Journey() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center bg-[#f7f5fa] isolate text-[#312439] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[27px] py-[clamp(40px,6svh,75px)] max-md:py-[40px] md:[@media(max-height:800px)]:py-[35px] gap-[clamp(36px,6svh,64px)] max-md:gap-[30px] overflow-hidden before:content-[''] before:absolute before:-z-1 before:bg-[linear-gradient(#5c397a0d_1px,transparent_1px),linear-gradient(90deg,#5c397a0d_1px,transparent_1px)] before:[background-size:56px_56px] before:[-webkit-mask-image:radial-gradient(70%_60%_at_50%_40%,#000_0%,transparent_75%)] before:[mask-image:radial-gradient(70%_60%_at_50%_40%,#000_0%,transparent_75%)] before:pointer-events-none before:inset-0" aria-labelledby="lp-journey-heading">
      <div className="grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] max-md:grid-cols-[1fr] items-center gap-[clamp(32px,5vw,90px)] max-md:gap-[28px]">
        <div>
          <span className="inline-flex items-center pr-[14px] pl-[10px] rounded-[999px] bg-[#ffffffb3] [backdrop-filter:blur(8px)] text-[10px] font-semibold tracking-[.14em] [text-transform:uppercase] text-[#6b4590] py-[8px] border border-[#5c397a24] gap-[10px]"><i className="w-[8px] h-[8px] rounded-[50%] bg-[#8e5caa] [box-shadow:0_0_0_4px_#8e5caa26]" aria-hidden="true" />How we work together</span>
          <h2 className="mt-[24px] max-md:mt-[18px] text-[clamp(38px,4.3vw,76px)] max-md:text-[40px] md:[@media(max-height:800px)]:text-[50px] md:max-[68.8125rem]:[@media(min-height:801px)]:text-[44px] leading-[1.05] font-semibold tracking-[-.055em] text-[#24182e]" id="lp-journey-heading">
            Your vision.
            <br />
            Every connection.
            <br />
            <em className="font-[Georgia,serif] font-normal text-transparent bg-[linear-gradient(100deg,#6b3f93_0%,#a774cc_60%,#c79be6_100%)] [-webkit-background-clip:text] [background-clip:text] pr-[.08em]">A shared way forward.</em>
          </h2>
          <p className="mt-[22px] text-[14px] max-[68.8125rem]:text-[12px] leading-[1.8] text-[#6f5d7b] max-w-[440px]">Start with an idea. Explore the possibilities. Find a simple way forward together.</p>
          <a className="group/journey-cta inline-flex items-center mt-[30px] [@media(max-height:800px)]:mt-[22px] max-md:mt-[22px] rounded-[999px] bg-[#24182e] text-[#fff] text-[13px] max-md:text-[12px] font-medium no-underline [box-shadow:0_10px_30px_-12px_#3b2350aa] [transition:background_.3s,transform_.3s,box-shadow_.3s] motion-reduce:[transition:none] px-[22px] py-[14px] gap-[10px] focus-visible:[outline:2px_solid_#ae7fda] focus-visible:[outline-offset:5px] [&:hover]:bg-[#5c397a] [&:hover]:[box-shadow:0_16px_34px_-12px_#5c397acc] motion-reduce:[&:hover]:[transform:none] motion-safe:[&:hover]:[transform:translateY(-2px)]" href="/contact">Start the conversation <span className="inline-block [transition:transform_.3s] motion-reduce:[transition:none] group-[:hover]/journey-cta:[transform:translateX(4px)]" aria-hidden="true">→</span></a>
        </div>
        <figure className="h-[clamp(300px,46svh,520px)] max-md:h-[260px] md:[@media(max-height:800px)]:h-[38svh] rounded-[32px] max-md:rounded-[24px] relative [box-shadow:0_40px_80px_-40px_#3b2350a6,0_0_0_1px_#5c397a14] overflow-hidden after:content-[''] after:absolute after:bg-[linear-gradient(200deg,transparent_45%,#1c1226cc_100%)] after:pointer-events-none after:inset-0">
          <img className="block w-full h-full object-cover" src="/images/learning-workspace.jpg" alt="Two colleagues discussing ideas together on a laptop." loading="lazy" decoding="async" />
          <figcaption className="absolute left-[22px] max-md:left-[14px] bottom-[22px] max-md:bottom-[14px] z-1 flex items-center max-w-[calc(100%_-_44px)] pr-[20px] max-md:pr-[14px] pl-[14px] max-md:pl-[10px] rounded-[20px] bg-[#ffffff26] [backdrop-filter:blur(14px)] [-webkit-backdrop-filter:blur(14px)] text-[#fff] py-[14px] max-md:py-[10px] border border-[#ffffff38] gap-[14px]">
            <strong className="[flex:none] grid place-items-center w-[56px] max-md:w-[46px] h-[56px] max-md:h-[46px] rounded-[15px] bg-[#fff] text-[#5c397a] text-[12px] max-md:text-[11px] font-bold leading-[1.1] text-center">3 steps</strong>
            <span className="text-[13px] max-md:text-[11px] leading-[1.4]">From a first idea to a clear direction.</span>
          </figcaption>
        </figure>
      </div>
      <ol className="grid grid-cols-[repeat(3,minmax(0,1fr))] max-md:grid-cols-[1fr] list-none relative [counter-reset:none] gap-[clamp(14px,1.6vw,26px)] max-md:gap-[12px] before:content-[''] before:absolute before:top-[49px] max-md:before:top-[30px] md:max-[68.8125rem]:before:top-[42px] before:left-[6%] max-md:before:left-[44px] before:right-[6%] max-md:before:right-auto before:h-px max-md:before:h-auto before:bg-[linear-gradient(90deg,transparent,#8e5caa66_15%,#8e5caa66_85%,transparent)] max-md:before:bg-[linear-gradient(180deg,#8e5caa00,#8e5caa66_15%,#8e5caa66_85%,#8e5caa00)] before:z-0 max-md:before:bottom-[30px] max-md:before:w-px">
        {journeySteps.map((item) => (
          <li key={item.text} className={`${journeyStepsLiClass} ${item.liClass}`}>
            <span className={`${journeyNumClass} ${item.spanClass}`} aria-hidden="true">{item.text}</span>
            <h3 className={`${itemsH3Class} ${item.h3Class}`}>{item.title}</h3>
            <p className={`${itemsPClass} ${item.pClass}`}>{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
