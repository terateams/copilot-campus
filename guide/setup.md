# 第一次用 GitHub Copilot

**第一次用，装 VS Code 就够了。** 下面拿课堂上的魔方试一次。你可以先玩，再让 Copilot 指给你看，哪几行代码能发现按钮坏了。

## 先把魔方打开

[下载课程 ZIP](https://github.com/terateams/copilot-campus/archive/refs/heads/main.zip)，完整解压。双击 `cases/cube/index.html`，点一下右侧的 **R**，看正面最右一列怎么动。等它停下，再点三次，每次都等它转完。第四次回到了原样。

没带电脑可以先看[课堂短片](../media/09.mp4)。[在线课件](https://terateams.github.io/copilot-campus/) · [课程仓库](https://github.com/terateams/copilot-campus)

## 打开同一个文件夹，问一句话

1. [注册或登录 GitHub](https://github.com/signup)，先用有用量限制的 [Copilot Free](https://github.com/github-copilot/free_signup)。
2. [下载 VS Code](https://code.visualstudio.com/download)。从 [1.116 版](https://code.visualstudio.com/updates/v1_116)起，标准版已带 Copilot Chat。点底部的 Copilot 图标，用刚才的账号[登录](https://code.visualstudio.com/docs/setup/copilot/)。
3. 点 **文件 → 打开文件夹**，选刚解压出来、里面有 `cases` 的那一层。打开左侧的 `cases/cube/src/logic.test.js`，把它拖进聊天框，发送下面这句话。

> 假如我点 R，魔方根本没转，点四次也还是原样。这份文件里，哪一条检查能发现它没转？请用中文解释，只读文件，不要改动或运行代码。

**怎么看它答得对不对？** 看[文件](../cases/cube/src/logic.test.js)里第一条中文说明。它在点一次以后，就检查正面右上角那一格有没有转到顶面。如果回答只说“四次后复原”，它漏掉了关键的一步。

## 课后再看

**学生权益。** 在 [Education benefits](https://github.com/settings/education/benefits) 点 **Start an application**，按[要求](https://docs.github.com/en/education/about-github-education/github-education-for-students/apply-to-github-education-as-a-student)提交在读证明。认证通过后回权益页，点 **Learn more** [激活 Copilot Student](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students)。若只看到付费页，先别付款。过几天再试，仍有问题可找 [GitHub 支持](https://support.github.com/)。

**想把几个项目分开聊？** 先[安装 Git](https://github.com/git-guides/install-git)，再[下载 Copilot 桌面 App](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app)。登录后在 **Sessions** 旁点加号，选 **Open local folder**，打开同一个目录。[桌面版说明](https://docs.github.com/en/copilot/concepts/copilot-surfaces/github-copilot-app)

**已经习惯用终端？** [Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) 在终端里用。下面只选一行。

| 电脑上已有 | 安装命令 |
| --- | --- |
| Windows 的 WinGet | `winget install GitHub.Copilot` |
| macOS 或 Linux 的 Homebrew | `brew install --cask copilot-cli` |
| Node.js 22 或更新版和 npm | `npm install -g @github/copilot` |

在项目目录重开终端，输入 `copilot --version` 查看版本，再输入 `copilot`。未登录时在会话内输入 `/login`，按提示[完成授权](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/authenticate-copilot-cli)。[CLI 入门](https://docs.github.com/en/copilot/get-started/cli-quickstart)

**留意权限。** 这次只读公开代码。遇到改文件、执行命令或传资料的请求，先停下来。登录码、私人文件和未公开论文别贴进聊天框。[检查工具权限](https://code.visualstudio.com/docs/agents/run/approvals) · [账号设置](https://github.com/settings/copilot/features) · [数据政策](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies)

遇到问题先核对账号和打开的目录，再查 [VS Code 排错](https://code.visualstudio.com/docs/agents/agent-troubleshooting/troubleshooting)或 [GitHub 服务状态](https://www.githubstatus.com/)。
