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
- `app.js` — safe client-side SDK detection and status messaging.
- `manifest.webmanifest` and `icon.svg` — installable app metadata and original icon.
- `PRIVACY.md` and `SECURITY.md` — preview privacy and security guidance.

## Pi sign-in backend
- A Node.js verification service is in `backend/`; it validates the Pi access token with the official `/v2/me` endpoint.
- GitHub Pages cannot run Node.js. The backend must be hosted separately, and `config.js` must contain that backend's HTTPS origin before sign-in can work.
- No Server API Key or wallet secret is required for `/me` verification. Never commit secrets.

## Important next steps
1. Deploy using HTTPS.
2. Add the exact deployed HTTPS URL as the Pi Developer Portal redirect URI.
3. Implement a server-side authentication callback/token verification using the official Pi Platform API and a server-side secret stored in environment variables.
4. Only then enable Pi sign-in and display verified account information.

This repository is not an official Pi Network product. Do not add wallet passphrase collection or private-key handling.

## GitHub Pages deployment (manual; not published yet)

A manual GitHub Actions workflow is prepared at `.github/workflows/pages.yml`.
It does not deploy automatically on commits.

To publish the static preview:
1. In GitHub, open **Settings → Pages** for this repository.
2. Set the build/deployment source to **GitHub Actions** and save.
3. Open **Actions → Deploy Pi Network Dashboard to GitHub Pages**.
4. Run workflow only after reviewing the public preview and approving publication.

The site is not published by this repository change alone. Pi authentication still requires a secure backend and the exact HTTPS redirect URI in the Pi Developer Portal.
