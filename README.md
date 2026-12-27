# 🌍 Let's Taste the World

A playful, kid-friendly website for **Taste the World** — a weekly video series
and monthly hands-on event exploring food, history, and cultures around the
globe.

> Every dish is a story. Every table is a world.

---

## ✨ What's inside

| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | Photo carousel, next event, and animated culinary journey |
| About | `about.html` | The club's history, cooking events, community giving, and leadership |
| Events | `events.html` | Upcoming monthly events and culture days |
| Past Events | `past-events.html` | Archive (empty state to start) |
| Light the World | `light-the-world.html` | Giving projects, Sudan fundraiser and QR code, and impact map |
| Teams & Missions | `teams.html` | How kid-led teams and missions work |
| Videos | `videos.html` | Embedded YouTube Shorts and videos from the club's channel |

Plus:

- `assets/css/styles.css` — playful & colorful theme
- `assets/js/main.js` — mobile nav, scroll reveal, active link
- `.nojekyll` — tells GitHub Pages to serve the site as-is

No build step, no frameworks — just HTML, CSS, and a tiny bit of JavaScript.

---

## 🚀 Run locally

Just open `index.html` in your browser, or serve the folder:

```bash
# Python
python -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>.

---

## 🌐 Publish on GitHub Pages

This repo is already set up for GitHub Pages.

1. Push to GitHub:

   ```bash
   git add .
   git commit -m "Initial Taste the World site"
   git push origin main
   ```

2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, choose:
   - **Source**: *Deploy from a branch*
   - **Branch**: `main` / `/ (root)`
4. Save. After a minute your site will be live at:

   ```
   https://starspeaker2013.github.io/taste_the_world/
   ```

---

## ✏️ Customize

- **Hero video** — replace the YouTube ID `teLaFd6qhcY` in `index.html` with
  your new hero video ID once it's ready.
- **Add a video** — `videos.html` is updated manually. Copy an existing
  `.video-card` block to the top of the Shorts or Videos grid, change the
  YouTube `embed/VIDEO_ID`, and update the iframe title and visible copy.
- **Events** — edit `data/events.json`; the home-page preview and upcoming
  event cards are rendered automatically. Include confirmed dates, locations,
  registration links, and any special pricing or donation instructions in the
  event details.
- **Past Events** — events move to `past-events.html` automatically after
  their date. Update their entry in `data/events.json` with photos or recap links.
  A recap button only appears when `recapUrl` or `youtubeUrl` is set.
  To credit a confirmed host, set `host.name` to their public display name
  and `host.profileId` to their leadership profile's ID in `about.html`.
- **Home map** — add `"map": { "country": "VN", "x": 793, "y": 213 }` to a
  country-themed event in `data/events.json`, using its country path ID and a point
  inside that path in `assets/world-map.svg` (1000 × 500 coordinates). Use the title
  format `Country — Dish`. The journey shows past stops and the next mapped event
  in date order, using the first gallery image, event photo, or flyer. The world
  overview highlights only countries with past events, regardless of playback. The static
  SVG highlights and country links in `index.html` are the no-script fallback.
- **Light the World** — update giving projects and their map pins in
  `light-the-world.html`. Keep project photos in `pic/lightTheWorld/`, with one
  folder per project. Keep the source and license in the caption when replacing
  a third-party photo. If the fundraising URL changes, update both the donation
  button and `assets/sudan-donation-qr.png` to point to the new URL.
- **Event photos** — keep event-day photos in `pic/Event/YYYY_MM/` using the
  event's year and zero-padded month (for example, `pic/Event/2026_11/`),
  separate from country-specific dish previews and flyers.
  Update the event's `eventPhotos` paths and any recap or carousel references.
  Hovering over photos does not move their frames; gallery thumbnails still
  open the full-size photo in a new tab.
  For carousel folders, update `FOLDERS` in `scripts/build-manifest.js` and run
  `node scripts/build-manifest.js` to generate their image lists.
- **Colors** — tweak CSS variables in `assets/css/styles.css` under `:root`.
- **Web analytics** — the shared script loads Cloudflare Web Analytics only
  on `tastetheworld.club`, so local and preview visits do not count.

**Find the club:** [YouTube](https://www.youtube.com/@tastetheworldclub) ·
[Instagram](https://www.instagram.com/tastetheworld.club/) ·
[Discord](https://discord.gg/hh5T7wAz4)

---

## 🎨 Theme

Playful & colorful — warm food-inspired palette:

- Terracotta `#e8593c`
- Mustard `#f5b800`
- Teal `#2bb7a8`
- Plum `#6b3fa0`
- Cream background

Fonts: **Fredoka** (display) + **Nunito** (body), loaded from Google Fonts.

---

🌎🍜🥟🌮🥖🍵 *Let's taste the world.*