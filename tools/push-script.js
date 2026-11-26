// 通过 CDP Runtime.evaluate 分块注入 userscript（base64 传输，避免转义与长度限制）
const fs = require('fs');
const path = require('path');
const http = require('http');

const PORT = 9333;
const SCRIPT = path.join(__dirname, '..', '阿墨·网课助手.user.js');
const CHUNK = 40000;

function getJson(p) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port: PORT, path: p }, (res) => {
      let d = '';
      res.on('data', (c) => (d += c));
      res.on('end', () => { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}

const SHIM = `(function(){
  window.__gm_store = window.__gm_store || {};
  window.GM_addStyle = function(css){ var el=document.createElement('style'); el.textContent=css; (document.head||document.documentElement).appendChild(el); return el; };
  window.GM_getResourceText = function(){ return ''; };
  window.GM_getValue = function(k,d){ try { var v=window.__gm_store[k]; return v===undefined?d:v; } catch(e){ return d; } };
  window.GM_setValue = function(k,v){ window.__gm_store[k]=v; };
  window.GM_deleteValue = function(k){ delete window.__gm_store[k]; };
  window.GM_info = { script: { name:'阿墨·网课助手', author:'阿墨', namespace:'amo.netcourse', version:'0.3.6', description:'inject-test' } };
  window.unsafeWindow = window;
  window.GM_xmlhttpRequest = function(opt){
    var ctrl = new AbortController();
    var timer = setTimeout(function(){ ctrl.abort(); opt.ontimeout && opt.ontimeout(); }, opt.timeout || 10000);
    fetch(opt.url, { method: opt.method || 'GET', headers: opt.headers || {}, body: opt.data, signal: ctrl.signal })
      .then(function(r){ return r.text().then(function(t){ clearTimeout(timer); opt.onload && opt.onload({ status:r.status, responseText:t }); }); })
      .catch(function(e){ clearTimeout(timer); opt.onerror && opt.onerror(e); });
  };
  window.__inject_ready = 1;
})();`;

(async () => {
  const targets = await getJson('/json/list');
  const page = targets.find((t) => t.type === 'page' && t.url.startsWith('http'));
  if (!page) { console.log('no page'); process.exit(1); }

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

  const ev = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 400));
    return r.result && r.result.value;
  };

  await ev(SHIM);
  const ready = await ev('window.__inject_ready');
  console.log('shim ready:', ready);

  const b64 = fs.readFileSync(SCRIPT).toString('base64');
  console.log('script base64 length:', b64.length);

  await ev('window.__b = ""');
  for (let i = 0; i < b64.length; i += CHUNK) {
    const piece = b64.slice(i, i + CHUNK);
    await ev(`window.__b += "${piece}"`);
  }
  const len = await ev('window.__b.length');
  console.log('assembled length:', len);

  const err = await ev(`
    (function(){
      try {
        var bin = atob(window.__b);
        var bytes = new Uint8Array(bin.length);
        for (var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
        var code = new TextDecoder('utf-8').decode(bytes);
        (0, eval)(code);
        return 'ok';
      } catch (e) { return 'ERR: ' + (e && e.message) + ' | ' + (e && e.stack ? e.stack.slice(0,200) : ''); }
    })()
  `);
  console.log('eval result:', err);
  ws.close();
})();
