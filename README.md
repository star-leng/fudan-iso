# Fudan International Student Arrival Guide

A public arrival guide website for international students preparing their first
days at Fudan University.

## GitHub Pages

The static website is exported to `docs/` so it can be hosted by GitHub Pages.

After pushing this repository to GitHub:

1. Open the repository on GitHub.
2. Go to `Settings` > `Pages`.
3. Set `Source` to `Deploy from a branch`.
4. Select branch `main` and folder `/docs`.
5. Save.

The public URL will usually be:

```text
https://<github-username>.github.io/<repository-name>/
```

## Update The Site

Edit the main website files:

- `app/page.tsx`
- `app/globals.css`
- `public/`

Then rebuild and export the static GitHub Pages version:

```bash
npm install
npm run build
npm run export:github-pages
```

Commit and push the updated `docs/` folder.
