# Aditya Pradeep Sharma — Portfolio

A responsive React and Vite portfolio for Software Engineering, AI, and Cloud projects.

## Run locally

Requirements: Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Vite uses `/Portfolio/` as its base path to match the GitHub Pages repository deployment.

## Validate and build

```sh
npm run lint
npm run build
npm run preview
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and deploys `dist/` to GitHub Pages when changes are pushed to `main`. In the repository settings, choose **Pages → Build and deployment → GitHub Actions**. The Vite base path is configured for the `Advaitam07/Portfolio` repository.

## Portfolio interactions

- Animated role text, a lightweight particle background, scroll progress, skills ticker, and pointer-lit project cards; motion is reduced for visitors who request reduced motion.
- The contact form opens the visitor's default email app with the message filled in; it does not submit to a backend.
- The resume download links to the PDF provided by Aditya.
- The terminal and CI/CD pipeline are interactive simulations. The pipeline does not run remote builds or deployments.
- Project cards link to public GitHub repositories. External live demos are not shown unless one is listed by a verified repository.
