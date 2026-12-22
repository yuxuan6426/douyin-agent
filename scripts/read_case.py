"""Read the three published evidence summaries. Pure Python, no services or local jobs."""
import argparse
import json
import math
from pathlib import Path
import re
import sys

BASE = Path(__file__).resolve().parent.parent / 'docs' / 'cases'
CASES = ('long', 'short', 'note')


def require(test, reason):
    if not test:
        raise ValueError(reason)


def seconds(x):
    return type(x) in (int, float) and math.isfinite(x) and x >= 0


def check_text(value):
    require(isinstance(value, dict) and all(
        isinstance(value.get(k), str) and value[k].strip() for k in ('zh-CN', 'en')
    ), 'Expected bilingual text')


def key(item):
    if item.get('kind') == 'native_speech_timing':
        return 'speech-' + str(item['segment_index_1based'])
    return item['id']


def check(case, doc):
    """Check the published metadata only. Original work files are intentionally absent."""
    require(case in CASES and doc['case'] == case and doc['schema_version'] == 1, 'Check case identifier')
    src = doc['source']
    kind = 'note' if case == 'note' else 'video'
    require(src['kind'] == kind and isinstance(src['id'], str) and re.fullmatch(r'[0-9]+', src['id'])
            and src['url'] == f"https://www.douyin.com/{kind}/{src['id']}", 'Check public source')
    require(doc['media_retired'] is True and doc['status'] == 'completed'
            and doc['text_validation']['valid'] is True and doc['review']['status'] == 'sampled',
            'Check the original review status')
    check_text(doc['summary'])
    check_text(doc['review']['scope'])
    for entry in doc['corrections']:
        check_text(entry)
    require(doc['evidence'], 'Empty case')
    if kind == 'video':
        duration = doc['duration_seconds']
        require(seconds(duration) and duration > 0, 'Invalid duration')
        coverage = doc['audio_coverage']
        cursor = 0
        chunks = coverage['chunks_seconds']
        for start, end in chunks:
            require(seconds(start) and seconds(end) and cursor == start < end, 'Audio gap or overlap')
            cursor = end
        require(cursor == duration, 'Incomplete audio coverage')
    else:
        require(doc['timing'] == 'not_applicable_to_static_images' and
                type(doc['image_count']) is int and doc['image_count'] > 0, 'Check image count')
    seen = set()
    for item in doc['evidence']:
        record = key(item)
        require(record not in seen, 'Duplicate evidence within one case')
        seen.add(record)
        check_text(item['observation'])
        if item.get('kind') == 'native_speech_timing':
            require(kind == 'video' and type(item['segment_index_1based']) is int and
                    1 <= item['segment_index_1based'] <= coverage['native_speech_segments'],
                    'Check the original speech segment')
            offset = item['chunk_offset_seconds']
            require(seconds(offset), 'Invalid offset')
            start_ms, end_ms = item['native_start_ms'], item['native_end_ms']
            require(seconds(start_ms) and seconds(end_ms) and start_ms <= end_ms, 'Invalid native speech range')
            for name, ms in (('start', start_ms), ('end', end_ms)):
                actual = item['global_' + name + '_seconds']
                require(seconds(actual) and math.isclose(offset + ms / 1000, actual, rel_tol=0, abs_tol=1e-6),
                        'Native time does not match the chunk offset')
            require(any(a == offset and item['global_end_seconds'] <= b for a, b in chunks),
                    'Speech outside its chunk')
        else:
            require(re.fullmatch(r'f[0-9]+', record) and re.fullmatch(r'[0-9a-f]{64}', item['sha256']),
                    'Check evidence ID and published digest format')
            if kind == 'video':
                require(item['kind'] == 'reviewed_frame' and seconds(item['global_time_seconds'])
                        and item['global_time_seconds'] <= duration, 'Frame outside the video')
            else:
                require(type(item['image_index']) is int and 1 <= item['image_index'] <= doc['image_count'],
                        'Image outside the post')
    return doc


def load(case):
    require(case in CASES, 'Use long, short or note')
    return check(case, json.loads((BASE / (case + '.json')).read_text(encoding='utf-8-sig')))


def locate(item, english):
    if 'image_index' in item:
        return ('Image ' if english else '图片 ') + str(item['image_index'])
    if 'global_time_seconds' in item:
        return ('Frame at ' if english else '画面时刻 ') + f"{item['global_time_seconds']:.3f} s"
    return (('Speech ' if english else '语音区间 ') +
            f"{item['global_start_seconds']:.3f}–{item['global_end_seconds']:.3f} s")


def select(doc, evidence_id, english=False):
    lang = 'en' if english else 'zh-CN'
    for i, item in enumerate(doc['evidence']):
        if key(item) == evidence_id:
            result = {k: v for k, v in item.items() if k != 'observation'}
            return {
                'case': doc['case'], 'id': evidence_id, 'source': doc['source'],
                'location': locate(item, english), 'observation': item['observation'][lang],
                'metadata': result, 'scope': doc['review']['scope'][lang],
                'record': f"docs/cases/{doc['case']}.json#/evidence/{i}", 'language': lang
            }
    raise ValueError('Unknown evidence ID in this case. List the case first.')


def markdown(rec):
    en = rec['language'] == 'en'
    src = rec['source']
    lines = [
        f"# {rec['case']} / {rec['id']} · {rec['location']}", '',
        rec['observation'], '',
        ('Source' if en else '作品') + f"　[{src['title']}]({src['url']}) · {src['author']}",
        ('Record' if en else '记录') + f"　`{rec['record']}`",
    ]
    meta = rec['metadata']
    if 'sha256' in meta:
        lines.append(f"SHA-256　`{meta['sha256']}`")
    else:
        lines.append(f"{meta['chunk_offset_seconds']} s + {meta['native_start_ms']}–{meta['native_end_ms']} ms")
    lines.extend(['', '## ' + ('Review scope' if en else '复核范围'), '', rec['scope'], ''])
    return '\n\n'.join(line for line in lines if line) + '\n'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('case', nargs='?', choices=CASES)
    parser.add_argument('id', nargs='?', help='Use the exact identifier printed by the case list')
    parser.add_argument('--lang', choices=('zh', 'en'), default='zh')
    parser.add_argument('--markdown', action='store_true', help='Print a single portable citation')
    args = parser.parse_args()
    if args.markdown and not args.id:
        parser.error('A note requires a case and an evidence ID')
    try:
        if args.id:
            result = select(load(args.case), args.id, args.lang == 'en')
            if args.markdown:
                sys.stdout.write(markdown(result))
                return
        else:
            result = {}
            for name in ((args.case,) if args.case else CASES):
                doc = load(name)
                result[name] = {key(r): locate(r, args.lang == 'en') for r in doc['evidence']}
        print(json.dumps(result, ensure_ascii=False, indent=2, allow_nan=False))
    except (KeyError, OSError, TypeError, ValueError, OverflowError) as exc:
        parser.error(str(exc))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8', newline='\n')
    main()
