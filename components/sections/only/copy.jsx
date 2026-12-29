import { Actions, face, head, ink, inner, lead, Look, name, Section, small } from '../kit';

const colours = ['#101014', '#f7f6f9', '#c9b6ff', '#ffd27a', '#9fe3d4', '#ffb3a1'];

/** The same trade twice: full size above the line, scaled down in the reflection. */
export function Mirror() {
  return (
    <Look colours={colours}>
      <Section id="ac-mirror" tone="light" className="py-0!">
        <div className="grid flex-1 grid-rows-2">
          <div className="mx-auto flex w-full max-w-[1500px] flex-col justify-between gap-5 pt-[clamp(88px,13svh,112px)]"><h2 id="ac-mirror" className={head}>One idea, shaped for every account.</h2><p className={`${face} flex items-end justify-between gap-4 text-[clamp(44px,min(11vw,19svh),190px)] leading-[1.12]`}><span>Buy</span><span className={`${small} max-w-[19em] pb-2 font-normal tracking-normal`}><b className="block font-semibold">Lead trader</b>Sets the direction with their own funds.</span></p></div>
          <div className="-mx-[clamp(16px,3.5vw,56px)] bg-(--c1) px-[clamp(16px,3.5vw,56px)] pb-[clamp(18px,4svh,40px)]"><div className={`mx-auto flex h-full w-full max-w-[1500px] flex-col justify-between gap-5 ${ink}`}><div className="relative"><p className={`${face} -scale-y-100 text-[clamp(44px,min(11vw,19svh),190px)] leading-[1.12] opacity-20`} aria-hidden="true">Buy</p><p className={`${face} absolute top-[.35em] right-0 text-[clamp(32px,min(5.6vw,10svh),100px)] leading-none`}>Buy, scaled to fit</p></div><div className="flex items-end justify-between gap-6 max-md:flex-col max-md:items-start"><div><p className={name}>Follower account</p><p className={`${small} mt-1`}>Copies the move in proportion.</p></div><p className={`${small} max-w-[34em]`}>Each account takes a share that suits its balance. Prices and results may differ, and losses can be copied too.</p></div></div></div>
        </div>
      </Section>
    </Look>
  );
}

const stops = [['Hold back', 'Stop taking new trades while you think things over.'], ['Close out', 'End copied positions at the prices then available.'], ['Walk away', 'Disconnect from the lead trader and choose your own path.']];

/** One very large stop button that opens to explain itself. */
export function StopButton() {
  return (
    <Look colours={colours}>
      <Section id="ac-stop" tone="dark">
        <div className={`${inner} grid grid-cols-2 items-center gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1`}>
          <div className="mx-auto grid aspect-square w-[min(100%,66svh)] place-items-center rounded-full border-[clamp(12px,1.6vw,26px)] border-[#2b2b33] bg-[#1b1b21] max-lg:w-[min(72vw,38svh)]"><span className="grid size-[84%] place-items-center rounded-full bg-[#e5484d] shadow-[inset_0_-.35em_0_#0003] text-[clamp(44px,min(8vw,14svh),140px)] leading-none font-bold tracking-[-.05em] text-white">Exit</span></div>
          <div className="grid gap-[clamp(18px,4.4svh,48px)]"><h2 id="ac-stop" className={head}>Following should never feel like being stuck.</h2><dl className="grid">{stops.map(([title, line]) => <div key={title} className="grid grid-cols-[clamp(104px,12vw,200px)_1fr] items-baseline gap-4 border-t border-white/20 py-[clamp(12px,2.4svh,24px)]"><dt className={name}>{title}</dt><dd className={small}>{line}</dd></div>)}</dl></div>
        </div>
      </Section>
    </Look>
  );
}

const pawn = 'M50 14a17 17 0 0 1 10 31l-3 3h9v8h-8c1 14 6 22 14 28v10H28V84c8-6 13-14 14-28h-8v-8h9l-3-3a17 17 0 0 1 10-31Z';

/** A chessboard with one pawn already moved. */
export function YourMove() {
  return (
    <Look colours={colours}>
      <Section id="ac-move" tone="light" className="pb-0!">
        <div className={`${inner} justify-between gap-6`}>
          <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id="ac-move" className={`${face} text-[clamp(64px,min(13vw,24svh),230px)] leading-[.84]`}>Make it Yours.</h2><div className="pb-2"><p className={lead}>Tell us what your traders want from a community. We will help you shape copy trading around your brokerage.</p><Actions className="mt-5" actions={[['/contact', 'Talk it through'], ['#copy-heading', 'Explore AynX Copy']]} /></div></div>
          <div className="-mx-[clamp(16px,3.5vw,56px)] grid grid-cols-8 max-md:grid-cols-4" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => { const col = i % 8, row = Math.floor(i / 8), moved = i === 3, white = row === 2 || moved; return <span key={i} className={`relative h-[15svh] max-md:h-[11svh] ${(row + col) % 2 ? 'bg-(--pd)' : 'bg-(--c1)'} ${col > 3 ? 'max-md:hidden' : ''}`}>{white && i !== 19 && <svg className="absolute inset-0 m-auto h-[84%]" viewBox="0 0 100 100"><path d={pawn} className={moved ? 'fill-(--c2)' : 'fill-white'} stroke="#101014" strokeWidth="4" /></svg>}</span>; })}</div>
        </div>
      </Section>
    </Look>
  );
}
