# LIT PRESS — zixi-reasoning.github.io

The English-language site of LIT PRESS, an independent publisher in Chapel Hill, Orange County, North Carolina.

Built with VitePress. White paper, one cobalt ink (#0047AB), Georgia, and a 10 mm dot grid (#7E96B8) — the Study 02 cobalt Dürer design language, after *Melencolia I* (1514).

## Run

```bash
npm install
npm run docs:dev      # local development
npm run docs:build    # build to docs/.vitepress/dist
npm run docs:preview  # preview the build
```

## Edit

- Book list, blurbs and Leanpub links: `docs/.vitepress/books.mjs`
- Design tokens and layout: `docs/.vitepress/theme/custom.css`
- Cover images: `docs/public/covers/`
- Hero plate: `docs/public/art/melencolia-cobalt.jpg`
- Pages: `docs/index.md`, `docs/books/`, `docs/about.md`

## Deploy

Push to `main`. GitHub Actions builds the site and publishes it to GitHub Pages at <https://zixi-reasoning.github.io/>.

## Credits

*Melencolia I* (1514) by Albrecht Dürer — The Metropolitan Museum of Art, public domain (CC0).
