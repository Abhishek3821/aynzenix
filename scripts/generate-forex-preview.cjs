const fs = require('node:fs');
const path = require('node:path');
const images = path.join(__dirname, '..', 'public', 'images');
let svg = fs.readFileSync(path.join(images, 'platform-overview.svg'), 'utf8');
svg = svg.replace('Aynzenix overview demo platform preview', 'Aynzenix forex brokerage demo workspace')
  .replace('BTC / USD', 'EUR / USD')
  .replace('Bitcoin / US Dollar', 'Euro / US Dollar')
  .replace(/O 67,210\.00\s+H 67,680\.00\s+L 66,980\.00\s+C 67,432\.00/, 'O 1.0831   H 1.0860   L 1.0810   C 1.0842');
for (const [before, after] of Object.entries({ '>68,000<': '>1.0900<', '>67,500<': '>1.0875<', '>67,000<': '>1.0850<', '>66,500<': '>1.0825<', '>66,000<': '>1.0800<', '>67,432<': '>1.0842<' })) svg = svg.replaceAll(before, after);
fs.writeFileSync(path.join(images, 'forex-broker-workspace.svg'), svg);
console.log('Generated Forex Broker EUR/USD workspace.');
