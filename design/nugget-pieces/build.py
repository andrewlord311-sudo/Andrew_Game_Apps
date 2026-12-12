#!/usr/bin/env python3
"""Nugget pieces: read the tunes from the vault note Andrew edits, bake them and the mascots into one page.
    python3 build.py        (writes index.html and a copy beside the note)
"""
import json, re, sys
from pathlib import Path
H = Path(__file__).parent
VAULT = Path.home() / "Library/Mobile Documents/iCloud~md~obsidian/Documents/Andrew Second Brain/Claude Projects/Kids learning/Music teaching"
NOTE = VAULT / "Tunes/Nugget pieces (edit me).md"
TOKEN = re.compile(r"^([A-G][#b]?'?(?::[1-5])?)(\+[A-G][#b]?'?(?::[1-5])?)*(-{1,3}|/)?$")


def beats(tok):
    m = TOKEN.match(tok)
    if not m:
        raise ValueError(f"'{tok}' is not a note")
    d = m.group(3) or ""
    return 0.5 if d == "/" else 1 + len(d)


def parse(text):
    out = []
    for m in re.finditer(r"^### (\d+)\. ([^|\n]+)\| ([^\n]+)\nhand: *(left|right)\n([^\n]+)", text, re.M):
        n, video, name, hand, notes = int(m[1]), m[2].strip(), m[3].strip(), m[4], m[5].strip()
        bars = [b.split() for b in notes.split("|") if b.strip()]
        for i, b in enumerate(bars, 1):
            total = sum(beats(t) for t in b)
            if total != 4:
                raise ValueError(f"piece {n}, bar {i}: {total} beats, needs 4")
        out.append({"n": n, "video": video, "name": name, "hand": hand, "notes": notes})
    return out


def main():
    try:
        pieces = parse(NOTE.read_text())
    except ValueError as e:
        print(e, file=sys.stderr)
        return 1
    js = (H.parent.parent / "music/mascots.js").read_text().replace("</script", "<\\/script")
    page = (H / "template.html").read_text().replace("/*MASCOTS*/", js).replace("__PIECES__", json.dumps(pieces).replace("</", "<\\/"))
    (H / "index.html").write_text(page)
    (VAULT / "Tunes/Nugget pieces - play page.html").write_text(page)
    print(f"wrote {len(pieces)} pieces")
    return 0


if __name__ == "__main__":
    sys.exit(main())
