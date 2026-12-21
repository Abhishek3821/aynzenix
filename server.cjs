const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };

http.createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end(); return; }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  const relative = path.relative(root, file);
  const publicPath = relative.replaceAll('\\', '/');
  const allowed = ['index.html', 'src/input.css', 'src/navigation.js', 'dist/output.css'].includes(publicPath) || /^dist\/[a-zA-Z0-9_-]+\.js$/.test(publicPath) || (publicPath.startsWith('images/') && Object.hasOwn(types, path.extname(file).toLowerCase()));
  if (relative.startsWith('..') || path.isAbsolute(relative) || relative.split(/[\\/]/).some((part) => part.startsWith('.') || part === 'node_modules') || !allowed) {
    response.writeHead(404).end('Not found'); return;
  }
  fs.readFile(file, (error, content) => {
    if (error) { response.writeHead(404).end('Not found'); return; }
    response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    response.end(content);
  });
}).listen(3000, '127.0.0.1', () => console.log('Aynzenix running at http://localhost:3000'));
