# debajyotimaz.github.io

Personal academic site. Plain HTML/CSS/JS, no build step.

- Content (papers, news, experience, honors, teaching): edit `data.js`
- Layout and styles: `index.html`
- CV: `cv.pdf`, kept in sync with `cv.tex` in the private repo https://github.com/debajyotimaz/resume_job_appl by `.github/workflows/sync-cv.yml` (runs on every push to that repo, daily, and on demand)

Pushing to `main` deploys via `.github/workflows/pages.yml`.
The previous Next.js version is kept on the `legacy-nextjs` branch.

## Photo gallery

Photos live in `assets/gallery/` (full size) and `assets/gallery/thumbs/` (thumbnails); the list is `gallery` in `data.js`. It is shown on its own page, `gallery.html`, linked from the nav next to CV. Shared styles live in `assets/site.css`.

Add a photo (needs `pip install pillow`):

    python3 tools/add_photo.py ~/Pictures/IMG_1234.jpg --caption "Poster session" --place "Suzhou, China" --date "Nov 2025" --cat Conferences

The script applies the camera rotation, removes all metadata (including GPS), resizes, and adds the entry at the top of `gallery`. Keep unprocessed originals out of the repo.
