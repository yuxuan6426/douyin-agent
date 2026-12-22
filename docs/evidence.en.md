# Cite what a video actually shows

[中文](evidence.md) · [Interactive examples](https://yuxuan6426.github.io/douyin-agent/?lang=en) · [Overview](../README.en.md)

A slide, a spoken explanation and an image in a post require different citations. Practice on three previously published review summaries. The original media has been retired. Check the consistency and provenance of the records here. A fresh visual judgment requires authorized access to the media.

## Compare two sources for one explanation

Use the current checkout and Python 3.10 or later at the repository root. This reader uses the standard library and needs no account. List all fifteen records, retrieve the spoken passage and export a Markdown observation of a related frame.

```sh
python scripts/read_case.py --lang en
python scripts/read_case.py long speech-56 --lang en
python scripts/read_case.py long f00065 --lang en --markdown
```

| Question | Evidence | What it establishes |
| --- | --- | --- |
| When was the recurrence explained? | [long / speech-56](cases/long.json) | The second chunk begins at 300 s. Add native times of 1,640 and 8,720 ms for a global range of 301.640–308.720 s. |
| When was the formula visible? | [long / f00065](cases/long.en.md) | The formula appears in the frame sampled at 308.084 s. This single instant cannot establish an utterance range. |
| What did the front car say? | [short / f00032](cases/short.en.md) | Review confirmed the speech bubble at 74.738 s. Cite the visible wording separately from transcribed speech. |
| Which character changed? | [note / f00001](cases/note.en.md) | A lowercase l on image 1 was misread as the digit 1. Use image order for static posts. |

Keep the case and identifier together. The key `short f00065` refers to a different work at 168.764 s. The key `speech-56` uses the original one-based speech segment number. The `record` field appends a JSON Pointer to the file path using a zero-based array index. Frame notes carry the published digest where available. The original images are unavailable for fresh comparison.

[Save a citation](https://yuxuan6426.github.io/douyin-agent/?lang=en#evidence) as UTF-8 Markdown in the browser. The CLI prints the result. Omit `--lang en` for Chinese. Historical submission counts describe each task. Consult your provider for actual billing.

## Check the handoff

After [installing dependencies](../wiki/en/operations/install.md), run `python scripts/rehearse.py` with the dedicated Python 3.12 interpreter from this checkout. Each disposable test folder contains a 48 × 48 solid-colour image. The demonstration imports it, checks a pixel and records the review. Results describe the state just before disposal. No external service, real job folder or personal media is used.

- Matching review and file records allow `completed`. The original import and text remain available.
- Changed copies and unlisted files lead to `cleanup_pending`. Read `cleanup.json` and confirm file ownership. Preserve edits you need.
- Empty reports, edits after review and recovered jobs keep their copies for review in this exercise. Follow the [workflow](../wiki/en/operations/workflow.md) to review changes again.
- For new work, confirm rights, integrity and the usage preview first. Retain unresolved request reservations and follow the [recovery guide](../wiki/en/operations/recovery.md).

[Verification scope](../wiki/shared/acceptance/overview.md) · [Sources and rights](../THIRD_PARTY_NOTICES.md)
