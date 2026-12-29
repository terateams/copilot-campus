# GitHub Copilot 上手单

**上课先选一个入口。** 想边读边写代码，选 VS Code。想同时跟进几个任务，选桌面 App。想在项目目录里跑测试，选 CLI。三者都可以用同一个 GitHub 账号。没有网络或账号时，先打开[夜读计划报名表](../lab/signups.csv)，用纸笔推算有效人数。

## 1　获取使用资格

1. 用自己的 [GitHub 账号](https://github.com/signup)登录。课堂可以先用 [Copilot Free](https://github.com/github-copilot/free_signup)，用量有限，无需购买付费方案。
2. 申请学生权益时，打开 [Education benefits](https://github.com/settings/education/benefits)，点 **Start an application**。按页面要求验证学校邮箱或提交在读证明。材料只交给官方申请页，别贴进聊天或发到班群。[申请条件与证明材料](https://docs.github.com/en/education/about-github-education/github-education-for-students/apply-to-github-education-as-a-student)
3. 获批后回到权益页，在师生免费资源区点 **Learn more**，按提示激活 **Copilot Student**。教育认证与激活分两步完成，权益可能需要几天才显示。若只看到付费结账页，先退出，过几天重试。持续异常再联系 [GitHub Support](https://support.github.com/)。[官方学生激活指南](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students)

## 2　任选一个入口，做同一个小实验

先把课程项目解压到单独文件夹。检查来源和文件内容后，再信任这个目录。第一次练习只需要读文件，暂时不用启动 MCP 服务。

> 请只读 lab/signups.csv。告诉我表头和数据行数，再列出两种会让行数与人数不同的情况。不要改文件、访问外部网站或发送消息。

### VS Code ｜ 边读边问

1. [安装新版 VS Code](https://code.visualstudio.com/download)。自 [1.116 起](https://code.visualstudio.com/updates/v1_116)，标准发行版已内置 GitHub Copilot Chat。
2. 点击底部状态栏的 **Copilot** 图标，或在 **Accounts** 里选 **Sign in to use GitHub Copilot**。用开通权益的 GitHub 账号完成浏览器授权。
3. 在 **File → Open Folder** 打开项目根目录。在 **Chat** 中附上练习 CSV，发送上面的问题。

**检查**　状态栏的 Copilot 应显示已启用。自己数一遍，去掉表头应有 8 行。点状态栏还能查看用量。[VS Code 登录与账户切换](https://code.visualstudio.com/docs/setup/copilot/)

### GitHub Copilot app ｜ 按任务开会话

1. 先在终端输入 `git --version`，没有版本号就[安装 Git](https://github.com/git-guides/install-git)。在 [GitHub Copilot 下载页](https://github.com/features/copilot)找到 **GitHub Copilot Desktop App**，按系统和芯片选择安装包。[桌面版支持 Windows、macOS 和 Linux](https://docs.github.com/en/copilot/concepts/copilot-surfaces/github-copilot-app)。手机端另有 GitHub Mobile。
2. 启动后选 **Sign in to GitHub**。在 **Sessions** 旁点加号，选 **Open local folder**，打开课程项目目录。
3. 新建会话，选中该目录。用 **Plan** 先讨论，或选 **Interactive** 逐步协作，发送练习问题。

**检查**　回答应指出 `student_id` 和 `status` 两列。试问后检查 **Changes**，本次不应产生文件改动。以后需要改代码时，在这里逐行看改动前后的差异。[桌面版快速入门](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app)

### GitHub Copilot CLI ｜ 在终端里工作

打开终端，只执行下表中**一条**适用的安装命令。[系统要求与安装方式](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli)

| 已有环境 | 安装命令 |
| --- | --- |
| Windows，使用 PowerShell 和 WinGet | `winget install GitHub.Copilot` |
| macOS 或 Linux，已装 Homebrew | `brew install --cask copilot-cli` |
| 任意上述系统，已装 Node.js 22 或更新版和 npm | `npm install -g @github/copilot` |

在项目根目录打开新终端，依次运行以下命令。

```sh
copilot --version
copilot
```

核对当前目录后再确认信任。若未登录，在 **Copilot 会话内**输入 `/login`，按提示完成[浏览器授权](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/authenticate-copilot-cli)。设备登录码只在自己的登录页输入，投屏时先暂停共享。

**检查**　输入 `/help` 应出现命令列表。用 `@` 选取练习 CSV，再发同一个问题。能收到与表头相符的回答，才说明本次在线请求成功。按 `Esc` 可中止当前操作。[CLI 快速入门](https://docs.github.com/en/copilot/get-started/cli-quickstart)

## 3　发送之前，检查三件事

- **材料**　练习只用模拟数据。密钥、真实报名名单、未获许可的研究材料都移出练习目录。使用个人 Free 方案时，可在 [Copilot settings](https://github.com/settings/copilot/features) 核对模型训练选项，按需设为 **Disabled**。不同方案的[数据政策](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies)有区别。关闭训练也要遵守学校的数据使用规定。
- **权限**　在 VS Code 的 Copilot 会话里，选手动审批，只启用本题需要的工具。已有规则可能自动放行某些操作。看到请求，先看动作、目标路径及数据去向。确有需要才选 **Allow Once**。统计人数无需上传名单。[工具与权限](https://code.visualstudio.com/docs/agents/run/approvals)
- **结果**　“只读”写进提示词只能表达意图。即使使用 CLI 的 `/plan`，也要检查外部工具的作用。完成后自己检查文件差异，再独立算一次人数。[计划模式的边界](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)

## 4　卡住时，按现象排查

| 现象 | 先检查什么 |
| --- | --- |
| VS Code 看不到 Copilot | 更新标准版，确认设置中的 `chat.disableAIFeatures` 没有开启。若处于受限模式，只在确认项目来源后信任该目录。[官方排错](https://code.visualstudio.com/docs/agents/agent-troubleshooting/troubleshooting) |
| App 可用，CLI 不可用 | 两者的组织权限可分别设置。先核对登录账号，再请管理员检查权限。 |
| 找不到 `copilot` 命令 | 重开终端，确认安装命令成功。使用 npm 时运行 `node -v` 核对版本，并检查 npm 的全局可执行目录是否在 PATH 中。 |
| 回答找不到报名表 | 检查当前目录是否包含 `lab`。重新附上那一份 CSV，先只问表头。 |
| 用量耗尽或校园网不通 | 保留报错，查看 [GitHub 服务状态](https://www.githubstatus.com/)。先与同桌各算一次，比较对“有效报名”的定义，课后再重试。 |
