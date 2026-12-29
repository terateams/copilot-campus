# 研究证据卡

两篇公开预印本的中文导读，按指定版本定位。可离线读卡，原文链接需联网。以下均为转述。

## A　同一份服务器作业

Sida Peng、Eirini Kalliamvakou、Peter Cihon、Mert Demirer（2023）。[The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://arxiv.org/abs/2302.06590v1)，arXiv:2302.06590v1。

| 追问 | 在论文中找到的材料 |
| --- | --- |
| 谁被随机分组？ | 2022 年从 Upwork 招募 95 名职业开发者。45 人分到可用 GitHub Copilot 的组，50 人分到对照组。[第 3 页研究设计](https://arxiv.org/pdf/2302.06590v1#page=3)及[第 5 页结果](https://arxiv.org/pdf/2302.06590v1#page=5) |
| 做什么？ | 用 JavaScript 写 HTTP 服务器。计时从个人仓库创建开始，止于首次通过全部 12 项测试的提交。[第 4 页](https://arxiv.org/pdf/2302.06590v1#page=4) |
| 算了谁的时间？ | **限于完成任务的人**，Copilot 组平均 71.17 分钟，对照组 160.89 分钟。作者报告前者耗时少 55.8%。[第 5 页 Results](https://arxiv.org/pdf/2302.06590v1#page=5) |
| 还有什么未知？ | 这项实验没有研究代码质量所受的影响。[第 8 页讨论](https://arxiv.org/pdf/2302.06590v1#page=8) |

**复算**　把对照组平均时间当作分母，用两组平均时间的差除以它。若用 71.17 分钟作分母，回答的会是什么问题？

## B　日常维护熟悉的开源项目

Joel Becker、Nate Rush、Beth Barnes、David Rein（2025）。[Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089v2)，arXiv:2507.09089v2。

| 追问 | 在论文中找到的材料 |
| --- | --- |
| 谁做了多少事？ | 16 名资深开发者处理熟悉仓库中的 246 项任务。分组按任务随机，136 项允许使用 AI，110 项禁用。[第 2 页图 1 下方](https://arxiv.org/pdf/2507.09089v2#page=2)及[第 8 页结果](https://arxiv.org/pdf/2507.09089v2#page=8) |
| 用了什么？ | 使用 2025 年初的工具，主要是 Cursor Pro 搭配 Claude 3.5 或 3.7 Sonnet。被允许使用工具时，开发者仍可自行决定用不用。[第 2 页](https://arxiv.org/pdf/2507.09089v2#page=2)及[第 5 页](https://arxiv.org/pdf/2507.09089v2#page=5) |
| 谁估计省了多久？ | 开发者事前预计少花 24%，事后自估少花 20%。研究者按逐项用时记录估计，允许使用 AI 的任务平均**多花 19%**。[第 2 页图 1](https://arxiv.org/pdf/2507.09089v2#page=2)及[第 8 页结果](https://arxiv.org/pdf/2507.09089v2#page=8) |
| 19% 怎么来的？ | 研究者用开发者逐项报告的实现时间，纳入代码评审前后的工作，并在回归模型中考虑任务难度。[第 6 页第 2.3 节](https://arxiv.org/pdf/2507.09089v2#page=6) |

**辨别**　把“做完以后，整体感觉省了多少时间”和“每个任务分别用时多久”写在两列。哪些数据应该各归哪一列？
