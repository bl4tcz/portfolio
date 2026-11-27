"""Copy <title> and the author/subject/keywords <meta> tags of a CV's HTML source
into the PDF Info dictionary, using qpdf JSON v2.

Chromium only writes Title; ATS parsers and recruiter tools also read the rest.
Usage: python3 scripts/set-pdf-info.py file.pdf source.html
"""
import html
import json
import re
import subprocess
import sys
import tempfile

pdf_path, html_path = sys.argv[1:3]
source = open(html_path, encoding="utf-8").read()


def meta(name: str) -> str:
    match = re.search(rf'<meta\s+name="{name}"\s+content="([^"]*)"', source, re.S)
    return html.unescape(" ".join(match.group(1).split())) if match else ""


title = html.unescape(re.search(r"<title>(.*?)</title>", source, re.S).group(1).strip())
fields = {
    "/Title": title,
    "/Author": meta("author"),
    "/Subject": meta("subject"),
    "/Keywords": meta("keywords"),
    "/Creator": meta("author"),
}

doc = json.loads(subprocess.check_output(["qpdf", "--json=2", "--json-key=qpdf", pdf_path]))
header, objects = doc["qpdf"]
info_ref = objects["trailer"]["value"].get("/Info")
if not info_ref:
    sys.exit(f"{pdf_path} has no /Info dictionary")
key = "obj:" + info_ref
info = objects[key]["value"]
for name, value in fields.items():
    if value:
        info[name] = "u:" + value

update = {"qpdf": [{**header}, {key: {"value": info}}]}
with tempfile.NamedTemporaryFile("w", suffix=".json") as handle:
    json.dump(update, handle)
    handle.flush()
    subprocess.check_call(
        ["qpdf", pdf_path, "--update-from-json=" + handle.name, "--replace-input"]
    )
