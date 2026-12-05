// Libreria comune degli eserciziari stampabili (Electro Academy).
// Numeri all'italiana, costanti, figure SVG e impaginazione A4 (HTML → PDF con Edge headless).
import katex from 'katex';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const r = String.raw;

// ---------- numeri all'italiana ----------
export const grp = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
/** testo: 1.234,5 */
export const n = (x, d = 2) => {
  const [i, f] = Math.abs(x).toFixed(d).split('.');
  return (x < 0 ? '−' : '') + grp(i) + (f ? ',' + f : '');
};
/** LaTeX: 1\,234{,}5 */
export const t = (x, d = 2) => {
  const [i, f] = Math.abs(x).toFixed(d).split('.');
  return (x < 0 ? '-' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? '{,}' + f : '');
};

// ---------- costanti ----------
export const RHO20 = 0.0172; // rame a 20 °C [Ω·mm²/m]
export const ALPHA = 0.00393;
export const RHO70 = RHO20 * (1 + ALPHA * 50); // ≈ 0,0206
export const SQ3 = Math.sqrt(3);
export const W = 2 * Math.PI * 50;
export const deg = (rad) => (rad * 180) / Math.PI;

// ---------- figure (SVG, stile IEC: resistori rettangolari) ----------
export const S = (w, h, body) => `<svg class="fig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13" stroke="#111" stroke-width="1.4" fill="none">${body}</svg>`;
export const res = (x, y, label, vert = false) =>
  vert
    ? `<rect x="${x - 7}" y="${y}" width="14" height="36" fill="#fff"/><text x="${x + 13}" y="${y + 22}" stroke="none" fill="#111">${label}</text>`
    : `<rect x="${x}" y="${y - 7}" width="36" height="14" fill="#fff"/><text x="${x + 4}" y="${y - 12}" stroke="none" fill="#111">${label}</text>`;
export const src = (x, y, label) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff"/><text x="${x - 4}" y="${y - 3}" stroke="none" fill="#111" font-size="11">+</text><text x="${x - 3}" y="${y + 11}" stroke="none" fill="#111" font-size="11">−</text><text x="${x - 52}" y="${y + 4}" stroke="none" fill="#111">${label}</text>`;
export const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#111"/>`;

export const FIG_SERIE = S(330, 150, `
  <path d="M60 30 H290 V120 H60 Z"/>${src(60, 75, 'U')}
  ${res(95, 30, 'R₁')}${res(170, 30, 'R₂')}${res(245, 30, 'R₃')}`);
export const FIG_MISTO = S(360, 170, `
  <path d="M60 30 H190 M190 30 V60 M190 30 H300 V60 M190 96 V140 M300 96 V140 M60 140 H300 M60 30 V140"/>${src(60, 85, 'U')}
  ${res(100, 30, 'R₁')}${res(190, 60, 'R₂', true)}${res(300, 60, 'R₃', true)}${dot(190, 30)}${dot(190, 140)}`);
export const FIG_KIRCH = S(380, 180, `
  <path d="M60 30 H320 V150 H60 Z M190 30 V150"/>${src(60, 105, 'E₁')}${src(320, 105, '')}
  <text x="342" y="109" stroke="none" fill="#111">E₂</text>
  ${res(100, 30, 'R₁')}${res(240, 30, 'R₂')}${res(190, 72, 'R₃', true)}${dot(190, 30)}${dot(190, 150)}
  <text x="196" y="24" stroke="none" fill="#111">A</text><text x="196" y="168" stroke="none" fill="#111">B</text>`);
export const FIG_TT = S(470, 210, `
  <rect x="20" y="20" width="90" height="70"/><text x="30" y="45" stroke="none" fill="#111" font-size="12">cabina</text><text x="30" y="62" stroke="none" fill="#111" font-size="12">MT/BT</text>
  <path d="M110 40 H330 M110 70 H330"/><text x="300" y="34" stroke="none" fill="#111" font-size="12">L</text><text x="300" y="64" stroke="none" fill="#111" font-size="12">N</text>
  <rect x="330" y="25" width="110" height="80"/><text x="345" y="50" stroke="none" fill="#111" font-size="12">apparecchio</text><text x="345" y="66" stroke="none" fill="#111" font-size="12">con massa</text>
  <path d="M65 90 V140" /><rect x="58" y="140" width="14" height="30" fill="#fff"/><text x="80" y="160" stroke="none" fill="#111">R<tspan dy="4" font-size="10">N</tspan></text>
  <path d="M385 105 V140"/><rect x="378" y="140" width="14" height="30" fill="#fff"/><text x="400" y="160" stroke="none" fill="#111">R<tspan dy="4" font-size="10">E</tspan></text>
  <path d="M30 190 H440" stroke-dasharray="6 5"/><text x="200" y="205" stroke="none" fill="#111" font-size="12">terreno</text>
  <path d="M65 170 V190 M385 170 V190"/>
  <path d="M330 40 L370 95" stroke-dasharray="3 3"/><text x="300" y="98" stroke="none" fill="#111" font-size="12">guasto</text>`);
export const FIG_NEUTRO = S(380, 170, `
  <path d="M40 30 H300 M40 70 H220 M40 110 H140"/>
  <text x="14" y="34" stroke="none" fill="#111">L1</text><text x="14" y="74" stroke="none" fill="#111">L2</text><text x="14" y="114" stroke="none" fill="#111">N</text>
  <path d="M140 110 H170" /><path d="M172 104 L184 116 M184 104 L172 116" stroke="#b00"/><text x="160" y="134" stroke="none" fill="#b00" font-size="12">interrotto</text>
  <path d="M300 30 V60 M300 96 V140 M220 70 V100 M220 136 V140 M220 140 H300 M190 140 H220"/>
  ${res(300, 60, 'R₁ (forno)', true)}${res(220, 100, 'R₂', true)}${dot(220, 140)}`);


export const FORM_BASE = [
  ['Ohm e potenza', [r`V = R I`, r`P = V I = R I^2 = V^2/R`, r`E = P\,t`]],
  ['Conduttori', [r`R = \rho L / S`, r`R_T = R_{20}[1 + \alpha(T-20)]`]],
  ['Reti', [r`R_{serie} = \sum R_k`, r`1/R_{par} = \sum 1/R_k`, r`\sum I_{nodo} = 0,\ \ \sum V_{maglia} = 0`]],
  ['Alternata', [r`V_p = \sqrt{2}\, V`, r`X_L = \omega L,\ X_C = 1/(\omega C)`, r`Z = \sqrt{R^2 + X^2}`]],
  ['Potenze', [r`P = V I \cos\varphi`, r`Q = V I \sin\varphi`, r`S = V I = \sqrt{P^2+Q^2}`, r`Q_c = P(\tan\varphi_1 - \tan\varphi_2)`]],
  ['Trifase', [r`V_c = \sqrt{3}\, V_f`, r`P = \sqrt{3}\, V_c I \cos\varphi`, r`I_N = \sqrt{I_1^2+I_2^2+I_3^2-I_1I_2-I_2I_3-I_3I_1}`]],
  ['Linee', [r`I_z = I_0 k_1 k_2`, r`\Delta V_{1f} = 2 L I (R'\cos\varphi + X'\sin\varphi)`, r`\Delta V_{3f} = \sqrt{3} L I (R'\cos\varphi + X'\sin\varphi)`]],
  ['Protezioni (CEI 64-8 2007)', [r`I_b \le I_n \le I_z,\ I_f \le 1{,}45 I_z`, r`I^2 t \le K^2 S^2`, r`R_E I_{\Delta n} \le 50\ \text{V (TT)}`, r`Z_s I_a \le U_0\ \text{(TN)}`]],
];

const CEI_NOTE = 'I riferimenti alla CEI 64-8 sono alla 6ª edizione (2007), letta sul testo: è un’edizione di studio, la vigente è la IX. Prima di un progetto reale verifica sempre la norma in vigore e i cataloghi.';
export const DATI_BASE = [
  r`Rete 230/400 V, 50 Hz; $\rho_{Cu,20} = 0{,}0172\ \Omega\cdot\text{mm}^2/\text{m}$, $\alpha = 0{,}00393$ 1/°C, $\rho_{Cu,70} \approx 0{,}0206\ \Omega\cdot\text{mm}^2/\text{m}$.`,
];

/**
 * @param {{ CH: {n:number,title:string,intro:string,ex:any[]}[], outDir: string, file: string, title: string, sub: string,
 *   chLabel?: string, howtoExtra?: string[], dati?: string[], formulario?: [string, string[]][] }} o
 */
export function renderBook({ CH, outDir, file, title, sub, chLabel = 'Capitolo', howtoExtra = [CEI_NOTE], dati = DATI_BASE, formulario = FORM_BASE }) {
const md = (s) =>
  s
    .replace(/\$([^$]+)\$/g, (_, tex) => katex.renderToString(tex, { throwOnError: true, strict: 'ignore' }))
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const dots = (lv) => '●'.repeat(lv) + '○'.repeat(3 - lv);
const LV = ['', 'base', 'intermedio', 'avanzato'];

let body = '';
body += md(`<section class="cover">
  <div class="kicker">Electro Academy</div>
  <h1>${title}</h1>
  <p class="sub">Problemi da svolgere su carta, con soluzioni commentate<br>${sub}</p>
  <div class="howto">
    <h2>Come usarlo</h2>
    <ul>
      <li>Ogni esercizio ha un livello: ${dots(1)} base, ${dots(2)} intermedio, ${dots(3)} avanzato.</li>
      <li>Svolgi i calcoli nello spazio quadrettato: scrivi sempre formula, sostituzione con le unità e risultato.</li>
      <li>Controlla i risultati in fondo al libro; le soluzioni complete mostrano i passaggi. Una differenza nell’ultima cifra dovuta agli arrotondamenti è normale.</li>
${howtoExtra.map((x) => `      <li>${x}</li>
`).join('')}    </ul>
    <h2>Dati da usare se non indicato diversamente</h2>
    <ul>
${dati.map((x) => `      <li>${x}</li>
`).join('')}    </ul>
  </div>
</section>`);

for (const ch of CH) {
  body += `<section class="chapter"><div class="chnum">${chLabel} ${ch.n}</div><h1>${ch.title}</h1><p class="chintro">${ch.intro}</p>`;
  ch.ex.forEach((e, i) => {
    e.id = `${ch.n}.${i + 1}`;
    body += `<article class="ex"><header><span class="exid">Esercizio ${e.id}</span><span class="extitle">${e.title}</span><span class="lv" title="${LV[e.lv]}">${dots(e.lv)}</span></header>
      <div class="extext">${e.fig ? `<div class="figwrap">${e.fig}</div>` : ''}<p>${md(e.text)}</p><ol type="a">${e.ask.map((a) => `<li>${md(a)}</li>`).join('')}</ol></div>
      <div class="grid" style="height:${e.space * 9}mm"></div></article>`;
  });
  body += `</section>`;
}

body += `<section class="chapter results"><div class="chnum">In fondo al libro</div><h1>Risultati</h1><p class="chintro">Solo i valori finali, per un controllo rapido prima di guardare le soluzioni.</p><table>${CH.flatMap((ch) => ch.ex.map((e) => `<tr><td class="rid">${e.id}</td><td>${e.res.replace(/([A-Za-z])_([A-Za-z]+)/g, "$1<sub>$2</sub>")}</td></tr>`)).join('')}</table></section>`;

body += `<section class="chapter sols"><div class="chnum">In fondo al libro</div><h1>Soluzioni commentate</h1>`;
for (const ch of CH) {
  body += `<h2>${chLabel} ${ch.n} · ${ch.title}</h2>`;
  for (const e of ch.ex) body += `<div class="sol"><div class="solh"><b>${e.id}</b> ${e.title}</div><ol type="a">${e.sol.map((s) => `<li>${md(s)}</li>`).join('')}</ol></div>`;
}
body += `</section>`;

body += `<section class="chapter form"><div class="chnum">Appendice</div><h1>Formulario</h1><div class="cols">${formulario.map(([h, fs]) => `<div class="fbox"><h3>${h}</h3>${fs.map((f) => `<div class="f">${katex.renderToString(f, { displayMode: true, strict: 'ignore' })}</div>`).join('')}</div>`).join('')}</div></section>`;

const katexCss = pathToFileURL(resolve('node_modules/katex/dist/katex.min.css')).href;
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><title>${title}</title>
<link rel="stylesheet" href="${katexCss}">
<style>
@page { size: A4; margin: 18mm 16mm 18mm 18mm; @bottom-center { content: counter(page); } }
* { box-sizing: border-box; }
body { font-family: Cambria, Georgia, 'Times New Roman', serif; font-size: 10.5pt; line-height: 1.45; color: #161616; margin: 0; }
.katex { font-size: 1.04em; }
h1, h2, h3, .exid, .chnum, .kicker { font-family: 'Segoe UI', Arial, sans-serif; }
.cover { page-break-after: always; padding-top: 40mm; }
.kicker { text-transform: uppercase; letter-spacing: .2em; font-size: 10pt; color: #1d4ed8; font-weight: 700; }
.cover h1 { font-size: 30pt; line-height: 1.1; margin: 6mm 0 4mm; }
.sub { font-size: 13pt; color: #444; }
.howto { margin-top: 30mm; border-top: 2px solid #1d4ed8; padding-top: 6mm; }
.howto h2 { font-size: 12pt; margin: 4mm 0 2mm; }
.howto li { margin-bottom: 1.5mm; }
.chapter { page-break-before: always; }
.chnum { text-transform: uppercase; letter-spacing: .15em; color: #1d4ed8; font-weight: 700; font-size: 9.5pt; }
.chapter > h1 { font-size: 22pt; margin: 1mm 0 2mm; }
.chintro { color: #444; margin: 0 0 6mm; border-bottom: 1px solid #ccc; padding-bottom: 4mm; }
.ex { margin: 0 0 6mm; break-inside: avoid; }
.ex header { display: flex; align-items: baseline; gap: 3mm; border-bottom: 1.5px solid #1d4ed8; padding-bottom: 1mm; margin-bottom: 2mm; }
.exid { font-weight: 700; color: #1d4ed8; white-space: nowrap; }
.extitle { font-weight: 600; flex: 1; font-family: 'Segoe UI', Arial, sans-serif; }
.lv { color: #1d4ed8; letter-spacing: .1em; font-size: 9pt; }
.extext p { margin: 0 0 1.5mm; }
.extext ol { margin: 0 0 2mm; padding-left: 6mm; }
.extext li { margin-bottom: .8mm; }
.figwrap { float: right; margin: 0 0 2mm 4mm; }
.fig { display: block; max-width: 80mm; height: auto; }
.grid { clear: both; border: 1px solid #b9c3d6; background-image: linear-gradient(#dde3ee 1px, transparent 1px), linear-gradient(90deg, #dde3ee 1px, transparent 1px); background-size: 5mm 5mm; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.results table { width: 100%; border-collapse: collapse; font-size: 10pt; }
.results td { border-bottom: 1px solid #ddd; padding: 1.4mm 2mm; vertical-align: top; }
.rid { font-family: 'Segoe UI', Arial, sans-serif; font-weight: 700; color: #1d4ed8; width: 14mm; }
.sols h2 { font-size: 13pt; margin: 6mm 0 2mm; color: #1d4ed8; }
.sol { break-inside: avoid; margin-bottom: 3mm; border-left: 3px solid #c7d2fe; padding-left: 3mm; }
.solh { font-family: 'Segoe UI', Arial, sans-serif; font-size: 10pt; margin-bottom: 1mm; }
.sol ol { margin: 0; padding-left: 6mm; }
.sol li { margin-bottom: 1mm; }
.cols { columns: 2; column-gap: 8mm; }
.fbox { break-inside: avoid; border: 1px solid #ccd; border-radius: 2mm; padding: 2mm 3mm; margin-bottom: 4mm; }
.fbox h3 { font-size: 10.5pt; margin: 0 0 1mm; color: #1d4ed8; }
.fbox .katex-display { margin: 1.2mm 0; text-align: left; }
.fbox .katex-display > .katex { text-align: left; }
</style></head><body>${body}</body></html>`;

  const OUT = resolve(outDir);
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, file), html);
  console.log('esercizi:', CH.reduce((a, c) => a + c.ex.length, 0), '→', join(OUT, file));
}
