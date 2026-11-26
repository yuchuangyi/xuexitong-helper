// 把 .user.js 以 userscript 等价方式注入调试页面（含 GM_* 打桩），用于端到端验证
const fs = require('fs');
const path = require('path');
const http = require('http');

const PORT = 9333;
const SCRIPT = path.join(__dirname, '..', '阿墨·网课助手.user.js');

function getJson(p) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port: PORT, path: p }, (res) => {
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

  const code = fs.readFileSync(SCRIPT, 'utf8');

  const shim = `
(function(){
  const store = {};
  window.GM_addStyle = (css) => {
    const el = document.createElement('style');
    el.textContent = css;
    (document.head || document.documentElement).appendChild(el);
    return el;
  };
  window.GM_getResourceText = () => '';
  window.GM_getValue = (k, d) => {
    try { const v = localStorage.getItem('__gm_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
  };
  window.GM_setValue = (k, v) => { try { localStorage.setItem('__gm_' + k, JSON.stringify(v)); } catch (e) {} };
  window.GM_info = { script: { name: '阿墨·网课助手', author: '阿墨', namespace: 'amo.netcourse', version: '0.3.6', description: 'test-inject' } };
  window.unsafeWindow = window;
  window.GM_xmlhttpRequest = (opt) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => { ctrl.abort(); opt.ontimeout && opt.ontimeout(); }, opt.timeout || 10000);
    fetch(opt.url, { method: opt.method || 'GET', headers: opt.headers || {}, body: opt.data, signal: ctrl.signal })
      .then(async (r) => {
        clearTimeout(timer);
        const text = await r.text();
        opt.onload && opt.onload({ status: r.status, responseText: text });
      })
      .catch((e) => { clearTimeout(timer); opt.onerror && opt.onerror(e); });
  };
})();
`;

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const send = (method, params = {}) => new Promise((resolve, reject) => {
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
  await send('Page.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: shim + '\n' + code });
  await send('Page.reload', { ignoreCache: true });
  console.log('injected + reloaded, script bytes =', code.length);
  ws.close();
})();
