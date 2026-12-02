import { create } from 'zustand';
import { addMinutes, loadState, recordExam, saveState, type Attempt, type EaState, type ExamKind } from './progress';
import type { Verdict } from './grading';

/** Sezioni di Electro Academy */
export type EaView =
  | 'dashboard'
  | 'percorso'
  | 'lezione'
  | 'esame'
  | 'ripasso'
  | 'competenze'
  | 'impostazioni'
  | 'altro'
  | 'cantiere'
  | 'flashcard'
  | 'quaderno'
  | 'tutor'
  | 'simulatori'
  | 'calcolatori'
  | 'guasti'
  | 'componenti'
  | 'traguardi'
  | 'menu';

interface EaStore {
  state: EaState;
  view: EaView;
  /** Sessione aperta (lezione o ripasso) */
  sessionId: string | null;
  /** Esame in corso: tipo, sessione, domande */
  exam: { kind: ExamKind; scope: string; qids: string[]; timed: boolean } | null;
  lastAttempt: Attempt | null;
  go: (view: EaView, sessionId?: string | null) => void;
  openLesson: (id: string) => void;
  startExam: (kind: ExamKind, scope: string, qids: string[], timed?: boolean) => void;
  finishExam: (results: { qid: string; verdict: Verdict }[], durationS: number) => Attempt;
  tick: (min: number) => void;
  /** Aggiornamento generico dello stato (preferiti, flashcard, quaderno, troubleshooting) */
  update: (fn: (s: EaState) => EaState) => void;
  setSettings: (patch: Partial<EaState['settings']>) => void;
  reload: () => void;
  replace: (s: EaState) => void;
}

export const useEa = create<EaStore>((set, get) => ({
  state: loadState(),
  view: 'dashboard',
  sessionId: null,
  exam: null,
  lastAttempt: null,
  go: (view, sessionId) => set({ view, ...(sessionId !== undefined ? { sessionId } : {}) }),
  openLesson: (id) => {
    const s = get().state;
    const lessons = s.lessons[id] ? s.lessons : { ...s.lessons, [id]: { opened: new Date().toISOString().slice(0, 10) } };
    set({ state: saveState({ ...s, lessons, current: id }), view: 'lezione', sessionId: id });
  },
  startExam: (kind, scope, qids, timed = false) => set({ exam: { kind, scope, qids, timed }, view: 'esame', lastAttempt: null }),
  finishExam: (results, durationS) => {
    const ex = get().exam!;
    const { attempt, state } = recordExam(get().state, ex.kind, ex.scope, results, durationS);
    set({ state: saveState(state), lastAttempt: attempt });
    return attempt;
  },
  tick: (min) => set({ state: saveState(addMinutes(get().state, min)) }),
  update: (fn) => set({ state: saveState(fn(get().state)) }),
  setSettings: (patch) => set({ state: saveState({ ...get().state, settings: { ...get().state.settings, ...patch } }) }),
  reload: () => set({ state: loadState() }),
  replace: (s) => set({ state: saveState(s, false) }),
}));
