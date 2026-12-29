# GitHub Copilot 工程案例

下表按课堂顺序排列。完整下载后，先看每个目录的说明和成片，再选择是否执行代码。联网、安装依赖与需要本机授权的操作在各案例中单独说明。

| 场景 | 可以打开的成果 | 验收问题 |
| --- | --- | --- |
| [仓库即知识库](knowledge/README.md) | [一份决策记录](knowledge/decision.md) | 换人接手，能找到选择的理由吗？ |
| [CutMac](cutmac/README.md) | [只读样本](cutmac/inventory.json) | 为什么候选 3.2 GB，实际释放 0 GB？ |
| [开发环境](environment/README.md) | [Agent 命令回放](../media/07.mp4) | 运行测试的解释器来自哪里？ |
| [GitHub 搜索与 WebGPU](github/README.md) | [实际搜索结果](github/search.txt) | 入口已发布，项目是否就能切换？ |
| [Three.js 魔方](cube/README.md) | [打开离线游戏](cube/index.html) | 怎样排除按钮根本没有响应？ |
| [青釉瓶建模](modeling/README.md) | [30 秒动画](../media/10.mp4) · [Blender 工程](modeling/celadon.blend) | 瓶壁厚度应该从哪一面检查？ |
| [研究写作与复算](research/README.md) | [两篇论文的证据卡](research/evidence.md) · [Skill](../.github/skills/research-audit/SKILL.md) | 同一批数据为什么报告两个比例？ |
| [石家河里 · 2046](shijiahe/README.md) | [30 秒 4K 片](../media/12.mp4) · [分镜](shijiahe/shots.jpg) | 换到手机画幅，水岸交界是否仍然正确？ |

## 一个通用的验收矩阵

先写出能让结果失败的条件。助手的“已完成”只是一条待核实的陈述。

| 要求 | 操作和输入 | 通过条件 | 第二种核对方法 | 证据 |
| --- | --- | --- | --- | --- |
| 转动正确 | 从复原态单按 R，再按三次 | 第一次改变，第四次归位 | 比较 54 个色片的位置与朝向 | [逻辑测试](cube/src/logic.test.js)与六面观察 |
| 用时降幅准确 | 读取论文 A 两组完成者均值 | 以对照组为分母，约 55.8% | 手算与独立脚本对照 | [原文定位](research/evidence.md)与[计算脚本](research/verify.py) |
| 清理范围准确 | 给出四类元数据 | 只有 A 进入候选，文件零变动 | 手动按类型与天数排除 | [策略与样本](cutmac/README.md) |
