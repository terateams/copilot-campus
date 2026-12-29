# GitHub Copilot 工程实践课

[打开在线课件](https://terateams.github.io/copilot-campus/) · [下载离线包](https://github.com/terateams/copilot-campus/archive/refs/heads/main.zip) · [案例目录](cases/README.md) · [十二页图解 PDF](guide/atlas.pdf) · [教师手册](guide/teacher.md) · [讲台速查](guide/lectern.pdf)

我把网页魔方的转动按钮弄坏了。程序检查了一遍，居然说“通过”。

它只看点四次以后，魔方是不是回到了原位。可魔方根本就没动过。

先[打开魔方](https://terateams.github.io/copilot-campus/cases/cube/)，点一下 R，看看右上角那块绿色去了哪里。再问 Copilot，怎样才能让电脑也发现这个错误？这堂课就从这一下开始。

解压后双击根目录的 `index.html`。课件、短片、讲义和三阶魔方可离线使用。安装软件、登录 Copilot、查原文和打开石家河在线导览需要网络。代码示例执行前请先读各目录说明。整个仓库含可编辑视频素材，下载文件较大。

| 课堂主题 | 课程内容 | 讲解与演示 |
| --- | --- | --- |
| 01–04 基础 | [装好 Copilot](guide/setup.md)，让它解释代码，学会说清问题，把[上次的进度](cases/knowledge/README.md)留下来 | 18 分钟 |
| 05–06 扩展和安全 | 用 [Skill](.github/skills/research-audit/SKILL.md) 记下查论文的步骤，用 [MCP](cases/research/README.md) 查笔记，再看 [CutMac](cases/cutmac/README.md) 怎么决定哪些文件能删 | 12 分钟 |
| 07–09 工程实践 | 让助手[把程序跑起来](cases/environment/README.md)，到 [GitHub 找新办法](cases/github/README.md)，动手做个[魔方游戏](cases/cube/README.md) | 29 分钟 |
| 10–12 创作与研究 | [做建模短片](cases/modeling/README.md)，[核对论文里的数字](cases/research/README.md)，看看[石家河](cases/shijiahe/README.md)是怎样一点点建起来的 | 26 分钟 |
| 结尾 | 回到魔方，看看怎样才能发现第一步就错了 | 5 分钟 |

教师主讲共 60 分钟，演示可灵活增减 25 分钟，另留 5 分钟收束。左右箭头翻页，F 全屏，N 讲稿，Q 仓库二维码，Esc 关闭弹窗。

## 成片和源文件

[5 分 25 秒全课回放，男声原速](https://terateams.github.io/copilot-campus/media/course.mp4) · [石家河 30 秒 4K](https://terateams.github.io/copilot-campus/media/12.mp4) · [打开三阶魔方](https://terateams.github.io/copilot-campus/cases/cube/) · [十二张信息图](figures/) · [Remotion 工程与重制方法](video/README.md)

- 内容源在 src/lessons.js，网站无需构建。用 Python 安装 Markdown 后，在仓库根目录运行 `python3 tools/handouts.py` 重建讲义网页。打开 guide/atlas.html 可打印十二页图解。安装 playwright-core 与 Chrome 后可用 node tools/atlas.cjs 更新 PDF。
- 安装 FFmpeg 后，在根目录运行 `python3 tools/check.py` 可核对讲义引用、图表、时间表、视频帧数及音轨。
- 图解源在 video/src/art.js。三维素材与分句音频保存在 video/public，播放用的 MP4 在 media。
- 本项目为独立课程。清理示例使用虚构数据，石家河场景含艺术创作。课堂魔方采用独立实现，项目参考 [KidsLab](https://github.com/talkincode/kidslab)，附 [Three.js 许可](cases/cube/THREE-LICENSE.txt)。论文和开源项目的原始材料分别链接到作者页面。

![仓库二维码](media/repo.png)
