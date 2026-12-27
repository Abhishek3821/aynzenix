import { light, screen } from '../pamm/shared';
import { PooledArt, SeparateArt } from './art';

const half = 'relative flex min-w-0 flex-1 flex-col px-[clamp(16px,3.5vw,56px)] pb-[clamp(18px,5svh,56px)]';
const name = 'font-[Georgia,serif] text-[clamp(44px,min(8vw,15svh),136px)] leading-none tracking-[-.04em]';
const line = 'mt-[clamp(8px,2svh,20px)] font-[Georgia,serif] text-[clamp(19px,2vw,34px)] leading-[1.2]';
const copy = 'mt-2 max-w-[520px] text-[clamp(13px,1.1vw,17px)] leading-[1.6]';
const picture = 'min-h-0 w-full flex-1 basis-0 my-[clamp(4px,1.5svh,16px)]';

export default function Compare() {
  return (
    <section className={`${screen} ${light} px-0! pt-0! pb-0!`} id="mam-compare" aria-labelledby="mam-compare-heading">
      <h2 id="mam-compare-heading" className="sr-only">MAM or PAMM?</h2>
      <div className="flex flex-1 max-lg:flex-col">
        <div className={`${half} bg-[#e4d8fc] pt-[clamp(88px,14svh,124px)]`}>
          <h3 className={`${name} text-(--brand-primary)`}>MAM</h3>
          <SeparateArt className={picture} />
          <p className={line}>Separate accounts, one manager.</p>
          <p className={`${copy} text-[#4d4663]`}>A good fit when investors want different sizes, leverage or limits.</p>
        </div>
        <div className={`${half} pt-[clamp(88px,14svh,124px)] max-lg:pt-5!`}>
          <h3 className={name}>PAMM</h3>
          <PooledArt className={picture} />
          <p className={line}>One pool, shared by everyone.</p>
          <p className={`${copy} text-(--brand-muted)`}>A good fit when many investors follow one strategy. <a className="text-(--brand-primary) underline underline-offset-4" href="/products/pamm">Explore PAMM</a></p>
        </div>
      </div>
    </section>
  );
}
