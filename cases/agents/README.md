# 做这支 Remotion 短片，我会选哪个 Agent？

[对照两版字幕](compare.html) · [回看第 3 镜](../planning/sample.mp4) · [看 30 秒成片](../../media/10.mp4) · [播放本节讲解](../../media/05B.mp4)

按[刚才的两小时计划](../planning/README.md)，先试青釉瓶的第 3 镜。第 10 到 15 秒，瓶壁往里加厚了 3 毫米。解说一响，字幕也出来了。**字幕放哪儿，才能看清这 3 毫米量的是哪一段？**

今晚就要交，电脑上已经能跑这个项目，**我会选 Codex**。让它改字幕位置，直接在本机导出两版。我只用看这 5 秒，就能决定整条片子怎么排。

## 同一段画面，什么时候值得换个助手？

| 我现在最想解决什么？ | 我会选谁 | 为什么选它 |
| --- | --- | --- |
| 赶紧看到两个版本 | [Codex](https://developers.openai.com/codex/cli/) | 能改项目代码、运行命令。我让它只改第 3 镜的字幕位置，导出两段样片，原片留着。 |
| 刚接手项目，怕改一行影响六个镜头 | [OpenCode](https://opencode.ai/docs/agents/) | 先用 Plan 查清字幕位置由哪段代码控制。看过方案，确认只动这一镜，再切到 Build 修改。 |
| 每调一次字幕，都要在终端敲一长串命令 | [Pi](https://pi.dev/docs/latest/extensions) | 可以给终端助手加自定义命令。把已有的渲染命令写成扩展，以后输入自己定义的 `/shot3` 就能再出一版。 |
| 剪片时总得在素材目录和预览窗口之间切换 | [DSH · DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) | 可以用插件搭自己的工作台。想在一处选素材、看预览，得自己找或写插件，适合以后经常要用的人。 |
| 下周还要做下一集，想沿用这次的检查方法 | [Claude · Claude Code](https://code.claude.com/docs/en/memory) | 把“字幕要避开尺寸线”写进 `CLAUDE.md`，再把检查步骤做成 [Skill](https://code.claude.com/docs/en/skills)。下一集也能按这套方法检查。 |

这五个助手都能改代码。只做这一支片子，我会把时间留给试播。每周都要出片，再花时间写短命令、配插件就划算了。

## 把同一句话交给你常用的助手

> 用这个 Remotion 项目做两版第 3 镜的样片，只导出第 10 到 15 秒。第一版把字幕放在尺寸标线附近，第二版移到画面底部。两版只改字幕位置，保留原来的声音和时长，分别保存，别覆盖原片。

[对照两版画面](compare.html)，看瓶口旁边的“3.0 mm”。数字能读清吗？顺着标线还能看见瓶壁的内外两圈吗？再把这 5 秒从头放一遍，看字幕出现时有没有遮住标线。

## 换了助手，还能用 GitHub Copilot 吗？

**选模型来源。** [Pi](https://pi.dev/docs/latest/providers) 和 [OpenCode](https://opencode.ai/docs/providers/#copilot) 都支持 GitHub Copilot，可以通过 Copilot API 调用模型。DSH 有[社区插件示例](https://github.com/deepseek-ai/deepseek-harness/discussions/5529)，安装前先看作者和所需权限。

以 OpenCode 为例，输入 `/connect`，选择 GitHub Copilot，按提示在浏览器里授权。回来输入 `/models`，选这个来源下可用的模型。先问“只看 `cases/modeling/README.md`，第 3 镜从哪一秒开始？”再对照[分镜表](../modeling/README.md)。答案应是第 10 秒。用的是哪个模型，要看界面里的来源和模型名称。

**在 GitHub 上派任务。** 账号和仓库允许时，可以打开仓库的 Agents 页，选 [Codex 或 Claude](https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents)，让它给字幕加一个位置选项。等它交回代码，再在装好 Remotion、有素材的电脑上试播。这个入口目前处于公开预览，受订阅和组织设置限制。本机的 Codex CLI 和 Claude Code 各有登录要求。

[回到选型图](../../index.html#05B) · [下载信息图](../../figures/05B.svg)
