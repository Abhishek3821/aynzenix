const fs = require('node:fs');
const path = require('node:path');
const output = path.resolve(__dirname, '../public/images');
const colors = { ink: '#edf3fb', muted: '#8294aa', green: '#20bba8', red: '#dc7d9e', line: '#2b384a', purple: '#9c80e5' };
const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const rect = (x, y, width, height, fill, radius = 0, stroke = 'none') => `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
const text = (x, y, value, size = 12, fill = colors.ink, weight = 400, anchor = 'start') => `<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(value)}</text>`;
const line = (x1, y1, x2, y2, stroke = colors.line, width = 1, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
const circle = (x, y, radius, fill, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" stroke="${stroke}"/>`;
const chip = (x, y, width, label, fill = '#29374a', color = colors.ink) => rect(x, y, width, 28, fill, 7) + text(x + width / 2, y + 18, label, 10, color, 600, 'middle');

function chart(x, y, width, height, count = 72, variant = 0) {
  let result = '';
  for (let i = 0; i < 5; i++) result += line(x, y + i * height / 4, x + width, y + i * height / 4, '#263243');
  for (let i = 0; i < 8; i++) result += line(x + i * width / 7, y, x + i * width / 7, y + height, '#263243');
  const values = Array.from({ length: count }, (_, i) => 52 + i * .18 + Math.sin(i * .19 + variant) * 14 + Math.sin(i * .73) * 4 + Math.cos(i * 1.51) * 2);
  const low = Math.min(...values) - 7, high = Math.max(...values) + 7;
  const toY = (v) => y + height - (v - low) / (high - low) * height;
  const spacing = width / count;
  values.forEach((close, i) => {
    const open = i ? values[i - 1] : close - 3;
    const cx = x + (i + .5) * spacing;
    const color = close >= open ? colors.green : colors.red;
    result += line(cx, toY(Math.max(open, close) + 1.6), cx, toY(Math.min(open, close) - 1.6), color, 1.2);
    result += rect(cx - spacing * .28, Math.min(toY(open), toY(close)), spacing * .56, Math.max(Math.abs(toY(close) - toY(open)), 2), color, .7);
    result += rect(cx - spacing * .28, y + height + 16, spacing * .56, 5 + Math.abs(Math.sin(i * .8)) * 29, `${color}55`, .5);
  });
  return result;
}

function shell(mode) {
  let svg = rect(0, 0, 1280, 660, '#142030', 16) + rect(1, 1, 1278, 54, '#1d2a3a', 15);
  svg += '<path d="m23 37 13-22 13 22H23Zm11-7h6l-3-5Z" fill="#b29af1"/>' + text(61, 35, 'AYNZENIX', 19, '#f5f5ff', 700);
  svg += text(630, 25, 'ACCOUNT', 8, colors.muted) + text(630, 42, 'Practice 001', 11);
  svg += text(775, 25, 'CURRENCY', 8, colors.muted) + text(775, 42, 'USD', 11);
  svg += text(880, 25, 'ENVIRONMENT', 8, colors.muted) + text(880, 42, 'Demo', 11, colors.green);
  svg += chip(1167, 15, 51, 'EN') + circle(1244, 28, 9, 'none', '#97a4b5');
  svg += rect(0, 55, 54, 570, '#1b2839');
  for (let i = 0; i < 10; i++) svg += rect(19, 79 + i * 46, 16, 16, i === 0 ? '#a48add' : 'none', 4, i === 0 ? '#a48add' : '#697c94');
  svg += rect(54, 55, 289, 570, '#192637') + line(343, 55, 343, 625, '#2e3b4e');
  svg += text(75, 83, 'MARKETS', 11, '#d7dfeb', 600) + rect(73, 97, 250, 31, '#111e2e', 6) + text(88, 117, '⌕  Search instruments', 11, '#7e8fa5');
  svg += text(76, 154, 'Instrument', 9, colors.muted) + text(242, 154, 'Last', 9, colors.muted, 400, 'end') + text(321, 154, 'Change', 9, colors.muted, 400, 'end');
  const instruments = [['EURUSD','1.0842','+0.24%'],['GBPUSD','1.2648','+0.18%'],['BTCUSD','67,432.00','+1.82%'],['ETHUSD','3,421.80','−0.64%'],['USDJPY','151.42','+0.16%'],['XAUUSD','2,318.40','+0.37%'],['AAPL','189.24','−0.28%'],['NVDA','924.82','+0.72%'],['NAS100','18,246.00','−0.32%'],['SPX500','5,218.60','+0.23%'],['US30','39,284.00','+0.11%']];
  instruments.forEach(([symbol, price, change], i) => {
    const y = 181 + i * 37;
    if (i === 2) svg += rect(63, y - 18, 270, 34, '#27364b', 4);
    svg += circle(81, y - 3, 8, ['#8fa6dc','#c1a2f1','#69c9d0'][i % 3]) + text(97, y, symbol, 10, '#dce5f2', 600) + text(242, y, price, 9, '#cbd6e5', 400, 'end') + text(321, y, change, 9, change.startsWith('−') ? colors.red : colors.green, 400, 'end');
  });
  svg += rect(357, 67, 906, 553, '#111a26', 9, '#344157');
  svg += text(378, 94, 'BTC / USD', 15, '#e9eef7', 600) + chip(487, 74, 40, '1H') + chip(534, 74, 64, 'Chart');
  svg += text(1016, 94, 'WORKSPACE', 9, colors.muted) + circle(1121, 89, 3, colors.green) + text(1131, 94, 'Demo mode', 10, colors.muted);
  svg += line(369, 110, 1251, 110) + text(382, 134, 'Bitcoin / US Dollar · Illustrative chart', 11, '#b7c4d4') + text(382, 153, 'O 67,210.00   H 67,680.00   L 66,980.00   C 67,432.00', 9, colors.green);
  svg += chart(387, 178, 814, 330, 72, mode === 'design' ? 1 : 0);
  ['68,000','67,500','67,000','66,500','66,000'].forEach((label, i) => { svg += text(1213, 182 + i * 82, label, 9, '#8495aa'); });
  svg += line(387, 342, 1200, 342, '#58bca4', 1, '3 5') + rect(1202, 333, 58, 17, '#348570', 3) + text(1231, 345, '67,432', 8, '#fff', 500, 'middle');
  ['09:00','10:00','11:00','12:00','13:00','14:00'].forEach((label, i) => { svg += text(400 + i * 154, 577, label, 9, '#7e8fa5'); });
  svg += text(384, 605, 'Positions', 10, '#c2b1e8', 600) + text(477, 605, 'Orders', 10, colors.muted) + text(550, 605, 'History', 10, colors.muted);
  svg += line(370, 585, 1250, 585);
  svg += rect(0, 625, 1280, 35, '#1b2939') + text(74, 646, 'Balance  10,000.00 USD', 9, '#a8b7ca') + text(315, 646, 'Open P/L  0.00', 9, '#a8b7ca') + text(505, 646, 'Available margin  10,000.00', 9, '#a8b7ca') + text(1252, 646, 'ILLUSTRATIVE DEMO WORKSPACE', 8, '#7e8ca2', 400, 'end');
  return svg;
}

function panel(x, y, w, h, title, subtitle) {
  return `<g filter="url(#shadow)">${rect(x, y, w, h, '#202d40', 17, '#485771')}</g>` + text(x + 28, y + 43, title, 23, '#f3f5ff', 600) + text(x + 28, y + 69, subtitle, 11, '#91a1b8');
}
function accountRow(y, title, currency, balance, selected) {
  return rect(465, y, 550, 74, selected ? '#342e50' : '#182538', 10, selected ? '#ac8ef1' : '#37475d') + circle(494, y + 35, 13, selected ? '#a68bdf' : '#3c506d') + text(520, y + 29, title, 13, '#e9edf7', 600) + text(520, y + 50, currency, 10, '#93a3b8') + text(988, y + 32, balance, 17, '#e2e9f4', 500, 'end') + text(988, y + 52, selected ? 'Selected' : 'Demo workspace', 9, selected ? '#bda7ef' : '#8797ac', 400, 'end');
}

const previews = {};
previews.overview = shell('overview');
previews.design = shell('design') + rect(365, 65, 900, 49, 'none', 9, '#b99ce9') + panel(805, 355, 407, 205, 'Your workspace, your way.', 'A focused layout for charts, markets, and tools.') + chip(831, 448, 102, 'Watchlists', '#3b3158', '#d7c2ff') + chip(945, 448, 108, 'Chart tools', '#2d4353', '#9ce4d7') + chip(1065, 448, 116, 'Positions', '#3d3949') + text(833, 515, 'Everything in view. Room to focus.', 13, '#b9c3d3');
previews.accounts = shell('accounts') + rect(349, 57, 925, 566, '#060b1488', 9) + panel(435, 124, 610, 411, 'Your accounts', 'Manage practice workspaces from one clear view.') + accountRow(218, 'Main workspace', 'USD · Practice account', '10,000.00', true) + accountRow(305, 'Euro workspace', 'EUR · Practice account', '10,000.00', false) + accountRow(392, 'Strategy workspace', 'USD · Practice account', '5,000.00', false) + text(467, 509, 'Account balances shown are illustrative.', 10, '#8f9fb7');
previews.chart = shell('chart') + line(388, 302, 1200, 302, '#6adbc0', 1.5, '7 5') + chip(404, 274, 133, 'Entry level · Demo', '#24463e', '#a0f0db') + panel(939, 146, 290, 395, 'Order planner', 'EUR / USD · Demo preview') + chip(963, 236, 112, 'SELL', '#67383e', '#ffc2c9') + chip(1087, 236, 112, 'BUY', '#28594f', '#b9f2e1') + text(964, 292, 'VOLUME', 9, '#91a1b8') + rect(963, 305, 236, 39, '#132034', 7, '#3d4e66') + text(982, 330, '0.10', 14) + text(964, 369, 'STOP LOSS', 9, '#91a1b8') + chip(963, 381, 112, '1.0790', '#18283b') + text(1090, 369, 'TAKE PROFIT', 9, '#91a1b8') + chip(1087, 381, 112, '1.0940', '#18283b') + rect(963, 454, 236, 42, '#8e70cf', 8) + text(1081, 481, 'Preview order', 13, '#fff', 600, 'middle') + text(1080, 520, 'Visual demo · No orders are placed', 9, '#9ca9be', 400, 'middle');
previews.alerts = shell('alerts') + line(388, 253, 1200, 253, '#b69ae7', 1.5, '8 6') + line(388, 429, 1200, 429, '#e8a875', 1.5, '8 6') + chip(404, 227, 155, 'PRICE ALERT · 1.0900', '#3d3152', '#d7baff') + chip(404, 403, 155, 'PRICE ALERT · 1.0750', '#4b3e34', '#efc29c') + panel(795, 135, 423, 329, 'Smart alerts', 'Keep the levels that matter in view.') + rect(821, 229, 371, 82, '#182538', 9, '#3f4b65') + circle(846, 268, 13, '#53406f') + text(872, 261, 'EUR / USD', 13, '#e7e7f7', 600) + text(872, 284, 'Price above 1.0900', 11, '#99a9be') + chip(1128, 251, 48, 'SET', '#2e514b', '#a4ead5') + rect(821, 324, 371, 82, '#182538', 9, '#3f4b65') + circle(846, 363, 13, '#6d503f') + text(872, 356, 'EUR / USD', 13, '#e7e7f7', 600) + text(872, 379, 'Price below 1.0750', 11, '#99a9be') + chip(1128, 346, 48, 'SET', '#2e514b', '#a4ead5') + text(824, 439, 'Demo notifications · Illustrative thresholds', 10, '#8c9db6');

function phone(x, y, scale, symbol, variant) {
  let result = `<g transform="translate(${x} ${y}) scale(${scale})" filter="url(#shadow)">` + rect(0, 0, 270, 492, '#0a111c', 33, '#65778f') + rect(10, 10, 250, 472, '#172437', 26) + rect(87, 15, 96, 17, '#080d16', 9);
  result += text(25, 62, 'AYNZENIX', 13, '#e7e6f9', 700) + circle(236, 57, 9, '#8e76c4') + text(25, 99, symbol, 16, '#f4f5fc', 600) + text(25, 121, 'Illustrative market chart', 9, '#7f92aa');
  result += chart(24, 142, 222, 140, 27, variant) + text(25, 352, 'YOUR WATCHLIST', 9, '#a9a0c5', 600);
  ['EURUSD', 'BTCUSD', 'NAS100'].forEach((label, index) => { result += line(24, 366 + index * 29, 246, 366 + index * 29) + text(27, 386 + index * 29, label, 10, '#b9c8da') + text(242, 386 + index * 29, ['+0.24%', '+1.82%', '−0.32%'][index], 10, index === 2 ? colors.red : colors.green, 400, 'end'); });
  result += rect(90, 466, 90, 4, '#9aa9bd', 2) + '</g>';
  return result;
}
previews.mobile = rect(0, 0, 1280, 660, '#142030', 17) + rect(0, 0, 1280, 660, 'url(#mobile-glow)', 17) + text(67, 100, 'AYNZENIX', 18, '#d9c9fa', 700) + text(67, 226, 'Your workspace.', 35, '#f0f1fa', 600) + text(67, 269, 'Anywhere.', 35, '#c6aaf2', 600) + text(69, 318, 'Charts. Markets. Perspective.', 15, '#9aacc2') + chip(68, 350, 174, 'DESIGNED FOR MOBILE', '#302b46', '#cebef0') + phone(548, 72, 1.04, 'EUR / USD', 0) + phone(872, 133, .91, 'BTC / USD', 2) + text(1247, 633, 'ILLUSTRATIVE DEMO WORKSPACE', 9, '#8498b2', 400, 'end');

const lightPalette = {
  '#142030': '#f1f4f8', '#1d2a3a': '#f8fafc', '#1b2839': '#ffffff', '#192637': '#ffffff', '#111e2e': '#f5f7fa', '#27364b': '#eaf2ff', '#111a26': '#ffffff', '#344157': '#dce4ee', '#263243': '#e8edf3', '#1b2939': '#f1f5f9', '#29374a': '#e9eef6',
  '#edf3fb': '#263341', '#f3f5ff': '#202b3b', '#f4f5fc': '#192536', '#f5f5ff': '#273549', '#e9eef7': '#243447', '#d7dfeb': '#445468', '#dce5f2': '#34465a', '#cbd6e5': '#546879', '#b7c4d4': '#5b6d80', '#c2b1e8': '#8468bf', '#a8b7ca': '#617287', '#e9edf7': '#263b50', '#e2e9f4': '#20364b', '#e7e7f7': '#29374a', '#dce5f2': '#34465a', '#e7e6f9': '#37425a', '#f0f1fa': '#27364c', '#d9c9fa': '#776095', '#c6aaf2': '#805ab5',
  '#202d40': '#ffffff', '#485771': '#c4d0e0', '#182538': '#f7f9fc', '#342e50': '#f0eafc', '#37475d': '#dce4ee', '#3f4b65': '#dce4ee', '#3d4e66': '#d3dce8', '#132034': '#eef3fa', '#18283b': '#edf2f8', '#172437': '#ffffff', '#060b14': '#e7edf5', '#302b46': '#eee8f7', '#cebef0': '#7e639f', '#3b3158': '#ece5f8', '#d7c2ff': '#7856a8', '#2d4353': '#e0f3ed', '#9ce4d7': '#347b69', '#3d3949': '#eef0f6', '#b9c3d3': '#586d85', '#cbd6e5': '#546879',
};
for (const [name, content] of Object.entries(previews)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="660" viewBox="0 0 1280 660" role="img"><title>Aynzenix ${esc(name)} demo platform preview</title><defs><filter id="shadow" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="13" stdDeviation="16" flood-color="#02060e" flood-opacity=".55"/></filter><radialGradient id="mobile-glow"><stop stop-color="#62419a" stop-opacity=".24"/><stop offset="1" stop-color="#132034" stop-opacity="0"/></radialGradient></defs>${content}</svg>`;
  fs.writeFileSync(path.join(output, `platform-${name}.svg`), svg);
  const lightSvg = svg.replace(/#[0-9a-f]{6}(?:[0-9a-f]{2})?\b/gi, (color) => (lightPalette[color.slice(0, 7).toLowerCase()] || color.slice(0, 7)) + color.slice(7));
  fs.writeFileSync(path.join(output, `showcase-${name}.svg`), lightSvg);
}
console.log(`Generated ${Object.keys(previews).length} dark and ${Object.keys(previews).length} light platform previews.`);
