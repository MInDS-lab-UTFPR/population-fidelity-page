# Artwork

Editable sources for the two committed raster assets. `npm run artwork` renders
both with [`rsvg-convert`](https://gitlab.gnome.org/GNOME/librsvg)
(`brew install librsvg`), reading the images they reference from `public/`. The
outputs are committed because GitHub Pages and social crawlers fetch them
directly.

| Source | Output | What it is |
| --- | --- | --- |
| `og-social-card.svg` | `public/og.png` | The 1200 × 630 link preview: the venue, the title and the stylized example |
| `favicon.svg` | `public/favicon.png` | The 512 × 512 site icon: the ICLR mark on a white tile |

`public/iclr-mark.svg` is the mark of the
[official ICLR logo](https://iclr.cc/static/core/img/ICLR-logo.svg), cut from the
wordmark with its shapes and colors unchanged. ICLR offers the logo for use on
presentations. The site's accents come from the same file: the slate of its
wordmark, its green darkened until it reads as text, and the cyan, green and lime
of its gradient on the rules.
