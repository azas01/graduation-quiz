# The Graduation Challenge

A mobile-first React + Vite graduation invitation experience with a 5-question personal quiz, Caesar cipher challenge (shift key 9, unlimited attempts), local progress persistence, and invitation reveal.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Personalize the site

1. Edit `src/data/questions.js` to update quiz questions, choices, and correct answers.
2. Edit `src/data/invitation.js` to add the real event date, time, venue, address, and Google Maps URL.
3. The Caesar cipher uses shift key 9 and allows unlimited attempts. Update `src/utils/caesarCipher.js` if you want to change the encrypted message, shift, or expected answer. Keep the cipher message and expected answer in sync.
4. Change the `base` value in `vite.config.js` to match your GitHub repository name. For a repository named `graduation-invitation`, keep `/graduation-invitation/`. For a user site repository named `username.github.io`, use `/`.

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository named `graduation-invitation` (or use your preferred repository name).
2. Set the matching `base` in `vite.config.js`.
3. Push this project to the repository.
4. In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
5. Add a workflow file at `.github/workflows/deploy.yml` using the example below.

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

## Notes

- Progress is stored in the visitor's browser using `localStorage`.
- The quiz and Caesar validation run client-side. This is suitable for a playful invitation, not for secure authentication or confidential content.
- Sound toggle is currently a visual placeholder; no audio file is bundled.
