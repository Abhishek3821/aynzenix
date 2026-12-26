import fs from 'node:fs';
import path from 'node:path';
import siteMap from '../site-map.cjs';

export const { pages } = siteMap;

const read = file => fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), file), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const homeScripts = ['globe', 'recurring', 'broker-tabs', 'platform-gallery', 'academy-market', 'companion-logo'].map(name => `/dist/${name}.js`);

function placeholder(page) {
  return `<main class="grid min-h-[calc(100svh-64px)] grid-cols-[1.1fr_1fr] items-center gap-[clamp(30px,6vw,100px)] px-[max(28px,calc((100vw-1350px)/2))] py-20 [background:radial-gradient(ellipse_at_90%_15%,#7543d626,transparent_65%),var(--brand-background)] max-md:grid-cols-1 max-md:gap-10 max-md:px-6 max-md:py-[55px]">
<div><p class="text-[11px] tracking-[3px] text-(--brand-violet)">${escape(page.group)}</p><h1 class="mt-[18px] mb-[22px] text-[clamp(40px,5vw,76px)] leading-[1.05] font-semibold tracking-[-.045em]">${escape(page.label)}</h1><p class="max-w-[450px] text-[17px] leading-[1.7] text-(--brand-muted-dark)">${escape(page.description)}</p><span class="mt-8 block text-[12px] text-(--brand-muted-dark)">Page design coming soon</span><a class="mt-5 inline-flex items-center gap-[35px] rounded-lg border border-[#ffffff25] px-5 py-[15px] text-[13px]" href="/">Back to homepage <span aria-hidden="true">↗</span></a></div>
<img class="aspect-[1.2] max-h-[470px] w-full rounded-[20px] border border-[#ffffff12] object-cover max-md:aspect-[1.5] max-md:max-h-[300px]" src="/images/${page.image}" alt="" width="800" height="600" /></main>`;
}

/** Main markup, styles and scripts for one route. `route` is "/" or a route from site-map.cjs. */
export function getPage(route) {
  if (route === '/') {
    return { title: 'Aynzenix', styles: [], scripts: homeScripts, html: read('content/home.html') };
  }

  const page = pages.find(entry => entry.route === route);
  if (!page) return null;
  const fragment = path.join(/*turbopackIgnore: true*/ process.cwd(), 'pages', `${route.slice(1)}.html`);
  const content = fs.existsSync(fragment) ? fs.readFileSync(fragment, 'utf8') : placeholder(page);

  return {
    title: `${page.label} | Aynzenix`,
    styles: page.styles || [],
    scripts: page.scripts || [],
    html: content,
  };
}
