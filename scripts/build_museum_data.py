#!/usr/bin/env python3
"""Build museum/data/*.json from the site's Markdown pages and _config.yml.

Run from anywhere:  python3 scripts/build_museum_data.py
The museum (museum/index.html) reads only these JSON files, so re-run this
after editing _pages/publications.md, skills.md, moocs.md, portfolio.md or about.md.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ROOT / "_pages"
OUT = ROOT / "museum" / "data"

BADGE = re.compile(r"!\[([^\]]*)\]\(https://img\.shields\.io[^)]*\)")
LINKED_BADGE = re.compile(r"\[!\[([^\]]*)\]\([^)]*\)\]\(([^)]*)\)")
LINK = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")


def read(name):
    text = (PAGES / name).read_text(encoding="utf-8")
    return re.sub(r"\A---.*?---\s*", "", text, flags=re.S)  # drop front matter


def fix_url(u):
    return u.replace("{{ site.url }}", "").strip()


def plain(s):
    """Markdown/HTML -> plain text."""
    s = LINKED_BADGE.sub("", s)
    s = BADGE.sub("", s)
    s = LINK.sub(r"\1", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = s.replace("**", "").replace("`", "")
    return re.sub(r"\s+", " ", s).strip(" -")


def badge_labels(s):
    labels = []
    for m in BADGE.finditer(s):
        label = m.group(1).strip()
        if label and label not in labels:
            labels.append(label)
    return labels


# ---------------------------------------------------------------- profile
def build_profile():
    cfg = (ROOT / "_config.yml").read_text(encoding="utf-8")
    block = cfg.split("\nauthor:", 1)[1].split("\n\n", 1)[0]
    author = {}
    for line in block.splitlines():
        m = re.match(r'\s+(\w+)\s*:\s*"?([^"#]*)"?', line)
        if m and m.group(2).strip():
            author[m.group(1)] = m.group(2).strip()
    paras = [plain(p) for p in read("about.md").split("\n\n") if p.strip()]
    h = lambda k: author.get(k, "")
    links = {
        "scholar": h("googlescholar"),
        "orcid": h("orcid"),
        "researchgate": h("researchgate"),
        "github": f"https://github.com/{h('github')}" if h("github") else "",
        "githubPersonal": "https://github.com/umermjd11",
        "linkedin": f"https://www.linkedin.com/in/{h('linkedin')}" if h("linkedin") else "",
        "twitter": f"https://x.com/{h('twitter')}" if h("twitter") else "",
        "email": f"mailto:{h('email')}" if h("email") else "",
        "classic": "/",
        "cv": "/cv/",
    }
    return {
        "name": h("name"),
        "title": "AI Engineer · Data Scientist · Full-Stack Web3 Developer",
        "roles": ["CTO, InfiniteZero Foundation", "Research Collaborator (part-time), Balkeum Labs",
                  "Ph.D. Computer Science & Engineering, Kyung Hee University"],
        "location": h("location").rstrip("."),
        "avatar": "/images/" + h("avatar") if h("avatar") else "",
        "bio": paras,
        "links": {k: v for k, v in links.items() if v},
    }


# ---------------------------------------------------------------- publications
SECTION_KEYS = {
    "International Journals": "journal",
    "International Conferences": "conference",
    "Domestic Journals (Korean)": "korean_journal",
    "Domestic Conferences (Korean)": "korean_conference",
}


def parse_pub(text, category):
    title_m = re.search(r'"([^"]+?)[,.]?"', text)
    if not title_m:
        return None
    authors = plain(text[: title_m.start()]).rstrip(", ")
    rest = text[title_m.end():]
    venue_part = plain(rest.split("[![")[0])
    venue_part = re.sub(r"\(DOI:[^)]*\)", "", venue_part).strip(" ,.")
    doi = re.search(r"DOI:\s*([^)\s]+)", text)
    year = re.findall(r"(?:19|20)\d\d", venue_part)
    links = {}
    for label, url in LINKED_BADGE.findall(text):
        lab = label.lower()
        if "pdf" in lab:
            links["pdf"] = fix_url(url)
        elif "paper" in lab or "article" in lab:
            links["article"] = fix_url(url)
        elif "code" in lab:
            links["code"] = fix_url(url)
    tech = [b for b in badge_labels(text)
            if not re.search(r"link paper|pdf|code", b, re.I)]
    return {
        "title": title_m.group(1).strip(),
        "authors": authors,
        "firstAuthor": authors.startswith("Umer Majeed"),
        "venue": venue_part,
        "year": int(max(year)) if year else None,
        "doi": doi.group(1).rstrip(".") if doi else "",
        "category": category,
        "links": links,
        "tech": tech,
    }


def build_publications():
    text = read("publications.md")
    pubs = []
    parts = re.split(r"\n([^\n]+)\n=+\s*\n", "\n" + text)
    # parts: [preamble, heading1, body1, heading2, body2, ...]
    for heading, body in zip(parts[1::2], parts[2::2]):
        cat = SECTION_KEYS.get(heading.strip())
        if not cat:
            continue
        items = re.split(r"\n\s*\d+\.\s+", "\n" + body)
        for item in items:
            item = item.strip()
            if item:
                p = parse_pub(item, cat)
                if p:
                    pubs.append(p)
    return pubs


# ---------------------------------------------------------------- skills
def build_skills():
    text = read("skills.md")
    groups = []
    parts = re.split(r"\n([^\n]+)\n=+[ \t]*\n", "\n" + text)
    for heading, body in zip(parts[1::2], parts[2::2]):
        labels = badge_labels(body)
        if labels:
            groups.append({"group": heading.strip().replace("Intilligence", "Intelligence")
                           .replace("Familar", "Familiar"), "skills": labels})
    return groups


# ---------------------------------------------------------------- certificates (MOOCs)
STATUS = [("completed-cert", "completed"), ("audited-labs", "audited"),
          ("in-progress", "in progress"), ("in-queue", "queued"),
          ("completed-cert-awaiting", "awaiting certificate")]


def status_of(s):
    found = "listed"
    for cls, name in STATUS:
        if f'class="{cls}"' in s:
            found = name
    return found


def pdf_of(s):
    for label, url in LINKED_BADGE.findall(s):
        if "pdf" in label.lower():
            return fix_url(url)
    return ""


def verify_of(s):
    for label, url in LINKED_BADGE.findall(s):
        if "verify" in label.lower():
            return url
    return ""


def build_certificates():
    text = read("moocs.md")
    programs, area = [], ""
    for block in re.split(r"\n(?=#{1,3} )", text):
        head = block.split("\n", 1)[0]
        if head.startswith("# "):
            area = head[2:].strip()
            continue
        if not head.startswith("### "):
            continue
        body = block.split("\n", 1)[1] if "\n" in block else ""
        title = head[4:].strip()
        issuer = title.rsplit(" - ", 1)[1] if " - " in title else (
            title.rsplit(" – ", 1)[1] if " – " in title else "")
        lines = body.strip().splitlines()
        first = lines[0] if lines else ""
        courses = []
        for line in lines:
            m = re.match(r"\s*- \*\*\[([^\]]+)\]\(([^)]+)\)\*\*(.*)", line)
            if m:
                courses.append({"title": m.group(1), "url": m.group(2),
                                "status": status_of(m.group(3)),
                                "pdf": pdf_of(m.group(3)), "verify": verify_of(m.group(3))})
        header_line = first if not first.lstrip().startswith("-") else (lines[0] if lines else "")
        date = re.findall(r"(?:Jan|Feb|Mar|Apr|May|June?|July?|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?,? ?\d{0,2},? ?(?:19|20)\d\d", header_line)
        programs.append({
            "area": area,
            "title": re.sub(r"\s+[-–]\s+(Course\s+[-–]\s+)?[^-–]+$", "", title).strip(),
            "issuer": issuer.strip(),
            "status": status_of(header_line) if courses == [] or "class=" in header_line.split("- **")[0] else
                      ("completed" if courses and all(c["status"] == "completed" for c in courses) else status_of(header_line)),
            "dates": " – ".join(date[:2]),
            "pdf": pdf_of(header_line) or (courses[0]["pdf"] if len(courses) == 1 else ""),
            "verify": verify_of(header_line) or (courses[0]["verify"] if len(courses) == 1 else ""),
            "courses": courses,
        })
    return programs


# ---------------------------------------------------------------- portfolio
def build_portfolio():
    text = read("portfolio.md")
    projects, section = [], ""
    for block in re.split(r"\n(?=#{1,3} )", text):
        head = block.split("\n", 1)[0]
        body = block.split("\n", 1)[1] if "\n" in block else ""
        if head.startswith("## "):
            section = head[3:].strip()
            continue
        if not head.startswith("### "):
            continue
        url = ""
        for label, u in LINKED_BADGE.findall(body):
            url = u
            break
        if not url:
            m = LINK.search(body)
            url = m.group(2) if m else ""
        desc = ""
        for para in body.split("\n\n"):
            p = plain(re.sub(r"<a id=[^>]*></a>", "", para))
            if len(p) > 30:
                desc = p
                break
        projects.append({"section": section, "title": head[4:].strip(),
                         "url": url, "summary": desc[:400],
                         "tech": badge_labels(body)})
    return projects


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    data = {
        "profile": build_profile(),
        "publications": build_publications(),
        "skills": build_skills(),
        "certificates": build_certificates(),
        "portfolio": build_portfolio(),
    }
    scholar = OUT / "scholar.json"
    if not scholar.exists():  # hand-maintained for now
        data["scholar"] = {"profile": "https://scholar.google.com/citations?user=LrsLEJgAAAAJ",
                           "citations": "900+", "hIndex": None, "i10Index": None,
                           "note": "Hand-filled; update from Google Scholar."}
    for name, value in data.items():
        (OUT / f"{name}.json").write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n",
                                          encoding="utf-8")
    pubs = data["publications"]
    by_cat = {}
    for p in pubs:
        by_cat[p["category"]] = by_cat.get(p["category"], 0) + 1
    print(f"publications: {len(pubs)} {by_cat}")
    print(f"skills: {sum(len(g['skills']) for g in data['skills'])} in {len(data['skills'])} groups")
    print(f"certificates: {len(data['certificates'])} programs, "
          f"{sum(len(c['courses']) for c in data['certificates'])} courses")
    print(f"portfolio: {len(data['portfolio'])} projects")


if __name__ == "__main__":
    main()
