#!/usr/bin/env python3
"""Assemble « Mes enceintes.js » à partir de src/script.js et src/interface.html.

Usage : python3 build.py
"""
import json
from pathlib import Path

root = Path(__file__).parent
script = (root / "src" / "script.js").read_text(encoding="utf-8")
html = (root / "src" / "interface.html").read_text(encoding="utf-8")
out = script.replace("__HTML__", json.dumps(html, ensure_ascii=False))
(root / "Mes enceintes.js").write_text(out, encoding="utf-8")
print("Mes enceintes.js généré.")
