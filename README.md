# Kamol Shermatov — CV Website

Minimalist, print-ready CV website inspired by `jarocki.me`, with an interactive **Terminal** mode, **JSON (`cv.json`)** view, **`⌘K` command palette**, **Light/Dark toggle**, and a **1-page Print / PDF Resume** stylesheet. Zero build step, zero runtime dependencies.

## Files
- `index.html` — Semantic CV layout + Terminal, JSON, and `⌘K` palette
- `styles.css` — Monochrome light/dark theme + `@media print` A4 PDF layout
- `app.js` — Interactive Terminal CLI, `⌘K` palette, latency benchmark replay, live Tashkent clock
- `cv.json` — Machine-readable CV endpoint (`curl -s https://your-domain/cv.json | jq`)

## Quick Hosting Options

### 1. GitHub Pages (Free, 1 minute)
1. Push the contents of `cv-site/` to a GitHub repo (e.g., `kamol-shermatov.github.io` or `cv`).
2. Go to **Settings → Pages → Deploy from a branch (`main` / root)**.
3. Done — live at `https://<username>.github.io/`.

### 2. Cloudflare Pages / Vercel / Netlify (Free, Global CDN)
- Connect your GitHub repo and set the publish directory to `cv-site` (no build command needed).

### 3. Self-Host on Hetzner VPS (Caddy)
Copy the folder to `/srv/cv` and add to your `Caddyfile`:
```caddy
cv.yourdomain.com {
    root * /srv/cv
    file_server
    encode gzip zstd
}
```
