# 第一次用 GitHub Copilot

今晚要交视频作业，点了“导出”，电脑提示还差 2 GB。先[打开清理电脑的课堂演示](../cases/cutmac/demo.html)，看看哪几项最占地方。演示只用四条模拟记录，不会碰你电脑里的文件。

**第一次用 Copilot，装 VS Code 就够了。** [下载课程 ZIP](https://github.com/terateams/copilot-campus/archive/refs/heads/main.zip)，完整解压。想再看一次演示，双击 `cases/cutmac/demo.html` 就能打开。

[开场短片](../media/01.mp4) · [在线课件](https://terateams.github.io/copilot-campus/) · [课程仓库](https://github.com/terateams/copilot-campus)

## 打开同一个文件夹，问一句话

1. [注册或登录 GitHub](https://github.com/signup)，先用有用量限制的 [Copilot Free](https://github.com/github-copilot/free_signup)。
2. [下载 VS Code](https://code.visualstudio.com/download)。从 [1.116 版](https://code.visualstudio.com/updates/v1_116)起，标准版已带 Copilot Chat。点底部的 Copilot 图标，用刚才的账号[登录](https://code.visualstudio.com/docs/setup/copilot/)。
3. 点 **文件 → 打开文件夹**，选刚解压出来、里面有 `cases` 的那一层。把左侧的 `cases/cutmac/inventory.json` 拖进聊天框，问它一句。

> 我导出视频还差 2 GB。只看这四条记录，按占用空间从大到小排一下。先查哪一项？别扫描电脑，也别删文件。

**怎么核对？** 对照[四条记录](../cases/cutmac/inventory.json)，顺序应该是 A、C、B、D。A 是 3.2 GB 的缓存，先查它属于哪个软件、能不能重新生成。C 写着“会话”，也就是聊天记录，里面可能有老师的修改意见，得留着。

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

**留意权限。** 这次只看模拟清单。遇到改文件、执行命令或传资料的请求，先停下来。登录码、私人文件和未公开论文别贴进聊天框。[检查工具权限](https://code.visualstudio.com/docs/agents/run/approvals) · [账号设置](https://github.com/settings/copilot/features) · [数据政策](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies)

遇到问题先核对账号和打开的目录，再查 [VS Code 排错](https://code.visualstudio.com/docs/agents/agent-troubleshooting/troubleshooting)或 [GitHub 服务状态](https://www.githubstatus.com/)。
