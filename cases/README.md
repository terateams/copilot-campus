# 八个用 Copilot 做事的例子

想先试一个？打开[三阶魔方](cube/index.html)，点一次 R。右边那层应该转动，步数变成 1。再点三次 R，魔方应该恢复原样，步数变成 4。

为什么要看第一步？就算按钮坏了，按四次之后魔方看起来也和开始时一样。

## 从你想解决的问题开始

| 想做什么 | 先打开看看 |
| --- | --- |
| [小组作业换人接手，怎么让下一位同学知道我们为什么这么选？](knowledge/README.md) | [我们为什么保留原版魔方](knowledge/decision.md) |
| [电脑快满了，哪些文件可以考虑清理？](cutmac/README.md) | [四条模拟记录](cutmac/inventory.json) |
| [第一次跑 Python 作业，怎么知道环境配好了？](environment/README.md) | [看 Copilot 在终端里做了什么](../media/07.mp4) |
| [魔方用上新技术，旧电脑还能玩吗？](github/README.md) | [GitHub 搜索结果](github/search.txt) |
| [怎么写出一个能转、能打乱、能复原的魔方？](cube/README.md) | [离线玩一局](cube/index.html) |
| [画一条线，怎么做出一只立体的瓶子？](modeling/README.md) | [看动画](../media/10.mp4) · [打开 Blender 工程](modeling/celadon.blend) |
| [一篇论文说省时间，另一篇说更费时间，怎么引用？](research/README.md) | [核对两篇论文](research/evidence.md) · [让 Copilot 照着做的步骤](../.github/skills/research-audit/SKILL.md) |
| [做一个能逛的家乡，怎么知道新版本有没有改坏旧场景？](shijiahe/README.md) | [30 秒 4K 短片](../media/12.mp4) · [六个镜头](shijiahe/shots.jpg) |

## 怎么知道 Copilot 做对了？

做之前先写下「我会怎么试，应该看到什么」。把几项检查排成一张表，就有了项目的**验收矩阵**。最后一列留给另一种核对方法，方便同学复查。

| 试什么 | 怎样算通过 | 换个方法核对 |
| --- | --- | --- |
| 连按四次 R | 第一次转动，第四次复原，留下四步记录 | [运行测试](cube/src/logic.test.js)，比较 54 个色片的位置和方向 |
| 算一算完成作业的人平均省了多少时间 | 从 160.89 分钟降到 71.17 分钟，少用约 55.8% | [查论文原文](research/evidence.md)，用计算器算两者之差除以 160.89，再和[脚本结果](research/verify.py)对照 |
| 挑出超过 90 天的缓存和日志 | 只列出 A，电脑里的文件原封不动 | [看清单](cutmac/README.md)，先排除会话和配置，再看天数 |
