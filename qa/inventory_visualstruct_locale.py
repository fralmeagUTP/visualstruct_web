"""Seed localization QA by indexing actual coverage IDs and string sources.

A lexical candidate is not a missing translation: some candidates are localized
in the UI, non-visible, or raw teaching/technical data. Do not use the totals as
acceptance evidence. Use browser scenarios to determine unresolved strings.
"""
from __future__ import annotations

import ast
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
SPANISH_HINT = re.compile(r"[áéíóúñü¿¡]|\b(?:debe|puede|debes|resultado|pasos|paso|operaci[oó]n|puntero|ejecuta|selecciona|estado|ayuda|grafo|abierto|vac[ií]a|arreglo|secuencia|recorrido|valores)\b", re.IGNORECASE)


def relevant(text: str) -> bool:
    return bool(len(text) > 8 and SPANISH_HINT.search(text))


def python_locations(path: Path):
    try:
        tree = ast.parse(path.read_text(encoding="utf-8-sig"))
    except (SyntaxError, UnicodeError):
        return
    for node in ast.walk(tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, str) and relevant(node.value):
            # Exclude doc strings from the source inventory.
            if "\n" not in node.value and len(node.value) < 3000:
                yield {"line": node.lineno, "text": node.value}


def main():
    baseline = json.loads((ROOT / "docs/qa/app-coverage-manifest-v1.json").read_text())
    groups = {}
    for row in baseline["items"]:
        module = row.get("module", "shared")
        if row["category"] in {"route", "control", "operation", "algorithm", "structure"}:
            groups.setdefault(module, []).append(row["id"])
    roots = [ROOT / "app/routes", ROOT / "app/services"]
    source = {}
    for directory in roots:
        for path in sorted(directory.glob("*.py")):
            hits = list(python_locations(path))
            if hits:
                source[path.relative_to(ROOT).as_posix()] = hits
    print(json.dumps({"warning": __doc__, "manifest_ids_by_module": groups,
                      "python_text_candidates_by_file": source}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
