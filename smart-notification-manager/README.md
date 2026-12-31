# AI Smart Notification Manager (Project 5)

A browser-based capstone prototype. Manually enter notification text to classify it into Academic, Work, Finance, Personal, Promotion or Other, and assign High, Medium or Low priority.

## Run
Open `index.html` in a browser. Alternatively, run `python -m http.server 8000` from this folder and visit http://localhost:8000.

## Demo
Load examples, inspect matched keywords, filter by priority, add a new message, and remove it. Data is stored in browser localStorage; clear it using the UI. Do not enter sensitive information.

## Method
Tokenize English text into words; count category keyword matches and select the highest score (first category wins ties). Urgency keywords determine priority. This is an explainable rule-based NLP baseline, not a trained ML model. It does not access device notifications or require an API key.

## Limitations and next steps
Keyword rules miss context, negation and non-English text. Evaluate against a labeled test set and compare with a trained classifier before claiming accuracy. Add a trained model and evaluation metrics as a future extension.
