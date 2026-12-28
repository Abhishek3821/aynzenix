'use client';

import { useState } from 'react';

const amounts = [25, 50, 100, 250];
/** `perBlock` is how many purchases fall in each four-week column. */
const schedules = [
  { id: 'weekly', label: 'Every week', perBlock: 4 },
  { id: 'fortnightly', label: 'Every 2 weeks', perBlock: 2 },
  { id: 'monthly', label: 'Every 4 weeks', perBlock: 1 },
];
const blocks = [1, 2, 3, 4, 5, 6];
const money = value => `$${value.toLocaleString('en-US')}`;

const drawing = { viewBox: '0 0 132 56', fill: 'none', 'aria-hidden': true, className: 'h-14 w-[132px] shrink-0' };
const coin = (x, y, fill = '#7543d6') => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill={fill} stroke="#ece4fc" strokeWidth="3" />;

const notes = [
  {
    title: 'You choose the amount',
    text: 'Start with a figure that fits your budget. It stays the same for every purchase in the plan.',
    art: <svg {...drawing}>{[46, 38, 30, 22, 14].map((y, i) => <g key={y}><ellipse cx="30" cy={y} rx="24" ry="8" fill={i === 4 ? '#3acac8' : '#7543d6'} stroke="#ece4fc" strokeWidth="2" /></g>)}</svg>,
  },
  {
    title: 'The schedule does the remembering',
    text: 'Purchases follow the dates you set, so there is no need to pick a moment each time.',
    art: <svg {...drawing}><path d="M8 28h116" stroke="#7543d6" strokeWidth="2" />{[12, 39, 66, 93].map(x => coin(x, 28))}{coin(120, 28, '#3acac8')}</svg>,
  },
  {
    title: 'Your purchases are spread out',
    text: 'Some land when prices are higher, some when they are lower, instead of all on one day.',
    art: <svg {...drawing}><path d="M14 32C20 24 24 14 38 14s16 30 28 30 18-28 30-28 14 13 24 13" stroke="#7543d6" strokeWidth="2" />{[[14, 32], [38, 15], [66, 44], [96, 17]].map(([x, y]) => coin(x, y))}{coin(120, 29, '#3acac8')}</svg>,
  },
];

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 text-[15px] font-semibold text-(--brand-ink)">{legend}</legend>
      <div className="flex gap-2">
        {options.map(option => (
          <label key={option.id} className="relative flex-1 cursor-pointer">
            <input type="radio" name={name} value={option.id} checked={value === option.id} onChange={() => onChange(option.id)} className="peer absolute inset-0 cursor-pointer opacity-0" />
            <span className="grid min-h-12 place-items-center rounded-[10px] bg-white px-2 text-center text-[15px] leading-tight font-semibold text-(--brand-ink) [transition:background_.2s,color_.2s] peer-checked:bg-(--brand-primary) peer-checked:text-white peer-hover:not-peer-checked:bg-[#ded0fa] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-(--brand-primary)">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * `.recurring-section` is used by navigation.js. recurring.js draws the coins from `data-amount` and
 * `data-per-block` on `#recurring-art`, and places the `data-total` / `data-week` labels.
 */
export default function Recurring() {
  const [amount, setAmount] = useState(50);
  const [scheduleId, setScheduleId] = useState('weekly');
  const { perBlock } = schedules.find(item => item.id === scheduleId);
  const purchases = perBlock * blocks.length;
  const total = money(purchases * amount);

  return (
    <section id="recurring-investing" aria-labelledby="recurring-heading" className="recurring-section relative isolate z-2 flex min-h-svh flex-col overflow-hidden bg-[#ece4fc] [.scroll-stack_&]:z-1 [.scroll-stack_&]:rounded-t-[var(--cover-radius,28px)] [.scroll-stack_&]:[box-shadow:0_-24px_70px_#0009,0_-1px_0_#ffffff10] motion-reduce:[.scroll-stack_&]:rounded-none motion-reduce:[.scroll-stack_&]:[box-shadow:none]">
      <div className="grid flex-1 grid-cols-[1.15fr_1fr] items-stretch gap-[clamp(24px,4vw,72px)] px-[clamp(24px,5vw,100px)] pt-[clamp(88px,11svh,120px)] max-lg:grid-cols-1 max-lg:gap-8 max-md:px-5 max-md:pt-20">
        <div className="flex min-w-0 flex-col max-lg:order-2">
          <div id="recurring-art" data-amount={amount} data-per-block={perBlock} role="img" aria-label={`Six stacks of coins, one for every four weeks. The last stack holds ${purchases} purchases, ${total} in all.`} className="group relative min-h-[480px] w-full flex-1 select-none max-lg:min-h-[440px] max-lg:flex-none max-md:min-h-[320px]">
            <div className="absolute inset-x-[4%] top-12 bottom-9 flex items-end justify-between group-[.is-ready]:hidden" aria-hidden="true">
              {blocks.map(block => (
                <span key={block} style={{ height: `${block * 16}%` }} className="w-[13%] rounded-[10px] [background:repeating-linear-gradient(#ffffff40_0_2px,transparent_2px_16px),linear-gradient(#3acac8_0_60px,#7543d6_60px)]" />
              ))}
            </div>
            <canvas id="recurring-canvas" className="absolute inset-0 h-full w-full" aria-hidden="true" />
            <div className="invisible group-[.is-ready]:visible" aria-hidden="true">
              {blocks.map(block => (
                <span key={block}>
                  <span data-total={block} className="absolute top-0 left-0 text-[16px] font-bold whitespace-nowrap text-(--brand-ink) tabular-nums max-md:text-[14px]">{money(block * perBlock * amount)}</span>
                  <span data-week={block} className="absolute top-0 left-0 text-[15px] whitespace-nowrap text-[#5b5470] max-md:text-[14px]"><span className="max-md:hidden">Week </span><span className="md:hidden">wk </span>{block * 4}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-x-7 gap-y-2 pt-3 text-[15px] text-[#5b5470]">
            <span className="flex items-center gap-2"><i className="size-3.5 rounded-full bg-(--brand-cyan)" />Bought in the latest 4 weeks</span>
            <span className="flex items-center gap-2"><i className="size-3.5 rounded-full bg-(--brand-primary)" />Bought before that</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-center max-lg:order-1">
          <h2 id="recurring-heading" className="text-[clamp(40px,5vw,84px)] leading-[1] font-[750] tracking-[-.035em] text-(--brand-ink)">SET IT, AND<br />FORGET IT</h2>
          <p className="mt-6 max-w-[540px] text-[clamp(16px,1.25vw,20px)] leading-[1.6] text-pretty text-[#5b5470]">Make recurring investing part of your routine. Pick an amount and a schedule, and watch how small purchases add up over 24 weeks.</p>
          <div className="mt-8 grid max-w-[540px] gap-6">
            <Choice legend="Amount each time" name="recurring-amount" value={amount} onChange={setAmount} options={amounts.map(id => ({ id, label: money(id) }))} />
            <Choice legend="How often" name="recurring-schedule" value={scheduleId} onChange={setScheduleId} options={schedules} />
          </div>
          <output className="mt-8 block max-w-[540px] text-balance text-[clamp(20px,1.7vw,28px)] leading-[1.3] font-semibold tracking-[-.015em] text-(--brand-ink)">After 24 weeks you have made {purchases} purchases and put in {total}.</output>
          <p className="mt-3 max-w-[540px] text-[14px] leading-[1.55] text-[#5b5470]">Example only. This is the money you put in, not a return. Investments can go down as well as up.</p>
        </div>
      </div>

      <ul className="mx-[clamp(24px,5vw,100px)] mt-10 grid grid-cols-3 gap-[clamp(24px,3vw,56px)] border-t border-[#c9b6ef] py-9 max-lg:grid-cols-1 max-md:mx-5">
        {notes.map(note => (
          <li key={note.title} className="flex flex-col gap-4 max-lg:flex-row max-lg:items-center max-lg:gap-7 max-md:flex-col max-md:items-start max-md:gap-3">
            {note.art}
            <div>
              <h3 className="text-[19px] leading-[1.25] font-semibold text-(--brand-ink)">{note.title}</h3>
              <p className="mt-2 max-w-[440px] text-[16px] leading-[1.55] text-[#5b5470]">{note.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
