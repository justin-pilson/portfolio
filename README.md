# byjustin. portfolio

A plain static site: HTML, CSS, and a little JavaScript. No build step and nothing to install.

## Pages

| File | Address | What it is |
| --- | --- | --- |
| `index.html` | `/` | Welcome page with the folder. "click to enter" flies the case files into the homepage. |
| `home.html` | `/home` | Homepage: hero, badge, skills and tools folders, selected work. |
| `surge.html` | `/surge` | Surge case study. |

## Folders

- `js/` the page scripts: `cursor.js` (custom cursor, both pages), `welcome.js` (enter animation), `home.js` (fly-in, badge clock, case videos).
- `assets/` pictures, logos, tool icons, and case videos.
- `assets/surge/` everything the Surge case study uses.
- `vercel.json` turns on clean addresses, so `/home` works without `.html`.

## Before you deploy: add the two Surge videos

The Surge case study opens with a video. Put these two files in `assets/surge/` with exactly these names:

- `surge-video.mp4` (the full size video)
- `surge-video-phone.mp4` (the phone version)

Until they're there, the page shows the video's still image instead.

## Deploying on Vercel

1. Upload everything in this folder to the top level of a GitHub repository (so `index.html` sits at the top, not inside another folder).
2. In Vercel, choose Add New, then Project, and import that repository.
3. Leave Framework Preset as "Other" and leave the build settings empty. Click Deploy.

Every time you push a change to GitHub, Vercel updates the site by itself.

## Trying it on your computer

Opening the files by double-clicking won't work, because the links use addresses like `/home`.
From inside this folder, run `npx serve` and open the address it prints.
