# Chez Sam & Mads

A little treasure chest from our monthly home cafés, September to December 2026:

- **perler & pastries**, Sep 26
- **mocktails & magnets**, Oct 29
- **caffeine & coasters**, Nov 25
- **the holly jolly hangout**, Dec 11

You knock on the door of our house, step inside, and find a cross-stitch hoop, a tiled backsplash hiding the invites, a cup shelf of vlogs and a fridge door of photos.

Built with React + Vite. No other dependencies.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

## Put it on GitHub

```bash
git init
git add .
git commit -m "chez sam & mads"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/chez-sam-and-mads.git
git push -u origin main
```

### Publish it with GitHub Pages

This repo includes a workflow (`.github/workflows/deploy.yml`) that builds and publishes the site every time you push to `main`.

1. On GitHub, open your repo, then **Settings → Pages**.
2. Under **Build and deployment → Source**, pick **GitHub Actions**.
3. Push to `main` (or re-run the workflow from the **Actions** tab).

The site will be live at `https://YOUR-USERNAME.github.io/chez-sam-and-mads/`.

## Adding the rest of the vlogs and photos

All the café details live in **`src/data/events.js`**.

**A vlog:** put the video in `public/media/` (MP4, H.264, ideally under ~25 MB), then set `video` on that café:

```js
video: media('vlog-oct.mp4'), vposter: media('vlog-oct-poster.webp'),
```

`vposter` is optional, it's the still shown before the video plays.

**Photos:** put them in `public/media/`, then fill in the matching spots in `PHOTOS`. For example, replace the generated list with your own:

```js
export const PHOTOS = [
  { e: EVENTS[0], i: 1, src: media('sep-1.jpg') },
  { e: EVENTS[0], i: 2, src: media('sep-2.jpg') },
  // ...
];
```

Any spot without a `src` shows a little stitched placeholder.

## Where things are

```
public/media/          logo, invites, vlogs and photos
src/data/events.js     the four cafés, vlogs and photos  ← edit this one
src/components/        one file per part of the house
  Intro.jsx            the front door
  Header.jsx           pegged paper tags + next-café sticky note
  Hero.jsx, Hoop.jsx   welcome + the cross-stitch hoop
  Invites.jsx          the tiled backsplash
  VlogShelf.jsx        the oak cup shelf
  Fridge.jsx           photos + ceramic magnets
  Footer.jsx           à bientôt
  Modal.jsx            the pop-up for vlogs, photos and invites
  bits.jsx             sheep, lawn, doodles, frames, stitched icons
src/art/               the drawings: tiles, cups, magnets, doodles, stitch motifs, SVG filters
src/styles.css         all the styling
```

## A note on large videos

GitHub refuses single files over 100 MB and warns above 50 MB. The September vlog here is about 14 MB. If a new vlog is bigger, shrink it first, for example with [HandBrake](https://handbrake.fr) (preset "Fast 1080p30") or:

```bash
ffmpeg -i input.mov -vf scale=1920:-2 -c:v libx264 -crf 24 -preset veryfast -c:a aac -b:a 128k -movflags +faststart vlog-oct.mp4
```
