# AI Smart Notification Manager (Project 5)

Local capstone prototype for manually entered notifications.

## Run
Requires Python 3; no external packages or API keys. In this folder:
```sh
python backend.py
```
Open http://127.0.0.1:8000/app.html

## Features
- Multinomial Naive Bayes category classifier trained at startup on 30 labeled examples.
- Categories: Academic, Work, Finance, Personal, Promotion; unknown-only text returns Other.
- High/Medium/Low priority assigned by keyword rules, not machine learning.
- Extractive preview summaries, priority filter, local browser storage and removal.

## Evaluation
```sh
python evaluate.py
python -m unittest test_project.py
```
The ten held-out examples are illustrative, not a reliable real-world accuracy estimate.

## Demo
Enter a notification, classify it, inspect the category and priority, filter the inbox, and remove messages. The original index.html is a separate keyword-only baseline.

## Limitations
English-only tokenization, small dataset, manual input, no device notification access or authentication. Do not enter sensitive information. The HTTP server is for local demonstration only, not public deployment. Summaries are extracts or truncated previews, not generated paraphrases.
