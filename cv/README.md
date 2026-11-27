# CV: source, build, and how to apply

The CVs are written in `en.html` and `es.html` and built into `public/` as
PDF and Word (.docx), one page each:

```bash
pnpm cv   # build all 4 files + literal keyword check
python3 scripts/match-job.py posting.txt        # compare a posting with the English CV
python3 scripts/match-job.py posting.txt --es   # ... with the Spanish CV
```

## Per application (5 minutes)

1. Save the posting text to a file and run `match-job.py`.
2. `SPELLING`: copy the posting's exact term into Summary or Technical Skills
   (e.g. posting says "NextJS", CV says "Next.js (NextJS)": already fine).
3. `MISSING` / `RELATED`: add only what you really used. Interviews check.
4. Reuse 2-3 phrases from the posting's title and requirements in the Summary.
5. Rebuild with `pnpm cv` and upload the **PDF**. Use the **.docx** when the
   portal asks for Word, the PDF parse looks wrong in the form preview, or it
   is a staffing agency (they often edit the CV).
6. Check the autofilled form fields (title, dates, phone) before submitting.
   Parsers can misread them, and recruiters look at the fields, not the file.

## Knockout questions (what actually rejects people)

Most ATS (Workday, Greenhouse, Lever, iCIMS, Pandapé) do not reject on CV text.
They do reject on screening answers set up as "disqualifying". Answer
truthfully, but answer the question that is actually being asked:

| Question | Answer |
| --- | --- |
| Authorized to work in the U.S.? | "No". If the role is open to LatAm/remote contractors, it usually asks for country instead. Do not lie: it fails background checks. |
| Will you require sponsorship? | "No" only if it is a remote contractor role from Venezuela (no visa involved). For on-site U.S. roles, "Yes". |
| Years of experience with X | Count from first professional use (React, Node.js, TypeScript: since May 2022 at Baleares Group, plus side projects). Do not round down. |
| Bachelor's degree? | Answer truthfully. If there is a free-text field, mention "or equivalent experience" (CS50, 4+ years). Many postings say "or equivalent". |
| English level | C1 / "Professional working proficiency" / "Avanzado". |
| Salary expectation | Give a range from the posting or market data for remote LatAm Senior Full Stack. A number far above the posted band can be a knockout. |
| Time zone / hours overlap | GMT-4, full overlap with U.S. Eastern. |
| Notice period / start date | Available immediately (since Nov 2026). |

## LinkedIn must match the CV

Recruiters compare them. Keep these identical:

- Headline: `Senior Full Stack Developer | React, Node.js, TypeScript`
- Position: `Senior Full Stack Developer`, Baleares Group, May 2022 - Oct 2026, Remote
- Skills section: the same spellings as the CV (React.js, Node.js, TypeScript,
  Next.js, PostgreSQL, GCP, Docker, CI/CD, Generative AI)
- Open to Work: titles "Senior Full Stack Developer", "Full Stack Developer",
  "Full Stack Engineer", "Software Engineer", "Desarrollador Full Stack"; locations: Remote, United States,
  Latin America.

## Format rules kept on purpose (do not "design" them away)

One column, no tables, no icons or photo, standard section names, Arial,
text-based PDF with metadata, dates as `May 2022 - Oct 2026`, contact data in
the body (not in a header/footer), one page.
