#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

python3 - <<'PY'
import json
import re
import shutil
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

try:
    import yaml
except ImportError:
    sys.exit("Safety check requires PyYAML. See PUBLISHING.md for setup.")

dist = Path("dist")
if not dist.is_dir():
    sys.exit("dist/ is missing. Run npm run build before checking safety.")

failures = []
for path in (Path("public/CNAME"), dist / "CNAME"):
    if path.exists() or path.is_symlink():
        failures.append(f"{path}: CNAME is forbidden")

privacy_terms = re.compile(
    rb"newtonne-b200|hostkey|/home/hadry|tail430032|yitae\.dev|liqid", re.IGNORECASE
)
catalog_terms = re.compile(rb"AI Engineer NY|yw-pow|Personal document utilities")
for path in sorted(dist.rglob("*")):
    if path.is_file() and privacy_terms.search(path.read_bytes()):
        failures.append(f"{path}: contains a restricted privacy, vendor, or brand term")

for page in ("index.html", "about/index.html", "projects/index.html", "archive/index.html", "cv/index.html"):
    path = dist / page
    if not path.is_file():
        failures.append(f"{path}: required catalog page is missing")
    elif catalog_terms.search(path.read_bytes()):
        failures.append(f"{path}: contains restricted portfolio copy")

feeds = {
    path: path.read_text(encoding="utf-8")
    for path in (dist / "sitemap.xml", dist / "rss.xml")
    if path.is_file()
}
frontmatter = re.compile(r"\A\s*---[ \t]*\r?\n(.*?)^---[ \t]*\r?$", re.MULTILINE | re.DOTALL)
drafts = []
for collection in ("experiments", "writing"):
    base = Path("src/content") / collection
    for path in sorted(base.rglob("*")):
        if not path.is_file() or path.suffix not in (".md", ".mdx"):
            continue
        match = frontmatter.match(path.read_text(encoding="utf-8-sig"))
        try:
            data = yaml.safe_load(match.group(1)) if match else None
        except yaml.YAMLError:
            failures.append(f"{path}: invalid YAML frontmatter")
            continue
        if isinstance(data, dict) and data.get("draft") is True:
            drafts.append((collection, path.relative_to(base).with_suffix("").as_posix(), data.get("slug")))

# Match the glob loader's default IDs, including punctuation and nested index files.
if drafts:
    slugs = subprocess.run(
        ["node", "--input-type=module", "-e", """
import { readFileSync } from 'node:fs';
import { slug as githubSlug } from 'github-slugger';
const drafts = JSON.parse(readFileSync(0, 'utf8'));
console.log(JSON.stringify(drafts.map(([, name, slug]) =>
  slug || name.split('/').map((part) => githubSlug(part)).join('/').replace(/\\/index$/, '')
)));
"""],
        input=json.dumps(drafts), text=True, stdout=subprocess.PIPE, check=True,
    )
    for (collection, _, _), slug in zip(drafts, json.loads(slugs.stdout)):
        route = dist / collection / slug
        if route.exists() or route.is_symlink():
            failures.append(f"{route}: draft route is present")
        for path, text in feeds.items():
            if slug in text or slug in unquote(text):
                failures.append(f"{path}: contains draft slug {slug}")

git = shutil.which("git")
if git:
    tracked = subprocess.run(
        [git, "ls-files", "-z"], text=True, capture_output=True
    )
    if tracked.returncode:
        failures.append("git ls-files failed")
    for path in tracked.stdout.split("\0"):
        if not path:
            continue
        if path.startswith("drafts/") or re.search(r"neo4j-ce-(?:vs-)?ee", path, re.IGNORECASE):
            failures.append(f"{path}: restricted draft is tracked in Git")

for root in (Path("public"), dist):
    for path in sorted(root.rglob("*")):
        if (path.is_file() or path.is_symlink()) and re.search(
            r"neo4j-ce-(?:vs-)?ee", path.name, re.IGNORECASE
        ):
            failures.append(f"{path}: restricted experiment artifact")

required = (
    "robots.txt",
    "sitemap.xml",
    "rss.xml",
    "images/yitae-portrait.jpg",
    "images/yitae-about.jpg",
    "images/og-card.png",
)
for name in required:
    path = dist / name
    if not path.is_file() or path.stat().st_size == 0:
        failures.append(f"{path}: required asset is missing or empty")


class OpenGraphImages(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta" and attrs.get("property") == "og:image":
            self.images.append((attrs.get("content") or "").strip())


site = "https://tteon.github.io"
dist_root = dist.resolve()
pages = []
for section in ("experiments", "writing"):
    section_dir = dist / section
    for page in sorted(section_dir.glob("**/index.html")):
        if page.parent != section_dir:
            pages.append(page)
for page in pages:
    parser = OpenGraphImages()
    parser.feed(page.read_text(encoding="utf-8"))
    parser.close()
    if not parser.images or not all(parser.images):
        failures.append(f"{page}: missing or empty og:image")
        continue
    page_url = site + "/" + page.relative_to(dist).as_posix()
    for image in parser.images:
        try:
            url = urlsplit(urljoin(page_url, image))
            target = (dist / unquote(url.path).lstrip("/")).resolve()
        except (ValueError, RuntimeError):
            failures.append(f"{page}: invalid og:image URL")
            continue
        if (
            url.scheme != "https"
            or url.netloc != "tteon.github.io"
            or not target.is_relative_to(dist_root)
            or not target.is_file()
        ):
            failures.append(f"{page}: og:image must point to an existing local file in dist/")

if failures:
    print("Safety and privacy checks failed:", file=sys.stderr)
    for failure in failures:
        print(f"  - {failure}", file=sys.stderr)
    sys.exit(1)

draft_tracking = "tracked and public restricted drafts" if git else "public restricted drafts (Git unavailable)"
print("All 7 safety checks passed:")
print("  1. Build output and CNAME")
print("  2. Site-wide privacy, vendor, and brand terms")
print("  3. Home, About, Projects, Archive, and CV copy")
print(f"  4. Draft routes, sitemap, and RSS (drafts checked: {len(drafts)})")
print(f"  5. Restricted draft guard ({draft_tracking})")
print("  6. Required SEO and social assets")
print(f"  7. Experiment & Writing og:image tags ({len(pages)} detail pages)")
PY
