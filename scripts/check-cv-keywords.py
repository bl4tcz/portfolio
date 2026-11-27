"""Simulate literal (non-semantic) ATS keyword searches against the built CVs.

Older parsers (Taleo, some Workday configs) and recruiter boolean searches match
strings, not meaning. Every group below lists the spellings that show up in real
job postings; each one must be findable in the text extracted from every file.
Usage: python3 scripts/check-cv-keywords.py
"""
import re
import subprocess
import sys
import zipfile

FILES = [
    "public/Bryant_Caballero.pdf",
    "public/Bryant_Caballero.docx",
    "public/Bryant_Caballero_ES.pdf",
    "public/Bryant_Caballero_ES.docx",
]

GROUPS = {
    "React": ["React", "React.js", "ReactJS"],
    "Next": ["Next.js", "NextJS"],
    "Node": ["Node.js", "NodeJS", "Node"],
    "JavaScript": ["JavaScript", "JS", "ES6"],
    "TypeScript": ["TypeScript"],
    "React Native": ["React Native", "Expo"],
    "Express": ["Express", "Express.js"],
    "SQL": ["SQL", "PostgreSQL", "Postgres"],
    "Redis": ["Redis"],
    "ORM": ["ORM", "Drizzle"],
    "REST": ["REST", "RESTful", "API"],
    "tRPC": ["tRPC"],
    "WebSockets": ["WebSockets"],
    "HTML/CSS": ["HTML5", "CSS3", "HTML", "CSS"],
    "Tailwind": ["Tailwind CSS", "Tailwind"],
    "Cloud GCP": ["Google Cloud Platform", "GCP", "Google Cloud", "Cloud Run", "Cloud SQL"],
    "AWS": ["AWS"],
    "Firebase": ["Firebase"],
    "Cloudflare": ["Cloudflare"],
    "Docker": ["Docker"],
    "CI/CD": ["CI/CD", "GitHub Actions", "CI"],
    "Git": ["Git", "GitHub"],
    "Testing": ["Vitest", "Jest", "Playwright", "E2E", "end-to-end"],
    "Auth": ["JWT", "OAuth 2.0", "OAuth", "RBAC"],
    "Security": ["OWASP", "OWASP Top 10", "multi-tenant"],
    "Generative AI": ["Generative AI", "LLM", "OpenAI", "Anthropic", "Claude", "Gemini", "AI agents"],
    "Agile": ["Agile", "Scrum", "sprints", "Jira"],
    "Phone": ["+58 416 182 5607"],
    "Payments": ["Stripe", "Mercado Pago"],
    "Mobile": ["iOS", "Android", "mobile"],
    "Role title": ["Full Stack", "Software Engineer", "Full Stack Developer"],
}
# Spanish CVs say "IA generativa"/"agentes de IA"; the English labels are checked in EN only.
SPANISH_EQUIVALENTS = {"Generative AI": "IA generativa", "AI agents": "agentes de IA",
                       "Software Engineer": "Ingeniero de Software", "mobile": "móvil",
                       "iOS": None, "Android": None}


def text_of(path: str) -> str:
    if path.endswith(".pdf"):
        return subprocess.check_output(["pdftotext", path, "-"], text=True)
    with zipfile.ZipFile(path) as archive:
        xml = archive.read("word/document.xml").decode("utf-8")
    return re.sub(r"<[^>]+>", " ", re.sub(r"</w:p>", "\n", xml))


def found(term: str, text: str) -> bool:
    return re.search(rf"(?<![A-Za-z0-9]){re.escape(term)}(?![A-Za-z0-9])", text, re.I) is not None


failures = 0
for path in FILES:
    text = " ".join(text_of(path).split())
    spanish = "_ES" in path
    missing = []
    for group, terms in GROUPS.items():
        for term in terms:
            probe = SPANISH_EQUIVALENTS.get(term, term) if spanish else term
            if probe is None:
                continue
            if not found(probe, text):
                missing.append(f"{group}: {probe}")
    status = "ok" if not missing else "MISSING " + ", ".join(missing)
    print(f"{path}: {len(text.split())} words, {status}")
    failures += bool(missing)
sys.exit(1 if failures else 0)
