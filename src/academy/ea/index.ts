import { LESSONS_1 } from './lessons1';
import { LESSONS_2 } from './lessons2';
import { LESSONS_3 } from './lessons3';
import { LESSONS_4 } from './lessons4';
import { LESSONS_5 } from './lessons5';
import { LESSONS_6 } from './lessons6';
import { LESSONS_7 } from './lessons7';
import type { Lesson, Question } from './types';

export * from './types';

/** Lezioni con contenuto completo (verificato). */
export const LESSONS: Lesson[] = [...LESSONS_1, ...LESSONS_2, ...LESSONS_3, ...LESSONS_4, ...LESSONS_5, ...LESSONS_6, ...LESSONS_7];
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
