# douyin-agent · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/douyin-agent/) · [JSON](../agent.json)

案例来自 docs/cases 中三份历史复核摘要。时间和观察取自各自记录，原始画面、转写全文与私有请求记录未公开。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Python 3.10+

```sh
python scripts/reuse.py list
python scripts/reuse.py search speech
python scripts/reuse.py show speech
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## speech · 复算一句话的起止时间

用音频块偏移和原生字段复算第 56 段。对照 f00065，分开标注两种时间。

```sh
python scripts/reuse.py show speech
```

音频块从 300 秒开始，原生起止为 1,640 和 8,720 毫秒。 [`docs/cases/long.json`](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/long.json#L77)

语音为 301.640–308.720 秒，抽帧在 308.084 秒。

在根目录复核

```sh
python scripts/read_case.py long speech-56
```


## frame · 区分同名的两张抽帧

分别查 long 和 short 的 f00065，列出作品 ID、作者、时刻和观察。

```sh
python scripts/reuse.py show frame
```

long 和 short 都有一张 f00065，位置和内容各不相同。 [`docs/cases/long.json`](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/long.json#L38)

两条记录位于 308.084 和 168.764 秒，引用中必须保留案例名。

在根目录复核

```sh
python scripts/read_case.py long f00065 --markdown
```


## bubble · 核对角色说了什么

引用该画面文字，列出复核范围和未核实的语音信息。

```sh
python scripts/reuse.py show bubble
```

74.738 秒的气泡经原画面抽样复核。 [`docs/cases/short.json`](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/short.json#L72)

标注画面内容、作者和记录路径，避免把文字当成逐字语音。

在根目录复核

```sh
python scripts/read_case.py short f00032 --markdown
```


## image · 复核图文里的字符误读

只比较原有误读与核对后的字符，给出图序与复核限制。

```sh
python scripts/reuse.py show image
```

第 1 图的字母 l 被识别为数字 1，文字摘要记录了更正。 [`docs/cases/note.json`](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/note.json#L37)

按序号定位第 1 图，保留静态复核范围。

在根目录复核

```sh
python scripts/read_case.py note f00001
```


## coverage · 区分音频覆盖和画面抽样

对照音频覆盖、视觉输入和宿主抽样，不外推成本。

```sh
python scripts/reuse.py show coverage
```

这次短视频记录有 41 个语音段和 68 张提交图片。 [`docs/cases/short.json`](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/short.json#L32)

音频覆盖 174.375 秒，人工抽查 6 张关键画面。


## retention · 判断哪些文件应当保留

只读对照六种模拟情形，说明哪些会保留副本、哪些需要重新复核。

```sh
python scripts/reuse.py show retention
```

清理只处理路径、归属和摘要均能核对的任务副本。 [`scripts/da.py`](https://github.com/yuxuan6426/douyin-agent/blob/main/scripts/da.py#L433)

未登记文件和已修改副本保留，核对回执与任务状态。


## recovery · 确认恢复后何时能清理

阅读状态与到期逻辑，区分失败、恢复、清理待处理和完成。

```sh
python scripts/reuse.py show recovery
```

旧失败时间不能触发对待复核任务的清理。 [`scripts/da.py`](https://github.com/yuxuan6426/douyin-agent/blob/main/scripts/da.py#L543)

返回 review_ready 后保留素材，已成功到期清理的回执保持稳定。


## install · 为第一次真实分析做准备

只整理准备清单，标明真实素材和收费服务的启动条件。

```sh
python scripts/reuse.py show install
```

独立 Python 3.12、媒体工具、浏览器与服务分别检查。 [`wiki/shared/install-entry.md`](https://github.com/yuxuan6426/douyin-agent/blob/main/wiki/shared/install-entry.md#L4)

普通配置完成即停。新任务另行核对授权和预览。

## 使用范围与维护

只查看公开摘要，保持离线。不登录、不取原媒体、不调用付费服务或清理真实工作区。 页面只读已公开的记录。实际处理新作品需要授权、可用素材、宿主复核与用量预览。历史提交次数无法换算成账单。

保持交付白名单与脚本一致，确认原生时序、复核结果和文件清理回执。

原创程序按 MIT 许可，作品及平台权利归原权利人。引用时保留原作者和作品链接。
