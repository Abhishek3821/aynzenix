const fs = require('node:fs');
const path = require('node:path');
const { groups } = require('../site-map.cjs');
const root = path.resolve(__dirname, '..');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const introductions = {
  turnkey: ['Your vision.<br />Ready to launch.', 'Explore technology solutions for your next brokerage or exchange.'],
  products: ['One ecosystem.<br />More possibilities.', 'Discover the building blocks of a connected trading business.'],
  platforms: ['Your markets.<br />Your workspace.', 'Find a trading platform that fits your business and your traders.'],
  services: ['Expertise for<br />your next move.', 'Explore platform support, integrations, and technology services.'],
  company: ['The people.<br />The possibilities.', 'Get to know Aynzenix, our ideas, and the ways we can grow together.'],
};
const card = (group, entry) => `<a class="mega-card" href="/${group.slug}/${entry.slug}"><div class="mega-link-copy"><h3>${escape(entry.label)}</h3><p>${escape(entry.description)}</p></div></a>`;
const desktop = groups.map(group => `<details class="nav-dropdown mega-menu"><summary class="nav-link nav-chevron">${group.label}</summary><div class="mega-panel" aria-label="${group.label} options"><div class="mega-content"><div class="mega-introduction"><span class="mega-category">EXPLORE ${group.label}</span><h2>${introductions[group.slug][0]}</h2><p>${introductions[group.slug][1]}</p><a href="/contact">Let's talk</a></div><div class="mega-grid">${group.items.map(entry => card(group, entry)).join('\n')}</div></div></div></details>`).join('\n');
const mobile = groups.map(group => `<details class="nav-dropdown mobile-menu-group"><summary class="mobile-link nav-chevron">${group.label}</summary><div class="mobile-submenu">${group.items.map(entry => `<a href="/${group.slug}/${entry.slug}"><span>${escape(entry.label)}<small>${escape(entry.description)}</small></span></a>`).join('\n')}</div></details>`).join('\n');
const file = path.join(root, 'index.html');
let html = fs.readFileSync(file, 'utf8');
html = html.replace(/<nav aria-label="Main navigation"[\s\S]*?<\/nav>/, `<nav aria-label="Main navigation" class="desktop-navigation">${desktop}<a class="nav-link nav-contact" href="/contact">CONTACT US</a></nav>`);
html = html.replace(/<nav id="mobile-navigation"[\s\S]*?<\/nav>/, `<nav id="mobile-navigation" aria-label="Mobile navigation" class="hidden">${mobile}<a class="mobile-link" href="/documentation">PRODUCTS DOCUMENTATION</a><a class="mobile-link" href="/contact">CONTACT US</a></nav>`);
// Absolute asset paths and home anchors work from every nested page.
html = html.replaceAll('src="./', 'src="/').replaceAll('href="./', 'href="/');
if (!html.includes('class="navigation-backdrop"')) html = html.replace('</header>', '</header>\n    <div class="navigation-backdrop" hidden aria-hidden="true"></div>');
fs.writeFileSync(file, html);
console.log('Navigation updated: 5 groups, 26 dropdown pages + Contact Us and Documentation.');
