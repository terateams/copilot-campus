# 十个用 Copilot 做事的例子

今晚要交视频作业，导出还差 2 GB。先[打开课堂演示](cutmac/demo.html)，把最占空间的排在前面。排在第一位的是 3.2 GB 的缓存。它是哪款软件留下的？光看大小还真不知道。

## 从你想解决的问题开始

| 想做什么 | 先打开看看 |
| --- | --- |
| [电脑快满了，我该先查什么？](cutmac/README.md) | [先看清理演示](cutmac/demo.html) · [四条模拟记录](cutmac/inventory.json) |
| [换个对话，怎么让 Copilot 接着上次做？](knowledge/README.md) | [上次查到哪一步](cutmac/decision.md) |
| [做 30 秒的 Remotion 动画，先试哪一镜？](planning/README.md) | [评估与策划 Skill](../.github/skills/assess-and-plan/SKILL.md) · [看 5 秒样片](planning/sample.mp4) · [两小时的安排](../media/05A.mp4) |
| [用哪个 Agent 做这支 Remotion 短片？](agents/README.md) | [看选型图和比较表](../index.html#05B) · [对照两版字幕](agents/compare.html) · [49 秒讲解](../media/05B.mp4) |
| [第一次跑 Python 作业，怎么知道环境配好了？](environment/README.md) | [看 Copilot 在终端里做了什么](../media/07.mp4) |
| [魔方用上新技术，旧电脑还能玩吗？](github/README.md) | [GitHub 搜索结果](github/search.txt) · [我们为什么保留原版魔方](knowledge/decision.md) |
| [怎么写出一个能转、能打乱、能复原的魔方？](cube/README.md) | [离线玩一局](cube/index.html) |
| [画一条线，怎么做出一只立体的瓶子？](modeling/README.md) | [看动画](../media/10.mp4) · [打开 Blender 工程](modeling/celadon.blend) |
| [论文里说省了一半时间，我的作业也能这么快吗？](research/README.md) | [核对两篇论文](research/evidence.md) · [让 Copilot 照着做的步骤](../.github/skills/research-audit/SKILL.md) |
| [做一个能逛的家乡，怎么知道新版本有没有改坏旧场景？](shijiahe/README.md) | [30 秒 4K 短片](../media/12.mp4) · [六个镜头](shijiahe/shots.jpg) |

## 怎么知道 Copilot 做对了？

做之前先写下「我会怎么试，应该看到什么」。把几项检查排成一张表，就有了项目的**验收矩阵**。最后一列留给另一种核对方法，方便同学复查。

| 试什么 | 怎样算通过 | 换个方法核对 |
| --- | --- | --- |
| 挑出超过 90 天的缓存和日志 | 只列出 A，电脑里的文件原封不动 | [看清单](cutmac/README.md)，先排除会话和配置，再看天数 |
| 连按四次 R | 第一次转动，第四次复原，留下四步记录 | [照着步骤运行测试](cube/README.md)，比较 54 个色片的位置和方向 |
| 只看做完同一道编程题的人，两组平均用时差多少？ | 对照组 160.89 分钟，允许用 Copilot 的一组 71.17 分钟，少用约 55.8% | [查论文原文](research/evidence.md)，用计算器算两者之差除以 160.89，再运行[复算脚本](research/verify.py)对照 |
