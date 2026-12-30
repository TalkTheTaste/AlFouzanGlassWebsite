# Al Fouzan Glass & Aluminium website

Static HTML served by Cloudflare Pages from the repository root. There is no build step.

- `index.html`, `about/`, `services/`, `journal/`, `contact/`: the pages. The header and footer are repeated in each file, so change them everywhere.
- `assets/site.css`, `assets/site.js`: shared styles and scripts.
- `_headers`: security headers. A new third-party script or image host must be added to the policy there.
- `sitemap.xml`: add each new page.

## Quote form

The form on `/contact/` opens WhatsApp (+971 54 445 8323) with the visitor's answers filled in. The visitor presses send there. Nothing is stored or emailed by the site. The number is set in `assets/site.js` and in the form's `action` in `contact/index.html`.
