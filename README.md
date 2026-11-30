# Personal Site

A small, static personal website in English. Plain HTML, CSS, and a little
JavaScript — no build step, no dependencies.

## Structure

```
index.html          Home — introduction and section links
about.html          About
work.html           Projects / Work
writing.html        Writing
contact.html        Contact
assets/site-data.js All personal details live here (name, tagline, links,
                    projects, writing entries, contact info)
assets/site.js      Renders the shared layout and page content
assets/styles.css   Typography and layout
```

## Editing your information

Open `assets/site-data.js` and replace the placeholder values:

- `name`, `role`, `tagline`, `location`, `email`
- `socials` — GitHub, LinkedIn, X, email
- `navigation` — section labels and home-page descriptions
- `about` — intro, paragraphs, and quick facts
- `projects` — title, year, description, tags, link
- `writing.posts` — date, title, description, link
- `contact` — intro and reply note

Nothing is duplicated in the HTML pages, so a single edit updates the whole
site.

## Preview locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy

Upload the repository as static files to any host (GitHub Pages, Netlify,
Vercel, Cloudflare Pages, or a plain web server). There is no build command.
`CNAME` and `.nojekyll` are kept for GitHub Pages deployment at `abang.cc`.
