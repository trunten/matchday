"""Run with Python 3.9+. Build without modifying published release files."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import hashlib, json, xml.etree.ElementTree as ET
root = Path(__file__).resolve().parent
app = root / "app"
config = ET.parse(app / "config.xml").getroot()
version = config.attrib["version"]
meta = json.loads((root/"samsung/latest.json").read_text())
output = root/"dist"
output.mkdir(exist_ok=True)
target = output/f"Matchday-{version}.wgt"
paths = sorted(p for p in app.rglob("*") if p.is_file())
with ZipFile(target, "w") as archive:
    for path in paths:
        entry = ZipInfo(path.relative_to(app).as_posix())
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED)
print(target, target.stat().st_size, hashlib.sha256(target.read_bytes()).hexdigest())
if meta["version"] == version:
    released = root/"samsung"/meta["file"]
    assert released.stat().st_size == meta["store"]["size"]
    assert hashlib.sha256(released.read_bytes()).hexdigest() == meta["store"]["sha256"]
    with ZipFile(target) as a, ZipFile(released) as b:
        assert sorted(a.namelist()) == sorted(b.namelist())
        assert all(a.read(n) == b.read(n) for n in a.namelist())
    print("Source matches published widget contents. ZIP timestamps may differ.")
