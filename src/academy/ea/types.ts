/**
 * Formato delle lezioni di Electro Academy. Nei testi le formule si scrivono in LaTeX tra $…$ (in linea);
 * le formule della sezione «Formule» sono in LaTeX puro.
 */

export type DiagramId =
  | 'basic'
  | 'cable'
  | 'series'
  | 'parallel'
  | 'kirchhoff'
  | 'real-source'
  | 'sine'
  | 'inductor'
  | 'capacitor'
  | 'impedance'
  | 'power';

export interface Formula {
  tex: string;
  meaning: string;
  /** Unità di misura dei simboli */
  units: string;
}

export interface Worked {
  title: string;
  steps: string[];
  result: string;
}

interface QBase {
  id: string;
  q: string;
  /** Procedimento o spiegazione mostrati dopo la risposta */
  explain: string;
}

export type Question =
  | (QBase & { type: 'mc'; options: string[]; answer: number })
  | (QBase & { type: 'tf'; answer: boolean })
  | (QBase & {
      type: 'num';
      answer: number;
      /** Unità attesa (simbolo SI: V, A, W, Ω, J, Wh, Hz, F, H, var, VA, s, C, m, mm²…) */
      unit: string;
      /** Tolleranza relativa (default 2%) */
      tol?: number;
    });

export interface Lesson {
  id: string;
  objectives: string[];
  review: string[];
  theory: string[];
  physics: string[];
  diagram?: DiagramId;
  diagramCaption?: string;
  formulas: Formula[];
  examples: Worked[];
  site: string[];
  mistakes: string[];
  tips: string[];
  exercises: Question[];
  summary: string[];
  exam: Question[];
}
