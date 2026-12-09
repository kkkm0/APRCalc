# APRCalc

[简体中文](README.zh-CN.md)

A minimal, two-way linked APR calculator. One page, one table: enter any two independent conditions (principal, APR, or an income amount for any period) and everything else updates live. Simple-interest APR, 365-day year. Pure static HTML/CSS/JS, PWA/offline, no tracking, no backend; data stays in your browser (LocalStorage).

## Files
`index.html` · `style.css` · `app.js` · `sw.js` · `manifest.webmanifest` · `icon.svg`

## Deploy to GitHub Pages
1. Create a repo and push these files to the `main` branch root.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
3. Visit `https://<user>.github.io/<repo>/`. All paths are relative, so project sub-paths work.
4. Replace the GitHub link in `index.html` footer with your repo URL.

## Custom domain
1. Settings → Pages → Custom domain → enter e.g. `apr.example.com` → Save (a `CNAME` file is created).
2. At your DNS provider add `CNAME apr → <user>.github.io` (for an apex domain, use A records for GitHub Pages IPs from the GitHub docs).
3. Enable *Enforce HTTPS* once the certificate is issued.

## Calculation
yearly = P × APR; daily = yearly/365; N days = yearly/365×N; month = /12; quarter = /4; half-year = /2. Reverse: APR = income ÷ P ÷ years. Bump `V` in `sw.js` after changes so installed PWAs refresh.

MIT License.
