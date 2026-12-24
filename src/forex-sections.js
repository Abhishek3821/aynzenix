const tablist = document.querySelector('.fx-explorer-thumbnails');
if (tablist) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panel = document.querySelector('#fx-explorer-panel');
  const preview = document.querySelector('#fx-explorer-preview');
  const title = document.querySelector('#fx-explorer-product-title');
  const description = document.querySelector('#fx-explorer-description');
  const link = document.querySelector('#fx-explorer-link');
  const status = document.querySelector('#fx-explorer-status');
  const mobile = window.matchMedia('(max-width: 767px)');
  const cache = new Map();
  let revision = 0;
  const orientation = () => tablist.setAttribute('aria-orientation', 'horizontal');
  orientation();
  mobile.addEventListener('change', orientation);

  function load(source) {
    if (!cache.has(source)) {
      const promise = new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = resolve;
        image.onerror = reject;
        image.src = source;
      });
      cache.set(source, promise);
      promise.catch(() => cache.delete(source));
    }
    return cache.get(source);
  }
  async function activate(tab, focus = false) {
    const request = ++revision;
    if (focus) tab.focus({ preventScroll: true });
    panel.setAttribute('aria-busy', 'true');
    try {
      const source = `/images/${tab.dataset.preview}`;
      await load(source);
      if (request !== revision) return;
      preview.src = source;
      preview.alt = `${tab.dataset.title}: illustrative demo workspace.`;
      title.textContent = tab.dataset.title;
      description.textContent = tab.dataset.description;
      link.href = tab.dataset.href;
      link.querySelector('span').textContent = `Explore ${tab.dataset.title}`;
      panel.setAttribute('aria-labelledby', tab.id);
      tabs.forEach(item => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panel.setAttribute('aria-busy', 'false');
      status.textContent = `${tab.dataset.title} preview selected.`;
    } catch {
      if (request !== revision) return;
      panel.setAttribute('aria-busy', 'false');
      status.textContent = 'This preview could not load. Please try another preview.';
    }
  }
  tabs.forEach(tab => tab.addEventListener('click', () => activate(tab)));
  tablist.addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    let target;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') target = (index + 1) % tabs.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') target = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = tabs.length - 1;
    else return;
    event.preventDefault();
    activate(tabs[target], true);
  });

}
const suite = document.querySelector('.fx-suite');
if (suite) {
  const products = {
    trader: { name: 'AynX Trader', category: 'THE TRADING EXPERIENCE', title: ['Your markets.', 'A clearer view.'], description: 'Bring charts, watchlists, and trading tools into one considered workspace. Give your traders room to see the bigger picture.', features: ['Interactive chart workspace', 'Organized market watchlists', 'A connected desktop and mobile view'], image: 'forex-broker-workspace.svg', href: '/products/aynx-trader' },
    core: { name: 'AynX Core', category: 'THE BUSINESS PERSPECTIVE', title: ['Your operations.', 'In perspective.'], description: 'Bring account management and brokerage operations together. Explore a workspace that keeps the details and the bigger picture in view.', features: ['A considered account overview', 'Organized brokerage workspaces', 'A connected operational perspective'], image: 'platform-accounts.svg', href: '/products/aynx-core' },
    copy: { name: 'AynX Copy', category: 'THE SHARED PERSPECTIVE', title: ['New ideas.', 'Shared possibilities.'], description: 'Connect people, market perspectives, and trading technology. Explore a product shaped around a more social trading experience.', features: ['A shared market perspective', 'Connected trading workspaces', 'Room for your next idea'], image: 'platform-design.svg', href: '/products/aynx-copy' },
    connect: { name: 'AynX Connect', category: 'THE CONNECTED ECOSYSTEM', title: ['Every connection.', 'More possibility.'], description: 'Bring platforms, tools, and business processes into the same conversation. Consider your integrations as part of one connected ecosystem.', features: ['Integration-led technology', 'A broader ecosystem perspective', 'Connections around your business'], image: 'platform-overview.svg', href: '/products/aynx-connect' },
    pamm: { name: 'PAMM', category: 'THE ALLOCATION PERSPECTIVE', title: ['Allocation.', 'A wider view.'], description: 'Explore percentage allocation management as part of your brokerage setup. Bring the right conversations and technology together from the start.', features: ['A considered management approach', 'Connected account perspectives', 'A setup shaped around your brokerage'], image: 'platform-chart.svg', href: '/products/pamm' },
  };
  const tabs = [...suite.querySelectorAll('[role="tab"]')];
  const panel = suite.querySelector('[role="tabpanel"]');
  const image = suite.querySelector('#fx-suite-image');
  const status = suite.querySelector('#fx-suite-status');
  const cache = new Map();
  let revision = 0;
  function load(source) {
    if (!cache.has(source)) {
      const promise = new Promise((resolve, reject) => {
        const preview = new Image();
        preview.onload = resolve;
        preview.onerror = reject;
        preview.src = source;
      });
      cache.set(source, promise);
      promise.catch(() => cache.delete(source));
    }
    return cache.get(source);
  }
  async function select(tab, focus = false) {
    const request = ++revision;
    if (focus) tab.focus({ preventScroll: true });
    panel.setAttribute('aria-busy', 'true');
    const product = products[tab.dataset.suite];
    try {
      const source = `/images/${product.image}`;
      await load(source);
      if (request !== revision) return;
      image.src = source;
      image.alt = `${product.name}: illustrative demo workspace.`;
      suite.querySelector('#fx-suite-category').textContent = product.category;
      const title = suite.querySelector('#fx-suite-title');
      title.replaceChildren(document.createTextNode(product.title[0]), document.createElement('br'), document.createTextNode(product.title[1]));
      suite.querySelector('#fx-suite-description').textContent = product.description;
      suite.querySelector('#fx-suite-features').replaceChildren(...product.features.map(text => {
        const item = document.createElement('li'); item.textContent = text; return item;
      }));
      const link = suite.querySelector('#fx-suite-link');
      link.href = product.href;
      link.querySelector('span').textContent = `Discover ${product.name}`;
      suite.querySelector('#fx-suite-preview-name').textContent = product.name;
      suite.querySelector('#fx-suite-count').textContent = `${String(tabs.indexOf(tab) + 1).padStart(2, '0')} / 05`;
      tabs.forEach(item => { item.setAttribute('aria-selected', String(item === tab)); item.tabIndex = item === tab ? 0 : -1; });
      panel.setAttribute('aria-labelledby', tab.id);
      panel.setAttribute('aria-busy', 'false');
      status.textContent = `${product.name} selected.`;
    } catch {
      if (request !== revision) return;
      panel.setAttribute('aria-busy', 'false');
      status.textContent = 'Unable to load this preview. Please try another product.';
    }
  }
  tabs.forEach(tab => tab.addEventListener('click', () => select(tab)));
  suite.querySelector('[role="tablist"]').addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    let next;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault(); select(tabs[next], true);
  });
}

