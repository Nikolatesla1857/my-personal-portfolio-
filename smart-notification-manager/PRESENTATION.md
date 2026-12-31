# Capstone presentation guide

## 1. Problem
People receive many notifications and may miss important messages.

## 2. Solution
A manual-input smart inbox that categorizes messages, assigns urgency and highlights unread items.

## 3. Architecture
Input → tokenization → Naive Bayes classifier → keyword priority rules → extractive preview → inbox, digest and analytics.

## 4. Demonstration (3 minutes)
1. Open demo.html in a browser and load demo examples.
2. Enter: "Urgent: submit college assignment today".
3. Show category, priority and the keyword reason.
4. Filter unread messages and sort by priority.
5. Mark one message read and show the digest update.
6. Show category analytics and search.

## 5. Evaluation
Run python evaluate.py for the held-out illustrative set and python -m unittest discover -v for unit tests. Report actual results, not estimated accuracy. The small test set cannot establish production performance.

## 6. Limitations and future work
English-oriented vocabulary, manual input, small dataset, no device notification access or account sync. Future work: larger independently labeled datasets, multilingual evaluation, opt-in integrations and privacy controls.

## Viva questions
- Why Naive Bayes? It is lightweight and works with word-frequency features.
- Is priority learned? No, it is assigned using explicit keyword rules.
- Is the summary generative? No, it extracts or truncates the original text.
- Where is data stored? In the browser's local storage for the demo.
- Does it read phone notifications? No, messages are entered manually.
- Is it production-ready? No, it is a capstone prototype.
