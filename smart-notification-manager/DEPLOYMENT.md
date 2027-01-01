# Deployment — GitHub Pages

The public site is the standalone, static demo only. It does not deploy the Python API or create a production backend.

## One-time repository setting

1. Open the repository: https://github.com/Nikolatesla1857/my-personal-portfolio-
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Return to the **Actions** tab and run **Deploy notification manager demo**, or push a change to `smart-notification-manager/demo.html`.

The workflow copies `demo.html` to `site/index.html`, uploads the static artifact, and publishes it with GitHub Pages.

## Expected public URL

`https://nikolatesla1857.github.io/my-personal-portfolio-/`

This URL is an expected project-pages address, not a confirmation that deployment has succeeded. Share it only after the deployment workflow completes successfully and the page opens in a browser.

## Troubleshooting

- If the workflow reports that Pages is not configured or cannot retrieve the Pages site, verify the one-time **Source → GitHub Actions** setting above.
- If the workflow reports a permission error, inspect repository Actions permissions and the Pages environment.
- Check the deployment job's output URL and open it in a private browser window.
- The Python API version (`app.html` + `backend.py`) stays local; do not expose the development server publicly.
