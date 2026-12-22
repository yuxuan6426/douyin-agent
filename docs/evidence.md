# 把视频笔记写成可以回查的引用

[English](evidence.en.md) · [交互演示](https://yuxuan6426.github.io/douyin-agent/) · [中文首页](../README.md)

写课件或研究笔记时，想引用一句讲解，先确认依据来自画面、声音还是原帖的某一张图。这里用三份已经公开的复核摘要练习。原始媒体已清理，可以检查记录的内部一致性和出处。重新判断画面细节需要另行取得授权素材。

## 用两条记录解释同一句话

使用当前源码和 Python 3.10 或更高版本。在仓库根目录运行，无需安装依赖或获取账号。第一条列出全部 15 条记录，第二条定位讲解的语音，第三条导出相同主题的画面观察。

```sh
python scripts/read_case.py
python scripts/read_case.py long speech-56
python scripts/read_case.py long f00065 --markdown
```

| 要核对的内容 | 证据 | 能够说明什么 |
| --- | --- | --- |
| 什么时候讲到递推关系 | [long / speech-56](cases/long.json) | 第 2 段从 300 秒起。原生起止为 1,640 和 8,720 毫秒，加上偏移得到 301.640–308.720 秒。 |
| 什么时候看到公式 | [long / f00065](cases/long.zh.md) | 308.084 秒这张抽帧能看到公式。只有一个画面时刻，不能从中推算说话起止。 |
| 队首给出了什么回答 | [short / f00032](cases/short.zh.md) | 74.738 秒的气泡由宿主复核过，和逐字语音分开引用。 |
| 哪个字母认错了 | [note / f00001](cases/note.zh.md) | 第 1 张图片中小写字母 l 被当成数字 1。静态图文按图序定位。 |

每条引用同时保留案例名和编号。`short f00065` 指向另一条作品的 168.764 秒。`speech-56` 根据该段在原记录中从 1 开始的序号生成。输出的 `record` 在文件路径后附 JSON Pointer，数组下标从 0 开始。原摘要提供图片摘要值时随引用返回，仅供对照，当前版本没有原图可重新验算。

[下载引用](https://yuxuan6426.github.io/douyin-agent/#evidence)可直接得到 UTF-8 Markdown。命令行则输出到终端，添加 `--lang en` 切换语言。历史提交次数、图片数与音频秒数只描述各自任务。费用请看服务方实际结算。

## 交付前的检查

已按[安装说明](../wiki/zh-CN/operations/install.md)准备独立 Python 3.12 环境时，在仓库根目录用该解释器运行 `python scripts/rehearse.py`。这项练习在一次性目录里生成 48 × 48 像素的纯色图片，演示导入、核对像素、记录复核结果和清理。退出时移除整套模拟目录。输出描述退出前的状态。无外部服务、用户素材或真实任务目录。

- 复核记录仍匹配报告，且文件未变动，任务可进入 `completed`。用户导入原件和文字记录保留。
- 登记副本已被修改，或还有未登记的文件，状态为 `cleanup_pending`。查看 `cleanup.json` 的具体条目。先辨认文件和所有权，保留有价值的修改。
- 报告为空、复核后改稿，或旧任务恢复到待复核状态，样例保留副本等待核对。修订后再复核，并按[任务流程](../wiki/zh-CN/operations/workflow.md)核对回执。
- 需要处理新的素材时另行确认授权，先检查完整性和用量预览。待核实的收费请求继续保留原占用，按[恢复说明](../wiki/zh-CN/operations/recovery.md)处理。

[本次检查范围](../wiki/shared/acceptance/overview.md) · [来源与许可](../THIRD_PARTY_NOTICES.md)
