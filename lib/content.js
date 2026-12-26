import fs from 'node:fs';
import path from 'node:path';
import siteMap from '../site-map.cjs';

export const { pages } = siteMap;

const read = file => fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), file), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const homeScripts = ['globe', 'recurring', 'broker-tabs', 'platform-gallery', 'academy-market', 'companion-logo'].map(name => `/dist/${name}.js`);

function placeholder(page) {
  return `<main class="page-preview"><div class="page-preview-copy"><p class="page-preview-category">${escape(page.group)}</p><h1>${escape(page.label)}</h1><p>${escape(page.description)}</p><span class="page-preview-status">Page design coming soon</span><a href="/">Back to homepage <span aria-hidden="true">↗</span></a></div><img class="page-preview-image" src="/images/${page.image}" alt="" width="800" height="600" /></main>`;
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
