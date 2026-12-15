"""Empacota o jogo para abertura offline, sem dependências externas."""
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[1]
src = root / "src" / "travessia"
html = (src / "index.html").read_text(encoding="utf8")
for name in ("world.js", "art.js", "game.js"):
    tag = f'<script src="{name}"></script>'
    assert html.count(tag) == 1
    code = (src / name).read_text(encoding="utf8")
    assert "</script" not in code.lower()
    html = html.replace(tag, f"<script>\n{code}\n</script>")
license_text = (root / "LICENSE").read_text(encoding="utf8")
html += f"\n<!--\n{license_text}\n-->\n"
target = Path(sys.argv[1] if len(sys.argv) > 1 else "Travessia.html")
with target.open("x", encoding="utf8") as output:
    output.write(html)
print(target.resolve())
