import { ampacity, INSTALL_METHODS, type InstallMethod } from '../../rules/ampacity';
import type { WireSection } from '../../model/types';
import type { SkillId } from './curriculum';

/**
 * Calcolatori elettrici: ogni calcolo restituisce il procedimento (formule LaTeX con i numeri), i risultati,
 * le ipotesi e le verifiche che mancano. Sono calcoli di studio, non progetti esecutivi.
 */

export interface CalcInput {
  key: string;
  label: string;
  unit?: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  options?: { value: number; label: string }[];
}

export interface CalcResult {
  label: string;
  value: number;
  unit: string;
  digits?: number;
}

export interface CalcOutput {
  steps: string[];
  results: CalcResult[];
  assumptions: string[];
  missing: string[];
  warnings?: string[];
}

export interface CalcDef {
  id: string;
  title: string;
  skill: SkillId;
  description: string;
  inputs: CalcInput[];
  compute: (v: Record<string, number>) => CalcOutput;
}

/** Numero formattato per LaTeX: virgola decimale {,} e spazio fine per le migliaia. */
const n = (x: number, d = 2) => x.toLocaleString('it-IT', { maximumFractionDigits: d, minimumFractionDigits: 0 }).replace(/,/g, '{,}').replace(/\./g, '\\,');
const RHO20 = { 1: 0.0172, 2: 0.0282 } as Record<number, number>;
const ALPHA = { 1: 0.00393, 2: 0.00403 } as Record<number, number>;
const X_PER_M = 0.08e-3;
const SECTIONS: WireSection[] = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240];
const MAT = [
  { value: 1, label: 'Rame' },
  { value: 2, label: 'Alluminio' },
];
const PHASES = [
  { value: 1, label: 'Monofase 230 V' },
  { value: 3, label: 'Trifase 400 V' },
];

export const CALCULATORS: CalcDef[] = [
  {
    id: 'ohm',
    title: 'Legge di Ohm',
    skill: 'elettrotecnica',
    description: 'Dati due valori tra tensione, corrente e resistenza ricava il terzo e la potenza.',
    inputs: [
      { key: 'mode', label: 'Conosco', value: 1, options: [{ value: 1, label: 'V e R' }, { value: 2, label: 'V e I' }, { value: 3, label: 'R e I' }] },
      { key: 'v', label: 'Tensione V', unit: 'V', value: 230, min: 0 },
      { key: 'r', label: 'Resistenza R', unit: 'Ω', value: 23, min: 0.0001 },
      { key: 'i', label: 'Corrente I', unit: 'A', value: 10, min: 0 },
    ],
    compute: ({ mode, v, r, i }) => {
      let V = v!, R = r!, I = i!;
      const steps: string[] = [];
      if (mode === 1) {
        I = V / R;
        steps.push(`I = \\dfrac{V}{R} = \\dfrac{${n(V)}}{${n(R)}} = ${n(I, 3)}\\ \\text{A}`);
      } else if (mode === 2) {
        R = V / I;
        steps.push(`R = \\dfrac{V}{I} = \\dfrac{${n(V)}}{${n(I)}} = ${n(R, 3)}\\ \\Omega`);
      } else {
        V = R * I;
        steps.push(`V = R \\cdot I = ${n(R)} \\cdot ${n(I)} = ${n(V, 2)}\\ \\text{V}`);
      }
      const P = V * I;
      steps.push(`P = V \\cdot I = ${n(V)} \\cdot ${n(I, 3)} = ${n(P, 1)}\\ \\text{W}`);
      return { steps, results: [{ label: 'Tensione', value: V, unit: 'V' }, { label: 'Corrente', value: I, unit: 'A', digits: 3 }, { label: 'Resistenza', value: R, unit: 'Ω', digits: 3 }, { label: 'Potenza', value: P, unit: 'W', digits: 1 }], assumptions: ['Componente ohmico a temperatura costante (resistenza indipendente da V e I).', 'Corrente continua o carico resistivo in alternata (cos φ = 1).'], missing: [] };
    },
  },
  {
    id: 'potenza',
    title: 'Potenza monofase e trifase',
    skill: 'elettrotecnica',
    description: 'Potenza attiva, reattiva e apparente da tensione, corrente e fattore di potenza.',
    inputs: [
      { key: 'ph', label: 'Sistema', value: 1, options: PHASES },
      { key: 'i', label: 'Corrente di linea I', unit: 'A', value: 10, min: 0 },
      { key: 'cos', label: 'cos φ', value: 0.9, min: 0.05, max: 1, step: 0.01 },
    ],
    compute: ({ ph, i, cos }) => {
      const tri = ph === 3;
      const V = tri ? 400 : 230;
      const k = tri ? Math.sqrt(3) : 1;
      const S = k * V * i!;
      const P = S * cos!;
      const Q = S * Math.sqrt(1 - cos! * cos!);
      const kTex = tri ? '\\sqrt{3}\\cdot ' : '';
      return {
        steps: [`S = ${kTex}V I = ${kTex}${V} \\cdot ${n(i!)} = ${n(S, 0)}\\ \\text{VA}`, `P = S \\cos\\varphi = ${n(S, 0)} \\cdot ${n(cos!)} = ${n(P, 0)}\\ \\text{W}`, `Q = S \\sin\\varphi = ${n(S, 0)} \\cdot ${n(Math.sqrt(1 - cos! * cos!), 3)} = ${n(Q, 0)}\\ \\text{var}`],
        results: [{ label: 'Potenza attiva P', value: P, unit: 'W', digits: 0 }, { label: 'Potenza reattiva Q', value: Q, unit: 'var', digits: 0 }, { label: 'Potenza apparente S', value: S, unit: 'VA', digits: 0 }],
        assumptions: [tri ? 'Carico trifase equilibrato, tensione concatenata 400 V.' : 'Tensione 230 V.', 'Grandezze sinusoidali (senza armoniche).'],
        missing: [],
      };
    },
  },
  {
    id: 'resistenza-cavo',
    title: 'Resistenza dei cavi',
    skill: 'civili',
    description: 'Resistenza di un conduttore e dell\'anello andata-ritorno alla temperatura di lavoro.',
    inputs: [
      { key: 'mat', label: 'Materiale', value: 1, options: MAT },
      { key: 'l', label: 'Lunghezza della linea L', unit: 'm', value: 30, min: 0.1 },
      { key: 's', label: 'Sezione S', unit: 'mm²', value: 2.5, min: 0.5 },
      { key: 't', label: 'Temperatura del conduttore', unit: '°C', value: 70, min: -20, max: 160 },
    ],
    compute: ({ mat, l, s, t }) => {
      const rho = RHO20[mat!]!;
      const a = ALPHA[mat!]!;
      const r20 = (rho * l!) / s!;
      const rt = r20 * (1 + a * (t! - 20));
      return {
        steps: [`R_{20} = \\rho \\dfrac{L}{S} = ${n(rho, 4)} \\cdot \\dfrac{${n(l!)}}{${n(s!)}} = ${n(r20, 4)}\\ \\Omega`, `R_{${n(t!, 0)}} = R_{20}[1 + \\alpha(T - 20)] = ${n(r20, 4)} \\cdot [1 + ${n(a, 5)} \\cdot ${n(t! - 20, 0)}] = ${n(rt, 4)}\\ \\Omega`, `R_{anello} = 2 R_{${n(t!, 0)}} = ${n(2 * rt, 4)}\\ \\Omega`],
        results: [{ label: 'Un conduttore', value: rt, unit: 'Ω', digits: 4 }, { label: 'Anello fase + neutro', value: 2 * rt, unit: 'Ω', digits: 4 }],
        assumptions: [`Resistività a 20 °C ${n(rho, 4)} Ω·mm²/m; coefficiente di temperatura ${n(a, 5)} 1/°C.`, 'Reattanza trascurata (rilevante per sezioni grandi).'],
        missing: ['Resistenza dei morsetti e delle giunzioni.'],
      };
    },
  },
  {
    id: 'caduta',
    title: 'Caduta di tensione',
    skill: 'civili',
    description: 'Caduta di tensione di una linea monofase o trifase con resistenza e reattanza.',
    inputs: [
      { key: 'ph', label: 'Sistema', value: 1, options: PHASES },
      { key: 'mat', label: 'Materiale', value: 1, options: MAT },
      { key: 'l', label: 'Lunghezza L', unit: 'm', value: 40, min: 0.1 },
      { key: 's', label: 'Sezione S', unit: 'mm²', value: 2.5, min: 0.5 },
      { key: 'i', label: 'Corrente d\'impiego I', unit: 'A', value: 16, min: 0 },
      { key: 'cos', label: 'cos φ', value: 0.9, min: 0.05, max: 1, step: 0.01 },
    ],
    compute: ({ ph, mat, l, s, i, cos }) => {
      const tri = ph === 3;
      const r = (RHO20[mat!]! * (1 + ALPHA[mat!]! * 50)) / s!;
      const sin = Math.sqrt(1 - cos! * cos!);
      const k = tri ? Math.sqrt(3) : 2;
      const V = tri ? 400 : 230;
      const dv = k * l! * i! * (r * cos! + X_PER_M * sin);
      const pct = (dv / V) * 100;
      return {
        steps: [`R' = \\dfrac{\\rho_{70}}{S} = ${n(r, 5)}\\ \\Omega/\\text{m}, \\quad X' = 0{,}08\\ \\text{m}\\Omega/\\text{m}`, `\\Delta V = ${tri ? '\\sqrt{3}' : '2'}\\, L I (R'\\cos\\varphi + X'\\sin\\varphi) = ${n(dv, 2)}\\ \\text{V}`, `\\Delta V\\% = \\dfrac{${n(dv, 2)}}{${V}} \\cdot 100 = ${n(pct, 2)}\\%`],
        results: [{ label: 'Caduta di tensione', value: dv, unit: 'V', digits: 2 }, { label: 'Caduta percentuale', value: pct, unit: '%', digits: 2 }],
        assumptions: ['Conduttore a 70 °C (temperatura massima del PVC in servizio).', 'Reattanza 0,08 mΩ/m, tipica dei cavi in BT.', tri ? 'Carico trifase equilibrato.' : 'Fase e neutro della stessa sezione.'],
        missing: ['Caduta a monte (dal punto di consegna al quadro): si somma.', 'Confronto con il limite di progetto (la CEI 64-8:2007 raccomanda il 4% in mancanza di indicazioni).'],
        warnings: pct > 4 ? ['Oltre il 4%: valuta una sezione maggiore.'] : undefined,
      };
    },
  },
  {
    id: 'joule',
    title: 'Perdite per effetto Joule',
    skill: 'elettrotecnica',
    description: 'Potenza ed energia persa in una resistenza (cavo, contatto) percorsa da corrente.',
    inputs: [
      { key: 'r', label: 'Resistenza R', unit: 'Ω', value: 0.4, min: 0 },
      { key: 'i', label: 'Corrente I', unit: 'A', value: 16, min: 0 },
      { key: 'h', label: 'Ore di funzionamento all\'anno', unit: 'h', value: 2000, min: 0 },
    ],
    compute: ({ r, i, h }) => {
      const P = r! * i! * i!;
      const E = (P * h!) / 1000;
      return {
        steps: [`P = R I^2 = ${n(r!, 4)} \\cdot ${n(i!)}^2 = ${n(P, 1)}\\ \\text{W}`, `E = P \\cdot t = ${n(P, 1)} \\cdot ${n(h!, 0)} = ${n(E, 1)}\\ \\text{kWh/anno}`],
        results: [{ label: 'Potenza persa', value: P, unit: 'W', digits: 1 }, { label: 'Energia persa', value: E, unit: 'kWh/anno', digits: 1 }],
        assumptions: ['Corrente costante per tutte le ore indicate.', 'Resistenza costante (in realtà cresce con la temperatura).'],
        missing: [],
      };
    },
  },
  {
    id: 'icc-trafo',
    title: 'Corrente di cortocircuito presunta (cabina MT/BT)',
    skill: 'cabine',
    description: 'Icc trifase ai morsetti BT del trasformatore e a fondo linea, con rete MT e trasformatore.',
    inputs: [
      { key: 'kva', label: 'Potenza del trasformatore', unit: 'kVA', value: 400, min: 10 },
      { key: 'uk', label: 'Tensione di cortocircuito ucc', unit: '%', value: 4, min: 1, max: 15, step: 0.5 },
      { key: 'scc', label: 'Potenza di cortocircuito della rete MT', unit: 'MVA', value: 500, min: 10 },
      { key: 'l', label: 'Lunghezza della linea BT (0 = ai morsetti)', unit: 'm', value: 0, min: 0 },
      { key: 's', label: 'Sezione della linea (rame)', unit: 'mm²', value: 95, min: 1.5 },
    ],
    compute: ({ kva, uk, scc, l, s }) => {
      const U = 400;
      const zq = (1.1 * U * U) / (scc! * 1e6);
      const zt = ((uk! / 100) * U * U) / (kva! * 1000);
      const rl = l! ? (0.0172 * l!) / s! : 0;
      const xl = l! ? X_PER_M * l! : 0;
      const z = Math.hypot(rl, zq + zt + xl);
      const icc = (1.1 * U) / (Math.sqrt(3) * z);
      const icc0 = (1.1 * U) / (Math.sqrt(3) * (zq + zt));
      return {
        steps: [`Z_Q = \\dfrac{c\\,U^2}{S_{cc}} = \\dfrac{1{,}1 \\cdot ${U}^2}{${n(scc!, 0)}\\cdot 10^6} = ${n(zq * 1000, 3)}\\ \\text{m}\\Omega`, `Z_T = \\dfrac{u_{cc}}{100}\\dfrac{U^2}{S_n} = ${n(zt * 1000, 3)}\\ \\text{m}\\Omega`, ...(l! ? [`R_L = \\rho \\dfrac{L}{S} = ${n(rl * 1000, 2)}\\ \\text{m}\\Omega,\\ X_L = ${n(xl * 1000, 2)}\\ \\text{m}\\Omega`] : []), `I_{cc} = \\dfrac{c\\,U}{\\sqrt{3}\\,|Z|} = ${n(icc / 1000, 2)}\\ \\text{kA}`],
        results: [{ label: 'Icc ai morsetti BT', value: icc0 / 1000, unit: 'kA', digits: 2 }, ...(l! ? [{ label: 'Icc a fondo linea', value: icc / 1000, unit: 'kA', digits: 2 }] : [])],
        assumptions: ['Metodo semplificato IEC 60909: fattore di tensione c = 1,1; impedenze della rete e del trasformatore considerate reattive.', 'Linea in rame a 20 °C (valore massimo della corrente).'],
        missing: ['Parte resistiva del trasformatore (perdite nel rame): riduce leggermente l\'Icc.', 'Contributo dei motori al cortocircuito.', 'Dati reali del distributore (Scc) e della targa del trasformatore.'],
      };
    },
  },
  {
    id: 'in-trafo',
    title: 'Corrente nominale dei trasformatori',
    skill: 'cabine',
    description: 'Correnti nominali primaria e secondaria di un trasformatore trifase.',
    inputs: [
      { key: 'kva', label: 'Potenza nominale', unit: 'kVA', value: 400, min: 1 },
      { key: 'v1', label: 'Tensione primaria', unit: 'V', value: 15000, min: 1 },
      { key: 'v2', label: 'Tensione secondaria', unit: 'V', value: 400, min: 1 },
    ],
    compute: ({ kva, v1, v2 }) => {
      const i1 = (kva! * 1000) / (Math.sqrt(3) * v1!);
      const i2 = (kva! * 1000) / (Math.sqrt(3) * v2!);
      return {
        steps: [`I_1 = \\dfrac{S_n}{\\sqrt{3}\\,V_1} = \\dfrac{${n(kva! * 1000, 0)}}{\\sqrt{3}\\cdot ${n(v1!, 0)}} = ${n(i1, 2)}\\ \\text{A}`, `I_2 = \\dfrac{S_n}{\\sqrt{3}\\,V_2} = ${n(i2, 1)}\\ \\text{A}`],
        results: [{ label: 'Corrente primaria', value: i1, unit: 'A', digits: 2 }, { label: 'Corrente secondaria', value: i2, unit: 'A', digits: 1 }],
        assumptions: ['Trasformatore trifase; tensioni concatenate.'],
        missing: [],
      };
    },
  },
  {
    id: 'motore',
    title: 'Corrente dei motori',
    skill: 'industriali',
    description: 'Corrente nominale e di spunto di un motore dalla potenza resa all\'albero.',
    inputs: [
      { key: 'ph', label: 'Sistema', value: 3, options: PHASES },
      { key: 'p', label: 'Potenza resa Pn', unit: 'kW', value: 7.5, min: 0.05 },
      { key: 'eta', label: 'Rendimento η', unit: '%', value: 90, min: 30, max: 99 },
      { key: 'cos', label: 'cos φ', value: 0.85, min: 0.3, max: 1, step: 0.01 },
      { key: 'k', label: 'Rapporto di spunto Ia/In', value: 7, min: 1, max: 12, step: 0.5 },
    ],
    compute: ({ ph, p, eta, cos, k }) => {
      const tri = ph === 3;
      const V = tri ? 400 : 230;
      const pin = (p! * 1000) / (eta! / 100);
      const I = pin / ((tri ? Math.sqrt(3) : 1) * V * cos!);
      return {
        steps: [`P_{ass} = \\dfrac{P_n}{\\eta} = \\dfrac{${n(p! * 1000, 0)}}{${n(eta! / 100, 2)}} = ${n(pin, 0)}\\ \\text{W}`, `I_n = \\dfrac{P_{ass}}{${tri ? '\\sqrt{3}\\,' : ''}V\\cos\\varphi} = ${n(I, 2)}\\ \\text{A}`, `I_a = ${n(k!, 1)} \\cdot I_n = ${n(I * k!, 1)}\\ \\text{A}`],
        results: [{ label: 'Potenza assorbita', value: pin / 1000, unit: 'kW', digits: 2 }, { label: 'Corrente nominale', value: I, unit: 'A', digits: 2 }, { label: 'Corrente di spunto (diretto)', value: I * k!, unit: 'A', digits: 1 }],
        assumptions: ['Funzionamento a pieno carico con i dati di targa.', 'Spunto con avviamento diretto; stella-triangolo circa un terzo.'],
        missing: ['La corrente di targa del costruttore prevale sul calcolo.'],
      };
    },
  },
  {
    id: 'rifasamento',
    title: 'Rifasamento',
    skill: 'elettrotecnica',
    description: 'Potenza dei condensatori per portare il fattore di potenza al valore voluto.',
    inputs: [
      { key: 'p', label: 'Potenza attiva P', unit: 'kW', value: 50, min: 0.1 },
      { key: 'c1', label: 'cos φ attuale', value: 0.75, min: 0.3, max: 0.99, step: 0.01 },
      { key: 'c2', label: 'cos φ desiderato', value: 0.95, min: 0.5, max: 1, step: 0.01 },
    ],
    compute: ({ p, c1, c2 }) => {
      const t1 = Math.tan(Math.acos(c1!));
      const t2 = Math.tan(Math.acos(c2!));
      const qc = p! * (t1 - t2);
      const i1 = (p! * 1000) / (Math.sqrt(3) * 400 * c1!);
      const i2 = (p! * 1000) / (Math.sqrt(3) * 400 * c2!);
      return {
        steps: [`\\tan\\varphi_1 = ${n(t1, 3)}, \\quad \\tan\\varphi_2 = ${n(t2, 3)}`, `Q_c = P(\\tan\\varphi_1 - \\tan\\varphi_2) = ${n(p!)} \\cdot ${n(t1 - t2, 3)} = ${n(qc, 2)}\\ \\text{kvar}`, `I_1 = ${n(i1, 1)}\\ \\text{A} \\rightarrow I_2 = ${n(i2, 1)}\\ \\text{A}\\ \\text{(trifase 400 V)}`],
        results: [{ label: 'Potenza dei condensatori', value: qc, unit: 'kvar', digits: 2 }, { label: 'Corrente prima', value: i1, unit: 'A', digits: 1 }, { label: 'Corrente dopo', value: i2, unit: 'A', digits: 1 }],
        assumptions: ['Potenza attiva costante; carico trifase a 400 V per le correnti.'],
        missing: ['Presenza di armoniche (possono richiedere condensatori con reattanze di blocco).', 'Carico variabile: batteria automatica a gradini.'],
        warnings: c2! <= c1! ? ['Il cos φ desiderato deve essere maggiore di quello attuale.'] : undefined,
      };
    },
  },
  {
    id: 'ta-tv',
    title: 'Rapporto di trasformazione TA e TV',
    skill: 'cabine',
    description: 'Dal valore letto al secondario ricava il valore primario, e controlla la prestazione del TA.',
    inputs: [
      { key: 'kind', label: 'Trasformatore', value: 1, options: [{ value: 1, label: 'TA (corrente)' }, { value: 2, label: 'TV (tensione)' }] },
      { key: 'p', label: 'Valore nominale primario', value: 200, min: 0.001 },
      { key: 's', label: 'Valore nominale secondario', value: 5, min: 0.001 },
      { key: 'm', label: 'Valore letto al secondario', value: 3.2, min: 0 },
      { key: 'va', label: 'Prestazione nominale (VA)', value: 5, min: 0 },
      { key: 'load', label: 'Carico al secondario (VA, strumenti + cavi)', value: 3, min: 0 },
    ],
    compute: ({ kind, p, s, m, va, load }) => {
      const k = p! / s!;
      const prim = m! * k;
      const unit = kind === 1 ? 'A' : 'V';
      return {
        steps: [`K = \\dfrac{${n(p!)}}{${n(s!)}} = ${n(k, 2)}`, `X_1 = K \\cdot X_2 = ${n(k, 2)} \\cdot ${n(m!)} = ${n(prim, 2)}\\ \\text{${unit}}`],
        results: [{ label: 'Rapporto K', value: k, unit: '', digits: 2 }, { label: 'Valore primario', value: prim, unit, digits: 2 }],
        assumptions: ['Errori di rapporto e d\'angolo trascurati (dipendono dalla classe di precisione).'],
        missing: ['Classe di precisione e fattore di sicurezza dello strumento.'],
        warnings: [...(load! > va! ? ['Il carico al secondario supera la prestazione: la precisione non è garantita.'] : []), ...(kind === 1 ? ['TA: il secondario non va mai lasciato aperto in servizio.'] : ['TV: il secondario non va mai cortocircuitato.'])],
      };
    },
  },
  {
    id: 'energia',
    title: 'Consumo energetico',
    skill: 'elettrotecnica',
    description: 'Energia e costo di un apparecchio, con il prezzo che inserisci tu.',
    inputs: [
      { key: 'p', label: 'Potenza media assorbita', unit: 'W', value: 1500, min: 0 },
      { key: 'h', label: 'Ore al giorno', unit: 'h', value: 2, min: 0, max: 24 },
      { key: 'd', label: 'Giorni', value: 365, min: 0 },
      { key: 'price', label: 'Prezzo dell\'energia (€/kWh, dalla tua bolletta)', value: 0, min: 0, step: 0.01 },
    ],
    compute: ({ p, h, d, price }) => {
      const e = (p! * h! * d!) / 1000;
      return {
        steps: [`E = P \\cdot t = ${n(p!, 0)} \\cdot ${n(h!)} \\cdot ${n(d!, 0)} = ${n(e * 1000, 0)}\\ \\text{Wh} = ${n(e, 1)}\\ \\text{kWh}`, ...(price! > 0 ? [`\\text{Costo} = ${n(e, 1)} \\cdot ${n(price!, 3)} = ${n(e * price!, 2)}\\ \\text{€}`] : [])],
        results: [{ label: 'Energia', value: e, unit: 'kWh', digits: 1 }, ...(price! > 0 ? [{ label: 'Costo della sola energia', value: e * price!, unit: '€', digits: 2 }] : [])],
        assumptions: ['Potenza media costante nelle ore indicate.'],
        missing: price! > 0 ? ['Quote fisse, oneri e imposte della bolletta non inclusi.'] : ['Inserisci il prezzo al kWh della tua bolletta per stimare il costo.'],
      };
    },
  },
  {
    id: 'batterie',
    title: 'Autonomia delle batterie',
    skill: 'civili',
    description: 'Durata di un carico alimentato da batterie, con profondità di scarica e rendimento.',
    inputs: [
      { key: 'ah', label: 'Capacità', unit: 'Ah', value: 100, min: 0.1 },
      { key: 'v', label: 'Tensione della batteria', unit: 'V', value: 12, min: 1 },
      { key: 'dod', label: 'Profondità di scarica ammessa', unit: '%', value: 50, min: 5, max: 100 },
      { key: 'eta', label: 'Rendimento di conversione (inverter)', unit: '%', value: 90, min: 30, max: 100 },
      { key: 'load', label: 'Potenza del carico', unit: 'W', value: 200, min: 0.1 },
    ],
    compute: ({ ah, v, dod, eta, load }) => {
      const e = ah! * v! * (dod! / 100) * (eta! / 100);
      const t = e / load!;
      return {
        steps: [`E_{utile} = C \\cdot V \\cdot DoD \\cdot \\eta = ${n(ah!)} \\cdot ${n(v!)} \\cdot ${n(dod! / 100)} \\cdot ${n(eta! / 100)} = ${n(e, 0)}\\ \\text{Wh}`, `t = \\dfrac{E_{utile}}{P} = \\dfrac{${n(e, 0)}}{${n(load!, 0)}} = ${n(t, 2)}\\ \\text{h}`],
        results: [{ label: 'Energia utile', value: e, unit: 'Wh', digits: 0 }, { label: 'Autonomia', value: t, unit: 'h', digits: 2 }],
        assumptions: ['Capacità nominale disponibile alla corrente di scarica effettiva.', 'Temperatura ambiente normale.'],
        missing: ['Riduzione di capacità con scariche rapide (effetto Peukert, batterie al piombo) e a bassa temperatura.', 'Invecchiamento delle batterie.'],
      };
    },
  },
  {
    id: 'cavo',
    title: 'Dimensionamento preliminare dei cavi',
    skill: 'civili',
    description: 'Sezione minima che rispetta portata (con i fattori di correzione) e caduta di tensione.',
    inputs: [
      { key: 'ph', label: 'Sistema', value: 1, options: PHASES },
      { key: 'ib', label: 'Corrente d\'impiego Ib', unit: 'A', value: 20, min: 0.1 },
      { key: 'inA', label: 'Corrente nominale della protezione In', unit: 'A', value: 25, min: 1 },
      { key: 'l', label: 'Lunghezza', unit: 'm', value: 30, min: 0.1 },
      { key: 'method', label: 'Posa', value: 3, options: INSTALL_METHODS.map((m, i) => ({ value: i + 1, label: m.label })) },
      { key: 'ins', label: 'Isolante', value: 1, options: [{ value: 1, label: 'PVC (70 °C)' }, { value: 2, label: 'EPR/XLPE (90 °C)' }] },
      { key: 'amb', label: 'Temperatura ambiente', unit: '°C', value: 30, min: 10, max: 60, step: 5 },
      { key: 'grp', label: 'Circuiti raggruppati', value: 1, min: 1, max: 20 },
      { key: 'cos', label: 'cos φ', value: 0.9, min: 0.3, max: 1, step: 0.01 },
      { key: 'dmax', label: 'Caduta massima ammessa', unit: '%', value: 4, min: 0.5, max: 10, step: 0.5 },
    ],
    compute: ({ ph, ib, inA, l, method, ins, amb, grp, cos, dmax }) => {
      const tri = ph === 3;
      const m = INSTALL_METHODS[method! - 1]!.id as InstallMethod;
      const insul = ins === 2 ? 'EPR' : 'PVC';
      const sin = Math.sqrt(1 - cos! * cos!);
      const steps: string[] = [`I_B = ${n(ib!)}\\ \\text{A} \\le I_n = ${n(inA!)}\\ \\text{A}`];
      const warnings: string[] = [];
      if (ib! > inA!) warnings.push('Ib supera In: la protezione è troppo piccola per il carico.');
      let chosen: WireSection | null = null;
      for (const s of SECTIONS) {
        const a = ampacity(s, m, insul, amb!, grp!, tri ? 3 : 2);
        if (!a) continue;
        const dv = ((tri ? Math.sqrt(3) : 2) * l! * ib! * ((0.0214 / s) * cos! + X_PER_M * sin)) / (tri ? 400 : 230) * 100;
        if (a.iz >= inA! && dv <= dmax!) {
          chosen = s;
          steps.push(`S = ${n(s)}\\ \\text{mm}^2: I_z = I_0 k_1 k_2 = ${n(a.i0)} \\cdot ${n(a.k1)} \\cdot ${n(a.k2)} = ${n(a.iz, 1)}\\ \\text{A} \\ge I_n`);
          steps.push(`\\Delta V\\% = ${n(dv, 2)}\\% \\le ${n(dmax!)}\\%`);
          return {
            steps,
            results: [{ label: 'Sezione minima', value: s, unit: 'mm²', digits: 1 }, { label: 'Portata Iz', value: a.iz, unit: 'A', digits: 1 }, { label: 'Caduta di tensione', value: dv, unit: '%', digits: 2 }],
            assumptions: ['Portate di riferimento IEC 60364-5-52 All. B (rame), da verificare su CEI-UNEL 35024/1 o sul catalogo.', 'Caduta con rame a 70 °C e reattanza 0,08 mΩ/m.'],
            missing: ['Verifica al cortocircuito ($I^2t \\le K^2S^2$) e potere di interruzione.', 'Protezione contro i contatti indiretti (anello di guasto o differenziale).', 'Caduta di tensione a monte.'],
            warnings: warnings.length ? warnings : undefined,
          };
        }
      }
      void chosen;
      return { steps: [...steps, '\\text{Nessuna sezione fino a 240 mm}^2\\text{ soddisfa portata e caduta}'], results: [], assumptions: [], missing: ['Valuta più cavi in parallelo, un\'altra posa o una linea più corta.'], warnings };
    },
  },
];
