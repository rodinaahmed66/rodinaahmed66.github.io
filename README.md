# Rodina Ahmed — Portfolio

Static one-page portfolio site. No build step, no framework.

## Run locally

From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

You can also just double-click `index.html`.

## Files

- `index.html` — all page content, plus the animated SVG characters/scenes
- `styles.css` — design (sketchbook collage style, light "Paper" / dark "Night" theme, responsive)
- `script.js` — theme toggle, mobile menu, scroll progress, count-up numbers, scroll reveal, demo video play/pause
- `assets/Rodina_Ahmed.pdf` — public CV for the "Download CV" button (phone number removed; the full CV with phone stays in `~/job-hunter/resumes/`)
- `assets/demos/masri.mp4`, `sentiment.mp4`, `asl.mp4` — compressed, muted demo videos from the project READMEs (~2.4 MB total)
- `favicon.svg` — crimson "RA" tab icon
- `robots.txt`, `sitemap.xml` — search-engine files
- Share tags (Open Graph / Twitter), canonical URL, and `robots.txt`/`sitemap.xml` assume the site lives at `https://rodinaahmed66.github.io/`. If you add a custom domain, update those URLs in `index.html`, `robots.txt`, and `sitemap.xml`.

Fonts (Google Fonts): **Caveat** for headings/handwritten labels, **Nunito** for body text.

## Demo videos

Project cards play their demo video automatically while visible (muted, looping).
Click a video (or focus it and press Enter/Space) to pause or play it.
Videos are skipped for visitors who prefer reduced motion.
To swap a video, replace the file in `assets/demos/` or change its `<source src="...">` in `index.html`.
The demo videos have no audio track (the `<video>` elements are muted anyway), which keeps them small.

## Add your photo

1. Save a headshot as `assets/photo.jpg`.
2. In `index.html`, inside the `.avatar` div, replace the monogram `<span>` with:

```html
<img class="avatar-img" src="assets/photo.jpg" alt="Rodina Ahmed" />
```

## Edit content

All text is directly in `index.html`. Links to projects and socials are there too.

## Host it later (free)

- **GitHub Pages:** push this folder to a repo named `rodinaahmed66.github.io` → live at `https://rodinaahmed66.github.io`
- **Vercel / Netlify:** connect the repo or drag-and-drop the folder → free HTTPS.
