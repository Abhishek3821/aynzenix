const notes = [
  'Sell orders, with the lowest asking price closest to the centre.',
  'Buy orders, with the strongest bid closest to the centre.',
  'A bigger amount ready to trade at that level.',
  'The space where buyers and sellers have yet to agree',
];

/** A text-only section: how to read an order book, and why it should not open empty. */
export default function Decisions() {
  return (
    <section className="grid min-h-[100svh] grid-cols-[.85fr_1.15fr] gap-[clamp(32px,6vw,120px)] bg-[#e8e1fb] px-[clamp(24px,4.6vw,88px)] pt-[clamp(108px,16svh,150px)] pb-[clamp(28px,6svh,72px)] text-[#1f1533] max-lg:grid-cols-1 max-lg:content-center max-lg:gap-[clamp(28px,5svh,60px)] max-md:px-4 max-md:pt-[92px]" aria-labelledby="ce-decisions-heading">
      <div className="flex flex-col items-start justify-between gap-8">
        <div>
          <h2 id="ce-decisions-heading" className="text-[clamp(36px,min(4.5vw,9.4svh),88px)] leading-[1] font-[700] tracking-[-.05em] text-balance max-lg:text-[clamp(34px,7.4vw,66px)]">What your market <span className="block text-[#6a35cc]">looks like inside.</span></h2>
          <p className="mt-[clamp(14px,2.8svh,28px)] max-w-[26em] text-[clamp(17px,1.3vw,22px)] leading-[1.5] text-[#45385f]">An empty book gives traders little reason to stay. Line up your liquidity before opening day. Figures shown are for illustration only.</p>
        </div>
      </div>
      <ul className="flex flex-col justify-between max-lg:gap-[clamp(18px,3svh,36px)]">
        {notes.map(note => <li key={note} className="border-t-2 border-[#1f1533] pt-[clamp(10px,1.9svh,20px)]"><p className="text-[clamp(23px,min(2.35vw,4.7svh),46px)] leading-[1.08] font-[700] tracking-[-.04em]">{note}</p></li>)}
      </ul>
    </section>
  );
}
