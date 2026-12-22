"""Offline behavior of the public evidence reader and retention rehearsal."""
import copy
import subprocess
import sys
import unittest
from unittest.mock import patch

import read_case as cases
import rehearse


class PublicRecords(unittest.TestCase):
    def test_each_entry_round_trips_to_its_own_observation(self):
        total = 0
        for name in cases.CASES:
            doc = cases.load(name)
            for index, item in enumerate(doc['evidence']):
                for lang in ('zh-CN', 'en'):
                    record = cases.select(doc, cases.key(item), lang == 'en')
                    self.assertEqual(record['observation'], item['observation'][lang])
                    self.assertEqual(record['record'], f'docs/cases/{name}.json#/evidence/{index}')
                    note = cases.markdown(record)
                    for text in [doc['source']['url'], doc['source']['author'], record['observation'],
                                 record['scope'], record['location'], record['record']]:
                        self.assertIn(text, note)
                    total += 1
        self.assertEqual(total, 30)

    def test_case_is_part_of_a_reference(self):
        a = cases.select(cases.load('short'), 'f00065')
        b = cases.select(cases.load('long'), 'f00065')
        self.assertNotEqual(a['source']['id'], b['source']['id'])
        self.assertEqual(a['metadata']['global_time_seconds'], 168.764)
        self.assertEqual(b['metadata']['global_time_seconds'], 308.084)
        with self.assertRaises(ValueError):
            cases.select(cases.load('note'), 'f00065')

    def test_speech_comes_from_offsets(self):
        doc = cases.load('long')
        record = cases.select(doc, 'speech-56')
        self.assertNotIn('sha256', record['metadata'])
        self.assertEqual(record['location'], '语音区间 301.640–308.720 s')
        doc['evidence'][-1]['global_start_seconds'] = 308.084
        with self.assertRaisesRegex(ValueError, 'Native time'):
            cases.check('long', doc)

    def test_rejects_gaps_and_changed_frame_clocks(self):
        for mutation in ('gap', 'frame', 'duplicate'):
            doc = cases.load('long')
            if mutation == 'gap':
                doc['audio_coverage']['chunks_seconds'][1][0] += 1
            if mutation == 'frame':
                doc['evidence'][0]['global_time_seconds'] = float('nan')
            if mutation == 'duplicate':
                doc['evidence'].append(copy.deepcopy(doc['evidence'][1]))
            with self.assertRaises(ValueError):
                cases.check('long', doc)

    def test_static_post_uses_image_order(self):
        doc = cases.load('note')
        ref = cases.select(doc, 'f00005', True)
        self.assertEqual(ref['location'], 'Image 5')
        self.assertNotIn('global_time_seconds', ref['metadata'])
        doc['evidence'][0]['image_index'] = 0
        with self.assertRaises(ValueError):
            cases.check('note', doc)

    def test_cli_fails_closed_without_guessing(self):
        for args in (['long', 'f99999'], ['--markdown'], ['other'], ['note', 'speech-56']):
            run = subprocess.run([sys.executable, '-B', cases.__file__, *args], capture_output=True)
            self.assertEqual(run.returncode, 2)
            self.assertEqual(run.stdout, b'')

    def test_fixture_retention_matrix(self):
        expected = {
            'approved': ('completed', False, True),
            'extra': ('cleanup_pending', False, False),
            'changed': ('cleanup_pending', True, False),
            'blank': ('review_ready', True, None),
            'stale_review': ('review_ready', True, None),
            'recovered': ('review_ready', True, None),
        }
        with patch('socket.socket.connect', side_effect=AssertionError('Network use')):
            for mode in rehearse.STEPS:
                row = rehearse.exercise(mode)
                self.assertEqual((row['state'], row['copy_present'], row['receipt_complete']), expected[mode])
                self.assertTrue(row['original_unchanged'] and row['report_present'])
                self.assertEqual(row['unlisted_present'], mode == 'extra')
                self.assertEqual(row['valid_text'], mode != 'blank')


if __name__ == '__main__':
    unittest.main(verbosity=2)
