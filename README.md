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

## Important next steps
1. Deploy using HTTPS.
2. Add the exact deployed HTTPS URL as the Pi Developer Portal redirect URI.
3. Implement a server-side authentication callback/token verification using the official Pi Platform API and a server-side secret stored in environment variables.
4. Only then enable Pi sign-in and display verified account information.

This repository is not an official Pi Network product. Do not add wallet passphrase collection or private-key handling.