# USDC Hydrant — The Stablecoin Faucet, but it's a Hydrant

A static USDC-blue site for **The USDC Hydrant** — click the hydrant to claim **$5 USDC** straight
to your Solana wallet, every 30 minutes.

Reskinned from the SOL Hydrant (same fire-hydrant button you literally click to crack open) but
the tap now dispenses dollars instead of SOL.

## What's in the site

- **Hero** with the hydrant, animated water drips + puddle, and a refill countdown.
- **Claim** section — captcha + Solana address input + a big clickable hydrant button.
- **What is USDC?** — short blurb pointing at circle.com/usdc.
- **Get a Wallet** — 4-step guide (install wallet → copy address → captcha → click hydrant).
- **Donate** — donation address `3uTjt1xLhrCjvrinuyBeMxFsAtKjNaX6xSHJH68ZJNiy` with copy button.
- **What's the catch?** — the original "no catch" sign-off, USDC-flavored.

## Run locally

It's plain HTML/CSS/JS. Open `index.html` in a browser, or:

```bash
python -m http.server 8765
# then visit http://localhost:8765
```

## Files

- `index.html` — markup (rebranded to USDC Hydrant)
- `styles.css` — light theme + USDC blue accent (`#2775ca`) + hydrant animations
- `script.js` — captcha, claim handler, hydrant burst animation, address copy, **30-min refill timer**
- `hydrant.jpg` — the blue hydrant (used in nav, hero, claim button, footer)
- `logo.png` — same image, full size
- `favicon-32.png`, `favicon-64.png`, `apple-touch-icon.png`, `favicon.ico` — favicon set

## Notes

This is a **static** site. There is no backend dispensing USDC — the "claim" stores the address
in `localStorage` and plays an animation. To actually pay out, wire `handleClaim()` in
`script.js` to your faucet backend (SPL token transfer of USDC mint `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`).

The donation address `3uTjt1xLhrCjvrinuyBeMxFsAtKjNaX6xSHJH68ZJNiy` is hard-coded in
`index.html` and in the `DONATION_ADDR` constant in `script.js`.

## Disclaimer

Not financial advice. It's a hydrant on the internet.
