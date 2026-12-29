# Amitesh Kumar — Portfolio

A responsive, single-page portfolio for Amitesh Kumar, built with semantic HTML,
CSS, and dependency-free JavaScript for its navigation and interactive sections.

## Live site

The site is available at:

**https://itsamik7.github.io/amitesh-kumar-portfolio-website/**

## Run locally

No build step or package installation is needed. Open `index.html` in a browser, or serve the folder with any static web server,
for example:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deployment

The workflow in `.github/workflows/pages.yml` deploys the repository to GitHub Pages
when changes are pushed to `main`. A manual run from the repository’s **Actions**
tab redeploys `main`; other branches cannot replace the public site. The workflow
publishes the static site files, including `app.js`; no build command is required.

In the repository’s **Settings → Pages**, the publishing source must be set to
**GitHub Actions**. The workflow uses the `github-pages` environment and the standard
Pages deployment actions.

The hero portrait uses optimized transparent WebP files in `assets/`; its
background was removed locally from the provided photo.
