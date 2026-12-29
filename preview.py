from pathlib import Path
root=Path(__file__).resolve().parent
app=root/"app"
html=(app/'index.html').read_text().replace('width=1920,height=1080','width=device-width').replace('href="','href="app/').replace('src="','src="app/').replace('<script src="app/app.js">','<script src="preview.js"></script><script src="app/app.js">').replace('<div id="status">','<div style="color:#c2ff50">Preview · Sample fixtures</div><div id="status">')
(root/'preview.html').write_text(html)
