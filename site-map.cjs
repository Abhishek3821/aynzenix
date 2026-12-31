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
    item('AynX Trader', 'aynx-trader', 'Powerful terminal spanning several asset classes.', 'platform-overview.svg'),
    item('AynX Core', 'aynx-core', 'Complete back office for brokerages.', 'vortex-assets.jpg'),
    item('AynX Copy', 'aynx-copy', 'Strategy mirroring for community traders.', 'vortex-terminal.jpg'),
    item('AynX Connect', 'aynx-connect', 'Sturdy APIs linking your systems.', 'platform-design.svg'),
    item('PAMM', 'pamm', 'Proportional fund allocation tools for firms.', 'vortex-analytics.jpg'),
    item('MAM', 'mam', 'Manage numerous client accounts from one master.', 'platform-accounts.svg'),
  ] },
  { label: 'PLATFORMS', slug: 'platforms', items: [
    item('AynX Market', 'aynx-market', 'Fresh environment for dealing and research.', 'vortex-markets.jpg'),
    item('VertexFX', 'vertexfx', 'Adaptable software with strong capabilities.', 'vortex-analytics.jpg'),
    item('Sirix', 'sirix', 'Modern community-driven dealing interface.', 'platform-design.svg'),
    item('Ark Trading', 'ark-trading', 'Scalable system for large operations.', 'platform-chart.svg'),
    item('MT5', 'mt5', 'MetaTrader 5 for diverse instruments.', 'vortex-terminal.jpg'),
    item('cTrader', 'ctrader', 'Feature-rich ECN environment.', 'vortex-assets.jpg'),
    item('nTrader', 'ntrader', 'Speedy terminal for serious users.', 'platform-overview.svg'),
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

module.exports = { groups, pages };
