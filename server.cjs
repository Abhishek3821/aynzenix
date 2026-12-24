const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { pages } = require('./site-map.cjs');

const root = __dirname;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };

const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function renderPage(page) {
  const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const pageStyles = (page.styles || []).map(style => `<link rel="stylesheet" href="${escape(style)}" />`).join('');
  const head = home.match(/<head>[\s\S]*?<\/head>/)[0].replace('<title>Aynzenix</title>', `<title>${escape(page.label)} | Aynzenix</title>`).replace('</head>', `${pageStyles}</head>`);
  const header = home.match(/<header\b[\s\S]*?<\/header>/)[0].replaceAll(`href="${page.route}"`, `href="${page.route}" aria-current="page"`);
  const footer = home.match(/<footer class="photo-footer"[\s\S]*?<\/footer>/)?.[0] || '';
  const fragment = path.join(root, 'pages', page.route.slice(1) + '.html');
  const content = fs.existsSync(fragment) ? fs.readFileSync(fragment, 'utf8') : `<main class="page-preview"><div class="page-preview-copy"><p class="page-preview-category">${escape(page.group)}</p><h1>${escape(page.label)}</h1><p>${escape(page.description)}</p><span class="page-preview-status">Page design coming soon</span><a href="/">Back to homepage <span aria-hidden="true">↗</span></a></div><img class="page-preview-image" src="/images/${page.image}" alt="" width="800" height="600" /></main>`;
  const pageScripts = (page.scripts || []).map(script => `<script type="module" src="${escape(script)}"></script>`).join('');
  return `<!doctype html><html lang="en">${head}<body class="min-h-screen bg-[#080a0b] font-sans text-white">${header}<div class="navigation-backdrop" hidden aria-hidden="true"></div>${content}${footer.replaceAll('href="#', 'href="/#')}<script src="/src/navigation.js"></script>${pageScripts}</body></html>`;
}

function createServer() { return http.createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end(); return; }
  const route = pathname.replace(/\/+$/, '') || '/';
  const page = pages.find(entry => entry.route === route);
  if (page) {
    try {
      const html = renderPage(page);
      response.writeHead(200, { 'Content-Type': types['.html'], 'Cache-Control': 'no-store' });
      response.end(request.method === 'HEAD' ? undefined : html);
    } catch (error) {
      console.error('Unable to render page:', error.message);
      response.writeHead(500).end('Unable to load page');
    }
    return;
  }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  const relative = path.relative(root, file);
  const publicPath = relative.replaceAll('\\', '/');
  const pageStyle = path.extname(file) === '.css' && pages.some(page => page.styles?.includes('/' + publicPath));
  const allowed = pageStyle || ['index.html', 'src/input.css', 'src/brand-theme.css', 'src/navigation.js', 'dist/output.css'].includes(publicPath) || /^dist\/[a-zA-Z0-9_-]+\.js$/.test(publicPath) || (publicPath.startsWith('images/') && Object.hasOwn(types, path.extname(file).toLowerCase()));
  if (relative.startsWith('..') || path.isAbsolute(relative) || relative.split(/[\\/]/).some((part) => part.startsWith('.') || part === 'node_modules') || !allowed) {
    response.writeHead(404).end('Not found'); return;
  }
  fs.readFile(file, (error, content) => {
    if (error) { response.writeHead(404).end('Not found'); return; }
    response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    response.end(content);
  });
}); }

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, '127.0.0.1', () => console.log(`Aynzenix running at http://localhost:${port}`));
}
module.exports = { createServer, renderPage };
