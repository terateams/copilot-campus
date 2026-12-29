# 两小时的作业，一小时就能写完？

假设我每天晚上七点开始做作业，查资料、写代码、写报告，九点交。现在我听说有篇论文发现，用 Copilot 能省一半时间。那我今天八点就能交了吗？

**光看这篇论文，算不出来。** 它测了做一道编程题的时间。查资料要多久、报告怎么写，这两件事作者都没测。

## 把课程论文里的一句话改准确

我原来写的是“用 Copilot 做作业能省一半时间”。我会把它贴给 Copilot，接着问一句。

> 帮我查 Peng 等人 2023 年那篇研究 Copilot 的论文。谁参加了实验？做了什么？作者比较了哪些人的用时？告诉我在哪一页。我的句子里，哪几个字是我自己加的？

我自己打开原文，先核对两处。

| 翻到哪一页 | 读到了什么 | 我的句子该怎么改 |
| --- | --- | --- |
| [第 3 页](https://arxiv.org/pdf/2302.06590v1#page=3) | 职业程序员做同一道编程题，要写一个能响应网页请求的程序。 | 把“做作业”改成“做这道编程题”。 |
| [第 5 页](https://arxiv.org/pdf/2302.06590v1#page=5) | 搜索 *Conditioning on completing the task*，意思是只比较做完这道题的人。 | 加上“在完成这道题的程序员中”，还要说明比的是两组的平均用时。 |

**改完的句子可以直接读一遍。**

> 在完成这道编程题的程序员中，允许使用 GitHub Copilot 的一组平均用时比对照组少了 55.8%（[Peng 等，2023，第 5 页](https://arxiv.org/pdf/2302.06590v1#page=5)）。

最容易看漏的是“做作业”三个字。论文里的数字抄对了，我却把它用到了作者没研究过的事情上。

[看 30 秒短片](../../media/11.mp4) · [看这篇论文和另一项研究的笔记](evidence.md) · [看我们怎么写查论文的 Skill](../../.github/skills/research-audit/SKILL.md)

## 课后选读

<details>
<summary>再找一篇结论不同的研究，看看两篇怎么放在一起写</summary>

两篇都能引用，关键是交代清楚谁在做什么。先打开[两篇论文的笔记](evidence.md)，看看两项实验各自让开发者做了什么。

| 第一篇 | 第二篇 |
| --- | --- |
| 职业开发者做同一道编程题 | 资深开发者维护自己熟悉的开源项目 |
| 用的是 GitHub Copilot | 主要用 Cursor 和 Claude |
| 只比较做完题的人，允许用 Copilot 的一组平均耗时少 55.8% | 按每项任务的用时和难度估算，允许用 AI 时耗时多 19% |

两项研究都没有测你们班的课程作业，拿其中一个百分数来预测全班能省多久，依据还不够。

## 让 Copilot 帮你找原文

在课程文件夹里打开 Copilot，试着这样说。

> 用 research-audit 查一下“用 AI 写程序能省一半时间”这句话。找到 55.8% 的出处，再找一篇用了 AI 反而更慢的研究。告诉我页码、怎么算的，最后写两句话放进综述。

我们把平时查论文的步骤写进一个文件，给它取名 **research-audit**。Copilot 可以反复照着这些步骤做，这就是一个 **Skill**。打开[这份文件](../../.github/skills/research-audit/SKILL.md)，就能看到它会提醒助手去找原文、查反例、重算数字，再动笔。

联网搜索时，可以分别试 `"GitHub Copilot" "55.8%" completion time` 和 `"experienced developers" AI slowdown randomized`。找到论文后打开正文，看结果、脚注和附录。断网时先读本地笔记，把还没看的原文标出来。

## 综述里可以这样写

在一项用 JavaScript 编写服务器的实验中，研究者比较了完成任务的开发者，发现允许使用 Copilot 的一组平均少用 55.8% 的时间（[Peng 等，2023](https://arxiv.org/pdf/2302.06590v1#page=5)）。在另一项实验中，资深开发者维护自己熟悉的开源项目，研究者估计允许使用 2025 年初的 AI 工具时，完成任务所需的时间增加了 19%（[Becker 等，2025](https://arxiv.org/pdf/2507.09089v2#page=8)）。

</details>

<details>
<summary>查到 19% 以后，为什么还要往下翻一页？怎样自己验算？</summary>

我们在 Copilot 的命令行里实际问过一次。它通过一个叫 `get_evidence` 的工具，按论文编号翻出了本地笔记。让 Copilot 调用这种自定义工具，用的就是 **MCP** 这套通信规则。

| 当时做了什么 | 看到什么 |
| --- | --- |
| 请 Copilot 查 2507.09089v2，找出多花了多少时间、写在哪一页 | 工具 `researchCards-get_evidence` 收到 `{"paper_id":"2507.09089v2"}`，查询成功。 |
| 看 Copilot 的回答 | 多花 19%，见第 2 页图 1 和第 8 页研究结果。 |
| 自己翻到[第 9 页脚注 12](https://arxiv.org/pdf/2507.09089v2#page=9) | 同一篇论文还写了 34%。直接比较两组的平均用时，得到的就是这个数。 |
| 看[附录 D.1](https://arxiv.org/pdf/2507.09089v2#page=28)，用作者的数据再算一次 | 按论文的方法把任务难度考虑进去，结果是 18.84%，四舍五入就是 19%。 |

这次只在临时会话中接入了这一个本地查询工具，已有的客户端配置没有改动。工具读的是我们写的笔记。万一笔记抄错了，Copilot 也可能跟着答错，所以还得看原文。

### 自己把数字算一遍

在仓库根目录运行第一行，电脑用已整理好的数字离线计算。第二行会联网读取作者发布的数据，核对文件版本和两组统计量。两行都只用 Python 自带的功能。Windows 把 `python3` 换成 `py -3`。

```sh
python3 cases/research/verify.py
python3 cases/research/verify.py --online
```

| 要检查什么 | 论文里的数字 | 本次计算 |
| --- | --- | --- |
| 第一篇，两组完成者平均用时相差多少 | [第 5 页](https://arxiv.org/pdf/2302.06590v1#page=5)少 55.8% | (160.89 − 71.17) ÷ 160.89 ≈ 55.7648% |
| 第二篇，直接比较两组平均用时 | [第 9 页脚注 12](https://arxiv.org/pdf/2507.09089v2#page=9)多 34% | 134.4853 ÷ 100.6087 − 1 ≈ 33.67% |
| 第二篇，按作者的统计模型计算 | [第 8 页](https://arxiv.org/pdf/2507.09089v2#page=8)多 19% | 根据 [246 项任务的数据](https://github.com/METR/Measuring-Early-2025-AI-on-Exp-OSS-Devs/tree/7ff2d7670235f531dff77eff58355bd77392f396)计算回归系数，换算后多 18.84% |

第一篇只核对了作者公布的两个均值。第二篇的[作者脚本](https://github.com/METR/Measuring-Early-2025-AI-on-Exp-OSS-Devs/blob/7ff2d7670235f531dff77eff58355bd77392f396/regression.py)使用统计软件包，[课堂脚本](verify.py)用同一模型，先算出两组共同的斜率，再求两组截距之差。这次核对的是估计值，没重算置信区间。

</details>

## 自己写一个查论文的 Skill

1. 在 `.github/skills/` 下建一个目录，例如 `my-paper-check`。
2. 把[示例](../../.github/skills/research-audit/SKILL.md)复制进去，文件名保留 `SKILL.md`。把 `name` 改为目录名，在 `description` 里写什么时候用它。
3. 把最后一节换成自己的做法。比如“每张图都要能找到原始数据，图上的百分数要能重新算出来”。再写清数据放在哪、运行哪个脚本、怎样核对结果。

具体格式见 [GitHub 的 Skill 配置说明](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills)。

## 让 Copilot 按编号查你的笔记

### 先试试工具能否工作

准备 Python 3.11 或更新版本，在仓库根目录运行下面三行。第一次安装依赖需要联网。查笔记只读本地的 `evidence.md`。

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r cases/research/requirements.txt
.venv/bin/python cases/research/check_mcp.py
```

Windows 用户在整个练习中把 `python3` 换为 `py -3`，把 `.venv/bin/python` 换为 `.\.venv\Scripts\python.exe`。

测试会启动本地服务，连接后列出工具、查两篇论文，再故意输入一个没收录的版本。最后一行显示“已拒绝”，说明它能识别不在清单里的版本。

### 选一个常用的入口接上工具

- **Copilot CLI**　在克隆下来的 Git 仓库根目录执行 `.venv/bin/python cases/research/configure_mcp.py` 看配置。确认路径后，在同一条命令末尾加 `--write` 新建本机 `.mcp.json`。已有文件会保留，请手动把预览里的 `researchCards` 加到 `mcpServers` 下。重新打开受信任的项目，用 `/mcp` 检查连接。参见 [CLI 配置文档](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers)。
- **VS Code**　把[编辑器配置示例](vscode.example.json)中的 `researchCards` 加到 `.vscode/mcp.json` 的 `servers` 下。Windows 的解释器路径用 `${workspaceFolder}/.venv/Scripts/python.exe`。核对启动命令后再启用服务。参见 [编辑器配置文档](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)。

连上以后，试着问“用 get_evidence 查 2302.06590v1，参加实验的是谁？在哪一页能确认？”展开工具调用详情，看看传入的编号和返回的论文链接是否对应。

### 添一篇自己的论文

在 `evidence.md` 里另起一段，标题写成 `## C　论文标题`，字母后保留一个全角空格。正文写上带版本号的 arXiv 编号。在 [server.py](server.py) 的 `CARDS` 里给这个编号填上 `"C"`。在 [check_mcp.py](check_mcp.py) 里加上编号和这篇论文特有的数值。重启服务，重新测试。这样工具仍然只会读取清单中指定的笔记。
