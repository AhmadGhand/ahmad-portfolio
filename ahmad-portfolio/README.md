# Ahmad Ghandoura — Portfolio

React + Vite portfolio. Updated December 2026.

## Run locally

```sh
npm install
npm run dev
npm run build
```

## Update existing GitHub / Vercel deployment
Replace the files in the existing `ahmad-portfolio` directory with this package’s contents. Keep the Vercel root directory unchanged if it already points there. Vite build command: `npm run build`; output: `dist`.

## Content maintenance
Project data, contact links and skills are in `src/main.jsx`. Styling is in `src/style.css`. Public email and LinkedIn are taken from the existing CV; confirm before publishing. No private phone number, participant data, unpublished reports, or invented project links are included. To add a public CV, place a sanitized PDF at `public/resume.pdf` and set `profile.resume` to `/resume.pdf`. Project source/demo links can be added to individual project objects when verified.

V3 adds technical case studies to the first three project detail views, with source-based charts and an interactive loss-weight illustration. No unpublished reports, raw participant data, or private source code are bundled. Upload the contents of this folder into the existing GitHub deployment root, including src/cases.jsx. Existing Vite configuration is unchanged.
