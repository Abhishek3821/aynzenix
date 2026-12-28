import { accents, face, head, huge, ink, inner, lead, Look, name, Section } from '../kit';

const colours = ['#0f1a1c', '#f4f1fa', '#c9b3ff', '#8fe3e0', '#ffd98a', '#f8c9dc'];
const quotes = [['Provider A', '1.08415', '1.08436'], ['Provider B', '1.08421', '1.08440'], ['Provider C', '1.08418', '1.08431']];

/** Three quotes, and the best side of each lifted into one price. */
export function BestOf() {
  const cell = 'py-[clamp(10px,2.2svh,24px)] text-right tabular-nums';
  return (
    <Look colours={colours}>
      <Section id="lp-best" tone="dark">
        <div className={`${inner} justify-between gap-7`}>
          <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id="lp-best" className={huge}>Three quotes. One better price.</h2><p className={lead}>With several providers, clients can see the highest bid and the lowest ask at any moment, even when they come from different places.</p></div>
          <table className="w-full text-[clamp(17px,min(3.4vw,6svh),58px)] leading-none tracking-[-.035em]"><caption className="sr-only">Example quotes from three liquidity providers</caption><thead className="text-[clamp(14px,1.3vw,20px)] tracking-normal"><tr><th scope="col" className="text-left font-normal">Example quotes</th><th scope="col" className="text-right font-normal">Bid</th><th scope="col" className="text-right font-normal">Ask</th></tr></thead><tbody>{quotes.map(([who, bid, ask], i) => <tr key={who} className="border-t border-white/20"><th scope="row" className="text-left font-normal">{who}</th><td className={cell}><span className={i === 1 ? `rounded-lg bg-(--c2) px-[.25em] py-[.12em] ${ink}` : 'opacity-60'}>{bid}</span></td><td className={cell}><span className={i === 2 ? `rounded-lg bg-(--c3) px-[.25em] py-[.12em] ${ink}` : 'opacity-60'}>{ask}</span></td></tr>)}</tbody><tfoot><tr className="border-t-4 border-white font-semibold"><th scope="row" className="text-left">Shown to clients</th><td className={cell}>1.08421</td><td className={cell}>1.08431</td></tr></tfoot></table>
        </div>
      </Section>
    </Look>
  );
}

/** A ten-lot order that fills in three pieces. */
export function BigOrder() {
  const pieces = [['4 lots', '1.0844', 'basis-[40%]'], ['3.5 lots', '1.0845', 'basis-[35%]'], ['2.5 lots', '1.0846', 'basis-[25%]']];
  return (
    <Look colours={colours}>
      <Section id="lp-order" tone="light">
        <div className={`${inner} justify-between gap-6`}>
          <h2 id="lp-order" className={`${head} max-w-[15em]`}>What happens to a large order?</h2>
          <div className="flex flex-1 flex-col gap-[clamp(8px,1.4svh,14px)]"><p className={`flex flex-1 items-center rounded-t-[clamp(18px,2vw,32px)] bg-(--pd) px-[clamp(16px,2.4vw,42px)] text-white ${face} text-[clamp(36px,min(7vw,12svh),120px)] leading-none max-md:py-6`}>Buy 10 lots</p><ol className={`flex flex-1 gap-[clamp(8px,1vw,14px)] max-md:flex-col ${ink}`}>{pieces.map(([size, price, basis], i) => <li key={price} className={`flex min-w-0 flex-col justify-between gap-4 p-[clamp(14px,1.9vw,34px)] ${basis} ${accents[i]} ${['rounded-bl-[clamp(18px,2vw,32px)] max-md:rounded-none', '', 'rounded-br-[clamp(18px,2vw,32px)]'][i]}`}><span className={name}>{size}</span><span className={`${face} text-[clamp(28px,min(4.6vw,8svh),80px)] leading-none tabular-nums`}>{price}</span></li>)}</ol></div>
          <div className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start"><p className={name}>Average price: about 1.08449</p><p className={lead}>In this example the first price only has room for 4 lots, so the rest is filled at the next two. Deeper liquidity means fewer steps.</p></div>
        </div>
      </Section>
    </Look>
  );
}
