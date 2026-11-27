"""Compare a job posting against the CV the way a literal ATS search would.

Paste the posting into a text file and run:
  python3 scripts/match-job.py posting.txt          # checks the English CV
  python3 scripts/match-job.py posting.txt --es     # checks the Spanish CV

It reports, for every technology the posting mentions:
  OK        the CV contains the exact spelling the posting uses
  SPELLING  the CV has the skill but not the posting's spelling: copy it verbatim
  RELATED   the CV has a sibling tool (e.g. Vitest for Jest): mention it only if true
  MISSING   the CV does not mention the skill at all: add it only if it is true
"""
import re
import subprocess
import sys

# Canonical skill -> spellings seen in real postings (US and LatAm).
SKILLS = {
    "React": ["React", "React.js", "ReactJS", "React JS"],
    "React Native": ["React Native", "React-Native"],
    "Next.js": ["Next.js", "NextJS", "Next JS"],
    "Node.js": ["Node.js", "NodeJS", "Node JS", "Node"],
    "Express": ["Express.js", "ExpressJS", "Express"],
    "NestJS": ["NestJS", "Nest.js"],
    "TypeScript": ["TypeScript", "TS"],
    "JavaScript": ["JavaScript", "JS", "ES6", "ECMAScript"],
    "HTML": ["HTML5", "HTML"],
    "CSS": ["CSS3", "CSS", "Sass", "SCSS"],
    "Tailwind": ["Tailwind CSS", "TailwindCSS", "Tailwind"],
    "Vue": ["Vue.js", "VueJS", "Vue"],
    "Angular": ["Angular"],
    "Redux": ["Redux", "Redux Toolkit"],
    "GraphQL": ["GraphQL", "Apollo"],
    "REST": ["REST API", "RESTful", "REST", "API REST"],
    "tRPC": ["tRPC"],
    "WebSockets": ["WebSockets", "WebSocket", "Socket.io"],
    "PostgreSQL": ["PostgreSQL", "Postgres"],
    "MySQL": ["MySQL"],
    "MongoDB": ["MongoDB", "Mongo"],
    "Redis": ["Redis"],
    "SQL": ["SQL"],
    "ORM": ["Prisma", "Drizzle", "TypeORM", "Sequelize", "ORM"],
    "Python": ["Python"],
    "Java": ["Java"],
    "Go": ["Golang"],
    "AWS": ["AWS", "Amazon Web Services", "Lambda", "S3", "EC2"],
    "GCP": ["GCP", "Google Cloud", "Google Cloud Platform", "Cloud Run"],
    "Azure": ["Azure"],
    "Firebase": ["Firebase"],
    "Cloudflare": ["Cloudflare"],
    "Vercel": ["Vercel"],
    "Docker": ["Docker", "containers"],
    "Kubernetes": ["Kubernetes", "K8s"],
    "Terraform": ["Terraform", "IaC", "Infrastructure as Code"],
    "CI/CD": ["CI/CD", "CI", "CD", "continuous integration", "GitHub Actions", "GitLab CI", "Jenkins"],
    "Git": ["Git", "GitHub", "GitLab", "Bitbucket"],
    "Testing": ["Jest", "Vitest", "Playwright", "Cypress", "Testing Library", "unit testing",
                "E2E", "end-to-end", "TDD"],
    "Auth": ["OAuth", "OAuth 2.0", "JWT", "SSO", "RBAC", "authentication", "authorization"],
    "Security": ["OWASP", "security", "AppSec"],
    "AI": ["Generative AI", "GenAI", "LLM", "LLMs", "OpenAI", "Anthropic", "Claude", "Gemini",
           "AI agents", "RAG", "prompt engineering", "LangChain"],
    "Payments": ["Stripe", "Mercado Pago", "payments"],
    "Mobile": ["iOS", "Android", "mobile", "Expo"],
    "Microservices": ["microservices", "microservicios", "serverless"],
    "Agile": ["Agile", "Scrum", "Kanban", "Jira"],
}

# Groups of different tools (not spellings of one tool).
FAMILIES = {"ORM", "AWS", "CI/CD", "Git", "Testing", "Auth", "Security", "AI", "Payments",
            "Mobile", "Microservices", "Agile", "CSS"}

CV_FILES = {"en": "public/Bryant_Caballero.pdf", "es": "public/Bryant_Caballero_ES.pdf"}


def has(term: str, text: str) -> bool:
    return re.search(rf"(?<![A-Za-z0-9]){re.escape(term)}(?![A-Za-z0-9])", text, re.I) is not None


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    posting = open(sys.argv[1], encoding="utf-8").read()
    cv_path = CV_FILES["es" if "--es" in sys.argv else "en"]
    cv = " ".join(subprocess.check_output(["pdftotext", cv_path, "-"], text=True).split())

    rows = []
    for skill, spellings in SKILLS.items():
        used = [s for s in spellings if has(s, posting)]
        if not used:
            continue
        missing_spellings = [s for s in used if not has(s, cv)]
        if not missing_spellings:
            rows.append(("OK", skill, ", ".join(used)))
        elif any(has(s, cv) for s in spellings):
            status = "RELATED" if skill in FAMILIES else "SPELLING"
            rows.append((status, skill, "posting says: " + ", ".join(missing_spellings)))
        else:
            rows.append(("MISSING", skill, "posting says: " + ", ".join(used)))

    order = {"MISSING": 0, "SPELLING": 1, "RELATED": 2, "OK": 3}
    for status, skill, detail in sorted(rows, key=lambda row: order[row[0]]):
        print(f"{status:9} {skill:14} {detail}")
    found = sum(1 for row in rows if row[0] == "OK")
    print(f"\nExact-spelling match: {found}/{len(rows)} skills mentioned in the posting.")
    print("Fix SPELLING lines by copying the posting's term into Summary or Skills;")
    print("add MISSING ones only if you really have the skill (interviews check).")


if __name__ == "__main__":
    main()
