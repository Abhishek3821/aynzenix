const tablist = document.querySelector('.fx-explorer-thumbnails');
if (tablist) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panel = document.querySelector('#fx-explorer-panel');
  const preview = document.querySelector('#fx-explorer-preview');
  const title = document.querySelector('#fx-explorer-product-title');
  const description = document.querySelector('#fx-explorer-description');
  const link = document.querySelector('#fx-explorer-link');
  const view = document.querySelector('#fx-explorer-view');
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
      view.hidden = tab.dataset.title !== 'AynX Trader';
      description.textContent = tab.dataset.description;
      link.href = tab.dataset.href;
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
  // Only the trading platform has its own copy. The other tabs show the product name and its role.
  const products = {
    trader: { name: 'AynX Trader', category: 'WHAT YOUR CLIENTS SEE', title: 'White label forex broker platform.', description: 'Offer charts, watchlists and order tools under your brand, with access on desktop, web and mobile.', features: ['Your name, logo and colours', 'Forex and other asset classes', 'One login across devices'], link: 'See the trading platform', image: 'forex-broker-workspace.svg', href: '/products/aynx-trader' },
    core: { name: 'AynX Core', title: 'Teams manage', image: 'platform-accounts.svg', href: '/products/aynx-core' },
    copy: { name: 'AynX Copy', title: 'Clients follow', image: 'platform-design.svg', href: '/products/aynx-copy' },
    connect: { name: 'AynX Connect', title: 'Systems talk', image: 'platform-overview.svg', href: '/products/aynx-connect' },
    pamm: { name: 'PAMM', title: 'Funds allocate', image: 'platform-chart.svg', href: '/products/pamm' },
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
      suite.querySelector('#fx-suite-category').textContent = product.category ?? '';
      suite.querySelector('#fx-suite-title').textContent = product.title;
      suite.querySelector('#fx-suite-description').textContent = product.description ?? '';
      suite.querySelector('#fx-suite-features').replaceChildren(...(product.features ?? []).map(text => {
        const item = document.createElement('li'); item.textContent = text; return item;
      }));
      const link = suite.querySelector('#fx-suite-link');
      link.href = product.href;
      link.querySelector('span').textContent = product.link ?? product.name;
      suite.querySelector('#fx-suite-preview-name').textContent = product.name;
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

