"""Build an ATS-safe Word (.docx) CV from the same HTML source as the PDF.

Some applicant tracking systems (older Taleo and Workday parsers, many staffing
agencies) parse .docx more reliably than PDF, and some portals only accept Word.
The output is plain: one column, no tables, no text boxes, no header/footer
content, Arial, real Word bullets, and core properties (title, author, keywords).

Usage: uv run --with python-docx==1.1.2 python scripts/build-docx.py cv/en.html out.docx
"""
import html
import re
import sys
from html.parser import HTMLParser

from docx import Document
from docx.enum.text import WD_LINE_SPACING
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

FONT = "Arial"
BODY_PT = 9.5


class CvParser(HTMLParser):
    """Turn the CV HTML into a flat list of blocks: (kind, [(text, bold), ...])."""

    def __init__(self) -> None:
        super().__init__()
        self.blocks: list[tuple[str, list[tuple[str, bool]]]] = []
        self.meta: dict[str, str] = {}
        self.current: list[tuple[str, bool]] | None = None
        self.kind = ""
        self.bold = 0
        self.in_title = False
        self.title = ""

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "html":
            self.meta["lang"] = attributes.get("lang", "en")
        elif tag == "meta" and "name" in attributes:
            self.meta[attributes["name"]] = " ".join(attributes.get("content", "").split())
        elif tag == "title":
            self.in_title = True
        elif tag in ("h1", "h2", "p", "li"):
            css = attributes.get("class", "")
            self.kind = {"h1": "name", "h2": "section", "li": "bullet"}.get(tag, css or "p")
            self.current = []
            if css in ("role", "headline"):
                self.bold += 1
        elif tag == "b":
            self.bold += 1
        elif tag == "br" and self.current is not None:
            self.current.append(("\n", False))

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag == "b":
            self.bold -= 1
        elif tag in ("h1", "h2", "p", "li") and self.current is not None:
            if self.kind in ("role", "headline"):
                self.bold -= 1
            self.blocks.append((self.kind, self.current))
            self.current = None

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        elif self.current is not None:
            text = re.sub(r"\s+", " ", data)
            if text.strip() or (text == " " and self.current):
                self.current.append((text, self.bold > 0))


def clean(runs):
    """Collapse whitespace across runs and drop it around line breaks."""
    out, previous = [], ""
    for text, bold in runs:
        if text == "\n":
            if out:
                out[-1] = (out[-1][0].rstrip(), out[-1][1])
            out.append(("\n", False))
            previous = "\n"
            continue
        if previous in ("", "\n") or previous.endswith(" "):
            text = text.lstrip()
        if text:
            out.append((text, bold))
            previous = text
    if out:
        out[-1] = (out[-1][0].rstrip(), out[-1][1])
    return out


def set_spacing(paragraph, before=0.0, after=0.0):
    fmt = paragraph.paragraph_format
    fmt.space_before = Pt(before)
    fmt.space_after = Pt(after)
    fmt.line_spacing_rule = WD_LINE_SPACING.SINGLE


def bottom_border(paragraph):
    borders = paragraph._p.get_or_add_pPr().makeelement(qn("w:pBdr"), {})
    line = borders.makeelement(
        qn("w:bottom"),
        {qn("w:val"): "single", qn("w:sz"): "6", qn("w:space"): "1", qn("w:color"): "111111"},
    )
    borders.append(line)
    paragraph._p.get_or_add_pPr().append(borders)


def add_runs(paragraph, runs, size=BODY_PT, force_bold=False):
    for text, bold in runs:
        if text == "\n":
            paragraph.add_run().add_break()
            continue
        run = paragraph.add_run(text)
        run.bold = bold or force_bold
        run.font.size = Pt(size)
        run.font.name = FONT
        run.font.color.rgb = RGBColor(0x11, 0x11, 0x11)


def main(source: str, target: str) -> None:
    parser = CvParser()
    parser.feed(open(source, encoding="utf-8").read())

    document = Document()
    section = document.sections[0]
    section.page_width, section.page_height = Inches(8.5), Inches(11)
    section.top_margin = section.bottom_margin = Inches(0.45)
    section.left_margin = section.right_margin = Inches(0.55)

    normal = document.styles["Normal"]
    normal.font.name = FONT
    normal.font.size = Pt(BODY_PT)
    normal.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    set_spacing(normal)

    for kind, raw in parser.blocks:
        runs = clean(raw)
        if not runs:
            continue
        if kind == "name":
            paragraph = document.add_paragraph()
            add_runs(paragraph, runs, size=18, force_bold=True)
        elif kind == "headline":
            paragraph = document.add_paragraph()
            set_spacing(paragraph, before=1)
            add_runs(paragraph, runs, size=11, force_bold=True)
        elif kind == "section":
            paragraph = document.add_paragraph()
            set_spacing(paragraph, before=7, after=3)
            add_runs(paragraph, [(t.upper(), True) for t, _ in runs], size=10.2)
            bottom_border(paragraph)
        elif kind == "bullet":
            paragraph = document.add_paragraph(style="List Bullet")
            set_spacing(paragraph, before=1.5)
            paragraph.paragraph_format.left_indent = Inches(0.2)
            add_runs(paragraph, runs)
        else:
            paragraph = document.add_paragraph()
            set_spacing(paragraph, before=3 if kind == "project" else 1)
            add_runs(paragraph, runs)

    props = document.core_properties
    props.title = html.unescape(parser.title.strip())
    props.author = parser.meta.get("author", "")
    props.subject = parser.meta.get("subject", "")
    props.keywords = parser.meta.get("keywords", "")
    props.comments = ""
    props.last_modified_by = parser.meta.get("author", "")
    props.language = "es-419" if parser.meta.get("lang") == "es" else "en-US"
    document.save(target)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
