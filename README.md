# DhakaFlix Hub

A fast, poster-rich web browser for your local ISP movie server (`http://172.16.50.4/`).
Browse **38,000+ movies & TV series** by category and year (**English Movies**, **Hindi Movies**, **South Indian Movies**, **South Hindi Dubbed**, **Kolkata Bangla Movies**, **Animation**, **Foreign Language**, **IMDb Top-250**, **3D Movies**, **TV & WEB Series**, **Korean TV & WEB Series**, and **Anime & Cartoon Series**) with real posters, instant global search, **Download**, **Seasons**, and **Copy Path** buttons.

---

## Features
- **Category & Year-wise browsing** — No more clicking through raw folders.
- **Movie Posters** — Loads directly from your ISP server at full LAN speed (with stylish fallback posters if missing or blocked).
- **Direct Download** & **Copy Path** buttons on every movie card (great for IDM & VLC).
- **Multi-file picker modal** — Handles folders with multiple video files (720p/1080p/parts).
- **Instant global search** across all 33,000+ indexed movies (shortcut: `/`).
- **Filters & Sorting** — Filter by quality (`4K`, `1080p`, `720p`, `3D`), audio (`Dual Audio`, `Multi Audio`, `Hindi Dub`, `Bangla Dub`), sort by name, year, recently added, or file size.
- **Watchlist / Saved Movies** — Stored locally in your browser.
- **Zero backend required** — 100% static HTML/CSS/JS ready for **GitHub Pages** or **Cloudflare Pages**.

---

## Run Locally (Best experience — no browser warnings)
1. Double-click **`start.bat`**.
2. Your browser will open **`http://localhost:8000`**.
3. Posters, downloads, and copy path all work immediately!

---

## Free Hosting on GitHub Pages (No domain needed)
1. Create a new repository on GitHub (e.g., `dhakaflix-hub`).
2. Upload/push all files from this folder (including `data/` and `.nojekyll`).
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
5. Wait ~1 minute and open `https://<your-username>.github.io/dhakaflix-hub/`.

> **Important tip for posters on GitHub Pages (`https://`):**
> Because GitHub Pages uses HTTPS and your ISP server (`http://172.16.50.x`) uses HTTP, browsers block HTTP images by default (Mixed Content).
> To enable real ISP posters once on Chrome/Edge:
> 1. Click the **tune / lock icon** next to the URL.
> 2. Open **Site settings**.
> 3. Change **Insecure content** → **Allow**.
> 4. Refresh the page!

### Alternative Free Hosting: Cloudflare Pages
- Also 100% free with no domain needed (`your-site.pages.dev`).
- Connect your GitHub repo on [pages.cloudflare.com](https://pages.cloudflare.com/), leave Build command blank, set Output directory to `/`, and deploy!
- Very fast CDN speed in Bangladesh.

---

## Updating the Movie List
Whenever new movies are uploaded to DhakaFlix:
1. Double-click **`update-catalog.bat`** (or run `python update-catalog.py`).
2. Wait ~35 seconds for `data/*.json` to refresh.
3. Commit and push the updated `data/` folder to GitHub (if hosted online).

> **Note:** Since `172.16.50.x` is a local ISP network IP, downloads and posters only work while connected to your ISP network.
