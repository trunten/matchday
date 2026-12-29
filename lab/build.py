"""Build the trial widget and sample fixture preview separately from stable."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import hashlib, json, xml.etree.ElementTree as ET
root = Path(__file__).resolve().parent
app = root / "app"
config = ET.parse(app / "config.xml").getroot()
version = config.attrib["version"]
output = root/"samsung"
output.mkdir(exist_ok=True)
target = output/f"Matchday-Lab-{version}.wgt"
paths = sorted(p for p in app.rglob("*") if p.is_file())
with ZipFile(target, "w") as archive:
    for path in paths:
        entry = ZipInfo(path.relative_to(app).as_posix())
        entry.external_attr = 0o100644 << 16
        archive.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED)
with ZipFile(target) as archive:
    assert archive.testzip() is None
    assert all(archive.read(p.relative_to(app).as_posix())==p.read_bytes() for p in paths)
    assert {'config.xml','index.html','service/index.js','service/bridge.js'} <= set(archive.namelist())
    assert len(list((app/'badges').glob('*.png')))==93
meta=dict(version=version,file=target.name,size=target.stat().st_size,sha256=hashlib.sha256(target.read_bytes()).hexdigest())
(output/'latest.json').write_text(json.dumps(meta,indent=2)+'\n')
print(meta)
html=(app/'index.html').read_text().replace('width=1920,height=1080','width=device-width').replace('href="','href="app/').replace('src="','src="app/').replace('<script src="app/app.js">','<script src="preview.js"></script><script src="app/app.js">').replace('<div id="status">','<div style="color:#c2ff50">Preview · Sample fixtures</div><div id="status">')
(root/'index.html').write_text(html)
