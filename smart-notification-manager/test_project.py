import unittest
from backend import classify, model
from summary import summarize

class ProjectTests(unittest.TestCase):
    def test_categories(self):
        for text, expected in [
            ("college lecture assignment", "Academic"),
            ("client office project", "Work"),
            ("bank invoice payment", "Finance"),
            ("family birthday dinner", "Personal"),
            ("discount coupon sale", "Promotion"),
            ("xyzzy", "Other"),
        ]:
            with self.subTest(text=text):
                self.assertEqual(model.predict(text), expected)

    def test_priority(self):
        self.assertEqual(classify("urgent payment")["priority"], "High")
        self.assertEqual(classify("meeting tomorrow")["priority"], "Medium")
        self.assertEqual(classify("hello")["priority"], "Low")

    def test_summary(self):
        self.assertEqual(summarize("Short message"), "Short message")
        self.assertLessEqual(len(summarize("word " * 100)), 162)
        self.assertIn("summary", classify("hello"))

if __name__ == "__main__":
    unittest.main()
