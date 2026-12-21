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

## Backend hosting (free prototype)
A Render Blueprint is prepared in `render.yaml`. To review and create the free backend service, use the button below. Render will show the resources and settings before you confirm creation.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/aardhayakumari29-max/pi-network-dashboard)

Before confirming in Render:
1. Confirm the service uses the **Free** plan.
2. Confirm the service is named `pi-network-dashboard-api` and uses the Blueprint in this repository.
3. Set `ALLOWED_ORIGIN` to the exact HTTPS origin of the frontend after it has been published (no trailing slash). Do not guess this value.
4. Review Render's free-plan limitations: services may spin down after 15 minutes of inactivity and may take about a minute to wake.
5. If provider rules require an adult's consent or account ownership, have a parent/guardian handle the account step. Do not bypass age or consent requirements.

The backend is not live until the owner completes the provider's confirmation and the first deploy succeeds. After deployment, test `/health` and then configure `PI_DASHBOARD_API_BASE` in `config.js` with the exact backend HTTPS origin.

## Important next steps
1. Review and approve publication of the static preview before running the manual Pages workflow.
2. Create the separate HTTPS backend service using the Render Blueprint above.
3. Set the backend's `ALLOWED_ORIGIN` to the exact Pages origin and set `PI_DASHBOARD_API_BASE` in `config.js` to the backend HTTPS origin.
4. Test Pi sign-in inside Pi Browser.

This repository is not an official Pi Network product. Do not add wallet passphrase collection or private-key handling.

## GitHub Pages deployment (manual; not published yet)

A manual GitHub Actions workflow is prepared at `.github/workflows/pages.yml`.
It does not deploy automatically on commits.

To publish the static preview:
1. In GitHub, open **Settings → Pages** for this repository.
2. Set the build/deployment source to **GitHub Actions** and save.
3. Open **Actions → Deploy Pi Network Dashboard to GitHub Pages**.
4. Run the workflow only after reviewing the public preview and approving publication.

The site is not published by the repository change alone. Pi authentication remains incomplete until the separate backend is deployed and its URL is configured.
