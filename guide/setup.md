# GitHub Copilot 上手单

**先选一个入口。** 在编辑器里读代码用 VS Code，同时跟进几个项目用 Copilot 桌面 App，习惯在终端工作用 Copilot CLI。课堂不需要现场登录。课后用自己的账号完成下面一次只读练习即可。

[在线课件](https://terateams.github.io/copilot-campus/) · [下载项目 ZIP](https://github.com/terateams/copilot-campus/archive/refs/heads/main.zip) · [课程仓库](https://github.com/terateams/copilot-campus)

## 1　获取使用资格

1. 登录或[注册 GitHub 账号](https://github.com/signup)。可以先开通有用量限制的 [Copilot Free](https://github.com/github-copilot/free_signup)，做练习无需先购买付费方案。
2. 想申请学生权益，进入 [Education benefits](https://github.com/settings/education/benefits)，选择 **Start an application**。按要求验证学校邮箱或提交在读证明。证明材料只交给官方申请页。[申请条件与材料](https://docs.github.com/en/education/about-github-education/github-education-for-students/apply-to-github-education-as-a-student)
3. 教育认证通过后，回到权益页，在师生免费资源区点 **Learn more**，按提示激活 **Copilot Student**。如果只显示付费结账页，先退出，等几天再试。仍未恢复可联系 [GitHub Support](https://support.github.com/)。[官方学生激活指南](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students)

## 2　准备同一个问题

把 ZIP 完整解压到单独的文件夹。找到与 `index.html` 同级的 `cases` 目录，打开[用时测试](../cases/environment/test_duration.py)。第一次只需要读这四行代码，不用安装 Python、运行命令或启用 MCP。

> 只读 cases/environment/test_duration.py。71.17 和 160.89 哪个是分母？这个公式算的是谁相对谁少用了多少时间？只凭文件能确定两组人的身份吗？不要改文件、运行命令或访问其他资料。

## 3　选择一个入口

### VS Code ｜ 读代码

1. [安装最新版 VS Code](https://code.visualstudio.com/download)。从 [1.116 版](https://code.visualstudio.com/updates/v1_116) 开始，标准发行版内置 GitHub Copilot Chat。
2. 从状态栏的 Copilot 图标或 **Accounts** 菜单进入登录流程。用开通 Copilot 的 GitHub 账号完成浏览器授权。[登录与账户切换](https://code.visualstudio.com/docs/setup/copilot/)
3. 通过 **File → Open Folder** 打开课程根目录，在 Chat 中附上 `test_duration.py`。选择手动审批，关闭这次不用的工具，再发上面的问题。查看返回的算式，确认文件没有改动。

### GitHub Copilot app ｜ 按项目分会话

1. 在终端运行 `git --version`。若未安装，先按[官方指南安装 Git](https://github.com/git-guides/install-git)。通过[桌面版快速入门](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app)的下载按钮选择适合系统和芯片的安装包。
2. 启动后选 **Sign in to GitHub**。在侧栏 **Sessions** 旁新建会话，选 **Open local folder**，打开课程根目录。
3. 确认会话里的项目名称，发送同一问题。回复后检查文件差异。以后同时处理多个项目时，每个项目单独建会话。[桌面版说明](https://docs.github.com/en/copilot/concepts/copilot-surfaces/github-copilot-app)

### GitHub Copilot CLI ｜ 在终端工作

在终端里只选一条适合本机的命令。[系统要求与安装方式](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli)

| 已有环境 | 安装命令 |
| --- | --- |
| Windows，使用 WinGet | `winget install GitHub.Copilot` |
| macOS 或 Linux，已装 Homebrew | `brew install --cask copilot-cli` |
| 已装 Node.js 22 或更新版本和 npm | `npm install -g @github/copilot` |

在课程根目录开一个新终端，依次运行以下命令。

```sh
copilot --version
copilot
```

确认目录和来源可信再继续。若未登录，在 **Copilot 会话内**输入 `/login`，按提示完成[浏览器授权](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/authenticate-copilot-cli)。投屏时暂停共享，设备登录码只填在自己的登录页。随后发送练习问题。[CLI 快速入门](https://docs.github.com/en/copilot/get-started/cli-quickstart)

## 4　核对这次回答

- **检查算式。** 分母是 160.89。先算差值 89.72，再算 `89.72 ÷ 160.89 × 100%`，保留一位小数得到 55.8%。即 71.17 相比 160.89 少了 55.8%。
- **检查证据。** 测试文件只给出数字和期望结果。它没写组名、单位或研究对象。另读[证据卡 A](../cases/research/evidence.md)，才能确认这两个数分别是完成任务的 Copilot 组和对照组的平均用时，单位为分钟。
- **检查动作。** 对照练习前后的文件。这次不需要运行测试、安装依赖或写入文件。在 VS Code 中，手动审批仍可能受已有放行规则影响。看到请求时先核对动作、路径与数据去向。[工具与审批](https://code.visualstudio.com/docs/agents/run/approvals)

## 5　常见问题

| 现象 | 处理方法 |
| --- | --- |
| VS Code 看不到 Copilot | 更新标准版，检查设置 `chat.disableAIFeatures` 和账号权限。[官方排错](https://code.visualstudio.com/docs/agents/agent-troubleshooting/troubleshooting) |
| App 可用，CLI 不可用 | 先核对账号。学校或组织可分别管理两种入口的权限。 |
| 终端找不到 `copilot` | 重开终端。用 npm 安装的同学可用 `node -v` 检查版本，再检查全局可执行目录是否在 PATH 中。 |
| 找不到测试文件 | 确认打开的是包含 `cases` 的文件夹，重新附上 `test_duration.py`。 |
| 用量耗尽或网络中断 | 用文本编辑器读测试，在计算器复算。联网后查看 [GitHub 服务状态](https://www.githubstatus.com/)和账号用量。 |

**换成自己的项目时**，先移出密钥、个人信息和未获授权的研究材料。按学校规定处理数据，需要时到 [Copilot 设置](https://github.com/settings/copilot/features)核对个人数据选项。[不同方案的数据政策](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies)
