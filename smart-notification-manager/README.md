# AI Smart Notification Manager — Project 5

![CI](https://github.com/Nikolatesla1857/my-personal-portfolio-/actions/workflows/notification-manager-tests.yml/badge.svg?branch=smart-notification-manager)

A capstone prototype for manually entered notifications. It categorizes messages using Multinomial Naive Bayes, assigns priority with transparent keyword rules, and displays extractive previews.

## Quick start — Windows, no installation

1. Open this repository and switch to the **smart-notification-manager** branch.
2. Select **Code → Download ZIP**, then extract the ZIP.
3. Open the extracted `smart-notification-manager` folder.
4. Double-click `demo.html`. It runs in a modern browser without Python, an API key or an internet connection.

The standalone demo stores its inbox in that browser's local storage. The Python app and standalone demo use separate inboxes. GitHub's file viewer does not execute HTML.

## Python version

Requires Python 3. Open PowerShell or Command Prompt in this folder and run:

```powershell
py backend.py
```

If the `py` command is unavailable, try `python backend.py`. Open http://127.0.0.1:8000/app.html in your browser. Stop the server with **Ctrl+C**. The server binds to localhost and is not intended for public hosting.

## Features

- Five categories: Academic, Work, Finance, Personal, Promotion; unknown-only text returns Other.
- High, Medium and Low priority via keyword rules with a reason.
- Extractive summaries, searchable inbox, category and priority filters.
- Read/unread status, priority sorting, unread digest and today-only digest filter.
- Category analytics and browser-local persistence.
- Bulk mark-as-read, JSON backup import/export (maximum 1 MB), and manual removal.

## Testing

```sh
python -m unittest discover -v
python evaluate.py
node test_demo.js
node test_inbox.js
```

GitHub Actions runs Python unit tests, the held-out evaluation, JavaScript syntax validation and offline-demo smoke tests. The small evaluation set classified 10/10 examples correctly in the recorded CI run; this is an illustrative sample, not a reliable real-world accuracy estimate. Node.js is needed for the standalone demo smoke tests. The inbox integration smoke test uses a lightweight simulated DOM to check adding, priority overrides, read status, removal, undo and persistence; it does not replace real-browser testing. Manually test browser import/export and inbox interactions before presenting.

## Suggested 3-minute demonstration

1. Open `demo.html` and load demo examples.
2. Show the category and priority for an urgent assignment.
3. Inspect the priority reason and full message.
4. Filter unread items, mark one read and show the digest updating.
5. Show category analytics and search.
6. Export a JSON backup, then import it to demonstrate portability.
7. Explain the model, rules and limitations.

## Architecture

Manual input → tokenization → Naive Bayes category + keyword priority → extractive preview → local inbox and analytics.

## Limitations and privacy

English-oriented tokenization, 50 training examples, small evaluation set, manual input only. It does not access phone notifications, provide accounts, sync across devices or implement production security. Priority is rule-based, not machine-learned. Summaries are extracts, not generative AI. Browser storage is not encrypted; do not enter sensitive information. The original `index.html` is a separate keyword-only baseline.

## Deployment

The standalone demo can be served by a static hosting provider as `demo.html`. No public deployment is configured. The Python server is for local demonstrations only.
