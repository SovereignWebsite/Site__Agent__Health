// Reproduce: My area load with a kept sign-in, then edit a result and Save while the paper and profile reads run.
// Real API v0.8 in the page; Google answered by the site's own test stand-in (tests/fake-google.mjs) with LAT ms per call.
import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
const SITE = '/home/user/site__health__mykneescore';
const { fakeGoogle } = await import(SITE + '/tests/fake-google.mjs');
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = SITE + '/site/', ORIGIN = 'https://mykneescore.health.sovereignweb.site';
const LAT = Number(process.env.LAT || 250), SAVE_AT = process.env.SAVE_AT || 'rendered';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
const g = fakeGoogle();
let real; g.env.gis.initTokenClient({ scope: 'x', callback: (t) => { real = t.access_token; } }).requestAccessToken();
const GIS = `window.google={accounts:{oauth2:{initTokenClient(cfg){return{requestAccessToken(){setTimeout(()=>cfg.callback({access_token:'ya29.fake'+Math.random().toString(36).slice(2),expires_in:3599,scope:cfg.scope,token_type:'Bearer'}),${LAT})}}},revoke(t,d){d&&d()}}}};`;
let T0 = 0, log = [], n = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function routes(ctx) {
  await ctx.route(ORIGIN + '/**', (route) => {
    let p = new URL(route.request().url()).pathname; if (p.endsWith('/')) p += 'index.html';
    const f = join(ROOT, p); if (!existsSync(f)) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ status: 200, contentType: TYPES[extname(f)] || 'application/octet-stream', body: readFileSync(f) });
  });
  await ctx.route('https://dev.send.sgraph.ai/**', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await ctx.route('https://accounts.google.com/gsi/client', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: GIS }));
  await ctx.route(/https:\/\/([a-z0-9-]+\.)*(googleapis\.com|google\.com)\/.*/, async (route) => { try { return await handle(route); } catch (e) { console.error('HANDLER', e.stack.slice(0,300)); return route.abort(); } });
  async function handle(route) {
    const q = route.request(); if (q.url().startsWith('https://accounts.google.com/gsi/')) return route.fallback(); const id = ++n; const start = Date.now() - T0;
    const u = new URL(q.url()); const label = `${q.method()} ${u.hostname.split('.')[0]}${u.pathname.replace(/[A-Za-z0-9_-]{15,}/g, '…')}${u.searchParams.get('q') ? ' q=' + u.searchParams.get('q').slice(0, 40) : ''}${u.searchParams.get('alt') ? ' alt=' + u.searchParams.get('alt') : ''}`;
    if (q.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
    const h = { ...q.headers() }; if (h.authorization) h.authorization = 'Bearer ' + real;
    await sleep(LAT);
    let fu = q.url(); if (/userinfo/.test(fu)) fu = 'https://www.googleapis.com/oauth2/v3/userinfo'; const res = await g.env.fetch(fu, { method: q.method(), headers: h, body: q.postData() ?? undefined });
    let body = res.status === 204 ? '' : await res.text(); if (/userinfo/.test(fu) && res.status === 200) { const j = JSON.parse(body); j.email_verified = true; body = JSON.stringify(j); }
    log.push({ id, start, end: Date.now() - T0, label, status: res.status }); if (res.status >= 400) console.error('BAD', res.status, label, body.slice(0, 150));
    return route.fulfill({ status: res.status, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' }, body });
  }
}
const b = await chromium.launch(); const ctx = await b.newContext(); await routes(ctx);
const pg = await ctx.newPage(); pg.on('console', (m) => { if (m.type() === 'error') console.error('CONSOLE', m.text().slice(0, 200)); }); pg.on('pageerror', (e) => console.error('PAGEERR', e.message)); 
const ui = []; const note = (s) => ui.push({ t: Date.now() - T0, s });
// 1. First visit: sign in and add two past scores (set-up, not measured).
await pg.goto(ORIGIN + '/my-scores.html');
await pg.waitForFunction(() => typeof google === 'object'); await sleep(1500); await pg.click('#msGo');
await pg.waitForSelector('#msView:not([hidden])', { timeout: 30000 }).catch(async (e) => { console.error('MSG', await pg.textContent('#msMsg'), '|', await pg.textContent('#msLoadNow'), '|', await pg.evaluate(() => [document.getElementById('msSignin').hidden, document.getElementById('msLoading').hidden, document.getElementById('msOff').hidden, typeof google])); await pg.screenshot({ path: 'fail.png' }); console.error(JSON.stringify(log.slice(-8))); throw e; });
for (const d of ['2026-11-01', '2026-11-20']) {
  await pg.evaluate(() => { const a = document.getElementById('msAdd'), e = document.getElementById('msAddEmpty'); (a && a.offsetParent ? a : e).click(); });
  await pg.waitForSelector('#msEdit[open]');
  await pg.fill('#msEditDate', d);
  for (let i = 1; i <= 10; i++) await pg.check(`#msEditQs fieldset:nth-of-type(${i}) input >> nth=1`);
  for (let k = 0; k < 40; k++) {
    await pg.click('#msEditSave');
    await pg.waitForFunction(() => !document.getElementById('msEdit').open || /Still working|could not|Choose|Answer/.test(document.getElementById('msEditMsg').textContent), null, { timeout: 60000 });
    const m = await pg.evaluate(() => document.getElementById('msEdit').open ? document.getElementById('msEditMsg').textContent : 'closed');
    console.error('SETUP SAVE', d, k, m);
    if (m === 'closed') break; if (!/Still working/.test(m)) throw new Error(m);
    await sleep(500);
  }
}
await sleep(LAT * 80); // let paper and profile reads finish
// 2. Measured: reload with the kept sign-in.
log = []; n = 0; T0 = Date.now();
await pg.reload();
const watch = setInterval(async () => { try { const s = await pg.evaluate(() => [document.getElementById('msLoadNow')?.textContent, !document.getElementById('msLoading').hidden, !document.getElementById('msView').hidden, document.getElementById('msEditMsg')?.textContent, document.querySelector('[data-paper-msg], #msPaperMsg')?.textContent].join(' | ')); if (ui.at(-1)?.s !== s) note(s); } catch {} }, 50);
await pg.waitForSelector('#msView:not([hidden])', { timeout: 120000 });
note('RESULTS SHOWN');
// 3. Open the newest result's edit, change answer 10, Save.
await pg.click('#msLatestReport'); await pg.waitForSelector('#msReport[open]'); note('report open'); await pg.click('#msReportEdit'); note('edit opened');
await pg.waitForSelector('#msEdit[open]', { timeout: 10000 }).catch(() => note('edit dialog did not open'));
await pg.check('#msEditQs fieldset:nth-of-type(10) input >> nth=3').catch((e) => note('check failed ' + e.message.slice(0, 80)));
note('SAVE CLICKED'); await pg.click('#msEditSave');
await sleep(400); note('after save: ' + await pg.textContent('#msEditMsg'));
const inflight = log.length; note('google calls finished so far: ' + inflight);
await sleep(LAT * 80);
const before = log.length; const tS = Date.now() - T0; note('SAVE AGAIN');
await pg.click('#msEditSave');
await pg.waitForFunction(() => !document.getElementById('msEdit').open, null, { timeout: 120000 }).catch(() => note('dialog still open'));
note('dialog closed after second save; calls for save: ' + (log.length - before) + ' in ' + (Date.now() - T0 - tS) + ' ms');
const saveCalls = log.slice(before);
clearInterval(watch);
const steps = await pg.evaluate(() => JSON.parse(localStorage.getItem('mykneescore.timings') || '[]').filter((e) => e.kind === 'step').map((e) => e.name));
console.log(JSON.stringify({ LAT, calls: log, ui, steps, saveCalls }, null, 1));
await b.close();
