import { emitPersist, storageKey } from '../../persistence/space';
import { reviewScope, SESSIONS, SKILLS, type Session, type SkillId } from './curriculum';
import { lessonContent } from './index';
import type { Question } from './types';

/**
 * Progressi di Electro Academy: minuti di studio per giorno, lezioni ed esami, ripasso a intervalli,
 * ultimi errori, impostazioni. Tutto calcolato da quello che lo studente ha fatto davvero: le competenze
 * vengono dalle verifiche, non dalle lezioni aperte.
 */

export const INTERVALS = [1, 3, 7, 14, 30] as const;

export interface ReviewItem {
  /** Livello raggiunto (0 = da rivedere domani) */
  box: number;
  due: string;
  seen: number;
  correct: number;
  /** Esito dell'ultima risposta */
  last: boolean;
  lastAt: string;
}

export type ExamKind = 'lesson' | 'week' | 'module' | 'recovery' | 'review';

export interface Attempt {
  id: string;
  kind: ExamKind;
  /** Sessione di riferimento (lezione o ripasso settimanale) */
  scope: string;
  at: string;
  score: number;
  correct: number;
  wrong: number;
  missing: number;
  total: number;
  passed: boolean;
  durationS: number;
  wrongIds: string[];
}

export interface EaState {
  version: 1;
  settings: { passScore: number; dailyGoalMin: number };
  /** Minuti di studio per giorno (AAAA-MM-GG) */
  minutes: Record<string, number>;
  /** Lezioni aperte e completate (esame superato) */
  lessons: Record<string, { opened: string; done?: string }>;
  attempts: Attempt[];
  review: Record<string, ReviewItem>;
  /** Ultimi errori: domanda e momento */
  errors: { qid: string; at: string }[];
  /** Ultima sessione aperta */
  current: string;
  updated: string;
}

const KEY = 'electrolab.ea.v1';

const pad = (n: number) => String(n).padStart(2, '0');
export const today = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export function addDays(iso: string, n: number): string {
  const [y, m, g] = iso.split('-').map(Number) as [number, number, number];
  const d = new Date(Date.UTC(y, m - 1, g + n));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

export function emptyState(): EaState {
  return { version: 1, settings: { passScore: 85, dailyGoalMin: 60 }, minutes: {}, lessons: {}, attempts: [], review: {}, errors: [], current: SESSIONS[0]!.id, updated: '' };
}

export function normalizeState(raw: unknown): EaState {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;
  const o = raw as Partial<EaState>;
  return {
    ...base,
    ...o,
    version: 1,
    settings: { ...base.settings, ...(o.settings ?? {}) },
    minutes: o.minutes && typeof o.minutes === 'object' ? o.minutes : {},
    lessons: o.lessons && typeof o.lessons === 'object' ? o.lessons : {},
    attempts: Array.isArray(o.attempts) ? o.attempts : [],
    review: o.review && typeof o.review === 'object' ? o.review : {},
    errors: Array.isArray(o.errors) ? o.errors : [],
  };
}

export function loadState(): EaState {
  try {
    return normalizeState(JSON.parse(localStorage.getItem(storageKey(KEY)) ?? 'null'));
  } catch {
    return emptyState();
  }
}

export function saveState(s: EaState, sync = true): EaState {
  const next = { ...s, updated: new Date().toISOString() };
  try {
    localStorage.setItem(storageKey(KEY), JSON.stringify(next));
  } catch {
    /* memoria locale non disponibile */
  }
  if (sync) emitPersist({ type: 'ea', data: next });
  return next;
}

/** Unione di due copie (browser e account): minuti massimi per giorno, tentativi senza doppioni, ripasso più avanzato. */
export function mergeStates(a: EaState | null, b: EaState | null): EaState {
  if (!a) return b ?? emptyState();
  if (!b) return a;
  const newer = a.updated >= b.updated ? a : b;
  const minutes: Record<string, number> = { ...a.minutes };
  for (const [d, m] of Object.entries(b.minutes)) minutes[d] = Math.max(minutes[d] ?? 0, m);
  const lessons = { ...a.lessons };
  for (const [k, v] of Object.entries(b.lessons)) lessons[k] = { opened: [lessons[k]?.opened, v.opened].filter(Boolean).sort()[0]!, done: [lessons[k]?.done, v.done].filter(Boolean).sort()[0] };
  const ids = new Set(a.attempts.map((x) => x.id));
  const attempts = [...a.attempts, ...b.attempts.filter((x) => !ids.has(x.id))].sort((x, y) => (x.at < y.at ? -1 : 1));
  const review = { ...a.review };
  for (const [k, v] of Object.entries(b.review)) if (!review[k] || v.seen > review[k]!.seen) review[k] = v;
  const errors = [...a.errors, ...b.errors].sort((x, y) => (x.at < y.at ? 1 : -1)).filter((e, i, arr) => arr.findIndex((x) => x.qid === e.qid && x.at === e.at) === i).slice(0, 40);
  return { ...newer, minutes, lessons, attempts, review, errors };
}

// ------------------------------------------------------------------ tempo di studio

export function addMinutes(s: EaState, min: number, day = today()): EaState {
  return { ...s, minutes: { ...s.minutes, [day]: Math.round(((s.minutes[day] ?? 0) + min) * 100) / 100 } };
}

export const totalMinutes = (s: EaState) => Object.values(s.minutes).reduce((a, b) => a + b, 0);

/** Giorni consecutivi con almeno 5 minuti di studio, fino a oggi (o a ieri se oggi non si è ancora studiato). */
export function streak(s: EaState, now = today()): number {
  const ok = (d: string) => (s.minutes[d] ?? 0) >= 5;
  let d = ok(now) ? now : addDays(now, -1);
  let n = 0;
  while (ok(d)) {
    n++;
    d = addDays(d, -1);
  }
  return n;
}

/** Minuti degli ultimi n giorni, dal più vecchio a oggi. */
export function lastDays(s: EaState, n: number, now = today()): { day: string; min: number }[] {
  return Array.from({ length: n }, (_, i) => {
    const day = addDays(now, i - n + 1);
    return { day, min: s.minutes[day] ?? 0 };
  });
}

// ------------------------------------------------------------------ percorso

export const isDone = (s: EaState, id: string) => !!s.lessons[id]?.done;
export const completion = (s: EaState) => SESSIONS.filter((x) => isDone(s, x.id)).length / SESSIONS.length;

/** Domande d'esame di una sessione: della lezione, o di tutte le lezioni (con contenuto) della settimana o del modulo. */
export function examQuestions(session: Session): Question[] {
  if (session.kind === 'lesson') return lessonContent(session.id)?.exam ?? [];
  const pool = reviewScope(session).flatMap((x) => lessonContent(x.id)?.exam ?? []);
  // Esame settimanale: 12 domande; di modulo: 20, a rotazione su tutte le lezioni.
  const n = session.moduleExam ? 20 : 12;
  return spread(pool, n);
}

/** Sceglie n domande distribuite uniformemente nell'elenco (deterministico). */
function spread<T>(arr: T[], n: number): T[] {
  if (arr.length <= n) return arr;
  return Array.from({ length: n }, (_, i) => arr[Math.floor((i * arr.length) / n)]!);
}

export const hasContent = (session: Session) => (session.kind === 'lesson' ? !!lessonContent(session.id) : examQuestions(session).length > 0);

/** Prossima sessione da fare: la prima non completata con contenuto disponibile. */
export function nextSession(s: EaState): Session | null {
  return SESSIONS.find((x) => !isDone(s, x.id) && hasContent(x)) ?? null;
}

/** Sessione del giorno nel calendario del percorso: la prima non completata (anche se il contenuto non è pronto). */
export const plannedSession = (s: EaState): Session => SESSIONS.find((x) => !isDone(s, x.id)) ?? SESSIONS[SESSIONS.length - 1]!;

/** Prossimo esame settimanale o di modulo non superato. */
export const nextExam = (s: EaState): Session | null => SESSIONS.find((x) => x.kind === 'review' && !isDone(s, x.id)) ?? null;

// ------------------------------------------------------------------ esami e ripasso

const newId = () => `a${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export interface ExamResult {
  attempt: Attempt;
  state: EaState;
}

/** Registra un esame: tentativo, ripasso delle domande, errori, completamento della sessione. */
export function recordExam(
  s: EaState,
  kind: ExamKind,
  scope: string,
  results: { qid: string; verdict: 'correct' | 'wrong' | 'missing' }[],
  durationS: number,
  now = new Date(),
): ExamResult {
  const day = today(now);
  const correct = results.filter((r) => r.verdict === 'correct').length;
  const wrong = results.filter((r) => r.verdict === 'wrong').length;
  const missing = results.length - correct - wrong;
  const score = results.length ? Math.round((correct / results.length) * 100) : 0;
  const passed = score >= s.settings.passScore;
  const attempt: Attempt = { id: newId(), kind, scope, at: now.toISOString(), score, correct, wrong, missing, total: results.length, passed, durationS: Math.round(durationS), wrongIds: results.filter((r) => r.verdict !== 'correct').map((r) => r.qid) };
  const review = { ...s.review };
  for (const r of results) review[r.qid] = nextReview(review[r.qid], r.verdict === 'correct', day, now.toISOString());
  const errors = [...results.filter((r) => r.verdict !== 'correct').map((r) => ({ qid: r.qid, at: now.toISOString() })), ...s.errors].slice(0, 40);
  const lessons = { ...s.lessons };
  if (passed && (kind === 'lesson' || kind === 'week' || kind === 'module')) lessons[scope] = { opened: lessons[scope]?.opened ?? day, done: lessons[scope]?.done ?? day };
  return { attempt, state: { ...s, attempts: [...s.attempts, attempt], review, errors, lessons } };
}

/** Giusto → intervallo successivo (1, 3, 7, 14, 30 giorni); sbagliato → si riparte da domani. */
export function nextReview(prev: ReviewItem | undefined, ok: boolean, day = today(), at = new Date().toISOString()): ReviewItem {
  const box = ok ? Math.min(INTERVALS.length, (prev?.box ?? 0) + 1) : 0;
  const due = addDays(day, ok ? INTERVALS[box - 1]! : 1);
  return { box, due, seen: (prev?.seen ?? 0) + 1, correct: (prev?.correct ?? 0) + (ok ? 1 : 0), last: ok, lastAt: at };
}

export const dueReviews = (s: EaState, now = today()) => Object.entries(s.review).filter(([, r]) => r.due <= now).map(([id]) => id);

// ------------------------------------------------------------------ competenze

export interface SkillStat {
  id: SkillId;
  label: string;
  /** Padronanza 0..100 dalle ultime risposte alle domande delle lezioni di questa competenza */
  mastery: number | null;
  answered: number;
  total: number;
  lessonsDone: number;
  lessonsTotal: number;
  toRecover: string[];
  lastCheck: string | null;
}

const lessonOfQuestion = (qid: string) => qid.replace(/-(q|e)\d+$/, '');

export function skillStats(s: EaState): SkillStat[] {
  return SKILLS.map(({ id, label }) => {
    const ses = SESSIONS.filter((x) => x.kind === 'lesson' && x.skill === id);
    const qids = ses.flatMap((x) => lessonContent(x.id)?.exam.map((q) => q.id) ?? []);
    const answered = qids.filter((q) => s.review[q]);
    // Padronanza: quota di domande verificate la cui ultima risposta è giusta (la copertura è a parte: answered/total).
    const mastery = answered.length ? Math.round((answered.filter((q) => s.review[q]!.last).length / answered.length) * 100) : null;
    const toRecover = [...new Set(answered.filter((q) => !s.review[q]!.last).map(lessonOfQuestion))];
    const times = answered.map((q) => s.review[q]!.lastAt).sort();
    return { id, label, mastery, answered: answered.length, total: qids.length, lessonsDone: ses.filter((x) => isDone(s, x.id)).length, lessonsTotal: ses.length, toRecover, lastCheck: times[times.length - 1] ?? null };
  });
}

/** Livello indicativo dal punteggio d'esame medio e dalle lezioni superate. */
export function techLevel(s: EaState): { n: number; label: string } {
  const LEVELS = ['Apprendista', 'Elettricista junior', 'Tecnico elettrico', 'Tecnico industriale', 'Tecnico di automazione', 'Specialista IT/OT'];
  const done = SESSIONS.filter((x) => isDone(s, x.id)).length;
  const n = Math.min(LEVELS.length - 1, Math.floor((done / SESSIONS.length) * LEVELS.length));
  return { n: n + 1, label: LEVELS[n]! };
}
