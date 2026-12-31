"""Extractive summary: preserve original wording, no generated claims."""
import re

def summarize(text, limit=160):
    text = " ".join(text.split())
    if len(text) <= limit:
        return text
    sentences = re.split(r"(?<=[.!?])\s+", text)
    first = sentences[0]
    if len(first) <= limit:
        return first + (" …" if len(sentences) > 1 else "")
    cut = first[:limit].rsplit(" ", 1)[0]
    return (cut or first[:limit]) + " …"
