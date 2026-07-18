# Apache Production Deployment Audit

Date: 2026-07-18

## Problem Summary

Production image requests were returning:

- `Status: 200`
- `Content-Type: text/html`

instead of an image MIME type such as `image/jpeg` or `image/png`.

JavaScript and CSS loaded correctly, and React Router deep links worked. That narrowed the issue to Apache rewrite behavior for static files rather than a Vite build failure or a React Router failure.

## Root Cause Analysis

There were two concrete findings in the current project:

1. The Apache fallback was too broad. Missing static asset URLs could fall through to `index.html`, so the browser received HTML for an image URL.
2. `src/pages/Internship.jsx` referenced `/interns/mitchelle-simon.jpg`, but the file was not present in `public/interns/` or the built `dist/interns/` directory.

The previous production rewrite depended on this condition:

```apache
RewriteCond %{DOCUMENT_ROOT}/dist/$1 -f
RewriteRule ^(.*)$ dist/$1 [L]

RewriteRule ^ dist/index.html [L]
```

That rule only works if all of these are true:

- `.htaccess` is in the Apache document root.
- the deployed build folder is exactly `DOCUMENT_ROOT/dist`.
- the requested file exists under that `dist` folder.

If any of those are false, Apache skips the static-file rule and serves `dist/index.html`. For image requests, that creates the exact browser symptom: HTTP 200 with `Content-Type: text/html`.

## Investigation Process

Commands used:

```bash
git status --short
rg --files
Get-ChildItem -Force
Get-Content vite.config.js
Get-Content package.json
Get-ChildItem -Recurse -File dist
rg -n "/(gallery|images|interns|assets|hero|logo|favicon|robots|sitemap|og-default|site\.webmanifest|work-)" src index.html public docs
npm.cmd run build
```

Observed project structure:

```text
public/
  gallery/
  images/
  interns/
  hero1.png
  logo.png
  robots.txt
  sitemap.xml

dist/
  assets/
  gallery/
  images/
  interns/
  hero1.png
  logo.png
  robots.txt
  sitemap.xml
  index.html
```

Build verification:

```bash
npm.cmd run build
```

Result: Vite build passed. Vite copied public assets into `dist/` as expected.

## Request Trace

Example failing request from the current codebase before the fix:

```text
React component
  src/pages/Internship.jsx
  img: "/interns/mitchelle-simon.jpg"

Generated JavaScript
  dist/assets/Internship-*.js keeps the root-relative URL
  Browser requests GET /interns/mitchelle-simon.jpg

Apache rewrite
  The old static rule checks:
  %{DOCUMENT_ROOT}/dist/interns/mitchelle-simon.jpg

Filesystem result
  public/interns/mitchelle-simon.jpg: missing
  dist/interns/mitchelle-simon.jpg: missing

Final response with old rewrite
  Fallback rule serves dist/index.html
  Browser receives 200 text/html for an image request
```

This is why the Network tab showed a successful HTTP status but the image still failed: the response body was the React HTML shell, not JPEG data.

## Why the Previous Solution Failed

The previous rewrite treated every unknown path as a React Router route. That is correct for `/about`, `/projects`, `/donate`, and `/media`, but incorrect for static asset paths such as:

- `/assets/index-*.js`
- `/gallery/01-gallery.jpg`
- `/images/Mahesh_Pandya.png`
- `/interns/missing-file.jpg`
- `/robots.txt`
- `/sitemap.xml`
- `/logo.png`

Static files should either be served as files or return a real 404. They should not be rewritten to `index.html`.

## Final Fix

Added `public/.htaccess`. Vite copies this file into `dist/.htaccess` during build, so it can be uploaded with the built site.

```apache
Options -MultiViews

RewriteEngine On
RewriteBase /

# Serve real files and directories directly.
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [END]

# Static asset URLs must never fall through to React's HTML shell.
RewriteRule ^(?:assets|gallery|images|interns)/ - [R=404,END]
RewriteRule ^(?:robots\.txt|sitemap\.xml|site\.webmanifest|logo\.png|og-default\.jpg|favicon(?:\.ico|\.svg)?|apple-touch-icon(?:\.png)?|.*\.(?:avif|bmp|css|gif|ico|jpe?g|js|json|map|mjs|mp4|pdf|png|svg|txt|webmanifest|webp|xml))$ - [R=404,END]

# React Router deep links resolve to the SPA entry point.
RewriteRule ^ index.html [END]
```

Also changed the missing Mitchelle Simon intern image reference to `null`, which activates the component's existing non-image fallback UI.

## Deployment Changes Made

Recommended production layout:

```text
public_html/
  .htaccess
  index.html
  assets/
  gallery/
  images/
  interns/
  logo.png
  robots.txt
  sitemap.xml
  site.webmanifest
```

This is Option B: upload the contents of `dist/` directly into `public_html/`.

Do not upload the repository root as the document root, and do not rely on `public_html/dist/...` unless the hosting account is intentionally configured that way. Keeping `dist/` as a nested production folder makes rewrite rules depend on `DOCUMENT_ROOT` assumptions and is easier to misconfigure.

## Apache Rewrite Rule Explanation

`Options -MultiViews` disables Apache content negotiation that can interfere with SPA routes.

`RewriteCond %{REQUEST_FILENAME} -f` and `RewriteCond %{REQUEST_FILENAME} -d` use the actual requested filesystem path. This is safer than hard-coding `%{DOCUMENT_ROOT}/dist/$1` because it works with the actual deployment root.

The static asset deny-fallback rules force missing image, JS, CSS, manifest, sitemap, and robot files to return 404. This makes production failures visible in DevTools instead of hiding them behind `index.html`.

The final rule rewrites everything else to `index.html`, which preserves React Router deep links.

## Static Asset Verification

These must be served as real static files when present:

- `/assets/`
- `/gallery/`
- `/images/`
- `/interns/`
- `/robots.txt`
- `/sitemap.xml`
- `/site.webmanifest`
- `/logo.png`
- `/og-default.jpg`
- favicon or apple-touch-icon files if added later

Expected browser behavior:

```text
/gallery/01-gallery.jpg       200 image/jpeg
/images/Mahesh_Pandya.png     200 image/png
/interns/akshay-menon.jpg     200 image/jpeg
/robots.txt                   200 text/plain
/sitemap.xml                  200 application/xml or text/xml
/missing-image.jpg            404, not 200 text/html
```

## React Router Verification

These URLs should continue to return `index.html` and render through React Router:

- `/about`
- `/projects`
- `/donate`
- `/media`
- `/publications`
- `/contribute`
- `/contribute/full-time`
- `/contribute/part-time`
- `/contribute/internships`
- `/admin/login`

This is correct because these are application routes, not static files.

## Image Path Guidance

For this deployment, root-relative paths are correct:

```jsx
<img src="/gallery/01-gallery.jpg" alt="..." />
```

Do not change these to:

```text
gallery/...
./gallery/...
```

Relative paths would break on deep routes. For example, from `/media`, `gallery/01-gallery.jpg` resolves to `/media/gallery/01-gallery.jpg`, which is wrong.

Root-relative paths match Vite's default `base: "/"` and an Apache deployment at the domain root.

## Vite Configuration

No `base` change is required.

The current Vite default base `/` is correct when the site is deployed at the domain root. A custom base is only needed for a subdirectory deployment such as:

```text
https://example.com/paryavaran-mitra/
```

In that case, both Vite `base` and Apache rewrite rules would need to be redesigned for the subpath.

## Best Practices

- Upload `dist/` contents, not the `dist/` folder, into `public_html/`.
- Keep `.htaccess` inside `public/` so it is included in every Vite build.
- Let real files pass through before applying SPA fallback.
- Never rewrite missing static assets to `index.html`.
- Treat `200 text/html` for an image URL as a rewrite failure or missing-file masking issue.
- Prefer root-relative asset URLs for public assets when deploying at domain root.
- After every deploy, test both deep routes and static files.

## Production Deployment Checklist

Before upload:

```bash
npm.cmd run lint
npm.cmd run build
```

Upload:

```text
dist/.htaccess
dist/index.html
dist/assets/
dist/gallery/
dist/images/
dist/interns/
dist/robots.txt
dist/sitemap.xml
dist/site.webmanifest
dist/logo.png
dist/og-default.jpg
```

After upload, verify in browser DevTools:

- Images return `image/jpeg` or `image/png`.
- JavaScript returns JavaScript MIME type.
- CSS returns CSS MIME type.
- Missing image paths return 404.
- React Router routes return HTML and render the correct page.
- Hard refresh works on `/about`, `/projects`, `/donate`, and `/media`.

## Lessons Learned

This issue looked like an image problem, but the decisive clue was the MIME type. A `200` response is not enough; the `Content-Type` must match the resource. When Apache returns `index.html` for an image URL, the browser correctly refuses to render it as an image.

For SPA deployments, the rewrite rule must distinguish between application routes and static asset URLs. React Router needs fallback behavior, but static assets need filesystem behavior.
