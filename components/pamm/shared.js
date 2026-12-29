// Every PAMM section fills one screen. The top padding keeps content clear of the fixed header,
// and `inner` stretches so cards and pictures take up the rest instead of leaving it empty.
export const screen = 'relative flex min-h-svh snap-start flex-col overflow-hidden px-[clamp(16px,3.5vw,56px)] pt-[clamp(88px,13svh,112px)] pb-[clamp(16px,3.5svh,32px)]';
export const inner = 'relative mx-auto flex w-full max-w-[1500px] min-w-0 flex-1 flex-col';
// Sections alternate between these two. Both set the colours the shared classes below read.
export const dark = 'bg-(--brand-background) text-(--brand-text) [--pm-panel:#181926] [--pm-line:#b899f52e] [--pm-well:#0b0c14]';
export const light = 'bg-(--brand-paper) text-(--brand-ink) [--pm-panel:#ffffff] [--pm-line:#e2dcee] [--pm-well:#f0ecf9] [--brand-muted-dark:var(--brand-muted)] [--brand-violet:var(--brand-primary)]';
export const title = 'font-[Georgia,serif] text-[clamp(30px,min(4.4vw,7.5svh),68px)] leading-[1.08] font-normal tracking-[-.025em] text-balance';
export const lead = 'max-w-[560px] text-[clamp(15px,1.15vw,18px)] leading-[1.7] text-(--brand-muted-dark)';
export const body = 'text-[clamp(15px,1.05vw,17px)] leading-[1.65] text-(--brand-muted-dark)';
export const panel = 'rounded-[22px] border border-(--pm-line) bg-(--pm-panel)';
const button = 'inline-flex min-h-[46px] items-center justify-center rounded-full border px-6 text-[15px] no-underline transition-colors motion-reduce:transition-none max-sm:px-4';
export const primary = `${button} border-transparent bg-(--brand-primary) text-white hover:bg-(--brand-primary-hover)`;
export const secondary = `${button} border-[#9a7ad880] hover:bg-[#9a7ad826]`;
// On phones a row of cards becomes a swipeable strip, so the section still fits one screen.
export const swipe = 'max-md:-mx-4 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:px-4 max-md:pb-2';
export const slide = 'max-md:w-[78%] max-md:shrink-0 max-md:snap-center';
