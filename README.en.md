# douyin-agent

[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/douyin-agent/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="Review video and image evidence · 301.640 — 308.720 s">
</picture>

A multi-platform video/image-post skill orchestrated by desktop agents including Codex and WorkBuddy. Supply a topic, shared URL or local media. Verify identity and completeness, use Volcengine Agent Plan for transcription and understanding, review evidence, retain Markdown/JSON and clean task-owned media.

## Turn video and image notes into citations you can check

Trace a claim to a sampled frame, timed speech or a numbered image. Inspect three published reviews, save a Markdown citation and check which files remain after handoff.

**Try without an account**　[Check speech timing](https://yuxuan6426.github.io/douyin-agent/?lang=en#clocks) · [Save a note](https://yuxuan6426.github.io/douyin-agent/?lang=en#evidence) · [Try six retention cases](https://yuxuan6426.github.io/douyin-agent/?lang=en#retain) · [Offline guide](docs/evidence.en.md)

Use Python 3.10+ at the root of this checkout. No installation required. List fifteen published records, retrieve the speech evidence and print a Markdown citation for the frame.

```sh
python scripts/read_case.py --lang en
python scripts/read_case.py long speech-56 --lang en
python scripts/read_case.py long f00065 --lang en --markdown
```

<details><summary>Copy a review request for your agent</summary>

> Use a checkout of https://github.com/yuxuan6426/douyin-agent. Read AGENTS.md, preserve local changes and run `python scripts/reuse.py show speech` at the root. Use the chunk offset and native values to reconstruct segment 56. Compare it with f00065 and label the two clocks separately. Cite the command and source lines. Identify anything unverified. Use published records offline. Avoid login, media acquisition, paid calls and cleanup of real workspaces.

Local lookup requires Python 3.10+ and works offline.

```sh
python scripts/reuse.py list
python scripts/reuse.py show speech
python scripts/read_case.py long speech-56
```

Speech spans 301.640–308.720 s. The frame is at 308.084 s. [Inspect source](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/long.json#L77)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

</details>

## Working with your own material

> **v2.5.1 candidate** · Ordered setup, browser selection, the local key step and fault guides are under review. Ordinary installation ends at setup. Release still requires a second device and a fresh chat.

![douyin-agent: Understand videos. Keep the knowledge.](docs/assets/hero-en.png)

Supports Douyin, YouTube, Xiaohongshu, TikTok and Bilibili videos/public image posts, including selected Bilibili parts. Media comes through free parser sites; accounts support browsing and identity checks.

## Install in natural language
```text
Install https://github.com/yuxuan6426/douyin-agent
Read AGENTS.md, SKILL.md and the complete current-language setup pack.
Prefer existing Git Bash, then PowerShell 7, then Windows PowerShell 5.1.
Reuse Conda and prepare isolated Python 3.12, FFmpeg/FFprobe, browser and Agent Plan.
Use user Chrome/Edge for platform pages. Wait for my local entry if Key is missing.
Finish at configuration; await my explicit start, without maintenance tests or paid samples.
```
[GitHub](https://github.com/yuxuan6426/douyin-agent) · [GitCode](https://gitcode.com/yuxuan6426/douyin-agent) · [Zero-start](wiki/en/bootstrap/first-run.md)

Windows is the primary environment. Use the host's actual connected Chrome/Edge. Enter Keys locally and reuse valid configuration. Separate runtime workspace from skill location; new WorkBuddy installs default to user-level `.workbuddy/skills/douyin-agent`, subject to actual client discovery.

## Five complete workflow views

### 1. Install and onboard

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

Read guides, prepare dependencies and verify browser/service separately. The user handles login, purchase and local Key entry.

### 2. From request to delivery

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

Browse-only, selective and all-item analysis are explicit choices with no default spending mode.

### 3. Media acquisition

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

Parser success messages are not landed files. Count every attempt, defer blocked works and continue independent items.

### 4. System and data flow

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

Audio is fully covered; video vision is sampled. Version ASR, vision and summarization separately and retain native timing and uncertainty.

### 5. Lifecycle and recovery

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

No automatic paid resubmission. Viewing failed work does not renew its media expiry. No resident scheduler; doctor/status are read-only.

## Daily use and operation guides

After an explicit start, fill missing platform, mode, entry/topic, selection rules, time/item limits, image dwell and cloud allowance once. Continue within scope and collect deferred actions. Save progress on stop; resume requires an explicit request.

[Sessions](wiki/en/operations/browse.md) · [Controls](wiki/en/operations/platforms.md) · [Vision](wiki/en/operations/vision.md) · [Acquisition](wiki/en/operations/acquisition.md) · [Analysis](wiki/en/operations/workflow.md) · [Recovery](wiki/en/operations/recovery.md)

Retain source code, runtime, private configuration and imported originals. After review, clean task-owned video/audio/frames/images and registered download copies. Durable output is MD/JSON with native timing, evidence indexes, request and cleanup records.

## Cases and validation scope

Historical real [short-video](docs/cases/short.en.md), [long-video](docs/cases/long.en.md) and [image-post](docs/cases/note.en.md) summaries remain available. Current offline, terminal, browser, cloud and other-device evidence is separated in [acceptance](wiki/shared/acceptance/overview.md). TikTok is untested this round. Acquisition depends on actual platform/source conditions.

## Agent documentation and licensing

[AGENTS.md](AGENTS.md), [SKILL.md](SKILL.md), [machine index](docs/agent/index.json) and [llms.txt](llms.txt) route by intent. The [OKF Wiki](wiki/index.md) provides modular knowledge; private cases stay local. Original code uses [MIT](LICENSE); see [third-party notices](THIRD_PARTY_NOTICES.md). Third-party works retain their existing rights.

The v2.5.0 records cover parser acquisition, understanding, review and cleanup for Douyin, YouTube, Xiaohongshu and Bilibili video/selected part/image post. Full-playback evidence is listed separately. Real Chrome/Edge combinations, WorkBuddy bridge repair and v2.5.0 clean-device installation remain pending; see [v2.5.0 evidence](wiki/shared/acceptance/v25.md).


The v2.5.1 runtime candidate adds stage diagnostics, explicit request recovery, parser-file receipts and bounded dependency Range recovery. See [runtime coverage](wiki/shared/acceptance/runfix-v251.md) and [request recovery](wiki/en/operations/recovery.md). Candidate verification and release gates are separate; v2.5.1 is not yet tagged.
