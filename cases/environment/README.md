# 拿到同学的代码，怎么让它在我的电脑上跑起来？

同学发来两个 Python 文件，说它们能算出论文里的 **55.8%**。换到你的电脑上，怎么知道它们真能跑？

先看[命令回放](../../media/07.mp4)的最后几行。Copilot 在终端里建了一个文件夹，还跑了一次测试。[实际运行记录](terminal.txt)里有三处值得看。

| 屏幕上出现什么 | 能看出什么 |
| --- | --- |
| `.venv/bin/python -m unittest -v` | 这次用的是项目文件夹里的 Python。 |
| `Ran 1 test` 和 `OK` | 找到了一项测试，而且通过了。 |
| `[exit 0]` | 命令正常结束。这里的 0 是程序报告的退出码。 |

打开[测试文件](test_duration.py)，里面只有一道计算题。对照组平均花 160.89 分钟，另一组花 71.17 分钟，算出来确实少了约 55.8%。这两个数从哪里来，还得顺着[研究笔记](../research/evidence.md)去看[原论文第 5 页](https://arxiv.org/pdf/2302.06590v1#page=5)。

## 怎么让 Copilot 动手？

在解压后的课程包里找到 `cases/environment`。把 [verify.py](verify.py) 和 [test_duration.py](test_duration.py) 一起复制到空文件夹，读一遍代码，再用 Copilot 打开这个新文件夹。

> 看看电脑上有没有 Python 3。只在当前文件夹建一个名叫 .venv 的虚拟环境，运行 verify.py，把实际执行的命令和测试结果给我看。不要联网装东西，也不要改系统设置。需要额外权限时先停下。

这里的 **Agent** 指能替你执行这些操作的助手。**虚拟环境** 就是为这个项目单独准备的一套 Python 和配套的包，方便不同项目用不同版本。

每次确认前，看清它要执行哪条命令、会改哪里的文件。虚拟环境里的程序仍然能读写你有权访问的文件，所以也要检查脚本内容。

## 课后自己跑一遍

在刚才放入两个文件的目录打开终端。下面三行依次检查版本、创建 `.venv`、运行测试。[verify.py](verify.py) 会找到刚建好的环境，再用里面的 Python 运行测试。

```sh
python3 --version
python3 -m venv .venv
python3 verify.py
```

需要已安装带 `venv` 的 Python 3。Windows 把 `python3` 换成 `py -3`。如果提示缺少 `venv`，先按本机系统的 Python 官方安装说明补齐。本次回放使用 macOS 上的 Copilot CLI，缩短了等待时间，省略了会话编号和本机路径。
