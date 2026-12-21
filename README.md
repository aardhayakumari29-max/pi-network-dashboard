# Pi Network Dashboard

An independent, mobile-first community dashboard starter.

## Current status
- Responsive dashboard interface with a dark indigo / violet / aqua theme.
- Pi SDK script is included and configured for Testnet sandbox.
- The page clearly labels preview data and does not invent live balances, prices, mining rates, or KYC results.
- No wallet passphrase or private key is requested or stored.

## Files
- `index.html` — page structure and Pi SDK script include.
- `styles.css` — responsive visual design.
- `app.js` — Pi sign-in flow that sends the access token to the verification backend.
- `config.js` — backend URL configuration.
- `manifest.webmanifest` and `icon.svg` — installable app metadata and original icon.
- `PRIVACY.md` and `SECURITY.md` — preview privacy and security guidance.

## Pi sign-in backend
- A Node.js verification service is in `backend/`; it validates the Pi access token with the official `/v2/me` endpoint.
- GitHub Pages cannot run Node.js. The backend must be hosted separately, and `config.js` must contain that backend's HTTPS origin before sign-in can work.
- No Server API Key or wallet secret is required for `/me` verification. Never commit secrets.

## Important next steps
1. Review and approve publication of the static preview before running the manual Pages workflow.
2. Choose and approve a separate HTTPS host for the Node.js backend; GitHub Pages cannot run it.
3. Set the backend's `ALLOWED_ORIGIN` to the exact Pages origin and set `PI_DASHBOARD_API_BASE` in `config.js` to the backend HTTPS origin.
4. Test Pi sign-in inside Pi Browser. The backend verifies the access token with `GET /v2/me`; no Server API Key is needed for this endpoint.

This repository is not an official Pi Network product. Do not add wallet passphrase collection or private-key handling.

## GitHub Pages deployment (manual; not published yet)

A manual GitHub Actions workflow is prepared at `.github/workflows/pages.yml`.
It does not deploy automatically on commits.

To publish the static preview:
1. In GitHub, open **Settings → Pages** for this repository.
2. Set the build/deployment source to **GitHub Actions** and save.
3. Open **Actions → Deploy Pi Network Dashboard to GitHub Pages**.
4. Run workflow only after reviewing the public preview and approving publication.

The site is not published by this repository change alone. Pi authentication remains incomplete until the separate backend is deployed and its URL is configured. Do not publish until reviewed and approved.
