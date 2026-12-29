import hashlib
import json
import os
import re
from collections import defaultdict
from pathlib import PurePosixPath


ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, "docs")
os.makedirs(DOCS, exist_ok=True)


def rel(path):
    return os.path.relpath(path, ROOT).replace("\\", "/")


html_rows = []
for current, directories, files in os.walk(ROOT):
    directories[:] = [name for name in directories if name != ".git"]
    for name in files:
        if not name.lower().endswith(".html"):
            continue
        path = os.path.join(current, name)
        with open(path, "r", encoding="utf-8", errors="replace") as source:
            text = source.read()
        html_rows.append({
            "page": rel(path),
            "lines": len(text.splitlines()),
            "scripts": re.findall(r'<script[^>]+src=["\']([^"\']+)["\']', text, re.I),
            "stylesheets": re.findall(r'<link[^>]+href=["\']([^"\']+)["\']', text, re.I),
        })

html_rows.sort(key=lambda row: row["page"].lower())

with open(os.path.join(DOCS, "inventario-paginas.json"), "w", encoding="utf-8") as output:
    json.dump(html_rows, output, ensure_ascii=False, indent=2)

with open(os.path.join(DOCS, "inventario-paginas.md"), "w", encoding="utf-8") as output:
    output.write("# Inventario de paginas HTML\n\n")
    output.write(f"Fecha de generacion: 2026-12-28\n\n")
    output.write(f"Total: {len(html_rows)} paginas\n\n")
    for row in html_rows:
        output.write(f"## {row['page']}\n\n")
        output.write(f"- Lineas: {row['lines']}\n")
        scripts = row["scripts"] or ["Sin script externo"]
        styles = row["stylesheets"] or ["Sin hoja externa"]
        output.write("- Scripts: " + ", ".join(f"`{item}`" for item in scripts) + "\n")
        output.write("- Estilos: " + ", ".join(f"`{item}`" for item in styles) + "\n\n")

hash_groups = defaultdict(list)
name_groups = defaultdict(list)
for current, directories, files in os.walk(ROOT):
    directories[:] = [name for name in directories if name != ".git"]
    for name in files:
        path = os.path.join(current, name)
        with open(path, "rb") as source:
            digest = hashlib.sha256(source.read()).hexdigest()
        hash_groups[digest].append(rel(path))
        name_groups[name.lower()].append(rel(path))

duplicate_groups = [
    {"sha256": digest, "files": sorted(files)}
    for digest, files in hash_groups.items()
    if len(files) > 1
]
duplicate_groups.sort(key=lambda group: (-len(group["files"]), group["files"][0]))

with open(os.path.join(DOCS, "duplicados-exactos.json"), "w", encoding="utf-8") as output:
    json.dump(duplicate_groups, output, ensure_ascii=False, indent=2)

with open(os.path.join(DOCS, "duplicados-exactos.md"), "w", encoding="utf-8") as output:
    output.write("# Duplicados exactos\n\n")
    output.write(f"Grupos exactos: {len(duplicate_groups)}\n\n")
    redundant = sum(len(group["files"]) - 1 for group in duplicate_groups)
    output.write(f"Instancias redundantes: {redundant}\n\n")
    output.write("No se eliminan automaticamente. Cada candidato requiere confirmar "
                 "la ruta vigente y actualizar todas las referencias relativas.\n\n")
    for index, group in enumerate(duplicate_groups, start=1):
        output.write(f"## Grupo {index}\n\n")
        output.write(f"- SHA-256: `{group['sha256']}`\n")
        for path in group["files"]:
            output.write(f"- `{path}`\n")
        output.write("\n")

print(f"Generados: {len(html_rows)} paginas y {len(duplicate_groups)} grupos duplicados")
