'use client';

import { useEffect, useRef, useState } from 'react';
import { Account, Alert, Phone, Terminal } from './broker-workspace';

const features = [
  { key: 'overview', title: 'Aynzenix Platform', text: 'Markets, charts, orders and accounts, working together in one place.' },
  { key: 'design', title: 'Intuitive Design', text: 'Separate panels for markets, chart and orders, so everything has its own place.' },
  { key: 'accounts', title: 'Flexible Accounts', text: 'Keep separate accounts for separate plans, and see them side by side.' },
  { key: 'chart', title: 'Chart Trading', text: 'See your target and your stop on the chart while you plan the order.' },
  { key: 'alerts', title: 'Smart Alerts', text: 'Choose a price that matters and hear about it when the market gets there.' },
  { key: 'mobile', title: 'Mobile Access', text: 'The same markets, prices and orders on your phone, wherever you go.' },
];

/**
 * Where each piece sits for each feature: [x, y, scale, turn, opacity, layer], measured from the
 * centre of the stage in percent of its width and height. `wide` is for large screens.
 */
const away = { left: [-62, 20, .7, -14, 0, 1], right: [64, 0, .8, 10, 0, 1], down: [0, 80, .8, 0, 0, 1] };
const wide = {
  terminal: { overview: [0, 0, .95, 0, 1, 2], design: [0, 0, .86, 0, 1, 2], accounts: [0, 0, .84, 0, .2, 1], chart: [0, 0, 1, 0, 1, 2], alerts: [0, 3, .95, 0, 1, 2], mobile: [0, 0, .84, 0, .2, 1] },
  phone: { overview: [38, 4, .92, 5, 1, 4], mobile: [0, 0, 1.04, 0, 1, 5] },
  main: { overview: [-37, 25, .88, -7, 1, 5], accounts: [-25, 4, 1.3, -5, 1, 5] },
  euro: { overview: [-39, 9, .88, -13, 1, 4], accounts: [0, -4, 1.3, 0, 1, 6] },
  strategy: { overview: [-40, -7, .88, -18, 1, 3], accounts: [25, 4, 1.3, 5, 1, 5] },
  alert: { alerts: [0, 31, 1.2, 0, 1, 6] },
};
const narrow = {
  terminal: { overview: [0, 0, 1, 0, 1, 2], design: [0, 0, .84, 0, 1, 2], accounts: [0, 0, .9, 0, .2, 1], chart: [0, 0, 1, 0, 1, 2], alerts: [0, 4, .96, 0, 1, 2], mobile: [0, 0, .9, 0, .2, 1] },
  phone: { mobile: [0, 0, 1, 0, 1, 5] },
  main: { overview: [-14, 36, .86, -5, 1, 5], accounts: [-4, 27, 1.1, -3, 1, 6] },
  euro: { accounts: [4, 0, 1.1, 2, 1, 5] },
  strategy: { accounts: [-4, -27, 1.1, -3, 1, 4] },
  alert: { alerts: [0, 33, 1, 0, 1, 6] },
};
const exits = { phone: 'right', main: 'left', euro: 'left', strategy: 'left', alert: 'down', terminal: 'down' };

function Piece({ name, view, className, children }) {
  const place = (set, prefix) => {
    const [x, y, scale, turn, opacity, layer] = set[name][view] ?? away[exits[name]];
    return { [`--${prefix}t`]: `translate(-50%, -50%) translate(${x}cqw, ${y}cqh) rotate(${turn}deg) scale(${scale})`, [`--${prefix}o`]: opacity, [`--${prefix}z`]: layer };
  };
  return (
    <div style={{ ...place(narrow, 'n'), ...place(wide, 'w') }} className={`absolute top-1/2 left-1/2 z-(--nz) [opacity:var(--no)] [transform:var(--nt)] [transition:transform_.85s_cubic-bezier(.2,.8,.2,1),opacity_.5s] motion-reduce:[transition:none] lg:z-(--wz) lg:[opacity:var(--wo)] lg:[transform:var(--wt)] ${className}`}>
      {children}
    </div>
  );
}

/**
 * On large screens (`pin:` in input.css) the section stays in place and scrolling moves through the
 * six features; elsewhere the buttons change them. navigation.js looks for
 * `.broker-section.is-scroll-driven .broker-scroll-track`.
 */
export default function Broker() {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const { key: view, text, title } = features[active];

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px) and (min-height: 640px)');
    let frame = 0;
    const read = () => {
      frame = 0;
      if (!media.matches) return;
      const box = track.current.getBoundingClientRect();
      const progress = -box.top / (box.height - window.innerHeight);
      setActive(Math.max(0, Math.min(features.length - 1, Math.floor(progress * features.length))));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    const onMedia = () => { setPinned(media.matches); onScroll(); };
    onMedia();
    media.addEventListener('change', onMedia);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener('change', onMedia);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const show = index => {
    if (!pinned) return setActive(index);
    const box = track.current.getBoundingClientRect();
    const top = box.top + window.scrollY + ((index + .5) / features.length) * (box.height - window.innerHeight);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section id="broker-platform" aria-labelledby="broker-heading" className={`broker-section relative z-2 bg-[#f4f0fd] text-(--brand-ink) ${pinned ? 'is-scroll-driven' : ''}`}>
      <div ref={track} className="broker-scroll-track relative pin:h-[340svh]">
        <div className="flex flex-col items-center overflow-hidden px-5 py-14 [background:radial-gradient(ellipse_46%_52%_at_34%_66%,#a67ff29e,transparent),radial-gradient(ellipse_40%_48%_at_70%_62%,#6fdcd999,transparent)] pin:sticky pin:top-0 pin:h-svh pin:pt-[clamp(20px,4.2svh,44px)] pin:pb-[clamp(14px,2.4svh,26px)]">
          <h2 id="broker-heading" className="text-center text-[clamp(36px,3.9vw,72px)] leading-[1.04] font-[700] tracking-[-.04em] text-balance">Designed for Brokers. <br className="lg:hidden" />Built for Traders.</h2>
          <div className="mt-[clamp(16px,2.6svh,28px)] flex max-w-full gap-1 rounded-[18px] bg-white p-1.5 max-lg:grid max-lg:w-full max-lg:max-w-[620px] max-lg:grid-cols-2 md:max-lg:grid-cols-3" role="group" aria-label="Platform features">
            {features.map((feature, index) => (
              <button key={feature.key} type="button" aria-pressed={active === index} onClick={() => show(index)} className={`min-h-11 cursor-pointer rounded-[13px] px-[clamp(10px,1.3vw,24px)] text-[clamp(15px,1.05vw,18px)] font-semibold whitespace-nowrap [transition:background_.3s,color_.3s] ${active === index ? 'bg-(--brand-primary) text-white' : 'text-[#4d4661] hover:bg-[#ece4fc]'}`}>{feature.title}</button>
            ))}
          </div>
          <p aria-live="polite" className="mt-[clamp(10px,1.8svh,18px)] flex min-h-[1.5em] items-start justify-center text-center text-[clamp(17px,1.15vw,20px)] leading-[1.5] text-balance text-[#4d4661] max-lg:min-h-[3em] max-lg:max-w-[460px]">{text}</p>

          <div data-view={view} role="img" aria-label={`${title}: an example trading workspace.`} className="group/stage relative mt-[clamp(10px,2svh,24px)] h-[540px] w-full max-w-[1760px] [container-type:size] pin:h-auto pin:min-h-0 pin:flex-1">
            <Piece name="terminal" view={view} className="h-[96cqh] w-[96cqw] max-w-[720px] [perspective:1500px] lg:w-[66cqw] lg:max-w-[1200px]">
              <div className="h-full [transform-style:preserve-3d] [transition:transform_.85s_cubic-bezier(.2,.8,.2,1)] group-data-[view=design]/stage:[transform:rotateX(16deg)_rotateY(-20deg)_rotateZ(3deg)] motion-reduce:[transition:none]"><Terminal /></div>
            </Piece>
            <Piece name="strategy" view={view} className="w-[clamp(200px,17cqw,290px)]"><Account name="Strategy" currency="USD" balance="5,000.00" className="bg-[#2c1c5c] text-white" /></Piece>
            <Piece name="euro" view={view} className="w-[clamp(200px,17cqw,290px)]"><Account name="Euro" currency="EUR" balance="10,000.00" className="bg-[#7fe0dc] text-[#0b2f33]" /></Piece>
            <Piece name="main" view={view} className="w-[clamp(200px,17cqw,290px)]"><Account name="Main" currency="USD" balance="10,000.00" className="bg-[#7543d6] text-white" /></Piece>
            <Piece name="phone" view={view} className="h-[min(94cqh,590px)] w-[272px]"><Phone /></Piece>
            <Piece name="alert" view={view} className="w-[340px] max-w-[94cqw]"><Alert /></Piece>
          </div>
          <p className="mt-[clamp(10px,1.6svh,18px)] text-center text-[14px] text-[#4d4661]">Prices and balances shown are examples, not live data.</p>
        </div>
      </div>
    </section>
  );
}
