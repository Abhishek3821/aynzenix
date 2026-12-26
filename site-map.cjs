// Navigation labels and URLs live here. Page designs can be added independently.
const item = (label, slug, description, image) => ({ label, slug, description, image });
const groups = [
  { label: 'TURNKEY', slug: 'turnkey', items: [
    item('Forex Broker', 'forex-broker', 'Reliable forex brokerage technology solutions.', 'vortex-terminal.jpg'),
    item('Crypto Exchange', 'crypto-exchange', 'Secure crypto exchange platform development.', 'vortex-assets.jpg'),
    item('Crypto Broker', 'crypto-broker', 'Custom crypto brokerage services tailored for you.', 'vortex-markets.jpg'),
    item('Liquidity Provider', 'liquidity-provider', 'High-performance liquidity solutions for trading.', 'vortex-institutional.jpg'),
  ] },
  { label: 'PRODUCTS', slug: 'products', items: [
    item('AynX Trader', 'aynx-trader', 'Advanced multi-asset trading platform.', 'platform-overview.svg'),
    item('AynX Core', 'aynx-core', 'Comprehensive brokerage management system.', 'vortex-assets.jpg'),
    item('AynX Copy', 'aynx-copy', 'Copy trading platform for social traders.', 'vortex-terminal.jpg'),
    item('AynX Connect', 'aynx-connect', 'Robust API integration solutions.', 'platform-design.svg'),
    item('PAMM', 'pamm', 'Percentage Allocation Management Module for brokers.', 'vortex-analytics.jpg'),
    item('MAM', 'mam', 'Multi-Account Manager for advanced fund management.', 'platform-accounts.svg'),
  ] },
  { label: 'PLATFORMS', slug: 'platforms', items: [
    item('AynX Market', 'aynx-market', 'Innovative trading and market analysis platform.', 'vortex-markets.jpg'),
    item('VertexFX', 'vertexfx', 'Powerful, flexible trading software solution.', 'vortex-analytics.jpg'),
    item('Sirix', 'sirix', 'Cutting-edge social trading platform.', 'platform-design.svg'),
    item('Ark Trading', 'ark-trading', 'Enterprise-grade trading platform.', 'platform-chart.svg'),
    item('MT5', 'mt5', 'MetaTrader 5 multi-asset platform.', 'vortex-terminal.jpg'),
    item('cTrader', 'ctrader', 'ECN trading platform with advanced features.', 'vortex-assets.jpg'),
    item('nTrader', 'ntrader', 'Professional trading platform with high performance.', 'platform-overview.svg'),
  ] },
  { label: 'SERVICES', slug: 'services', items: [
    item('AynX Market Service', 'aynx-market-service', 'Support and solutions for AynX Market platform.', 'vortex-markets.jpg'),
    item('MT5 Service', 'mt5-service', 'Comprehensive MT5 platform services.', 'platform-mobile.svg'),
    item('cTrader Service', 'ctrader-service', 'Specialized services for cTrader users.', 'vortex-assets.jpg'),
    item('OneZero Service', 'onezero-service', 'OneZero liquidity and tech services.', 'platform-chart.svg'),
    item('PrimeXM X-Core Service', 'primexm-x-core-service', 'PrimeXM X-Core and tech services.', 'vortex-analytics.jpg'),
  ] },
  { label: 'COMPANY', slug: 'company', items: [
    item('About Us', 'about-us', 'Learn more about our mission and values.', 'financial-workspace.jpg'),
    item('Careers', 'careers', 'Join our growing team.', 'learning-workspace.jpg'),
    item('Blogs', 'blogs', 'Get valuable insights and information.', 'project-team.jpg'),
    item('Partnership', 'partnership', 'Explore opportunities to grow together.', 'project-team.jpg'),
  ] },
];
const pages = groups.flatMap(group => group.items.map(entry => ({ ...entry, group: group.label, route: `/${group.slug}/${entry.slug}` })));
pages.push({ label: 'Contact Us', group: 'CONNECT', route: '/contact', description: 'Connect with the Aynzenix team.', image: 'project-team.jpg' });
pages.push({ label: 'Products Documentation', group: 'RESOURCES', route: '/documentation', description: 'Explore guides and documentation for the Aynzenix ecosystem.', image: 'platform-overview.svg' });
pages.find(page => page.route === '/turnkey/forex-broker').styles = ['/src/forex-broker.css'];
pages.find(page => page.route === '/turnkey/forex-broker').scripts = ['/dist/forex-sections.js'];
for (const hero of require('./hero-collection.cjs')) {
  const page = pages.find(page => page.route === hero.route);
  page.styles = ['/src/hero-collection.css'];
  page.heroReference = hero.reference;
  if (hero.interactive) page.scripts = ['/dist/hero-collection.js'];
}
pages.find(page => page.route === '/turnkey/crypto-broker').styles.push('/src/crypto-broker.css');
pages.find(page => page.route === '/turnkey/crypto-broker').scripts = ['/dist/crypto-globe.js'];
pages.find(page => page.route === '/products/aynx-copy').styles.push('/src/aynx-copy.css');
pages.find(page => page.route === '/products/pamm').styles.push('/src/pamm.css');
pages.find(page => page.route === '/products/aynx-copy').scripts = ['/dist/aynx-copy.js'];
// AynX Core is a React page styled with Tailwind only.
pages.find(page => page.route === '/products/aynx-core').styles = [];

module.exports = { groups, pages };
