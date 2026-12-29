# 青釉瓶的旋转成形

[播放 30 秒短片](../../media/10.mp4) · [下载 Blender 工程](celadon.blend) · [查看建模脚本](vase.py)

**一条线绕轴一周，为什么还做不出能装水的瓶子？** 旋转生成的是曲面。俯视瓶口，才能看出外壁和内壁之间有没有厚度。

![从半边轮廓到青瓷瓶的六个镜头](shots.jpg)

## 课堂演示

在 Blender 5.2 打开 `celadon.blend`，选中瓶身。按顺序关闭右侧修改器的显示器图标，从最下面的 Bevel 开始。按 Tab 进入编辑模式查看轮廓线，再按 Tab 返回，从上到下逐项开启。

| 时间 | 画面 | 看哪里 |
| --- | --- | --- |
| 00–05 秒 | 从瓶底画到瓶口 | 只画轴线右侧的轮廓，起点落在轴线上 |
| 05–10 秒 | Screw 绕 Z 轴旋转 360° | 底部收在中心，顶部保留开口 |
| 10–15 秒 | Solidify 向内加厚 3 mm | 外径保持 60 mm，内径约 54 mm |
| 15–20 秒 | Bevel 给瓶口倒角 | 放大截面，观察两侧尖角怎样过渡成圆弧 |
| 20–25 秒 | 施青釉，加入长条柔光 | 反光带能显示瓶肩的曲率变化 |
| 25–30 秒 | 环绕观察 | 瓶身轮廓与高光是否连续 |

## 给 Copilot 的任务

> 读一下 vase.py。保持瓶口和底座不变，把瓶腹最大直径从 146 毫米改成 160 毫米。先指出哪些贝塞尔控制点需要一起改，再生成新工程，用正视图和俯视图核对尺寸。

验收时要求两份证据。先看脚本差异，瓶腹两段曲线的连接点和相邻控制点应一起移动。再用 Blender 测量成品，最大直径应为 160 mm，开口内径仍约 54 mm。只看漂亮的渲染图，无法确定尺寸。

## 可选复现

把本目录复制到练习文件夹，在副本里运行以下命令。需要把 Blender 5.2 的可执行程序加入 PATH。第一条会重建并覆盖当前文件夹的 `celadon.blend` 和 `sections.json`，第二条重新打开工程，输出最大直径并检查网格是否闭合，第三条用 Cycles 渲染一张静帧。

```sh
blender --background --factory-startup --python-exit-code 1 --python vase.py
blender --background celadon.blend --python-exit-code 1 --python inspect_model.py
blender --background celadon.blend -o //vase -F PNG -f 1
```

要重录镜头，请准备 Node.js 22 或更新版本、Google Chrome 和支持 libx264 的 FFmpeg。原始截面数据已附在目录中，可以直接运行。

```sh
cd film
npm install
npm run render
```

`vase.py` 从 Blender 修改器计算后的网格提取截面。`film/studio.mjs` 用 Three.js 还原旋转体、演示参数变化，并绘制标注和釉面反射。`film/capture.mjs` 把 900 帧按 30 fps 编成无声 `model.mp4`。课堂版另用 Remotion 加入口播和字幕。实时材质与 Blender 的 Cycles 静帧会有光照差异。
