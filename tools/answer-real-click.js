// 用 CDP Input.dispatchMouseEvent 模拟真实鼠标点击答题
const http = require('http');

const PORT = 9333;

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
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const send = (m, p = {}) => new Promise((r, j) => {
    const i = ++id; pending.set(i, { r, j });
    ws.send(JSON.stringify({ id: i, method: m, params: p }));
  });
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const { r, j } = pending.get(m.id); pending.delete(m.id);
      m.error ? j(new Error(JSON.stringify(m.error))) : r(m.result);
    }
  });
  await new Promise((r) => ws.addEventListener('open', r));
  await send('Page.enable');
  await send('Page.bringToFront');
  await new Promise((r) => setTimeout(r, 600));

  const ev = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 300));
    return r.result && r.result.value;
  };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // 在某个选择器的第 idx 个元素中心做真实鼠标点击
  async function realClick(selector, idx) {
    const box = await ev(`(() => {
      const els = [...document.querySelectorAll(${JSON.stringify(selector)})];
      const el = els[${idx}];
      if (!el) return null;
      el.scrollIntoView({ block: 'center' });
      const r = el.getBoundingClientRect();
      return JSON.stringify({ x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2), w: r.width, h: r.height });
    })()`);
    if (!box) return null;
    const { x, y } = JSON.parse(box);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1 });
    await sleep(80);
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: 1 });
    await sleep(350);
    return { x, y };
  }

  // 每题：多选用 input 索引，单选用 li 索引
  const plan = [
    { no: 1, picks: [1] }, // B 物质运动绝对性和静止的相对性
    { no: 2, picks: [2] }, // C 朴素唯物主义
    { no: 3, picks: [3] }, // D 运动是物质的固有属性
    { no: 4, picks: [0] }, // A 唯物主义和唯心主义
    { no: 5, picks: [0] }, // A 物质的存在方式包括时间和空间
    { no: 6, picks: [3] }  // D 形而上学唯物主义的物质观
  ];

  const report = [];
  for (const step of plan) {
    const info = await ev(`(() => {
      const root = document.querySelector('.questionContent');
      if (!root) return null;
      const tt = ((root.querySelector('.questionTitle .letterSortNum') || {}).innerText || '').replace(/\\s+/g, ' ').trim();
      const cb = root.querySelectorAll('.checkbox-views label.el-checkbox').length;
      const rd = root.querySelectorAll('ul.radio-view li').length;
      return JSON.stringify({ tt, cb, rd });
    })()`);
    if (!info) { report.push({ no: step.no, err: 'no question' }); break; }
    const meta = JSON.parse(info);

    const sel = meta.cb > 0 ? '.checkbox-views label.el-checkbox' : 'ul.radio-view li';
    const clicked = [];
    for (const idx of step.picks) {
      const pos = await realClick(sel, idx);
      clicked.push({ idx, ok: !!pos });
    }

    const state = await ev(`(() => {
      const root = document.querySelector('.questionContent');
      const cbs = [...root.querySelectorAll('.checkbox-views label.el-checkbox')];
      const lis = [...root.querySelectorAll('ul.radio-view li')];
      if (cbs.length) return JSON.stringify(cbs.map((el, j) => el.querySelector('input').checked ? j : null).filter(v => v !== null));
      return JSON.stringify(lis.map((el, j) => { const i = el.querySelector('i.checkIcon'); return (i && i.className.indexOf('checkedIcon') > -1) ? j : null; }).filter(v => v !== null));
    })()`);

    report.push({ no: step.no, type: meta.tt, clicked, checked: JSON.parse(state) });

    // 下一题
    await realClick('.next-topic', 0);
    await sleep(900);
  }

  console.log(JSON.stringify(report, null, 1));
  ws.close();
})();
