# 用 Remotion 重做这节课

本目录是能独立预览的 Remotion 4 工程。已生成的影片放在上一级 [media/course.mp4](../media/course.mp4)。只想看课可以直接播放。编辑建议 Node.js 22.13+ 或 24，安装依赖和浏览器首次运行需要网络。请使用带简体中文字体的系统。

在仓库根目录运行以下命令。

```sh
cd video
npm ci
npm run dev
```

在 Studio 打开 Course 查看全片，Lesson-01 到 Lesson-12 查看单章，Seats 查看 20 秒无声分镜，CopilotReplay 查看 36 秒真实问答回放。下面两条分别导出第一章和座位练习。

```sh
npx remotion render src/index.tsx Lesson-01 ../media/01.mp4
npx remotion render src/index.tsx Seats ../media/seats.mp4
```

## 对照文件编辑

- [boards.ts](src/boards.ts) 存 48 个镜头的标题和展示数据。[Visual.tsx](src/Visual.tsx) 驱动图表、文字、终端与时间轴。[Seats.tsx](src/Seats.tsx) 是可拆用的座位演示。[index.tsx](src/index.tsx) 注册所有合成。
- [script.txt](script.txt) 每个非空行对应一段旁白，四段一章。[voice/00.mp3](public/voice/00.mp3) 是 48 段已生成的 Qwen3-TTS CustomVoice · Serena 中文语音。改稿后替换同名 MP3，保持顺序与 48 段总数。无需下载模型就能使用现有配音。
- 在本目录运行 `python3 timing.py`，用 FFprobe 读取每个片段，重建帧号、字幕和切分点。画内字幕按句子长度近似分配，重要术语建议试听调整。全片与分章同步导出用 `python3 export.py`，需要 FFmpeg、FFprobe 和可用的 H.264 编码器。导出会替换同名影片，编辑前可另留副本。
- 时长有变化时，同步课件中显示的章节秒数和全片时间。输出后验证 1080p、音轨、读数、字幕和末帧，并用教室设备试播。[CLI 问答回放](src/Cli.tsx)读取 [cli.json](src/cli.json) 里保存的模拟数据和两次原始回复，提示词使用摘录。[终端实测回放](../lab/replay/README.md) 另行制作。

产品操作画面是教学图解，实际界面以登录后的客户端为准。图示和旁白仅用于这套非官方课程。
