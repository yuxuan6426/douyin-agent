"""Offline retention rehearsal. Only new, disposable test directories are used."""
import json
from pathlib import Path
import tempfile
from types import SimpleNamespace
from PIL import Image
import da

STEPS = ('approved', 'changed', 'extra', 'blank', 'stale_review', 'recovered')
MARK = (12, 43, 86)


def exercise(mode):
    if mode not in STEPS:
        raise ValueError('Unknown fixture')
    with tempfile.TemporaryDirectory(prefix='da-') as root:
        area = Path(root).resolve()
        source = area / 'original.png'
        Image.new('RGB', (48, 48), MARK).save(source)
        before = da.sha(source)
        receipt = area / 'fixture.json'
        da.write(receipt, {'route': 'user_import', 'expected_images': 1, 'order_verified': True})
        taken = da.adopt(area, SimpleNamespace(source=str(source), media=[source],
                         receipt=receipt, title='Synthetic practice', author='Local fixture'))
        if taken['integrity']['status'] != 'passed':
            raise RuntimeError('Check test image')
        job = Path(taken['job'])
        copy = job / da.read(job / 'metadata.json')['assets'][0]
        with Image.open(copy) as checked:
            if checked.size != (48, 48) or checked.getpixel((0, 0)) != MARK:
                raise RuntimeError('Fixture changed')
        # Write measured test observations. No recognition or model service.
        observation = {'evidence': 'i001', 'observation': '48 x 48. Pixel (0,0) = (12,43,86).'}
        da.write(job / 'segments.json', [])
        da.write(job / 'understanding.json', [observation])
        report = job / 'analysis.md'
        report.write_text(' ' if mode == 'blank' else observation['observation'], encoding='utf-8')
        extra = job / 'extra.bin'
        if mode == 'recovered':
            da.state(job, 'failed', expires_at='2000-01-01T00:00:00+00:00')
            da.state(job, 'processing')
        da.state(job, 'review_ready')
        if mode == 'recovered':
            da.cleanup(area)
        else:
            da.write(job / 'review.json', {'status': 'sampled', 'analysis_sha256': da.sha(report),
                                            'checks': [observation]})
            if mode == 'changed':
                Image.new('RGB', (48, 48), (255, 255, 255)).save(copy)
            elif mode == 'extra':
                extra.write_bytes(b'Synthetic unknown file')
            elif mode == 'stale_review':
                report.write_text('Changed after review', encoding='utf-8')
            try:
                da.finalize(area, SimpleNamespace(job=job))
            except ValueError as error:
                expected = {'blank': 'empty_analysis', 'stale_review': 'Review needs evidence checks'}
                if mode not in expected or expected[mode] not in str(error):
                    raise
        state = da.read(job / 'state.json')
        result = da.read(job / 'cleanup.json') if (job / 'cleanup.json').exists() else None
        return {'mode': mode, 'state': state['status'], 'original_unchanged': da.sha(source) == before,
                'copy_present': copy.exists(), 'unlisted_present': extra.exists(),
                'report_present': report.is_file(), 'valid_text': da.validate(job)['valid'],
                'receipt_complete': result['complete'] if result else None}


if __name__ == '__main__':
    print(json.dumps([exercise(step) for step in STEPS], indent=2))
