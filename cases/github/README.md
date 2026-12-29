# 给魔方换个画法，旧电脑还能玩吗？

同学跟你说，浏览器现在能用 WebGPU 画 3D 了，咱们的魔方也换上吧。可明天就要做课程展示，万一教室电脑不支持，投影上只剩一片空白怎么办？

我的做法是**留着[原版魔方](../cube/index.html)，另开一页试新技术**。原版用 WebGL 2 画魔方。试验版优先用 WebGPU，电脑不支持时就试着换回 WebGL 2。

![各点一次 R，左边使用 WebGPU，右边使用 WebGL 2](both.jpg)

## 先查别人怎么做的

画魔方用的工具叫 Three.js，开发者在 GitHub 上公开讨论问题、提交修改。想知道一个新功能能不能用，可以让 Copilot 去翻这些记录。

> 帮我到 Three.js 的 GitHub 项目里查一下。WebGPU 和 WebGL 能分开用吗？哪个版本开始支持？后来又修过什么问题？把原文链接给我。

这次 Copilot [找到了两次修改](search.txt)。第一次把两种画法的代码入口分开，第二次解决了一些插件找不到对应代码的问题。再查[发布记录](https://github.com/mrdoob/three.js/releases/tag/r171)，就能确认两个改动都进了 r171 版。

还有个容易漏掉的细节。[官方说明](https://threejs.org/docs/pages/WebGPURenderer.html)说，新画法用不了时，程序会尝试切回旧画法。所以**看见魔方出现在屏幕上，还得看一眼页面上方写着「实际使用」什么。**

## 在自己的魔方上试一遍

每次从六面颜色都复原、操作记录为 0 步的状态开始。点 **R**，看魔方右边那层有没有转动。再依次点 **U、U′、R′**，相当于把刚才的两步倒着做回来。魔方应该已经复原，记录里还留着四步。

| 怎么试 | 实际用的画法 | 做完四步 | 再点「逆序复原」 |
| --- | --- | --- | --- |
| 让浏览器自己选 | [WebGPU](gpu.jpg) | 已复原，4 步 | 0 步 |
| 指定用原来的画法 | [WebGL 2](gl.jpg) | 已复原，4 步 | 0 步 |
| 模拟浏览器没有 WebGPU | 自动换成 WebGL 2 | 已复原，4 步 | 0 步 |

表里一行写一种情况，几列写要检查的结果。这就是魔方的**验收矩阵**。三种情况都在同一台 Mac 的 Chromium 151 浏览器里试过。第三行是模拟的，教室电脑还没试过，也没量过哪种更快。这次上课我会继续用原版。

## 和同学一起做项目时，怎么分工？

1. **把问题记下来。** 在 GitHub 开一条任务，叫 Issue。写清楚只换画魔方的方式，转动规则保持原样。
2. **单独试，别影响同学演示。** 在自己的项目建一个叫 `experiment/webgpu` 的分支，让 Copilot 改绘图代码。把修改和两张截图一起交给同学看，这份合并申请叫 PR。
3. **让程序查规则，让同学点按钮。** 给魔方源码提 PR 时，让 GitHub 自动重跑测试，这是持续集成（CI）的一种用法。即使算对了每一片该去哪儿，网页按钮也可能没接上。负责审查的同学要亲手点一次 R。

<details>
<summary>课后查证 · 怎样搜到这两次修改？</summary>

当前会话要有 GitHub 搜索工具和读取权限。这次 Copilot CLI 在终端调用了 GitHub CLI 的 `gh search prs`。没有工具时，打开 [GitHub 搜索页](https://github.com/mrdoob/three.js/pulls?q=is%3Apr+is%3Amerged+Codesplit+WebGL%2FWebGPU)，把查到的原文交给 Copilot 整理。

```sh
gh search prs 'Codesplit WebGL/WebGPU' -R mrdoob/three.js --merged --limit 5 --json number,title,url
```

- [最初的问题 #29156](https://github.com/mrdoob/three.js/issues/29156) 和 [PR #29404](https://github.com/mrdoob/three.js/pull/29404) 解释了为什么要分开两个入口，同时共用核心代码。
- [PR #29644](https://github.com/mrdoob/three.js/pull/29644) 修复了打包时查找 WebGPU 插件所需代码的问题。2024 年 11 月 29 日发布的 r171 收录了这两项修改。
- [2026 年 12 月 21 日的 r188 发布记录](https://github.com/mrdoob/three.js/releases/tag/r188)里，#36087 修复了 WebGL 绘图时释放帧缓冲的问题。即使主要用 WebGPU，也值得再试一次 WebGL 2。

</details>

<details>
<summary>课后动手 · 启动对照页，让 GitHub 自动跑测试</summary>

在本目录用 Node.js 22 或更新版本运行以下命令。首次安装依赖需要网络。[实验脚本](experiment.mjs)沿用魔方的 Three.js 0.180.0，在内存里生成对照页，只在本机开放。打开终端显示的地址，用页面顶部的链接切换前两种模式。第三种情况需要另外模拟浏览器不提供 WebGPU 接口。

```sh
npm ci --prefix ../cube
node experiment.mjs
```

从仓库根目录运行 `node --test cases/cube/src/logic.test.js`，检查 54 个色片的位置和方向。想知道测试能不能发现错误，可以请 Copilot 做一次对照实验。

> 在练习分支里，先跑一遍魔方测试。临时改动转动函数，让它什么也不做就返回。再跑一遍，告诉我哪些检查发现了问题。只恢复这次故意改坏的地方，重跑测试，写一份修改说明给我看，先别发布。

正常情况下，故意改坏后应有测试失败，恢复后四项都通过。

想让 GitHub 自动检查，在自己的练习仓库保留原目录结构。先读[工作流样本](cube-ci.yml)，再放到 `.github/workflows/cube-ci.yml`。之后，修改魔方源码的 PR 会触发这四项测试，也可以从默认分支手动启动。课程仓库只提供样本。详见 [GitHub Actions 快速入门](https://docs.github.com/en/actions/writing-workflows/quickstart)。

</details>
