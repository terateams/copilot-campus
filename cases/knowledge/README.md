# 换个对话，怎么让 Copilot 接着上次做？

上次导出视频还差 2 GB。过了两周，聊天窗口也关了。那份 3.2 GB 的缓存到底删了没有？

我在项目里留了[一条记录](../cutmac/decision.md)。用 VS Code 或 Copilot App 打开课程文件夹，新开一个对话，试着这样问。

> 先读 cases/cutmac/decision.md。上次腾出了多少空间？接下来该查什么？把你看到的文件名告诉我。

## 第 4 节用到的三个文件

| 文件 | 打开能看到什么 |
| --- | --- |
| [inventory.json](../cutmac/inventory.json) | 四条模拟记录。A 占了 3.2 GB。 |
| [decision.md](../cutmac/decision.md) | 上次没删文件。下次先查 A 属于哪个软件，能不能重新生成。 |
| [review.mjs](../cutmac/review.mjs) | 第 6 节再看这段程序，弄清楚它怎么挑出超过 90 天的缓存和日志。 |

如果它说“已经腾出 3.2 GB”，让它指给你看，哪一行写了已经删掉。记录里写的是 **0 GB**。

## 我会把知识库放在 GitHub 上

把仓库拉到电脑上，就是一个能打开、能搜索的文件夹。把实验结果和当时的理由写在一起，换人、换电脑、换对话，都可以从同一份记录接着做。用 Git 还能回头看每次改了什么。

## 课后建自己的文件夹

已安装 Git 的同学可以执行下面三行，依次下载课程仓库、进入目录、查看最近五次提交。已有同名文件夹时，换个空目录再开始。下载 ZIP 也能读材料，只是里面没有提交历史。

```sh
git clone https://github.com/terateams/copilot-campus.git
cd copilot-campus
git log -5 --oneline
```

刚开始只要写好 `README.md`，讲清楚想做什么。每次做完就补几句，写下做了什么、为什么、下回从哪儿接着做。每次提交前看一遍改动，账号资料、私人笔记和未公开的论文别传到公开仓库。

## 第 8 节再试一次

打开[魔方实验](../github/README.md)，让 Copilot 查查上次为什么没换画图方式。用[测试代码](../cube/src/logic.test.js)和[当时的记录](decision.md)核对。两种方式都能让魔方转动、复原。教室电脑上哪种更流畅，当时还没测过。
