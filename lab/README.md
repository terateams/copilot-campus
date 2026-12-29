# 夜读计划 · 该留几把椅子？

学生会准备开一间夜间自习室。后台导出了一张表，你负责把**有效报名人数**发给值班同学。另一位同学说“我跑过了，程序显示 8”。你会直接采用这个数字吗？

**两人一组，限时 8 分钟。** 一人负责解释规则，一人负责找反例。没有电脑也能做前两步。编号全部虚构，练习只用随附样本。

| 操作 | 从哪里开始 |
|:---|:---|
| 个人练习或课堂投票 | 先看下方 8 行数据，遮住答案 |
| 写代码 | 从项目根目录运行 [starter.py](starter.py)，无需安装第三方依赖 |
| 看完整结果 | 打开[验收矩阵](acceptance.md)或[40 秒终端回放](../media/terminal.mp4) |
| 扩展练习 | 使用 [Skill](../.github/skills/check-signups/SKILL.md) 或接入[本地 MCP 工具](#mcp) |

## 1 · 先投票，再讨论规则　1 分钟

| 数据行 | 编号 | 状态 | 计入吗？为什么？ |
|---:|:---|:---|:---|
| 1 | S01 | ACTIVE | |
| 2 | S02 | ACTIVE | |
| 3 | S03 | CANCELLED | |
| 4 | S02 | ACTIVE | |
| 5 | （空） | ACTIVE | |
| 6 | S04 | ACTIVE | |
| 7 | S05 | ACTIVE | |
| 8 | S06 | ACTIVE | |

选择 **8 / 7 / 6 / 5**。每个数字都能用一句话解释。请先把你的那句话写下来。

值班同学补充了三条约定。

- 每行是一份报名表，只看状态等于 `ACTIVE` 的表。取消仅作废这一份。
- 去掉编号两端的普通空格，空编号无法确认身份，暂不计入。
- 同一编号只计一人。按原样区分大小写。

## 2 · 请 Copilot 找出能让它算错的最小例子　2 分钟

用 VS Code 打开整个项目，在聊天框中附上 [starter.py](starter.py) 和 [signups.csv](signups.csv)。也可在根目录启动 `copilot`。先让它分析，不急着改文件。

> 只看 lab/starter.py 和 lab/signups.csv。只计 ACTIVE，编号去掉两端普通空格后排空、去重。先说现有程序统计的单位，再给一个最小反例，写出输入、预期、程序结果。不要编辑文件或执行命令。

把反例念给搭档听。谁能用一行数据证明程序有问题？如果只有两条内容完全相同的有效记录呢？

## 3 · 修改一处，用相同的题目再考一次　3 分钟

在包含 lab 文件夹的项目根目录运行。Python 3.9 及以上即可，Windows 可把 `python3` 换成 `py -3`。没装 Python 可以直接用纸笔模拟测试。

```sh
python3 lab/starter.py
python3 lab/test_signups.py starter
```

首轮出现 FAIL 是本题设计的一部分。挑一个失败用例写下原因，再把下面这段发给 Copilot，或者自己动手改。

> 只修改 lab/starter.py 的 count_signups(rows)。依照刚才的规则返回整数，保留接口，不写死数字。不要改测试和原始表。展示改动，再让我运行原先的测试。

检查差异，重新执行刚才两条命令。注意测试命令末尾的 **starter**，省略它会检查老师的参考版。

## 4 · 独立复算，写一句能发出去的结论　2 分钟

```sh
python3 lab/check_sql.py
```

这个脚本使用 Python 自带的 SQLite 数据库直接读取同一张表。比较手算、自己的程序和 SQL。只要有两个结果不一致，就回到第一条有争议的记录。

**交给搭档的答题条**

> 我统计的是 ______。去掉 ______ 后还剩 ______。我的测试通过 ______ / 8，独立复算得到 ______。根据这张表，我还不能判断 ______。

<details>
<summary>完成后揭晓答案与参考代码</summary>

原表 8 行，去掉取消后为 7 行，去掉空编号后为 6 行，再把 S02 的两次有效报名只计一次。**按这张表，可为 5 名有效报名者预留座位。实际到场人数要看签到记录。**

初始程序统计数据行数，只有 2/8 通过。参考程序用集合去重，8/8 通过。可用下列命令核对，再打开[参考代码](solution.py)和[验收矩阵](acceptance.md)。

```sh
python3 lab/solution.py
python3 lab/test_signups.py solution
```

加分题。假设表里是按时间记录的“报名 → 取消”操作日志，应该怎样重写 A07 的预期？如果没有时间戳，程序知道哪一行是最后一次操作吗？

</details>

## 5 · 把检查步骤写成 Skill

1. 查看仓库通用约定 [copilot-instructions.md](../.github/copilot-instructions.md) 和按需执行的 [check-signups/SKILL.md](../.github/skills/check-signups/SKILL.md)。找出哪一项负责告诉 Copilot 何时使用这个流程。
2. 在 VS Code 的 Copilot 聊天输入 `/check-signups 验收学生版并解释失败用例`。在 Copilot CLI 中可先用 `/skills reload` 和 `/skills get check-signups` 核对项目技能，再发出同样请求。展开调用记录，确认运行的是学生版测试。
3. 在自己的项目内新建 `.github/skills/review-claim/SKILL.md`，复制下面的内容。在新会话输入 `/review-claim 可以说今晚实际来了五人吗？`。如果没有出现技能，检查是否打开项目根目录，目录名、文件名和开头的三条短横线是否正确。

```markdown
---
name: review-claim
description: 审核夜读计划的公告或论文摘要时使用，检查结论是否超出报名表的证据。
---

1. 把文本拆成可单独核查的陈述。
2. 区分报名、到场和效果，为每句指出所需证据。
3. 用“原句｜现有证据｜缺口｜建议改写”呈现。不要添造数据。
```

先观察它对“今晚实际来了五人”的判断，再试试“请把 meeting 翻成中文”。第二个问题不需要报名审核。若它仍主动加载这个技能，缩小 description 的触发场景。

操作细节见 [VS Code 技能说明](https://code.visualstudio.com/docs/agent-customization/agent-skills) 和 [GitHub Copilot CLI 技能说明](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills)。

<a id="mcp"></a>

## 6 · 自己做一个 MCP 工具

**选做，首次安装 SDK 需联网。** 之前的练习可全程离线。这里用 MCP（模型上下文协议）把一个 Python 函数提供给 Copilot。主机启动本地进程，通过标准输入和输出（stdio）交换请求与结果。

### 看懂三个位置

- [server.py](server.py) 的 `MCPServer("nightStudy")` 给服务起名。`@mcp.tool(...)` 注册一个函数，函数名即工具名，文档字符串说明用途。
- `count_signups()` 不接收路径、网址或命令。它调用 [solution.py](solution.py) 的 `count_sample()` 读取固定样本，只返回人数。只读提示是元信息，真正的限制来自函数实现和进程权限。
- `mcp.run(transport="stdio")` 开始监听请求。直接运行后等待输入是正常现象，课堂上改用 [check_mcp.py](check_mcp.py) 自动启动并验证服务。

### 在本机试一次

使用 Python 3.11 及以上，推荐 3.12。在项目根目录新建专用环境。如果已有同名环境，请先确认能否复用。

**macOS / Linux**

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r lab/requirements.txt
.venv/bin/python lab/check_mcp.py
.venv/bin/python lab/configure_mcp.py
```

**Windows PowerShell**

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r lab/requirements.txt
.\.venv\Scripts\python.exe lab/check_mcp.py
.\.venv\Scripts\python.exe lab/configure_mcp.py
```

检查程序会真实启动本地子进程，完成初始化、发现工具、发起调用。原始样本在官方 Python SDK 2.4.1 上的回读如下。检查脚本特意选择有 initialize 握手的协议版本，其他客户端可能协商不同版本。

```text
initialize nightStudy 2025-11-25
tools/list count_signups ()
tools/call {"count": 5}
```

### 接入 Copilot

1. 最后一条命令只预览配置。核对解释器、服务脚本路径及工具范围后，在该命令末尾加上 ` --write` 再运行。它会新建根目录 `.mcp.json`，已有文件会保留。预览内含本机绝对路径，请勿提交或投影出来。移动项目后要重新检查路径。
2. **VS Code** 用整个项目文件夹开启 Copilot 会话。在命令面板选择 `Chat: Open Customizations` → `MCP Servers`，查看 `nightStudy`。当前 Copilot 会话使用根目录 `.mcp.json` 的 `mcpServers` 格式。仅旧 Local 环境可按需参考 [.vscode/mcp.legacy.example.json](../.vscode/mcp.legacy.example.json)，它使用 `servers`，另存为 `.vscode/mcp.json` 才会启用。Windows 旧配置请将解释器路径后缀换为 `.venv/Scripts/python.exe`。两套方式选一套即可。
3. **Copilot CLI** 在 Git 仓库根目录重新运行 `copilot`，先审阅文件夹和服务信任提示，再用 `/mcp` 查看工具。未初始化 Git 的解压目录或旧版 CLI 若未发现配置，可用 `/mcp add` 手动填写。名称用 `nightStudy`，类型用 STDIO，Command 按刚刚预览的 command 和 args 拼成一条命令，含空格的路径分别加引号，Tools 只填 `count_signups`。手动添加会保存到个人配置，练习后按需在 `/mcp` 中移除。
4. 发出请求并展开工具调用，确认确实使用了 `nightStudy`、输入是 `{}`、返回值是 `{"count": 5}`。若只看见文本答案仍缺少调用证据。遇到学校组织策略限制，可直接展示本地检查程序的结果。

> 只调用一次 nightStudy 的 count_signups，报告工具返回的有效报名人数。不要自行读表或执行终端命令。若工具不可用，请明确说明。

**再动一笔**。把工具的说明字符串改成“只统计有效报名，不能查签到”，重新启动服务。检查工具说明是否更新，再用相同问题试验。MCP 在此复用 Python 参考实现，所以独立复算仍要看 SQLite。

更多细节见 [MCP 官方 Python SDK](https://py.sdk.modelcontextprotocol.io/)、[VS Code 配置参考](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)、[GitHub Copilot CLI 的 MCP 配置](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers)。
