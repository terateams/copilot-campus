const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const path = require('node:path');

async function run(){
  const station = '朱家泊 · 岸边复拍';
  const url = new URL('https://shijiahe.jamiesun-net.workers.dev/');
  url.searchParams.set('mode', 'studio');
  url.searchParams.set('shot', station);
  const dir = await fs.mkdtemp(path.resolve('shore-'));
  const browser = await chromium.launch({args: process.platform === 'darwin'
    ? ['--use-gl=angle', '--use-angle=metal', '--enable-gpu'] : ['--enable-gpu']});
  try {
    const meta = [];
    for (const [width, height] of [[1440, 810], [390, 844]]) {
      const page = await browser.newPage({viewport: {width, height}, deviceScaleFactor: 1});
      const response = await page.goto(url.href, {waitUntil:'domcontentloaded', timeout:60000});
      if (!response?.ok()) throw Error('页面未成功响应');
      // 页面把机位名称放在原生下拉框内，读取实际选中的可见控件。
      const active = expected => [...document.querySelectorAll('select')].some(
        el => el.getClientRects().length && el.selectedOptions[0]?.textContent.trim() === expected
      );
      await page.waitForFunction(active, station, {timeout: 90000});
      // 留出地形和远景加载时间。截图仍需人工复核。
      await page.waitForTimeout(8000);
      if (!await page.evaluate(active, station)) throw Error('机位名称不可见');
      const file = path.join(dir, width + '.jpg');
      await page.screenshot({path: file, quality: 93});
      meta.push({url: page.url(), station, width, height, time: new Date().toISOString()});
      console.log('待复核', file);
      await page.close();
    }
    await fs.writeFile(path.join(dir, 'views.json'), JSON.stringify(meta, null, 2));
  } finally {await browser.close();}
}

run().catch(err => {console.error(err.message); process.exitCode = 1;});
