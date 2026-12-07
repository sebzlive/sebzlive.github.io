# Sebin Siby — Pianist, Backing Singer & Music Producer

Personal portfolio website for Sebin Siby, based in Liverpool, UK.

## Structure

```
index.html              Page markup
css/style.css           All styles
js/script.js            Copy-email button, one-player-at-a-time, scroll reveal
assets/images/          Hero background, portrait, video thumbnails (.webp)
assets/audio/           Song recordings (.mp3)
assets/video/           Live performance clips (.mp4)
.nojekyll               Tells GitHub Pages to serve files as-is
```

## Publishing on GitHub Pages

1. Create a public repository named exactly `<github-username>.github.io`.
2. Upload everything in this folder (keep the folder structure) to the `main` branch.
3. Go to **Settings → Pages**, set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`.
4. The site goes live at `https://<github-username>.github.io` within a minute or two.

## Changing media

Replace a file in `assets/` with a new one of the same name, or update the
matching `src` / `poster` path in `index.html`.
