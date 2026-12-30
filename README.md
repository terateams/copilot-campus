# GitHub Copilot 工程实践课

[打开在线课件](https://copilot-study.talkincode.net/) · [下载离线包](https://github.com/terateams/copilot-campus/archive/refs/heads/main.zip) · [案例目录](cases/README.md) · [十五页图解 PDF](guide/atlas.pdf) · [教师手册](guide/teacher.md) · [讲台速查](guide/lectern.pdf)

今晚要交视频作业，片子剪完了，点一下“导出”，硬盘还差 2 GB。下载文件夹里最大的几个文件，全是自己拍回来的素材。先从哪里查？

我做了个清理电脑的工具，叫 CutMac。今天就拿它举个例子，给 GitHub Copilot 看一张清单，让它帮我找出最占地方的那一项。[打开清理演示](https://copilot-study.talkincode.net/cases/cutmac/demo.html)，点“按占用排序”，再点“查看建议”。演示只用四条模拟记录，不会读取你的电脑文件。

解压后双击根目录的 `index.html`。课件、短片、讲义和三阶魔方可离线使用。安装软件、登录 Copilot、查原文和打开石家河在线导览需要网络。代码示例执行前请先读各目录说明。整个仓库含可编辑视频素材，下载文件较大。

| 课堂主题 | 课程内容 | 讲解与演示 |
| --- | --- | --- |
| 01–04 基础 | [认识 Copilot 和 Agent](https://copilot-study.talkincode.net/?v=8#01A)，[装好 Copilot](guide/setup.md)，让它读清单，说清想腾出多少空间，把[上次的进度](cases/knowledge/README.md)留下来 | 18 分钟 |
| 05–06 扩展和安全 | 用 [Skill](.github/skills/research-audit/SKILL.md) 记下查论文的步骤，用 [MCP](cases/research/README.md) 查笔记，用[评估与策划](cases/planning/README.md)安排一支 30 秒的 Remotion 建模短片，[比较五种 Agent](cases/agents/README.md)，再看[操作权限](cases/cutmac/README.md) | 15 分钟 |
| 07–09 工程实践 | 让助手[把程序跑起来](cases/environment/README.md)，到 [GitHub 找新办法](cases/github/README.md)，动手做个[魔方游戏](cases/cube/README.md) | 26 分钟 |
| 10–12 创作与研究 | [做建模短片](cases/modeling/README.md)，[把论文里的一句话写准确](cases/research/README.md)，看看[石家河](cases/shijiahe/README.md)是怎样一点点建起来的 | 26 分钟 |
| 结尾 | 回到剪辑软件，怎么确认真的可以交作业了？ | 5 分钟 |

教师主讲共 60 分钟，演示可灵活增减 25 分钟，另留 5 分钟收束。左右箭头翻页，F 全屏，V 播本节短片，N 看讲稿和时间安排，Q 分享在线课件或仓库，Esc 关闭弹窗。

点课件或讲义里带点线的术语，或按 G 搜索。点图可以放大，手机竖屏时可左右滑动。按 Esc 返回释义，再按一次关闭。正文、图解和搜索都能离线使用。

词表的 51 张 [AI 生成信息图](figures/terms/)按术语 ID 保存为 WebP，点开时才加载。可以对照[生图提示词](figures/terms/prompts.md)和 [术语释义](src/terms-data.js)修改单张图。课堂插图用于解释原理，软件界面和实验数据请对照各章案例。

- [01A GitHub Copilot 简介](https://copilot-study.talkincode.net/?v=8#01A) · [功能图](figures/01A-copilot.svg) · [Agent 工作原理图](figures/01A-agent.svg)
- [05A 评估与策划](https://copilot-study.talkincode.net/?v=8#05A) · [5 秒样片](https://copilot-study.talkincode.net/cases/planning/sample.mp4) · [通用 Skill](.github/skills/assess-and-plan/SKILL.md) · [下载可解压到项目的 Skill](https://copilot-study.talkincode.net/cases/planning/assess-and-plan.zip)
- [05B Agent 比较](https://copilot-study.talkincode.net/?v=8#05B) · [青釉瓶第三镜的两版字幕](https://copilot-study.talkincode.net/cases/agents/compare.html) · [Codex、OpenCode、Pi、DSH、Claude 的比较和接入说明](cases/agents/README.md)

## 成片和源文件

[7 分 32 秒短片合集，男声原速](https://copilot-study.talkincode.net/media/course.mp4?v=8) · [石家河 30 秒 4K](https://copilot-study.talkincode.net/media/12.mp4) · [打开三阶魔方](https://copilot-study.talkincode.net/cases/cube/) · [各章信息图](figures/) · [Remotion 工程与重制方法](video/README.md)

- 内容源在 src/lessons.js，网站无需构建。用 Python 安装 Markdown 后，在仓库根目录运行 `python3 tools/handouts.py` 重建讲义网页。打开 guide/atlas.html 可打印十五页图解。安装 playwright-core 与 Chrome 后可用 node tools/atlas.cjs 更新 PDF。
- 安装 FFmpeg 后，在根目录运行 `python3 tools/check.py` 可核对讲义引用、图表、时间表、视频帧数及音轨。
- 图解源在 video/src/art.js。三维素材与分句音频保存在 video/public，播放用的 MP4 在 media。
- 本项目为独立课程。清理示例使用虚构数据，石家河场景含艺术创作。课堂魔方采用独立实现，项目参考 [KidsLab](https://github.com/talkincode/kidslab)，附 [Three.js 许可](cases/cube/THREE-LICENSE.txt)。论文和开源项目的原始材料分别链接到作者页面。

![仓库二维码](media/repo.png)
