// Runs the Next.js dev server together with the Tailwind watcher.
const { spawn } = require('node:child_process');
const path = require('node:path');
const bin = (name, file) => path.join(path.dirname(require.resolve(`${name}/package.json`)), file);
const run = args => spawn(process.execPath, args, { stdio: 'inherit' });

const children = [
  run([bin('next', 'dist/bin/next'), 'dev']),
  run([bin('@tailwindcss/cli', 'dist/index.mjs'), '-i', './src/input.css', '-o', './public/dist/output.css', '--watch=always']),
];
const stop = () => { children.forEach(child => child.kill()); process.exit(); };
children.forEach(child => child.on('exit', stop));
process.on('SIGINT', stop);
