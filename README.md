# $FAUCET — The Volume Faucet

A static black & white site for **$FAUCET**, a pump.fun token that takes **100% of its creator fees** and apes them into community-submitted pump.fun tokens **every 5 minutes**.

## What's in the site

- **Hero** with the $FAUCET logo, animated drip + puddle, and a live countdown to the next 5-minute drip.
- **How it works** — 4-step explainer.
- **Drop box** — paste a pump.fun contract address to add it to the local queue.
- **Schedule** — scrolling marquee showing the 5-minute cadence.
- **FAQ** — the usual disclaimers + mechanics.

## Run locally

It's plain HTML/CSS/JS. Open `index.html` in a browser, or:

```bash
python -m http.server 8765
# then visit http://localhost:8765
```

## Files

- `index.html` — markup
- `styles.css` — black & white theme
- `script.js` — drop-box form, localStorage queue, countdown
- `logo.png` — main logo
- `favicon-32.png`, `favicon-64.png`, `apple-touch-icon.png` — favicons

## Disclaimer

Not financial advice. It's a faucet on the internet that buys memecoins every 5 minutes.
