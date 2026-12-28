import { accents, face, head, huge, ink, inner, Item, lead, Look, name, Pic, Section, small } from '../kit';
import { contactActions } from '../contact-details';

const parts = [['We are a small team in Lisbon with a new licence,', 'Where you are', 'New idea, new licence or a running business.'], ['and we need a trading platform our clients can use on a phone.', 'What you need', 'A platform, a service, or only an opinion.'], ['We hope to open in spring, but there is no rush.', 'When it matters', 'A date, or simply “no rush”.']];

/** An example message with a note beside each part. */
function Draft() {
  return (
    <Section id="contact-draft" tone="light">
      <div className={`${inner} justify-between gap-7`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id="contact-draft" className={head}>Three things that help us.</h2><p className={lead}>A message like this example is plenty. Leave out what you don’t know yet.</p></div>
        <div className="flex flex-1 flex-col rounded-[clamp(18px,2vw,32px)] bg-white p-[clamp(18px,3vw,54px)]"><p className={`${small} border-b border-[#cfe3e6] pb-4`}>To: sales@aynzenix.com</p><dl className="grid flex-1 content-evenly gap-5">{parts.map(([text, title, line], i) => <div key={title} className="grid grid-cols-[2fr_1fr] items-center gap-[clamp(16px,4vw,70px)] max-md:grid-cols-1 max-md:gap-2"><dd className="text-[clamp(21px,min(3vw,5.4svh),50px)] leading-[1.3] tracking-[-.03em]"><span className={`${accents[i]} ${ink} box-decoration-clone px-[.2em] py-[.06em]`}>{text}</span></dd><div className="max-md:order-first"><dt className="font-bold">{title}</dt><dd className={small}>{line}</dd></div></div>)}</dl></div>
      </div>
    </Section>
  );
}

const inbox = [['A new brokerage', 'Where do we begin?', '/turnkey/forex-broker'], ['A platform', 'Which one suits our clients?', '/platforms/mt5'], ['A connection', 'Can these two systems talk?', '/products/aynx-connect'], ['A partnership', 'Could we work together?', '/company/partnership']];

/** Four questions waiting in an inbox, each opening the page that answers it. */
function Inbox() {
  return (
    <Section id="contact-inbox" tone="dark">
      <div className={`${inner} justify-between gap-6`}>
        <h2 id="contact-inbox" className={head}>What people ask us about.</h2>
        <ul className="grid flex-1">{inbox.map(([from, subject, href], i) => <li key={from} className="border-t border-white/20"><a href={href} className="grid h-full grid-cols-[auto_1fr_auto] items-center gap-[clamp(12px,2.4vw,40px)] py-3 no-underline transition-colors hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-cyan-300 motion-reduce:transition-none"><i className={`size-[clamp(14px,1.4vw,22px)] rounded-full ${accents[i]}`} aria-hidden="true" /><span className={`${face} text-[clamp(26px,min(5.4vw,9.4svh),92px)] leading-none`}>{subject}</span><span className={`${small} max-md:hidden`}>{from}</span></a></li>)}</ul>
        <p className={lead}>Your question does not have to fit one of these. Open one to read more first.</p>
      </div>
    </Section>
  );
}

/** Three people on a call, and an empty place for the visitor. */
function Call() {
  const people = [['Someone who listens', 'To understand the business first.', 'interview'], ['Someone who builds', 'To say what is possible.', 'pair-work'], ['Someone who stays', 'To help after launch.', 'cafe-laugh']];
  return (
    <Section id="contact-call" tone="light">
      <div className={`${inner} gap-[clamp(16px,3.4svh,38px)]`}>
        <h2 id="contact-call" className={`${head} text-center`}>Who you may meet.</h2>
        <ul className="grid flex-1 grid-cols-2 grid-rows-2 gap-[clamp(6px,.8vw,12px)] rounded-[clamp(20px,2.4vw,38px)] bg-(--pd) p-[clamp(8px,1vw,16px)]">{people.map(([title, line, img]) => <li key={title} className="relative flex min-h-[170px] items-end overflow-hidden rounded-[clamp(14px,1.6vw,26px)]"><Pic src={img} /><div className="relative m-[clamp(8px,1vw,16px)] rounded-xl bg-black/75 px-[clamp(10px,1.2vw,20px)] py-3 text-white"><Item of={[title, line]} /></div></li>)}<li className={`grid place-items-center rounded-[clamp(14px,1.6vw,26px)] bg-(--c1) p-4 text-center ${ink}`}><div><p className={`${face} text-[clamp(36px,6vw,104px)] leading-none`}>You</p><p className={`${small} mt-2`}>Camera on or off, as you like.</p></div></li></ul>
      </div>
    </Section>
  );
}

const keys = [['Forex', '/turnkey/forex-broker'], ['Crypto', '/turnkey/crypto-broker'], ['MT5', '/platforms/mt5'], ['cTrader', '/platforms/ctrader'], ['Liquidity', '/turnkey/liquidity-provider'], ['Copy trading', '/products/aynx-copy'], ['PAMM', '/products/pamm'], ['MAM', '/products/mam'], ['Careers', '/company/careers']];

/** Nine subjects on a telephone keypad. */
function Keypad() {
  return (
    <Section id="contact-keypad" tone="dark">
      <div className={`${inner} grid grid-cols-[1fr_1.1fr] items-center gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1`}>
        <div className="grid gap-5"><h2 id="contact-keypad" className={huge}>Press any number.</h2><p className={lead}>There is no queue and no hold music. Each key opens a page you can read before you write to us.</p></div>
        <ol className="grid grid-cols-3 gap-[clamp(8px,1.2vw,20px)]">{keys.map(([title, href], i) => <li key={title}><a href={href} className="flex h-[clamp(92px,22svh,230px)] flex-col items-center justify-center gap-1.5 rounded-[clamp(18px,2.2vw,38px)] bg-[#12282b] text-center no-underline shadow-[inset_0_-5px_0_#0007] transition-colors hover:bg-(--c1) hover:text-[#16131f] focus-visible:bg-(--c1) focus-visible:text-[#16131f] motion-reduce:transition-none"><span className={`${face} text-[clamp(34px,min(5vw,9svh),86px)] leading-none`}>{i + 1}</span><span className={small}>{title}</span></a></li>)}</ol>
      </div>
    </Section>
  );
}

/** Three things crossed out. */
function CrossedOut() {
  return (
    <Section id="contact-no" tone="light">
      <div className={`${inner} justify-between gap-6`}>
        <h2 id="contact-no" className={name}>No pressure. We mean it.</h2>
        <ul className="grid gap-[clamp(10px,3svh,34px)]">{[['Scripts', 'We talk like people.'], ['Rush', 'Take the notes home and think.'], ['Jargon', 'Ask us to say it again, simpler.']].map(([word, line], i) => <li key={word} className={`flex items-center gap-[clamp(16px,3vw,54px)] max-md:flex-col max-md:items-start max-md:gap-2 ${['', 'lg:ml-[14%]', 'lg:ml-[5%]'][i]}`}><p className={`${face} relative text-[clamp(72px,min(15vw,24svh),250px)] leading-[.92]`}><span className="sr-only">No </span>{word}<svg className={`absolute inset-x-[-3%] top-[38%] h-[34%] w-[106%] ${['text-[#0891b2]', 'text-[#e5484d]', 'text-[#7543d6]'][i]}`} viewBox="0 0 300 40" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" aria-hidden="true"><path d={['M6 28C90 8 200 30 294 10', 'M6 12C80 34 190 4 294 26', 'M6 22C110 4 160 38 294 14'][i]} /></svg></p><p className={`${small} max-w-[16em]`}>{line}</p></li>)}</ul>
      </div>
    </Section>
  );
}

const hellos = [['Hello', 'en'], ['Hola', 'es'], ['नमस्ते', 'hi'], ['Bonjour', 'fr'], ['مرحبا', 'ar'], ['Olá', 'pt'], ['Ciao', 'it'], ['你好', 'zh'], ['Merhaba', 'tr'], ['Hallo', 'de']];

/** One word in ten languages, over a quiet beach. */
function Hellos() {
  const link = 'inline-flex min-h-[48px] items-center rounded-full px-6 text-[15px] font-semibold no-underline focus-visible:outline-2 focus-visible:outline-offset-3';
  return (
    <Section id="contact-hello" tone="dark">
      <Pic src="beach-dawn" className="-z-10" /><div className="absolute inset-0 -z-10 bg-(--pd)/55" />
      <div className={`${inner} justify-between gap-7`}>
        <ul className={`flex flex-wrap gap-x-[.36em] gap-y-[.05em] ${face} text-[clamp(38px,min(8.4vw,14svh),150px)] leading-[1.14]`}>{hellos.map(([word, lang], i) => <li key={lang} lang={lang} className={['text-white', 'text-(--c1)', 'text-(--c4)', 'text-white', 'text-(--c3)'][i % 5]}>{word}</li>)}</ul>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><div><h2 id="contact-hello" className={name}>Good things start with hello.</h2><p className={`${lead} mt-2 text-white!`}>A few honest lines are enough.</p></div><div className="flex flex-wrap gap-3">{contactActions.map(([href, label]) => <a key={href} className={`${link} bg-(--c1) text-[#0b1214]`} href={href}>{label}</a>)}<a className={`${link} bg-white text-[#0b1214]`} href="#contact-enquiry">Write to us</a><a className={`${link} border border-white/70`} href="/documentation">Browse the guides</a></div></div>
      </div>
    </Section>
  );
}

export default function ContactExtra() {
  return <Look colours={['#071214', '#e9f8fa', '#67e8f9', '#ffd98a', '#a7f3d0', '#fbc4d4']}><Draft /><Inbox /><Call /><Keypad /><CrossedOut /><Hellos /></Look>;
}
