# 从 Three.js 的两个 PR 到一次魔方实验

**换用 WebGPU，教室里的旧电脑还能转动魔方吗？** 保留[原版魔方](../cube/index.html)，在独立页面改渲染器。初步结果是两种后端都能完成同一套动作。课堂继续用原版，性能收益仍需单独测量。

![同一步 R，左侧是 WebGPU，右侧是 WebGL 2](both.jpg)

## 让 Copilot 从公开项目找证据

> 搜索 mrdoob/three.js 已合并的 PR，关键词 Codesplit WebGL/WebGPU。追到原始问题、发布版本和后续修复。逐条给链接。哪些结论还得在我的电脑上验证？

需要给当前会话启用 GitHub 搜索工具及相应读取权限。没有工具时，在 [GitHub 搜索页](https://github.com/mrdoob/three.js/pulls?q=is%3Apr+is%3Amerged+Codesplit+WebGL%2FWebGPU) 查找，把原文交给 Copilot 整理。这次由 Copilot CLI 调用 GitHub CLI 的 `gh search prs` 检索。可对照[本次检索记录](search.txt)。

| 查到的原始资料 | 对项目决策有何用处 |
| --- | --- |
| [Issue #29156](https://github.com/mrdoob/three.js/issues/29156) → [PR #29404](https://github.com/mrdoob/three.js/pull/29404) | WebGL 与 WebGPU 入口分开，共用核心代码。 |
| [PR #29644](https://github.com/mrdoob/three.js/pull/29644) → [r171 发布记录](https://github.com/mrdoob/three.js/releases/tag/r171) | 第二个 PR 修正了打包工具解析 WebGPU 插件的问题。2024 年 11 月 29 日发布的 r171 同时收录两项改动。 |
| [r188 发布记录](https://github.com/mrdoob/three.js/releases/tag/r188) | 2026 年 12 月 21 日的记录里，#36087 还在修正 WebGL 后端的帧缓冲释放。插件和回退路径都值得测。 |
| [WebGPURenderer 文档](https://threejs.org/docs/pages/WebGPURenderer.html) | 默认先尝试 WebGPU，设备不支持时尝试 WebGL 2。页面能打开，仍要看实际启用的后端。 |

## 把它变成一个可审查的改动

1. **Issue**　写明限制。只验证渲染器切换，保留现有 Three.js 0.180.0 和魔方逻辑。
2. **分支与 PR**　在自己的项目建 `experiment/webgpu`，让 Copilot 改初始化、显示实际后端，并把同一步操作的两张截图附到 PR。
3. **CI 与人工审查**　持续集成运行 `node --test cases/cube/src/logic.test.js` 核对 54 个色片。审查者还要在目标设备复做下表，检查画面和步数。打不开或看不清时保留原版。

## 魔方验收矩阵

在本目录用 Node.js 22 或更新版本运行。首次安装依赖需要网络。[实验脚本](experiment.mjs)在内存里构建对照页，只监听本机。打开终端显示的地址，用页面顶部的链接切换模式。

```sh
npm ci --prefix ../cube
node experiment.mjs
```

每次从复原状态开始，依次点 **R、U、U′、R′**，再点「逆序复原」。课堂实测使用 macOS 上的 Chromium 151。

| 条件 | 页面显示的后端 | 四步后 | 逆序复原后 |
| --- | --- | --- | --- |
| 自动选择 | [WebGPU 截图](gpu.jpg) | 已复原，4 步 | 0 步 |
| 强制 WebGL 2 | [WebGL 2 截图](gl.jpg) | 已复原，4 步 | 0 步 |
| 模拟浏览器没有 WebGPU 接口 | 自动回到 WebGL 2 | 已复原，4 步 | 0 步 |

两张截图均取自第一步 R，便于核对前面最右一列的颜色和方向。第三行是额外的浏览器模拟，仍需在教室旧电脑上确认。4 项逻辑测试通过，只能说明转动规则正确。要比较帧率，需固定设备、分辨率和动作序列再测。

## 课后把这一步交给 GitHub

在自己的练习仓库保留原目录结构，审阅[最小工作流](cube-ci.yml)后放入 `.github/workflows/cube-ci.yml`。参考 [GitHub Actions 快速入门](https://docs.github.com/en/actions/writing-workflows/quickstart)。课程仓库只提供这个样本。它在魔方源码发生变化的拉取请求里运行四项状态测试，也可从默认分支手动启动。

**给 Copilot 的后续任务**

> 读 cases/cube/src/logic.test.js，说明哪条断言能发现“右面旋转按钮没有效果”。仅在实验分支把转动逻辑改为直接返回，运行测试，指出哪条预期失败。恢复本次实验改动，复跑后生成 PR 说明，先不要发布。

本地从仓库根目录执行 `node --test cases/cube/src/logic.test.js`。测试应先发现故意引入的逻辑错误，恢复后四项通过。若真实问题只是界面按钮没有绑定，逻辑测试仍可能全绿。这时还需在浏览器点一次 R，核对右面色片的运动，再检查其余方向。
