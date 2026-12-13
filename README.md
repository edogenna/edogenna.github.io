# edogenna.me

Personal website of Edoardo Gennaretti, built with [Astro](https://astro.build) and deployed to GitHub Pages at [edogenna.me](https://edogenna.me).

## Develop

Requires Node 22.22+.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Update the CV

All page content lives in [`src/data/cv.ts`](src/data/cv.ts) — edit the entries there.
To update the downloadable PDF, replace [`public/cv_Edoardo_Gennaretti.pdf`](public/cv_Edoardo_Gennaretti.pdf).

## Link preview image

[`public/og.png`](public/og.png) is the card shown when the site is shared, and [`public/apple-touch-icon.png`](public/apple-touch-icon.png) is the iPhone home screen icon.
If your name or tagline changes, edit [`scripts/og-card.html`](scripts/og-card.html) and run `npm run og` (needs Google Chrome) to render both again.

## App screenshots

The Daily Facts and Gym Log cards show phone screenshots from [`src/assets/apps/`](src/assets/apps/).
When either app changes, run `npm run shots` (needs Google Chrome). It opens the live apps in a throwaway browser profile, fills them with the sample data in [`scripts/app-screenshots.mjs`](scripts/app-screenshots.mjs) and saves new screenshots.

## Logos

The logos beside the entries are in [`src/assets/logos/`](src/assets/logos/). Most are cropped and placed on white squares:

- UIC: [University of Illinois at Chicago circle logo](https://commons.wikimedia.org/wiki/File:University_of_Illinois_at_Chicago_circle_logo.svg), Wikimedia Commons, public domain.
- PoliMi: [Politecnico di Milano wordmark (2024)](https://commons.wikimedia.org/wiki/File:Politecnico_di_Milano_-_wordmark_(Italy,_2024).svg), Wikimedia Commons, public domain.
- DPI: [Dpi-under-black-green.png](https://commons.wikimedia.org/wiki/File:Dpi-under-black-green.png) by Discovery Partners Institute, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The cropped version here is under the same license.
- CyberChallenge.IT: the mark from the logo on [cyberchallenge.it](https://cyberchallenge.it/).
- Capture the Flame: the profile picture of the [Capture-The-Flame](https://github.com/Capture-The-Flame) GitHub organization.
- Atmosia: the start-up's app icon.
- Thesis: a graduation cap drawn for this site, in the site's green and blue.

Each entry's logo is set with `logo` in `src/data/cv.ts`.

## Deploy

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages.
In the repository's Settings → Pages, the source must be **GitHub Actions** and the custom domain `edogenna.me`, with Enforce HTTPS on.
With Actions deploys the custom domain comes only from that setting: GitHub ignores `public/CNAME`, so if the domain ever disappears, re-enter it there.
