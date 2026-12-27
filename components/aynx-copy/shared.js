import { screen as fullScreen } from '../pamm/shared';

// Classes shared by the sections of this page. Every section fills one screen and takes turns between light and dark.
export const light = 'bg-[#f7f6f9] text-[#302c36]';
export const dark = 'bg-[#101014] text-[#edf0f3]';
export const screen = `${fullScreen} isolate`;
export const title = 'text-[clamp(27px,min(3.8vw,7svh),68px)] leading-[1.08] tracking-[-.045em] text-balance';
export const text = 'text-[clamp(13px,min(1.1vw,2.1svh),18px)] leading-[1.6]';
export const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7a16d]';
export const button = `inline-flex min-h-[46px] w-fit items-center justify-center gap-6 rounded-full px-6 text-[14px] no-underline transition-colors motion-reduce:transition-none max-sm:px-5 ${focus}`;
export const cover = 'absolute inset-0 h-full w-full object-cover';
export const arrow = <span aria-hidden="true">↗</span>;
