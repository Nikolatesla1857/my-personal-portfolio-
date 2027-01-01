# Capstone submission checklist

## Deliverables
- `demo.html`: standalone offline demonstration (open in a browser).
- `app.html` + `backend.py`: local Python API version.
- `training.json`: labeled training examples.
- `test_project.py`, `test_demo.js`, `evaluate.py`: automated checks.
- `PRESENTATION.md`: speaking notes and viva questions.

## Architecture
```mermaid
flowchart TD
  A[Manual notification input] --> B[Tokenization]
  B --> C[Naive Bayes category]
  A --> D[Keyword priority rules]
  A --> E[Extractive preview]
  C --> F[Local inbox]
  D --> F
  E --> F
  F --> G[Digest and analytics]
```

## Submission steps
1. Download the branch ZIP and extract it.
2. Open demo.html; load examples and add an urgent assignment.
3. Verify search, filters, read status, digest and backup import/export in your browser.
4. Capture screenshots of the inbox, digest and analytics using fictional data.
5. Run the tests and save the actual output with the submission.
6. Present the problem, architecture, demo, evaluation and limitations.

## Evaluation
A recorded CI run passed 3 Python unit tests, 16 offline smoke checks and JavaScript syntax checks. The illustrative held-out evaluation scored 10/10; this small set does not establish real-world accuracy. See the workflow run for the exact revision tested:
https://github.com/Nikolatesla1857/my-personal-portfolio-/actions/runs/53011048339

## Limitations
Manual input only; no phone notification access, accounts or synchronization. Priority is rule-based, not learned. English-oriented training data is small. Browser storage is local and unencrypted. Do not enter sensitive data. Browser interaction testing and public hosting are separate steps.
