import { accents, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** House rules on an enamel sign hung from two screws. */
function HouseRules() {
  return (
    <Section id="sx-rules" tone="light">
      <div className={`${inner} grid grid-cols-[1.5fr_.8fr] items-stretch gap-[clamp(14px,1.8vw,30px)] max-lg:grid-cols-1`}>
        <div className={`relative flex flex-col justify-between gap-8 rounded-[clamp(26px,3vw,54px)] border-[clamp(8px,.9vw,16px)] border-double border-[#16131f] bg-(--c1) p-[clamp(26px,4vw,74px)] max-lg:pt-12 ${ink}`}>{['left-4', 'right-4'].map(side => <i key={side} className={`absolute top-4 ${side} size-4 rounded-full bg-[#16131f]`} aria-hidden="true" />)}<h2 id="sx-rules" className={huge}>Every circle needs good manners.</h2><ol className="grid gap-[clamp(10px,2svh,22px)]">{[['Speak plainly.', 'Explain the idea, not only the trade.'], ['Show the risk.', 'Losses belong in the story too.'], ['Leave room.', 'Anyone can disagree or walk away.']].map(([title, line]) => <li key={title} className="text-[clamp(18px,2vw,34px)] leading-tight"><b>{title}</b> {line}</li>)}</ol></div>
        <div className="relative min-h-[200px] overflow-hidden rounded-[clamp(26px,3vw,54px)]"><Pic src="cafe-laugh" alt="Friends laughing together at a café table" /></div>
      </div>
    </Section>
  );
}

const shares = [['Ideas', 'left-[2%] top-[6%]', 'size-[26svh]', 'study-group'], ['Questions', 'left-[25%] top-[42%]', 'size-[33svh]', ''], ['Mistakes', 'left-[45%] top-[2%]', 'size-[25svh]', ''], ['Lessons', 'left-[61%] top-[36%]', 'size-[35svh]', 'gallery-talk'], ['Wins', 'right-[1%] top-[3%]', 'size-[24svh]', ''], ['Watchlists', 'left-[6%] top-[62%]', 'size-[23svh]', '']];

/** Bubbles of different sizes, rising. */
function Rising() {
  return (
    <Section id="sx-share" tone="dark">
      <div className={`${inner} gap-4`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id="sx-share" className={head}>What people share.</h2><p className={lead}>A social platform gives every one of these a home. The bigger the bubble, the more we hope to see.</p></div>
        <ul className="relative flex-1 max-lg:flex max-lg:flex-wrap max-lg:content-center max-lg:justify-center max-lg:gap-2">{shares.map(([word, at, size, img], i) => <li key={word} className={`${at} ${size} ${accents[i % 4]} grid place-items-center overflow-hidden rounded-full relative max-lg:inset-auto! max-lg:size-[42vw]! lg:absolute! ${img ? 'text-white' : ink}`}>{img && <><Pic src={img} /><span className="absolute inset-0 bg-(--pd)/55" /></>}<span className={`${face} relative text-[clamp(20px,2.7vw,48px)]`}>{word}</span></li>)}</ul>
      </div>
    </Section>
  );
}

/** Reading, following and leading as a slope you may stop on. */
function Slope() {
  return (
    <Section id="sx-slope" tone="light" className="pb-0!">
      <div className={`${inner}`}>
        <h2 id="sx-slope" className={`${huge} max-w-[9em]`}>Go as far as you like.</h2>
        <svg className="absolute inset-x-0 bottom-0 h-[72%] w-full max-lg:hidden" viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true"><path d="M0 500V350L400 260V500Z" className="fill-(--c2)" /><path d="M400 500V260L800 140V500Z" className="fill-(--c3)" /><path d="M800 500V140L1200 0V500Z" className="fill-(--c4)" /></svg>
        <ol className={`relative mt-auto grid grid-cols-3 max-lg:mt-8 max-lg:flex-1 max-lg:grid-cols-1 ${ink}`}>{[['Watch', 'Read what others think. Do nothing yet.'], ['Follow', 'Copy a small amount, with a limit you set.'], ['Lead', 'Share your own ideas when you are ready.']].map((item, i) => <li key={item[0]} className={`p-[clamp(18px,2.4vw,44px)] pb-[clamp(20px,4svh,44px)] ${['max-lg:bg-(--c2)', 'max-lg:bg-(--c3)', 'max-lg:bg-(--c4)'][i]}`}><Item of={item} size={`${face} text-[clamp(32px,4.4vw,80px)] leading-none`} /></li>)}</ol>
      </div>
    </Section>
  );
}

const pins = [['The host', 'Keeps the talk friendly.', 'top-[24%] left-[8%]'], ['The expert', 'Explains, and admits doubt.', 'top-[40%] left-[42%]'], ['The newcomer', 'Asks what others wonder.', 'top-[22%] right-[6%]']];

/** One group photo with name tags. */
function NameTags() {
  return (
    <Section id="sx-tags" tone="dark" className="justify-end">
      <Pic src="busy-table" alt="A group working around one busy table" className="-z-10" /><div className="absolute inset-0 -z-10 bg-linear-to-t from-(--pd) via-(--pd)/35 to-(--pd)/40" />
      <ul className="max-lg:mb-6 max-lg:grid max-lg:gap-3">{pins.map(([title, line, at], i) => <li key={title} className={`${at} ${accents[i]} ${ink} w-[min(30vw,330px)] rounded-xl p-1.5 pt-[clamp(20px,3svh,30px)] max-lg:w-full lg:absolute ${['lg:-rotate-3', 'lg:rotate-2', 'lg:-rotate-2'][i]}`}><div className="rounded-lg bg-white p-[clamp(12px,1.3vw,22px)]"><Item of={[title, line]} /></div></li>)}</ul>
      <div className={`${inner} flex-none!`}><h2 id="sx-tags" className={`${huge} max-w-[10em]`}>You already know these people.</h2></div>
    </Section>
  );
}

export default function SirixExtra() { return <><HouseRules /><Rising /><Slope /><NameTags /></>; }
