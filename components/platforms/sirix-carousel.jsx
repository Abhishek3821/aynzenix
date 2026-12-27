'use client';

import { useEffect, useRef, useState } from 'react';

const faces = ['capture', 'qualify', 'pipeline', 'retain', 'collaboration', 'analytics', 'technical-audit', 'authority-content', 'product-planning'];

export default function SirixCarousel() {
  const viewport = useRef(null);
  const group = useRef(null);
  const resumeAt = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    let previous;
    let position = viewport.current.scrollLeft;
    const tick = now => {
      const element = viewport.current;
      const distance = group.current.getBoundingClientRect().width;
      if (!paused && !reduced.matches && now > resumeAt.current && distance) {
        position += Math.min(now - (previous ?? now), 50) * 0.035;
        if (position >= distance) position -= distance;
        element.scrollLeft = position;
      } else {
        position = element.scrollLeft;
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  const interact = () => { resumeAt.current = performance.now() + 2500; };

  return (
    <div className="w-full min-w-0">
      <div ref={viewport} onPointerDown={interact} onPointerMove={event => { if (event.buttons) interact(); }} onWheel={interact} onTouchMove={interact} onKeyDown={interact} tabIndex={0} role="region" aria-label="Trader community photo carousel. Scroll horizontally to explore." className="overflow-x-auto overscroll-x-contain rounded-[24px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        <div className="flex w-max py-[12px]">
          {[0, 1].map(copy => (
            <div key={copy} ref={copy === 0 ? group : undefined} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 gap-[clamp(24px,3vw,52px)] pr-[clamp(24px,3vw,52px)]">
              {faces.map((name, index) => (
                <div key={name} className="relative h-[clamp(180px,30svh,320px)] w-[clamp(210px,23vw,350px)] shrink-0 overflow-hidden rounded-[22px] border border-[#ffffff1f]">
                  <img src={`/images/platforms/sirix-${name}.webp`} alt={copy === 0 ? `Traders collaborating, community view ${index + 1}` : ''} width="700" height="640" loading="lazy" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-[12px] flex items-center justify-between gap-4 text-[12px] text-[#bcc6d0]">
        <span>Scroll to explore the community</span>
        <button type="button" onClick={() => setPaused(value => !value)} className="cursor-pointer rounded-full border border-[#ffffff40] px-4 py-2 text-white hover:bg-[#ffffff14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{paused ? 'Resume scrolling' : 'Pause scrolling'}</button>
      </div>
    </div>
  );
}
