---
{
  "type": "Verification Record",
  "title": "Acceptance / 验收索引",
  "description": "Acceptance / 验收索引 — douyin-agent operational knowledge",
  "tags": [
    "douyin-agent",
    "shared",
    "acceptance",
    "overview"
  ],
  "status": "active",
  "generated": {
    "by": "douyin-agent/2.5.0",
    "at": "2026-11-05T02:27:48.555869+00:00"
  },
  "sources": [
    {
      "resource": "https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/62432a095456147ee71e70ac6e4dc0d2dea3ac30/okf/SPEC.md"
    }
  ],
  "applicability": {
    "skill": "2.5.x",
    "host": "capability-detected; see body for measured versions"
  },
  "verification_scope": "Documentation reviewed; runtime acceptance is recorded separately."
}
---

# Acceptance / 验收索引

历史证据按版本加载；不以旧安装或样例证明新版本端到端成功。
Load historical evidence by version; previous installation/sample success does not establish current end-to-end support.

- [v23](v23.md)
- [v22](v22.md)
- [v21](v21.md)
- [v2](v2.md)

- [v24 — historical / 历史](v24.md)

- [v25 — current / 当前](v25.md)
- [v2.5.1 candidate / 候选版](runfix-v251.md) · [现场记录 / Field evidence](field-v251.md)

## 2026-12-22 · Offline source check / 源码离线检查

[中文练习](../../../docs/evidence.md) · [English exercise](../../../docs/evidence.en.md)

- Windows x64、Python 3.12.16。原 121 项离线回归通过，补充 8 项时序与清理检查、7 项案例与交接测试。3 份历史记录共 15 条证据。仅核对公开摘要与合成输入。
- Baseline 121 Python tests plus eight timing and cleanup cases and seven evidence and handoff checks. The bilingual reader covers fifteen entries in three existing summaries. The disposable image rehearsal uses synthetic data.
- Windows PowerShell 5.1 and PowerShell 7 each passed 26 setup, 31 bridge, 10 transfer and 9 browser argument checks with local fixtures.
- Pillow 13.0.0 retains an [upstream ImageMath advisory](https://github.com/advisories/GHSA-rr9w-vmjp-9cg9). No ImageMath call is used here. [Follow releases](https://pypi.org/project/Pillow/).
- 本轮没有访问平台、下载原作或调用云端。异机首装、新聊天发现和真实服务仍需另验。No new live acquisition, browser session or paid inference. First installation on another device, fresh-chat discovery and service acceptance remain separate.
