# 一条线怎么变成一只青釉瓶？

[播放 30 秒短片](../../media/10.mp4) · [下载 Blender 工程](celadon.blend) · [查看建模脚本](vase.py)

要给同学讲「旋转成形」，可以把动画停在第 10 秒。正面看，瓶子已经成形了。**从瓶口往下看，瓶壁有多厚？**

这时还没有厚度。刚才画的是半边轮廓，绕中轴转一圈，得到的只有一层表面。接着往里加厚 3 毫米，瓶口两边各占 3 毫米，外径 60 毫米，里面的开口就只剩约 54 毫米了。

![从半边轮廓到青釉瓶的六个镜头](shots.jpg)

## 把一个难讲的地方拍清楚

这段视频每 5 秒只讲一个变化。最值得换角度拍的地方是瓶口，正面再多看一遍也看不出厚度。

| 时间 | 看哪里 |
| --- | --- |
| 00–05 秒 | 沿瓶底、瓶腹、瓶颈画到瓶口，只画右半边。 |
| 05–10 秒 | 轮廓绕轴转一圈，瓶底合上，瓶口留空。 |
| 10–15 秒 | 从上往下看，瓶口多了一圈内壁。 |
| 15–20 秒 | 放大瓶口，原来的尖角磨成了圆边。 |
| 20–25 秒 | 加上青釉和灯光，顺着反光看瓶肩的弧度。 |
| 25–30 秒 | 绕瓶一周，检查轮廓和反光有没有突然折断。 |

## 让 Copilot 改一处

> 读一下 vase.py。把瓶身最宽的地方从 146 毫米改到 160 毫米。瓶口和底座都保持原样。先告诉我要改哪几处，在副本里做，再给我看正面和俯视图。

正面量瓶腹，应为 160 毫米。俯视量瓶口，内径仍约 54 毫米。如果连瓶口都变大了，很可能是整个模型都被放大了。

<details>
<summary>课后动手 · 在 Blender 里拆开看，再重做动画</summary>

用 Blender 5.2 打开 `celadon.blend`，选中瓶身。右侧有三道可开关的加工步骤，Blender 把它们叫作「修改器」。从下往上点显示器图标逐个关闭，按 Tab 进入编辑模式就能看到最初的轮廓线。再按 Tab 返回，从上往下逐个打开。

- **Screw** 让轮廓绕竖直的 Z 轴旋转 360°。
- **Solidify** 向内加厚 3 毫米。
- **Bevel** 把瓶口尖角修圆，也叫倒角。

检查 Copilot 改过的脚本时，找 `PROFILE` 里两段曲线相接的地方。瓶腹的半径应从 73 改为 80 毫米。相邻的贝塞尔控制点决定曲线怎么弯，也要一起调整，才能让两段曲线接得平滑。

**先把整个目录复制到练习文件夹。** 在副本中运行以下命令，确保终端能找到 Blender 5.2 的 `blender` 命令。第一条会覆盖当前目录的 `celadon.blend` 和 `sections.json`。第二条重开工程，报告最大直径并检查网格是否闭合。第三条用 Cycles 渲染一张静帧。

```sh
blender --background --factory-startup --python-exit-code 1 --python vase.py
blender --background celadon.blend --python-exit-code 1 --python inspect_model.py
blender --background celadon.blend -o //vase -F PNG -f 1
```

只想重做动画时，可以直接使用附带的截面数据。准备 Node.js 22 或更新版本、Google Chrome 和支持 libx264 的 FFmpeg，在练习文件夹运行以下命令。

```sh
cd film
npm install
npm run render
```

`vase.py` 从 Blender 模型提取截面。`film/studio.mjs` 用 Three.js 把截面转成瓶子，画出尺寸标注和釉面反光。`film/capture.mjs` 把 900 帧按每秒 30 帧编成无声的 `model.mp4`。课堂版再用 Remotion 加入口播和字幕。两套软件处理光照的方式不同，动画与 Blender 静帧的反光会有差别。

</details>
