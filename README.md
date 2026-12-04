# Assurance Plus, Inc. website

A static website for Assurance Plus, Inc., built by the agency's owner.

The website is in [`new_site/`](./new_site/). It uses HTML, CSS, and JavaScript and does not require a build step.

## Preview

Run `python3 -m http.server 8000 --directory new_site` from the repository root, then visit <http://localhost:8000>.

## Deploy

For Cloudflare Pages, connect this repository, set the root directory to `new_site`, leave the build command blank, and set the build output directory to `.`. See the [site README](./new_site/README.md) for more details.
