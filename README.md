# Enock Victor Portfolio

A React + TypeScript + Vite portfolio prepared for deployment to GitHub Pages.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Git

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Publish with GitHub Pages

1. Create a **public** GitHub repository named exactly `enockvictor22.github.io`.
2. Push this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions**.
5. Add a workflow that builds the Vite project and publishes the `dist` directory, or use the `gh-pages` deployment method below.

### Simple `gh-pages` deployment

```bash
npm install
npm run deploy
```

Then set **Settings → Pages → Deploy from a branch → gh-pages → / (root)**.

The expected website address is:

https://enockvictor22.github.io

## Before publishing

Update the profile and project details in `src/data.ts`. Do not publish placeholder email addresses, unverified skill claims, or project links that are not public and accessible.
