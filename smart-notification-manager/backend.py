"""Local demo API: python backend.py (no external dependencies)."""
from collections import Counter
from http.server import SimpleHTTPRequestHandler, HTTPServer
from pathlib import Path
import json, re, math
from summary import summarize

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "training.json").read_text(encoding="utf-8"))

def tokens(text):
    return re.findall(r"[a-z]+", text.lower())

class Classifier:
    def __init__(self, examples):
        self.counts = {}
        self.docs = Counter()
        self.vocab = set()
        for row in examples:
            label = row["category"]
            words = tokens(row["text"])
            self.counts.setdefault(label, Counter()).update(words)
            self.docs[label] += 1
            self.vocab.update(words)
        self.total = sum(self.docs.values())
    def predict(self, text):
        words = [w for w in tokens(text) if w in self.vocab]
        scores = {}
        for label, counts in self.counts.items():
            score = math.log(self.docs[label] / self.total)
            denom = sum(counts.values()) + len(self.vocab)
            for word in words:
                score += math.log((counts[word] + 1) / denom)
            scores[label] = score
        best = max(scores, key=scores.get)
        return best if words else "Other"

model = Classifier(DATA)

def classify(text):
    words = set(tokens(text))
    high = sorted(words & {"urgent", "asap", "overdue", "emergency", "today", "deadline"})
    medium = sorted(words & {"tomorrow", "reminder", "soon", "meeting", "exam"})
    return {"summary": summarize(text), "category": model.predict(text), "priority": "High" if high else "Medium" if medium else "Low",
            "reason": "Priority keywords: " + ", ".join(high or medium) if high or medium else "No urgency keyword",
            "method": "Multinomial Naive Bayes + priority rules"}

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def do_POST(self):
        if self.path != "/api/classify":
            self.send_error(404)
            return
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 8192:
                raise ValueError()
            data = json.loads(self.rfile.read(size))
            text = data["text"]
            if not isinstance(text, str) or not 0 < len(text.strip()) <= 2000:
                raise ValueError()
            result = json.dumps(classify(text)).encode()
        except (ValueError, KeyError, TypeError):
            self.send_error(400, "Invalid request")
            return
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(result)))
        self.end_headers()
        self.wfile.write(result)

if __name__ == "__main__":
    print("Open http://127.0.0.1:8000")
    HTTPServer(("127.0.0.1", 8000), Handler).serve_forever()
