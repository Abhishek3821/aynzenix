'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Where each `data-reveal` element starts before it settles into place. */
const reveals = {
  rise: { y: 64, rotationX: -22 },
  left: { x: -48, rotationY: 26 },
  right: { x: 48, rotationY: -26 },
  deep: { z: -280, rotationX: 14, y: 30 },
  flip: { rotationY: -46, y: 34, z: -120 },
  // No rotation or scale: for elements that hold a canvas which measures its own box.
  lift: { y: 60 },
};

const settled = { opacity: 1, x: 0, y: 0, z: 0, rotationX: 0, rotationY: 0 };

/**
 * Scroll and pointer 3D motion for the homepage, driven by data attributes:
 * `data-reveal`, `data-tilt`, `data-float`, `data-depth`, `data-swing` and `data-pan`.
 * The server HTML stays fully visible; nothing here runs with reduced motion.
 */
export default function HomeMotion() {
  useGSAP(() => {
    const root = document.getElementById('home');
    if (!root) return;
    const all = gsap.utils.selector(root);
    const media = gsap.matchMedia();

    /** Ties a tween to the scroll position while `trigger` crosses the screen. */
    const scrub = (target, from, to, trigger = target, start = 'top bottom', end = 'bottom top') =>
      gsap.fromTo(target, from, { ...to, ease: 'none', scrollTrigger: { trigger, start, end, scrub: 0.6 } });

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const targets = all('[data-reveal]');
      targets.forEach(element => {
        gsap.set(element, { ...reveals[element.dataset.reveal], opacity: 0, transformPerspective: 1100 });
      });
      ScrollTrigger.batch(targets, {
        start: 'top 90%',
        once: true,
        onEnter: batch => gsap.to(batch, {
          ...settled,
          duration: 1.05,
          ease: 'power3.out',
          stagger: 0.09,
          overwrite: 'auto',
          // Hand the element back to its stylesheet, unless the pointer is already tilting it.
          onComplete: () => batch.forEach(element => {
            if (!element.classList.contains('is-tilting')) gsap.set(element, { clearProps: 'transform,opacity' });
          }),
        }),
      });

      // Photos drift inside their frames.
      all('[data-pan]').forEach(image => {
        scrub(image, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16 }, image.parentElement);
      });

      // The globe sinks back as the hero scrolls away.
      const globe = root.querySelector('#globe-canvas')?.parentElement;
      if (globe) scrub(globe, { y: 0, scale: 1 }, { y: 130, scale: 1.12 }, root.querySelector('.hero'), 'top top');
    });

    media.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      // Columns and cards at different depths.
      all('[data-depth]').forEach(element => {
        scrub(element, { y: Number(element.dataset.depth) }, { y: 0 }, element.parentElement, 'top bottom', 'center 55%');
      });
      all('[data-float]').forEach(element => {
        const distance = Number(element.dataset.float);
        scrub(element, { y: distance }, { y: -distance }, element.parentElement);
      });
      // A flat picture that turns to face the reader.
      all('[data-swing]').forEach(element => {
        scrub(element, { rotationY: -18, rotationX: 6, transformPerspective: 1200 }, { rotationY: 0, rotationX: 0 }, element.parentElement, 'top bottom', 'center center');
      });
    });

    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const cleanups = all('[data-tilt]').map(element => {
        const move = event => {
          const box = element.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width;
          const y = (event.clientY - box.top) / box.height;
          // Large cards tilt less, so their edges travel about the same distance.
          const angle = gsap.utils.clamp(3, 9, 2600 / box.width);
          element.classList.add('is-tilting');
          element.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
          element.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
          gsap.to(element, {
            rotationY: (x - 0.5) * angle * 2,
            rotationX: (0.5 - y) * angle * 2,
            z: 18,
            transformPerspective: 900,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        };
        const leave = () => {
          element.classList.remove('is-tilting');
          gsap.to(element, { rotationX: 0, rotationY: 0, z: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
        };
        element.addEventListener('pointermove', move);
        element.addEventListener('pointerleave', leave);
        return () => {
          element.removeEventListener('pointermove', move);
          element.removeEventListener('pointerleave', leave);
          element.classList.remove('is-tilting');
          gsap.killTweensOf(element);
          gsap.set(element, { clearProps: 'transform' });
        };
      });
      return () => cleanups.forEach(cleanup => cleanup());
    });

    // The broker track and late images change the page height after triggers are measured.
    let timer;
    let height = root.offsetHeight;
    const observer = new ResizeObserver(() => {
      if (root.offsetHeight === height) return;
      height = root.offsetHeight;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(root);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      media.revert();
    };
  });

  return null;
}
