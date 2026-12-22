# douyin-agent · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/douyin-agent/?lang=en) · [JSON](../agent.json)

Three historical summaries in docs/cases supply the times and observations. Original images, full transcripts and private requests remain unpublished.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Python 3.10+

```sh
python scripts/reuse.py list
python scripts/reuse.py search speech
python scripts/reuse.py show speech
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## speech · Recalculate the speech interval

Use the chunk offset and native values to reconstruct segment 56. Compare it with f00065 and label the two clocks separately.

```sh
python scripts/reuse.py show speech
```

The audio chunk starts at 300 s. Native boundaries are 1,640 and 8,720 ms. [`docs/cases/long.json`](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/long.json#L77)

Speech spans 301.640–308.720 s. The frame is at 308.084 s.

Verify at the root

```sh
python scripts/read_case.py long speech-56
```


## frame · Disambiguate two frames with the same ID

Look up f00065 in long and short. Give both work IDs, authors, frame times and observations.

```sh
python scripts/reuse.py show frame
```

Both long and short contain f00065 at different times in different works. [`docs/cases/long.json`](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/long.json#L38)

The records occur at 308.084 and 168.764 s. Keep each case name with the ID.

Verify at the root

```sh
python scripts/read_case.py long f00065 --markdown
```


## bubble · Check the speech bubble

Quote the visible bubble and state the review limits and any unverified speech.

```sh
python scripts/reuse.py show bubble
```

A sampled review checked the speech bubble at 74.738 s. [`docs/cases/short.json`](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/short.json#L72)

Give the visible wording, author and record path. Keep it separate from transcribed speech.

Verify at the root

```sh
python scripts/read_case.py short f00032 --markdown
```


## image · Check a character misreading in an image

Compare the recorded misreading and correction. Include the image index and limits of the review.

```sh
python scripts/reuse.py show image
```

A lowercase l on image 1 was initially mistaken for 1. The record retains the correction. [`docs/cases/note.json`](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/note.json#L37)

Use image 1 and state the scope of the visual check.

Verify at the root

```sh
python scripts/read_case.py note f00001
```


## coverage · Separate audio coverage from frame sampling

Compare audio coverage, visual submissions and host samples. Avoid cost projections.

```sh
python scripts/reuse.py show coverage
```

The short-video case reports 41 speech segments and 68 submitted images. [`docs/cases/short.json`](https://github.com/yuxuan6426/douyin-agent/blob/main/docs/cases/short.json#L32)

Audio covers 174.375 s. Review sampled six key frames.


## retention · Check what stays after handoff

Inspect the six synthetic scenarios in source. Identify preserved copies and reports requiring a fresh review.

```sh
python scripts/reuse.py show retention
```

Cleanup checks paths, ownership and file digests before retiring task copies. [`scripts/da.py`](https://github.com/yuxuan6426/douyin-agent/blob/main/scripts/da.py#L433)

Unlisted files and edited copies remain. Compare the task state and receipt.


## recovery · Check the deadline after recovery

Read the transitions. Distinguish failure, recovery, pending cleanup and completion.

```sh
python scripts/reuse.py show recovery
```

An earlier failure deadline cannot retire a job awaiting review. [`scripts/da.py`](https://github.com/yuxuan6426/douyin-agent/blob/main/scripts/da.py#L543)

Keep media when review resumes. A successful expiry receipt stays stable.


## install · Prepare a first real analysis

Prepare a checklist only. Identify when real media and paid services can be used.

```sh
python scripts/reuse.py show install
```

Check Python 3.12, media tools, the browser and service individually. [`wiki/shared/install-entry.md`](https://github.com/yuxuan6426/douyin-agent/blob/main/wiki/shared/install-entry.md#L4)

Stop after setup. Verify scope and the preview for a new job.

## Scope and maintenance

Use published records offline. Avoid login, media acquisition, paid calls and cleanup of real workspaces. The page reads public records. New work requires permission, available media, host review and a usage preview. Submission counts cannot establish billing.

Keep the delivery allowlist current. Check native timing, review status and cleanup receipts.

Original code uses the MIT license. Creators and platforms retain their rights. Keep attribution and source links with each note.
