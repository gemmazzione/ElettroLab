import { describe, expect, it } from 'vitest';
import { MODULES, SESSIONS, TOTAL_WEEKS } from '../curriculum';
import { grade, parseQuantity, toExpected } from '../grading';
import { allQuestions, LESSONS, lessonContent } from '../index';
import { addDays, completion, dueReviews, emptyState, examQuestions, mergeStates, nextReview, nextSession, recordExam, skillStats, streak } from '../progress';
import { TIPS } from '../tips';

describe('Electro Academy: percorso', () => {
  it('26 settimane e 182 sessioni, 6 lezioni e un ripasso per settimana', () => {
    expect(SESSIONS.length).toBe(182);
    expect(Math.max(...SESSIONS.map((s) => s.week))).toBe(TOTAL_WEEKS);
    expect(SESSIONS.filter((s) => s.kind === 'review').length).toBe(26);
    expect(new Set(SESSIONS.map((s) => s.id)).size).toBe(182);
    expect(MODULES.length).toBe(10);
  });
  it('i moduli 1, 2 e 3 hanno tutte le lezioni con contenuto completo', () => {
    const full = SESSIONS.filter((s) => s.kind === 'lesson' && ['m1', 'm2', 'm3'].includes(s.moduleId));
    expect(full.length).toBe(54);
    for (const s of full) {
      const l = lessonContent(s.id);
      expect(l, s.id).toBeTruthy();
      for (const k of ['objectives', 'review', 'theory', 'physics', 'formulas', 'examples', 'site', 'mistakes', 'tips', 'exercises', 'summary', 'exam'] as const) expect(l![k].length, `${s.id}.${k}`).toBeGreaterThan(0);
      expect(l!.exam.length, `${s.id} esame`).toBeGreaterThanOrEqual(5);
    }
    // ogni lezione con contenuto corrisponde a una sessione del percorso, senza duplicati
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
    for (const l of LESSONS) expect(SESSIONS.some((s) => s.id === l.id), l.id).toBe(true);
  });
  it('almeno 100 domande, risposte coerenti; almeno 40 chicche', () => {
    const qs = allQuestions();
    expect(qs.length).toBeGreaterThanOrEqual(100);
    for (const { q } of qs) {
      if (q.type === 'mc') expect(q.answer).toBeLessThan(q.options.length);
      if (q.type === 'num') expect(Number.isFinite(q.answer)).toBe(true);
    }
    expect(new Set(qs.map((x) => x.q.id)).size).toBe(qs.length);
    expect(TIPS.length).toBeGreaterThanOrEqual(40);
  });
});

describe('Electro Academy: correzione numerica', () => {
  it('virgola, prefissi e unità equivalenti', () => {
    expect(parseQuantity('2,2 kW')).toEqual({ value: 2.2, unit: 'kW' });
    expect(toExpected('2,2 kW', 'W')).toBeCloseTo(2200);
    expect(toExpected('50 mA', 'A')).toBeCloseTo(0.05);
    expect(toExpected('0,05 A', 'mA')).toBeCloseTo(50);
    expect(toExpected('3 kWh', 'Wh')).toBeCloseTo(3000);
    expect(toExpected('3000 Wh', 'kWh')).toBeCloseTo(3);
    expect(toExpected('7,2 MJ', 'J')).toBeCloseTo(7.2e6);
    expect(toExpected('12 ohm', 'Ω')).toBe(12);
    expect(toExpected('12 V', 'A')).toBeNull();
  });
  it('tolleranza e risposte mancanti', () => {
    const q = { id: 'x', type: 'num' as const, q: '', explain: '', answer: 325.3, unit: 'V' };
    expect(grade(q, '325')).toBe('correct');
    expect(grade(q, '0,325 kV')).toBe('correct');
    expect(grade(q, '230')).toBe('wrong');
    expect(grade(q, '')).toBe('missing');
    const tf = { id: 'y', type: 'tf' as const, q: '', explain: '', answer: false };
    expect(grade(tf, false)).toBe('correct');
    expect(grade(tf, null)).toBe('missing');
  });
  it('le soluzioni delle domande numeriche passano la propria correzione', () => {
    for (const { q } of allQuestions()) if (q.type === 'num') expect(grade(q, `${q.answer} ${q.unit}`.trim()), q.id).toBe('correct');
  });
});

describe('Electro Academy: progressi', () => {
  it('esame: voto, soglia 85, sessione completata, ripasso ed errori', () => {
    const s = emptyState();
    const qs = examQuestions(SESSIONS[0]!);
    const res = qs.map((q, i) => ({ qid: q.id, verdict: (i === 0 ? 'wrong' : 'correct') as 'wrong' | 'correct' }));
    const { attempt, state } = recordExam(s, 'lesson', SESSIONS[0]!.id, res, 120, new Date('2026-12-02T10:00:00'));
    expect(attempt.score).toBe(Math.round((6 / 7) * 100));
    expect(attempt.passed).toBe(true);
    expect(state.lessons[SESSIONS[0]!.id]!.done).toBe('2026-12-02');
    expect(state.errors[0]!.qid).toBe(qs[0]!.id);
    expect(state.review[qs[0]!.id]!.due).toBe('2026-12-03');
    expect(state.review[qs[1]!.id]!.due).toBe('2026-12-03');
    expect(nextSession(state)!.id).toBe(SESSIONS[1]!.id);
    expect(completion(state)).toBeCloseTo(1 / 182);
    const sk = skillStats(state).find((x) => x.id === 'elettrotecnica')!;
    expect(sk.answered).toBe(7);
    expect(sk.mastery).toBe(86);
    expect(sk.toRecover).toEqual([SESSIONS[0]!.id]);
  });
  it('sotto soglia: non completata', () => {
    const qs = examQuestions(SESSIONS[0]!);
    const { attempt, state } = recordExam(emptyState(), 'lesson', SESSIONS[0]!.id, qs.map((q) => ({ qid: q.id, verdict: 'missing' as const })), 30);
    expect(attempt.score).toBe(0);
    expect(attempt.missing).toBe(qs.length);
    expect(state.lessons[SESSIONS[0]!.id]?.done).toBeUndefined();
  });
  it('ripasso: 1, 3, 7, 14, 30 giorni; sbagliato → domani', () => {
    const d = '2026-12-02';
    let r = nextReview(undefined, true, d);
    expect(r.due).toBe('2026-12-03');
    for (const n of [3, 7, 14, 30]) {
      const day = r.due;
      r = nextReview(r, true, day);
      expect(r.due).toBe(addDays(day, n));
    }
    r = nextReview(r, false, d);
    expect(r).toMatchObject({ box: 0, due: '2026-12-03' });
    const s = { ...emptyState(), review: { a: r } };
    expect(dueReviews(s, '2026-12-03')).toEqual(['a']);
    expect(dueReviews(s, '2026-12-02')).toEqual([]);
  });
  it('serie di giorni e unione delle copie', () => {
    const s = { ...emptyState(), minutes: { '2026-11-30': 20, '2026-12-01': 10, '2026-12-02': 3 } };
    expect(streak(s, '2026-12-02')).toBe(2);
    expect(streak({ ...s, minutes: { ...s.minutes, '2026-12-02': 6 } }, '2026-12-02')).toBe(3);
    const a = { ...emptyState(), minutes: { '2026-12-01': 10 }, updated: '1' };
    const b = { ...emptyState(), minutes: { '2026-12-01': 25, '2026-12-02': 5 }, updated: '2' };
    expect(mergeStates(a, b).minutes).toEqual({ '2026-12-01': 25, '2026-12-02': 5 });
  });
  it('esame settimanale e di modulo dalle lezioni con contenuto', () => {
    const w1 = SESSIONS.find((s) => s.kind === 'review')!;
    expect(examQuestions(w1).length).toBe(12);
    const w3 = SESSIONS.filter((s) => s.kind === 'review')[2]!;
    expect(w3.moduleExam).toBe(true);
    expect(examQuestions(w3).length).toBe(20);
  });
});

import { CALCULATORS } from '../calculators';
import { COMPONENTS } from '../components';
import { FLASHCARDS } from '../flashcards';
import { evaluateScenario, SCENARIOS } from '../troubleshooting';
import { badges, recordCard, techLevel, xp } from '../progress';
import { catalogItem } from '../../../model/catalog';

describe('Electro Academy: contenuti fasi 2 e 3', () => {
  it('100 chicche, 100 flashcard, 30 componenti, 10 scenari, almeno 10 calcolatori', () => {
    expect(TIPS.length).toBeGreaterThanOrEqual(100);
    expect(new Set(TIPS.map((t) => t.id)).size).toBe(TIPS.length);
    expect(FLASHCARDS.length).toBeGreaterThanOrEqual(100);
    expect(new Set(FLASHCARDS.map((t) => t.id)).size).toBe(FLASHCARDS.length);
    expect(COMPONENTS.length).toBeGreaterThanOrEqual(30);
    expect(SCENARIOS.length).toBe(10);
    expect(CALCULATORS.length).toBeGreaterThanOrEqual(10);
  });
  it('i componenti collegati al laboratorio esistono nel catalogo', () => {
    for (const c of COMPONENTS) if (c.labId) expect(() => catalogItem(c.labId!), c.id).not.toThrow();
  });
  it('ogni scenario ha una causa corretta tra le ipotesi e la valutazione premia metodo e sicurezza', () => {
    for (const s of SCENARIOS) {
      expect(s.causes.some((c) => c.id === s.answer), s.id).toBe(true);
      const useful = s.actions.filter((a) => a.useful).map((a) => a.id);
      const best = evaluateScenario(s, useful, s.answer);
      expect(best.score, s.id).toBe(100);
      const unsafe = s.actions.filter((a) => a.unsafe).map((a) => a.id);
      if (unsafe.length) expect(evaluateScenario(s, [...useful, ...unsafe], s.answer).safety).toBeLessThan(20);
      expect(evaluateScenario(s, useful, s.causes.find((c) => c.id !== s.answer)!.id).correct).toBe(false);
    }
  });
  it('i calcolatori producono risultati finiti con i valori predefiniti', () => {
    for (const c of CALCULATORS) {
      const out = c.compute(Object.fromEntries(c.inputs.map((i) => [i.key, i.value])));
      expect(out.steps.length, c.id).toBeGreaterThan(0);
      for (const r of out.results) expect(Number.isFinite(r.value), `${c.id} ${r.label}`).toBe(true);
    }
  });
  it('calcoli di controllo', () => {
    const run = (id: string, v: Record<string, number>) => {
      const c = CALCULATORS.find((x) => x.id === id)!;
      return c.compute({ ...Object.fromEntries(c.inputs.map((i) => [i.key, i.value])), ...v }).results;
    };
    expect(run('ohm', { mode: 1, v: 230, r: 23 })[1]!.value).toBeCloseTo(10);
    expect(run('in-trafo', { kva: 400, v2: 400 })[1]!.value).toBeCloseTo(577.4, 0);
    expect(run('rifasamento', { p: 100, c1: 0.8, c2: 0.95 })[0]!.value).toBeCloseTo(42.1, 0);
    expect(run('batterie', { ah: 100, v: 12, dod: 50, eta: 100, load: 100 })[1]!.value).toBeCloseTo(6);
    expect(run('cavo', { ph: 1, ib: 14, inA: 16, l: 20 })[0]!.value).toBeGreaterThanOrEqual(1.5);
  });
  it('punti esperienza, livelli, badge e flashcard', () => {
    let s = emptyState();
    expect(techLevel(s).label).toBe('Apprendista');
    s = recordCard(s, 'f1', true);
    expect(xp(s)).toBe(5);
    expect(badges(s).every((b) => !b.earned)).toBe(true);
    const { state } = recordExam(s, 'lesson', 'm1-l1', [{ qid: 'm1-l1-q1', verdict: 'correct' }], 10);
    expect(badges(state).find((b) => b.id === 'primo-esame')!.earned).toBe(true);
  });
});

import katex from 'katex';

describe('Electro Academy: formule', () => {
  it('ogni formula LaTeX delle lezioni è valida per KaTeX e i $ sono appaiati', () => {
    const texts: string[] = [];
    const collect = (v: unknown) => {
      if (typeof v === 'string') texts.push(v);
      else if (Array.isArray(v)) v.forEach(collect);
      else if (v && typeof v === 'object') Object.values(v).forEach(collect);
    };
    for (const l of LESSONS) {
      const { formulas, ...rest } = l;
      collect(rest);
      for (const f of formulas) expect(() => katex.renderToString(f.tex, { throwOnError: true, strict: 'ignore' }), `${l.id}: ${f.tex}`).not.toThrow();
    }
    for (const t of texts) {
      expect((t.match(/\$/g) ?? []).length % 2, t).toBe(0);
      for (const m of t.match(/\$[^$]+\$/g) ?? []) expect(() => katex.renderToString(m.slice(1, -1), { throwOnError: true, strict: 'ignore' }), m).not.toThrow();
    }
  });
});
