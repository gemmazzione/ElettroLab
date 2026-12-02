import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { MAGNETIC_BAND, MAGNETIC_TRIP_S, residualTripTime, residualZone, thermalTripTime } from '../../protection/curves';
import type { TripCurve } from '../../model/types';
import { Rich, Tex } from './Rich';

/**
 * Simulatori interattivi di Electro Academy: modelli semplici e dichiarati, aggiornati in tempo reale.
 * Per i circuiti completi (quadri, guasti, misure) c'è il laboratorio di ElectroLab.
 */

const f = (v: number, d = 2) => (Number.isFinite(v) ? v.toLocaleString('it-IT', { maximumFractionDigits: d }) : '—');
const L = '#38bdf8';
const Y = '#fbbf24';
const G = '#34d399';
const S = '#cbd5e1';

function Slider({ label, value, set, min, max, step = 1, unit }: { label: string; value: number; set: (v: number) => void; min: number; max: number; step?: number; unit?: string }) {
  return (
    <label className="block text-[0.8125rem] text-slate-300">
      <div className="flex justify-between">
        <span>{label}</span>
        <span className="font-mono text-white">
          {f(value, 3)} {unit}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="w-full accent-blue-500" />
    </label>
  );
}

const Out = ({ k, v, tone = 'text-white' }: { k: string; v: string; tone?: string }) => (
  <div className="flex justify-between gap-3 border-b border-slate-800/60 py-1 text-[0.8125rem]">
    <span className="text-slate-400">{k}</span>
    <span className={`font-mono ${tone}`}>{v}</span>
  </div>
);

function Frame({ controls, view, outputs, formulas, limits }: { controls: ReactNode; view: ReactNode; outputs: ReactNode; formulas: string[]; limits: string[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">{controls}</div>
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">{view}</div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">{outputs}</div>
          <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="text-[0.75rem] font-semibold uppercase tracking-wide text-slate-400">Formule usate</div>
            {formulas.map((t) => (
              <div key={t} className="text-slate-100">
                <Tex tex={t} />
              </div>
            ))}
            <div className="pt-2 text-[0.75rem] font-semibold uppercase tracking-wide text-slate-400">Ipotesi e limiti del modello</div>
            <ul className="space-y-1 text-[0.75rem] leading-snug text-slate-400">
              {limits.map((l) => (
                <li key={l}>
                  <Rich text={l} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ 1. Ohm, serie e parallelo

function OhmSim() {
  const [v, setV] = useState(12);
  const [r1, setR1] = useState(4);
  const [r2, setR2] = useState(8);
  const [par, setPar] = useState(false);
  const req = par ? (r1 * r2) / (r1 + r2) : r1 + r2;
  const i = v / req;
  const i1 = par ? v / r1 : i;
  const i2 = par ? v / r2 : i;
  const v1 = par ? v : i * r1;
  const v2 = par ? v : i * r2;
  const w = (x: number) => Math.max(1.5, Math.min(8, (x / Math.max(i1, i2, 0.001)) * 6));
  return (
    <Frame
      controls={
        <>
          <div className="flex gap-1 rounded-lg bg-slate-950 p-1 text-[0.8125rem]">
            {['Serie', 'Parallelo'].map((t, k) => (
              <button key={t} onClick={() => setPar(k === 1)} className={`flex-1 rounded px-2 py-1 ${par === (k === 1) ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>
                {t}
              </button>
            ))}
          </div>
          <Slider label="Tensione V" value={v} set={setV} min={1} max={48} unit="V" />
          <Slider label="R₁" value={r1} set={setR1} min={1} max={50} unit="Ω" />
          <Slider label="R₂" value={r2} set={setR2} min={1} max={50} unit="Ω" />
        </>
      }
      view={
        <svg viewBox="0 0 420 190" className="w-full">
          <circle cx={50} cy={95} r={18} fill="#0f172a" stroke={S} strokeWidth={1.6} />
          <text x={50} y={99} textAnchor="middle" fontSize={11} fill={S}>{f(v, 0)} V</text>
          {par ? (
            <>
              <path d="M50,77 V30 H330" fill="none" stroke={L} strokeWidth={w(i)} />
              <path d="M50,113 V160 H330" fill="none" stroke={L} strokeWidth={w(i)} />
              <path d="M200,30 V75 M200,115 V160" stroke={L} strokeWidth={w(i1)} />
              <path d="M330,30 V75 M330,115 V160" stroke={L} strokeWidth={w(i2)} />
              <rect x={191} y={75} width={18} height={40} fill="#0f172a" stroke={S} />
              <rect x={321} y={75} width={18} height={40} fill="#0f172a" stroke={S} />
              <text x={215} y={99} fontSize={11} fill={Y}>{f(i1)} A</text>
              <text x={345} y={99} fontSize={11} fill={Y}>{f(i2)} A</text>
            </>
          ) : (
            <>
              <path d="M50,77 V30 H130 M174,30 H240 M284,30 H360 V160 H50 V113" fill="none" stroke={L} strokeWidth={w(i)} />
              <rect x={130} y={21} width={44} height={18} fill="#0f172a" stroke={S} />
              <rect x={240} y={21} width={44} height={18} fill="#0f172a" stroke={S} />
              <text x={152} y={58} textAnchor="middle" fontSize={11} fill={Y}>{f(v1)} V</text>
              <text x={262} y={58} textAnchor="middle" fontSize={11} fill={Y}>{f(v2)} V</text>
              <text x={300} y={150} fontSize={11} fill={Y}>I = {f(i)} A</text>
            </>
          )}
          <text x={10} y={185} fontSize={10} fill="#64748b">Spessore del tratto proporzionale alla corrente</text>
        </svg>
      }
      outputs={
        <>
          <Out k="Resistenza equivalente" v={`${f(req, 3)} Ω`} />
          <Out k="Corrente totale" v={`${f(i, 3)} A`} />
          <Out k="I₁ / I₂" v={`${f(i1, 3)} / ${f(i2, 3)} A`} />
          <Out k="V₁ / V₂" v={`${f(v1)} / ${f(v2)} V`} />
          <Out k="Potenze P₁ / P₂" v={`${f(v1 * i1)} / ${f(v2 * i2)} W`} tone="text-amber-200" />
        </>
      }
      formulas={par ? ['R_{eq} = \\dfrac{R_1 R_2}{R_1 + R_2}', 'I_k = V / R_k', 'P = V I'] : ['R_{eq} = R_1 + R_2', 'I = V / R_{eq}', 'V_k = R_k I']}
      limits={['Generatore ideale (resistenza interna nulla) e resistori ohmici.', 'Conduttori di collegamento senza resistenza.']}
    />
  );
}

// ------------------------------------------------------------------ 2. Linea: resistenza, caduta, Joule

function LineSim() {
  const [l, setL] = useState(30);
  const [s, setS] = useState(2.5);
  const [i, setI] = useState(16);
  const [t, setT] = useState(70);
  const r = ((0.0172 * (1 + 0.00393 * (t - 20))) * 2 * l) / s;
  const dv = r * i;
  const vl = 230 - dv;
  const p = r * i * i;
  return (
    <Frame
      controls={
        <>
          <Slider label="Lunghezza L" value={l} set={setL} min={1} max={150} unit="m" />
          <Slider label="Sezione S" value={s} set={setS} min={1.5} max={25} step={0.5} unit="mm²" />
          <Slider label="Corrente I" value={i} set={setI} min={0} max={40} step={0.5} unit="A" />
          <Slider label="Temperatura del rame" value={t} set={setT} min={20} max={90} step={5} unit="°C" />
        </>
      }
      view={
        <svg viewBox="0 0 420 140" className="w-full">
          <rect x={20} y={30} width={380} height={20} rx={4} fill="#1e293b" />
          <rect x={20} y={30} width={380 * (vl / 230)} height={20} rx={4} fill={dv / 230 > 0.04 ? '#f59e0b' : '#3b82f6'} />
          <text x={20} y={22} fontSize={11} fill={S}>Tensione all'utilizzatore: {f(vl, 1)} V su 230 V</text>
          <text x={20} y={80} fontSize={11} fill={Y}>Caduta: {f(dv, 2)} V ({f((dv / 230) * 100, 2)}%)</text>
          <text x={20} y={100} fontSize={11} fill="#f87171">Calore nel cavo: {f(p, 1)} W</text>
          <text x={20} y={125} fontSize={10} fill="#64748b">La barra diventa arancione oltre il 4% di caduta</text>
        </svg>
      }
      outputs={
        <>
          <Out k="Resistenza dell'anello" v={`${f(r, 4)} Ω`} />
          <Out k="Caduta di tensione" v={`${f(dv, 2)} V`} />
          <Out k="Tensione al carico" v={`${f(vl, 1)} V`} />
          <Out k="Potenza persa" v={`${f(p, 1)} W`} tone="text-red-300" />
        </>
      }
      formulas={['R = \\rho_T \\dfrac{2L}{S}', '\\Delta V = R \\cdot I', 'P = R I^2']}
      limits={['Linea monofase con fase e neutro uguali; carico a corrente costante.', 'Reattanza trascurata; caduta calcolata con cos φ = 1.', 'Resistività del rame 0,0172 Ω·mm²/m a 20 °C con α = 0,00393 1/°C.']}
    />
  );
}

// ------------------------------------------------------------------ 3. Sfasamento RLC

function PhaseSim() {
  const [r, setR] = useState(30);
  const [lm, setLm] = useState(127);
  const [cu, setCu] = useState(0);
  const [fr, setFr] = useState(50);
  const xl = 2 * Math.PI * fr * (lm / 1000);
  const xc = cu > 0 ? 1 / (2 * Math.PI * fr * (cu / 1e6)) : 0;
  const x = xl - xc;
  const z = Math.hypot(r, x);
  const i = 230 / z;
  const phi = Math.atan2(x, r);
  const P = r * i * i;
  const Q = x * i * i;
  const wave = (ph: number, amp: number) =>
    Array.from({ length: 121 }, (_, k) => `${k ? 'L' : 'M'}${(30 + k * 3).toFixed(1)},${(80 - amp * Math.sin((k / 120) * 4 * Math.PI - ph)).toFixed(1)}`).join(' ');
  return (
    <Frame
      controls={
        <>
          <Slider label="Resistenza R" value={r} set={setR} min={1} max={200} unit="Ω" />
          <Slider label="Induttanza L" value={lm} set={setLm} min={0} max={500} unit="mH" />
          <Slider label="Capacità C (0 = assente)" value={cu} set={setCu} min={0} max={200} unit="µF" />
          <Slider label="Frequenza" value={fr} set={setFr} min={10} max={200} unit="Hz" />
        </>
      }
      view={
        <svg viewBox="0 0 420 170" className="w-full">
          <path d="M30,80 H400" stroke="#334155" />
          <path d={wave(0, 60)} fill="none" stroke={Y} strokeWidth={2} />
          <path d={wave(phi, Math.min(60, 10 + i * 6))} fill="none" stroke={L} strokeWidth={2} strokeDasharray="6 4" />
          <text x={300} y={20} fontSize={11} fill={Y}>v(t) 230 V</text>
          <text x={300} y={36} fontSize={11} fill={L}>i(t)</text>
          <text x={30} y={160} fontSize={11} fill={S}>
            {Math.abs(phi) < 0.01 ? 'Corrente in fase' : phi > 0 ? `Corrente in ritardo di ${f((phi * 180) / Math.PI, 1)}° (induttivo)` : `Corrente in anticipo di ${f((-phi * 180) / Math.PI, 1)}° (capacitivo)`}
          </text>
        </svg>
      }
      outputs={
        <>
          <Out k="X_L / X_C" v={`${f(xl, 1)} / ${f(xc, 1)} Ω`} />
          <Out k="Impedenza Z" v={`${f(z, 2)} Ω`} />
          <Out k="Corrente a 230 V" v={`${f(i, 3)} A`} />
          <Out k="cos φ" v={f(Math.cos(phi), 3)} />
          <Out k="P / Q / S" v={`${f(P, 0)} W / ${f(Q, 0)} var / ${f(230 * i, 0)} VA`} tone="text-amber-200" />
        </>
      }
      formulas={['X_L = 2\\pi f L,\\quad X_C = \\dfrac{1}{2\\pi f C}', 'Z = \\sqrt{R^2 + (X_L - X_C)^2}', '\\varphi = \\arctan\\dfrac{X_L - X_C}{R}', 'P = R I^2,\\ Q = X I^2']}
      limits={['Circuito RLC serie ideale alimentato da 230 V sinusoidali.', 'Ampiezza della corrente nel grafico in scala indicativa.', 'Senza saturazione dei nuclei né perdite nel dielettrico.']}
    />
  );
}

// ------------------------------------------------------------------ 4. Trifase: squilibrio e neutro interrotto

function ThreePhaseSim() {
  const [p1, setP1] = useState(3000);
  const [p2, setP2] = useState(1000);
  const [p3, setP3] = useState(300);
  const [neutral, setNeutral] = useState(true);
  const U0 = 230;
  const ang = [0, (-2 * Math.PI) / 3, (2 * Math.PI) / 3];
  const g = [p1, p2, p3].map((p) => (p > 0 ? p / (U0 * U0) : 1e-9));
  const E = ang.map((a) => ({ re: U0 * Math.cos(a), im: U0 * Math.sin(a) }));
  // Tensione del centro stella dei carichi (Millman); con neutro collegato è zero.
  const sumG = g.reduce((a, b) => a + b, 0);
  const vn = neutral ? { re: 0, im: 0 } : { re: E.reduce((a, e, k) => a + e.re * g[k]!, 0) / sumG, im: E.reduce((a, e, k) => a + e.im * g[k]!, 0) / sumG };
  const vph = E.map((e) => ({ re: e.re - vn.re, im: e.im - vn.im }));
  const vabs = vph.map((v) => Math.hypot(v.re, v.im));
  const ip = vph.map((v, k) => ({ re: v.re * g[k]!, im: v.im * g[k]! }));
  const iN = neutral ? Math.hypot(ip.reduce((a, x) => a + x.re, 0), ip.reduce((a, x) => a + x.im, 0)) : 0;
  const cx = 210;
  const cy = 110;
  const k = 0.33;
  return (
    <Frame
      controls={
        <>
          <Slider label="Carico su L1" value={p1} set={setP1} min={0} max={5000} step={50} unit="W" />
          <Slider label="Carico su L2" value={p2} set={setP2} min={0} max={5000} step={50} unit="W" />
          <Slider label="Carico su L3" value={p3} set={setP3} min={0} max={5000} step={50} unit="W" />
          <label className="flex items-center gap-2 text-[0.8125rem] text-slate-300">
            <input type="checkbox" className="accent-blue-500" checked={neutral} onChange={(e) => setNeutral(e.target.checked)} /> Neutro collegato
          </label>
        </>
      }
      view={
        <svg viewBox="0 0 420 220" className="w-full">
          {E.map((e, i) => (
            <line key={i} x1={cx} y1={cy} x2={cx + e.re * k} y2={cy - e.im * k} stroke="#334155" strokeWidth={1.5} />
          ))}
          <circle cx={cx + vn.re * k} cy={cy - vn.im * k} r={5} fill={neutral ? G : '#f87171'} />
          {vph.map((_, i) => (
            <line key={i} x1={cx + vn.re * k} y1={cy - vn.im * k} x2={cx + E[i]!.re * k} y2={cy - E[i]!.im * k} stroke={vabs[i]! > 253 ? '#f87171' : vabs[i]! < 207 ? Y : L} strokeWidth={2.4} />
          ))}
          {E.map((e, i) => (
            <text key={i} x={cx + e.re * k * 1.15} y={cy - e.im * k * 1.15 + 4} fontSize={11} textAnchor="middle" fill={S}>
              L{i + 1} {f(vabs[i]!, 0)} V
            </text>
          ))}
          <text x={10} y={212} fontSize={10} fill="#64748b">Pallino: centro stella dei carichi. Rosso oltre 253 V, giallo sotto 207 V (±10%).</text>
        </svg>
      }
      outputs={
        <>
          {vabs.map((v, i) => (
            <Out key={i} k={`Tensione sul carico L${i + 1}`} v={`${f(v, 1)} V`} tone={v > 253 ? 'text-red-300' : v < 207 ? 'text-amber-200' : 'text-white'} />
          ))}
          <Out k="Spostamento del centro stella" v={`${f(Math.hypot(vn.re, vn.im), 1)} V`} />
          <Out k="Corrente di neutro" v={neutral ? `${f(iN, 2)} A` : 'neutro interrotto'} />
        </>
      }
      formulas={['V_{N\'} = \\dfrac{\\sum_k E_k G_k}{\\sum_k G_k}\\ \\text{(Millman)}', 'G_k = P_k / U_0^2', 'V_k = E_k - V_{N\'}']}
      limits={['Carichi resistivi costanti (la loro resistenza non cambia con la tensione).', 'Rete simmetrica 230/400 V senza impedenze di linea.', 'Con il neutro collegato le tensioni restano 230 V e il neutro porta lo squilibrio.']}
    />
  );
}

// ------------------------------------------------------------------ 5. Rifasamento

function PfcSim() {
  const [p, setP] = useState(50);
  const [c1, setC1] = useState(0.75);
  const [qc, setQc] = useState(0);
  const q1 = p * Math.tan(Math.acos(c1));
  const q2 = q1 - qc;
  const s2 = Math.hypot(p, q2);
  const c2 = p / s2;
  const i1 = (Math.hypot(p, q1) * 1000) / (Math.sqrt(3) * 400);
  const i2 = (s2 * 1000) / (Math.sqrt(3) * 400);
  const sc = 160 / Math.max(p, Math.hypot(p, q1));
  return (
    <Frame
      controls={
        <>
          <Slider label="Potenza attiva P" value={p} set={setP} min={5} max={200} unit="kW" />
          <Slider label="cos φ del carico" value={c1} set={setC1} min={0.5} max={0.99} step={0.01} />
          <Slider label="Condensatori" value={qc} set={setQc} min={0} max={200} step={5} unit="kvar" />
        </>
      }
      view={
        <svg viewBox="0 0 420 200" className="w-full">
          <line x1={40} y1={180} x2={40 + p * sc} y2={180} stroke={G} strokeWidth={3} />
          <line x1={40 + p * sc} y1={180} x2={40 + p * sc} y2={180 - q1 * sc} stroke="#475569" strokeWidth={2} strokeDasharray="5 4" />
          <line x1={40} y1={180} x2={40 + p * sc} y2={180 - q1 * sc} stroke="#475569" strokeWidth={2} strokeDasharray="5 4" />
          <line x1={40 + p * sc} y1={180} x2={40 + p * sc} y2={180 - q2 * sc} stroke={Y} strokeWidth={3} />
          <line x1={40} y1={180} x2={40 + p * sc} y2={180 - q2 * sc} stroke={L} strokeWidth={3} />
          <text x={50} y={196} fontSize={11} fill={G}>P {f(p, 0)} kW</text>
          <text x={50 + p * sc} y={180 - q2 * sc / 2} fontSize={11} fill={Y}>Q {f(q2, 1)} kvar</text>
          <text x={40} y={20} fontSize={11} fill={S}>Tratteggio: prima del rifasamento</text>
        </svg>
      }
      outputs={
        <>
          <Out k="cos φ dopo" v={f(c2, 3)} tone={c2 >= 0.95 ? 'text-emerald-300' : 'text-amber-200'} />
          <Out k="Reattiva prima / dopo" v={`${f(q1, 1)} / ${f(q2, 1)} kvar`} />
          <Out k="Corrente di linea prima / dopo" v={`${f(i1, 1)} / ${f(i2, 1)} A`} />
          <Out k="Riduzione di corrente" v={`${f((1 - i2 / i1) * 100, 1)}%`} tone="text-emerald-300" />
          {q2 < 0 && <Out k="Attenzione" v="sovrarifasato (capacitivo)" tone="text-red-300" />}
        </>
      }
      formulas={['Q = P \\tan\\varphi', 'Q_2 = Q_1 - Q_c', '\\cos\\varphi_2 = P / \\sqrt{P^2 + Q_2^2}', 'I = S / (\\sqrt{3}\\cdot 400)']}
      limits={['Carico trifase equilibrato a 400 V, potenza attiva costante.', 'Condensatori ideali, senza armoniche.']}
    />
  );
}

// ------------------------------------------------------------------ 6. Curve d'intervento del magnetotermico

function CurveSim() {
  const [inA, setIn] = useState(16);
  const [curve, setCurve] = useState<TripCurve>('C');
  const [mult, setMult] = useState(3);
  const [lo, hi] = MAGNETIC_BAND[curve];
  const tTh = thermalTripTime(0, mult);
  const zone = mult >= hi ? 'magnetico certo' : mult >= lo ? 'magnetico possibile' : mult > 1.3 ? 'termico' : 'nessun intervento (modello)';
  const t = mult >= hi ? MAGNETIC_TRIP_S : tTh;
  const X = (m: number) => 30 + (Math.log10(m) / Math.log10(50)) * 370;
  const Yt = (s: number) => 20 + (1 - (Math.log10(Math.max(0.005, Math.min(10000, s))) + 2.3) / 6.3) * 160;
  const pts = Array.from({ length: 80 }, (_, k) => {
    const m = 1.15 * Math.pow(hi / 1.15, k / 79);
    return `${k ? 'L' : 'M'}${X(m).toFixed(1)},${Yt(thermalTripTime(0, m)).toFixed(1)}`;
  }).join(' ');
  return (
    <Frame
      controls={
        <>
          <Slider label="Corrente nominale In" value={inA} set={setIn} min={6} max={63} unit="A" />
          <div className="flex gap-1 rounded-lg bg-slate-950 p-1 text-[0.8125rem]">
            {(['B', 'C', 'D'] as const).map((c) => (
              <button key={c} onClick={() => setCurve(c)} className={`flex-1 rounded px-2 py-1 ${curve === c ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>
                Curva {c}
              </button>
            ))}
          </div>
          <Slider label="Corrente (multipli di In)" value={mult} set={setMult} min={1} max={30} step={0.1} />
        </>
      }
      view={
        <svg viewBox="0 0 420 200" className="w-full">
          <path d={`${pts} L${X(hi)},${Yt(MAGNETIC_TRIP_S)} L${X(50)},${Yt(MAGNETIC_TRIP_S)}`} fill="none" stroke={L} strokeWidth={2} />
          <rect x={X(lo)} y={20} width={X(hi) - X(lo)} height={160} fill="#3b82f6" opacity={0.12} />
          <line x1={X(mult)} x2={X(mult)} y1={20} y2={180} stroke={Y} strokeWidth={1.5} />
          {[1, 2, 5, 10, 20, 50].map((m) => (
            <text key={m} x={X(m)} y={195} fontSize={9} textAnchor="middle" fill="#64748b">{m}×</text>
          ))}
          {[0.01, 1, 100, 10000].map((s) => (
            <text key={s} x={26} y={Yt(s) + 3} fontSize={9} textAnchor="end" fill="#64748b">{s} s</text>
          ))}
        </svg>
      }
      outputs={
        <>
          <Out k="Corrente" v={`${f(mult * inA, 1)} A`} />
          <Out k="Zona" v={zone} />
          <Out k="Tempo d'intervento (modello)" v={Number.isFinite(t) ? (t < 1 ? `${f(t * 1000, 0)} ms` : `${f(t, 1)} s`) : '∞'} tone="text-amber-200" />
          <Out k="Fascia magnetica" v={`${lo}–${hi} In = ${f(lo * inA, 0)}–${f(hi * inA, 0)} A`} />
        </>
      }
      formulas={['\\text{termico: } t = \\tau \\ln\\dfrac{(I/I_n)^2}{(I/I_n)^2 - k^2}', '\\text{magnetico: } I \\ge (3, 5, 10)\\ I_n\\ \\text{(B, C, D)}']}
      limits={['Modello termico del simulatore ElectroLab (costante di tempo 66 s), che rispetta i punti convenzionali 1,13 e 1,45 In.', 'Nella fascia magnetica il tempo dipende dal singolo apparecchio: qui si mostra il termico.', 'Le curve reali sono quelle del costruttore.']}
    />
  );
}

// ------------------------------------------------------------------ 7. Differenziale e guasto a terra (TT)

function RcdSim() {
  const [ra, setRa] = useState(30);
  const [rf, setRf] = useState(0);
  const [idn, setIdn] = useState(30);
  const rb = 2;
  const ig = 230 / (ra + rb + rf);
  const ut = ig * ra;
  const zone = residualZone(ig, idn / 1000);
  const t = zone === 'certa' ? residualTripTime(ig, idn / 1000, false) : Infinity;
  return (
    <Frame
      controls={
        <>
          <Slider label="Resistenza di terra dell'impianto RA" value={ra} set={setRa} min={1} max={2000} unit="Ω" />
          <Slider label="Resistenza del guasto" value={rf} set={setRf} min={0} max={20000} step={10} unit="Ω" />
          <Slider label="IΔn del differenziale" value={idn} set={setIdn} min={10} max={500} step={10} unit="mA" />
        </>
      }
      view={
        <svg viewBox="0 0 420 170" className="w-full">
          <text x={20} y={25} fontSize={11} fill={S}>Guasto fase-massa nel sistema TT: la corrente torna al neutro attraverso il terreno</text>
          <rect x={20} y={45} width={380} height={18} rx={4} fill="#1e293b" />
          <rect x={20} y={45} width={Math.min(380, (ut / 230) * 380)} height={18} rx={4} fill={ut > 50 ? '#f87171' : '#34d399'} />
          <line x1={20 + (50 / 230) * 380} x2={20 + (50 / 230) * 380} y1={40} y2={68} stroke={Y} strokeWidth={2} />
          <text x={20} y={85} fontSize={11} fill={S}>Tensione della massa verso terra: {f(ut, 1)} V (linea gialla = 50 V)</text>
          <text x={20} y={110} fontSize={12} fill={zone === 'certa' ? G : zone === 'incerta' ? Y : '#f87171'}>
            {zone === 'certa' ? `Il differenziale interviene in circa ${f(t * 1000, 0)} ms` : zone === 'incerta' ? 'Corrente tra 0,5 e 1 IΔn: intervento possibile ma non garantito' : 'Corrente sotto 0,5 IΔn: il differenziale non interviene'}
          </text>
        </svg>
      }
      outputs={
        <>
          <Out k="Corrente di guasto" v={`${f(ig * 1000, 1)} mA`} />
          <Out k="Tensione di contatto" v={`${f(ut, 1)} V`} tone={ut > 50 ? 'text-red-300' : 'text-emerald-300'} />
          <Out k="RA · IΔn" v={`${f((ra * idn) / 1000, 1)} V`} tone={(ra * idn) / 1000 > 50 ? 'text-red-300' : 'text-emerald-300'} />
        </>
      }
      formulas={['I_g = \\dfrac{U_0}{R_A + R_B + R_f}', 'U_T = R_A \\cdot I_g', 'R_A \\cdot I_{\\Delta n} \\le 50\\ \\text{V}']}
      limits={['Resistenza di terra della cabina RB = 2 Ω; impedenze dei cavi trascurate.', 'Tempi d\'intervento del modello ElectroLab (differenziale di tipo generale).', 'Il corpo umano non è modellato: la tensione di contatto è quella della massa verso terra.']}
    />
  );
}

// ------------------------------------------------------------------ 8. Teleruttore e autoritenuta

function ContactorSim() {
  const [km, setKm] = useState(false);
  const [stop, setStop] = useState(false);
  const [start, setStart] = useState(false);
  const [fr, setFr] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  // Bobina = (arresto NC non premuto) e (termico non intervenuto) e (marcia premuta o autoritenuta)
  const coil = !stop && !fr && (start || km);
  useEffect(() => setKm(coil), [coil]);
  const add = (s: string) => setLog((l) => [s, ...l].slice(0, 6));
  const btn = (label: string, on: boolean, down: () => void, up?: () => void, tone = 'bg-slate-800') => (
    <button
      onPointerDown={down}
      onPointerUp={up}
      onPointerLeave={up}
      className={`rounded-lg px-3 py-2 text-[0.8125rem] font-semibold text-white ${on ? 'ring-2 ring-white' : ''} ${tone}`}
    >
      {label}
    </button>
  );
  const c = (on: boolean) => (on ? G : '#475569');
  return (
    <Frame
      controls={
        <>
          <div className="flex flex-wrap gap-2">
            {btn('MARCIA (NA)', start, () => (setStart(true), add('Premuto MARCIA')), () => setStart(false), 'bg-emerald-700')}
            {btn('ARRESTO (NC)', stop, () => (setStop(true), add('Premuto ARRESTO')), () => setStop(false), 'bg-red-700')}
          </div>
          <label className="flex items-center gap-2 text-[0.8125rem] text-slate-300">
            <input type="checkbox" className="accent-blue-500" checked={fr} onChange={(e) => (setFr(e.target.checked), add(e.target.checked ? 'Interviene il relè termico' : 'Termico riarmato'))} /> Relè termico intervenuto (95-96 aperto)
          </label>
          <ul className="space-y-0.5 text-[0.75rem] text-slate-400">
            {log.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </>
      }
      view={
        <svg viewBox="0 0 420 180" className="w-full">
          <text x={10} y={16} fontSize={10} fill="#64748b">L</text>
          <path d="M20,30 H70" stroke={c(true)} strokeWidth={2.5} />
          <text x={78} y={24} fontSize={10} fill={S}>Arresto</text>
          <path d={stop ? 'M70,30 L95,18' : 'M70,30 H100'} stroke={c(!stop)} strokeWidth={2.5} />
          <path d="M100,30 H130" stroke={c(!stop)} strokeWidth={2.5} />
          <text x={142} y={24} fontSize={10} fill={S}>Marcia</text>
          <path d={start ? 'M130,30 H170' : 'M130,30 L160,18'} stroke={c(!stop && start)} strokeWidth={2.5} />
          <path d="M130,30 V80 H150" stroke={c(!stop)} strokeWidth={2.5} />
          <text x={150} y={100} fontSize={10} fill={S}>KM (autoritenuta 13-14)</text>
          <path d={km ? 'M150,80 H190' : 'M150,80 L180,68'} stroke={c(!stop && km)} strokeWidth={2.5} />
          <path d="M190,80 V30 M170,30 H230" stroke={c(coil)} strokeWidth={2.5} />
          <text x={232} y={24} fontSize={10} fill={S}>95-96</text>
          <path d={fr ? 'M230,30 L255,18' : 'M230,30 H260'} stroke={c(coil)} strokeWidth={2.5} />
          <path d="M260,30 H300" stroke={c(coil)} strokeWidth={2.5} />
          <rect x={300} y={18} width={40} height={24} rx={3} fill={coil ? '#065f46' : '#0f172a'} stroke={c(coil)} strokeWidth={2} />
          <text x={320} y={34} fontSize={10} textAnchor="middle" fill={S}>KM</text>
          <path d="M340,30 H400" stroke={c(true)} strokeWidth={2.5} />
          <text x={404} y={34} fontSize={10} fill="#64748b">N</text>
          <text x={20} y={150} fontSize={13} fill={km ? G : '#94a3b8'}>{km ? 'Motore in marcia' : 'Motore fermo'}</text>
        </svg>
      }
      outputs={
        <>
          <Out k="Bobina KM" v={coil ? 'alimentata' : 'non alimentata'} tone={coil ? 'text-emerald-300' : 'text-slate-400'} />
          <Out k="Contatto di autoritenuta 13-14" v={km ? 'chiuso' : 'aperto'} />
          <Out k="Arresto (NC)" v={stop ? 'aperto (premuto)' : 'chiuso'} />
          <Out k="Termico 95-96" v={fr ? 'aperto' : 'chiuso'} />
        </>
      }
      formulas={['KM = \\overline{\\text{ARRESTO}} \\cdot \\overline{FR} \\cdot (\\text{MARCIA} + KM)']}
      limits={['Logica ideale: contatti senza ritardi e rimbalzi.', 'Tieni premuto MARCIA e rilascia: l\'autoritenuta mantiene la bobina alimentata.']}
    />
  );
}

// ------------------------------------------------------------------ 9. Trasformatore

function TransformerSim() {
  const [v1, setV1] = useState(230);
  const [n1, setN1] = useState(460);
  const [n2, setN2] = useState(24);
  const [p, setP] = useState(60);
  const [uk, setUk] = useState(5);
  const k = n1 / n2;
  const v20 = v1 / k;
  const i2 = v20 > 0 ? p / v20 : 0;
  const i1 = i2 / k;
  const sn = 100;
  const v2 = v20 * (1 - (uk / 100) * (p / sn));
  return (
    <Frame
      controls={
        <>
          <Slider label="Tensione primaria V₁" value={v1} set={setV1} min={50} max={400} unit="V" />
          <Slider label="Spire primarie N₁" value={n1} set={setN1} min={50} max={2000} unit="" />
          <Slider label="Spire secondarie N₂" value={n2} set={setN2} min={5} max={1000} unit="" />
          <Slider label="Carico (trasformatore da 100 VA)" value={p} set={setP} min={0} max={150} unit="W" />
          <Slider label="Tensione di cortocircuito ucc" value={uk} set={setUk} min={1} max={15} step={0.5} unit="%" />
        </>
      }
      view={
        <svg viewBox="0 0 420 160" className="w-full">
          <rect x={160} y={30} width={100} height={100} rx={6} fill="none" stroke="#64748b" strokeWidth={6} />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M150,${45 + i * 12} q12,6 0,12`} fill="none" stroke={Y} strokeWidth={2} />)}
          {Array.from({ length: Math.max(1, Math.round(6 / Math.max(1, k / 4))) }, (_, i) => <path key={i} d={`M270,${45 + i * 12} q-12,6 0,12`} fill="none" stroke={L} strokeWidth={2} />)}
          <text x={30} y={85} fontSize={12} fill={Y}>{f(v1, 0)} V</text>
          <text x={300} y={85} fontSize={12} fill={L}>{f(v2, 1)} V</text>
          <text x={20} y={150} fontSize={10} fill="#64748b">Rapporto spire {f(k, 2)}:1</text>
        </svg>
      }
      outputs={
        <>
          <Out k="Tensione secondaria a vuoto" v={`${f(v20, 2)} V`} />
          <Out k="Tensione secondaria sotto carico" v={`${f(v2, 2)} V`} />
          <Out k="Corrente secondaria" v={`${f(i2, 3)} A`} />
          <Out k="Corrente primaria" v={`${f(i1, 3)} A`} />
          {p > sn && <Out k="Attenzione" v="carico oltre la potenza nominale" tone="text-red-300" />}
        </>
      }
      formulas={['\\dfrac{V_1}{V_2} = \\dfrac{N_1}{N_2} = K', 'I_1 = I_2 / K', 'V_2 \\approx V_{20}\\,(1 - u_{cc}\\,P/S_n)']}
      limits={['Trasformatore ideale con caduta di tensione semplificata proporzionale al carico (carico resistivo).', 'Corrente magnetizzante e perdite nel ferro trascurate.']}
    />
  );
}

export const SIMULATORS: { id: string; title: string; description: string; el: () => JSX.Element }[] = [
  { id: 'ohm', title: 'Legge di Ohm, serie e parallelo', description: 'Correnti, tensioni e potenze in due resistori.', el: () => <OhmSim /> },
  { id: 'linea', title: 'Resistenza del cavo, caduta di tensione ed effetto Joule', description: 'Come lunghezza e sezione cambiano la tensione all\'utilizzatore.', el: () => <LineSim /> },
  { id: 'sfasamento', title: 'Sfasamento tensione-corrente (RLC)', description: 'Impedenza, angolo e potenze di un circuito RLC serie.', el: () => <PhaseSim /> },
  { id: 'trifase', title: 'Carichi trifase squilibrati e neutro interrotto', description: 'Spostamento del centro stella e tensioni sui carichi.', el: () => <ThreePhaseSim /> },
  { id: 'rifasamento', title: 'Rifasamento', description: 'Triangolo delle potenze e corrente di linea.', el: () => <PfcSim /> },
  { id: 'curve', title: 'Curve d\'intervento del magnetotermico', description: 'Tempo d\'intervento al variare della corrente e della curva.', el: () => <CurveSim /> },
  { id: 'differenziale', title: 'Guasto a terra e differenziale (TT)', description: 'Corrente di guasto, tensione di contatto e intervento.', el: () => <RcdSim /> },
  { id: 'teleruttore', title: 'Teleruttore e autoritenuta', description: 'Marcia, arresto e relè termico in un circuito di comando.', el: () => <ContactorSim /> },
  { id: 'trasformatore', title: 'Trasformatore', description: 'Rapporto spire, correnti e caduta sotto carico.', el: () => <TransformerSim /> },
];

export function SimulatorsView() {
  const [id, setId] = useState(SIMULATORS[0]!.id);
  const sim = useMemo(() => SIMULATORS.find((s) => s.id === id)!, [id]);
  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div>
        <h1 className="text-[1.375rem] font-bold text-white">Simulatori</h1>
        <p className="text-[0.8125rem] text-slate-400">Modelli semplici che si aggiornano mentre muovi i parametri, con le formule e i limiti dichiarati. Per quadri completi, guasti e misure c'è il Laboratorio di ElectroLab.</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {SIMULATORS.map((s) => (
          <button key={s.id} onClick={() => setId(s.id)} className={`rounded-lg px-3 py-1.5 text-[0.8125rem] ${s.id === id ? 'bg-blue-600 text-white' : 'border border-slate-700 text-slate-300 hover:bg-slate-800'}`}>
            {s.title}
          </button>
        ))}
      </div>
      <p className="text-[0.8125rem] text-slate-400">{sim.description}</p>
      <div key={sim.id}>{sim.el()}</div>
    </div>
  );
}
