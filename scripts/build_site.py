#!/usr/bin/env python3
"""Build the static site and the journal blog for GitHub Pages.

Usage:
    python3 scripts/build_site.py <journal-dir> <output-dir>

The journal directory is a checkout of abangcc/abangcc.journal
(gfbook.yaml plus chapters/<id>.md). The output directory is published
to the gh-pages branch by GitHub Actions.
"""

from __future__ import annotations

import html
import re
import shutil
import sys
from datetime import date, datetime, timezone
from pathlib import Path

import markdown
import yaml

ROOT = Path(__file__).resolve().parent.parent

SITE_FILES = [
    "index.html",
    "about.html",
    "work.html",
    "writing.html",
    "contact.html",
    "CNAME",
    ".nojekyll",
]

PAGE_TEMPLATE = """<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title}</title>
    <meta name="description" content="{description}" />
    <link rel="stylesheet" href="../assets/styles.css" />
  </head>
  <body data-page="blog" data-base="../">
    <a class="skip-link" href="#main">Skip to content</a>

    <div class="container">
      <header class="site-header" data-header></header>

      <main id="main">
{content}
      </main>

      <footer class="site-footer" data-footer></footer>
    </div>

    <script src="../assets/site-data.js"></script>
    <script src="../assets/site.js"></script>
  </body>
</html>
"""

MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
]


def fail(message: str) -> None:
    raise SystemExit("build_site: " + message)


def format_date(value: date | None) -> str:
    if value is None:
        return ""
    return f"{MONTHS[value.month - 1]} {value.day}, {value.year}"


def parse_date(chapter: dict) -> date | None:
    raw = chapter.get("date")
    if isinstance(raw, datetime):
        return raw.date()
    if isinstance(raw, date):
        return raw
    if isinstance(raw, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", raw.strip()):
        return date.fromisoformat(raw.strip())

    created = chapter.get("created_time")
    if isinstance(created, (int, float)):
        return datetime.fromtimestamp(created / 1000, tz=timezone.utc).date()
    return None


def collect_chapters(items, result: list) -> None:
    for item in items or []:
        if not isinstance(item, dict):
            continue
        result.append(item)
        collect_chapters(item.get("chapters"), result)


def read_chapter_body(journal: Path, chapter: dict) -> str:
    chapter_id = chapter.get("id")
    if not chapter_id:
        return ""
    path = journal / "chapters" / f"{chapter_id}.md"
    if not path.exists():
        return ""

    lines = path.read_text(encoding="utf-8").splitlines()
    while lines and not lines[0].strip():
        lines.pop(0)
    if lines and re.match(r"^#\s+", lines[0]):
        lines.pop(0)
    return "\n".join(lines).strip()


def excerpt(source: str, limit: int = 150) -> str:
    text = re.sub(r"```.*?```", " ", source, flags=re.S)
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"[#>*_~`]+", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= limit:
        return text
    return text[: limit - 1].rstrip() + "\u2026"


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug or "entry"


def render_index(entries: list) -> str:
    if entries:
        items = "\n".join(
            f"""          <li>
            <a class="post" href="{entry['slug']}.html">
              <span class="post-main">
                <span class="post-title">{entry['heading']}</span>
                <span class="post-desc">{entry['excerpt']}</span>
              </span>
              <span class="post-arrow" aria-hidden="true">&rarr;</span>
            </a>
          </li>"""
            for entry in entries
        )
        body = f'        <ol class="posts journal-list">\n{items}\n        </ol>'
    else:
        body = (
            '        <p class="lede">No entries yet. '
            "New journal entries will appear here automatically.</p>"
        )

    content = f"""        <div class="page-head">
          <p class="eyebrow">Journal</p>
          <h1>Journal</h1>
          <p class="lede">Daily notes, published here automatically.</p>
        </div>

{body}"""
    return PAGE_TEMPLATE.format(
        title="Journal",
        description="Daily notes from Alan Bang's journal.",
        content=content,
    )


def render_entry(entry: dict, newer: dict | None, older: dict | None) -> str:
    newer_link = (
        f'<a href="{newer["slug"]}.html">&larr; Newer</a>'
        if newer
        else "<span></span>"
    )
    older_link = (
        f'<a href="{older["slug"]}.html">Older &rarr;</a>'
        if older
        else "<span></span>"
    )

    nav = ""
    if newer or older:
        nav = f"""
        <nav class="journal-nav" aria-label="Journal entries">
          {newer_link}
          {older_link}
        </nav>"""

    content = f"""        <div class="page-head">
          <p class="eyebrow">{entry['eyebrow']}</p>
          <h1>{entry['heading']}</h1>
        </div>

        <article class="prose journal-entry">
{entry['body_html']}
        </article>{nav}"""

    return PAGE_TEMPLATE.format(
        title=entry["heading"],
        description=entry["excerpt"] or "A journal entry by Alan Bang.",
        content=content,
    )


def build(journal_dir: Path, out_dir: Path) -> None:
    manifest_path = journal_dir / "gfbook.yaml"
    if not manifest_path.exists():
        fail(f"missing {manifest_path}")

    manifest = yaml.safe_load(manifest_path.read_text(encoding="utf-8")) or {}
    chapters: list = []
    collect_chapters(manifest.get("chapters"), chapters)

    entries = []
    used_slugs: set[str] = set()

    for chapter in chapters:
        body = read_chapter_body(journal_dir, chapter)
        if not body:
            continue

        entry_date = parse_date(chapter)
        title = str(chapter.get("title") or "").strip()
        date_titled = not title or bool(re.fullmatch(r"\d{4}-\d{2}-\d{2}", title))
        if entry_date and date_titled:
            heading = format_date(entry_date)
        else:
            heading = title or format_date(entry_date) or "Untitled"

        eyebrow = "Journal"
        if entry_date and not date_titled:
            eyebrow = f"Journal &middot; {format_date(entry_date)}"

        base_slug = entry_date.isoformat() if entry_date else slugify(title)
        slug = base_slug
        counter = 1
        while slug in used_slugs:
            slug = f"{base_slug}-{counter}"
            counter += 1
        used_slugs.add(slug)

        body_html = markdown.markdown(body, extensions=["extra", "sane_lists"])
        entries.append(
            {
                "slug": slug,
                "date": entry_date,
                "created": chapter.get("created_time") or 0,
                "heading": html.escape(heading),
                "eyebrow": eyebrow,
                "excerpt": html.escape(excerpt(body)),
                "body_html": body_html,
            }
        )

    entries.sort(key=lambda item: (item["date"] or date.min, item["created"]), reverse=True)

    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True)

    for name in SITE_FILES:
        source = ROOT / name
        if source.exists():
            shutil.copy2(source, out_dir / name)

    shutil.copytree(ROOT / "assets", out_dir / "assets")

    blog_dir = out_dir / "blog"
    blog_dir.mkdir()
    (blog_dir / "index.html").write_text(render_index(entries), encoding="utf-8")

    for index, entry in enumerate(entries):
        newer = entries[index - 1] if index > 0 else None
        older = entries[index + 1] if index + 1 < len(entries) else None
        page = render_entry(entry, newer, older)
        (blog_dir / f"{entry['slug']}.html").write_text(page, encoding="utf-8")

    print(f"Built site with {len(entries)} journal entr{'y' if len(entries) == 1 else 'ies'} into {out_dir}")


def main() -> None:
    if len(sys.argv) != 3:
        fail("usage: build_site.py <journal-dir> <output-dir>")
    build(Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve())


if __name__ == "__main__":
    main()
