import type { Question } from './types';

/**
 * Correzione deterministica delle risposte. Le numeriche accettano la virgola decimale, i prefissi SI
 * (2,2 kW = 2200 W, 50 mA = 0,05 A) e una tolleranza relativa; senza unità si assume quella attesa.
 */

const PREFIX: Record<string, number> = { G: 1e9, M: 1e6, k: 1e3, h: 1e2, c: 1e-2, m: 1e-3, µ: 1e-6, u: 1e-6, n: 1e-9, p: 1e-12 };

/** Unità equivalenti scritte in modi diversi. */
const ALIASES: Record<string, string> = { ohm: 'Ω', ohms: 'Ω', 'Ω': 'Ω', 'ω': 'Ω', VAr: 'var', VAR: 'var', Var: 'var', gradi: '°', deg: '°', 'mm2': 'mm²', 'mm^2': 'mm²' };

const norm = (u: string) => ALIASES[u] ?? u;

export interface Parsed {
  value: number;
  /** Unità riconosciuta (dopo il prefisso), '' se assente */
  unit: string;
}

/** Interpreta «2,2 kW», «2200», «0.05A», «1,2e3 Ω». null se non è un numero. */
export function parseQuantity(input: string): Parsed | null {
  const s = input.trim().replace(/\s+/g, ' ');
  const m = /^([-+]?\d+(?:[.,]\d+)?(?:[eE][-+]?\d+)?)\s*(.*)$/.exec(s);
  if (!m) return null;
  const value = Number(m[1]!.replace(',', '.'));
  if (!Number.isFinite(value)) return null;
  return { value, unit: m[2]!.trim() };
}

/** Valore nell'unità attesa, oppure null se l'unità scritta non è compatibile. */
export function toExpected(input: string, expected: string): number | null {
  const p = parseQuantity(input);
  if (!p) return null;
  const exp = norm(expected);
  const u = norm(p.unit);
  if (!u || u === exp) return p.value;
  // Prefisso + unità attesa (kW, mA, µF, kΩ…)
  const pre = u.slice(0, 1);
  const rest = norm(u.slice(1));
  if (PREFIX[pre] !== undefined && rest === exp) return p.value * PREFIX[pre]!;
  // L'unità attesa ha già un prefisso (kWh, mA, ms, MJ): si riporta alla base comune.
  const expPre = exp.slice(0, 1);
  const expBase = exp.slice(1);
  if (PREFIX[expPre] !== undefined && expBase) {
    const k = PREFIX[expPre]!;
    if (u === expBase) return p.value / k;
    if (PREFIX[pre] !== undefined && rest === expBase) return (p.value * PREFIX[pre]!) / k;
  }
  return null;
}

export type Verdict = 'correct' | 'wrong' | 'missing';

/** Risposta data: indice (mc), booleano (tf) o testo (num). */
export type Answer = number | boolean | string | null | undefined;

export function grade(q: Question, a: Answer): Verdict {
  if (a === null || a === undefined || a === '') return 'missing';
  if (q.type === 'mc') return a === q.answer ? 'correct' : 'wrong';
  if (q.type === 'tf') return a === q.answer ? 'correct' : 'wrong';
  const v = toExpected(String(a), q.unit);
  if (v === null) return 'wrong';
  const tol = q.tol ?? 0.02;
  const ok = q.answer === 0 ? Math.abs(v) < 1e-9 : Math.abs(v - q.answer) <= Math.abs(q.answer) * tol;
  return ok ? 'correct' : 'wrong';
}

/** Voto in centesimi, arrotondato all'intero. */
export const scoreOf = (correct: number, total: number) => (total ? Math.round((correct / total) * 100) : 0);

export function fmtAnswer(q: Question): string {
  if (q.type === 'mc') return q.options[q.answer]!;
  if (q.type === 'tf') return q.answer ? 'Vero' : 'Falso';
  const v = q.answer;
  const s = Math.abs(v) >= 1000 || Math.abs(v) < 0.01 ? v.toLocaleString('it-IT', { maximumSignificantDigits: 4 }) : v.toLocaleString('it-IT', { maximumFractionDigits: 3 });
  return `${s}${q.unit ? ` ${q.unit}` : ''}`;
}
