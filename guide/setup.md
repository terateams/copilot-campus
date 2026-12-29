# 第一次用 GitHub Copilot

**第一次用，先装 VS Code 就够了。** 今晚要交视频作业，导出还差 2 GB。我们给 Copilot 看[四条模拟记录](../cases/cutmac/inventory.json)，请它找出最占地方的一项。

[重看课堂演示](../cases/cutmac/demo.html) · [在线课件](https://terateams.github.io/copilot-campus/) · [课程仓库](https://github.com/terateams/copilot-campus)

## 先问一句，看看结果对不对

1. [登录 GitHub](https://github.com/login)。还没有账号，点 **Create an account** 注册。
2. [下载并打开 VS Code](https://code.visualstudio.com/download)。点顶部的 **Sign In** 或底部的 Copilot 图标，[用同一个账号登录](https://code.visualstudio.com/docs/setup/copilot)。符合条件的账号可以先用 [Copilot Free](https://github.com/github-copilot/signup)，每月有用量限制。
3. [打开聊天框](https://code.visualstudio.com/docs/agents/run/chat-view)。Windows 和 Linux 按 `Ctrl + Alt + I`，Mac 按 `Control + Command + I`。
4. 在[账号与安装](../index.html#02)点“可以这样问”，复制问题和四条记录，粘进聊天框。也可以打开[模拟清单](../cases/cutmac/inventory.json)，配合下面这句话使用。已下载课件的同学可以直接把 `cases/cutmac/inventory.json` 拖进聊天框。

> 我导出视频还差 2 GB。只看这四条记录，按占用空间从大到小排一下。先查哪一项？别扫描电脑，也别删文件。

**怎么核对？** 对照[四条记录](../cases/cutmac/inventory.json)，顺序应该是 A、C、B、D。A 是 3.2 GB 的缓存，先查它属于哪个软件、能不能重新生成。C 写着“会话”，也就是聊天记录，里面可能有老师的修改意见，得留着。

**想继续做后面的案例？** [下载完整课件 ZIP](https://github.com/terateams/copilot-campus/archive/refs/heads/main.zip) 并解压。在 VS Code 里点 **文件 → 打开文件夹**，选能直接看到 `cases` 和 `index.html` 的那一层。

## 课后再看

**学生权益。** 在 [Education benefits](https://github.com/settings/education/benefits) 点 **Start an application**，按[要求](https://docs.github.com/en/education/about-github-education/github-education-for-students/apply-to-github-education-as-a-student)提交在读证明。认证通过后回权益页，点 **Learn more** [激活 Copilot Student](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students)。若只看到付费页，先别付款。过几天再试，仍有问题可找 [GitHub 支持](https://support.github.com/)。

**想把几个项目分开聊？** 先[安装 Git](https://github.com/git-guides/install-git)，再[下载 Copilot 桌面 App](https://github.com/features/copilot)。登录后在 **Sessions** 旁点加号，选 **Open local folder**，打开刚才的课件文件夹。[桌面版入门](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app)

**已经习惯用终端？** 按下表选一条命令[安装 Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli)。Windows 用 PowerShell，Mac 建议使用 macOS 14 或更新版本。

| 电脑上已有 | 安装命令 |
| --- | --- |
| Windows 的 WinGet | `winget install GitHub.Copilot` |
| macOS 或 Linux 的 Homebrew | `brew install --cask copilot-cli` |
| Node.js 22 或更新版和 npm | `npm install -g @github/copilot` |

在课件文件夹里新开一个终端，输入 `copilot --version` 查看版本，再输入 `copilot`。未登录时在会话内输入 `/login`，按提示[完成授权](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/authenticate-copilot-cli)。[CLI 入门](https://docs.github.com/en/copilot/get-started/cli-quickstart)

<a id="permissions"></a>

**留意权限。** 这次只看模拟清单。遇到改文件、执行命令或传资料的请求，先停下来。登录码、私人文件和未公开论文别贴进聊天框。[检查工具权限](https://code.visualstudio.com/docs/agents/run/approvals) · [账号设置](https://github.com/settings/copilot/features) · [数据政策](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies)

遇到问题先核对账号和打开的目录，再查 [VS Code 排错](https://code.visualstudio.com/docs/agents/agent-troubleshooting/troubleshooting)或 [GitHub 服务状态](https://www.githubstatus.com/)。
