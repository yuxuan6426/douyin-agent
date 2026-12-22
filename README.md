# douyin-agent

[English](README.en.md) · [产品与用法](https://yuxuan6426.github.io/douyin-agent/) · [检索与复用](docs/agent.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg">
  <img src="docs/reuse/cover-zh-light.svg" width="100%" alt="视频与图文证据复核 · 301.640 — 308.720 s">
</picture>

由 Codex、WorkBuddy 等桌面 Agent 编排的多平台视频与图文理解技能。提供主题、分享链接或本地素材，核对作品、取得完整媒体，交给火山 Agent Plan 转写和理解，复核后留下 Markdown/JSON 并清理任务媒体。

## 给视频和图文笔记留下可核对的出处

从一条讲解追到它出现的画面、原生语音区间或图片序号。对照三份公开复核记录，存下一条带出处的 Markdown 引用，再看交付时哪些文件会留下。

**不需要账号即可试用**　[核对语音时间](https://yuxuan6426.github.io/douyin-agent/#clocks) · [下载一条引用](https://yuxuan6426.github.io/douyin-agent/#evidence) · [试六种清理情形](https://yuxuan6426.github.io/douyin-agent/#retain) · [离线说明](docs/evidence.md)

在当前源码根目录用 Python 3.10 及以上版本查询，无需安装依赖。第一条列出 15 条已公开证据，后两条分别给出语音和画面记录。

```sh
python scripts/read_case.py
python scripts/read_case.py long speech-56
python scripts/read_case.py long f00065 --markdown
```

<details><summary>复制复核任务给 Agent</summary>

> 使用 https://github.com/yuxuan6426/douyin-agent 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 `python scripts/reuse.py show speech`。用音频块偏移和原生字段复算第 56 段。对照 f00065，分开标注两种时间。附上命令、源文件和行号，标明未核实项。只查看公开摘要，保持离线。不登录、不取原媒体、不调用付费服务或清理真实工作区。

本地检索仅需 Python 3.10+，无需联网。

```sh
python scripts/reuse.py list
python scripts/reuse.py show speech
python scripts/read_case.py long speech-56
```

语音为 301.640–308.720 秒，抽帧在 308.084 秒。 [查看源文件](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/long.json#L77)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [任务与验证](docs/agent.md)

</details>

## 处理自己的素材

> **v2.5.1 候选版**　首启顺序、浏览器选择、本地填写密钥和故障手册均在验证中。普通安装完成配置即收尾。正式发布前仍需异机安装和新聊天验证。

![douyin-agent：看懂视频，留下知识](docs/assets/hero-zh.png)

支持抖音、YouTube、小红书、TikTok、哔哩哔哩视频与公开图文；B 站支持指定分 P。媒体经免费解析站获取，账号用于浏览和作品核对。

## 用自然语言安装
```text
帮我安装 https://github.com/yuxuan6426/douyin-agent
先读 AGENTS.md、SKILL.md 和当前语言首启必读包。
终端优先已有 Git Bash，其次 PowerShell 7、Windows PowerShell 5.1。
检查已有 Conda，准备独立 Python 3.12、FFmpeg/FFprobe、浏览器和 Agent Plan。
平台页面使用用户 Chrome/Edge。缺 Key 停下等我本地填写。
配置完成即收尾；作品等我另行开工，不运行维护测试或收费样例。
```
[GitHub](https://github.com/yuxuan6426/douyin-agent) · [GitCode](https://gitcode.com/yuxuan6426/douyin-agent) · [从零安装](wiki/zh-CN/bootstrap/first-run.md)

Windows 为当前主要环境；浏览器使用宿主实际连接的 Chrome/Edge。Key 在本地填写，已有配置复用。独立工作区和技能目录分开；WorkBuddy 新安装默认用户级 `.workbuddy/skills/douyin-agent`，以实际客户端发现为依据。

## 五张图了解完整链路

### 1. 安装与首次配置

```mermaid
flowchart TD
A["Repository URL"] --> B["Agent guides and existing install"]
B --> C["Git Bash then PS7 then PS5.1"]
C --> D["Conda Python 3.12 and FFmpeg"]
D --> E["Choose workspace and host skill directory"]
E --> F["Install and verify actual skill discovery"]
F --> G["Verify user Chrome or Edge DOM and capture"]
G --> H["Wait for missing local Agent Plan Key"]
H --> I["Finish local setup; await explicit task start"]
```

读指南、准备环境、连接与服务分别验证；用户自行登录、购买和填写 Key。

### 2. 从用户任务到交付

```mermaid
flowchart TD
A["Topic or URL or local media"] --> B["Resolve identity and read live state"]
B --> C{"Explicit browse session?"}
C -->|Yes| D["User chooses platform mode and finite limits"]
C -->|Direct analysis| E["Acquire media and verify completeness"]
D --> F["Muted sequential normal-speed playback"]
F --> G["Record observations and selected works"]
G --> E
E --> H["Concrete preview under applicable authorization"]
H --> I["Analyze then actual evidence review"]
I --> J["Finalize and deliver text results"]
```

浏览记录、精选深析、逐条深析由用户选择，没有默认消费模式。

### 3. 媒体如何取得

```mermaid
flowchart TD
A["Probe file-save capability"] --> B["Verified free parser"]
B --> C{"Verified file landed?"}
C -->|No| D["Discover parsers via existing skills then host search"]
D --> E["Configured Yuanbao then Bocha if needed"]
E --> F["Count every attempt; at most three sources"]
F --> G["User import or deferred item"]
C -->|Yes| H["Verify identity duration tracks decode head-tail"]
G -->|Imported| H
H --> I["Images: verify count and order; safe parser ZIP if needed"]
```

解析按钮成功不等于文件取得；所有尝试计数，失败项留待处理，其他作品继续。

### 4. 系统与数据流

```mermaid
flowchart TD
A["User"] --> B["Host agent and connected browser"]
B --> C["Local scripts and FFmpeg"]
C --> D["Complete audio chunks"]
C --> E["Adaptive sampled frames or ordered images"]
D --> F["Agent Plan ASR WebSocket"]
E --> G["Agent Plan Responses vision"]
F --> H["Native timestamps and observations"]
G --> H
H --> I["Layered report and host review"]
C --> J["Hash cache and request ledger"]
B --> K["DOM first; budgeted screenshot vision when needed"]
```

音频完整覆盖；视频视觉为采样。ASR、视觉、汇总分别版本化，保留原生时间和不确定性。

### 5. 生命周期与恢复

```mermaid
flowchart TD
A["Read live state cache and ledger"] --> B{"Unresolved request?"}
B -->|Yes| C["Retain reservation and reconcile"]
B -->|No| D["Reuse completed cache or continue remaining work"]
D --> E["review_ready"]
E --> F["Review original evidence and finalize"]
F --> G{"Text valid and cleanup successful?"}
G -->|Yes| H["completed: text remains readable"]
G -->|No| I["cleanup_pending and precise retry"]
I --> F
A --> J["Entry checks expired failed media after 24h"]
J --> K["Clean only owned inactive task files"]
```

不自动重提收费请求；失败媒体到期规则不因查看而延期。无常驻调度，doctor/status 只读。

## 日常使用与深入指南

“帮我开工”后一次补齐平台、模式、入口/主题、精选条件、时长/条数、图文停留与云用量。范围内持续执行，受阻项集中反馈；用户停止后保存进度，恢复须明确发起。

[浏览会话](wiki/zh-CN/operations/browse.md) · [平台控件](wiki/zh-CN/operations/platforms.md) · [视觉辅助](wiki/zh-CN/operations/vision.md) · [取得与完整性](wiki/zh-CN/operations/acquisition.md) · [理解交付](wiki/zh-CN/operations/workflow.md) · [恢复清理](wiki/zh-CN/operations/recovery.md)

源码、环境和私密配置保留；用户导入原件保留。任务视频、音频、抽帧、图片及已登记下载副本经复核后清理。长期结果包含 MD/JSON、原生时序、证据索引及请求/清理记录。

## 案例与验证范围

[短视频](docs/cases/short.zh.md)、[长视频](docs/cases/long.zh.md)、[图文](docs/cases/note.zh.md) 保留历史真实案例摘要。当前版本的离线、终端、浏览器、云调用及异机范围分别记录于[验收索引](wiki/shared/acceptance/overview.md)。TikTok 的这一轮验证仍未完成；获取受平台和来源实际条件限制。

## Agent 文档与许可

[AGENTS.md](AGENTS.md)、[SKILL.md](SKILL.md)、[机器索引](docs/agent/index.json)、[llms.txt](llms.txt) 按意图路由。[OKF Wiki](wiki/index.md) 提供分块知识，私有案例留本地。原创代码采用 [MIT](LICENSE)，依赖见[第三方说明](THIRD_PARTY_NOTICES.md)；第三方作品保留其原有权利。

v2.5.0 的本机记录覆盖抖音、YouTube、小红书及B站视频／指定分P／图文的解析站取得、理解、复核与清理；完整浏览播放证据单列。跨Chrome/Edge真实组合、WorkBuddy真实桥接修复与v2.5.0异机从零安装仍待验收，见[v2.5.0记录](wiki/shared/acceptance/v25.md)。


v2.5.1 运行候选提供请求阶段诊断、正式恢复入口、解析文件回执与有界依赖分段恢复。参见[本轮映射](wiki/shared/acceptance/runfix-v251.md)及[请求恢复手册](wiki/zh-CN/operations/recovery.md)。候选验证与正式发布分别记录，v2.5.1 尚未打标签。
