const cards = [
  { lines: ['Made For Traders.', 'Branded For You.'], text: 'Prices, charts and orders in a workspace your users know as yours.', look: 'bg-[linear-gradient(135deg,#7543d6,#4b2b8a)]' },
  { lines: ['Your Back Office.', 'Your Rules.'], text: 'Organise accounts, daily tasks and outside services around your team.', look: 'bg-[linear-gradient(135deg,#176f73,#143f52)]' },
];
const parts = [['01', 'Your trading front end'], ['02', 'Your daily controls'], ['03', 'Your outside connections']];

/** What the exchange is made of: the trader side, the team side and the outside links. */
export default function Front() {
  return (
    <section className="bg-(--brand-background) px-[clamp(18px,2vw,38px)] pt-[clamp(20px,3svh,40px)] pb-[clamp(40px,6svh,76px)] text-white" aria-labelledby="ce-front-heading">
      <div className="mx-auto max-w-[1760px]">
        <h2 id="ce-front-heading" className="mb-5 text-[clamp(16px,1.2vw,20px)] font-semibold text-[#cdb6ff]">THE FRONT END</h2>
        <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
          {cards.map(({ lines, text, look }) => <article key={lines[0]} className={`flex min-h-[clamp(230px,38svh,400px)] flex-col justify-between gap-8 rounded-[28px] p-[clamp(22px,2.6vw,48px)] max-md:rounded-[22px] ${look}`}><h3 className="text-[clamp(32px,3.5vw,66px)] leading-[1.03] font-bold tracking-[-.05em]">{lines[0]}<br />{lines[1]}</h3><p className="max-w-[32em] text-[clamp(17px,1.3vw,22px)] leading-[1.5]">{text}</p></article>)}
        </div>
        <ol className="mt-4 grid list-none grid-cols-3 gap-4 max-md:grid-cols-1 max-md:gap-2.5">{parts.map(([number, name]) => <li key={number} className="flex items-center gap-4 rounded-[20px] border border-white/20 bg-white/5 px-[clamp(16px,1.6vw,28px)] py-[clamp(14px,2.4svh,24px)] text-[clamp(17px,1.35vw,23px)] font-semibold"><span className="text-[#8fe3e0]">{number}</span>{name}</li>)}</ol>
      </div>
    </section>
  );
}
