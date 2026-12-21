# Rituparno Sen: PM portfolio

Static site (HTML/CSS/JS, no build step), deployed on Vercel.

## Before you deploy
1. Put your CV at `assets/Rituparno_Sen_CV.pdf` (the CV links point there).
2. Search the files for anything marked in the chat as "confirm" and fix the wording.

## Deploy (about 10 minutes)
1. Create a new **public** repo on GitHub under Seasonal-leaves, e.g. `portfolio`.
2. Upload every file in this folder to it (drag and drop works on github.com).
3. Go to vercel.com → sign in with GitHub → **Add New → Project** → import `portfolio`.
4. Framework preset: **Other**. Leave the build command and output directory empty. Click **Deploy**.
5. Live at https://rituparnosen.vercel.app (project name: rituparnosen).

Every push to `main` redeploys automatically.

## Editing
- Home page: `index.html`
- Case studies: `work/*.html`
- Colours and fonts: the top of `styles.css`
