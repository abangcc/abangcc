# Personal Site

A small, static personal website in English, plus a journal backed by the
`abangcc.journal` repository. Plain HTML, CSS, and a little JavaScript; the
only build step is a small Python script that assembles `/blog` for deployment.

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
scripts/build_site.py  Builds the deployable site and /blog from journal content
.github/workflows/deploy.yml  Publishes to gh-pages
```

The `blog/` directory does not exist in the repository. It is generated at
deploy time from the journal repository and published to `gh-pages`.

## Editing your information

Open `assets/site-data.js` and replace the placeholder values:

- `name`, `role`, `tagline`, `email`
- `socials` — GitHub, LinkedIn, X, email
- `navigation` — section labels and home-page descriptions
- `about` — intro, paragraphs, and quick facts
- `projects` — title, year, description, tags, link
- `writing.posts` — date, title, description, link
- `contact` — intro and reply note

Nothing is duplicated in the HTML pages, so a single edit updates the whole
site.

## Journal content

`abang.cc/blog` is generated from
[abangcc/abangcc.journal](https://github.com/abangcc/abangcc.journal):

- `gfbook.yaml` — book manifest with the chapter list
- `chapters/<id>.md` — one Markdown file per entry

Each chapter becomes a dated page under `/blog/`; the entry list is ordered
newest first. Entries with an empty body are skipped.

## Preview locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

To preview the site together with `/blog`, build it locally:

```bash
git clone https://github.com/abangcc/abangcc.journal.git .journal
python3 -m pip install pyyaml markdown
python3 scripts/build_site.py .journal dist
cd dist && python3 -m http.server 8000
```

Then visit <http://localhost:8000/blog/>.

## Deployment

GitHub Pages is served from the `gh-pages` branch. Do not push to `gh-pages`
by hand: the `Deploy site` workflow does it.

- A push to `main` builds the site plus the latest journal content and publishes
  to `gh-pages`.
- A schedule runs every 15 minutes as a fallback, so journal updates appear
  even without a site commit.
- `workflow_dispatch` and `repository_dispatch` (`journal-update`) can also
  trigger a deploy.

### Instant journal sync (optional)

To publish immediately when the journal changes, add a fine-grained personal
access token as a secret in the journal repository:

1. Create a fine-grained token with **Contents: Read and write** access to
   `abangcc/abangcc`.
2. In `abangcc/abangcc.journal` → Settings → Secrets and variables → Actions,
   add a secret named `SITE_DISPATCH_TOKEN`.
3. The `.github/workflows/notify-site.yml` workflow in the journal repository
   then dispatches `journal-update` to this repository on every push to
   `main`.

Without the secret, journal changes still sync on the 15-minute schedule.

`CNAME` and `.nojekyll` are published for GitHub Pages at `abang.cc`.
