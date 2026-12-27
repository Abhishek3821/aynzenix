import { screen as fullScreen } from '../pamm/shared';

export { dark, inner, light, primary, secondary } from '../pamm/shared';

// Every section of this page fills one screen. `soft` is the second colour in the two-tone headings.
export const screen = `${fullScreen} isolate`;
export const title = 'text-[clamp(28px,min(3.9vw,7.2svh),70px)] leading-[1.06] font-medium tracking-[-.045em] text-balance';
export const name = 'text-[clamp(17px,min(1.9vw,3.7svh),34px)] leading-[1.12] font-medium tracking-[-.03em]';
export const text = 'text-[clamp(13px,min(1.1vw,2.1svh),18px)] leading-[1.6] text-(--brand-muted-dark)';
export const soft = 'text-(--brand-purple-ink)';
export const round = 'rounded-[clamp(16px,1.6vw,26px)]';
export const cover = 'absolute inset-0 h-full w-full object-cover';
