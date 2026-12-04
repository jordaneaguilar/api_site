# Assurance Plus, Inc. website

A static website built by the agency's owner using HTML, CSS, and JavaScript. No build step or server-side code is required.

## Preview

From this directory, run `python3 -m http.server 8000` and visit <http://localhost:8000>.

## Deploy

For Cloudflare Pages, connect the repository and use these settings:

- Root directory: `new_site`
- Build command: leave blank
- Build output directory: `.`

Commit and push changes to the production branch to deploy updates. The site can also be hosted under a GitHub Pages project path.

## Update

- Edit `index.html` for content, contact information, products, and carriers.
- Edit `styles.css` for styling and `script.js` for navigation and animations.
- Images and favicons are in `assets/`. The contractor section uses `contractor-tools.webp`, optimized from `Tools.jpeg`.
- Update both the Google Maps embed and directions links if the address changes. Loading the map connects visitors to Google.

Quote requests use phone or email links; there is no website form. Navigation and FAQs work without JavaScript, and animations respect reduced-motion preferences.
