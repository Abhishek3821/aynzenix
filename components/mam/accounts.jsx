import { inner, lead, light, screen, slide, swipe, title } from '../pamm/shared';
import { AccountArt } from './art';

const arches = [
  ['Money stays separate', 'Deposits remain in the account of the investor who made them.', 66, 'violet', '#d8c6fb', 'md:h-[88%]'],
  ['Risk can be personal', 'Limits and sizing are set to suit each participant.', 80, 'cyan', '#a5e8e5', 'md:h-full'],
  ['Participation is flexible', 'One investor can pause or leave while others continue.', 50, 'pink', '#f3c3d3', 'md:h-[80%]'],
];

export default function Accounts() {
  return (
    <section className={`${screen} ${light}`} id="mam-accounts" aria-labelledby="mam-accounts-heading">
      <div className={`${inner} grid grid-cols-[1fr_2fr] gap-[clamp(14px,3vw,52px)] max-lg:flex`}>
        <div className="flex flex-col justify-between gap-4">
          <h2 id="mam-accounts-heading" className={`${title} lg:text-[clamp(34px,min(3.5vw,8svh),68px)]!`}>Multi Account Manager Software with Segregated Accounts</h2>
          <p className={lead}>You can manage multiple trading accounts from one platform while every investor keeps an individual account and history.</p>
        </div>
        <ul className={`${swipe} flex-1 items-end gap-4 max-md:items-stretch md:grid md:grid-cols-3`}>
          {arches.map(([name, text, r, tone, colour, height]) => (
            <li key={name} className={`${slide} ${height} flex min-w-0 flex-col rounded-t-[11vw] rounded-b-[28px] max-md:rounded-t-[39vw] px-[clamp(16px,1.8vw,30px)] pt-[clamp(36px,7svh,80px)] pb-[clamp(18px,3.5svh,36px)] text-center text-(--brand-ink)`} style={{ background: colour }}>
              <AccountArt r={r} tone={tone} className="min-h-0 w-full flex-1 basis-0" />
              <h3 className="font-[Georgia,serif] text-[clamp(21px,2vw,34px)] leading-[1.15]">{name}</h3>
              <p className="mt-2 text-[clamp(15px,1.1vw,18px)] leading-[1.55]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
