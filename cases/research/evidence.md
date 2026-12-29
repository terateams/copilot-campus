# 两篇论文，为什么一篇说省了时间，另一篇说更慢？

先看两组人各自在做什么。第一篇论文让所有人做同一道编程题，第二篇让开发者继续维护自己熟悉的项目。工作内容和使用的工具都变了。

下面是两篇公开预印本的中文笔记。笔记可以离线读，点页码需要联网。链接都指向本次查阅的版本。

## A　同一份服务器作业

**先看[第 5 页](https://arxiv.org/pdf/2302.06590v1#page=5)的两行数字。** 在做完这道题的人当中，允许用 Copilot 的一组平均花了 71.17 分钟，对照组花了 160.89 分钟。平均少用 89.72 分钟，也就是少了约 55.8%。

| 要查的问题 | 原文怎么说 |
| --- | --- |
| 谁来做题？ | 研究者在 2022 年从 Upwork 招募 95 名职业开发者，随机分成两组。45 人可以用 GitHub Copilot，50 人进入对照组。[第 3 页](https://arxiv.org/pdf/2302.06590v1#page=3)和[第 5 页](https://arxiv.org/pdf/2302.06590v1#page=5) |
| 要做出什么？ | 用 JavaScript 写一个能响应网页请求的程序，也就是 HTTP 服务器。[第 4 页](https://arxiv.org/pdf/2302.06590v1#page=4) |
| 怎样才算做完？ | 从创建个人代码仓库开始计时，直到第一次提交能通过全部 12 项测试的代码。[第 4 页](https://arxiv.org/pdf/2302.06590v1#page=4) |
| 写得快，代码质量也更好吗？ | 这次实验没有研究代码质量。[第 8 页](https://arxiv.org/pdf/2302.06590v1#page=8) |

**算一下。** 问“用 Copilot 少花多少时间”，就拿省下的 89.72 分钟除以对照组的 160.89 分钟。换成除以 71.17 分钟，问的就变成了“对照组多用了多少时间”，答案约为 126.1%。

**出处**　Sida Peng、Eirini Kalliamvakou、Peter Cihon、Mert Demirer（2023）。[The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://arxiv.org/abs/2302.06590v1)，arXiv:2302.06590v1。

## B　日常维护熟悉的开源项目

**先看[第 2 页图 1](https://arxiv.org/pdf/2507.09089v2#page=2)。** 开发者事前预计用 AI 能省 24% 的时间。做完以后，他们仍觉得自己省了 20%。研究者把每项任务记录的时间拿来算，结果方向正好相反，允许用 AI 时估计多花了 **19%**。

| 要查的问题 | 原文怎么说 |
| --- | --- |
| 谁在做什么？ | 16 名资深开发者在熟悉的开源项目中完成了 246 项任务。[第 2 页](https://arxiv.org/pdf/2507.09089v2#page=2) |
| 怎么分组？ | 每项任务随机决定能不能用 AI。136 项允许，110 项禁用。同一个人可以做两种任务。[第 8 页](https://arxiv.org/pdf/2507.09089v2#page=8) |
| 用的是 Copilot 吗？ | 主要用 2025 年初的 Cursor Pro，搭配 Claude 3.5 或 3.7 Sonnet。允许使用时，开发者可以自行决定用不用。[第 2 页](https://arxiv.org/pdf/2507.09089v2#page=2)和[第 5 页](https://arxiv.org/pdf/2507.09089v2#page=5) |
| 时间怎么算？ | 开发者逐项报告用时。研究者把提交代码前的工作和评审后修改的时间都算进去，再考虑任务难度。[第 6 页第 2.3 节](https://arxiv.org/pdf/2507.09089v2#page=6) |

### 为什么脚注里又写了 34%？

[第 9 页脚注 12](https://arxiv.org/pdf/2507.09089v2#page=9)直接比较两组平均用时，允许用 AI 的任务多花了约 34%。但两组任务的难度可能有差别。研究者让开发者事先估计每项任务在不用 AI 时需要多久，再把这个估计作为衡量难度的依据。按论文的统计方法计算，结果是多花约 19%。

### 课后核对这两个数

[课堂脚本](verify.py)读取 [METR 发布的 246 条记录](https://github.com/METR/Measuring-Early-2025-AI-on-Exp-OSS-Devs/tree/7ff2d7670235f531dff77eff58355bd77392f396)。部分任务缺少评审后用时，我们沿用作者的做法，用同组已知的评审后平均用时补上，再加上首次提交评审前的用时。

- 直接比较均值，禁用组为 100.6087 分钟，允许组为 134.4853 分钟。允许组多花 **33.6716%**。
- 按[第 28 页附录 D.1](https://arxiv.org/pdf/2507.09089v2#page=28)的回归方程，对总用时和事先估计的无 AI 用时取自然对数，估计允许组多花 **18.8400%**。

这次核对了两个百分数，没有重算它们的置信区间。

**出处**　Joel Becker、Nate Rush、Beth Barnes、David Rein（2025）。[Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089v2)，arXiv:2507.09089v2。
