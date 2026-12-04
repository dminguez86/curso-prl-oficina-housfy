#!/usr/bin/env python3
"""Genera informacion-puesto-oficinas-housfy.pdf a partir del contenido del curso (sin tests)."""
import base64, json, os, random, re, subprocess, sys, tempfile, time, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(__file__).resolve().parent
OUT_PDF = ROOT / "informacion-puesto-oficinas-housfy.pdf"
HTML = Path("/tmp/info-puesto-oficinas-housfy.html")
LOGO = Path("/tmp/previjob-logo.png")
LOGO_TXT = Path(os.environ.get("LOGO_TXT", "/workspace/est/logo.txt"))

def extract_logo():
    s = LOGO_TXT.read_text().strip()
    m = re.match(r"data:image/(\w+);base64,(.+)", s, re.S)
    if not m:
        sys.exit("No se pudo leer el logo de Previjob")
    raw = base64.b64decode(m.group(2))
    tmp = Path("/tmp/previjob-logo." + ("webp" if m.group(1) == "webp" else m.group(1)))
    tmp.write_bytes(raw)
    try:
        from PIL import Image
        Image.open(tmp).convert("RGBA").save(LOGO)
    except Exception:
        Path(str(tmp)).replace(LOGO) if tmp.suffix == ".png" else sys.exit("No se pudo convertir el logo")

IMGDIR = Path("/tmp/info-img-ofi")

def prepare_images():
    from PIL import Image
    IMGDIR.mkdir(parents=True, exist_ok=True)
    for src in sorted((ROOT / "assets").glob("*-hd.webp")):
        dst = IMGDIR / (src.name.replace("-hd.webp", ".jpg"))
        im = Image.open(src).convert("RGB")
        w = 1100
        if im.width > w:
            im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
        im.save(dst, quality=72, optimize=True)

def gen_html():
    extract_logo()
    prepare_images()
    subprocess.check_call(["node", str(SRC / "gen_info_html.js"), str(HTML), str(LOGO), str(IMGDIR)])

class Chrome:
    def __init__(self):
        self.port = random.randint(20000, 40000)
        self.prof = tempfile.mkdtemp(prefix="cdp-pdf")
        self.p = subprocess.Popen(
            ["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu",
             f"--remote-debugging-port={self.port}", "--window-size=1240,1754",
             f"--user-data-dir={self.prof}", "about:blank"],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        for _ in range(60):
            try:
                tabs = json.load(urllib.request.urlopen(f"http://127.0.0.1:{self.port}/json"))
                t = [x for x in tabs if x.get("type") == "page"][0]
                break
            except Exception:
                time.sleep(0.25)
        else:
            self.close(); sys.exit("Chrome no arrancó")
        import websocket
        self.ws = websocket.create_connection(t["webSocketDebuggerUrl"], timeout=180)
        self.i = 0
        self.c("Page.enable"); self.c("Runtime.enable")

    def c(self, m, **p):
        self.i += 1
        i = self.i
        self.ws.send(json.dumps({"id": i, "method": m, "params": p}))
        while True:
            r = json.loads(self.ws.recv())
            if r.get("id") == i:
                if "error" in r:
                    raise RuntimeError(r["error"])
                return r.get("result")

    def close(self):
        try:
            self.p.kill()
        except Exception:
            pass
        import shutil
        shutil.rmtree(self.prof, ignore_errors=True)

def print_pdf():
    import websocket  # noqa: F401  (needed by Chrome)
    b = Chrome()
    try:
        url = "file://" + str(HTML)
        b.c("Page.navigate", url=url)
        # Wait for load + images
        for _ in range(40):
            time.sleep(0.4)
            try:
                r = b.c("Runtime.evaluate", expression="document.readyState==='complete' && [...document.images].every(i=>i.complete && i.naturalWidth>0)", returnByValue=True)
                if r.get("result", {}).get("value"):
                    break
            except Exception:
                pass
        time.sleep(0.6)
        header = '''<div style="font-size:8px;width:100%;padding:0 14mm;color:#06476b;font-family:Montserrat,sans-serif;display:flex;justify-content:space-between;align-items:center">
<span>PREVIJOB, S.L. · Servicio de prevención</span>
<span>Información del puesto · Personal de oficinas – Grupo Housfy</span>
</div>'''
        footer = '''<div style="font-size:8px;width:100%;padding:0 14mm;color:#4a5a68;font-family:Montserrat,sans-serif;display:flex;justify-content:space-between;align-items:center">
<span>Entrega de información · Art. 18 Ley 31/1995</span>
<span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span>
</div>'''
        res = b.c(
            "Page.printToPDF",
            landscape=False,
            displayHeaderFooter=True,
            headerTemplate=header,
            footerTemplate=footer,
            printBackground=True,
            preferCSSPageSize=True,
            marginTop=0.55,
            marginBottom=0.55,
            marginLeft=0.0,
            marginRight=0.0,
            paperWidth=8.27,
            paperHeight=11.69,
        )
        OUT_PDF.write_bytes(base64.b64decode(res["data"]))
        print(f"{OUT_PDF} {OUT_PDF.stat().st_size}")
    finally:
        b.close()

def main():
    gen_html()
    print_pdf()

if __name__ == "__main__":
    main()
