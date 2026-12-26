// Copies the stylesheets and the classic navigation script that pages load by URL.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'public', 'src');

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const file of fs.readdirSync(path.join(root, 'src'))) {
  if (file.endsWith('.css') || file === 'navigation.js') fs.copyFileSync(path.join(root, 'src', file), path.join(output, file));
}
