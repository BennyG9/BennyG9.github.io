# How to edit your site

Put these files in the root of your GitHub Pages repo, next to your existing `media/` folder
(`index.html`, `projects.html`, `experience.html`, `style.css`, `gallery.js`).
`style.css` replaces your old one. The old inline-styled `index.html` is replaced too.

## Add a project or an experience

1. Open `projects.html` (or `experience.html`).
2. Near the top is a `<template>` block with a copy-paste template. Copy everything between
   `COPY FROM HERE` and `COPY TO HERE`.
3. Paste it inside `<div class="entries">`, above the other entries (newest first) or anywhere you like.
4. Edit the `id`, title, dates, text, image paths, and links.

The thumbnail strip at the bottom builds itself. You never edit it.

Tips:
- The `id` must be unique, lowercase, with no spaces. It becomes the link, like `projects.html#my-project`.
- The first image in `.media` is the thumbnail. Add more `<img>` tags for an image slider.
- Wrap an image in `<a class="play" href="VIDEO_LINK">` to make it open a demo video with a "Watch demo" badge.
- No images? Delete the whole `<div class="media">` block. Experience entries get a letter tile.
- Order on the page = order in the file. The first entry shows when the page opens.

## Show it on the home page (optional)

The home page only lists your featured items. In `index.html`, copy one `<a class="row" ...>` block
inside the Experience or Projects section and edit it. Its `href` is `projects.html#THE-ID`.

## Change colors or fonts

Everything is at the top of `style.css`, under `:root`.
