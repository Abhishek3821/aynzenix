import SiteFrame from '../site-frame';
import { dark, light, screen } from '../pamm/shared';

export { body, inner, lead, primary, secondary, slide, swipe } from '../pamm/shared';

export const sans = 'text-[clamp(28px,min(4.2vw,7.6svh),70px)] leading-[1.06] font-semibold tracking-[-.045em] text-balance';
export const serif = 'font-[Georgia,serif] text-[clamp(29px,min(4.3vw,7.6svh),70px)] leading-[1.07] font-normal tracking-[-.03em] text-balance';
export const poster = 'font-[Impact,Haettenschweiler,sans-serif] leading-[.92] font-normal uppercase';
export const gap = 'gap-[clamp(8px,1vw,16px)]';

/** `colours` is [dark, light, accent, accent, accent, accent], read by the layouts in components/sections/kit.jsx. */
export function colourVars([dark, light, ...accents], serif) {
  const vars = { '--pd': dark, '--pl': light, '--face': serif ? 'Georgia,serif' : 'Arial,sans-serif', '--weight': serif ? 400 : 600 };
  accents.forEach((accent, i) => { vars[`--c${i + 1}`] = accent; });
  return vars;
}

export function PlatformPage({ route, colours, serif = false, children }) {
  return (
    <SiteFrame route={route}>
      <main className="platform-page bg-(--brand-background) font-[Arial,sans-serif] text-(--brand-text)" style={colours && colourVars(colours, serif)}>{children}</main>
    </SiteFrame>
  );
}

/** One full screen. `id` names the section and must match the id on its heading. */
export function Screen({ id, tone, className = '', children }) {
  return <section className={`${screen} ${tone === 'dark' ? dark : light} ${className}`} aria-labelledby={id}>{children}</section>;
}

/** Fills its positioned parent. */
export function Photo({ name, alt = '', className = '', eager = false }) {
  return <img className={`absolute inset-0 h-full w-full object-cover ${className}`} src={`/images/platforms/${name}.webp`} alt={alt} {...(eager ? { fetchPriority: 'high' } : { loading: 'lazy' })} />;
}

/** A cut-out drawing that scales to fit its positioned parent. */
export function Cutout({ className = '', ...props }) {
  return <Photo {...props} className={`object-contain! ${className}`} />;
}
