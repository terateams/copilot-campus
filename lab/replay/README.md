# 终端回放 · 制作说明

[播放 40 秒投影片](../../media/terminal.mp4)　·　[逐行原始记录](commands.json)　·　[返回实验讲义](../README.md)

| 时间 | 可暂停追问 |
|:---|:---|
| 00:00–00:10 | 初始版仅通过 2/8。哪条一行反例就能推翻它？ |
| 00:10–00:20 | 参考版通过 8/8。直接返回 5 会在哪条用例出错？ |
| 00:20–00:30 | SQLite 从原表算出 5。如果双方对“取消”的理解一样错呢？ |
| 00:30–00:40 | 本地 MCP 客户端也读到 5。为什么不能把它算作第三个独立实现？ |

## 这段画面记录了什么

`capture.py` 在本地伪终端依次启动 7 个真实命令，记录退出码和每行输出到达时的相对毫秒数。画面保留原始输出，另加命令提示符、颜色、注解与停顿。为了教室后排能读清，输入过程采用逐字重放，连续输出的行之间额外留出时间。视频无声，供讲师现场讲解。

末段使用官方 MCP Python SDK 的本地客户端和本地服务，未调用在线 Copilot。输出里的日期是协议版本号。MCP 服务复用参考版的计数函数，SQLite 脚本另行读取 CSV 并独立计算。

## 重新制作（选做）

从仓库根目录执行。重放已有记录只需要 Node.js、Playwright Core、Chromium、支持 libx264 的 FFmpeg 和中文字体。以下示例用于 macOS，Linux 可把 `CHROME_PATH` 改成当地的 Chromium 可执行文件路径。依赖单独放在临时目录。

```sh
BUILD="$(mktemp -d)"
npm install --prefix "$BUILD" playwright-core@1.66.1
export NODE_PATH="$BUILD/node_modules"
export CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
node lab/replay/render.cjs "$BUILD/terminal" --preview
node lab/replay/render.cjs "$BUILD/terminal.mp4"
```

第一条 Node 命令生成四张预览图，第二条生成 1920 × 1080、25 帧/秒的 H.264 视频。确认画面后自行替换项目中的成片。

如需重新采集，先按[实验讲义](../README.md#mcp)准备虚拟环境。在 macOS 或 Linux 的原始项目副本中运行下列命令。若已经修好 starter.py，应从原始副本采集，保留自己的工作成果。

```sh
.venv/bin/python lab/replay/capture.py > "$BUILD/commands.json"
```

先阅读新文件，确认只含课堂样本、测试结果和协议输出，再用它替换 `lab/replay/commands.json` 并运行上面的预览与成片命令。样本结果或日志格式有变化时需同步修改屏幕讲解文字。
