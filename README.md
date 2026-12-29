# GitHub Copilot 大学实作课

**[在线课件](https://terateams.github.io/copilot-campus/)　·　[离线下载 ZIP](https://github.com/terateams/copilot-campus/archive/refs/heads/main.zip)　·　[教师手册](guide/教师手册.md)　·　[一页讲台速查 PDF](guide/讲台速查.pdf)**

今晚自习室收到八条报名记录。你负责回消息，让同学搬几把椅子？先写下数字和理由，再请 Copilot 帮你找出一条能推翻答案的记录。

## 现在就可以开始

- **学生**　打开在线课件，或完整解压 ZIP 后双击根目录的 `index.html`。不用登录即可看课、投票、播放预制短片、核对论文和下载自己的任务单。投票仅在本机展示，请举手参与班级统计。
- **教师**　建议从本地开课。按 **← →** 换章、**F** 全屏、**N** 显示讲师提示、**Q** 展示本仓库二维码，**Esc** 关闭弹层。提示会投到屏幕上。课前先试播[全课精讲](media/course.mp4)和[40 秒终端回放](media/terminal.mp4)。
- **动手实作**　请先看[学生权益与三端安装](guide/安装与排错.md)。实际使用 Copilot 要联网并登录。核心报名实验只用 Python 3.9+ 标准库，MCP 扩展单独安装。全仓库使用虚构报名数据。
- **高效下载**　包含全部视频的项目约 80 MB。网速较慢可只打开在线课件，各章短片按需播放。浏览器中若看到 HTML 源码，请使用上面的在线课件入口。

## 90 分钟课堂路线

| 时间 | 学习任务 | 可带走的成果 |
| --- | --- | --- |
| 00–05 | 看[报名表](lab/signups.csv)，独立投票 | 一个带理由的判断 |
| 05–21 | 任选 VS Code、Copilot app、CLI，限定材料与动作 | 可复用的请求 |
| 21–39 | 修复[报名程序](lab/README.md)，自己填[验收矩阵](lab/acceptance.md)，用 SQL 复算 | 一条能复现的反例 |
| 39–55 | 设计 [Skill](.github/skills/check-signups/SKILL.md)，接入 [MCP 工具](lab/README.md#mcp) | 可核查的工具调用 |
| 55–63 | 判断表格备注里的越权要求 | 一次有理由的拒绝 |
| 63–73 | [两篇论文，四句草稿](research/README.md) | 一句带原文页码的改写 |
| 73–85 | 倒推[20 秒分镜](media/seats.mp4)，给组会留出路程 | 一张可执行的时间表 |
| 85–90 | 同桌交叉验收 | 一份个人任务单 |

## 真实问答里的一个小陷阱

播放[36 秒 Copilot CLI 问答回放](media/copilot.mp4)。暂停在第 10 秒，请同桌找出提示词里泄露答案的地方。仓库保留了[两轮请求、原始回答和复现命令](lab/copilot/README.md)。两轮只提交模拟数据。问题里少一个词，判断结果的方式会有什么变化？

## 先让一个测试失败

在解压后的项目根目录运行。Windows 可以把 `python3` 换成 `py -3`。先运行第一条，保留结果，再分别执行后两条。

```sh
python3 lab/test_signups.py starter
python3 lab/test_signups.py solution
python3 lab/check_sql.py
```

第一条故意失败，修复自己的版本时只改 [starter.py](lab/starter.py)。省略 `starter` 会检查参考实现。没有 Python 环境也可以直接看[终端实测记录](lab/replay/README.md)。

## 视频、源码与资料

[全课精讲 07:46](media/course.mp4)覆盖 12 个主题，配中文合成旁白与画内字幕。[独立字幕](media/course.srt)按旁白段落估时，可继续编辑。[分章短片](media/)每段 33–43 秒。[CLI 问答](media/copilot.mp4)、[终端回放](media/terminal.mp4)和[座位样片](media/seats.mp4)为无声课堂演示。回放使用本地实测输出，输入动画和停顿按讲解节奏重排。产品操作通过文字和动画讲解。

- [Remotion 源码与重制方法](video/README.md)　·　[逐段旁白](video/script.txt)　·　[两篇原始研究的证据卡](research/evidence.md)
- 编辑课程正文用 `src/lessons.js`，交互用 `src/app.js`，样式用 `src/style.css`。课件是纯静态网站，无需构建。修改讲义 Markdown 或 Skill 后，在隔离环境安装 Python 的 `markdown` 包，回到项目根目录运行 `python3 tools/handouts.py` 同步离线版。
- 账号与产品流程见 [GitHub 学生指南](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students)、[VS Code](https://code.visualstudio.com/docs/setup/copilot)、[Copilot app](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app) 和 [CLI](https://docs.github.com/en/copilot/get-started/cli-quickstart)。实际入口、可用工具及额度会随版本、计划和组织策略变化。
