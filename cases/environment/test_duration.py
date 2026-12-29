import unittest
class Study(unittest.TestCase):
    def test_duration(self):
        self.assertEqual(round(100 * (1 - 71.17 / 160.89), 1), 55.8)
