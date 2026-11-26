// 用 CDP 截图当前调试页面（只截网页内容，不截桌面）
const http = require('http');
const fs = require('fs');

const PORT = 9333;
const out = process.argv[2] || 'shot.png';

function getJson(path) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port: PORT, path }, (res) => {
      let d = '';
      res.on('data', (c) => (d += c));
      res.on('end', () => { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}

(async () => {
  const targets = await getJson('/json/list');
  const page = targets.find((t) => t.type === 'page' && t.url.startsWith('http'));
  if (!page) { console.log('no page'); process.exit(1); }

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const mid = ++id;
      pending.set(mid, { resolve, reject });
      ws.send(JSON.stringify({ id: mid, method, params }));
    });

  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result);
    }
  });

  await new Promise((r) => ws.addEventListener('open', r));
  const res = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(out, Buffer.from(res.data, 'base64'));
  console.log('saved', out, fs.statSync(out).size, 'bytes');
  ws.close();
})();
