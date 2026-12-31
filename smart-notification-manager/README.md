# AI Smart Notification Manager — Project 5

A capstone prototype for manually entered notifications. It categorizes messages using Multinomial Naive Bayes, assigns priority with transparent keyword rules, and displays extractive previews.

## Quick start (no installation)
Open **demo.html** in a modern browser after downloading the project folder. The standalone demo runs locally without a server or API key. It uses an embedded snapshot of the training data and separate browser storage. On GitHub, use the raw file downloaded locally; GitHub's file viewer does not execute HTML.

## Python version
Requires Python 3. From this folder:
```sh
python backend.py
```
Open http://127.0.0.1:8000/app.html. This version trains from training.json at startup and calls the local classification API. The server binds to localhost and is not intended for public hosting.

## Features
- Five categories: Academic, Work, Finance, Personal, Promotion; unknown-only text returns Other.
- High, Medium and Low priority via keyword rules with a reason.
- Extractive summaries, searchable inbox, category and priority filters.
- Read/unread status, priority sorting, unread digest and today-only digest filter.
- Category analytics and browser-local persistence.
- Read/unread bulk action, import/export JSON backup (up to 1 MB), and manual removal.

## Testing
```sh
python -m unittest discover -v
python evaluate.py
node test_demo.js
```
GitHub Actions runs the Python tests and small held-out evaluation on pushes to the project branch. The evaluation set is illustrative, not a reliable real-world accuracy estimate. CI runs Python unit tests, a held-out evaluation, a JavaScript syntax check and offline classifier smoke tests. Manually test browser import/export and inbox interactions before presenting.

## Suggested 3-minute demonstration
1. Open demo.html and load demo examples.
2. Show the category and priority for an urgent assignment.
3. Inspect the priority reason and full message.
4. Filter unread items, mark one read and show the digest updating.
5. Show category analytics and search.
6. Export a JSON backup, then import it to demonstrate portability.
7. Explain the model, rules and limitations.

## Architecture
Manual input → tokenization → Naive Bayes category + keyword priority → extractive preview → local inbox and analytics.

## Limitations and privacy
English-oriented tokenization, 50 training examples, small evaluation set, manual input only. No device notification access, accounts, cross-device sync or production security. Summaries are extracts, not generative AI. Browser storage is not encrypted; do not enter sensitive information. The standalone demo and Python app have separate inboxes. The original index.html is a keyword-only baseline.

## Deployment
The standalone demo can be served by a static hosting provider as demo.html. No public deployment is configured by this project. The Python server is for local demonstrations only.
