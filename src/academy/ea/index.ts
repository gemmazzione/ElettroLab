import { LESSONS_1 } from './lessons1';
import { LESSONS_2 } from './lessons2';
import type { Lesson, Question } from './types';

export * from './types';

/** Lezioni con contenuto completo (verificato). */
export const LESSONS: Lesson[] = [...LESSONS_1, ...LESSONS_2];
const BY_ID = new Map(LESSONS.map((l) => [l.id, l]));

export const lessonContent = (id: string): Lesson | undefined => BY_ID.get(id);

/** Tutte le domande (esame ed esercizi) per identificativo. */
const QUESTIONS = new Map<string, { q: Question; lessonId: string; practice: boolean }>();
for (const l of LESSONS) {
  for (const q of l.exam) QUESTIONS.set(q.id, { q, lessonId: l.id, practice: false });
  for (const q of l.exercises) QUESTIONS.set(q.id, { q, lessonId: l.id, practice: true });
}
export const questionById = (id: string) => QUESTIONS.get(id);
export const allQuestions = () => [...QUESTIONS.values()];
