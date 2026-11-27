"""Verify the rendered SEO of the portfolio against a running server.

Usage: python3 scripts/verify-seo.py [BASE_URL]   (default http://localhost:3000)
Fetches real HTTP responses (no JavaScript execution), so it sees exactly what
a crawler sees. Exits 1 on any failure.
"""
import json
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000").rstrip("/")
PROD = "https://dev.criollolabs.com"
failures: list[str] = []


def check(ok: bool, label: str) -> None:
    print(("PASS " if ok else "FAIL ") + label)
    if not ok:
        failures.append(label)


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def fetch(path: str, follow: bool = True):
    opener = urllib.request.build_opener() if follow else urllib.request.build_opener(NoRedirect)
    try:
        response = opener.open(BASE + path, timeout=15)
        return response.status, dict(response.headers), response.read()
    except urllib.error.HTTPError as error:
        return error.code, dict(error.headers), error.read()


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.headings: list[tuple[str, str]] = []
        self.jsonld: list[str] = []
        self.imgs: list[dict] = []
        self.links: list[dict] = []
        self.text: list[str] = []
        self._tag = None
        self._buf = ""
        self._skip = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "script" and a.get("type") == "application/ld+json":
            self._tag, self._buf = "jsonld", ""
        elif tag in ("script", "style"):
            self._skip += 1
        elif tag in ("h1", "h2", "h3", "h4"):
            self._tag, self._buf = tag, ""
        elif tag == "img":
            self.imgs.append(a)
        elif tag == "a":
            self.links.append(a)

    def handle_endtag(self, tag):
        if self._tag == "jsonld" and tag == "script":
            self.jsonld.append(self._buf)
            self._tag = None
        elif tag in ("script", "style") and self._skip:
            self._skip -= 1
        elif self._tag == tag:
            self.headings.append((tag, " ".join(self._buf.split())))
            self._tag = None

    def handle_data(self, data):
        if self._tag:
            self._buf += data
        if not self._skip and self._tag != "jsonld":
            self.text.append(data)


PLACEHOLDER = re.compile(r"\[(tu|your)[^\]]*\]|undefined|lorem ipsum|example\.com", re.I)


def walk(value, path="$"):
    """Yield (path, value) for every leaf, to catch null/empty/placeholder values."""
    if isinstance(value, dict):
        for key, child in value.items():
            yield from walk(child, f"{path}.{key}")
    elif isinstance(value, list):
        for index, child in enumerate(value):
            yield from walk(child, f"{path}[{index}]")
    else:
        yield path, value


for locale, must_text in {
    "en": ["Bryant Caballero", "Senior Full Stack Developer", "Experience", "Projects", "Rodu", "React", "Node.js", "TypeScript"],
    "es": ["Bryant Caballero", "Desarrollador Full Stack Senior", "Experiencia", "Proyectos", "Rodu", "React", "Node.js", "TypeScript"],
}.items():
    print(f"\n== /{locale}")
    status, headers, body = fetch(f"/{locale}")
    html = body.decode("utf-8")
    check(status == 200, f"/{locale} responds 200 (got {status})")
    check(f'<link rel="canonical" href="{PROD}/{locale}"/>' in html, "absolute canonical to production")
    check('content="index, follow"' in html, "robots meta index, follow")
    check("max-snippet:-1" in html and "max-image-preview:large" in html, "googlebot max-snippet / max-image-preview")
    for prop in ["og:type", "og:title", "og:description", "og:url", "og:site_name", "og:locale", "og:image"]:
        check(f'property="{prop}"' in html, f"{prop} present")
    for name in ["twitter:card", "twitter:title", "twitter:description", "twitter:image"]:
        check(f'name="{name}"' in html, f"{name} present")
    check('name="twitter:card" content="summary_large_image"' in html, "twitter:card is summary_large_image")
    check(f'hrefLang="x-default" href="{PROD}/en"' in html, "hreflang x-default")

    page = Page()
    page.feed(html)
    h1 = [text for tag, text in page.headings if tag == "h1"]
    check(len(h1) == 1, f"exactly one <h1> ({h1})")
    levels = [int(tag[1]) for tag, _ in page.headings]
    check(all(b - a <= 1 for a, b in zip(levels, levels[1:])), f"no skipped heading levels {levels}")
    visible = " ".join(" ".join(page.text).split())
    for needle in must_text:
        check(needle in visible, f"raw HTML text (no JS) contains '{needle}'")
    check(all(img.get("alt") for img in page.imgs), f"all {len(page.imgs)} <img> have alt")
    external = [a for a in page.links if a.get("target") == "_blank"]
    check(all("noopener" in (a.get("rel") or "") for a in external), f"all {len(external)} target=_blank links have noopener")
    check(not any("nofollow" in (a.get("rel") or "") for a in page.links), "no nofollow on links")
    me = [a["href"] for a in page.links if "me" in (a.get("rel") or "").split()]
    check(any("linkedin.com" in h for h in me) and any("github.com" in h for h in me), "rel=me on LinkedIn and GitHub")

    check(len(page.jsonld) == 1, f"one JSON-LD block ({len(page.jsonld)})")
    try:
        data = json.loads(page.jsonld[0])
        check(True, "JSON-LD parses as valid JSON")
    except (json.JSONDecodeError, IndexError) as error:
        check(False, f"JSON-LD parses ({error})")
        continue
    check(data.get("@context") == "https://schema.org", "@context is https://schema.org")
    graph = {node["@type"]: node for node in data.get("@graph", [])}
    for schema_type in ["WebSite", "Person", "ProfilePage"]:
        check(schema_type in graph, f"@graph has {schema_type}")
    person = graph.get("Person", {})
    for field in ["name", "jobTitle", "url", "sameAs", "knowsAbout", "description"]:
        check(bool(person.get(field)), f"Person.{field} populated")
    check(PROD in person.get("url", ""), "Person.url is the production domain")
    check(set(person.get("sameAs", [])) >= {"https://www.linkedin.com/in/bryantdev/", "https://github.com/eynort"}, "Person.sameAs has LinkedIn and GitHub")
    profile = graph.get("ProfilePage", {})
    check(profile.get("mainEntity", {}).get("@id") == person.get("@id"), "ProfilePage.mainEntity -> Person")
    check(graph.get("WebSite", {}).get("publisher", {}).get("@id") == person.get("@id"), "WebSite.publisher -> Person")
    code = [n for n in data["@graph"] if n["@type"] in ("SoftwareSourceCode", "WebApplication")]
    check(len(code) >= 3 and all(n.get("name") and n.get("url") and n.get("description") for n in code), f"{len(code)} project nodes with name/url/description")
    ids = {n.get("@id") for n in data["@graph"]}
    refs = [v for p, v in walk(data) if p.endswith("@id")]
    check(all(r in ids for r in refs), "every @id reference resolves inside the graph")
    bad = [(p, v) for p, v in walk(data) if v is None or v == "" or (isinstance(v, str) and PLACEHOLDER.search(v))]
    check(not bad, f"no null/empty/placeholder values {bad[:3]}")
    print("JSON-LD types:", [n["@type"] for n in data["@graph"]])

print("\n== crawl endpoints and assets")
status, headers, body = fetch("/robots.txt")
robots = body.decode()
check(status == 200 and "Allow: /" in robots and f"Sitemap: {PROD}/sitemap.xml" in robots, "/robots.txt allows all and points to absolute sitemap")
print(robots.strip())

status, headers, body = fetch("/sitemap.xml")
check(status == 200, "/sitemap.xml responds 200")
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
root = ET.fromstring(body)
locs = [u.findtext("s:loc", namespaces=ns) for u in root.findall("s:url", ns)]
check(f"{PROD}/en" in locs and f"{PROD}/es" in locs, f"sitemap lists both locales {locs}")
check(all(u.findtext("s:lastmod", namespaces=ns) for u in root.findall("s:url", ns)), "every sitemap URL has lastmod")
for loc in locs:
    path = loc.replace(PROD, "") or "/"
    code, _, _ = fetch(path, follow=False)
    check(code == 200, f"sitemap URL {path} responds 200 (got {code})")

status, headers, body = fetch("/og.png")
is_png = body[:8] == b"\x89PNG\r\n\x1a\n"
width, height = int.from_bytes(body[16:20], "big"), int.from_bytes(body[20:24], "big")
check(status == 200 and is_png and (width, height) == (1200, 630), f"/og.png is a 1200x630 PNG ({status}, {width}x{height}, {len(body)} bytes)")

for path in ["/llms.txt", "/llms-full.txt"]:
    status, headers, body = fetch(path)
    text = body.decode("utf-8", "replace")
    ctype = headers.get("Content-Type") or headers.get("content-type") or ""
    check(status == 200 and "markdown" in ctype, f"{path} responds 200 as {ctype}")
    check(text.startswith("# Bryant Caballero") and "Senior Full Stack Developer" in text and "undefined" not in text, f"{path} has the entity profile ({len(text)} chars)")
check("GPTBot" in robots and "ClaudeBot" in robots and "PerplexityBot" in robots, "robots.txt explicitly allows AI crawlers")
for ua in ["GPTBot/1.1", "OAI-SearchBot/1.0", "ClaudeBot/1.0", "Claude-SearchBot/1.0", "PerplexityBot/1.0", "bingbot/2.0", "Googlebot/2.1"]:
    request = urllib.request.Request(BASE + "/en", headers={"User-Agent": f"Mozilla/5.0 (compatible; {ua})"})
    try:
        code = urllib.request.urlopen(request, timeout=15).status
    except urllib.error.HTTPError as error:
        code = error.code
    check(code == 200, f"{ua} gets 200 on /en")
import glob, os
keys = [os.path.basename(k)[:-4] for k in glob.glob(os.path.join(os.path.dirname(__file__), "..", "public", "*.txt")) if len(os.path.basename(k)) == 36]
for key in keys:
    status, _, body = fetch(f"/{key}.txt")
    check(status == 200 and body.decode().strip() == key, f"IndexNow key file /{key}.txt served")

status, headers, _ = fetch("/manifest.webmanifest")
check(status == 200, "/manifest.webmanifest responds 200")

for old, target in [("/en/projects", "/en#projects"), ("/es/experience", "/es#experience")]:
    status, headers, _ = fetch(old, follow=False)
    location = headers.get("Location") or headers.get("location") or ""
    check(status == 308 and location.endswith(target), f"{old} -> 308 {location}")

status, headers, _ = fetch("/", follow=False)
check(status in (307, 308) and (headers.get("Location") or headers.get("location") or "").rstrip("/").endswith(("/en", "/es")), f"/ redirects to a locale ({status})")

print(f"\n{'ALL CHECKS PASSED' if not failures else f'{len(failures)} FAILED'}")
sys.exit(1 if failures else 0)
