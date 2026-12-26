// Utility strings shared by the MAM, AynX Connect, AynX Market, VertexFX and Sirix heroes.
export const page = 'bg-(--brand-paper) p-3.5 max-md:p-2.5';
export const hero = 'relative isolate min-w-0 min-h-(--hc-h) overflow-hidden rounded-[22px] [--hc-h:max(670px,calc(100svh-92px))] [@media(max-height:700px)_and_(min-width:768px)]:[--hc-h:720px] max-md:rounded-[18px] max-md:[--hc-h:740px]';
export const overlay = "after:pointer-events-none after:absolute after:inset-0 after:content-['']";
export const still = 'motion-reduce:[transition:none]';

export const eyebrow = 'block text-[8px] leading-[1.7] tracking-[1.5px] max-md:text-[7px] max-md:tracking-[1.1px]';

export const buttonBase = `inline-flex min-h-[43px] items-center justify-center gap-[22px] rounded-[30px] border px-5 py-[13px] text-[11px] leading-normal [transition:background-color_.2s,border-color_.2s] max-md:min-h-10 ${still}`;
export const button = `${buttonBase} max-md:gap-[15px] max-md:px-[17px] max-md:py-3 max-md:text-[10px]`;
export const primary = 'border-transparent bg-(--brand-primary) text-(--brand-white) hover:bg-(--brand-primary-hover)';
export const light = 'border-transparent bg-(--brand-white) text-(--brand-ink) hover:bg-(--brand-purple-soft)';
