# 写一个能核查论文的 Skill

“用 AI 写程序可以节省一半时间。”这句话能放进论文吗？

## 先让 Agent 追到原文

在仓库根目录打开 Copilot，给出一句要求。

> 用 research-audit 核查“用 AI 写程序可以节省一半时间”。从 55.8% 追到原文，再找一项开发者反而变慢的研究。列出分母、计时方法和页码，运行复算，最后写两句能放进综述的话。

联网时可分别搜索 `"GitHub Copilot" "55.8%" completion time` 和 `"experienced developers" AI slowdown randomized`。打开 PDF 查结果、脚注和附录，再追到数据仓库。断网时可先读[两张证据卡](evidence.md)，将原文核对标为待办。

[本例的 SKILL.md](../../.github/skills/research-audit/SKILL.md)只有四步。要写自己的版本，在 `.github/skills/` 下新建一个目录，把文件复制为 `SKILL.md`，将 `name` 改成目录名，在 `description` 写何时使用。再把最后一节换成自己的资料位置、检验方法和验收条件。[GitHub 的 Skill 配置说明](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills)

## 用结果检查结论

在仓库根目录运行第一行即可离线复算。第二行会联网读取作者发布的固定版本 CSV，并核对文件指纹和两组统计量。两行都只用 Python 标准库。

```sh
python3 cases/research/verify.py
python3 cases/research/verify.py --online
```

| 核验点 | 原文 | 独立复算 |
| --- | --- | --- |
| A 完成任务者的平均用时 | [第 5 页](https://arxiv.org/pdf/2302.06590v1#page=5)少 55.8% | (160.89 − 71.17) ÷ 160.89 ≈ 55.7648% |
| B 两组平均用时直接相比 | [第 9 页脚注 12](https://arxiv.org/pdf/2507.09089v2#page=9)多 34% | 134.4853 ÷ 100.6087 − 1 ≈ 33.67% |
| B 按论文模型估计 | [附录 D.1](https://arxiv.org/pdf/2507.09089v2#page=28)的模型，[第 8 页](https://arxiv.org/pdf/2507.09089v2#page=8)报告多 19% | 从 [246 项任务](https://github.com/METR/Measuring-Early-2025-AI-on-Exp-OSS-Devs/tree/7ff2d7670235f531dff77eff58355bd77392f396)独立计算回归系数，换算后多 18.84% |

A 只核对论文给出的均值。B 的[作者脚本](https://github.com/METR/Measuring-Early-2025-AI-on-Exp-OSS-Devs/blob/7ff2d7670235f531dff77eff58355bd77392f396/regression.py)调用统计库，[课堂脚本](verify.py)用组内数据先算共同斜率，再计算两组截距差。两种方法核对同一个点估计，本例未复算置信区间。

**可写入综述的两句话**

在一项指定 JavaScript 服务器任务的实验中，完成任务的开发者里，获准使用 Copilot 的一组平均耗时少 55.8%（[Peng 等，2023](https://arxiv.org/pdf/2302.06590v1#page=5)）。另一项针对资深开发者维护熟悉开源项目的实验发现，允许使用 2025 年初的 AI 工具时，估计用时增加 19%（[Becker 等，2025](https://arxiv.org/pdf/2507.09089v2#page=8)）。

B 主要使用 Cursor 与 Claude，可以质疑“所有 AI 编程任务都能省时”的推广。两篇研究的任务、工具和样本都不同，不能据此推算本班学生用 Copilot 会省多少时间。

## 可选扩展 · 把本地证据卡接入 MCP

Skill 规定核查步骤。MCP 在这里提供一个只读工具，按带版本号的论文编号查卡，数据来自同一份 `evidence.md`。查卡本身不联网。先在仓库根目录运行以下命令，使用 Python 3.11 以上版本。首次安装依赖需联网。

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r cases/research/requirements.txt
.venv/bin/python cases/research/check_mcp.py
```

Windows 将 `python3` 换成 `py -3`，将 `.venv/bin/python` 换成 `.venv\Scripts\python.exe`。测试会启动本地服务，依次握手、列出工具、读两张卡，再故意传入未收录的版本。末尾显示“已拒绝”即符合预期。

- **Copilot CLI**　在已克隆的 Git 仓库根目录执行 `.venv/bin/python cases/research/configure_mcp.py` 预览，核对路径后追加 `--write` 新建本机 `.mcp.json`。已有配置会原样保留，此时手动合并预览中的 `researchCards` 到 `mcpServers` 下。重新打开受信任的项目，用 `/mcp` 检查连接。[CLI 配置文档](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers)
- **VS Code**　也可只用[编辑器配置示例](vscode.example.json)，将 `researchCards` 合并到 `.vscode/mcp.json` 的 `servers` 下。Windows 的解释器路径用 `${workspaceFolder}/.venv/Scripts/python.exe`。核对启动命令后再启用服务。[编辑器配置文档](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)

连接后试一句“用 get_evidence 查 2507.09089v2，说明 34% 与 19% 的区别”。在工具调用详情中确认参数和返回的原文链接。

**加自己的论文**　在 `evidence.md` 新增以 `## C　论文标题` 开始的段落，标题中字母后保留全角空格，正文写入带版本号的 arXiv 编号。在 [server.py](server.py) 的 `CARDS` 为该编号添加值 `"C"`，并在 [check_mcp.py](check_mcp.py) 加入能验证该卡内容的数值。重启服务后重新测试。沿用固定文件和编号清单，让工具只读选定的材料。

## 在 Copilot CLI 里实测一次

本次只给临时会话附加上面生成的配置，允许调用一个本地查询工具。工具连接成功，未修改已有客户端配置。课堂可以直接展示这段调用摘录。

| 环节 | 观察结果 |
| --- | --- |
| 发给助手 | 查 2507.09089v2，指出允许用 AI 后多花的百分数和原文定位。 |
| 调用详情 | `researchCards-get_evidence` 接收 `{"paper_id":"2507.09089v2"}`，调用成功。 |
| 助手根据本地卡片作答 | 平均多花 19%。定位到第 2 页图 1 及第 8 页结果。 |
| 人的复核 | 再读第 9 页脚注 12 和附录 D.1。用作者数据重算，调整后 18.84% 可四舍五入为 19%。 |

工具调用成功只能说明读到了这张卡。卡片有错时，回答很可能跟着错。所以检索以后仍要保留回到论文和重算的步骤。
