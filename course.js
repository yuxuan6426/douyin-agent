window.COURSE = {
  "title": [
    "给视频和图文笔记留下可核对的出处",
    "Turn video and image notes into citations you can check"
  ],
  "kicker": [
    "多平台媒体理解",
    "Media understanding"
  ],
  "lead": [
    "从一条讲解追到它出现的画面、原生语音区间或图片序号。对照三份公开复核记录，存下一条带出处的 Markdown 引用，再看交付时哪些文件会留下。",
    "Trace a claim to a sampled frame, timed speech or a numbered image. Inspect three published reviews, save a Markdown citation and check which files remain after handoff."
  ],
  "heading": [
    "按疑问找记录与操作",
    "Find a record or an operation"
  ],
  "search": [
    "输入证据编号、语音时间、图片顺序或清理状态。复制命令到当前源码根目录运行。",
    "Search an evidence ID, timing, image order or cleanup state. Run the copied command at the root of a current checkout."
  ],
  "placeholder": [
    "试试 f00065、时间码、cleanup",
    "Try f00065, timing or cleanup"
  ],
  "sourceTitle": [
    "引用与使用边界",
    "Citations and scope"
  ],
  "source": [
    "案例来自 docs/cases 中三份历史复核摘要。时间和观察取自各自记录，原始画面、转写全文与私有请求记录未公开。",
    "Three historical summaries in docs/cases supply the times and observations. Original images, full transcripts and private requests remain unpublished."
  ],
  "rights": [
    "原创程序按 MIT 许可，作品及平台权利归原权利人。引用时保留原作者和作品链接。",
    "Original code uses the MIT license. Creators and platforms retain their rights. Keep attribution and source links with each note."
  ],
  "limits": [
    "页面只读已公开的记录。实际处理新作品需要授权、可用素材、宿主复核与用量预览。历史提交次数无法换算成账单。",
    "The page reads public records. New work requires permission, available media, host review and a usage preview. Submission counts cannot establish billing."
  ],
  "guard": [
    "只查看公开摘要，保持离线。不登录、不取原媒体、不调用付费服务或清理真实工作区。",
    "Use published records offline. Avoid login, media acquisition, paid calls and cleanup of real workspaces."
  ],
  "name": "douyin-agent",
  "repo": "https://github.com/yuxuan6426/douyin-agent",
  "drill": false,
  "first": "speech",
  "runtime": "Python 3.10+",
  "docs": [
    "https://github.com/yuxuan6426/douyin-agent/blob/main/README.md",
    "https://github.com/yuxuan6426/douyin-agent/blob/main/README.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/douyin-agent/blob/main/wiki/zh-CN/operations/maintenance.md",
  "assets": [
    [
      "agent.json",
      "./agent.json"
    ],
    [
      "llms.txt",
      "./llms.txt"
    ],
    [
      "llms-full.txt",
      "./llms-full.txt"
    ]
  ]
};
window.PRODUCT_DATA = {
  "cases": {
    "long": {
      "schema_version": 1,
      "case": "long",
      "source": {
        "url": "https://www.douyin.com/video/7493866919565610291",
        "id": "7493866919565610291",
        "title": "8分钟搞懂“编程的鬼打墙”——递归",
        "author": "林粒粒呀",
        "kind": "video"
      },
      "model": "doubao-seed-2.1-pro",
      "actual_submissions": {
        "requests": 22,
        "images": 102,
        "audio_seconds": 506.21678
      },
      "billing_verified": false,
      "status": "completed",
      "media_retired": true,
      "integrity": "passed",
      "text_validation": {
        "valid": true,
        "errors": []
      },
      "review": {
        "status": "sampled",
        "completed_at": "2026-11-03T01:29:28.313540+00:00",
        "report_sha256": "d76347db20e8bdf9cebba3a9497ae765c2963d3cd3bd26de2a9b3a0dbfe659b8",
        "scope": {
          "zh-CN": "4张关键代码/公式帧，加取得阶段首尾检查；原生语音时序核对。抽样复核，未逐帧审看、未编译运行。",
          "en": "Four critical code/formula frames plus acquisition head/tail checks; native speech timing verified. Sampled review, not every-frame inspection or code execution."
        }
      },
      "evidence": [
        {
          "id": "f00065",
          "kind": "reviewed_frame",
          "global_time_seconds": 308.084,
          "sha256": "47206f8fe7aa61823348a355cbc8b9fcc60a7f4966881bc4133b549869eb914e",
          "observation": {
            "zh-CN": "通用阶乘关系式可见；这是全局抽帧位置，不是语音原生时间。",
            "en": "The general factorial relation is visible; this is a global frame position, not a native speech timestamp."
          }
        },
        {
          "id": "f00072",
          "kind": "reviewed_frame",
          "global_time_seconds": 349.162,
          "sha256": "3313463d7d958472d799feab941657b4b31af9fde2f9573e9c92d4bdb1a3cfd9",
          "observation": {
            "zh-CN": "课件基例使用 n == 0。",
            "en": "The teaching slide uses n == 0 as its base case."
          }
        },
        {
          "id": "f00080",
          "kind": "reviewed_frame",
          "global_time_seconds": 386.132,
          "sha256": "a7bc0dc54e0de564f8e872be49f3fcd409faa7ee2900f4f55bcf5ebf499ea4f8",
          "observation": {
            "zh-CN": "完整演示改用 n <= 0；不能据此宣称作品定义了负数阶乘。",
            "en": "The complete demonstration uses n <= 0; this does not establish a definition of negative factorials."
          }
        },
        {
          "id": "f00097",
          "kind": "reviewed_frame",
          "global_time_seconds": 484.719,
          "sha256": "c0dbd3bf3569491a817ff5144e40045fb1e2f074a6c8ebc03cb6ffdf3c44c790",
          "observation": {
            "zh-CN": "画面返回链最终显示120；本次没有运行代码。",
            "en": "The displayed return chain reaches 120; code was not executed in this review."
          }
        },
        {
          "kind": "native_speech_timing",
          "segment_index_1based": 56,
          "chunk_offset_seconds": 300,
          "native_start_ms": 1640,
          "native_end_ms": 8720,
          "global_start_seconds": 301.64,
          "global_end_seconds": 308.72,
          "observation": {
            "zh-CN": "该语音段解释阶乘的递推关系；时间来自服务器字段，未由画面位置倒推。",
            "en": "This speech segment explains the factorial recurrence; timing comes from server fields, not subtraction from a frame position."
          }
        }
      ],
      "publication": {
        "zh-CN": "经宿主修订的公共摘要；不含原媒体、完整转写或完整代码。",
        "en": "Public summary of the host-corrected result; no original media, full transcript or full code."
      },
      "duration_seconds": 506.21678,
      "audio_coverage": {
        "chunks_seconds": [
          [
            0,
            300
          ],
          [
            300,
            506.21678
          ]
        ],
        "native_speech_segments": 94,
        "timestamp_basis": "server_native_time_plus_chunk_offset"
      },
      "summary": {
        "zh-CN": "通过自调用、终止条件和阶乘调用/返回链解释递归。报告区分教学画面、语音依据与静态边界推断。",
        "en": "Explains recursion through self-calls, a reachable base case and factorial call/return chains. The result separates teaching visuals, speech evidence and static boundary inferences."
      },
      "corrections": [
        {
          "zh-CN": "移除把全局抽帧时间减去300秒后冒充ASR原生时间的表述；画面与语音时间分别核对。",
          "en": "Removed claims that subtracting 300 seconds from a global frame time produced native ASR timing; frame and speech clocks were checked separately."
        },
        {
          "zh-CN": "时间线按真实证据范围修订，教学搜索页面不宣称为实时网页。",
          "en": "Timeline ranges were corrected to actual evidence, and a teaching search-page visual was not claimed to be a live website."
        }
      ],
      "limitations": {
        "zh-CN": [
          "本机实测，不代表异机或所有作品可用。",
          "模型原始输出可能有错，公共摘要以宿主修订后的报告和复核记录为准。",
          "实际提交量是本次记录，不是固定成本、速度或平台结算承诺。",
          "媒体已清理；哈希用于来源追溯，不提供失效本地媒体链接。"
        ],
        "en": [
          "Local evidence does not establish other-device or universal-work support.",
          "Original model output may be wrong; this summary follows the host-corrected report and review.",
          "Submitted quantities describe this run, not fixed cost, speed or settled billing.",
          "Media were removed; hashes support traceability without broken local-media links."
        ]
      }
    },
    "short": {
      "schema_version": 1,
      "case": "short",
      "source": {
        "url": "https://www.douyin.com/video/7683763028419956019",
        "id": "7683763028419956019",
        "title": "递归到底是什么？3分钟看懂递归",
        "author": "猫小申",
        "kind": "video"
      },
      "model": "doubao-seed-2.1-pro",
      "duration_seconds": 174.375,
      "actual_submissions": {
        "requests": 15,
        "images": 68,
        "audio_seconds": 174.375
      },
      "request_stages": {
        "asr": 1,
        "vision": 11,
        "merge": 2,
        "report": 1
      },
      "audio_coverage": {
        "fresh_asr": true,
        "chunks_seconds": [
          [
            0,
            174.375
          ]
        ],
        "native_speech_segments": 41,
        "timestamp_basis": "server_native_time_plus_chunk_offset"
      },
      "billing_verified": false,
      "status": "completed",
      "media_retired": true,
      "integrity": "passed",
      "text_validation": {
        "valid": true,
        "errors": []
      },
      "after_cleanup_validation": {
        "valid": true,
        "errors": []
      },
      "review": {
        "status": "sampled",
        "completed_at": "2026-11-03T02:06:31.829993+00:00",
        "report_sha256": "090ca05e005036175dd49424c8fdae17f89d5257492e428ada7e20bdd6193585",
        "scope": {
          "zh-CN": "6张关键原帧及ASR响应文字核对；抽样审阅，未逐帧审看、未编译运行代码。",
          "en": "Six key original frames and ASR response text checked; sampled review, not every-frame inspection or code compilation/execution."
        }
      },
      "summary": {
        "zh-CN": "用5辆车排队的动画解释递归：相同规则缩小问题，到队首取得确定答案，再逐层返回。区分动画类比、可见文字及语音不确定项。",
        "en": "An animation of five cars explains recursion through smaller same-rule problems, a definite answer at the front, and successive returns. The result separates the analogy, visible text and speech uncertainty."
      },
      "evidence": [
        {
          "id": "f00007",
          "kind": "reviewed_frame",
          "global_time_seconds": 12.75,
          "sha256": "899527d075fca1eb3aa1a24512fe84d8d0cf51fdfdf400a1dd03d2253d52aa94",
          "observation": {
            "zh-CN": "开场队列有5辆车，并给出队尾到队首的角色标签。",
            "en": "The opening queue shows five cars and labels the roles from the back to the front."
          }
        },
        {
          "id": "f00032",
          "kind": "reviewed_frame",
          "global_time_seconds": 74.738,
          "sha256": "4447d6ee1e025f19a1a40d2c76b34cc0f8cdbb2cd678a0169281690b41e7bc4f",
          "observation": {
            "zh-CN": "队首气泡原文为“我第一啊”，复核修正了不精确转述。",
            "en": "The front character’s bubble reads “我第一啊”; review corrected an imprecise rendering."
          }
        },
        {
          "id": "f00046",
          "kind": "reviewed_frame",
          "global_time_seconds": 103.669,
          "sha256": "9eb27b2d4dfa493be1b95b95938c214efc9a5e81e4d602e9dc0bdc9008508350",
          "observation": {
            "zh-CN": "画面把当前位置与前一位置加一关联，强调规则不变。",
            "en": "The visual relates the current position to the previous position plus one, emphasizing an unchanged rule."
          }
        },
        {
          "id": "f00053",
          "kind": "reviewed_frame",
          "global_time_seconds": 125.367,
          "sha256": "458fe5a2a5343fb190b0d6d0bbad5f9676cc8785ed337dfd29d18e6fdf7266e8",
          "observation": {
            "zh-CN": "画面明确标出终止条件，询问在队首停止。",
            "en": "The image explicitly labels the base case: questioning stops at the front of the queue."
          }
        },
        {
          "id": "f00065",
          "kind": "reviewed_frame",
          "global_time_seconds": 168.764,
          "sha256": "6ce785580be686e5fd7243ee4365924f9c803576126d62da9c0e979ec4b17c2c",
          "observation": {
            "zh-CN": "返回后各车位置确定，说明调用后仍有逐层回传过程。",
            "en": "Positions are resolved after the return sequence, illustrating work propagated back through the chain."
          }
        },
        {
          "id": "f00068",
          "kind": "reviewed_frame",
          "global_time_seconds": 174.275,
          "sha256": "eaf0995033e33c2af280cf354b11b31ddf92779c367edc59f98ad1207622dd07",
          "observation": {
            "zh-CN": "尾帧仍有5辆车但没有角色标签，不能仅凭尾帧确定角色身份。",
            "en": "The final frame still shows five cars but no role labels; it cannot establish character identities by itself."
          }
        }
      ],
      "corrections": [
        {
          "zh-CN": "抽帧的全局位置与ASR原生时间分别标注，不把语句范围当作单帧持续时间。",
          "en": "Global frame positions and native ASR times are distinguished; an utterance range is not a frame duration."
        },
        {
          "zh-CN": "首个视觉请求只有8帧，不代表全任务缺少后续画面；全片实际提交68帧。",
          "en": "The first vision request contains only eight frames; it does not describe whole-job coverage, which submitted 68 frames."
        },
        {
          "zh-CN": "核对原帧，修正队首对话气泡文字。",
          "en": "Checked the original frame and corrected the front character’s speech-bubble text."
        },
        {
          "zh-CN": "转写缺字保留为识别不确定项，不能据此断言原视频音频截断。",
          "en": "Missing ASR words remain recognition uncertainty and do not establish that the source audio was truncated."
        }
      ],
      "limitations": {
        "zh-CN": [
          "本机案例，不代表异机或所有作品都能取得。",
          "动画类比不等于程序实现或正确性证明。",
          "未完整人工复听；模型原始输出有误时，以修订报告和复核记录为准。",
          "实际提交量不是固定费用或平台结算账单。",
          "登记媒体已清理；仅保留摘要、证据哈希和文字观察，不提供失效媒体链接。"
        ],
        "en": [
          "A local case does not establish other-device or universal acquisition support.",
          "An animated analogy is not an implementation or correctness proof.",
          "No full manual audio listening; corrected report/review take precedence over erroneous model output.",
          "Submitted quantities are not fixed costs or settled billing.",
          "Registered media were removed; summaries, hashes and text observations remain without broken media links."
        ]
      },
      "publication": {
        "zh-CN": "经宿主修订的公共摘要；不含原媒体、完整转写或私人请求记录。",
        "en": "Public summary of the host-corrected result, without original media, full transcription or private request records."
      }
    },
    "note": {
      "schema_version": 1,
      "case": "note",
      "source": {
        "url": "https://www.douyin.com/note/7699716622642105615",
        "id": "7699716622642105615",
        "title": "C语言 数论与大数运算，一组笔记讲清楚",
        "author": "C语言模型笔记📝",
        "kind": "note"
      },
      "model": "doubao-seed-2.1-pro",
      "actual_submissions": {
        "requests": 3,
        "images": 9,
        "audio_seconds": 0
      },
      "billing_verified": false,
      "status": "completed",
      "media_retired": true,
      "integrity": "passed",
      "text_validation": {
        "valid": true,
        "errors": []
      },
      "review": {
        "status": "sampled",
        "completed_at": "2026-11-03T01:38:08.696470+00:00",
        "report_sha256": "2300eb9ea6e37dbb098179ef7b0890ebec28a5fd1cc6d082dca1a524b4d2719f",
        "order_verified": true,
        "scope": {
          "zh-CN": "9张图片顺序及跨页续接核对；4张关键代码/样例页按原分辨率抽查。未编译运行。",
          "en": "Order and continuation checked across all nine images; four critical code/example pages reviewed at original resolution. No compilation or execution."
        }
      },
      "evidence": [
        {
          "id": "f00001",
          "image_index": 1,
          "sha256": "af3faa4e36d0e879d7490575f99af6b0ea99005128ed563fadc4b055c2fad408",
          "observation": {
            "zh-CN": "原图是 l = -l，字母 l 被模型误读为数字1；相关错误批评已撤回。",
            "en": "The original shows l = -l; the model confused letter l with digit 1. The resulting incorrect criticism was withdrawn."
          }
        },
        {
          "id": "f00005",
          "image_index": 5,
          "sha256": "d26f8e1f45b618b37112e7dfdc972d201d4d096ed3f35fb8f2503a86590d995c",
          "observation": {
            "zh-CN": "函数调用第三参数是 mod，没有模型额外添加的 &。",
            "en": "The third call argument is mod, without the ampersand invented by the model."
          }
        },
        {
          "id": "f00006",
          "image_index": 6,
          "sha256": "153339d6d8fb4b6395aa24228ce10c9a2456e73815223f63a5a80ca7109522e7",
          "observation": {
            "zh-CN": "进制转换页可见基数范围及十六进制样例；只做静态观察。",
            "en": "The base-conversion page shows its radix range and a hexadecimal example; this was static observation only."
          }
        },
        {
          "id": "f00009",
          "image_index": 9,
          "sha256": "8ab5dbab021179b23ae6a532fd782ee6e299ae0e758cbd1f5510c1d938cfff9b",
          "observation": {
            "zh-CN": "减法结尾页展示负号和零结果处理；没有运行该程序。",
            "en": "The subtraction ending shows sign and zero-result handling; the program was not run."
          }
        }
      ],
      "publication": {
        "zh-CN": "经宿主修订的公共摘要；不含原媒体、完整转写或完整代码。",
        "en": "Public summary of the host-corrected result; no original media, full transcript or full code."
      },
      "image_count": 9,
      "timing": "not_applicable_to_static_images",
      "summary": {
        "zh-CN": "笔记覆盖数论基础、模运算、进制转换和非负大整数加减；公共摘要展示原图复核如何纠正代码识别错误。",
        "en": "The notes cover number theory basics, modular operations, base conversion and nonnegative large-integer arithmetic. This summary demonstrates how original-image review corrected code-reading errors."
      },
      "corrections": [
        {
          "zh-CN": "l=-1 修正为 l=-l，并撤回由误读产生的推断。",
          "en": "Corrected l=-1 to l=-l and withdrew the inference caused by that misreading."
        },
        {
          "zh-CN": "移除 mod 参数前虚构的 &。",
          "en": "Removed the invented & before the mod argument."
        },
        {
          "zh-CN": "静态图文没有语音时间轴，按图片序号定位；这不是ASR失败。",
          "en": "Static images are located by image order, without a speech timeline; this is not an ASR failure."
        }
      ],
      "limitations": {
        "zh-CN": [
          "本机实测，不代表异机或所有作品可用。",
          "模型原始输出可能有错，公共摘要以宿主修订后的报告和复核记录为准。",
          "实际提交量是本次记录，不是固定成本、速度或平台结算承诺。",
          "媒体已清理；哈希用于来源追溯，不提供失效本地媒体链接。"
        ],
        "en": [
          "Local evidence does not establish other-device or universal-work support.",
          "Original model output may be wrong; this summary follows the host-corrected report and review.",
          "Submitted quantities describe this run, not fixed cost, speed or settled billing.",
          "Media were removed; hashes support traceability without broken local-media links."
        ]
      }
    }
  },
  "replay": [
    {
      "mode": "approved",
      "state": "completed",
      "original_unchanged": true,
      "copy_present": false,
      "unlisted_present": false,
      "report_present": true,
      "valid_text": true,
      "receipt_complete": true
    },
    {
      "mode": "changed",
      "state": "cleanup_pending",
      "original_unchanged": true,
      "copy_present": true,
      "unlisted_present": false,
      "report_present": true,
      "valid_text": true,
      "receipt_complete": false
    },
    {
      "mode": "extra",
      "state": "cleanup_pending",
      "original_unchanged": true,
      "copy_present": false,
      "unlisted_present": true,
      "report_present": true,
      "valid_text": true,
      "receipt_complete": false
    },
    {
      "mode": "blank",
      "state": "review_ready",
      "original_unchanged": true,
      "copy_present": true,
      "unlisted_present": false,
      "report_present": true,
      "valid_text": false,
      "receipt_complete": null
    },
    {
      "mode": "stale_review",
      "state": "review_ready",
      "original_unchanged": true,
      "copy_present": true,
      "unlisted_present": false,
      "report_present": true,
      "valid_text": true,
      "receipt_complete": null
    },
    {
      "mode": "recovered",
      "state": "review_ready",
      "original_unchanged": true,
      "copy_present": true,
      "unlisted_present": false,
      "report_present": true,
      "valid_text": true,
      "receipt_complete": null
    }
  ]
};
