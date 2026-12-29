// 独立的渲染器试验。读取相邻魔方项目，在内存中打包，不改源码和离线成品。
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const root = new URL('../cube/', import.meta.url);
const read = name => readFileSync(new URL(name, root), 'utf8');
const require = createRequire(new URL('package.json', root));
const {build} = require('esbuild');
const entry = 'renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});';
const source = read('src/main.js');
if (!source.includes(entry)) throw Error('魔方入口已变化，请先检查渲染器初始化代码。');

const experiment = source
  .replace("from 'three';", "from 'three/webgpu';")
  .replace('../node_modules/three/examples/jsm/', 'three/addons/')
  .replace(entry, `
    const forceWebGL = new URLSearchParams(location.search).has('gl');
    renderer = new THREE.WebGPURenderer({canvas, alpha:true, antialias:true, forceWebGL});
    await renderer.init();
    const backend = renderer.backend.isWebGPUBackend ? 'WebGPU'
      : renderer.backend.isWebGLBackend ? 'WebGL 2' : '未确认';
    $('backend').textContent = (forceWebGL ? '强制模式' : '自动模式') + ' · 实际使用 ' + backend;
  `)
  .replace('请在支持 WebGL 2 的浏览器中打开，并启用硬件加速。', '初始化失败，请检查浏览器图形支持。');

const bundle = await build({
  stdin: {contents: experiment, resolveDir: fileURLToPath(new URL('src/', root))},
  // 插件也从同一 ESM 入口取几何类，避免打进另一份 CommonJS 核心。
  alias: {
    'three/addons/geometries/RoundedBoxGeometry.js': require.resolve('three/addons/geometries/RoundedBoxGeometry.js'),
    'three/webgpu': require.resolve('three/webgpu'),
    'three': require.resolve('three/webgpu')
  },
  bundle:true, write:false, format:'esm', target:'es2022'
});
const html = read('index.html')
  .replace('<script src="cube.bundle.js">', '<script type="module" src="experiment.js">')
  .replace('</header>', `</header>
    <nav style="display:flex;flex-wrap:wrap;gap:1em;margin-bottom:1em">
      <a href="/">自动选择</a><a href="/?gl">强制 WebGL 2</a>
      <output id="backend">正在初始化…</output>
    </nav>`);
const routes = new Map([
  ['/', ['text/html', html]],
  ['/style.css', ['text/css', read('style.css')]],
  ['/experiment.js', ['text/javascript', bundle.outputFiles[0].contents]]
]);
const server = createServer((req, res) => {
  const route = routes.get(req.url.split('?')[0]);
  if (req.method !== 'GET' || !route) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, {'Content-Type': route[0] + '; charset=utf-8', 'Cache-Control': 'no-store'});
  res.end(route[1]);
});
server.listen(0, '127.0.0.1', () => {
  console.log('浏览器打开 http://127.0.0.1:' + server.address().port + '/  ·  Ctrl+C 结束');
});
