# Assurance Plus website

A standalone static website. No framework, build step, or server-side code is required.

## Preview

From this directory, run `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Deploy

For Cloudflare Pages, connect the GitHub repository and set the root directory to `new_site`, leave the build command empty, and set the build output directory to `.`. Alternatively, upload the contents of this directory as a static site. All links and assets are relative, so it can also be hosted under a GitHub Pages project path.

## Before launch

- Confirm the contact details, products, featured carriers, appointments, and experience claim in `index.html`. The carrier list reflects the existing website and may have changed.
- The featured carrier logos in `assets/carriers/` were retrieved from the current Assurance Plus website. Confirm current carrier relationships and permission to use their marks before publishing; replace them with approved, up-to-date assets as needed.
- Quote requests use the visitor's email application; they are not submitted through a website form. Visitors can also call directly. Do not send sensitive personal information by email.
- Review the site and any legal, accessibility, and insurance compliance requirements before publishing.

## Updating the site

- Products and carriers are editable sections in `index.html`; each product's email link includes its own subject.
- Carrier logos are informational, not links. FAQ answers use native HTML `details` elements and work without JavaScript.
- The hero uses the supplied `assets/blue-umbrella.svg`. To use a photograph instead, replace `.hero-art` in `index.html` with an image in `assets/`, provide meaningful alt text (or empty alt text for a purely decorative image), and use the `.hero-visual > img` rule in `styles.css` for cropping.
- The header and footer use the supplied full-width SVG logo. The other supplied logo options remain in `assets/` for future use.
- The about section uses the supplied square logo. The location section embeds Google Maps; update both its embed URL and directions link if the address changes. Loading the map connects visitors to Google.
- Scroll animations are progressively enhanced and respect the visitor's reduced-motion preference.
- The brighter blues, rounded surfaces, and directional reveals are inspired by the unfinished prototype; no template code or stock illustrations have been copied.
- Favicons and the web manifest are in `assets/favicon/`. Manifest icon paths are relative so the site also works under a GitHub Pages project path.
