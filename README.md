# GitHub Copilot 工程实践课

[打开在线课件](https://terateams.github.io/copilot-campus/) · [下载离线包](https://github.com/terateams/copilot-campus/archive/refs/heads/main.zip) · [案例目录](cases/README.md) · [十二页图解 PDF](guide/atlas.pdf) · [教师手册](guide/teacher.md) · [讲台速查](guide/lectern.pdf)

这门课从一个简单问题开始。交给编程助手的工作，怎么知道它真的做对了？用魔方的四次转动、论文里的两组数字和长期项目里的同一个机位，练习给自己的判断找证据。

解压后双击根目录的 `index.html`。课件、短片、讲义和三阶魔方可离线使用。安装软件、登录 Copilot、查原文和打开石家河在线导览需要网络。代码示例执行前请先读各目录说明。整个仓库含可编辑视频素材，下载文件较大。

| 课堂主题 | 课程内容 | 讲解与演示 |
| --- | --- | --- |
| 01–04 基础 | 工作方式、[账号与安装](guide/setup.md)、提示词与验收、[本地知识库](cases/knowledge/README.md) | 18 分钟 |
| 05–06 扩展和安全 | 自定义 [Skill](.github/skills/research-audit/SKILL.md) 和 [MCP 工具](cases/research/README.md)、[CutMac](cases/cutmac/README.md) | 12 分钟 |
| 07–09 工程实践 | [Agent 建环境](cases/environment/README.md)、[GitHub 搜索与 WebGPU](cases/github/README.md)、[Three.js 魔方](cases/cube/README.md) | 29 分钟 |
| 10–12 创作与研究 | [青釉瓶](cases/modeling/README.md)、[论文验证](cases/research/README.md)、[石家河](cases/shijiahe/README.md) | 26 分钟 |
| 结尾 | 用自己的项目练习给出标准、保存依据、独立复核 | 5 分钟 |

教师主讲共 60 分钟，演示可灵活增减 25 分钟，另留 5 分钟收束。左右箭头翻页，F 全屏，N 讲稿，Q 仓库二维码，Esc 关闭弹窗。

## 成片和源文件

[全课精编](https://terateams.github.io/copilot-campus/media/course.mp4) · [石家河 30 秒 4K](https://terateams.github.io/copilot-campus/media/12.mp4) · [打开三阶魔方](https://terateams.github.io/copilot-campus/cases/cube/) · [十二张信息图](figures/) · [Remotion 工程与重制方法](video/README.md)

- 内容源在 src/lessons.js，网站无需构建。用 Python 安装 Markdown 后，在仓库根目录运行 `python3 tools/handouts.py` 重建讲义网页。打开 guide/atlas.html 可打印十二页图解。安装 playwright-core 与 Chrome 后可用 node tools/atlas.cjs 更新 PDF。
- 安装 FFmpeg 后，在根目录运行 `python3 tools/check.py` 可核对讲义引用、图表、时间表、视频帧数及音轨。
- 图解源在 video/src/art.js。三维素材与分句音频保存在 video/public，播放用的 MP4 在 media。
- 本项目为独立课程。清理示例使用虚构数据，石家河场景含艺术创作。课堂魔方采用独立实现，项目参考 [KidsLab](https://github.com/talkincode/kidslab)，附 [Three.js 许可](cases/cube/THREE-LICENSE.txt)。论文和开源项目的原始材料分别链接到作者页面。

![仓库二维码](media/repo.png)
