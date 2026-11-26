# NetworkLab — Computer Networking Roadmap

A responsive, single-page computer networking learning roadmap.

## Files

- `index.html` — page structure and metadata
- `style.css` — layout, colors, and responsive styling
- `script.js` — roadmap data, search, filters, and progress tracking

## Run locally

Open `index.html` in a web browser. No build tools or dependencies are required.
The Google Fonts import requires an internet connection; the page still works with a fallback font if unavailable.

## Deploy with GitHub Pages

1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, and this README to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish your site.

## Progress storage

Completed stages are saved in the current browser using `localStorage`.
Progress is not synced between different browsers or devices.
