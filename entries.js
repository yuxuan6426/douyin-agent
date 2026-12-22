window.ENTRIES = [
  {
    "id": "speech",
    "title": "复算一句话的起止时间",
    "en": "Recalculate the speech interval",
    "path": "docs/cases/long.json",
    "anchor": "\"segment_index_1based\": 56",
    "tags": [
      "ASR",
      "speech-56",
      "原生语音",
      "时间码",
      "timing",
      "chunk",
      "300"
    ],
    "evidence": [
      "音频块从 300 秒开始，原生起止为 1,640 和 8,720 毫秒。",
      "The audio chunk starts at 300 s. Native boundaries are 1,640 and 8,720 ms."
    ],
    "request": [
      "用音频块偏移和原生字段复算第 56 段。对照 f00065，分开标注两种时间。",
      "Use the chunk offset and native values to reconstruct segment 56. Compare it with f00065 and label the two clocks separately."
    ],
    "expected": [
      "语音为 301.640–308.720 秒，抽帧在 308.084 秒。",
      "Speech spans 301.640–308.720 s. The frame is at 308.084 s."
    ],
    "command": "python scripts/read_case.py long speech-56",
    "url": "https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/long.json#L77",
    "lookup": "python scripts/reuse.py show speech"
  },
  {
    "id": "frame",
    "title": "区分同名的两张抽帧",
    "en": "Disambiguate two frames with the same ID",
    "path": "docs/cases/long.json",
    "anchor": "\"global_time_seconds\": 308.084",
    "tags": [
      "f00065",
      "公式",
      "抽帧",
      "frame",
      "长视频",
      "短视频",
      "recursive"
    ],
    "evidence": [
      "long 和 short 都有一张 f00065，位置和内容各不相同。",
      "Both long and short contain f00065 at different times in different works."
    ],
    "request": [
      "分别查 long 和 short 的 f00065，列出作品 ID、作者、时刻和观察。",
      "Look up f00065 in long and short. Give both work IDs, authors, frame times and observations."
    ],
    "expected": [
      "两条记录位于 308.084 和 168.764 秒，引用中必须保留案例名。",
      "The records occur at 308.084 and 168.764 s. Keep each case name with the ID."
    ],
    "command": "python scripts/read_case.py long f00065 --markdown",
    "url": "https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/long.json#L38",
    "lookup": "python scripts/reuse.py show frame"
  },
  {
    "id": "bubble",
    "title": "核对角色说了什么",
    "en": "Check the speech bubble",
    "path": "docs/cases/short.json",
    "anchor": "\"id\": \"f00032\"",
    "tags": [
      "f00032",
      "5辆车",
      "排队",
      "递归",
      "recursion",
      "气泡",
      "short"
    ],
    "evidence": [
      "74.738 秒的气泡经原画面抽样复核。",
      "A sampled review checked the speech bubble at 74.738 s."
    ],
    "request": [
      "引用该画面文字，列出复核范围和未核实的语音信息。",
      "Quote the visible bubble and state the review limits and any unverified speech."
    ],
    "expected": [
      "标注画面内容、作者和记录路径，避免把文字当成逐字语音。",
      "Give the visible wording, author and record path. Keep it separate from transcribed speech."
    ],
    "command": "python scripts/read_case.py short f00032 --markdown",
    "url": "https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/short.json#L72",
    "lookup": "python scripts/reuse.py show bubble"
  },
  {
    "id": "image",
    "title": "复核图文里的字符误读",
    "en": "Check a character misreading in an image",
    "path": "docs/cases/note.json",
    "anchor": "\"id\": \"f00001\"",
    "tags": [
      "图片顺序",
      "静态图文",
      "f00001",
      "字母",
      "OCR",
      "image order",
      "note"
    ],
    "evidence": [
      "第 1 图的字母 l 被识别为数字 1，文字摘要记录了更正。",
      "A lowercase l on image 1 was initially mistaken for 1. The record retains the correction."
    ],
    "request": [
      "只比较原有误读与核对后的字符，给出图序与复核限制。",
      "Compare the recorded misreading and correction. Include the image index and limits of the review."
    ],
    "expected": [
      "按序号定位第 1 图，保留静态复核范围。",
      "Use image 1 and state the scope of the visual check."
    ],
    "command": "python scripts/read_case.py note f00001",
    "url": "https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/note.json#L37",
    "lookup": "python scripts/reuse.py show image"
  },
  {
    "id": "coverage",
    "title": "区分音频覆盖和画面抽样",
    "en": "Separate audio coverage from frame sampling",
    "path": "docs/cases/short.json",
    "anchor": "\"native_speech_segments\": 41",
    "tags": [
      "coverage",
      "完整性",
      "174.375",
      "采样帧",
      "转写",
      "音频"
    ],
    "evidence": [
      "这次短视频记录有 41 个语音段和 68 张提交图片。",
      "The short-video case reports 41 speech segments and 68 submitted images."
    ],
    "request": [
      "对照音频覆盖、视觉输入和宿主抽样，不外推成本。",
      "Compare audio coverage, visual submissions and host samples. Avoid cost projections."
    ],
    "expected": [
      "音频覆盖 174.375 秒，人工抽查 6 张关键画面。",
      "Audio covers 174.375 s. Review sampled six key frames."
    ],
    "url": "https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/short.json#L32",
    "lookup": "python scripts/reuse.py show coverage",
    "command": "python scripts/reuse.py show coverage"
  },
  {
    "id": "retention",
    "title": "判断哪些文件应当保留",
    "en": "Check what stays after handoff",
    "path": "scripts/da.py",
    "anchor": "def clean_owned(w,job):",
    "tags": [
      "清理",
      "cleanup_pending",
      "未知文件",
      "原件",
      "ownership",
      "retention"
    ],
    "evidence": [
      "清理只处理路径、归属和摘要均能核对的任务副本。",
      "Cleanup checks paths, ownership and file digests before retiring task copies."
    ],
    "request": [
      "只读对照六种模拟情形，说明哪些会保留副本、哪些需要重新复核。",
      "Inspect the six synthetic scenarios in source. Identify preserved copies and reports requiring a fresh review."
    ],
    "expected": [
      "未登记文件和已修改副本保留，核对回执与任务状态。",
      "Unlisted files and edited copies remain. Compare the task state and receipt."
    ],
    "url": "https://github.com/yuxuan6426/douyin-agent/blob/main/scripts/da.py#L433",
    "lookup": "python scripts/reuse.py show retention",
    "command": "python scripts/reuse.py show retention"
  },
  {
    "id": "recovery",
    "title": "确认恢复后何时能清理",
    "en": "Check the deadline after recovery",
    "path": "scripts/da.py",
    "anchor": "def cleanup(w):",
    "tags": [
      "review_ready",
      "过期",
      "24小时",
      "恢复",
      "expired",
      "原件"
    ],
    "evidence": [
      "旧失败时间不能触发对待复核任务的清理。",
      "An earlier failure deadline cannot retire a job awaiting review."
    ],
    "request": [
      "阅读状态与到期逻辑，区分失败、恢复、清理待处理和完成。",
      "Read the transitions. Distinguish failure, recovery, pending cleanup and completion."
    ],
    "expected": [
      "返回 review_ready 后保留素材，已成功到期清理的回执保持稳定。",
      "Keep media when review resumes. A successful expiry receipt stays stable."
    ],
    "url": "https://github.com/yuxuan6426/douyin-agent/blob/main/scripts/da.py#L543",
    "lookup": "python scripts/reuse.py show recovery",
    "command": "python scripts/reuse.py show recovery"
  },
  {
    "id": "install",
    "title": "为第一次真实分析做准备",
    "en": "Prepare a first real analysis",
    "path": "wiki/shared/install-entry.md",
    "anchor": "Install and configure",
    "tags": [
      "WorkBuddy",
      "Codex",
      "安装",
      "setup",
      "Windows",
      "Agent Plan"
    ],
    "evidence": [
      "独立 Python 3.12、媒体工具、浏览器与服务分别检查。",
      "Check Python 3.12, media tools, the browser and service individually."
    ],
    "request": [
      "只整理准备清单，标明真实素材和收费服务的启动条件。",
      "Prepare a checklist only. Identify when real media and paid services can be used."
    ],
    "expected": [
      "普通配置完成即停。新任务另行核对授权和预览。",
      "Stop after setup. Verify scope and the preview for a new job."
    ],
    "url": "https://github.com/yuxuan6426/douyin-agent/blob/main/wiki/shared/install-entry.md#L4",
    "lookup": "python scripts/reuse.py show install",
    "command": "python scripts/reuse.py show install"
  }
];
