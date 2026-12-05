// Eserciziario stampabile (moduli 1–3 dell'Electro Academy).
// Tutti i risultati delle soluzioni sono calcolati qui, dagli stessi dati del testo.
// Uso: node scripts/eserciziario.mjs <cartella-di-uscita>   → scrive eserciziario.html (poi stampato in PDF)
import katex from 'katex';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const OUT = resolve(process.argv[2] ?? 'eserciziario-out');
mkdirSync(OUT, { recursive: true });
const r = String.raw;

// ---------- numeri all'italiana ----------
const grp = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
/** testo: 1.234,5 */
const n = (x, d = 2) => {
  const [i, f] = Math.abs(x).toFixed(d).split('.');
  return (x < 0 ? '−' : '') + grp(i) + (f ? ',' + f : '');
};
/** LaTeX: 1\,234{,}5 */
const t = (x, d = 2) => {
  const [i, f] = Math.abs(x).toFixed(d).split('.');
  return (x < 0 ? '-' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (f ? '{,}' + f : '');
};

// ---------- costanti ----------
const RHO20 = 0.0172; // rame a 20 °C [Ω·mm²/m]
const ALPHA = 0.00393;
const RHO70 = RHO20 * (1 + ALPHA * 50); // ≈ 0,0206
const SQ3 = Math.sqrt(3);
const W = 2 * Math.PI * 50;
const deg = (rad) => (rad * 180) / Math.PI;

// ---------- figure (SVG, stile IEC: resistori rettangolari) ----------
const S = (w, h, body) => `<svg class="fig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13" stroke="#111" stroke-width="1.4" fill="none">${body}</svg>`;
const res = (x, y, label, vert = false) =>
  vert
    ? `<rect x="${x - 7}" y="${y}" width="14" height="36" fill="#fff"/><text x="${x + 13}" y="${y + 22}" stroke="none" fill="#111">${label}</text>`
    : `<rect x="${x}" y="${y - 7}" width="36" height="14" fill="#fff"/><text x="${x + 4}" y="${y - 12}" stroke="none" fill="#111">${label}</text>`;
const src = (x, y, label) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff"/><text x="${x - 4}" y="${y - 3}" stroke="none" fill="#111" font-size="11">+</text><text x="${x - 3}" y="${y + 11}" stroke="none" fill="#111" font-size="11">−</text><text x="${x - 52}" y="${y + 4}" stroke="none" fill="#111">${label}</text>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#111"/>`;

const FIG_SERIE = S(330, 150, `
  <path d="M60 30 H290 V120 H60 Z"/>${src(60, 75, 'U')}
  ${res(95, 30, 'R₁')}${res(170, 30, 'R₂')}${res(245, 30, 'R₃')}`);
const FIG_MISTO = S(360, 170, `
  <path d="M60 30 H190 M190 30 V60 M190 30 H300 V60 M190 96 V140 M300 96 V140 M60 140 H300 M60 30 V140"/>${src(60, 85, 'U')}
  ${res(100, 30, 'R₁')}${res(190, 60, 'R₂', true)}${res(300, 60, 'R₃', true)}${dot(190, 30)}${dot(190, 140)}`);
const FIG_KIRCH = S(380, 180, `
  <path d="M60 30 H320 V150 H60 Z M190 30 V150"/>${src(60, 105, 'E₁')}${src(320, 105, '')}
  <text x="342" y="109" stroke="none" fill="#111">E₂</text>
  ${res(100, 30, 'R₁')}${res(240, 30, 'R₂')}${res(190, 72, 'R₃', true)}${dot(190, 30)}${dot(190, 150)}
  <text x="196" y="24" stroke="none" fill="#111">A</text><text x="196" y="168" stroke="none" fill="#111">B</text>`);
const FIG_TT = S(470, 210, `
  <rect x="20" y="20" width="90" height="70"/><text x="30" y="45" stroke="none" fill="#111" font-size="12">cabina</text><text x="30" y="62" stroke="none" fill="#111" font-size="12">MT/BT</text>
  <path d="M110 40 H330 M110 70 H330"/><text x="300" y="34" stroke="none" fill="#111" font-size="12">L</text><text x="300" y="64" stroke="none" fill="#111" font-size="12">N</text>
  <rect x="330" y="25" width="110" height="80"/><text x="345" y="50" stroke="none" fill="#111" font-size="12">apparecchio</text><text x="345" y="66" stroke="none" fill="#111" font-size="12">con massa</text>
  <path d="M65 90 V140" /><rect x="58" y="140" width="14" height="30" fill="#fff"/><text x="80" y="160" stroke="none" fill="#111">R<tspan dy="4" font-size="10">N</tspan></text>
  <path d="M385 105 V140"/><rect x="378" y="140" width="14" height="30" fill="#fff"/><text x="400" y="160" stroke="none" fill="#111">R<tspan dy="4" font-size="10">E</tspan></text>
  <path d="M30 190 H440" stroke-dasharray="6 5"/><text x="200" y="205" stroke="none" fill="#111" font-size="12">terreno</text>
  <path d="M65 170 V190 M385 170 V190"/>
  <path d="M330 40 L370 95" stroke-dasharray="3 3"/><text x="300" y="98" stroke="none" fill="#111" font-size="12">guasto</text>`);
const FIG_NEUTRO = S(380, 170, `
  <path d="M40 30 H300 M40 70 H220 M40 110 H140"/>
  <text x="14" y="34" stroke="none" fill="#111">L1</text><text x="14" y="74" stroke="none" fill="#111">L2</text><text x="14" y="114" stroke="none" fill="#111">N</text>
  <path d="M140 110 H170" /><path d="M172 104 L184 116 M184 104 L172 116" stroke="#b00"/><text x="160" y="134" stroke="none" fill="#b00" font-size="12">interrotto</text>
  <path d="M300 30 V60 M300 96 V140 M220 70 V100 M220 136 V140 M220 140 H300 M190 140 H220"/>
  ${res(300, 60, 'R₁ (forno)', true)}${res(220, 100, 'R₂', true)}${dot(220, 140)}`);

// ---------- capitoli ed esercizi ----------
/** @type {{n:number,title:string,intro:string,ex:any[]}[]} */
const CH = [];

// ===== Capitolo 1 =====
{
  const ex = [];
  // 1.1
  {
    const I = 2.5, min = 4, Q = I * min * 60, e = Q / 1.602e-19;
    ex.push({ lv: 1, title: 'Carica e corrente', text: r`Un caricabatterie eroga una corrente costante di $${t(I, 1)}$ A per $${min}$ minuti.`, ask: ['Quanta carica elettrica attraversa il cavo?', r`A quanti elettroni corrisponde? (carica dell’elettrone $1{,}602 \cdot 10^{-19}$ C)`], space: 5,
      sol: [r`$Q = I \cdot t = ${t(I, 1)} \cdot ${min * 60} = ${t(Q, 0)}$ C`, r`$N = Q / e = ${t(Q, 0)} / (1{,}602 \cdot 10^{-19}) \approx ${t(e / 1e21, 2)} \cdot 10^{21}$ elettroni`], res: `${n(Q, 0)} C; circa ${n(e / 1e21, 2)}·10²¹ elettroni` });
  }
  // 1.2
  {
    const V = 230, I = 8.7, R = V / I, V2 = 207, I2 = V2 / R, P1 = V * I, P2 = V2 * I2;
    ex.push({ lv: 1, title: 'Legge di Ohm e tensione ridotta', text: r`Una stufa resistiva collegata a $230$ V assorbe $${t(I, 1)}$ A. Durante un abbassamento di rete la tensione scende a $${V2}$ V.`, ask: ['Calcola la resistenza della stufa.', 'Calcola corrente e potenza a 207 V.', 'Di quale percentuale si è ridotta la potenza? Perché più del 10%?'], space: 6,
      sol: [r`$R = V/I = 230/${t(I, 1)} = ${t(R, 2)}\ \Omega$`, r`$I' = ${V2}/${t(R, 2)} = ${t(I2, 2)}$ A; $P' = V' I' = ${t(P2, 0)}$ W (prima $${t(P1, 0)}$ W)`, r`Riduzione $= 1 - ${t(P2 / P1, 3)} = ${t((1 - P2 / P1) * 100, 1)}\%$: la potenza di un resistore va con $V^2$, e $0{,}9^2 = 0{,}81$.`], res: `${n(R, 2)} Ω; ${n(I2, 2)} A e ${n(P2, 0)} W; −${n((1 - P2 / P1) * 100, 1)}%` });
  }
  // 1.3
  {
    const L = 35, S2 = 2.5, I = 16, R20 = (RHO20 * 2 * L) / S2, R70 = R20 * (1 + ALPHA * 50), dV = R70 * I;
    ex.push({ lv: 2, title: 'Resistenza di una linea', text: r`Una linea monofase in rame lunga $${L}$ m (andata) ha conduttori da $${t(S2, 1)}$ mm². Resistività del rame a 20 °C: $\rho = 0{,}0172\ \Omega\cdot\text{mm}^2/\text{m}$, coefficiente di temperatura $\alpha = 0{,}00393$ 1/°C.`, ask: ['Resistenza dell’anello (fase + neutro) a 20 °C.', 'Resistenza a 70 °C, temperatura di servizio del PVC.', 'Caduta di tensione con 16 A e carico resistivo, in volt e in percentuale di 230 V.'], space: 7,
      sol: [r`$R_{20} = \rho \dfrac{2L}{S} = 0{,}0172 \cdot \dfrac{${2 * L}}{${t(S2, 1)}} = ${t(R20, 4)}\ \Omega$`, r`$R_{70} = R_{20}\,[1 + \alpha(70-20)] = ${t(R20, 4)} \cdot ${t(1 + ALPHA * 50, 4)} = ${t(R70, 4)}\ \Omega$`, r`$\Delta V = R_{70} I = ${t(R70, 4)} \cdot ${I} = ${t(dV, 2)}$ V $\Rightarrow ${t((dV / 230) * 100, 2)}\%$`], res: `${n(R20, 4)} Ω; ${n(R70, 4)} Ω; ${n(dV, 2)} V (${n((dV / 230) * 100, 2)}%)` });
  }
  // 1.4
  {
    const P = 1.2, h = 5, E = P * h * 365, price = 0.3;
    ex.push({ lv: 1, title: 'Energia e costo', text: r`Uno scaldabagno da $${t(P, 1)}$ kW resta acceso in media $${h}$ ore al giorno. Usa per il calcolo un prezzo ipotetico dell’energia di $0{,}30$ €/kWh.`, ask: ['Energia consumata in un anno.', 'Costo annuo.', 'Quanto si risparmierebbe riducendo il funzionamento a 3 ore al giorno?'], space: 5,
      sol: [r`$E = P \cdot t = ${t(P, 1)} \cdot ${h} \cdot 365 = ${t(E, 0)}$ kWh`, r`Costo $= ${t(E, 0)} \cdot 0{,}30 = ${t(E * price, 2)}$ €`, r`Con 3 h: $${t(P * 3 * 365, 0)}$ kWh; risparmio $${t((E - P * 3 * 365) * price, 2)}$ €`], res: `${n(E, 0)} kWh; ${n(E * price, 2)} €; ${n((E - P * 3 * 365) * price, 2)} €` });
  }
  // 1.5
  {
    const U = 12, R = [100, 220, 330], Req = R[0] + R[1] + R[2], I = U / Req;
    ex.push({ lv: 2, title: 'Circuito serie', fig: FIG_SERIE, text: r`Nel circuito in figura $U = 12$ V, $R_1 = 100\ \Omega$, $R_2 = 220\ \Omega$, $R_3 = 330\ \Omega$.`, ask: ['Resistenza equivalente e corrente.', 'Tensione su ciascun resistore; verifica con la legge delle maglie.', 'Potenza dissipata da ciascun resistore e potenza totale.'], space: 7,
      sol: [r`$R_{eq} = 100 + 220 + 330 = ${Req}\ \Omega$; $I = 12/${Req} = ${t(I * 1000, 2)}$ mA`, r`$V_1 = ${t(R[0] * I, 3)}$ V, $V_2 = ${t(R[1] * I, 3)}$ V, $V_3 = ${t(R[2] * I, 3)}$ V; somma $= 12$ V`, r`$P_k = R_k I^2$: $${t(R[0] * I * I * 1000, 1)}$, $${t(R[1] * I * I * 1000, 1)}$, $${t(R[2] * I * I * 1000, 1)}$ mW; totale $${t(U * I * 1000, 1)}$ mW $= U I$`], res: `${Req} Ω, ${n(I * 1000, 2)} mA; ${n(R[0] * I, 2)} / ${n(R[1] * I, 2)} / ${n(R[2] * I, 2)} V; totale ${n(U * I * 1000, 1)} mW` });
  }
  // 1.6
  {
    const U = 24, R1 = 10, R2 = 20, R3 = 30, Rp = (R2 * R3) / (R2 + R3), Req = R1 + Rp, I = U / Req, Vp = I * Rp;
    ex.push({ lv: 2, title: 'Circuito misto', fig: FIG_MISTO, text: r`Nel circuito $U = 24$ V, $R_1 = 10\ \Omega$, $R_2 = 20\ \Omega$, $R_3 = 30\ \Omega$.`, ask: ['Resistenza equivalente vista dal generatore.', 'Corrente erogata e tensione sul parallelo.', 'Correnti in $R_2$ e $R_3$; verifica la legge dei nodi.'], space: 7,
      sol: [r`$R_{23} = \dfrac{20 \cdot 30}{20 + 30} = ${t(Rp, 0)}\ \Omega$; $R_{eq} = 10 + ${t(Rp, 0)} = ${t(Req, 0)}\ \Omega$`, r`$I = 24/${t(Req, 0)} = ${t(I, 3)}$ A; $V_{23} = ${t(I, 3)} \cdot ${t(Rp, 0)} = ${t(Vp, 2)}$ V`, r`$I_2 = ${t(Vp, 2)}/20 = ${t(Vp / R2, 3)}$ A; $I_3 = ${t(Vp, 2)}/30 = ${t(Vp / R3, 3)}$ A; somma $= ${t(I, 3)}$ A`], res: `${n(Req, 0)} Ω; ${n(I, 3)} A, ${n(Vp, 2)} V; ${n(Vp / R2, 3)} A e ${n(Vp / R3, 3)} A` });
  }
  // 1.7
  {
    const E1 = 12, R1 = 2, E2 = 6, R2 = 3, R3 = 6, V = (E1 / R1 + E2 / R2) / (1 / R1 + 1 / R2 + 1 / R3), I1 = (E1 - V) / R1, I2 = (E2 - V) / R2, I3 = V / R3;
    ex.push({ lv: 3, title: 'Due generatori: leggi di Kirchhoff', fig: FIG_KIRCH, text: r`Due generatori alimentano lo stesso carico: $E_1 = 12$ V con $R_1 = 2\ \Omega$, $E_2 = 6$ V con $R_2 = 3\ \Omega$, carico $R_3 = 6\ \Omega$ tra i nodi A e B.`, ask: ['Scrivi la legge dei nodi in A, prendendo $I_1$ e $I_2$ entranti da sinistra e da destra e $I_3$ uscente verso il carico.', 'Ricava la tensione $V_{AB}$ (suggerimento: esprimi ogni corrente in funzione di $V_{AB}$).', 'Calcola le tre correnti e interpreta il segno di $I_2$.'], space: 9,
      sol: [r`$I_1 + I_2 = I_3$ con $I_1 = \dfrac{E_1 - V}{R_1}$, $I_2 = \dfrac{E_2 - V}{R_2}$, $I_3 = \dfrac{V}{R_3}$`, r`$\dfrac{12 - V}{2} + \dfrac{6 - V}{3} = \dfrac{V}{6} \Rightarrow V = \dfrac{12/2 + 6/3}{1/2 + 1/3 + 1/6} = ${t(V, 2)}$ V`, r`$I_1 = ${t(I1, 3)}$ A, $I_2 = ${t(I2, 3)}$ A, $I_3 = ${t(I3, 3)}$ A`, r`$I_2$ è negativa: la corrente entra nel generatore $E_2$ dal polo positivo, cioè $E_1$ lo sta «caricando».`], res: `V_AB = ${n(V, 2)} V; I₁ = ${n(I1, 3)} A, I₂ = ${n(I2, 3)} A, I₃ = ${n(I3, 3)} A` });
  }
  // 1.8
  {
    const E = 12.6, V = 12.1, I = 10, Ri = (E - V) / I, Icc = E / Ri, RL = 0.5, IL = E / (Ri + RL);
    ex.push({ lv: 2, title: 'Generatore reale', text: r`Una batteria misura $${t(E, 1)}$ V a vuoto e $${t(V, 1)}$ V mentre eroga $${I}$ A.`, ask: ['Resistenza interna.', 'Corrente di cortocircuito teorica.', r`Corrente e tensione ai morsetti con un carico di $0{,}5\ \Omega$.`], space: 6,
      sol: [r`$R_i = \dfrac{E - V}{I} = \dfrac{${t(E, 1)} - ${t(V, 1)}}{${I}} = ${t(Ri, 3)}\ \Omega$`, r`$I_{cc} = E/R_i = ${t(Icc, 0)}$ A`, r`$I = \dfrac{E}{R_i + R_L} = \dfrac{${t(E, 1)}}{${t(Ri + RL, 2)}} = ${t(IL, 2)}$ A; $V = R_L I = ${t(RL * IL, 2)}$ V`], res: `${n(Ri, 3)} Ω; ${n(Icc, 0)} A; ${n(IL, 2)} A e ${n(RL * IL, 2)} V` });
  }
  // 1.9
  {
    const V = 230, Vp = V * Math.SQRT2;
    ex.push({ lv: 1, title: 'Sinusoide', text: r`La tensione di rete ha valore efficace $230$ V e frequenza $50$ Hz.`, ask: ['Valore di picco e valore picco-picco.', 'Periodo e pulsazione.', 'Valore istantaneo 2,5 ms dopo un passaggio per lo zero in salita.'], space: 6,
      sol: [r`$V_p = \sqrt{2} \cdot 230 = ${t(Vp, 1)}$ V; $V_{pp} = ${t(2 * Vp, 1)}$ V`, r`$T = 1/50 = 20$ ms; $\omega = 2\pi f = ${t(W, 2)}$ rad/s`, r`$v = V_p \sin(\omega t) = ${t(Vp, 1)} \cdot \sin(${t(W * 0.0025, 4)}) = ${t(Vp * Math.sin(W * 0.0025), 1)}$ V (un ottavo di periodo, 45°)`], res: `${n(Vp, 1)} V e ${n(2 * Vp, 1)} V; 20 ms, ${n(W, 2)} rad/s; ${n(Vp * Math.sin(W * 0.0025), 1)} V` });
  }
  // 1.10 + 1.11
  {
    const L = 0.2, XL = W * L, XL60 = 2 * Math.PI * 60 * L;
    ex.push({ lv: 2, title: 'Reattanza induttiva', text: r`Una bobina ideale ha induttanza $L = 0{,}2$ H.`, ask: ['Reattanza a 50 Hz e corrente se alimentata a 230 V.', 'Reattanza a 60 Hz: la corrente aumenta o diminuisce?', 'Che corrente scorrerebbe in corrente continua (bobina ideale)? Che cosa limita la corrente nella bobina reale?'], space: 6,
      sol: [r`$X_L = \omega L = ${t(W, 2)} \cdot 0{,}2 = ${t(XL, 2)}\ \Omega$; $I = 230/${t(XL, 2)} = ${t(230 / XL, 2)}$ A`, r`$X_L(60) = ${t(XL60, 2)}\ \Omega$: la corrente diminuisce ($${t(230 / XL60, 2)}$ A)`, r`In continua $X_L = 0$: solo la resistenza del filo limita la corrente, che in una bobina reale può diventare molto alta.`], res: `${n(XL, 2)} Ω e ${n(230 / XL, 2)} A; ${n(XL60, 2)} Ω (diminuisce)` });
    const C = 10e-6, XC = 1 / (W * C), IC = 230 / XC;
    ex.push({ lv: 2, title: 'Reattanza capacitiva', text: r`Un condensatore da $10\ \mu$F è collegato a $230$ V, $50$ Hz.`, ask: ['Reattanza e corrente.', 'Potenza reattiva scambiata.', 'Che cosa succede alla corrente raddoppiando la capacità?'], space: 5,
      sol: [r`$X_C = \dfrac{1}{\omega C} = \dfrac{1}{${t(W, 2)} \cdot 10^{-5}} = ${t(XC, 1)}\ \Omega$; $I = ${t(IC, 3)}$ A`, r`$Q = V I = ${t(230 * IC, 1)}$ var (capacitiva)`, r`$X_C$ si dimezza e la corrente raddoppia.`], res: `${n(XC, 1)} Ω e ${n(IC, 3)} A; ${n(230 * IC, 1)} var` });
  }
  // 1.12
  {
    const R = 40, L = 0.1, XL = W * L, Z = Math.hypot(R, XL), I = 230 / Z, c = R / Z, P = R * I * I, Q = XL * I * I;
    ex.push({ lv: 3, title: 'Circuito RL serie', text: r`Un carico è formato da $R = 40\ \Omega$ in serie con $L = 0{,}1$ H, alimentato a $230$ V, $50$ Hz.`, ask: ['Reattanza, impedenza e corrente.', 'Fattore di potenza e angolo di sfasamento.', 'Potenze attiva, reattiva e apparente; verifica che $S^2 = P^2 + Q^2$.', 'Disegna il triangolo delle potenze in scala.'], space: 10,
      sol: [r`$X_L = ${t(XL, 2)}\ \Omega$; $Z = \sqrt{40^2 + ${t(XL, 2)}^2} = ${t(Z, 2)}\ \Omega$; $I = ${t(I, 3)}$ A`, r`$\cos\varphi = R/Z = ${t(c, 3)}$; $\varphi = ${t(deg(Math.acos(c)), 1)}^\circ$ (corrente in ritardo)`, r`$P = R I^2 = ${t(P, 0)}$ W; $Q = X_L I^2 = ${t(Q, 0)}$ var; $S = V I = ${t(230 * I, 0)}$ VA; $\sqrt{P^2+Q^2} = ${t(Math.hypot(P, Q), 0)}$ ✔`], res: `X_L = ${n(XL, 2)} Ω, Z = ${n(Z, 2)} Ω, I = ${n(I, 3)} A; cos φ = ${n(c, 3)}, φ = ${n(deg(Math.acos(c)), 1)}°; P ${n(P, 0)} W, Q ${n(Q, 0)} var, S ${n(230 * I, 0)} VA` });
  }
  // 1.13
  {
    const P = 2000, c1 = 0.7, c2 = 0.95, tan = (c) => Math.tan(Math.acos(c)), Qc = P * (tan(c1) - tan(c2)), C = Qc / (W * 230 * 230), I1 = P / (230 * c1), I2 = P / (230 * c2);
    ex.push({ lv: 3, title: 'Rifasamento di un motore monofase', text: r`Un compressore monofase assorbe $P = 2$ kW con $\cos\varphi = 0{,}70$ a $230$ V. Si vuole portare il fattore di potenza a $0{,}95$.`, ask: ['Potenza reattiva prima e dopo il rifasamento.', 'Potenza reattiva e capacità del condensatore da installare.', 'Corrente in linea prima e dopo: di quanto si riducono le perdite $R I^2$ nella linea?'], space: 8,
      sol: [r`$\tan\varphi_1 = ${t(tan(c1), 3)}$, $Q_1 = ${t(P * tan(c1), 0)}$ var; $\tan\varphi_2 = ${t(tan(c2), 3)}$, $Q_2 = ${t(P * tan(c2), 0)}$ var`, r`$Q_c = ${t(Qc, 0)}$ var; $C = \dfrac{Q_c}{\omega V^2} = \dfrac{${t(Qc, 0)}}{${t(W, 2)} \cdot 230^2} = ${t(C * 1e6, 1)}\ \mu$F`, r`$I_1 = ${t(I1, 2)}$ A, $I_2 = ${t(I2, 2)}$ A; perdite in rapporto $(I_2/I_1)^2 = ${t((I2 / I1) ** 2, 3)}$: $-${t((1 - (I2 / I1) ** 2) * 100, 0)}\%$`], res: `Q_c = ${n(Qc, 0)} var, C ≈ ${n(C * 1e6, 1)} µF; ${n(I1, 2)} → ${n(I2, 2)} A; perdite −${n((1 - (I2 / I1) ** 2) * 100, 0)}%` });
  }
  // 1.14
  {
    const R = 32, Vf = 400 / SQ3, Iy = Vf / R, Py = 3 * Vf * Iy, Id = 400 / R, IL = SQ3 * Id, Pd = 3 * 400 * Id;
    ex.push({ lv: 2, title: 'Stella e triangolo', text: r`Un forno trifase ha tre resistenze uguali da $32\ \Omega$ ed è alimentato da una rete $230/400$ V.`, ask: ['Collegamento a stella: tensione su ogni resistenza, corrente di linea, potenza totale.', 'Collegamento a triangolo: corrente in ogni resistenza, corrente di linea, potenza totale.', 'Rapporto tra le due potenze.'], space: 8,
      sol: [r`Stella: $V = 400/\sqrt{3} = ${t(Vf, 1)}$ V; $I = ${t(Iy, 2)}$ A; $P = 3 V I = ${t(Py, 0)}$ W`, r`Triangolo: $I_R = 400/32 = ${t(Id, 2)}$ A; $I_L = \sqrt{3} I_R = ${t(IL, 2)}$ A; $P = ${t(Pd, 0)}$ W`, r`$P_\Delta / P_Y = ${t(Pd / Py, 2)}$`], res: `stella ${n(Iy, 2)} A, ${n(Py, 0)} W; triangolo ${n(IL, 2)} A di linea, ${n(Pd, 0)} W; rapporto 3` });
  }
  // 1.15
  {
    const I1 = 10, I2 = 5, I3 = 0, IN = Math.sqrt(I1 ** 2 + I2 ** 2 + I3 ** 2 - I1 * I2 - I2 * I3 - I3 * I1), R1 = 23, R2 = 46, I = 400 / (R1 + R2);
    ex.push({ lv: 3, title: 'Neutro caricato e neutro interrotto', fig: FIG_NEUTRO, text: r`In un quadro trifase con neutro sono accesi solo un forno da $2{,}3$ kW su L1 e una stufetta da $1{,}15$ kW su L2 (carichi resistivi a 230 V); L3 è scarica.`, ask: ['Correnti di fase e corrente nel neutro.', 'Il neutro si interrompe a monte del quadro (figura): i due carichi restano in serie tra L1 e L2. Calcola la tensione su ciascuno.', 'Quale apparecchio rischia il guasto e perché?'], space: 9,
      sol: [r`$I_1 = 2300/230 = 10$ A; $I_2 = 1150/230 = 5$ A; $I_N = \sqrt{10^2 + 5^2 - 10 \cdot 5} = ${t(IN, 2)}$ A`, r`$R_1 = 230^2/2300 = 23\ \Omega$, $R_2 = 230^2/1150 = 46\ \Omega$; $I = 400/69 = ${t(I, 2)}$ A`, r`$V_1 = 23 \cdot ${t(I, 2)} = ${t(R1 * I, 1)}$ V; $V_2 = 46 \cdot ${t(I, 2)} = ${t(R2 * I, 1)}$ V`, r`La stufetta (carico più piccolo, resistenza più alta) riceve $${t(R2 * I, 0)}$ V invece di 230 V e può guastarsi.`], res: `10 A, 5 A, I_N = ${n(IN, 2)} A; forno ${n(R1 * I, 1)} V, stufetta ${n(R2 * I, 1)} V` });
  }
  // 1.16
  {
    const V = 400, I = 18, c = 0.82, S1 = SQ3 * V * I, P = S1 * c, Q = S1 * Math.sin(Math.acos(c));
    ex.push({ lv: 1, title: 'Potenze di un motore trifase', text: r`Un motore trifase a $400$ V assorbe $18$ A con $\cos\varphi = 0{,}82$.`, ask: ['Potenza apparente, attiva e reattiva assorbite.', 'Se il rendimento è 0,88, quale potenza meccanica rende all’albero?'], space: 5,
      sol: [r`$S = \sqrt{3} \cdot 400 \cdot 18 = ${t(S1 / 1000, 2)}$ kVA; $P = S\cos\varphi = ${t(P / 1000, 2)}$ kW; $Q = S\sin\varphi = ${t(Q / 1000, 2)}$ kvar`, r`$P_{mecc} = \eta P = 0{,}88 \cdot ${t(P / 1000, 2)} = ${t((0.88 * P) / 1000, 2)}$ kW`], res: `${n(S1 / 1000, 2)} kVA, ${n(P / 1000, 2)} kW, ${n(Q / 1000, 2)} kvar; ${n((0.88 * P) / 1000, 2)} kW` });
  }
  CH.push({ n: 1, title: 'Elettrotecnica fondamentale', intro: 'Carica, legge di Ohm, reti in corrente continua, corrente alternata, potenze e sistemi trifase.', ex });
}

// ===== Capitolo 2 =====
{
  const ex = [];
  {
    const loads = [['forno', 2.2], ['piano a induzione (uso ridotto)', 2.0], ['lavatrice in riscaldamento', 2.0], ['luci e TV', 0.4], ['frigorifero', 0.15]];
    const sum = loads.reduce((a, [, p]) => a + p, 0);
    ex.push({ lv: 1, title: 'Potenza contemporanea', text: r`Un appartamento ha un contratto da $3$ kW (disponibili $3{,}3$ kW). La sera sono accesi: ${loads.map(([a, p]) => `${a} ${n(p, 2)} kW`).join(', ')}.`, ask: ['Potenza contemporanea e corrente al contatore (carichi resistivi).', 'Il contatore stacca? Proponi due modi per evitarlo.'], space: 5,
      sol: [r`$P = ${t(sum, 2)}$ kW; $I = ${t(sum * 1000, 0)}/230 = ${t((sum * 1000) / 230, 1)}$ A`, r`$${t(sum, 2)} > 3{,}3$ kW: sì, dopo il tempo di tolleranza. Soluzioni: non sovrapporre forno e lavatrice (o un gestore dei carichi), oppure aumentare la potenza del contratto.`], res: `${n(sum, 2)} kW, ${n((sum * 1000) / 230, 1)} A; stacca` });
  }
  {
    const rows = [['Luci', 600, 1], ['Prese cucina', 3200, 1], ['Lavatrice', 2200, 1], ['Climatizzatore', 2400, 0.9]].map(([a, p, c]) => [a, p, c, p / (230 * c)]);
    const pick = (ib) => [10, 16, 20, 25, 32].find((i) => i >= ib);
    ex.push({ lv: 2, title: 'Correnti d’impiego e interruttori', text: r`Per i circuiti di una casa sono previsti: ${rows.map(([a, p, c]) => `${a} ${n(p / 1000, 1)} kW (cos φ = ${n(c, 1)})`).join('; ')}. Tensione 230 V. Portate di riferimento in tubo incassato (B1, PVC, 30 °C, un circuito): 1,5 mm² → 17,5 A; 2,5 mm² → 24 A; 4 mm² → 32 A.`, ask: ['Calcola la corrente d’impiego $I_b$ di ogni circuito.', r`Scegli per ciascuno la corrente nominale dell’interruttore (10, 16, 20, 25 A) e la sezione minima che rispetta $I_b \le I_n \le I_z$.`, 'Compila una tabella riassuntiva come quella di uno schema unifilare.'], space: 9,
      sol: [...rows.map(([a, p, c, ib]) => { const In = pick(ib); const s = In <= 16 ? (In <= 10 ? '1{,}5' : '2{,}5') : In <= 24 ? '2{,}5' : '4'; return r`${a}: $I_b = ${p}/(230 \cdot ${t(c, 1)}) = ${t(ib, 1)}$ A → $I_n = ${In}$ A, sezione $${s}$ mm²`; }), r`Nota: per le prese e i carichi da 16 A si usa 2,5 mm² anche quando $I_b$ è basso, perché conta $I_n \le I_z$.`], res: rows.map(([a, , , ib]) => `${a} ${n(ib, 1)} A`).join('; ') });
  }
  {
    const I0a = 24, I0b = 32, k1 = 0.94, k2 = 0.65, Iza = I0a * k1 * k2, Izb = I0b * k1 * k2;
    ex.push({ lv: 2, title: 'Portata con fattori di correzione', text: r`In un sottotetto a $35$ °C passano quattro circuiti nello stesso tubo. Fattori: $k_1 = 0{,}94$ (35 °C, PVC), $k_2 = 0{,}65$ (4 circuiti). Portate di riferimento: 2,5 mm² → 24 A; 4 mm² → 32 A.`, ask: ['Portata reale di un cavo da 2,5 mm².', 'Un interruttore da 16 A lo protegge? Se no, quale sezione serve?'], space: 6,
      sol: [r`$I_z = 24 \cdot 0{,}94 \cdot 0{,}65 = ${t(Iza, 2)}$ A`, r`$16 > ${t(Iza, 2)}$: no. Con 4 mm²: $I_z = 32 \cdot 0{,}94 \cdot 0{,}65 = ${t(Izb, 2)}$ A ≥ 16 ✔ (oppure meno circuiti nello stesso tubo).`], res: `${n(Iza, 2)} A: non protetto; 4 mm² (${n(Izb, 2)} A)` });
  }
  {
    const L = 35, I = 16, dv = (s) => (2 * L * I * RHO70) / s, a = dv(2.5), b = dv(4), mont = 1.2;
    ex.push({ lv: 2, title: 'Caduta di tensione verso il box', text: r`Dal quadro di casa parte una linea monofase lunga $${L}$ m verso il box, con carico di progetto $16$ A ($\cos\varphi = 1$). Il montante ha già una caduta dell’$1{,}2\%$. Rame a 70 °C: $\rho = 0{,}0206\ \Omega\cdot\text{mm}^2/\text{m}$; reattanza trascurabile.`, ask: ['Caduta di tensione della linea con 2,5 mm², in volt e percentuale.', 'Caduta totale dall’origine: rispetta il 4% raccomandato (CEI 64-8 2007, art. 525)?', 'Ripeti con 4 mm².'], space: 7,
      sol: [r`$\Delta V = 2 L I \rho / S = 2 \cdot ${L} \cdot 16 \cdot 0{,}0206 / 2{,}5 = ${t(a, 2)}$ V $= ${t((a / 230) * 100, 2)}\%$`, r`Totale $= ${t((a / 230) * 100 + mont, 2)}\%$ > 4%: non rispetta la raccomandazione.`, r`Con 4 mm²: $${t(b, 2)}$ V $= ${t((b / 230) * 100, 2)}\%$; totale $${t((b / 230) * 100 + mont, 2)}\%$ ✔`], res: `${n((a / 230) * 100, 2)}% (totale ${n((a / 230) * 100 + mont, 2)}%); con 4 mm² totale ${n((b / 230) * 100 + mont, 2)}%` });
  }
  {
    const I = 15, L = 120, c = 0.85, dvmax = 0.03 * 400, Smin = (SQ3 * RHO70 * L * I * c) / dvmax, dv6 = (SQ3 * L * I * c * RHO70) / 6;
    ex.push({ lv: 3, title: 'Sezione decisa dalla caduta (trifase)', text: r`Una pompa trifase a $400$ V assorbe $15$ A con $\cos\varphi = 0{,}85$ e si trova a $120$ m dal quadro. Il progettista vuole al massimo il $3\%$ di caduta su questa linea.`, ask: ['Caduta massima ammessa in volt.', 'Sezione minima teorica (trascura la reattanza).', 'Sezione unificata scelta e caduta effettiva.'], space: 7,
      sol: [r`$\Delta V_{max} = 0{,}03 \cdot 400 = ${t(dvmax, 0)}$ V`, r`$S = \dfrac{\sqrt{3}\,\rho\, L I \cos\varphi}{\Delta V_{max}} = \dfrac{1{,}732 \cdot 0{,}0206 \cdot 120 \cdot 15 \cdot 0{,}85}{12} = ${t(Smin, 2)}$ mm²`, r`Si sceglie 6 mm²: $\Delta V = ${t(dv6, 2)}$ V $= ${t((dv6 / 400) * 100, 2)}\%$`], res: `12 V; ${n(Smin, 2)} mm² → 6 mm² (${n((dv6 / 400) * 100, 2)}%)` });
  }
  ex.push({ lv: 1, title: 'Tubi e canali', text: r`Un fascio di cavi è circoscritto da un cerchio di $12$ mm di diametro. In un altro tratto, cavi per un’area complessiva di $380$ mm² devono passare in una canala.`, ask: ['Diametro interno minimo consigliato del tubo (CEI 64-8 2007, commento a 522.8.1.1).', 'Area minima della canala con il rapporto consigliato.', 'Perché la norma consiglia questi margini?'], space: 5,
    sol: [r`$D \ge 1{,}3 \cdot 12 = 15{,}6$ mm (comunque almeno 10 mm)`, r`$A \ge 2 \cdot 380 = 760$ mm²`, r`Per la sfilabilità: poter sostituire o aggiungere cavi senza rompere le murature, e senza danneggiare gli isolanti nel tiro.`], res: '15,6 mm; 760 mm²' });
  ex.push({ lv: 1, title: 'Comando da quattro punti', text: r`Un lungo corridoio ha quattro porte: la luce deve essere comandata da ognuna.`, ask: ['Quali e quanti apparecchi di comando servono con la soluzione a deviatori?', 'Disegna lo schema multifilare (fase, neutro, navette, ritorno lampada).', 'Disegna la soluzione con relè passo-passo e confronta il numero di conduttori tra due punti di comando.'], space: 10,
    sol: [r`Due deviatori alle estremità e $4 - 2 = 2$ invertitori in mezzo.`, r`La fase entra nel comune del primo deviatore; tra i dispositivi corrono le due navette; dal comune dell’ultimo deviatore parte il ritorno lampada. Il neutro va direttamente alla lampada.`, r`Relè passo-passo: quattro pulsanti NA in parallelo; tra due pulsanti bastano due conduttori (alimentazione e ritorno bobina). Il contatto del relè comanda la fase della lampada.`], res: '2 deviatori + 2 invertitori; con relè passo-passo 4 pulsanti in parallelo' });
  {
    const RE = 85, RN = 4, Ig = 230 / (RE + RN), Uc = RE * Ig;
    ex.push({ lv: 2, title: 'Guasto a terra in un sistema TT', fig: FIG_TT, text: r`In una villetta alimentata in TT la resistenza di terra misurata è $R_E = 85\ \Omega$; quella del neutro in cabina è $R_N = 4\ \Omega$. Una lavatrice ha un guasto franco tra fase e carcassa.`, ask: ['Corrente di guasto e tensione assunta dalla carcassa verso terra.', 'Un magnetotermico C16 interviene istantaneamente? Perché?', r`Tra i differenziali da 30, 300, 500 mA e 1 A, quali soddisfano $R_E I_{\Delta n} \le 50$ V (CEI 64-8 2007, 413.1.4.2)?`], space: 8,
      sol: [r`$I_g = \dfrac{230}{85 + 4} = ${t(Ig, 2)}$ A; $U_C = 85 \cdot ${t(Ig, 2)} = ${t(Uc, 0)}$ V`, r`No: il magnetico del C16 interviene sicuramente solo oltre 160 A; $${t(Ig, 1)}$ A sono un sovraccarico lieve.`, r`$I_{\Delta n,max} = 50/85 = ${t((50 / RE) * 1000, 0)}$ mA: vanno bene 30, 300 e 500 mA; 1 A no.`], res: `${n(Ig, 2)} A, ${n(Uc, 0)} V; no; 30, 300, 500 mA (max ${n((50 / RE) * 1000, 0)} mA)` });
  }
  {
    const rho = 150, L = 2, d = 0.02, R = (rho / (2 * Math.PI * L)) * Math.log((4 * L) / d);
    ex.push({ lv: 2, title: 'Dispersore a picchetto', text: r`Un picchetto verticale lungo $2$ m, diametro $20$ mm, è infisso in un terreno con resistività $\rho = 150\ \Omega\cdot$m.`, ask: [r`Stima rapida con $R \approx \rho/L$.`, r`Calcolo con $R = \dfrac{\rho}{2\pi L}\ln\dfrac{4L}{d}$.`, 'Resistenza con due picchetti uguali ben distanziati in parallelo. Va bene per un differenziale generale da 300 mA?'], space: 7,
      sol: [r`$R \approx 150/2 = 75\ \Omega$`, r`$R = \dfrac{150}{2\pi \cdot 2}\ln\dfrac{8}{0{,}02} = ${t(rho / (2 * Math.PI * L), 2)} \cdot ${t(Math.log((4 * L) / d), 3)} = ${t(R, 1)}\ \Omega$`, r`Due in parallelo: $\approx ${t(R / 2, 1)}\ \Omega$. Con 300 mA serve $R_E \le 167\ \Omega$: va bene anche un picchetto solo.`], res: `≈ 75 Ω; ${n(R, 1)} Ω; ${n(R / 2, 1)} Ω, sì` });
  }
  ex.push({ lv: 2, title: 'Conduttori di protezione ed equipotenziali', text: r`In un edificio il conduttore di protezione di sezione maggiore è da $25$ mm²; una linea terminale ha fase da $2{,}5$ mm². Usa la CEI 64-8 2007: Tab. 54F (543.1.2), 547.1.1, 547.1.2 e 543.1.3.`, ask: ['Sezione del PE della linea da 2,5 mm² e di una linea da 50 mm².', 'Sezione del conduttore equipotenziale principale.', 'Sezione minima di un equipotenziale supplementare tra la massa della linea da 2,5 mm² e un tubo metallico, posato senza protezione meccanica.'], space: 7,
    sol: [r`Tab. 54F: fase ≤ 16 mm² → PE uguale: $2{,}5$ mm²; fase 50 mm² (oltre 35) → metà: 25 mm².`, r`547.1.1: metà del PE maggiore $= 12{,}5$ → $16$ mm² (minimo 6, massimo 25 mm² in rame).`, r`547.1.2: almeno metà del PE ($1{,}25$ mm²), ma 543.1.3 per un conduttore non incluso in un cavo impone almeno $4$ mm² senza protezione meccanica.`], res: '2,5 e 25 mm²; 16 mm²; 4 mm²' });
  {
    const Z0 = 0.25, L = 35, rl = 1.5 * 0.018 * L * (1 / 2.5 + 1 / 2.5), Zs = Z0 + rl, Zmax = 230 / 200, Lmax = (Zmax - Z0) / (1.5 * 0.018 * 0.8);
    ex.push({ lv: 3, title: 'Anello di guasto in un sistema TN-S', text: r`In un laboratorio alimentato da cabina propria (TN-S) una linea con fase e PE da $2{,}5$ mm², lunga $35$ m, è protetta da un C20. L’impedenza a monte misurata al quadro è $0{,}25\ \Omega$. Per i conduttori caldi usa $1{,}5 \cdot 0{,}018\ \Omega\cdot\text{mm}^2/\text{m}$.`, ask: ['Impedenza dell’anello di guasto a fondo linea.', r`Verifica $Z_s I_a \le U_0$ con l’intervento magnetico certo a 10 $I_n$ (CEI 64-8 2007, 413.1.3.3).`, 'Lunghezza massima della linea che resta protetta.'], space: 8,
      sol: [r`$R_{f+PE} = 0{,}027 \cdot 35 \cdot (1/2{,}5 + 1/2{,}5) = ${t(rl, 3)}\ \Omega$; $Z_s = ${t(Zs, 3)}\ \Omega$`, r`$I_a = 200$ A: $Z_s I_a = ${t(Zs * 200, 0)}$ V $\le 230$ V ✔ (oppure $Z_s \le ${t(Zmax, 2)}\ \Omega$)`, r`$L_{max} = \dfrac{${t(Zmax, 2)} - 0{,}25}{0{,}027 \cdot 0{,}8} = ${t(Lmax, 1)}$ m`], res: `Z_s = ${n(Zs, 3)} Ω; verificata; L_max ≈ ${n(Lmax, 1)} m` });
  }
  CH.push({ n: 2, title: 'Impianti elettrici civili', intro: 'Potenze e correnti d’impiego, portata e posa dei cavi, caduta di tensione, comandi, terra, sistemi TT e TN.', ex });
}

// ===== Capitolo 3 =====
{
  const ex = [];
  ex.push({ lv: 1, title: 'Correnti convenzionali', text: r`Un magnetotermico CEI EN 60898-1 ha $I_n = 20$ A, curva C.`, ask: ['Corrente convenzionale di non intervento e di intervento.', 'Fascia di intervento magnetico istantaneo.', 'Cosa ti aspetti con 24 A per un’ora? E con 300 A?'], space: 5,
    sol: [r`$1{,}13 \cdot 20 = 22{,}6$ A (non interviene entro 1 h); $1{,}45 \cdot 20 = 29$ A (interviene entro 1 h)`, r`Curva C: tra $5 I_n = 100$ A e $10 I_n = 200$ A`, r`24 A: probabilmente non interviene (zona tra 1,13 e 1,45 In, tempo non garantito); 300 A: intervento magnetico in pochi millisecondi.`], res: '22,6 A e 29 A; 100–200 A' });
  {
    const Icc = 140, cands = [['B16', 80], ['C16', 160], ['B20', 100], ['C10', 100], ['D10', 200]];
    ex.push({ lv: 2, title: 'Scelta della curva', text: r`A fondo linea la corrente di cortocircuito minima è $140$ A. Si vuole l’intervento magnetico certo.`, ask: [`Quali tra ${cands.map(([a]) => a).join(', ')} lo garantiscono? Usa la soglia massima di ogni curva (B 5 In, C 10 In, D 20 In).`, 'Il carico ha spunti di 70 A all’accensione: quali dei dispositivi validi rischiano di intervenire? Che cosa proporresti?'], space: 5,
      sol: [...cands.map(([a, s]) => r`${a}: soglia massima $${s}$ A → ${s <= Icc ? 'garantito ✔' : 'non garantito ✘'}`), r`Gli spunti da 70 A superano la soglia minima di tutti i validi (B16 48 A, B20 60 A, C10 50 A): nessuno garantisce di non intervenire all’accensione. Conviene ridurre l’impedenza della linea (sezione maggiore) fino ad avere $I_{cc,min} > 160$ A e usare un C16, la cui soglia minima (80 A) supera lo spunto.`], res: 'B16, B20, C10 sì; C16 e D10 no' });
  }
  {
    const kva = [160, 250], ucc = 4, In = kva.map((s) => (s * 1000) / (SQ3 * 400)), Icc = In.map((i) => (i * 100) / ucc);
    ex.push({ lv: 2, title: 'Potere di interruzione', text: r`Un capannone ha una cabina con trasformatore da $160$ kVA, $u_{cc} = 4\%$, 400 V. Il proprietario valuta di sostituirlo con uno da $250$ kVA, sempre al 4%.`, ask: ['Corrente nominale e corrente di cortocircuito ai morsetti BT nei due casi (rete a monte di potenza infinita).', 'Il quadro generale ha interruttori da 6 kA e 10 kA: cosa cambia con il nuovo trasformatore (CEI 64-8 2007, 434.3.1)?'], space: 6,
      sol: [r`160 kVA: $I_n = ${t(In[0], 1)}$ A, $I_{cc} = ${t(Icc[0] / 1000, 2)}$ kA`, r`250 kVA: $I_n = ${t(In[1], 1)}$ A, $I_{cc} = ${t(Icc[1] / 1000, 2)}$ kA`, r`Con 160 kVA i 6 kA bastano vicino ai morsetti; con 250 kVA l’Icc supera 6 kA: servono interruttori da 10 kA o un back-up coordinato dal costruttore.`], res: `${n(Icc[0] / 1000, 2)} kA → ${n(Icc[1] / 1000, 2)} kA` });
  }
  {
    const k2s2 = (k, s) => k * k * s * s, a = k2s2(115, 1.5), tmax = (115 * 2.5 / 1200) ** 2;
    ex.push({ lv: 3, title: 'Energia passante e tenuta del cavo', text: r`Un magnetotermico lascia passare, all’Icc del quadro, un’energia specifica di $25\,000$ A²s (dato del costruttore). Usa $I^2 t \le K^2 S^2$ con $K = 115$ per il rame in PVC (CEI 64-8 2007, 434.3.2).`, ask: ['Il cavo da 1,5 mm² in PVC è protetto? E un 1 mm²?', 'Per quanto tempo un 2,5 mm² in PVC sopporta 1 200 A?'], space: 6,
      sol: [r`1,5 mm²: $K^2 S^2 = 115^2 \cdot 1{,}5^2 = ${t(a, 0)}$ A²s ≥ 25 000 ✔; 1 mm²: $${t(k2s2(115, 1), 0)}$ A²s ✘`, r`$t = (K S / I)^2 = (115 \cdot 2{,}5 / 1200)^2 = ${t(tmax, 4)}$ s ≈ $${t(tmax * 1000, 0)}$ ms`], res: `sì (${n(a, 0)} A²s); no; ${n(tmax * 1000, 0)} ms` });
  }
  {
    const Imin = (0.8 * 230 * 1.5) / (1.5 * 0.018 * 2 * 25);
    ex.push({ lv: 3, title: 'Cortocircuito minimo a fondo linea', text: r`Una linea luci in rame da $1{,}5$ mm² (fase e neutro uguali) è lunga $25$ m. Usa la formula del commento a 533.3 (CEI 64-8 2007): $I_{cc,min} = \dfrac{0{,}8\, U_0\, S}{1{,}5\, \rho\, (1+m)\, L}$ con $\rho = 0{,}018$.`, ask: ['Calcola $I_{cc,min}$.', 'Sono garantiti magneticamente B10, C10, C16 e D10?', 'Spiega i fattori 0,8 e 1,5.'], space: 7,
      sol: [r`$I_{cc,min} = \dfrac{0{,}8 \cdot 230 \cdot 1{,}5}{1{,}5 \cdot 0{,}018 \cdot 2 \cdot 25} = ${t(Imin, 1)}$ A`, r`B10 (50 A) ✔, C10 (100 A) ✔, C16 (160 A) ✔, D10 (200 A) ✔ ma con margine minimo.`, r`0,8: la tensione cala durante il cortocircuito; 1,5: aumento della resistenza dei conduttori riscaldati rispetto a 20 °C.`], res: `${n(Imin, 1)} A; tutti, D10 al limite` });
  }
  ex.push({ lv: 2, title: 'Prova di un differenziale', text: r`Con lo strumento si prova un differenziale da $30$ mA di tipo generale. A rampa interviene a $13$ mA; alla prova a $I_{\Delta n}$ in $35$ ms; a $5 I_{\Delta n}$ in $18$ ms.`, ask: ['L’intervento a rampa è accettabile? (Nota a 531.2.1.3: può intervenire sopra il 50% di IΔn.)', 'I tempi sono entro i limiti delle norme di prodotto (0,3 s a IΔn, 0,04 s a 5 IΔn)?', 'Che conseguenza pratica ha un intervento a 13 mA?'], space: 5,
    sol: [r`No: 13 mA è sotto il 50% di 30 mA (15 mA). Il dispositivo è troppo sensibile o difettoso.`, r`I tempi sono entro i limiti.`, r`Interventi intempestivi con le normali dispersioni degli apparecchi: va sostituito.`], res: 'rampa non accettabile; tempi ok' });
  {
    const k = 14, d = 1.2, tot = k * d;
    ex.push({ lv: 2, title: 'Dispersioni in un ufficio', text: r`Una linea prese alimenta $14$ postazioni, ciascuna con una dispersione permanente verso il PE di circa $1{,}2$ mA, sotto un differenziale da 30 mA.`, ask: ['Dispersione totale e frazione di IΔn.', 'È a rischio di interventi intempestivi (regola pratica: restare sotto un terzo di IΔn)? Proponi una soluzione conforme a 531.2.1.3.'], space: 5,
      sol: [r`$${k} \cdot 1{,}2 = ${t(tot, 1)}$ mA $= ${t((tot / 30) * 100, 0)}\%$ di $I_{\Delta n}$`, r`Sì (oltre 10 mA). Dividere su due linee con due differenziali da 30 mA: $${t(tot / 2, 1)}$ mA ciascuna.`], res: `${n(tot, 1)} mA (${n((tot / 30) * 100, 0)}%); dividere in due linee` });
  }
  ex.push({ lv: 2, title: 'Selettività tra differenziali', text: r`In una villetta (TT) c’è un differenziale generale da $100$ mA tipo S e sotto le linee con differenziali da $30$ mA tipo generale.`, ask: ['È soddisfatto il rapporto minimo del commento a 536.3 (CEI 64-8 2007)?', 'Resistenza di terra massima ammessa.', 'Se si sostituisse il generale con un 300 mA S, cosa cambierebbe per la terra?'], space: 5,
    sol: [r`Rapporto $100/30 = 3{,}33 \ge 3$ ✔`, r`$R_E \le 50/0{,}1 = 500\ \Omega$`, r`$R_E \le 50/0{,}3 = 167\ \Omega$: verifica più severa.`], res: '3,33 ✔; 500 Ω; 167 Ω' });
  {
    const In = 50, If = 1.6 * In, Iz = If / 1.45;
    ex.push({ lv: 3, title: 'Fusibile gG e portata', text: r`Una linea è protetta da fusibili gG da $50$ A, con corrente convenzionale di fusione $1{,}6\, I_n$ (dato del catalogo).`, ask: ['Corrente convenzionale di fusione.', r`Portata minima della conduttura per soddisfare $I_f \le 1{,}45\, I_z$ (433.2).`, 'Confronta con il caso di un magnetotermico da 50 A.'], space: 5,
      sol: [r`$I_f = 1{,}6 \cdot 50 = ${t(If, 0)}$ A`, r`$I_z \ge ${t(If, 0)}/1{,}45 = ${t(Iz, 1)}$ A`, r`Con il magnetotermico $I_f = 1{,}45 I_n$: basta $I_z \ge 50$ A.`], res: `${n(If, 0)} A; I_z ≥ ${n(Iz, 1)} A` });
  }
  {
    const Up = 1.2, L1 = 0.8, didt = 1.5, VL = L1 * didt, L2 = 0.3;
    ex.push({ lv: 2, title: 'Collegamenti dell’SPD', text: r`Un SPD tipo 2 ha livello di protezione $U_p = 1{,}2$ kV ed è collegato con $0{,}8$ m complessivi di conduttore (circa 1 µH/m). Durante una scarica la corrente cresce di $1{,}5$ kA/µs.`, ask: ['Tensione aggiunta dai collegamenti e tensione vista dagli apparecchi.', 'È sotto la tenuta della categoria II (2,5 kV, Tab. 44A)?', 'Rifai il calcolo con collegamenti di 0,3 m.'], space: 6,
      sol: [r`$V_L = L\, di/dt = 0{,}8 \cdot 10^{-6} \cdot 1{,}5 \cdot 10^{9} = ${t(VL * 1000, 0)}$ V; totale $${t(Up + VL, 1)}$ kV`, r`$${t(Up + VL, 1)} < 2{,}5$ kV, ma con margine minimo.`, r`0,3 m: $V_L = ${t(L2 * didt * 1000, 0)}$ V; totale $${t(Up + L2 * didt, 2)}$ kV`], res: `${n(Up + VL, 1)} kV; sì al limite; ${n(Up + L2 * didt, 2)} kV` });
  }
  {
    const P = 5500, c = 0.84, eta = 0.87, In = P / (SQ3 * 400 * c * eta);
    ex.push({ lv: 3, title: 'Protezione di un motore', text: r`Un motore trifase da $5{,}5$ kW (potenza resa), $400$ V, $\cos\varphi = 0{,}84$, $\eta = 0{,}87$, avviamento diretto con spunto pari a 7 volte la corrente nominale.`, ask: ['Corrente nominale.', 'Corrente di spunto.', 'Scegli un salvamotore (campi disponibili 6–10 A, 9–14 A, 13–18 A) e la regolazione; classe di intervento adatta a un avviamento normale.'], space: 6,
      sol: [r`$I_n = \dfrac{5500}{\sqrt{3} \cdot 400 \cdot 0{,}84 \cdot 0{,}87} = ${t(In, 2)}$ A`, r`$I_{sp} = 7 \cdot ${t(In, 2)} = ${t(7 * In, 0)}$ A`, r`Campo 9–14 A, regolato a $${t(In, 1)}$ A, classe 10.`], res: `${n(In, 2)} A; ${n(7 * In, 0)} A; 9–14 A regolato a ${n(In, 1)} A` });
  }
  CH.push({ n: 3, title: 'Protezioni elettriche', intro: 'Magnetotermici, curve, potere di interruzione, tenuta al cortocircuito, differenziali, selettività, fusibili, SPD e motori.', ex });
}

// ---------- impaginazione ----------
const md = (s) =>
  s
    .replace(/\$([^$]+)\$/g, (_, tex) => katex.renderToString(tex, { throwOnError: true, strict: 'ignore' }))
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const dots = (lv) => '●'.repeat(lv) + '○'.repeat(3 - lv);
const LV = ['', 'base', 'intermedio', 'avanzato'];

let body = '';
body += md(`<section class="cover">
  <div class="kicker">Electro Academy</div>
  <h1>Eserciziario di elettrotecnica e impianti</h1>
  <p class="sub">Problemi da svolgere su carta, con soluzioni commentate<br>Moduli 1–3: elettrotecnica fondamentale, impianti civili, protezioni</p>
  <div class="howto">
    <h2>Come usarlo</h2>
    <ul>
      <li>Ogni esercizio ha un livello: ${dots(1)} base, ${dots(2)} intermedio, ${dots(3)} avanzato.</li>
      <li>Svolgi i calcoli nello spazio quadrettato: scrivi sempre formula, sostituzione con le unità e risultato.</li>
      <li>Controlla i risultati in fondo al libro; le soluzioni complete mostrano i passaggi. Una differenza nell’ultima cifra dovuta agli arrotondamenti è normale.</li>
      <li>I riferimenti alla CEI 64-8 sono alla 6ª edizione (2007), letta sul testo: è un’edizione di studio, la vigente è la IX. Prima di un progetto reale verifica sempre la norma in vigore e i cataloghi.</li>
    </ul>
    <h2>Dati da usare se non indicato diversamente</h2>
    <ul>
      <li>Rete 230/400 V, 50 Hz; $\\rho_{Cu,20} = 0{,}0172\\ \\Omega\\cdot\\text{mm}^2/\\text{m}$, $\\alpha = 0{,}00393$ 1/°C, $\\rho_{Cu,70} \\approx 0{,}0206\\ \\Omega\\cdot\\text{mm}^2/\\text{m}$.</li>
      <li>Portate: valori di riferimento IEC 60364-5-52 (da verificare su CEI-UNEL 35024/1 o sul catalogo del cavo).</li>
    </ul>
  </div>
</section>`);

for (const ch of CH) {
  body += `<section class="chapter"><div class="chnum">Capitolo ${ch.n}</div><h1>${ch.title}</h1><p class="chintro">${ch.intro}</p>`;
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
  body += `<h2>Capitolo ${ch.n} · ${ch.title}</h2>`;
  for (const e of ch.ex) body += `<div class="sol"><div class="solh"><b>${e.id}</b> ${e.title}</div><ol type="a">${e.sol.map((s) => `<li>${md(s)}</li>`).join('')}</ol></div>`;
}
body += `</section>`;

body += `<section class="chapter form"><div class="chnum">Appendice</div><h1>Formulario</h1><div class="cols">${[
  ['Ohm e potenza', [r`V = R I`, r`P = V I = R I^2 = V^2/R`, r`E = P\,t`]],
  ['Conduttori', [r`R = \rho L / S`, r`R_T = R_{20}[1 + \alpha(T-20)]`]],
  ['Reti', [r`R_{serie} = \sum R_k`, r`1/R_{par} = \sum 1/R_k`, r`\sum I_{nodo} = 0,\ \ \sum V_{maglia} = 0`]],
  ['Alternata', [r`V_p = \sqrt{2}\, V`, r`X_L = \omega L,\ X_C = 1/(\omega C)`, r`Z = \sqrt{R^2 + X^2}`]],
  ['Potenze', [r`P = V I \cos\varphi`, r`Q = V I \sin\varphi`, r`S = V I = \sqrt{P^2+Q^2}`, r`Q_c = P(\tan\varphi_1 - \tan\varphi_2)`]],
  ['Trifase', [r`V_c = \sqrt{3}\, V_f`, r`P = \sqrt{3}\, V_c I \cos\varphi`, r`I_N = \sqrt{I_1^2+I_2^2+I_3^2-I_1I_2-I_2I_3-I_3I_1}`]],
  ['Linee', [r`I_z = I_0 k_1 k_2`, r`\Delta V_{1f} = 2 L I (R'\cos\varphi + X'\sin\varphi)`, r`\Delta V_{3f} = \sqrt{3} L I (R'\cos\varphi + X'\sin\varphi)`]],
  ['Protezioni (CEI 64-8 2007)', [r`I_b \le I_n \le I_z,\ I_f \le 1{,}45 I_z`, r`I^2 t \le K^2 S^2`, r`R_E I_{\Delta n} \le 50\ \text{V (TT)}`, r`Z_s I_a \le U_0\ \text{(TN)}`]],
].map(([h, fs]) => `<div class="fbox"><h3>${h}</h3>${fs.map((f) => `<div class="f">${katex.renderToString(f, { displayMode: true, strict: 'ignore' })}</div>`).join('')}</div>`).join('')}</div></section>`;

const katexCss = pathToFileURL(resolve('node_modules/katex/dist/katex.min.css')).href;
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Eserciziario di elettrotecnica e impianti</title>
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

writeFileSync(join(OUT, 'eserciziario.html'), html);
console.log('esercizi:', CH.reduce((a, c) => a + c.ex.length, 0), '→', join(OUT, 'eserciziario.html'));
