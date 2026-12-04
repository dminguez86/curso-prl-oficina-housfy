const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
const out = process.argv[2] || path.join(ROOT, 'informacion-puesto-oficinas-housfy.html');
const logoPath = process.argv[3] || '';

const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const T = (h, rows) => `<div class="tbl"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const UL = a => `<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const OL = a => `<ol>${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const NOTE = s => `<div class="note">${s}</div>`;
const ALERT = s => `<div class="alert">⚠️ ${s}</div>`;
const CASO = (t, s, r) => `<div class="caso"><b>Caso práctico: ${t}</b><p>${s}</p><p><b>Qué hacer:</b> ${r}</p></div>`;
const FLOW = a => `<div class="flow">${a.map(x=>`<span>${x}</span>`).join('<i>→</i>')}</div>`;
const V = v => `<span class="vb v-${String(v).toLowerCase()}">${v}</span>`;
const IMGDIR = process.argv[4] || path.join('/tmp', 'info-img');
const FIGI = (src, alt, cap) => {
  const base = path.basename(src).replace(/-hd\.webp$/, '.webp').replace(/\.webp$/, '');
  const jpg = path.join(IMGDIR, base + '.jpg');
  const hd = path.join(ASSETS, base + '-hd.webp');
  const sm = path.join(ASSETS, base + '.webp');
  const file = fs.existsSync(jpg) ? jpg : (fs.existsSync(hd) ? hd : sm);
  return `<figure class="fig"><img src="file://${file}" alt="${esc(alt||'')}"><figcaption>${cap||''}</figcaption></figure>`;
};
const FIG = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap||''}</figcaption></figure>`;
const RK = (c, n) => `<div class="rk"><b>${n}</b></div>`;
const LEY = s => `<div class="ley"><b>Texto legal.</b> ${s}</div>`;

let m1 = fs.readFileSync(path.join(__dirname, 'm1.js'), 'utf8');
m1 = m1.replace(/^const V=[\s\S]*?\nconst ER=/, 'const ER=');
let code = m1 + '\n';
for (let i = 2; i <= 12; i++) code += fs.readFileSync(path.join(__dirname, 'm' + i + '.js'), 'utf8') + '\n';
eval(code + ';globalThis.MODS=[M1,M2,M3,M4,M5,M6,M7,M8,M9,M10,M11,M12]');

const FONT = '/usr/share/fonts/truetype/sand-box/google/Montserrat/Montserrat-VariableFont_wght.ttf';
const IMGDIR0 = process.argv[4] || path.join('/tmp', 'info-img');
const coverJpg = path.join(IMGDIR0, 'portada.jpg');
const cover = fs.existsSync(coverJpg) ? coverJpg : path.join(ASSETS, 'portada-hd.webp');
const logoSrc = logoPath ? `file://${logoPath}` : '';

const toc = MODS.map((M, i) => {
  const lessons = M.L.map((l, j) => `<div class="tj"><a href="#l-${i}-${j}">${i}.${j + 1}  ${l.t}</a></div>`).join('');
  return `<div class="ti"><a href="#m-${i}"><b>${i}.</b> ${M.t}</a>${lessons}</div>`;
}).join('');

const body = MODS.map((M, i) => {
  const lessons = M.L.map((l, j) => {
    const blocks = (l.b || []).map(([title, html]) => `<section class="block"><h4>${title}</h4>${html}</section>`).join('\n');
    const obj = (l.obj && l.obj.length) ? `<p class="obj-lab">En este apartado:</p>${UL(l.obj)}` : '';
    const key = l.key ? `<div class="key"><b>Recuerda.</b> ${l.key}</div>` : '';
    return `<article class="lesson" id="l-${i}-${j}">
      <h3>${l.ico || ''} ${i}.${j + 1} ${l.t}</h3>
      ${obj}
      ${blocks}
      ${key}
    </article>`;
  }).join('\n');
  return `<section class="mod" id="m-${i}">
    <h2>Lección ${i}. ${M.t}</h2>
    ${M.s ? `<p class="mod-s">${M.s}</p>` : ''}
    ${lessons}
  </section>`;
}).join('\n');

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>Información del puesto · Personal de oficinas – Grupo Housfy</title>
<style>
@font-face{font-family:Montserrat;src:url("file://${FONT}") format("truetype");font-weight:100 900;font-style:normal}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:Montserrat,"Segoe UI",system-ui,sans-serif;color:#1d2b36;font-size:10.4pt;line-height:1.55;background:#fff}
@page{size:A4;margin:16mm 14mm 16mm 14mm}
.cover{page-break-after:always;break-after:page}
.cover-top{display:flex;align-items:center;justify-content:space-between;padding:0 0 14px;border-bottom:4px solid #16B14C;margin-bottom:18px}
.cover-top img.logo{height:52px;background:#fff;padding:4px 10px;border-radius:8px;border:1px solid #d6e4ec}
.cover-top .spa{font-size:9pt;color:#0277ab;font-weight:700;text-align:right;line-height:1.35}
.kicker{color:#0277ab;font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:9pt;margin:0 0 6px}
h1{font-size:26pt;line-height:1.15;margin:0 0 8px;color:#06476b;letter-spacing:-.02em}
.sub{font-size:13pt;color:#0277ab;font-weight:700;margin:0 0 16px}
.cover figure{margin:10px 0 16px}
.cover figure img{width:100%;height:auto;border-radius:12px;border:1px solid #d6e4ec;display:block}
.intro{background:#eef5f9;border-left:5px solid #0277ab;padding:12px 14px;border-radius:8px;margin:0 0 16px}
.intro p{margin:0 0 .5em} .intro p:last-child{margin:0}
h2{font-size:15pt;color:#06476b;margin:0 0 8px;padding-bottom:6px;border-bottom:2px solid #16B14C;page-break-after:avoid}
h3{font-size:12.5pt;color:#0277ab;margin:1.2em 0 .4em;page-break-after:avoid}
h4{font-size:11pt;color:#06476b;margin:1em 0 .35em;page-break-after:avoid}
.mod{page-break-before:always;break-before:page}
.mod-s{color:#4a5a68;font-size:10pt;margin:0 0 12px}
.lesson{margin:0 0 18px}
.block{margin:0 0 10px}
.block h4{margin-top:.4em}
.obj-lab{font-weight:700;margin:0 0 2px;color:#06476b}
.key{border-left:5px solid #128a3c;background:#e8f6ee;padding:10px 12px;border-radius:8px;margin:12px 0 0;page-break-inside:avoid}
.note{border-left:5px solid #009CD7;background:#e8f5fb;padding:10px 12px;border-radius:8px;margin:8px 0;page-break-inside:avoid}
.alert{border-left:5px solid #c62828;background:#fdecea;padding:10px 12px;border-radius:8px;margin:8px 0;page-break-inside:avoid}
.ley{border-left:5px solid #7c3aed;background:#f3eefc;padding:10px 12px;border-radius:8px;margin:8px 0;page-break-inside:avoid}
.rk{border:1px solid #d6e4ec;border-left:5px solid #0277ab;border-radius:8px;padding:8px 12px;margin:8px 0;background:#f3f9fc;page-break-inside:avoid}
.caso{border:2px dashed #7eb9d4;background:#f3f9fc;padding:10px 12px;border-radius:10px;margin:10px 0;page-break-inside:avoid}
.caso>b:first-child{color:#0277ab}
.tbl{margin:8px 0;page-break-inside:avoid}
table{border-collapse:collapse;width:100%;font-size:9.4pt}
th,td{border:1px solid #d6e4ec;padding:6px 8px;text-align:left;vertical-align:top}
th{background:#d7eef7;color:#06476b}
.flow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}
.flow span{background:#e8f5fb;border:1px solid #7eb9d4;border-radius:8px;padding:4px 8px;font-size:9.5pt}
.flow i{font-style:normal;color:#0277ab;font-weight:800}
.vb{display:inline-block;font-size:8pt;font-weight:800;border-radius:99px;padding:1px 8px;border:1px solid;white-space:nowrap}
.v-trivial{background:#e6f4ea;color:#14532d;border-color:#15803d}
.v-tolerable{background:#e0f2fe;color:#0c4a6e;border-color:#0369a1}
.v-moderado{background:#fef3c7;color:#713f12;border-color:#a16207}
.v-importante{background:#ffedd5;color:#7c2d12;border-color:#c2410c}
.v-intolerable{background:#fee2e2;color:#7f1d1d;border-color:#b91c1c}
.fig{margin:8px 0 12px;page-break-inside:avoid;text-align:center}
.fig img{max-width:100%;height:auto;max-height:78mm;object-fit:contain;border-radius:10px;border:1px solid #d6e4ec;background:#fff}
.fig figcaption{font-size:8.6pt;color:#4a5a68;margin-top:4px;text-align:center}
#toc{page-break-after:always;break-after:page}
#toc h2{margin-top:0}
#toc a{color:#06476b;text-decoration:none}
.toc-list .ti{margin:7px 0 2px;font-weight:700}
.toc-list .tj{margin:1px 0 1px 1.3em;font-weight:400}
.toc-list .ti a b{color:#0277ab;display:inline-block;min-width:1.4em}
.meta-line{font-size:9pt;color:#4a5a68;margin:0 0 10px}
ul,ol{padding-left:1.25em;margin:.3em 0 .6em}
li{margin:2px 0}
p{margin:.4em 0 .6em}
</style>
</head>
<body>
<section class="cover">
  <div class="cover-top">
    ${logoSrc ? `<img class="logo" src="${logoSrc}" alt="PREVIJOB">` : `<strong>PREVIJOB</strong>`}
    <div class="spa">Servicio de prevención ajeno<br>PREVIJOB, S.L.</div>
  </div>
  <p class="kicker">Formación PRL · Art. 18 y 19 de la Ley 31/1995</p>
  <h1>Información del puesto de trabajo</h1>
  <p class="sub">Personal de oficinas – Grupo Housfy</p>
  <p class="meta-line">Documento de entrega de información al trabajador. Recoge los riesgos del puesto y las medidas preventivas aplicables.</p>
  <figure><img src="file://${cover}" alt="Equipo de oficina del sector inmobiliario trabajando en un espacio luminoso y ordenado"></figure>
  <div class="intro">
    <p>De conformidad con el <b>artículo 18 de la Ley 31/1995</b>, de Prevención de Riesgos Laborales, la empresa debe informar a cada trabajador de los riesgos de su puesto y de las medidas de protección y prevención aplicables.</p>
    <p>Este documento es esa información: el contenido del curso de formación específica (art. 19) para el puesto de <b>Personal de oficinas</b> de Grupo Housfy. Es válido para el personal de oficinas de cualquiera de las sociedades del grupo. No incluye las pruebas de evaluación. Las indicaciones médicas corresponden al <b>médico del trabajo</b>.</p>
    <p>Complétalo con las instrucciones, el plan de emergencias y la evaluación de riesgos de tu propio centro de trabajo.</p>
  </div>
</section>
<section id="toc">
  <h2>Contenido</h2>
  <div class="toc-list">${toc}</div>
</section>
${body}
</body>
</html>`;

fs.writeFileSync(out, html);
console.log(out, html.length);
