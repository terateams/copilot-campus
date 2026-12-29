# 怎么把建模过程讲成一段 30 秒的短片？

[开场清理电脑](../media/01.mp4) · [引用论文](../media/11.mp4) · [青釉瓶](../media/10.mp4) · [全课回放](../media/course.mp4) · [下载字幕](../media/course.srt) · [读口播稿](script.txt) · [石家河 4K](../media/12.mp4)

这门课有 15 段短片，每段约 24 到 49 秒，连起来是 7 分 32 秒。用的是 Qwen3-TTS 的「口播男声」，**100% 原速**，带中文字幕。课堂上可以讲到哪儿放到哪儿。

## 我怎么安排这六个镜头

第一步，想好哪个地方最难懂。我可以说“给瓶壁加 3 毫米厚度”，可从侧面看，瓶子几乎没变。所以我把第三个镜头放到瓶口上方。现在能看见两道圆圈，它们之间的距离就是瓶壁的厚度。

第二步，分好时间。先画半边轮廓，再让它转一圈。接着看瓶壁、磨圆瓶口、上釉，最后转动瓶子看反光。每一步留五秒，加起来正好半分钟。

第三步，让 Copilot 帮忙写剪辑代码。可以这样说。

> 帮我用 Remotion 做一段 30 秒的建模视频。每秒 30 帧，每个镜头五秒。讲到“瓶壁”时，把镜头切到瓶口上方，再显示厚度。旁白按正常速度放，字幕别挡住尺寸线。

在 [Blender 工程](../cases/modeling/README.md)里做出瓶子的形状，用 Three.js 按实际模型数据画出变化。最后由 Remotion 把画面、标注、口播和字幕放到同一条时间线上。

## 第 3 镜的两版字幕是怎么做的？

[同步对照两版字幕](../cases/agents/compare.html)。在 [CaptionTest.tsx](src/CaptionTest.tsx) 里，两版共用青釉瓶的第 300 到 449 帧和同一段口播。只改变字幕框的位置。停在成片第 14 秒，右侧版挡住了数字，底部版可以看到 3.0 mm。原来的第 10 节成片保持不变。

安装工程依赖后，在 `video` 目录运行以下命令即可重新导出这两段样片。

```sh
npx remotion render src/index.tsx CaptionA ../cases/agents/caption-A.mp4 --crf=17 --audio-bitrate=160k --overwrite
npx remotion render src/index.tsx CaptionB ../cases/agents/caption-B.mp4 --crf=17 --audio-bitrate=160k --overwrite
```

## 课后想改一句话

1. 在 [script.txt](script.txt) 找到这一句。每段之间空一行，每行对应 public/voice 里的一个 MP3。比如第十章第三句用 10-3.mp3。Copilot 简介用 01A，评估与策划用 05A，Agent 比较用 05B。
2. 改完文字，也要换掉对应的录音。这里用本机 qwentts 的「口播男声」和「口播」风格，修剪首尾，统一音量，保留原速。仓库提供剪辑用录音，不包含个人音色参考文件。
3. 五秒钟讲不完，就把句子改短。其他按讲解长短排画面的章节，重新计算时间后会跟着录音调整。

## 重新做出视频

先装好 Node.js 22.13 或更高版本、npm、Python 3、ffmpeg 和 ffprobe。第一次下载依赖和浏览器需要联网。下面的命令都在 video 文件夹里执行。

```sh
npm ci
npm run dev
```

在预览窗口里选 Part01 到 Part12（含 Part01A、Part05A 和 Part05B），可以单独看每一节。选 Course 看整堂课的精编。第 12 章石家河按 3840 × 2160 制作，合辑为 1920 × 1080。

换过文字和声音后，依次更新字幕、课堂图解，检查代码，再输出视频。

```sh
python3 timing.py
node figures.cjs
npm run lint
python3 export.py
```

只改过第十段，可以用 `npx remotion render src/index.tsx Part10 ../media/10.mp4 --crf=18 --overwrite`。已有全部短片时，用 `python3 export.py --assemble` 更新合辑。字幕根据标点和句长分配时间，改完记得播放一次，听听讲到瓶壁的时候，能不能看到瓶口。

## 哪些文件值得打开

- [src/art.js](src/art.js) 画出十五节的图解，也控制图里的文字和线条什么时候出现。
- 第 07 段照着 Copilot CLI [实际执行的命令](../cases/environment/terminal.txt)重做了终端画面，省去了等待时间和账号信息。
- [魔方](../cases/cube/README.md)、[青釉瓶](../cases/modeling/README.md)和[石家河](../cases/shijiahe/README.md)的三维镜头在 public/footage 里。[src/index.tsx](src/index.tsx) 决定每个镜头上方的标题和下方的字幕怎么放。
