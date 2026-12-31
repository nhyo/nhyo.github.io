# Qiwen Pang

Personal site built with Astro. The about, research, publications, project carousel, and individual project pages are generated as static HTML.

## Local development

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

## Check and build

```sh
npm run check
npm run build
npm run preview
```

The output is in `dist/`. To view a local build offline, open `dist/index.html` directly. Rebuild after editing the source.

## Editing

- Update the introduction in `src/components/Home.astro`.
- Edit profile links and the project list in `src/data/profile.ts`. Project order controls the home page cards and the carousel. Each project needs a unique ID and slug, plus a matching screenshot at `public/media/<id>.png`.
- Edit the research question, topics and project notes in `src/data/notes.ts`.
- Edit news items in `src/data/news.ts`, newest first.
- Add selected papers to `src/data/publications.ts`, newest first. They appear on the Publications page and in the home page carousel. An optional `image` names a figure in `public/media/`. Set `scholar` in `src/data/profile.ts` to your Google Scholar profile.
- The day and night illustrations and their frames are separate WebP files in `public/media/`. The component is `src/components/WallOpening.astro`, and the inner outlines are in `src/styles/aperture.css`.
- To show a portrait in both themes, put the image in `public/media/` and set `portrait.file`, `portrait.alt` and `portrait.position` in `src/data/profile.ts`. Clear the file name to restore the illustrations.
- All pages use `public/media/share.png` (1200 × 630) for social previews. Replace it separately when changing the portrait or affiliation, and keep `shareAlt` in `src/pages/[...page].astro` in sync.

## GitHub Pages

The site is configured for the user repository `nhyo/nhyo.github.io` at `https://nhyo.github.io/`.

1. When ready to publish, use an empty GitHub repository named `nhyo.github.io` under the `nhyo` account.
2. In Settings → Pages → Build and deployment, choose **GitHub Actions** as the source.
3. Push the project source, including the lockfile and `.github/workflows/pages.yml`, to `main`. The workflow checks the source and publishes only the contents of `dist/`. If Pages is enabled after the first push, run **Publish website to GitHub Pages** from the Actions tab.

The generated files in `dist/` and local dependencies are ignored by Git. The workflow does not require a personal access token.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
