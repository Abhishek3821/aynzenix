import { light, screen, title } from '../pamm/shared';
import { PooledArt, SeparateArt } from './art';

const half = 'relative flex min-w-0 flex-1 flex-col px-[clamp(16px,3.5vw,56px)] pb-[clamp(18px,5svh,56px)]';
const name = 'font-[Georgia,serif] text-[clamp(40px,min(5.4vw,10svh),96px)] leading-none tracking-[-.04em]';
const line = 'mt-[clamp(8px,2svh,20px)] font-[Georgia,serif] text-[clamp(19px,2vw,34px)] leading-[1.2]';
const copy = 'mt-2 max-w-[520px] text-[clamp(16px,1.15vw,18px)] leading-[1.6]';
const picture = 'min-h-0 w-full flex-1 basis-0 my-[clamp(4px,1.5svh,16px)]';

export default function Compare() {
  return (
    <section className={`${screen} ${light} px-0! pt-0! pb-0!`} id="mam-compare" aria-labelledby="mam-compare-heading">
      <h2 id="mam-compare-heading" className={`${title} bg-[linear-gradient(90deg,#e4d8fc_50%,transparent_50%)] px-[clamp(16px,3.5vw,56px)] pt-[clamp(96px,15svh,124px)] text-center max-lg:bg-[#e4d8fc] max-lg:[background-image:none]`}>Selecting the Right MAM Solution for Brokers</h2>
      <div className="flex flex-1 max-lg:flex-col">
        <div className={`${half} bg-[#e4d8fc] pt-[clamp(10px,2.4svh,28px)]`}>
          <h3 className={`${name} text-(--brand-primary)`}>MAM:</h3>
          <SeparateArt className={picture} />
          <p className={line}>tailored participation</p>
          <p className={`${copy} text-[#4d4663]`}>Separate accounts suit investors who need their own sizing or limits.</p>
        </div>
        <div className={`${half} pt-[clamp(10px,2.4svh,28px)] max-lg:pt-5!`}>
          <h3 className={name}>PAMM:</h3>
          <PooledArt className={picture} />
          <p className={line}>shared participation</p>
          <p className={`${copy} text-(--brand-muted)`}>A pooled structure suits investors who want a proportional share of one strategy.</p>
          <p className={`${copy} mt-0.5`}><a className="font-semibold text-(--brand-primary) underline underline-offset-4" href="/products/pamm">Explore PAMM</a></p>
        </div>
      </div>
    </section>
  );
}
