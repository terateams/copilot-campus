# 把仓库用作知识库

把 GitHub 仓库克隆为本地文件夹，就同时有了可搜索的材料和可回看的历史。下面的命令需要已安装 Git。已有同名目录时换一个空的父目录。

```sh
git clone https://github.com/terateams/copilot-campus.git
cd copilot-campus
git log -5 --oneline
```

用 VS Code 或 Copilot App 打开目录，也可以在目录里运行已安装的 `copilot`。从 ZIP 打开也能读这些文件，但没有提交历史。

## 让新会话接手

> 先读课程说明、魔方测试和渲染器决策。用文件路径回答，已经验证了什么，哪些结果仍然缺证据？

沿着[案例索引](../README.md)找到[魔方逻辑测试](../cube/src/logic.test.js)和[渲染器选择](decision.md)。如果回答声称换用 WebGPU 会更快，回到决策记录检查是否有测量值。

## 自己建一个项目

第 04 节图中的 cube-lab 是目录设计示例。可以先建 README.md，写一个目标和通过条件。以后把操作放进 cases，选择原因放进 decisions，反例写进 tests，重复研究流程再整理为 .github/skills/ 中的技能。用 Git 记录有意义的更改，提交前检查差异。个人笔记、账号、未公开论文和私密文件要单独存放。
