# AI Smart Notification Manager

![CI](https://github.com/Nikolatesla1857/my-personal-portfolio-/actions/workflows/notification-manager-tests.yml/badge.svg?branch=smart-notification-manager)

A responsive capstone prototype that turns manually entered notifications into a searchable inbox. It uses Multinomial Naive Bayes for category prediction, transparent keyword rules for priority, and extractive previews.

## Run the demo — no installation

1. Open the [project branch](https://github.com/Nikolatesla1857/my-personal-portfolio-/tree/smart-notification-manager/smart-notification-manager).
2. Download the branch ZIP and extract it.
3. Open `smart-notification-manager/demo.html` in a modern browser.
4. Select **Load demo examples**, then enter a test message.

The standalone demo works offline. It saves data in that browser's local storage. Storage is not encrypted; use fictional demo messages only.

## Python API version

Requires Python 3, no third-party Python packages.

```powershell
py backend.py
```

Then open http://127.0.0.1:8000/app.html. Stop the server with Ctrl+C. The server binds to localhost and is not configured for public hosting.

## Features

- Six outcomes: Academic, Work, Finance, Personal, Promotion, and Other.
- Priority levels: High, Medium, and Low, with a human-readable reason.
- Extractive previews; original message remains available.
- Search, category / priority / read-state filters, and sorting.
- Unread digest, today-only view, and text digest export.
- Category analytics, read/unread actions, and bulk mark-as-read.
- Manual priority override, remove/undo, JSON backup import/export.
- Mobile-responsive layout and browser-local persistence.

## Architecture

Manual input → tokenization → Naive Bayes category prediction → keyword-based priority rules → extractive preview → inbox, digest and analytics.

## Tests

```powershell
python -m unittest discover -v
python evaluate.py
node test_demo.js
node test_inbox.js
node browser_test.js
```

The final command requires Node.js and Playwright with Chromium installed. GitHub Actions installs these dependencies and runs the real-browser suite at a mobile viewport. It checks classification, priority changes, read state, search, backup import/export, bulk actions, removal/undo, persistence, and horizontal overflow.

See the [Actions workflow](https://github.com/Nikolatesla1857/my-personal-portfolio-/actions/workflows/notification-manager-tests.yml) for the latest run. Do not describe a build as passing unless the latest run is green.

## Deployment

The GitHub Pages deployment workflow publishes the standalone demo as the site's `index.html`. Enable **Settings → Pages → Build and deployment → Source → GitHub Actions** once, then push the project branch or run the deployment workflow manually. See [DEPLOYMENT.md](DEPLOYMENT.md). The Python API version is not deployed publicly.

## Presentation and submission

- [Presentation guide](PRESENTATION.md)
- [Submission checklist](SUBMISSION.md)
- [ML setup and limitations](ML-SETUP.md)
- [Deployment guide](DEPLOYMENT.md)

## Limitations and privacy

This is a learning prototype, not a production notification service. Messages are entered manually; it does not read phone notifications, send push alerts, create accounts, or sync between devices. The training set is small and English-oriented. Priority is rule-based, not learned. Summaries are extracts, not generative AI. Browser storage is local and unencrypted. Do not enter passwords, personal identifiers, financial details, or other sensitive information.

The Python server is for local demonstration only. Public hosting serves the static offline demo only; it does not expose a backend API or provide secure multi-user storage.
