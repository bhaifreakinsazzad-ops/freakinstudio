# Freakin Studio storefront

Static marketing storefront for freakinstudio.space.
Deploy: separate Vercel project with Root Directory = storefront (no build command).
The Creative Office OS app lives at the repository root and deploys to app.freakinstudio.space.

## Image format note (connector import)
Images are stored as base64-embedded SVG wrappers (e.g. hero.svg, content/01-brand-intro.svg)
because the GitHub connector push is UTF-8 text only. They render identically in browsers.
To restore original binaries later, decode the data URI inside each .svg back to .jpg/.webp/.png
and update references. Scheduled social-post image URLs point at the live Vercel deployment
(/content/*.jpg) and are unaffected by this repo copy.
