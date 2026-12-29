# GitHub Copilot 大学实作课

**[在线课件](https://terateams.github.io/copilot-campus/)　·　[离线下载 ZIP](https://github.com/terateams/copilot-campus/archive/refs/heads/main.zip)　·　[教师手册](guide/teacher.md)　·　[一页讲台速查 PDF](guide/lectern.pdf)**

GitHub Copilot 是一款 AI 编程助手。这里用一次 VS Code 演示，讲清怎样补全代码、提问和检查结果，再用论文、软件、视频和日程四个场景展示实际用法。

## 打开课件

- **课堂演示**　直接打开在线课件，或完整解压 ZIP 后双击根目录的 `index.html`。推荐从本地讲课。学生听课无需登录或安装软件。
- **快捷键**　**← →** 换章，**F** 全屏，**N** 查看讲师提示，**Q** 展示仓库二维码，**Esc** 关闭弹层。讲师提示会显示在投影上。
- **网络备用**　现场仅需演示一次 VS Code 的只读提问。响应较慢时可以直接播放[两次真实 CLI 问答](media/copilot.mp4)。其他短片已随课件保存。
- **课后自学**　[学生权益与三端安装](guide/setup.md)　·　[报名实验和 Skill、MCP](lab/README.md)　·　[两篇真实论文的核查练习](research/README.md)。在线使用 Copilot 需要账号和网络，课堂数据均为合成样本。

## 课堂路线

90 分钟时段内，主讲约 60 分钟，余下 30 分钟可用于演示、设备调整和机动。安装命令、详细配置与源码留作课后资料。

| 时间 | 主题 | 讲解重点 |
| --- | --- | --- |
| 00–20 | 认识 Copilot、获取与安装、基本操作 | 介绍 VS Code、Copilot app、CLI。用一份模拟表演示第一次提问。 |
| 20–29 | Skill 和 MCP | 把重复步骤写成技能，再用一个只读工具取回结果。 |
| 29–36 | 安全与授权 | 识别夹在数据里的越权指令，保护资料，检查改动。 |
| 36–41 | 论文与研究 | 回到原文查研究对象、样本与指标。 |
| 41–51 | 开发、验收矩阵、交叉验证 | 报名表的 8 条记录如何算出 5 人，如何证明程序可靠。 |
| 51–58 | 制作视频、日常辅助 | 20 秒分镜和有路程约束的时间表。 |
| 58–60 | 使用小结 | 说清任务、管好权限、自己验收。 |

## 课后复现

播放[36 秒 Copilot CLI 问答回放](media/copilot.mp4)。暂停在第 10 秒，观察提示词里泄露答案的地方。仓库保留了[两轮请求、原始回答和复现命令](lab/copilot/README.md)。两轮只提交模拟数据。问题里少一个词，判断结果的方式会有什么变化？

## 先让一个测试失败

在解压后的项目根目录运行。Windows 可以把 `python3` 换成 `py -3`。先运行第一条，保留结果，再分别执行后两条。

```sh
python3 lab/test_signups.py starter
python3 lab/test_signups.py solution
python3 lab/check_sql.py
```

第一条故意失败，修复自己的版本时只改 [starter.py](lab/starter.py)。省略 `starter` 会检查参考实现。没有 Python 环境也可以直接看[终端实测记录](lab/replay/README.md)。

## 视频、源码与资料

[全课精讲 08:06](media/course.mp4)覆盖 12 个主题，配中文合成旁白与画内字幕。[独立字幕](media/course.srt)按旁白段落估时，可继续编辑。[分章短片](media/)每段 36–45 秒。[CLI 问答](media/copilot.mp4)、[终端回放](media/terminal.mp4)和[座位样片](media/seats.mp4)为无声课堂演示。回放使用本地实测输出，输入动画和停顿按讲解节奏重排。产品操作通过文字和动画讲解。

- [Remotion 源码与重制方法](video/README.md)　·　[逐段旁白](video/script.txt)　·　[两篇原始研究的证据卡](research/evidence.md)
- 编辑课程正文用 `src/lessons.js`，交互用 `src/app.js`，样式用 `src/style.css`。课件是纯静态网站，无需构建。修改讲义 Markdown 或 Skill 后，在隔离环境安装 Python 的 `markdown` 包，回到项目根目录运行 `python3 tools/handouts.py` 同步离线版。
- 账号与产品流程见 [GitHub 学生指南](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students)、[VS Code](https://code.visualstudio.com/docs/setup/copilot)、[Copilot app](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app) 和 [CLI](https://docs.github.com/en/copilot/get-started/cli-quickstart)。实际入口、可用工具及额度会随版本、计划和组织策略变化。
