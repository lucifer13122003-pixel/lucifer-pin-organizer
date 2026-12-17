# Lucifer Pin Organizer — Public Website

Official public information website and privacy policy for **Lucifer Pin Organizer**, a planned personal Windows automation utility.

> **Important:** This repository contains **only** the static public website and privacy policy required for personal-use Pinterest developer application registration. The separate Python desktop automation utility is under development and is intentionally excluded from this repository.

## Project Status

- **Application:** Lucifer Pin Organizer
- **Publisher:** Lucifer
- **Type:** Personal Windows automation utility (single-user, free, non-commercial)
- **Status:** Planned / Under development (subject to official Pinterest API v5 approval)
- **Disclaimer:** Independent personal project; not affiliated with, sponsored by, or endorsed by Pinterest, Inc.

## Repository Structure

```text
lucifer-pin-organizer/
├── index.html
├── privacy.html
├── 404.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       ├── logo.svg
│       └── favicon.svg
├── .nojekyll
├── .gitignore
└── README.md
```

## Technology Stack

- HTML5
- CSS3 (global CSS variables, responsive grid/flex layouts, system fonts)
- Minimal Vanilla JavaScript (`assets/js/main.js` for accessible mobile menu behavior)
- Original SVG graphics (`logo.svg`, `favicon.svg`)
- GitHub Pages (static hosting, no build process required)

No external fonts, frameworks, cookies, analytics, tracking scripts, or backend services are used.

## Local Preview

You can preview the site locally with Python's built-in static HTTP server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

## GitHub Pages Deployment

Configured for static deployment directly from:

- **Branch:** `main`
- **Folder:** `/` (root)

All links and assets use relative paths so the site functions properly under a GitHub Pages repository subdirectory (e.g., `/lucifer-pin-organizer/`).
