# SOL Hydrant — The Solana Faucet, but it's a Hydrant

A static black & white site for **The Solana Hydrant** — click the hydrant to claim a small drop
of SOL straight to your wallet.

This was reskinned from the original SOL faucet copy at
[ogsolfaucet.vercel.app](https://ogsolfaucet.vercel.app/) — same idea, but the tap is a
fire-hydrant-shaped button you literally click to crack open.

## What's in the site

- **Hero** with the hydrant, animated water drips + puddle, and a refill countdown.
- **Claim** section — captcha + Solana address input + a big clickable hydrant button.
- **What is Solana?** — short blurb.
- **Get a Wallet** — 4-step guide (install wallet → copy address → captcha → click hydrant).
- **Donate** — donation address `3uTjt1xLhrCjvrinuyBeMxFsAtKjNaX6xSHJH68ZJNiy` with copy button.
- **What's the catch?** — the original "no catch" sign-off.

## Run locally

It's plain HTML/CSS/JS. Open `index.html` in a browser, or:

```bash
python -m http.server 8765
# then visit http://localhost:8765
```

## Files

- `index.html` — markup
- `styles.css` — black/white + hydrant red theme + hydrant animations
- `script.js` — captcha, claim handler, hydrant burst animation, address copy, refill timer
- `hydrant.jpg` — the hydrant (used in nav, hero, and the claim button)
- `logo.png` — legacy logo (kept around)
- `favicon-32.png`, `favicon-64.png`, `apple-touch-icon.png` — favicons

## Notes

This is a **static** site. There is no backend dispensing SOL — the "claim" stores the address
in `localStorage` and plays an animation. To actually pay out, wire `handleClaim()` in
`script.js` to your faucet backend / Solana RPC.

The donation address `3uTjt1xLhrCjvrinuyBeMxFsAtKjNaX6xSHJH68ZJNiy` is hard-coded in
`index.html` and in the `DONATION_ADDR` constant in `script.js`.

## Disclaimer

Not financial advice. It's a hydrant on the internet.
