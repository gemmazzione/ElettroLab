import type { DiagramId } from '../../academy/ea/types';

/**
 * Schemi didattici vettoriali delle lezioni. Simboli unificati semplificati: generatore, resistore (rettangolo),
 * strumenti (cerchio con lettera), induttore (archi), condensatore (due armature).
 */

const S = '#cbd5e1';
const A = '#38bdf8';
const T = { fontSize: 12, fill: '#e2e8f0', fontFamily: 'ui-sans-serif, system-ui, sans-serif' } as const;
const M = { fontSize: 10.5, fill: '#94a3b8', fontFamily: 'ui-sans-serif, system-ui, sans-serif' } as const;

const Res = ({ x, y, v = false, label }: { x: number; y: number; v?: boolean; label?: string }) =>
  v ? (
    <g>
      <rect x={x - 9} y={y} width={18} height={44} rx={2} fill="#0f172a" stroke={S} strokeWidth={1.6} />
      {label && <text x={x + 16} y={y + 26} {...T}>{label}</text>}
    </g>
  ) : (
    <g>
      <rect x={x} y={y - 9} width={44} height={18} rx={2} fill="#0f172a" stroke={S} strokeWidth={1.6} />
      {label && <text x={x + 22} y={y - 14} textAnchor="middle" {...T}>{label}</text>}
    </g>
  );

const Src = ({ x, y, label = 'E' }: { x: number; y: number; label?: string }) => (
  <g>
    <circle cx={x} cy={y} r={18} fill="#0f172a" stroke={S} strokeWidth={1.6} />
    <text x={x} y={y - 4} textAnchor="middle" {...M}>+</text>
    <text x={x} y={y + 12} textAnchor="middle" {...M}>−</text>
    <text x={x - 30} y={y + 4} textAnchor="end" {...T}>{label}</text>
  </g>
);

const Meter = ({ x, y, l }: { x: number; y: number; l: string }) => (
  <g>
    <circle cx={x} cy={y} r={13} fill="#0f172a" stroke={A} strokeWidth={1.6} />
    <text x={x} y={y + 4} textAnchor="middle" {...T} fill={A} fontWeight={700}>{l}</text>
  </g>
);

const W = (d: string, color = S) => <path d={d} fill="none" stroke={color} strokeWidth={1.6} />;
const Arrow = ({ x, y, dir = 'r' }: { x: number; y: number; dir?: 'r' | 'l' | 'd' | 'u' }) => {
  const r = { r: 0, d: 90, l: 180, u: 270 }[dir];
  return <path d="M-5,-4 L3,0 L-5,4 Z" fill={A} transform={`translate(${x} ${y}) rotate(${r})`} />;
};

function Wave({ shift, label }: { shift: number; label: string }) {
  // Tensione (continua) e corrente (tratteggiata) sfasata di `shift` gradi.
  const pts = (ph: number, amp: number) =>
    Array.from({ length: 121 }, (_, i) => {
      const x = 40 + i * 3;
      const y = 110 - amp * Math.sin(((i * 3) / 360) * 2 * Math.PI * 2 - (ph * Math.PI) / 180);
      return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
  return (
    <>
      {W('M40,110 H410')}
      {W('M40,30 V190')}
      <path d={pts(0, 70)} fill="none" stroke="#fbbf24" strokeWidth={2} />
      <path d={pts(shift, 45)} fill="none" stroke={A} strokeWidth={2} strokeDasharray="6 4" />
      <text x={414} y={114} {...M}>t</text>
      <text x={300} y={26} {...T} fill="#fbbf24">v(t)</text>
      <text x={300} y={44} {...T} fill={A}>i(t)</text>
      <text x={40} y={212} {...M}>{label}</text>
    </>
  );
}

export function LessonDiagram({ id }: { id: DiagramId }) {
  let body: JSX.Element;
  switch (id) {
    case 'basic':
      body = (
        <>
          <Src x={60} y={110} label="E" />
          {W('M60,92 V40 H160')}
          <Meter x={180} y={40} l="A" />
          {W('M193,40 H300 V88')}
          <Res x={300} y={88} v label="R" />
          {W('M300,132 V180 H60 V128')}
          {W('M300,60 H380 V96')}
          {W('M300,160 H380 V124')}
          <Meter x={380} y={110} l="V" />
          <Arrow x={120} y={40} />
          <text x={120} y={30} textAnchor="middle" {...M}>I</text>
        </>
      );
      break;
    case 'cable':
      body = (
        <>
          <Src x={50} y={110} label="230 V" />
          {W('M50,92 V60 H330')}
          {W('M50,128 V160 H330', '#60a5fa')}
          <rect x={330} y={50} width={70} height={120} rx={6} fill="#0f172a" stroke={S} strokeWidth={1.6} />
          <text x={365} y={115} textAnchor="middle" {...T}>carico</text>
          <text x={190} y={50} textAnchor="middle" {...M}>fase, lunghezza L</text>
          <text x={190} y={180} textAnchor="middle" {...M}>neutro, lunghezza L</text>
          <Arrow x={190} y={60} />
          <Arrow x={190} y={160} dir="l" />
          <text x={190} y={115} textAnchor="middle" {...T} fill={A}>anello = 2L</text>
        </>
      );
      break;
    case 'series':
      body = (
        <>
          <Src x={60} y={110} label="V" />
          {W('M60,92 V50 H130')}
          <Res x={130} y={50} label="R₁" />
          {W('M174,50 H240')}
          <Res x={240} y={50} label="R₂" />
          {W('M284,50 H360 V170 H60 V128')}
          <Arrow x={330} y={50} />
          <text x={330} y={40} textAnchor="middle" {...M}>stessa I</text>
          <text x={152} y={82} textAnchor="middle" {...M}>V₁</text>
          <text x={262} y={82} textAnchor="middle" {...M}>V₂</text>
        </>
      );
      break;
    case 'parallel':
      body = (
        <>
          <Src x={60} y={110} label="V" />
          {W('M60,92 V40 H330')}
          {W('M60,128 V180 H330')}
          {W('M200,40 V88')}
          <Res x={200} y={88} v label="R₁" />
          {W('M200,132 V180')}
          {W('M330,40 V88')}
          <Res x={330} y={88} v label="R₂" />
          {W('M330,132 V180')}
          <Arrow x={200} y={66} dir="d" />
          <Arrow x={330} y={66} dir="d" />
          <text x={186} y={70} textAnchor="end" {...M}>I₁</text>
          <text x={316} y={70} textAnchor="end" {...M}>I₂</text>
          <text x={120} y={30} {...M}>I = I₁ + I₂</text>
        </>
      );
      break;
    case 'kirchhoff':
      body = (
        <>
          <circle cx={220} cy={110} r={6} fill={A} />
          {W('M60,110 H214')}
          {W('M226,110 L360,40')}
          {W('M226,110 L360,180')}
          <Arrow x={140} y={110} />
          <Arrow x={300} y={71} dir="r" />
          <Arrow x={300} y={149} dir="r" />
          <text x={140} y={98} textAnchor="middle" {...T}>I = 5 A</text>
          <text x={330} y={44} {...T}>I₁ = 2 A</text>
          <text x={330} y={196} {...T}>I₂ = 3 A</text>
          <text x={220} y={140} textAnchor="middle" {...M}>nodo: 5 = 2 + 3</text>
        </>
      );
      break;
    case 'real-source':
      body = (
        <>
          <rect x={30} y={30} width={150} height={160} rx={8} fill="none" stroke="#475569" strokeDasharray="5 4" />
          <text x={105} y={24} textAnchor="middle" {...M}>generatore reale</text>
          <Src x={70} y={110} label="E" />
          {W('M70,92 V60 H100')}
          <Res x={100} y={60} label="Rᵢ" />
          {W('M144,60 H300 V88')}
          <Res x={300} y={88} v label="R_L" />
          {W('M300,132 V170 H70 V128')}
          <circle cx={180} cy={60} r={3} fill={S} />
          <circle cx={180} cy={170} r={3} fill={S} />
          <text x={196} y={118} {...T} fill={A}>V = E − Rᵢ·I</text>
        </>
      );
      break;
    case 'sine':
      body = <Wave shift={0} label="Periodo T = 20 ms a 50 Hz; picco ≈ 325 V per 230 V efficaci" />;
      break;
    case 'inductor':
      body = <Wave shift={90} label="Induttore: corrente in ritardo di 90°" />;
      break;
    case 'capacitor':
      body = <Wave shift={-90} label="Condensatore: corrente in anticipo di 90°" />;
      break;
    case 'impedance':
      body = (
        <>
          {W('M80,170 H320')}
          {W('M320,170 V50')}
          <path d="M80,170 L320,50" fill="none" stroke={A} strokeWidth={2.2} />
          <text x={200} y={192} textAnchor="middle" {...T}>R = 30 Ω</text>
          <text x={332} y={115} {...T}>X_L = 40 Ω</text>
          <text x={180} y={98} textAnchor="end" {...T} fill={A}>Z = 50 Ω</text>
          <path d="M130,170 A50,50 0 0 0 125,148" fill="none" stroke="#fbbf24" strokeWidth={1.6} />
          <text x={140} y={160} {...M} fill="#fbbf24">φ ≈ 53°</text>
        </>
      );
      break;
    case 'power':
      body = (
        <>
          {W('M80,170 H320')}
          {W('M320,170 V50')}
          <path d="M80,170 L320,50" fill="none" stroke={A} strokeWidth={2.2} />
          <text x={200} y={192} textAnchor="middle" {...T}>P [W]</text>
          <text x={332} y={115} {...T}>Q [var]</text>
          <text x={180} y={98} textAnchor="end" {...T} fill={A}>S [VA]</text>
          <path d="M130,170 A50,50 0 0 0 125,148" fill="none" stroke="#fbbf24" strokeWidth={1.6} />
          <text x={140} y={160} {...M} fill="#fbbf24">φ</text>
          <text x={80} y={30} {...M}>cos φ = P / S</text>
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 440 220" className="block h-auto w-full max-w-[34rem]" role="img" aria-label="Schema della lezione">
      {body}
    </svg>
  );
}
