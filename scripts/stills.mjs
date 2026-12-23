// node scripts/stills.mjs <folder keluar> <saat> [saat...]: gambar semakan pada masa tertentu
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const [out, ...times] = process.argv.slice(2);
const browserExecutable = process.env.REMOTION_BROWSER ?? null;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const puppeteerInstance = await openBrowser('chrome', {browserExecutable});
const composition = await selectComposition({serveUrl, id: 'DudukAntaraDuaSujud', browserExecutable, puppeteerInstance});
const queue = [...times];
await Promise.all([0, 1, 2].map(async () => {
  for (let t; (t = queue.shift()); )
    await renderStill({serveUrl, composition, frame: Math.round(t * 30), output: `${out}/${t.padStart(6, '0')}.jpg`, imageFormat: 'jpeg', scale: 0.4, puppeteerInstance, browserExecutable});
}));
await puppeteerInstance.close({silent: true});
