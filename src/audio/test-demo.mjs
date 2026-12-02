// Headless-Test der Audio-Demo: node src/audio/test-demo.mjs [port]
import puppeteer from 'puppeteer-core';
const port = process.argv[2] || 8082;
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
const errs = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errs.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
page.on('requestfailed', (r) => errs.push('reqfail: ' + r.url()));
page.on('response', (r) => { if (r.status() >= 400) errs.push('HTTP ' + r.status() + ' ' + r.url()); });
await page.goto(`http://localhost:${port}/src/audio/demo.html`, { waitUntil: 'networkidle0' });
await page.waitForFunction('window.__demoReady === true', { timeout: 15000 });
await page.click('#start');
const res = await page.evaluate(async () => {
  const a = window.__audio;
  const L = a.list();
  // alle SFX dekodieren
  let ok = 0, bad = [];
  for (const n of L.sfx) { try { const b = await a._buf(a.catalog.sfx[n].file); if (b.duration > 0) ok++; else bad.push(n); } catch (e) { bad.push(n + ':' + e.message); } }
  let mok = 0, mbad = [], durs = {};
  for (const n of L.music) { try { const b = await a._buf(a.catalog.music[n].file); durs[n] = +b.duration.toFixed(2); mok++; } catch (e) { mbad.push(n); } }
  a.music('lofi', { fade: 0.2 }); a.sfx('boom'); a.sfx('click'); a.sfx('schritt_holz', { pos: { x: 3, y: 0, z: 0 } });
  a.setBrainrot(95); a.duck(true); a.duck(false);
  let amps = 0; const off = a.onVoiceAmplitude((v) => { if (v > 0.05) amps++; });
  const man = await a.voiceManifest();
  const first = Object.values(man)[0];
  const t0 = performance.now();
  const r = first ? await a.voice(first.file) : null;
  const vt = (performance.now() - t0) / 1000;
  off(); a.music('phonk', { fade: 0.1 }); await new Promise((r) => setTimeout(r, 400)); a.music('none');
  const bogus = a.sfx('gibtsnicht');
  return { sfx: L.sfx.length, ok, bad, music: L.music.length, mok, mbad, durs, voice: r, voiceSec: vt.toFixed(2), expect: first?.dur, amps, state: a.ctx.state, cur: a.cur?.name ?? null };
});
console.log(JSON.stringify(res, null, 1));
await page.screenshot({ path: 'tmp/audio-demo.png', fullPage: false });
console.log('Konsole:', errs.length ? errs.join('\n') : 'keine Fehler/Warnungen');
await browser.close();
