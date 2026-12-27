const fs = require('fs');
const { spawn } = require('child_process');
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=9346', '--user-data-dir=' + require('path').join(process.cwd(), '.contact-browser'), 'about:blank'], { windowsHide: true, stdio: 'ignore' });
(async () => {
  let ws;
  try {
    let tabs;
    for (let i = 0; i < 40; i++) {
      try { tabs = await (await fetch('http://127.0.0.1:9346/json')).json(); break; } catch { await new Promise(r => setTimeout(r, 200)); }
    }
    ws = new WebSocket(tabs[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);
    let id = 0;
    const pending = new Map();
    ws.onmessage = event => { const message = JSON.parse(event.data); if (message.id) { pending.get(message.id)?.(message); pending.delete(message.id); } };
    const send = (method, params = {}) => new Promise(resolve => { const key = ++id; pending.set(key, resolve); ws.send(JSON.stringify({ id: key, method, params })); });
    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: 'http://localhost:3000/contact' });
    await new Promise(r => setTimeout(r, 9000));
    const content = await send('Runtime.evaluate', { expression: 'JSON.stringify({width:innerWidth,documentWidth:document.documentElement.scrollWidth,sections:document.querySelectorAll("main > section").length,text:document.body.innerText,forms:[...document.forms].map(f=>f.outerHTML)})', returnByValue: true });
    fs.writeFileSync('.contact-local.json', content.result.result.value);
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    fs.writeFileSync('contact-local.png', Buffer.from(shot.result.data, 'base64'));
    console.log('Screenshot and contact form captured.');
    await send('Browser.close');
  } catch (error) { console.error(error); process.exitCode = 1; chrome.kill(); } finally { ws?.close(); }
})();
