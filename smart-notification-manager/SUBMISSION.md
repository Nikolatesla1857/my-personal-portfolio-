# Capstone submission checklist

## Project files

- `demo.html` — standalone offline demo and public static site entry point.
- `app.html` — dashboard for the local Python API.
- `backend.py`, `summary.py` — local API and extractive preview helper.
- `training.json` — labeled examples used for the classifier.
- `evaluate.py` — small held-out evaluation script.
- `test_project.py` — Python unit tests.
- `test_demo.js`, `test_inbox.js` — offline model and interaction smoke tests.
- `browser_test.js` — Playwright test in Chromium.
- `PRESENTATION.md`, `ML-SETUP.md`, `DEPLOYMENT.md` — presentation, setup and hosting notes.

## Before submitting

- [ ] Download the project branch ZIP and extract it.
- [ ] Open `demo.html` in a modern browser.
- [ ] Load sample messages and add one fictional urgent assignment.
- [ ] Show category, priority reason, extractive preview and full message.
- [ ] Test manual priority, search, filters, read/unread and digest.
- [ ] Test JSON export/import, remove/undo and reload persistence.
- [ ] Capture screenshots with fictional data: dashboard, priority override, digest / analytics, and mobile layout.
- [ ] Run Python tests and evaluation; preserve the actual terminal output.
- [ ] Confirm the latest GitHub Actions test run is green and cite that exact run.
- [ ] Confirm the public Pages URL opens before adding it to a report or resume.
- [ ] Explain the limitations and privacy model honestly.

## Reproducible local checks

From this project directory:

```powershell
python -m unittest discover -v
python evaluate.py
node test_demo.js
node test_inbox.js
```

The browser test additionally needs Node.js, Playwright and Chromium:

```powershell
npm install --no-save playwright
npx playwright install chromium
python -m http.server 8000
```

In another terminal, run:

```powershell
node browser_test.js
```

The GitHub Actions workflow installs Playwright, starts a local static server, runs the Chromium test, and packages the capstone files as an artifact. A passing CI run is evidence that the automated checks passed at that revision; it is not proof of production readiness.

## Architecture

```mermaid
flowchart TD
  A[Manual notification input] --> B[Text preprocessing and tokenization]
  B --> C[Naive Bayes category prediction]
  A --> D[Keyword priority rules]
  A --> E[Extractive preview]
  C --> F[Local inbox]
  D --> F
  E --> F
  F --> G[Digest and analytics]
  F --> H[Local backup import and export]
```

## Evaluation and honest claims

The model evaluation is intentionally small and illustrative. Report the actual number of test cases and result from the run you personally or through CI verified. Do not present a small held-out sample as real-world accuracy, do not claim phone notification integration, and do not call the project production-ready.

## Privacy and limitations

The standalone demo stores messages in local browser storage. That storage is not encrypted. The Python server is intended for localhost demonstrations. There is no login, cloud sync, push notification service, phone notification access, or production-grade security. Use fictional sample messages only.

## Verification record (2027-01-01)

- [Automated test run 45](https://github.com/Nikolatesla1857/my-personal-portfolio-/actions/runs/53069292824) completed successfully at commit `55759bb687a89eef965c10ef6c5a2bc308a0668e`.
- [Pages deployment attempt](https://github.com/Nikolatesla1857/my-personal-portfolio-/actions/runs/53069155956) failed at the Pages configuration step with a 404. Enable Pages with GitHub Actions as the source, then rerun the deployment workflow. No public URL has been verified yet.
- Recheck the latest workflow after any changes. Test the published site in a browser before submission.
