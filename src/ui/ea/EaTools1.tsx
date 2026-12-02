import { useMemo, useState, type ReactNode } from 'react';
import { Award, FileDown, Search, ShieldAlert, Star } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { CALCULATORS } from '../../academy/ea/calculators';
import { COMPONENTS, type ComponentCategory, type SymbolId } from '../../academy/ea/components';
import { MODULES } from '../../academy/ea/curriculum';
import { badges, completedModules, LEVELS, techLevel, toggleFavorite } from '../../academy/ea/progress';
import { useEa } from '../../academy/ea/store';
import { evaluateScenario, SCENARIOS, type TsEvaluation } from '../../academy/ea/troubleshooting';
import { pdfSafe } from '../../export/reportData';
import { Rich, Tex } from './Rich';

const Card = ({ title, children, right, className = '' }: { title?: string; children: ReactNode; right?: ReactNode; className?: string }) => (
  <section className={`rounded-xl border border-slate-800 bg-slate-900/60 p-4 ${className}`}>
    {(title || right) && (
      <div className="mb-3 flex items-center justify-between gap-2">
        {title && <h2 className="text-[0.9375rem] font-semibold text-white">{title}</h2>}
        {right}
      </div>
    )}
    {children}
  </section>
);

const fmt = (v: number, d = 2) => (Number.isFinite(v) ? v.toLocaleString('it-IT', { maximumFractionDigits: d }) : '—');

// ------------------------------------------------------------------ calcolatori

export function CalculatorsView() {
  const [id, setId] = useState(CALCULATORS[0]!.id);
  const calc = CALCULATORS.find((c) => c.id === id)!;
  const [vals, setVals] = useState<Record<string, Record<string, number>>>({});
  const v = { ...Object.fromEntries(calc.inputs.map((i) => [i.key, i.value])), ...(vals[id] ?? {}) };
  const out = useMemo(() => {
    try {
      return calc.compute(v);
    } catch {
      return null;
    }
  }, [calc, JSON.stringify(v)]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = (k: string, x: number) => setVals((s) => ({ ...s, [id]: { ...(s[id] ?? {}), [k]: x } }));
  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div>
        <h1 className="text-[1.375rem] font-bold text-white">Calcolatori elettrici</h1>
        <p className="text-[0.8125rem] text-slate-400">Ogni calcolo mostra il procedimento, le ipotesi e le verifiche che mancano. Sono calcoli di studio, non progetti esecutivi: per un impianto reale servono il progetto e i dati dei costruttori.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <nav className="flex flex-wrap gap-1 lg:flex-col" aria-label="Calcolatori">
          {CALCULATORS.map((c) => (
            <button key={c.id} onClick={() => setId(c.id)} className={`rounded-lg px-3 py-2 text-left text-[0.8125rem] ${c.id === id ? 'bg-blue-600/20 font-semibold text-blue-200' : 'text-slate-300 hover:bg-slate-800'}`}>
              {c.title}
            </button>
          ))}
        </nav>
        <div className="space-y-4">
          <Card title={calc.title}>
            <p className="mb-3 text-[0.8125rem] text-slate-400">{calc.description}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {calc.inputs.map((i) => (
                <label key={i.key} className="block text-[0.8125rem] text-slate-300">
                  {i.label}
                  {i.options ? (
                    <select value={v[i.key]} onChange={(e) => set(i.key, Number(e.target.value))} className="mt-1 block w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-2 text-white">
                      {i.options.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="mt-1 flex items-center gap-2">
                      <NumInput value={v[i.key]!} min={i.min} max={i.max} onChange={(x) => set(i.key, x)} />
                      {i.unit && <span className="text-[0.75rem] text-slate-500">{i.unit}</span>}
                    </div>
                  )}
                </label>
              ))}
            </div>
          </Card>
          {out && (
            <div className="grid gap-4 md:grid-cols-2">
              <Card title="Risultati">
                {out.results.length === 0 && <p className="text-[0.8125rem] text-amber-200">Nessun risultato con questi dati.</p>}
                {out.results.map((r) => (
                  <div key={r.label} className="flex justify-between border-b border-slate-800/60 py-1.5 text-[0.875rem]">
                    <span className="text-slate-400">{r.label}</span>
                    <span className="font-mono text-white">
                      {fmt(r.value, r.digits ?? 2)} {r.unit}
                    </span>
                  </div>
                ))}
                {out.warnings?.map((w) => (
                  <p key={w} className="mt-2 text-[0.8125rem] text-amber-200">
                    {w}
                  </p>
                ))}
              </Card>
              <Card title="Procedimento">
                <div className="space-y-2 text-slate-100">
                  {out.steps.map((s, i) => (
                    <div key={i} className="overflow-x-auto">
                      <Tex tex={s} />
                    </div>
                  ))}
                </div>
              </Card>
              <Card title="Ipotesi" className="md:col-span-1">
                <ul className="space-y-1 text-[0.8125rem] text-slate-400">
                  {out.assumptions.map((a) => (
                    <li key={a}>• {a}</li>
                  ))}
                </ul>
              </Card>
              <Card title="Verifiche mancanti">
                {out.missing.length ? (
                  <ul className="space-y-1 text-[0.8125rem] text-slate-400">
                    {out.missing.map((a) => (
                      <li key={a}>
                        • <Rich text={a} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[0.8125rem] text-slate-500">Nessuna per questo calcolo.</p>
                )}
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function NumInput({ value, onChange, min, max }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  const [t, setT] = useState(String(value).replace('.', ','));
  const commit = () => {
    const x = Number(t.replace(',', '.'));
    if (!Number.isFinite(x) || (min !== undefined && x < min) || (max !== undefined && x > max)) return setT(String(value).replace('.', ','));
    onChange(x);
  };
  return <input value={t} onChange={(e) => setT(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && commit()} inputMode="decimal" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-2 text-white outline-none focus:border-blue-500" />;
}

// ------------------------------------------------------------------ troubleshooting

export function TroubleshootingView() {
  const state = useEa((s) => s.state);
  const update = useEa((s) => s.update);
  const [id, setId] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [cause, setCause] = useState('');
  const [ev, setEv] = useState<TsEvaluation | null>(null);
  const sc = SCENARIOS.find((s) => s.id === id);
  const start = (x: string) => {
    setId(x);
    setDone([]);
    setCause('');
    setEv(null);
  };
  if (!sc)
    return (
      <div className="mx-auto max-w-5xl space-y-4">
        <div>
          <h1 className="text-[1.375rem] font-bold text-white">Troubleshooting</h1>
          <p className="text-[0.8125rem] text-slate-400">Scenari simulati di ricerca guasti: scegli le misure e le ispezioni, leggi gli esiti e individua la causa. La valutazione considera diagnosi, metodo, numero di operazioni e sicurezza. Sono esercizi di ragionamento: sugli impianti reali si lavora solo con qualifica, procedure e DPI.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {SCENARIOS.map((s) => (
            <button key={s.id} onClick={() => start(s.id)} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-left hover:border-blue-500">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[0.9375rem] font-semibold text-white">{s.title}</span>
                {state.ts[s.id] && <span className={`font-mono text-[0.8125rem] ${state.ts[s.id]!.correct ? 'text-emerald-300' : 'text-amber-200'}`}>{state.ts[s.id]!.best}/100</span>}
              </div>
              <p className="mt-1 line-clamp-2 text-[0.8125rem] text-slate-400">{s.context}</p>
            </button>
          ))}
        </div>
      </div>
    );
  const submit = () => {
    const e = evaluateScenario(sc, done, cause);
    setEv(e);
    update((s) => ({ ...s, ts: { ...s.ts, [sc.id]: { best: Math.max(s.ts[sc.id]?.best ?? 0, e.score), at: new Date().toISOString(), correct: (s.ts[sc.id]?.correct ?? false) || e.correct } } }));
  };
  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <button onClick={() => setId(null)} className="text-[0.8125rem] text-blue-300 hover:underline">
        ← Tutti gli scenari
      </button>
      <h1 className="text-[1.375rem] font-bold text-white">{sc.title}</h1>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Situazione">
          <p className="text-[0.875rem] leading-relaxed text-slate-300">{sc.context}</p>
          <div className="mt-3 text-[0.75rem] font-semibold uppercase tracking-wide text-slate-500">Schema</div>
          <ul className="mt-1 space-y-1 font-mono text-[0.78125rem] text-slate-300">
            {sc.schema.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <div className="mt-3 text-[0.75rem] font-semibold uppercase tracking-wide text-slate-500">Sintomi</div>
          <ul className="mt-1 space-y-1 text-[0.8125rem] text-slate-300">
            {sc.symptoms.map((x) => (
              <li key={x}>• {x}</li>
            ))}
          </ul>
        </Card>
        <Card title={`Strumenti e verifiche (${done.length} operazioni)`}>
          <div className="space-y-2">
            {sc.actions.map((a) => {
              const did = done.includes(a.id);
              return (
                <div key={a.id} className={`rounded-lg border p-2 ${did ? 'border-slate-600 bg-slate-950/60' : 'border-slate-800'}`}>
                  <button disabled={did || !!ev} onClick={() => setDone((d) => [...d, a.id])} className="w-full text-left text-[0.8125rem] text-slate-100 disabled:cursor-default">
                    {did ? '✓ ' : '▸ '}
                    {a.label}
                  </button>
                  {did && (
                    <p className={`mt-1 text-[0.8125rem] ${a.unsafe ? 'text-red-300' : 'text-blue-200'}`}>
                      {a.unsafe && <ShieldAlert size={13} className="mr-1 inline" />}
                      <Rich text={a.result} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
      <Card title="Diagnosi">
        <div className="grid gap-2 sm:grid-cols-2">
          {sc.causes.map((c) => (
            <label key={c.id} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-[0.875rem] ${cause === c.id ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-slate-700 text-slate-300'}`}>
              <input type="radio" className="accent-blue-500" checked={cause === c.id} disabled={!!ev} onChange={() => setCause(c.id)} />
              {c.label}
            </label>
          ))}
        </div>
        {!ev ? (
          <button disabled={!cause} onClick={submit} className="mt-3 rounded-md bg-blue-600 px-4 py-2 text-[0.875rem] font-semibold text-white hover:bg-blue-500 disabled:opacity-40">
            Conferma la diagnosi
          </button>
        ) : (
          <div className="mt-4 space-y-2">
            <div className="flex flex-wrap items-center gap-4">
              <span className={`font-mono text-[2rem] font-bold ${ev.correct ? 'text-emerald-300' : 'text-amber-300'}`}>{ev.score}/100</span>
              <span className="text-[0.8125rem] text-slate-400">
                Diagnosi {ev.correct ? 'corretta (50)' : 'errata (0)'} · metodo {ev.method}/30 · sicurezza {ev.safety}/20 · {ev.operations} operazioni
              </span>
            </div>
            {ev.notes.map((n) => (
              <p key={n} className="text-[0.8125rem] text-amber-200">
                {n}
              </p>
            ))}
            <p className="text-[0.875rem] leading-relaxed text-slate-300">
              <Rich text={sc.explanation} />
            </p>
            <button onClick={() => start(sc.id)} className="rounded-md border border-slate-700 px-3 py-1.5 text-[0.8125rem] text-slate-200 hover:bg-slate-800">
              Riprova
            </button>
          </div>
        )}
      </Card>
    </div>
  );
}

// ------------------------------------------------------------------ simboli dei componenti

export function ComponentSymbol({ id, size = 64 }: { id: SymbolId; size?: number }) {
  const st = { fill: 'none', stroke: '#cbd5e1', strokeWidth: 2 } as const;
  const t = (x: number, y: number, s: string, fs = 11) => (
    <text x={x} y={y} textAnchor="middle" fontSize={fs} fill="#cbd5e1" fontFamily="ui-sans-serif, system-ui">
      {s}
    </text>
  );
  let body: JSX.Element;
  switch (id) {
    case 'mcb':
    case 'rcbo':
    case 'switch':
      body = (
        <>
          <path d="M32,6 V22 M32,44 V58" {...st} />
          <path d="M32,44 L44,22" {...st} />
          {id !== 'switch' && <rect x={22} y={26} width={8} height={8} {...st} />}
          {id === 'rcbo' && <ellipse cx={32} cy={50} rx={10} ry={4} {...st} />}
        </>
      );
      break;
    case 'rcd':
      body = (
        <>
          <path d="M32,6 V22 M32,44 V58 M32,44 L44,22" {...st} />
          <ellipse cx={32} cy={50} rx={11} ry={4.5} {...st} />
          {t(50, 52, 'Δ', 10)}
        </>
      );
      break;
    case 'fuse':
      body = (
        <>
          <rect x={24} y={16} width={16} height={32} {...st} />
          <path d="M32,6 V58" {...st} />
        </>
      );
      break;
    case 'contactor':
    case 'relay':
    case 'timer':
    case 'thermal':
      body = (
        <>
          <rect x={16} y={20} width={32} height={24} {...st} />
          <path d="M32,6 V20 M32,44 V58" {...st} />
          {id === 'thermal' && <path d="M22,34 h6 v-6 h8 v6 h6" {...st} />}
          {id === 'timer' && t(32, 37, '⌛', 12)}
          {id === 'contactor' && t(32, 37, 'KM', 10)}
          {id === 'relay' && t(32, 37, 'K', 11)}
        </>
      );
      break;
    case 'motor':
      body = (
        <>
          <circle cx={32} cy={32} r={18} {...st} />
          {t(32, 31, 'M', 13)}
          {t(32, 44, '3~', 9)}
        </>
      );
      break;
    case 'transformer':
    case 'ta':
      body = (
        <>
          <circle cx={32} cy={24} r={12} {...st} />
          <circle cx={32} cy={40} r={12} {...st} />
          {id === 'ta' && <path d="M8,32 H56" {...st} />}
        </>
      );
      break;
    case 'spd':
      body = (
        <>
          <rect x={24} y={14} width={16} height={28} {...st} />
          <path d="M32,4 V14 M32,42 V52 M24,52 H40 M27,56 H37" {...st} />
          <path d="M36,18 L28,28 H36 L28,38" {...st} />
        </>
      );
      break;
    case 'meter':
      body = (
        <>
          <rect x={14} y={14} width={36} height={36} {...st} />
          {t(32, 36, 'kWh', 10)}
        </>
      );
      break;
    case 'lamp':
      body = (
        <>
          <circle cx={32} cy={32} r={14} {...st} />
          <path d="M22,22 L42,42 M42,22 L22,42" {...st} />
        </>
      );
      break;
    case 'socket':
      body = (
        <>
          <path d="M16,40 A16,16 0 0 1 48,40" {...st} />
          <path d="M32,24 V12 M16,40 H48" {...st} />
        </>
      );
      break;
    case 'pushbutton':
      body = (
        <>
          <path d="M14,44 H26 M38,44 H50 M24,36 H40 M32,36 V18 M26,18 H38" {...st} />
        </>
      );
      break;
    case 'deviator':
      body = (
        <>
          <path d="M10,32 H24 L46,20 M46,20 H56 M46,44 H56" {...st} />
          <circle cx={24} cy={32} r={2} fill="#cbd5e1" />
        </>
      );
      break;
    case 'plc':
      body = (
        <>
          <rect x={10} y={16} width={44} height={32} rx={2} {...st} />
          {t(32, 36, 'PLC', 11)}
        </>
      );
      break;
    case 'sensor':
      body = (
        <>
          <rect x={18} y={18} width={28} height={28} {...st} />
          <path d="M46,24 L54,24 M46,32 L56,32 M46,40 L54,40" {...st} />
          <path d="M24,32 L30,26 V38 Z" fill="#cbd5e1" />
        </>
      );
      break;
    case 'capacitor':
      body = <path d="M32,6 V26 M20,26 H44 M20,36 H44 M32,36 V58" {...st} />;
      break;
    case 'resistor':
      body = <path d="M32,6 V16 M32,48 V58 M24,16 H40 V48 H24 Z" {...st} />;
      break;
    case 'inductor':
      body = <path d="M32,6 V14 q10,4 0,9 q10,4 0,9 q10,4 0,9 q10,4 0,9 V58" {...st} />;
      break;
    case 'battery':
      body = <path d="M32,6 V24 M18,24 H46 M24,30 H40 M18,36 H46 M24,42 H40 M32,42 V58" {...st} />;
      break;
    case 'inverter':
    case 'ups':
      body = (
        <>
          <rect x={12} y={14} width={40} height={36} {...st} />
          <path d="M12,50 L52,14" {...st} />
          {t(22, 28, id === 'ups' ? '≈' : '=', 12)}
          {t(42, 44, '~', 12)}
        </>
      );
      break;
    case 'earth':
      body = <path d="M32,6 V34 M18,34 H46 M23,40 H41 M28,46 H36" {...st} />;
      break;
    case 'terminal':
      body = (
        <>
          <rect x={10} y={24} width={44} height={16} {...st} />
          {[18, 28, 38, 48].map((x) => <circle key={x} cx={x} cy={32} r={3} {...st} />)}
        </>
      );
      break;
    case 'diode':
      body = <path d="M32,6 V22 M22,22 H42 L32,38 Z M22,38 H42 M32,38 V58" {...st} />;
      break;
    case 'smoke':
      body = (
        <>
          <circle cx={32} cy={32} r={18} {...st} />
          <path d="M24,38 q4,-8 8,0 q4,8 8,0" {...st} />
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      {body}
    </svg>
  );
}

// ------------------------------------------------------------------ enciclopedia

export function ComponentsView() {
  const state = useEa((s) => s.state);
  const update = useEa((s) => s.update);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<ComponentCategory | 'Tutte' | 'Preferiti'>('Tutte');
  const [open, setOpen] = useState<string | null>(null);
  const cats = ['Tutte', 'Preferiti', ...new Set(COMPONENTS.map((c) => c.category))] as const;
  const list = COMPONENTS.filter((c) => (cat === 'Tutte' ? true : cat === 'Preferiti' ? state.favorites.includes(`comp:${c.id}`) : c.category === cat)).filter((c) =>
    q ? `${c.name} ${c.function} ${c.category}`.toLowerCase().includes(q.toLowerCase()) : true,
  );
  const sel = COMPONENTS.find((c) => c.id === open);
  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div>
        <h1 className="text-[1.375rem] font-bold text-white">Enciclopedia dei componenti</h1>
        <p className="text-[0.8125rem] text-slate-400">Descrizioni generali con simbolo, funzionamento e criteri di scelta. Le caratteristiche di un prodotto preciso si leggono sul datasheet del costruttore.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <Search size={15} className="absolute left-2.5 top-2.5 text-slate-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cerca un componente" className="w-64 rounded-lg border border-slate-700 bg-slate-950 py-2 pl-8 pr-3 text-[0.875rem] text-white outline-none focus:border-blue-500" />
        </div>
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`rounded-full px-3 py-1 text-[0.75rem] ${cat === c ? 'bg-blue-600 text-white' : 'border border-slate-700 text-slate-300 hover:bg-slate-800'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="grid content-start gap-2 sm:grid-cols-2">
          {list.map((c) => (
            <button key={c.id} onClick={() => setOpen(c.id)} className={`flex items-center gap-3 rounded-xl border p-3 text-left ${open === c.id ? 'border-blue-500 bg-blue-500/10' : 'border-slate-800 bg-slate-900/60 hover:border-slate-600'}`}>
              <ComponentSymbol id={c.symbol} size={40} />
              <div className="min-w-0">
                <div className="text-[0.875rem] font-semibold text-white">{c.name}</div>
                <div className="text-[0.6875rem] text-slate-500">{c.category}</div>
              </div>
            </button>
          ))}
          {list.length === 0 && <p className="text-[0.8125rem] text-slate-500">Nessun componente.</p>}
        </div>
        {sel ? (
          <Card
            title={sel.name}
            right={
              <button onClick={() => update((s) => toggleFavorite(s, `comp:${sel.id}`))} aria-label="Preferito" className="rounded p-1 hover:bg-slate-800">
                <Star size={18} className={state.favorites.includes(`comp:${sel.id}`) ? 'fill-amber-300 text-amber-300' : 'text-slate-500'} />
              </button>
            }
          >
            <div className="flex gap-4">
              <div className="shrink-0 rounded-lg bg-slate-950 p-2">
                <ComponentSymbol id={sel.symbol} size={88} />
              </div>
              <p className="text-[0.875rem] leading-relaxed text-slate-200">{sel.function}</p>
            </div>
            <Sec t="Come funziona" items={[sel.working]} />
            <Sec t="Caratteristiche principali" items={sel.specs} />
            <Sec t="Marcature" items={sel.markings} />
            <Sec t="Applicazioni" items={sel.applications} />
            <Sec t="Criteri di scelta" items={sel.choice} />
            <Sec t="Guasti comuni" items={sel.faults} />
            <Sec t="Differenze" items={[sel.differences]} />
            {sel.labId && <p className="mt-3 text-[0.75rem] text-slate-500">Lo trovi anche nel catalogo del Laboratorio, con la sua scheda e la simulazione.</p>}
          </Card>
        ) : (
          <Card>
            <p className="text-[0.875rem] text-slate-400">Seleziona un componente per la scheda completa.</p>
          </Card>
        )}
      </div>
    </div>
  );
}

const Sec = ({ t, items }: { t: string; items: string[] }) => (
  <div className="mt-3">
    <div className="text-[0.75rem] font-semibold uppercase tracking-wide text-slate-500">{t}</div>
    <ul className="mt-1 space-y-1 text-[0.8125rem] leading-relaxed text-slate-300">
      {items.map((i) => (
        <li key={i}>
          {items.length > 1 ? '• ' : ''}
          <Rich text={i} />
        </li>
      ))}
    </ul>
  </div>
);

// ------------------------------------------------------------------ traguardi

export function AchievementsView() {
  const state = useEa((s) => s.state);
  const lv = techLevel(state);
  const bs = badges(state);
  const mods = completedModules(state);
  const cert = (mid: string) => {
    const m = MODULES.find((x) => x.id === mid)!;
    const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape' });
    doc.setDrawColor(37, 99, 235).setLineWidth(1.2).rect(12, 12, 273, 186);
    doc.setFont('helvetica', 'bold').setFontSize(26).setTextColor(20, 24, 32).text('Attestato interno di completamento', 148.5, 60, { align: 'center' });
    doc.setFont('helvetica', 'normal').setFontSize(14).text(pdfSafe(`Modulo ${m.n}: ${m.title}`), 148.5, 82, { align: 'center' });
    doc.setFontSize(11).setTextColor(95, 100, 110).text(pdfSafe(`Electro Academy (ElectroLab) - ${new Date().toLocaleDateString('it-IT')}`), 148.5, 98, { align: 'center' });
    doc.text(pdfSafe('Tutte le lezioni e gli esami del modulo superati con la soglia impostata nell\'app.'), 148.5, 110, { align: 'center' });
    doc.setFontSize(9).text(pdfSafe('Attestato interno di studio: non è una qualifica professionale riconosciuta né un titolo abilitante.'), 148.5, 180, { align: 'center' });
    doc.save(`attestato_modulo_${m.n}.pdf`);
  };
  const progress = lv.next ? (lv.xp - LEVELS[lv.n - 1]!.xp) / (lv.next - LEVELS[lv.n - 1]!.xp) : 1;
  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <h1 className="text-[1.375rem] font-bold text-white">Traguardi</h1>
      <Card>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[0.75rem] text-slate-400">Livello {lv.n}</div>
            <div className="text-[1.25rem] font-bold text-white">{lv.label}</div>
          </div>
          <div className="text-right font-mono text-[1.25rem] text-blue-300">{lv.xp.toLocaleString('it-IT')} XP</div>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full rounded-full bg-blue-500" style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
        <p className="mt-2 text-[0.75rem] text-slate-500">
          {lv.next ? `${(lv.next - lv.xp).toLocaleString('it-IT')} XP al livello successivo. ` : ''}Punti: 1 al minuto di studio, 10 per risposta d’esame giusta, 50 per sessione superata, 30 per guasto risolto, 5 per flashcard giusta, 10 per sessione in cantiere.
        </p>
      </Card>
      <Card title="Badge">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {bs.map((b) => (
            <div key={b.id} className={`flex items-center gap-3 rounded-lg border p-3 ${b.earned ? 'border-amber-400/40 bg-amber-400/10' : 'border-slate-800 opacity-60'}`}>
              <Award size={24} className={b.earned ? 'text-amber-300' : 'text-slate-600'} />
              <div>
                <div className="text-[0.875rem] font-semibold text-white">{b.label}</div>
                <div className="text-[0.75rem] text-slate-400">{b.description}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Attestati dei moduli">
        {mods.length === 0 ? (
          <p className="text-[0.8125rem] text-slate-400">Completa tutte le sessioni di un modulo per scaricare l’attestato interno.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {mods.map((m) => (
              <button key={m} onClick={() => cert(m)} className="flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-[0.8125rem] font-semibold text-white hover:bg-blue-500">
                <FileDown size={14} /> Modulo {MODULES.find((x) => x.id === m)!.n}
              </button>
            ))}
          </div>
        )}
        <p className="mt-2 text-[0.75rem] text-slate-500">Gli attestati sono interni all’app: non sono qualifiche professionali riconosciute.</p>
      </Card>
    </div>
  );
}

