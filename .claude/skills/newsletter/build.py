#!/usr/bin/env python3
"""Pour an article.md into the newsletter-v2 TipTap doc.

usage: build.py TEMPLATE_JSON ARTICLE_MD CTA_MD OUT_JSON

TEMPLATE_JSON  get-tiptap-json-content output for newsletter-v2 (the saved
               tool-result file, or a plain TipTap doc)
ARTICLE_MD     the article; `# Title` is skipped (it's the subject)
CTA_MD         CTA card: line 1 = title, **accent** part goes green;
               middle paragraphs = copy; last line = [Button text](url)
OUT_JSON       compact TipTap doc, ready for compose-broadcast

Keeps the theme, header, footer and sign-off; replaces the body cell's
placeholder blocks with: greeting, article blocks, CTA card.
"""
import json
import re
import sys

P = {"style": "margin:0 0 16px 0;"}
H2 = {"level": 2}  # replaced by the template's own h2 attrs in main()
INLINE = re.compile(r"\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((\S+?)\)")


def load_doc(path):
    raw = json.load(open(path))
    if isinstance(raw, list):  # MCP tool-result wrapper
        text = raw[0]["text"]
        raw, _ = json.JSONDecoder().raw_decode(text[text.index("{"):])
    return raw


def inline(s, base=()):
    out, i = [], 0
    for m in INLINE.finditer(s):
        if m.start() > i:
            out.append((s[i:m.start()], list(base)))
        if m.group(1):
            out += inline(m.group(1), (*base, "bold", "italic"))
        elif m.group(2):
            out += inline(m.group(2), (*base, "bold"))
        elif m.group(3):
            out += inline(m.group(3), (*base, "italic"))
        else:
            out += inline(m.group(4), (*base, ("link", m.group(5))))
        i = m.end()
    if i < len(s):
        out.append((s[i:], list(base)))
    return out


def text_nodes(s, base=()):
    nodes = []
    for t, marks in inline(s, base):
        if not t:
            continue
        n = {"type": "text", "text": t}
        ms = []
        for mk in marks:
            if isinstance(mk, tuple):
                ms.append({"type": "link", "attrs": {"href": mk[1], "target": "_blank",
                                                     "rel": "noopener noreferrer nofollow"}})
            else:
                ms.append({"type": mk})
        if ms:
            n["marks"] = ms
        nodes.append(n)
    return nodes


def para(s, attrs=P):
    return {"type": "paragraph", "attrs": dict(attrs), "content": text_nodes(s)}


def article_blocks(md):
    blocks, chunks, after_title = [], re.split(r"\n\s*\n", md.strip()), False
    for c in chunks:
        lines = c.strip().splitlines()
        if lines[0].startswith("# "):
            after_title = True
            continue
        if after_title and lines[0].startswith("## "):  # subtitle -> preview text, not body
            after_title = False
            continue
        after_title = False
        if any(l.endswith("  ") for l in lines[:-1]) and not lines[0].startswith((">", "#")):
            content = []
            for k, l in enumerate(lines):
                if k:
                    content.append({"type": "hardBreak"})
                content += text_nodes(l.strip())
            blocks.append({"type": "paragraph", "attrs": dict(P), "content": content})
            continue
        if lines[0].startswith("## "):
            blocks.append({"type": "heading", "attrs": dict(H2),
                           "content": text_nodes(lines[0][3:].strip())})
            if len(lines) > 1:
                blocks.append(para(" ".join(lines[1:])))
        elif all(l.startswith(">") for l in lines):
            body = " ".join(l.lstrip(">").strip() for l in lines)
            blocks.append({"type": "blockquote",
                           "content": [{"type": "paragraph", "content": text_nodes(body)}]})
        elif all(re.match(r"(\d+\.|[-*]) ", l) for l in lines):
            ordered = lines[0][0].isdigit()
            items = [{"type": "listItem", "attrs": {"style": "margin:0 0 10px 0;"},
                      "content": [{"type": "paragraph",
                                   "content": text_nodes(re.sub(r"^(\d+\.|[-*]) ", "", l))}]}
                     for l in lines]
            blocks.append({"type": "orderedList" if ordered else "bulletList",
                           "attrs": {"style": "margin:0 0 16px 0;padding:0 0 0 22px;"},
                           "content": items})
        else:
            blocks.append(para(" ".join(l.strip() for l in lines)))
    return blocks


def fill_cta(card, md):
    lines = [l.strip() for l in md.strip().splitlines() if l.strip()]
    title, copy, button = lines[0], lines[1:-1], lines[-1]
    cell = card["content"][0]["content"][0]
    paras = [n for n in cell["content"] if n["type"] == "paragraph"]
    title_p, copy_style, last_style = paras[0], paras[1]["attrs"], paras[-1]["attrs"]
    parts = re.split(r"\*\*(.+?)\*\*", title)  # **accent** -> green
    title_p["content"] = [
        ({"type": "text", "text": t, "marks": [{"type": "textStyle", "attrs": {"color": "#85df39"}}]}
         if k % 2 else {"type": "text", "text": t})
        for k, t in enumerate(parts) if t]
    btn_table = cell["content"][-1]
    m = re.match(r"\[(.+?)\]\((\S+?)\)", button)
    link = btn_table["content"][0]["content"][0]["content"][0]["content"][0]
    link["text"] = m.group(1)
    link["marks"][0]["attrs"]["href"] = m.group(2)
    body = [para(c, copy_style) for c in copy]
    if body:
        body[-1]["attrs"] = dict(last_style)
    cell["content"] = [title_p, *body, btn_table]


def find_h2(node):
    if node.get("type") == "heading" and (node.get("attrs") or {}).get("level") == 2:
        return node
    for c in node.get("content", []):
        found = find_h2(c)
        if found:
            return found


def find_body_cell(node):
    if node.get("type") == "tableCell" and "body-cell" in (node.get("attrs") or {}).get("class", ""):
        return node
    for c in node.get("content", []):
        found = find_body_cell(c)
        if found:
            return found


def main(tpl, article, cta, out):
    doc = load_doc(tpl)
    cell = find_body_cell(doc)
    if not cell:
        sys.exit("No body cell (class 'body-cell') in template; has the template changed?")
    h2 = find_h2(cell)
    if h2:  # inline spacing; Resend's own h2 margin:0 beats the theme CSS
        H2.update(h2["attrs"])
    kids = cell["content"]
    card = next(n for n in reversed(kids) if n["type"] == "table")
    sign_off = kids[kids.index(card) + 1:]
    fill_cta(card, open(cta).read())
    greeting = {"type": "paragraph", "attrs": dict(P), "content": [
        {"type": "text", "text": "Hey "},
        {"type": "variable", "attrs": {"id": "{{{FIRST_NAME}}}", "fallback": "there",
                                       "mentionSuggestionChar": "@"}},
        {"type": "text", "text": ","}]}
    cell["content"] = [greeting, *article_blocks(open(article).read()), card, *sign_off]
    json.dump(doc, open(out, "w"), separators=(",", ":"))
    print(f"wrote {out}: {len(cell['content'])} body blocks")


if __name__ == "__main__":
    if len(sys.argv) != 5:
        sys.exit(__doc__)
    main(*sys.argv[1:])
