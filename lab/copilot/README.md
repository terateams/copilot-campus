# 两次真实的 GitHub Copilot CLI 问答

先看[36 秒回放](../../media/copilot.mp4)。只给同桌看[第一轮提问](question.txt)，圈出一个可能会影响回答的词。再看[第一轮原始回答](output.txt)。哪些信息来自文件，哪些可能来自你的暗示？

## 第二轮，撤掉暗示

两轮实验都使用同一张 8 行合成报名表。每次都开全新的 CLI 请求，把问题和 CSV 作为一段纯文本输入，不给它执行命令的权限。第一轮要求解释“不计入的三条数据”，无意中告诉了模型该排除几条。第二轮撤掉这个数量，明确数据行编号，放宽行数限制，保留同样的计数规则。对照[第二轮提问](blind.txt)和[原始回答](blind-output.txt)。

两次均答 5，第二次还指出第 4 行与第 2 行重复。两轮的措辞和输出格式一起变化，不能把差异都归因于一个词。再次提问也没有换算法。最后用 [SQL](../check_sql.py) 复算，或请没看过回答的人手算。

## 复现

课堂记录使用 GitHub Copilot CLI 0.0.422。macOS 或 Linux 已安装并登录后，在项目根目录运行下列命令。CLI 需要网络，按账号计划计量。不希望使用在线额度时直接阅读原始记录。不同版本可先看 `copilot --help`，或在新对话中粘贴上述两个文本文件。

```sh
copilot --no-custom-instructions --no-auto-update --disable-builtin-mcps --available-tools --no-ask-user --no-color -s -p "$(cat lab/copilot/question.txt)"
copilot --no-custom-instructions --no-auto-update --disable-builtin-mcps --available-tools --no-ask-user --no-color -s -p "$(cat lab/copilot/blind.txt)"
```

影片是对两次原始问答的动画回放。按阅读速度重排，保留回答原文，只突出提示词中需要讨论的句子，不展示登录、个人路径和账户信息。一次记录不能保证下次会返回相同措辞。
