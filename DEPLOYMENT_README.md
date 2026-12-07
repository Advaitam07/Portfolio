# Deployment

This project is a static React + Vite site deployed to GitHub Pages by GitHub Actions.

## GitHub Pages

1. Push the project to the `main` branch of `Advaitam07/Portfolio`.
2. In repository settings, open **Pages** and select **GitHub Actions** as the build and deployment source.
3. The workflow at `.github/workflows/deploy.yml` installs dependencies with `npm ci`, builds the site, and publishes `dist/`.
4. The Vite base path is `/Portfolio/`, matching the project-page URL `https://advaitam07.github.io/Portfolio/`.

The workflow uses Node.js 22 and requires no deployment secrets.

## Local production preview

```sh
npm ci
npm run build
npm run preview
```

The generated site is in `dist/`. The contact form uses a `mailto:` handoff and does not require a server-side form service.
