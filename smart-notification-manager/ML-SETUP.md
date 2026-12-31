# ML dashboard setup

Requires Python 3, no third-party packages. In this directory run `python backend.py`, then open http://127.0.0.1:8000/app.html .

The model trains at startup on 30 labeled examples using multinomial Naive Bayes. Priority is assigned by keyword rules. The browser stores entered messages locally; do not enter sensitive data.

Run `python evaluate.py` for a small held-out category evaluation and priority checks. Ten examples cannot establish real-world accuracy. The original index.html is the separate keyword-only baseline.

Limitations: English-only, small dataset, manual input, no device notification access. The server is for local demos only, not public deployment.
