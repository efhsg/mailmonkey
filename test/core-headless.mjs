// Runs the core suite (test/core.js) in headless Chromium, without a browser window.
// Opens /?core on test/serve.py, prints the PASS or FAIL line per core function and exits
// 0 only when every core function passes; 1 when one fails; 2 when the harness itself fails.
// Usage: node test/core-headless.mjs   (env CHROME: browser binary, PORT: mock server port)
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 8765);
const debugPort = port + 1;
const chrome = process.env.CHROME || 'chromium';
const deadline = Date.now() + 120_000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const children = [];
const errors = [];

function start(cmd, args) {
  const child = spawn(cmd, args, { stdio: 'ignore' });
  child.on('error', (e) => finish(2, `Cannot start ${cmd}: ${e.message}`));
  children.push(child);
}

function finish(code, text) {
  if (text) console.log(text);
  if (code === 2 && errors.length) console.log('Page errors:\n' + errors.join('\n'));
  children.forEach((c) => c.kill());
  process.exit(code);
}

async function until(what, fn) {
  while (Date.now() < deadline) {
    try { const v = await fn(); if (v) return v; } catch { /* not ready yet */ }
    await sleep(200);
  }
  finish(2, `Timed out waiting for ${what}`);
}

start('python3', ['-I', path.join(dir, 'serve.py'), String(port)]);
start(chrome, ['--headless', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${debugPort}`,
  `--user-data-dir=${mkdtempSync(path.join(tmpdir(), 'core-'))}`, 'about:blank']);

await until('the mock server', async () => (await fetch(`http://127.0.0.1:${port}/core.js`)).ok);
const page = await until('the browser', async () => {
  const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
  return targets.find((t) => t.type === 'page');
});

const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = () => reject(new Error('DevTools connection failed')); })
  .catch((e) => finish(2, e.message));
let nextId = 0;
const pending = new Map();
ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  if (msg.method === 'Runtime.exceptionThrown') {
    const d = msg.params.exceptionDetails;
    errors.push((d.exception && d.exception.description) || d.text);
  }
};
const send = (method, params = {}) => new Promise((resolve) => {
  const id = ++nextId;
  pending.set(id, resolve);
  ws.send(JSON.stringify({ id, method, params }));
});

await send('Runtime.enable');
await send('Page.navigate', { url: `http://127.0.0.1:${port}/?core` });
const text = await until('the core results', async () => {
  const r = await send('Runtime.evaluate', { expression: "document.getElementById('core-results')?.textContent || ''", returnByValue: true });
  return r.result && r.result.result && r.result.result.value;
});

const lines = text.split('\n');
const [, passed, total] = lines[0].match(/^(\d+)\/(\d+) core functions pass/) || [];
const failed = lines.some((l) => l.startsWith('FAIL'));
finish(total > 0 && passed === total && !failed ? 0 : 1, text);
