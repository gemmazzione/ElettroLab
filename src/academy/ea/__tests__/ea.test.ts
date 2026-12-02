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
  it('le prime 14 lezioni hanno contenuto completo', () => {
    const first = SESSIONS.filter((s) => s.kind === 'lesson').slice(0, 14);
    for (const s of first) {
      const l = lessonContent(s.id);
      expect(l, s.id).toBeTruthy();
      for (const k of ['objectives', 'review', 'theory', 'physics', 'formulas', 'examples', 'site', 'mistakes', 'tips', 'exercises', 'summary', 'exam'] as const) expect(l![k].length, `${s.id}.${k}`).toBeGreaterThan(0);
    }
    expect(LESSONS.length).toBe(14);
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
