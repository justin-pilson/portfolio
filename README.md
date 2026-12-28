# byjustin. portfolio

A plain static site: HTML, CSS, and a little JavaScript. No build step and nothing to install.

## Pages

| File | Address | What it is |
| --- | --- | --- |
| `index.html` | `/` and `/home` | The welcome screen and the homepage, in one page. At `/` the welcome screen sits on top; "click to enter" flies the case files down into the homepage without loading a new page, and the address changes to `/home`. Opening `/home` directly skips the welcome screen. |
| `surge.html` | `/surge` | Surge case study. |

On computers, the homepage scales as a whole to fit the window (it's laid out for a 1610 x 902 window, and grows or shrinks from there), so it keeps the same proportions on any laptop or monitor. Phones and small tablets keep their own stacked layout. The scaling code is the first script in `index.html`'s `<head>`.

## Folders

- `js/` the page scripts: `cursor.js` (custom cursor) and `site.js` (welcome screen, fly-in, back button, case videos on hover).
- `assets/` pictures, logos, tool icons, and case videos.
- `assets/surge/` everything the Surge case study uses, including its two videos (`surge-video.mp4` and `surge-video-phone.mp4`).
- `favicon.svg`, `favicon.ico`, and `apple-touch-icon.png` are the "jp" folder icon for browser tabs and phone home screens. If you swap them, bump the `?v=2` in each page's `<head>` so browsers fetch the new one.
- `vercel.json` turns on clean addresses (so `/surge` works without `.html`) and sends `/home` to the same page as `/`.

## Deploying on Vercel

1. Keep everything in this folder at the top level of the GitHub repository (so `index.html` sits at the top, not inside another folder).
2. In Vercel, the project uses Framework Preset "Other" with the build settings left empty.

Every time a change is pushed to GitHub, Vercel updates the site by itself.

## Trying it on your computer

Opening the files by double-clicking won't work, because the links use addresses like `/home`.
From inside this folder, run `npx serve` and open the address it prints.
