// Class lists shared by the AynX Trader sections. Breakpoints: 1100, 900, 767, 640 and 400px.

export const section = [
  'relative overflow-hidden px-[clamp(20px,5vw,88px)] py-[clamp(72px,11vh,140px)]',
  'max-[68.8125rem]:px-[clamp(20px,4.5vw,56px)] max-[68.8125rem]:py-[clamp(64px,9vh,110px)]',
  'max-md:px-[20px] max-md:py-[64px] max-[25.0625rem]:px-[16px] max-[25.0625rem]:py-[56px]',
].join(' ');

export const h2 = 'text-[clamp(34px,4.4vw,72px)] leading-[1.02] font-semibold tracking-[-.045em] text-balance max-md:text-[clamp(32px,9vw,44px)]';

export const text = 'text-[16px] leading-[1.65] max-md:text-[15px]';

// Focus rings: `ring` sets the shape, then add one colour.
export const ring = 'focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-3';
export const focus = `${ring} focus-visible:outline-(--brand-primary)`;
export const focusWhite = `${ring} focus-visible:outline-white`;
