# DSH、Pi、OpenCode、Codex、Claude 怎么选？

[打开课堂选型图](../../index.html#05B) · [播放 40 秒演示](../../media/05B.mp4) · [下载信息图](../../figures/05B.svg)

我有一份讲稿，要把“平均用时少了 55.8%”这句话对应到论文原文。五个助手都可以试。先想想，自己平时在哪里干活，想让它做到哪一步。

| 助手 | 最值得看的一点 | 用它查论文，我会怎么试 | 能否用上 GitHub Copilot |
| --- | --- | --- | --- |
| [DSH · DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) | 工作台由插件组合，很多部件都能换 | 想把查笔记、看原文放在同一处，就先找合适的插件 | 有[社区插件示例](https://github.com/deepseek-ai/deepseek-harness/discussions/5529)，先核对作者、兼容版本和权限 |
| [Pi](https://pi.dev/) | 小巧的终端助手，可以自己写扩展 | 把常用的“按论文编号找页码”做成一个命令 | [Pi 的模型来源](https://pi.dev/docs/latest/providers)列有 GitHub Copilot |
| [OpenCode](https://opencode.ai/docs/agents/) | 先用 Plan 看问题，再交给 Build 改文件 | 列出还缺出处的句子，确认后再往讲稿里加链接 | [GitHub 官方支持](https://github.blog/changelog/2026-01-16-github-copilot-now-supports-opencode/)，可在工具里连接 |
| [Codex](https://developers.openai.com/codex/cli/) | 可以改项目里的文件，执行检查，再回报结果 | 写个检查脚本，列出少了作者或页码的引用，拿两条例子试跑 | 可在 [GitHub 上委派任务](https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents)，另有受计划限制的 VS Code 接入 |
| [Claude](https://code.claude.com/docs/en/overview) | 在 Claude Code 里可以用项目说明和 Skill 规定核对步骤 | 按同一份清单逐段查原文，把说过头的地方圈出来 | 可在 [GitHub 上委派任务](https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents)，先看账号和仓库是否启用 |

第三列是用法举例，几款助手的能力有重叠。课堂用公开笔记练习，先看它有没有权限读到那份材料。

## 换了助手，还能用上 Copilot 吗？

**可以。多个第三方 Agent 都能把 GitHub Copilot 选作模型来源。** 以 OpenCode 为例，你在 OpenCode 里交代任务，它安排读哪些文件、调用哪些工具，需要模型回答时就通过 Copilot API 发出请求。[GitHub 的用量说明](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/metrics-api-fields)专门举了 OpenCode 这个例子。

打开 [OpenCode 的连接说明](https://opencode.ai/docs/providers/#github-copilot)，照着做一次。

1. 在 OpenCode 里输入 `/connect`，选择 **GitHub Copilot**，按提示在浏览器里确认账号和权限。
2. 回到 OpenCode，从这个来源下选一个可用模型。列表受账号权益、组织策略和工具版本影响。
3. 给它看课程里的[论文笔记](../research/evidence.md)，问“只看第一篇，55.8% 出自第几页？” 核对两件事。界面上选中的是 GitHub Copilot，答案也能在[第 5 页](https://arxiv.org/pdf/2302.06590v1#page=5)找到。只答对页码，不能说明用了哪个模型。

接入前还要看清谁在申请权限。DSH 的例子来自社区，安装前要看清插件来源和权限。别把账号凭据交给聊天框。看不到 Copilot 选项时，先查该工具的接入文档和账号权限。

## 在 GitHub 上选 Codex 和 Claude，又是怎么回事？

打开仓库的 **Agents** 页，先选助手，再派任务。例如“检查文献表，把缺作者或页码的条目标出来”。它可以在云端完成工作，把结果或代码改动交给你检查。

这一步选的是谁来做。前面在 OpenCode 里选的是谁提供模型。GitHub 的 [Codex 和 Claude 集成](https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents)处于公开预览，需要相应的付费计划和设置授权。Codex 的 VS Code 扩展还为符合条件的用户提供 Copilot 登录入口。看到 GitHub 上有这两位助手，不能据此推断独立的 Codex CLI 或 Claude Code 都能拿同一份订阅登录。

## 我是要用模型，还是要让 Copilot 动手？

- **让喜欢的助手使用 Copilot 提供的模型**，先看上表的接入列。Copilot 订阅不等于一把所有程序都能用的 API Key。
- **把 Copilot 的整套助手能力用进自己的应用**，可以从 [Copilot SDK](https://github.com/github/copilot-sdk) 和[用户授权](https://docs.github.com/en/copilot/how-tos/copilot-sdk/setup/github-oauth)开始。
- **在支持的编辑器中操作 Copilot CLI**，看 [ACP 接口](https://docs.github.com/en/copilot/reference/copilot-cli-reference/acp-server)，例如 [Zed 的接入说明](https://zed.dev/acp/agent/github-copilot)。
- **想看用量、席位等管理信息**，查 [GitHub 的 Copilot REST API](https://docs.github.com/en/rest/copilot)。这些管理接口不能当作聊天接口。

课堂比较依据各项目公开文档。接入方式可能调整，实际使用以当前版本和账号可见选项为准。
