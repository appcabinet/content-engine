#!/usr/bin/env python3
"""Measure the punctuation and rhythm fingerprint of a draft against Marcelo's articles.

Usage:
  python3 fingerprint.py DRAFT [--corpus DIR]
  python3 fingerprint.py --corpus DIR            # corpus only

The corpus defaults to .claude/skills/marcelo-writing/articles. For each metric it
prints the draft's value next to the range across the corpus articles, and flags
anything outside that range (with a little slack). It also lists AI tells and
American spellings it finds. It is a smoke detector, not a judge: a draft can pass
every number and still not sound like Marcelo.
"""
import re
import statistics
import sys
from pathlib import Path

DEFAULT_CORPUS = Path(__file__).resolve().parents[2] / "marcelo-writing" / "articles"

AI_TELLS = [
    "delve", "tapestry", "landscape", "embark", "elevate", "unlock", "unleash",
    "testament", "realm", "intricate", "seamless",
    "game-changer", "game changer", "in today's", "fast-paced", "ever-evolving",
    "let's dive", "dive in", "dive into", "in conclusion", "it's worth noting",
    "it is worth noting", "at its core", "the key takeaway", "harness", "empower",
    "transformative", "foster", "resonate", "pivotal role", "crucial",
    "moreover", "furthermore", "ultimately,", "in essence",
    "here's the thing", "the truth is", "the reality is", "make no mistake",
    "buckle up", "blueprint", "playbook", "supercharge", "level up",
]
CONTRAST = [
    r"\bit'?s not (about )?[^.;:!?]{1,60}[,.;—–-]+\s*it'?s\b",
    r"\bisn'?t (just )?(about )?[^.;:!?]{1,60}[.;—–-]+\s*(it|this)'?s\b",
    r"\bnot because [^.;:!?]{1,60}, but because\b",
    r"\bthis isn'?t [^.;:!?]{1,60}\. this is\b",
]
AMERICAN = {
    r"\bbehavior": "behaviour", r"\bcolor": "colour", r"\bfavor": "favour",
    r"\bneighbor": "neighbour", r"\bhonor": "honour", r"\bcenter\b": "centre",
    r"\bcentered\b": "centred", r"\bjudgement\b": None,  # both fine, ignore
    r"\banalyze": None, r"\bmeter\b": "metre", r"\btheater": "theatre",
    r"\blabor": "labour", r"\bhumor": "humour", r"\brumor": "rumour",
}


def clean(text: str) -> str:
    text = re.sub(r"^---\n.*?\n---\n", "", text, flags=re.S)          # frontmatter
    text = re.sub(r"```.*?```", "", text, flags=re.S)                 # code
    text = re.sub(r"\{/\*.*?\*/\}", "", text, flags=re.S)             # mdx comments
    text = re.sub(r"<NoteImage.*?</NoteImage>", "", text, flags=re.S)  # captions
    text = re.sub(r"</?[A-Za-z][^>]*>", "", text)                     # mdx/html tags
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", text)                  # images
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)              # links
    lines = []
    for line in text.splitlines():
        s = line.strip()
        if s.startswith(">") or s.startswith("—") or s.startswith("#") or s == "---":
            continue  # quotes, attributions, headers
        lines.append(line)
    return "\n".join(lines)


def paragraphs(text):
    return [p.strip() for p in re.split(r"\n\s*\n", text) if len(p.split()) > 0]


def sentences(text):
    flat = re.sub(r"\s+", " ", text)
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z\"“(*_])", flat)
    return [p for p in parts if len(p.split()) > 0]


def measure(raw: str) -> dict:
    text = clean(raw)
    words = re.findall(r"[A-Za-z][A-Za-z'’-]*", text)
    n = max(len(words), 1)
    k = 1000 / n
    sents = sentences(text)
    lens = [len(s.split()) for s in sents] or [0]
    paras = [p for p in paragraphs(text) if not p.lstrip().startswith(("-", "*", "1."))]
    para_sents = [len(sentences(p)) for p in paras] or [0]
    # "'s" is usually possessive, so only count it on pronouns where it means "is".
    contractions = len(re.findall(r"\b\w+['’](t|re|ve|ll|d|m)\b", text, flags=re.I)) + len(
        re.findall(r"\b(it|that|there|here|he|she|what|who|where|let)['’]s\b", text, flags=re.I))
    return {
        "words": len(words),
        "avg sentence length": statistics.mean(lens),
        "sentence length spread (stdev)": statistics.pstdev(lens),
        "% short sentences (<=7 words)": 100 * sum(l <= 7 for l in lens) / len(lens),
        "% long sentences (>=30 words)": 100 * sum(l >= 30 for l in lens) / len(lens),
        "avg sentences per paragraph": statistics.mean(para_sents),
        "% one-sentence paragraphs": 100 * sum(c == 1 for c in para_sents) / len(para_sents),
        "dashes (— –) per 1k words": k * len(re.findall(r"\s[—–]\s|—", text)),
        "semicolons per 1k words": k * text.count(";"),
        "parentheticals per 1k words": k * len(re.findall(r"\([^)]{2,}\)", text)),
        "colons per 1k words": k * len(re.findall(r":(?!//)", text)),
        "questions per 1k words": k * text.count("?"),
        "exclamations per 1k words": k * text.count("!"),
        "italic spans per 1k words": k * len(re.findall(r"(?<![*\w])[*_][^*_\n]{2,80}[*_](?![*\w])", text)),
        "contractions per 1k words": k * contractions,
    }


def flags(raw: str):
    text = clean(raw).lower()
    tells = sorted({t for t in AI_TELLS if re.search(r"(?<!\w)" + re.escape(t) + r"(?!\w)", text)})
    contrast = [m.group(0) for p in CONTRAST for m in re.finditer(p, text)]
    american = sorted({f"{m.group(0)} → {fix}" for p, fix in AMERICAN.items() if fix
                       for m in re.finditer(p, text)})
    return tells, contrast, american


def main(argv):
    corpus_dir = DEFAULT_CORPUS
    draft = None
    i = 0
    while i < len(argv):
        if argv[i] == "--corpus":
            corpus_dir = Path(argv[i + 1]); i += 2
        else:
            draft = Path(argv[i]); i += 1

    files = sorted(p for p in corpus_dir.iterdir() if p.suffix in {".md", ".mdx"})
    corpus = {p.name: measure(p.read_text()) for p in files}
    keys = list(next(iter(corpus.values())).keys())

    if draft is None:
        print(f"{'metric':38}" + "".join(f"{n[:14]:>16}" for n in corpus))
        for key in keys:
            print(f"{key:38}" + "".join(f"{corpus[n][key]:>16.1f}" for n in corpus))
        return

    raw = draft.read_text()
    d = measure(raw)
    print(f"Draft: {draft}  ({d['words']} words)\n")
    print(f"{'metric':38}{'draft':>9}{'Marcelo range':>18}")
    # Very short pieces (gauging-beliefs) skew the ranges, so they're left out.
    ranged = [n for n in corpus if corpus[n]["words"] >= 400] or list(corpus)
    for key in keys[1:]:
        vals = [corpus[n][key] for n in ranged]
        lo, hi = min(vals), max(vals)
        slack = max((hi - lo) * 0.25, 1.0)
        mark = "" if lo - slack <= d[key] <= hi + slack else "  <-- outside"
        print(f"{key:38}{d[key]:>9.1f}{lo:>10.1f} – {hi:<6.1f}{mark}")

    tells, contrast, american = flags(raw)
    print("\nAI-tell words:", ", ".join(tells) if tells else "none")
    print("Contrast hooks:", "; ".join(contrast) if contrast else "none")
    print("American spellings:", ", ".join(american) if american else "none")


if __name__ == "__main__":
    main(sys.argv[1:])
