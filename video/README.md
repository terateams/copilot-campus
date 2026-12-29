# 用 Remotion 把课程做成视频

[全课精编](../media/course.mp4) · [字幕](../media/course.srt) · [逐句口播稿](script.txt) · [石家河 4K](../media/12.mp4)

全课精编约 4 分 41 秒，供复习或课前预览。课堂按 12 个主题分别播放，讲解停顿由教师掌握。每段 19 至 30 秒，30 fps，画面内有中文字幕，音轨为 Qwen3-TTS「口播男声」。未加音乐。

## 青釉瓶这一段如何制作

1. [Blender 工程](../cases/modeling/README.md)中准备剖面、旋转、厚度与倒角。根据建模数据在 Three.js 中录制 900 帧。
2. 打开 [src/index.tsx](src/index.tsx) 的 Part10。每 150 帧切换一个观察角度，瓶口特写对齐第三句旁白。逐帧看尺寸线与字幕是否冲突。
3. 口播以“句”为单位。用本机 qwentts 角色“口播男声”和“口播”风格合成，再用 FFmpeg 的 atempo=1.25 在不升调的情况下提速，修剪首尾并统一响度。成品分句在 public/voice，保留剪辑所需音频。原始音色参考和个人工具环境不随项目分发。

## 编辑与重新渲染

需要 Node.js 22.13+、npm、Python 3、ffmpeg 和 ffprobe。首次安装或下载浏览器需要联网。中文字体建议苹方或微软雅黑。在 video 目录运行。

```sh
npm ci
npm run dev
```

Studio 可选 Part01 至 Part12 或 Course。第 12 章是 3840 × 2160，合辑是 1920 × 1080。改旁白时替换对应 MP3 和 script.txt 中的一行。分章之间保留空行，保持各章句数与镜头一致。重新生成时间表与图后再导出。

```sh
python3 timing.py
node figures.cjs
npm run lint
python3 export.py
```

只渲染一段可用 `npx remotion render src/index.tsx Part10 ../media/10.mp4 --crf=18 --overwrite`。已具备全部短片时用 `python3 export.py --assemble` 更新合辑。字幕时间按句长与标点估分，换词后请试听。

## 画面来源

- [src/art.js](src/art.js) 驱动九段动态图解，按镜头动态绘制，亦生成十二张独立 SVG。
- 07 按 Copilot CLI 的[真实记录](../cases/environment/terminal.txt)重建终端节奏，省去等待和账号信息。
- [09 魔方](../cases/cube/README.md)、[10 青釉瓶](../cases/modeling/README.md)、[12 石家河](../cases/shijiahe/README.md)使用 public/footage 中的实际三维画面。Remotion 合成镜头标注、口播、进度与字幕。
