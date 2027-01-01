# Four-minute capstone demo script

## Before the presentation
Open demo.html in a fresh browser profile. Use only fictional data. Load demo examples. Keep the original browser tab open as a fallback. Check the latest Actions run and public deployment separately.

## 0:00–0:30 — Problem
Important academic and work messages can be lost in a busy inbox. Our prototype organizes manually entered notifications by category and urgency.

## 0:30–1:15 — Solution
Enter: "Urgent: submit college assignment today".
Show the predicted category, priority reason and preview. Explain that the category uses a trained Naive Bayes model, while priority uses transparent keyword rules. The preview extracts text rather than generating it.

## 1:15–2:15 — Demonstration
Change the priority manually. Search for the message, filter the inbox, mark it read and show the unread digest. Remove an item and undo the action. Show the category analytics.

## 2:15–3:00 — Architecture
Manual input → tokenization → Naive Bayes category prediction. Separate keyword rules assign priority; an extractive preview preserves original wording. The inbox and digest use browser-local storage.

## 3:00–3:30 — Testing
Show the latest successful GitHub Actions run and explain the automated browser checks. Run python evaluate.py locally to report the actual held-out results; do not claim general real-world accuracy.

## 3:30–4:00 — Limitations and next steps
The dataset is small and English-oriented. This prototype does not read phone notifications or provide accounts, cloud sync or encrypted storage. Next steps include a larger labeled dataset, opt-in integrations and security review.

## Backup plan
If hosting is unavailable, open demo.html from the extracted project folder. If classification seems unexpected, show the actual result and explain the small training set rather than claiming a guaranteed prediction.
