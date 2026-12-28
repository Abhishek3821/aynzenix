import { head, inner, lead, Look, Section, small } from '../kit';

const sells = [['64,150', '1.90', 'w-[95%]'], ['64,140', '1.20', 'w-[60%]'], ['64,130', '0.40', 'w-[20%]']];
const buys = [['64,120', '0.60', 'w-[30%]'], ['64,110', '1.40', 'w-[70%]'], ['64,100', '2.00', 'w-full']];

const Row = ({ price, size, width, look }) => <tr className="relative"><th scope="row" className="relative isolate w-full py-[clamp(7px,1.5svh,16px)] pl-4 text-left font-semibold"><span className={`absolute inset-y-[3px] left-0 -z-10 rounded-r-lg ${width} ${look}`} aria-hidden="true" />{price}</th><td className="pl-5 text-right">{size}</td></tr>;

/** An order book at poster size, with notes on how to read it. */
export function OrderBook() {
  return (
    <Look colours={['#17131f', '#eef0ff', '#ffb3c4', '#8ee0b4', '#c9b3ff', '#ffe0a3']}>
      <Section id="ce-book" tone="light">
        <div className={`${inner} grid grid-cols-[1.25fr_.75fr] gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1`}>
          <table className="h-full w-full self-center text-[clamp(22px,min(3.5vw,6.2svh),60px)] leading-none tracking-[-.04em] tabular-nums max-lg:order-2"><caption className="sr-only">Example order book for Bitcoin, price and amount</caption><tbody>{sells.map(([price, size, width]) => <Row key={price} {...{ price, size, width }} look="bg-(--c1)" />)}</tbody><tbody><tr><td colSpan="2" className="py-[clamp(8px,1.6svh,18px)] text-[clamp(14px,1.3vw,20px)] tracking-normal">A gap of 10 between buyers and sellers</td></tr></tbody><tbody>{buys.map(([price, size, width]) => <Row key={price} {...{ price, size, width }} look="bg-(--c2)" />)}</tbody></table>
          <div className="flex flex-col justify-between gap-6"><h2 id="ce-book" className={head}>Learn to read an order book.</h2><dl className={`${small} grid gap-[clamp(10px,2svh,22px)]`}>{[['Pink', 'People who want to sell, cheapest nearest the middle.'], ['Green', 'People who want to buy, highest nearest the middle.'], ['Longer bars', 'More coins waiting at that price.']].map(([title, line]) => <div key={title}><dt className="font-bold">{title}</dt><dd>{line}</dd></div>)}</dl><p className={lead}>A busy book is what a new exchange needs most. Plan where the first buyers and sellers will come from. The numbers here are an example.</p></div>
        </div>
      </Section>
    </Look>
  );
}
