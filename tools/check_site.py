from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT
PAGES = SITE / "pages"


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.links = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        for name in ("href", "src"):
            if attrs.get(name):
                self.links.append(attrs[name])

    handle_startendtag = handle_starttag


def main():
    parsed = {}
    issues = []
    for file in sorted([SITE / "index.html", *PAGES.rglob("*.html")]):
        parser = PageParser()
        parser.feed(file.read_text(encoding="utf-8"))
        parsed[file.resolve()] = parser
        seen = set()
        for ident in parser.ids:
            if ident in seen:
                issues.append(f"Duplicate id: {file.relative_to(ROOT)} #{ident}")
            seen.add(ident)

    for file, parser in parsed.items():
        for link in parser.links:
            url = urlsplit(link)
            if url.scheme or url.netloc:
                continue
            target = (file.parent / unquote(url.path)).resolve() if url.path else file
            label = file.relative_to(ROOT)
            if not target.exists():
                issues.append(f"Broken link: {label} -> {link}")
            elif url.fragment and target.suffix.lower() == ".html":
                dest = parsed.get(target)
                if dest is not None and unquote(url.fragment) not in dest.ids:
                    issues.append(f"Broken anchor: {label} -> {link}")

    list_file = SITE / "assets/js/lectures.js"
    if not list_file.exists():
        list_file = SITE / "assets/js/nav.js"
    source = list_file.read_text(encoding="utf-8")
    entries = re.findall(r"\[['\"](pages/[^'\"]+\.html)['\"]\s*,", source)
    listed = {(SITE / entry).resolve() for entry in entries}
    for file in sorted(PAGES.rglob("*.html")):
        if file.resolve() not in listed:
            issues.append(f"Unlisted page: {file.relative_to(ROOT)}")
    for entry in entries:
        if not (SITE / entry).is_file():
            issues.append(f"Missing list file: {entry}")
    if list_file.name == "lectures.js":
        check_noscript(issues, source)
    for issue in issues:
        print(issue)
    print(f"Checked {len(parsed)} HTML files and {len(entries)} list entries; {len(issues)} issue(s).")
    return bool(issues)


def check_noscript(issues, source):
    lectures = re.findall(r"title:\s*'([^']+)',\s*topics:\s*\[\s*\['(pages/[^']+)'", source)
    home = (SITE / "index.html").read_text(encoding="utf-8")
    blocks = re.findall(r"<noscript>(.*?)</noscript>", home, re.S | re.I)
    if len(blocks) != 1:
        issues.append("Home page must have one noscript lecture list")
        return
    parser = PageParser()
    parser.feed(blocks[0])
    expected = [path for _, path in lectures]
    if parser.links != expected:
        issues.append("Home noscript links do not match lectures.js")
    if len(lectures) != 8:
        issues.append("Expected eight lectures in lectures.js")


if __name__ == "__main__":
    sys.exit(main())
