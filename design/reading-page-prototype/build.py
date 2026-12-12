#!/usr/bin/env python3
"""Bake the current mascots into the reading-page prototype and copy it into the vault: python3 build.py"""
from pathlib import Path
H = Path(__file__).parent
js = (H.parent.parent / "music/mascots.js").read_text().replace("</script", "<\\/script")
page = (H / "template.html").read_text().replace("/*MASCOTS*/", js)
(H / "index.html").write_text(page)
v = Path.home() / "Library/Mobile Documents/iCloud~md~obsidian/Documents/Andrew Second Brain/Claude Projects/Kids learning/Music teaching/Growing the series/Mock-ups/Barnaby Tiptoes - interactive page.html"
v.write_text(page)
print("wrote index.html and the vault copy")
