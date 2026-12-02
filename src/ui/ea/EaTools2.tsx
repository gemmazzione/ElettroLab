import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { BookMarked, Camera, FileDown, ImagePlus, Pencil, Plus, RotateCcw, Send, Sparkles, Star, Trash2, Volume2, VolumeX } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { api, ApiError } from '../../cloud/api';
import { useAccount } from '../../cloud/account';
import { pdfSafe } from '../../export/reportData';
import { COMPONENTS } from '../../academy/ea/components';
import { SESSIONS, SKILLS, sessionById, type SkillId } from '../../academy/ea/curriculum';
import { FLASHCARDS, type Flashcard } from '../../academy/ea/flashcards';
import { grade } from '../../academy/ea/grading';
import { allQuestions, questionById } from '../../academy/ea/index';
import { compressImage, deletePhoto, getPhoto, putPhoto } from '../../academy/ea/photos';
import { completion, dueCards, nextSession, recordCard, skillStats, techLevel, toggleFavorite, type EaState, type JournalEntry } from '../../academy/ea/progress';
import { useEa } from '../../academy/ea/store';
import { TIPS } from '../../academy/ea/tips';
import { SCENARIOS } from '../../academy/ea/troubleshooting';
import { ComponentSymbol } from './EaTools1';
import { Rich } from './Rich';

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

// ------------------------------------------------------------------ lettura vocale

/** Testo leggibile ad alta voce: senza LaTeX e simboli di formattazione. */
const plain = (s: string) =>
  s
    .replace(/\$([^$]+)\$/g, (_, t: string) => t.replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '$1 diviso $2').replace(/\\cdot/g, ' per ').replace(/\\sqrt\{([^}]*)\}/g, 'radice di $1').replace(/[\\{}^_]/g, ' '))
    .replace(/\*\*/g, '');

function speak(text: string) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(plain(text));
  u.lang = 'it-IT';
  u.rate = 1;
  window.speechSynthesis.speak(u);
}
const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

function SpeakButton({ text }: { text: string }) {
  if (!canSpeak()) return null;
  return (
    <button onClick={() => speak(text)} aria-label="Leggi ad alta voce" className="rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white">
      <Volume2 size={16} />
    </button>
  );
}

// ------------------------------------------------------------------ flashcard

type Deck = 'da-ripassare' | 'tutte' | 'preferiti' | 'appunti' | SkillId;

export function FlashcardsView() {
  const state = useEa((s) => s.state);
  const update = useEa((s) => s.update);
  const [deck, setDeck] = useState<Deck>('tutte');
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const custom: Flashcard[] = state.custom.map((c) => ({ id: c.id, front: c.front, back: c.back, skill: 'elettrotecnica' }));
  const due = new Set(dueCards(state));
  const list = useMemo(() => {
    const all = [...FLASHCARDS, ...custom];
    if (deck === 'da-ripassare') return all.filter((c) => due.has(c.id));
    if (deck === 'preferiti') return all.filter((c) => state.favorites.includes(`fc:${c.id}`));
    if (deck === 'appunti') return custom;
    if (deck === 'tutte') return [...all.filter((c) => !state.cards[c.id]), ...all.filter((c) => state.cards[c.id])];
    return FLASHCARDS.filter((c) => c.skill === deck);
  }, [deck, state]); // eslint-disable-line react-hooks/exhaustive-deps
  const card = list[i % Math.max(1, list.length)];
  const answer = (ok: boolean) => {
    if (!card) return;
    update((s) => recordCard(s, card.id, ok));
    setFlip(false);
    setI((x) => x + 1);
  };
  const cust = state.custom.find((c) => c.id === card?.id);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <h1 className="text-[1.375rem] font-bold text-white">Flashcard</h1>
        <p className="text-[0.8125rem] text-slate-400">
          {FLASHCARDS.length} schede più {state.custom.length} dai tuoi appunti. Ogni scheda torna dopo 1, 3, 7, 14 e 30 giorni se la sai; se no, domani. Oggi da ripassare: {due.size}.
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            ['tutte', 'Tutte'],
            ['da-ripassare', `Da ripassare (${due.size})`],
            ['preferiti', 'Preferite'],
            ['appunti', `Dai tuoi appunti (${state.custom.length})`],
            ...SKILLS.filter((s) => FLASHCARDS.some((c) => c.skill === s.id)).map((s) => [s.id, s.label] as const),
          ] as [Deck, string][]
        ).map(([d, l]) => (
          <button key={d} onClick={() => (setDeck(d), setI(0), setFlip(false))} className={`rounded-full px-3 py-1 text-[0.75rem] ${deck === d ? 'bg-blue-600 text-white' : 'border border-slate-700 text-slate-300 hover:bg-slate-800'}`}>
            {l}
          </button>
        ))}
      </div>
      {!card ? (
        <Card>
          <p className="text-[0.875rem] text-slate-400">Nessuna scheda in questo mazzo.</p>
        </Card>
      ) : (
        <Card
          right={
            <div className="flex items-center gap-1">
              <span className="mr-2 text-[0.75rem] text-slate-500">
                {(i % list.length) + 1}/{list.length}
              </span>
              <SpeakButton text={flip ? card.back : card.front} />
              <button onClick={() => update((s) => toggleFavorite(s, `fc:${card.id}`))} aria-label="Preferita" className="rounded p-1.5 hover:bg-slate-800">
                <Star size={16} className={state.favorites.includes(`fc:${card.id}`) ? 'fill-amber-300 text-amber-300' : 'text-slate-500'} />
              </button>
            </div>
          }
        >
          {cust && !cust.reviewed && <p className="mb-2 rounded bg-amber-500/10 px-2 py-1 text-[0.75rem] text-amber-200">Generata dal tutor dai tuoi appunti: da revisionare prima di fidarsi.</p>}
          <button onClick={() => setFlip((f) => !f)} className="flex min-h-[10rem] w-full flex-col items-center justify-center rounded-lg bg-slate-950 p-6 text-center">
            <div className="text-[0.6875rem] uppercase tracking-wide text-slate-500">{flip ? 'Risposta' : 'Domanda'}</div>
            <div className={`mt-2 ${flip ? 'text-[1rem] text-slate-100' : 'text-[1.25rem] font-semibold text-white'}`}>
              <Rich text={flip ? card.back : card.front} />
            </div>
            {!flip && <div className="mt-3 text-[0.75rem] text-slate-500">Tocca per girare</div>}
          </button>
          {flip ? (
            <div className="mt-3 flex gap-2">
              <button onClick={() => answer(false)} className="flex-1 rounded-lg bg-slate-800 py-2 text-[0.875rem] text-slate-200 hover:bg-slate-700">
                Non la sapevo
              </button>
              <button onClick={() => answer(true)} className="flex-1 rounded-lg bg-emerald-600 py-2 text-[0.875rem] font-semibold text-white hover:bg-emerald-500">
                La sapevo
              </button>
            </div>
          ) : null}
          {cust && (
            <div className="mt-3 flex gap-2 text-[0.75rem]">
              {!cust.reviewed && (
                <button onClick={() => update((s) => ({ ...s, custom: s.custom.map((c) => (c.id === cust.id ? { ...c, reviewed: true } : c)) }))} className="rounded border border-slate-700 px-2 py-1 text-slate-300 hover:bg-slate-800">
                  Segna come revisionata
                </button>
              )}
              <button onClick={() => update((s) => ({ ...s, custom: s.custom.filter((c) => c.id !== cust.id) }))} className="rounded border border-slate-700 px-2 py-1 text-slate-400 hover:text-red-300">
                Elimina
              </button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ studio in cantiere

type QuickItem =
  | { kind: 'tip'; id: string; q: string; a: string }
  | { kind: 'card'; id: string; front: string; back: string; formula: boolean }
  | { kind: 'question'; qid: string }
  | { kind: 'component'; id: string; options: string[] }
  | { kind: 'fault'; id: string; options: { id: string; label: string }[] };

const shuffle = <T,>(a: T[]) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j]!, x[i]!];
  }
  return x;
};

function buildQuick(state: EaState, minutes: number): QuickItem[] {
  const n = minutes * 2;
  const due = new Set(dueCards(state));
  const cards = shuffle(FLASHCARDS).sort((a, b) => Number(due.has(b.id)) - Number(due.has(a.id)));
  const qs = shuffle(allQuestions().filter((x) => !x.practice && (x.q.type === 'mc' || x.q.type === 'tf')));
  const tips = shuffle(TIPS);
  const comps = shuffle(COMPONENTS);
  const faults = shuffle(SCENARIOS);
  const out: QuickItem[] = [];
  const kinds = ['card', 'question', 'tip', 'component', 'card', 'question', 'fault', 'card'];
  let k = 0;
  while (out.length < n) {
    const kind = kinds[k++ % kinds.length];
    if (kind === 'card' && cards.length) {
      const c = cards.shift()!;
      out.push({ kind: 'card', id: c.id, front: c.front, back: c.back, formula: !!c.formula });
    } else if (kind === 'question' && qs.length) out.push({ kind: 'question', qid: qs.shift()!.q.id });
    else if (kind === 'tip' && tips.length) {
      const t = tips.shift()!;
      out.push({ kind: 'tip', id: t.id, q: t.q, a: t.a });
    } else if (kind === 'component' && comps.length) {
      const c = comps.shift()!;
      out.push({ kind: 'component', id: c.id, options: shuffle([c.name, ...shuffle(COMPONENTS.filter((x) => x.symbol !== c.symbol)).slice(0, 3).map((x) => x.name)]) });
    } else if (kind === 'fault' && faults.length) {
      const f = faults.shift()!;
      out.push({ kind: 'fault', id: f.id, options: shuffle(f.causes) });
    }
    if (k > 200) break;
  }
  return out;
}

export function CantiereView() {
  const state = useEa((s) => s.state);
  const update = useEa((s) => s.update);
  const tick = useEa((s) => s.tick);
  const [items, setItems] = useState<QuickItem[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [mins, setMins] = useState(0);
  const [left, setLeft] = useState(0);
  const [auto, setAuto] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [picked, setPicked] = useState<string | number | boolean | null>(null);
  const [score, setScore] = useState({ ok: 0, tot: 0 });
  useEffect(() => {
    if (!items || left <= 0) return;
    const h = setInterval(() => setLeft((x) => x - 1), 1000);
    return () => clearInterval(h);
  }, [items, left]);
  const start = (m: number) => {
    setItems(buildQuick(state, m));
    setIdx(0);
    setMins(m);
    setLeft(m * 60);
    setReveal(false);
    setPicked(null);
    setScore({ ok: 0, tot: 0 });
  };
  const it = items?.[idx];
  const textOf = (x: QuickItem | undefined) => {
    if (!x) return '';
    if (x.kind === 'tip') return `${x.q}. ${x.a}`;
    if (x.kind === 'card') return `${x.front}. ${x.back}`;
    if (x.kind === 'question') return questionById(x.qid)?.q.q ?? '';
    if (x.kind === 'component') return 'Quale componente rappresenta questo simbolo?';
    return SCENARIOS.find((s) => s.id === x.id)?.context ?? '';
  };
  useEffect(() => {
    if (auto && it) speak(textOf(it));
  }, [idx, auto, items]); // eslint-disable-line react-hooks/exhaustive-deps
  const finish = () => {
    // Minuti effettivi della sessione (anche se terminata prima).
    tick(Math.max(0.5, Math.round(((mins * 60 - Math.max(0, left)) / 60) * 2) / 2));
    update((s) => ({ ...s, quick: s.quick + 1 }));
    setItems(null);
  };
  const next = () => {
    setReveal(false);
    setPicked(null);
    if (!items || idx + 1 >= items.length) finish();
    else setIdx(idx + 1);
  };
  const mark = (ok: boolean) => setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), tot: s.tot + 1 }));

  if (!items || !it) {
    const favTips = TIPS.filter((t) => state.favorites.includes(`tip:${t.id}`));
    const favComps = COMPONENTS.filter((c) => state.favorites.includes(`comp:${c.id}`));
    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <div>
          <h1 className="text-[1.375rem] font-bold text-white">Studio in cantiere</h1>
          <p className="text-[0.8125rem] text-slate-400">Per le pause: pochi minuti con flashcard, domande rapide, chicche, formule, riconoscimento dei componenti e piccoli casi di guasto. Il tempo si somma allo studio del giorno.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[1, 3, 5, 10].map((m) => (
            <button key={m} onClick={() => start(m)} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 text-center hover:border-blue-500">
              <div className="font-mono text-[2rem] font-bold text-white">{m}</div>
              <div className="text-[0.8125rem] text-slate-400">{m === 1 ? 'minuto' : 'minuti'}</div>
            </button>
          ))}
        </div>
        {canSpeak() && (
          <label className="flex items-center gap-2 text-[0.8125rem] text-slate-300">
            <input type="checkbox" className="accent-blue-500" checked={auto} onChange={(e) => setAuto(e.target.checked)} /> Leggi ad alta voce ogni contenuto
          </label>
        )}
        <Card title="Preferiti" right={<BookMarked size={16} className="text-slate-500" />}>
          {favTips.length + favComps.length === 0 ? (
            <p className="text-[0.8125rem] text-slate-400">Salva chicche e componenti con la stella per ritrovarli qui.</p>
          ) : (
            <ul className="space-y-2 text-[0.8125rem]">
              {favTips.map((t) => (
                <li key={t.id}>
                  <div className="font-semibold text-slate-100">{t.q}</div>
                  <div className="text-slate-400">
                    <Rich text={t.a} />
                  </div>
                </li>
              ))}
              {favComps.map((c) => (
                <li key={c.id} className="text-slate-200">
                  Componente: {c.name}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    );
  }

  const q = it.kind === 'question' ? questionById(it.qid)?.q : undefined;
  const comp = it.kind === 'component' ? COMPONENTS.find((c) => c.id === it.id) : undefined;
  const sc = it.kind === 'fault' ? SCENARIOS.find((s) => s.id === it.id) : undefined;
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-[0.8125rem] text-slate-400">
          {idx + 1}/{items.length} · {score.ok}/{score.tot} giuste
        </span>
        <span className={`font-mono text-[1rem] ${left <= 0 ? 'text-amber-300' : 'text-white'}`}>
          {Math.floor(Math.max(0, left) / 60)}:{String(Math.max(0, left) % 60).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-1">
          <SpeakButton text={textOf(it)} />
          <button onClick={() => setAuto((a) => !a)} aria-label="Lettura automatica" className="rounded p-1.5 text-slate-400 hover:bg-slate-800">
            {auto ? <Volume2 size={16} className="text-blue-300" /> : <VolumeX size={16} />}
          </button>
          <button onClick={finish} className="rounded px-2 py-1 text-[0.75rem] text-slate-400 hover:bg-slate-800">
            Termina
          </button>
        </div>
      </div>
      <Card>
        {it.kind === 'tip' && (
          <>
            <div className="flex items-start justify-between gap-2">
              <div className="text-[0.6875rem] uppercase tracking-wide text-amber-300">Chicca tecnica</div>
              <button onClick={() => update((s) => toggleFavorite(s, `tip:${it.id}`))} aria-label="Preferita">
                <Star size={16} className={state.favorites.includes(`tip:${it.id}`) ? 'fill-amber-300 text-amber-300' : 'text-slate-500'} />
              </button>
            </div>
            <div className="mt-1 text-[1.0625rem] font-semibold text-white">{it.q}</div>
            {reveal ? (
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate-200">
                <Rich text={it.a} />
              </p>
            ) : (
              <button onClick={() => setReveal(true)} className="mt-3 rounded-md border border-slate-700 px-3 py-1.5 text-[0.8125rem] text-slate-200">
                Pensa alla risposta, poi mostra
              </button>
            )}
          </>
        )}
        {it.kind === 'card' && (
          <>
            <div className="text-[0.6875rem] uppercase tracking-wide text-blue-300">{it.formula ? 'Formula da ricordare' : 'Flashcard'}</div>
            <div className="mt-1 text-[1.125rem] font-semibold text-white">
              <Rich text={it.front} />
            </div>
            {reveal ? (
              <>
                <p className="mt-2 text-[0.9375rem] text-slate-200">
                  <Rich text={it.back} />
                </p>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => (update((s) => recordCard(s, it.id, false)), mark(false), next())} className="flex-1 rounded-lg bg-slate-800 py-2 text-[0.8125rem] text-slate-200">
                    Non la sapevo
                  </button>
                  <button onClick={() => (update((s) => recordCard(s, it.id, true)), mark(true), next())} className="flex-1 rounded-lg bg-emerald-600 py-2 text-[0.8125rem] font-semibold text-white">
                    La sapevo
                  </button>
                </div>
              </>
            ) : (
              <button onClick={() => setReveal(true)} className="mt-3 rounded-md border border-slate-700 px-3 py-1.5 text-[0.8125rem] text-slate-200">
                Mostra la risposta
              </button>
            )}
          </>
        )}
        {q && (q.type === 'mc' || q.type === 'tf') && (
          <>
            <div className="text-[0.6875rem] uppercase tracking-wide text-blue-300">Domanda rapida</div>
            <div className="mt-1 text-[1rem] text-white">
              <Rich text={q.q} />
            </div>
            <div className="mt-3 grid gap-1.5">
              {(q.type === 'mc' ? q.options.map((o, j) => [j, o] as const) : ([[true, 'Vero'], [false, 'Falso']] as const)).map(([v, l]) => {
                const right = picked !== null && v === q.answer;
                const wrong = picked === v && v !== q.answer;
                return (
                  <button
                    key={String(v)}
                    disabled={picked !== null}
                    onClick={() => (setPicked(v), mark(grade(q, v) === 'correct'))}
                    className={`rounded-lg border px-3 py-2 text-left text-[0.875rem] ${right ? 'border-emerald-500 bg-emerald-500/10 text-emerald-200' : wrong ? 'border-red-500 bg-red-500/10 text-red-200' : 'border-slate-700 text-slate-200'}`}
                  >
                    <Rich text={String(l)} />
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <p className="mt-2 text-[0.8125rem] text-slate-400">
                <Rich text={q.explain} />
              </p>
            )}
          </>
        )}
        {comp && it.kind === 'component' && (
          <>
            <div className="text-[0.6875rem] uppercase tracking-wide text-blue-300">Riconosci il componente</div>
            <div className="my-3 flex justify-center rounded-lg bg-slate-950 p-3">
              <ComponentSymbol id={comp.symbol} size={96} />
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {it.options.map((o) => {
                const right = picked !== null && o === comp.name;
                const wrong = picked === o && o !== comp.name;
                return (
                  <button key={o} disabled={picked !== null} onClick={() => (setPicked(o), mark(o === comp.name))} className={`rounded-lg border px-3 py-2 text-[0.875rem] ${right ? 'border-emerald-500 bg-emerald-500/10 text-emerald-200' : wrong ? 'border-red-500 bg-red-500/10 text-red-200' : 'border-slate-700 text-slate-200'}`}>
                    {o}
                  </button>
                );
              })}
            </div>
            {picked !== null && <p className="mt-2 text-[0.8125rem] text-slate-400">{comp.function}</p>}
          </>
        )}
        {sc && it.kind === 'fault' && (
          <>
            <div className="text-[0.6875rem] uppercase tracking-wide text-blue-300">Piccolo caso di guasto</div>
            <p className="mt-1 text-[0.9375rem] text-white">{sc.context}</p>
            <ul className="mt-2 text-[0.8125rem] text-slate-400">
              {sc.symptoms.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
            <div className="mt-3 grid gap-1.5">
              {it.options.map((o) => {
                const right = picked !== null && o.id === sc.answer;
                const wrong = picked === o.id && o.id !== sc.answer;
                return (
                  <button key={o.id} disabled={picked !== null} onClick={() => (setPicked(o.id), mark(o.id === sc.answer))} className={`rounded-lg border px-3 py-2 text-left text-[0.875rem] ${right ? 'border-emerald-500 bg-emerald-500/10 text-emerald-200' : wrong ? 'border-red-500 bg-red-500/10 text-red-200' : 'border-slate-700 text-slate-200'}`}>
                    {o.label}
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <p className="mt-2 text-[0.8125rem] text-slate-400">
                <Rich text={sc.explanation} />
              </p>
            )}
          </>
        )}
      </Card>
      {(it.kind === 'tip' || picked !== null) && (
        <button onClick={next} className="w-full rounded-lg bg-blue-600 py-2.5 text-[0.9375rem] font-semibold text-white hover:bg-blue-500">
          {idx + 1 >= items.length ? 'Fine' : 'Avanti'}
        </button>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ contesto per il tutor

export function tutorContext(state: EaState): string {
  const lv = techLevel(state);
  const next = nextSession(state);
  const sk = skillStats(state)
    .filter((s) => s.mastery !== null)
    .map((s) => `${s.label} ${s.mastery}% (${s.answered}/${s.total} domande verificate)`)
    .join('; ');
  const errs = state.errors
    .slice(0, 8)
    .map((e) => questionById(e.qid))
    .filter(Boolean)
    .map((e) => `- ${e!.q.q} [lezione: ${sessionById(e!.lessonId)?.title}]`)
    .join('\n');
  const done = SESSIONS.filter((s) => state.lessons[s.id]?.done).slice(-10).map((s) => s.title).join('; ');
  return [
    `Livello: ${lv.label} (${lv.xp} XP), percorso completato al ${Math.round(completion(state) * 100)}%.`,
    `Prossima lezione: ${next ? next.title : 'nessuna'}.`,
    done ? `Ultime lezioni superate: ${done}.` : 'Nessuna lezione ancora superata.',
    sk ? `Competenze: ${sk}.` : '',
    errs ? `Ultimi errori agli esami:\n${errs}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

// ------------------------------------------------------------------ tutor

interface Msg {
  role: 'user' | 'assistant';
  content: string;
  image?: boolean;
  cached?: boolean;
}

const TUTOR_KEY = 'electrolab.ea.tutor';

export function TutorView({ initial }: { initial?: string }) {
  const phase = useAccount((s) => s.phase);
  const state = useEa((s) => s.state);
  const [status, setStatus] = useState<{ configured: boolean; provider?: string; model?: string; daily?: number; used?: number } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(TUTOR_KEY) ?? '[]') as Msg[];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState(initial ?? '');
  const [image, setImage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (phase !== 'signed-in') return;
    api.tutorStatus().then(setStatus).catch((e: unknown) => setErr(e instanceof Error ? e.message : String(e)));
  }, [phase]);
  useEffect(() => {
    try {
      localStorage.setItem(TUTOR_KEY, JSON.stringify(msgs.slice(-30)));
    } catch {
      /* memoria piena */
    }
    end.current?.scrollIntoView({ block: 'end' });
  }, [msgs]);
  const send = async (content: string) => {
    if (!content.trim() || busy) return;
    const next: Msg[] = [...msgs, { role: 'user', content: content.trim(), image: !!image }];
    setMsgs(next);
    setText('');
    setBusy(true);
    setErr(null);
    try {
      const r = await api.tutor(
        next.slice(-12).map((m) => ({ role: m.role, content: m.content })),
        tutorContext(state),
        image ?? undefined,
      );
      setMsgs([...next, { role: 'assistant', content: r.text, cached: r.cached }]);
      setStatus((s) => (s ? { ...s, used: r.used, daily: r.daily } : s));
      setImage(null);
    } catch (e) {
      setErr(e instanceof ApiError || e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };
  const pick = async (f: File | undefined) => {
    if (!f) return;
    try {
      setImage(await compressImage(f, 1280, 0.8));
    } catch {
      setErr('Immagine non leggibile.');
    }
  };
  const QUICK = [
    ['Spiegami', 'Spiegami in modo semplice ma rigoroso: '],
    ['Interrogami', 'Interrogami con 5 domande, una alla volta, sugli argomenti delle mie ultime lezioni e dei miei errori. Aspetta la mia risposta prima della successiva.'],
    ['Esercizi', 'Genera 5 esercizi numerici con soluzione e procedimento su: '],
    ['Correggi', 'Correggi questa mia risposta aperta, indica cosa manca e dammi un voto in centesimi. Domanda: … La mia risposta: …'],
    ['Lacune', 'Guardando i miei errori e le mie competenze, quali lacune vedi e quali lezioni devo ripassare? Proponi un piano per i prossimi 3 giorni.'],
    ['Simula un guasto', 'Simula un guasto su un impianto (civile o industriale) e guidami nella diagnosi: dammi i sintomi e chiedimi quali misure faccio, una alla volta.'],
  ] as const;

  if (phase !== 'signed-in')
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-[1.375rem] font-bold text-white">Tutor AI</h1>
        <Card>
          <p className="text-[0.875rem] leading-relaxed text-slate-300">Il tutor usa un servizio AI a pagamento sul server: è disponibile solo dopo l’accesso con un account ElectroLab (pulsante «Accedi» in alto).</p>
        </Card>
      </div>
    );
  if (status && !status.configured)
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-[1.375rem] font-bold text-white">Tutor AI</h1>
        <Card>
          <p className="text-[0.875rem] leading-relaxed text-slate-300">Il tutor non è ancora configurato sul server. Per attivarlo, l’amministratore inserisce in GitHub (Settings → Secrets and variables → Actions):</p>
          <ul className="mt-2 space-y-1 font-mono text-[0.8125rem] text-slate-300">
            <li>Secret AI_API_KEY — la chiave del fornitore</li>
            <li>Variable AI_PROVIDER — openai oppure anthropic</li>
            <li>Variable AI_MODEL — il nome del modello</li>
            <li>Variable AI_DAILY_LIMIT — domande al giorno per utente (facoltativa, 40)</li>
          </ul>
          <p className="mt-2 text-[0.8125rem] text-slate-400">La chiave resta solo nel file di configurazione sul server: l’app non la vede mai.</p>
        </Card>
      </div>
    );
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-[1.375rem] font-bold text-white">Tutor AI</h1>
          <p className="text-[0.75rem] text-slate-400">
            Conosce il programma e i tuoi progressi. Distingue fatti verificati, ipotesi e informazioni incerte: le norme e i dati dei costruttori vanno sempre controllati sul testo originale.
          </p>
        </div>
        {status?.configured && (
          <span className="text-[0.75rem] text-slate-500">
            Oggi {status.used ?? 0}/{status.daily}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {QUICK.map(([l, t]) => (
          <button key={l} onClick={() => setText(t)} className="rounded-full border border-slate-700 px-3 py-1 text-[0.75rem] text-slate-300 hover:bg-slate-800">
            {l}
          </button>
        ))}
        {msgs.length > 0 && (
          <button onClick={() => setMsgs([])} className="ml-auto flex items-center gap-1 rounded-full px-3 py-1 text-[0.75rem] text-slate-400 hover:bg-slate-800">
            <RotateCcw size={12} /> Nuova conversazione
          </button>
        )}
      </div>
      <div className="space-y-3">
        {msgs.length === 0 && <Card><p className="text-[0.875rem] text-slate-400">Fai una domanda, chiedi esercizi o carica la foto di un componente o di uno schema.</p></Card>}
        {msgs.map((m, i) => (
          <div key={i} className={`rounded-xl p-3 text-[0.875rem] leading-relaxed ${m.role === 'user' ? 'ml-8 bg-blue-600/15 text-slate-100' : 'mr-4 border border-slate-800 bg-slate-900/60 text-slate-200'}`}>
            {m.image && <div className="mb-1 text-[0.6875rem] text-slate-400">📷 con immagine</div>}
            {m.content.split(/\n{2,}/).map((p, k) => (
              <p key={k} className="mb-2 whitespace-pre-wrap last:mb-0">
                <Rich text={p} />
              </p>
            ))}
            {m.role === 'assistant' && (
              <div className="mt-1 flex items-center gap-2 text-[0.6875rem] text-slate-500">
                <SpeakButton text={m.content} />
                {m.cached && <span>risposta dalla cache</span>}
              </div>
            )}
          </div>
        ))}
        {busy && <p className="text-[0.8125rem] text-slate-400">Il tutor sta scrivendo…</p>}
        {err && <p className="text-[0.8125rem] text-red-300">{err}</p>}
        <div ref={end} />
      </div>
      <div className="sticky bottom-0 rounded-xl border border-slate-800 bg-slate-900/95 p-2 backdrop-blur">
        {image && (
          <div className="mb-2 flex items-center gap-2">
            <img src={image} alt="Immagine allegata" className="h-14 rounded" />
            <button onClick={() => setImage(null)} className="text-[0.75rem] text-slate-400 hover:text-red-300">
              Rimuovi
            </button>
          </div>
        )}
        <div className="flex items-end gap-2">
          <label className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-slate-800" aria-label="Allega una foto">
            <ImagePlus size={18} />
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => void pick(e.target.files?.[0])} />
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void send(text);
              }
            }}
            rows={2}
            placeholder="Scrivi la tua domanda…"
            className="min-h-[2.75rem] flex-1 resize-y rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-[0.875rem] text-white outline-none focus:border-blue-500"
          />
          <button disabled={busy || !text.trim()} onClick={() => void send(text)} aria-label="Invia" className="rounded-lg bg-blue-600 p-2.5 text-white hover:bg-blue-500 disabled:opacity-40">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ quaderno di cantiere

const emptyEntry = (): JournalEntry => ({ id: `j${Date.now().toString(36)}`, date: new Date().toISOString().slice(0, 10), work: '', components: '', problems: '', questions: '', notes: '', learned: '', photoIds: [], updated: new Date().toISOString() });

const FIELDS: [keyof JournalEntry, string][] = [
  ['work', 'Lavorazione eseguita'],
  ['components', 'Componenti incontrati'],
  ['problems', 'Problemi riscontrati'],
  ['questions', 'Domande da approfondire'],
  ['notes', 'Appunti e schemi (descrizione)'],
  ['learned', 'Nuove conoscenze'],
];

function Photo({ id, onDelete }: { id: string; onDelete?: () => void }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    void getPhoto(id).then((x) => setSrc(x ?? null));
  }, [id]);
  if (!src) return <div className="flex h-20 w-28 items-center justify-center rounded bg-slate-800 text-[0.6875rem] text-slate-500">foto non in questo browser</div>;
  return (
    <div className="relative">
      <img src={src} alt="Foto del quaderno" className="h-20 w-28 rounded object-cover" />
      {onDelete && (
        <button onClick={onDelete} aria-label="Elimina la foto" className="absolute right-1 top-1 rounded bg-slate-950/80 p-0.5 text-slate-300">
          <Trash2 size={12} />
        </button>
      )}
    </div>
  );
}

export function JournalView() {
  const state = useEa((s) => s.state);
  const update = useEa((s) => s.update);
  const phase = useAccount((s) => s.phase);
  const [edit, setEdit] = useState<JournalEntry | null>(null);
  const [aiBusy, setAiBusy] = useState<string | null>(null);
  const [aiMsg, setAiMsg] = useState<string | null>(null);
  const save = (e: JournalEntry) => {
    const x = { ...e, updated: new Date().toISOString() };
    update((s) => ({ ...s, journal: [x, ...s.journal.filter((j) => j.id !== x.id)].sort((a, b) => (a.date < b.date ? 1 : -1)) }));
    setEdit(null);
  };
  const remove = (e: JournalEntry) => {
    if (!window.confirm('Eliminare questa nota del quaderno?')) return;
    e.photoIds.forEach((p) => void deletePhoto(p));
    update((s) => ({ ...s, journal: s.journal.filter((j) => j.id !== e.id) }));
  };
  const addPhoto = async (f: File | undefined) => {
    if (!f || !edit) return;
    const data = await compressImage(f);
    const id = `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
    await putPhoto(id, data);
    setEdit({ ...edit, photoIds: [...edit.photoIds, id] });
  };
  const exportPdf = async () => {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    let y = 18;
    doc.setFont('helvetica', 'bold').setFontSize(16).text('Quaderno di cantiere', 14, y);
    y += 10;
    for (const e of state.journal) {
      if (y > 250) {
        doc.addPage();
        y = 18;
      }
      doc.setFont('helvetica', 'bold').setFontSize(11).setTextColor(20, 24, 32).text(pdfSafe(`${new Date(`${e.date}T12:00:00`).toLocaleDateString('it-IT')} - ${e.work || 'Nota'}`), 14, y);
      y += 6;
      doc.setFont('helvetica', 'normal').setFontSize(9);
      for (const [k, label] of FIELDS.slice(1)) {
        const v = String(e[k] ?? '').trim();
        if (!v) continue;
        const lines = doc.splitTextToSize(pdfSafe(`${label}: ${v}`), 182);
        if (y + lines.length * 4 > 285) {
          doc.addPage();
          y = 18;
        }
        doc.text(lines, 14, y);
        y += lines.length * 4 + 1;
      }
      for (const pid of e.photoIds) {
        const src = await getPhoto(pid);
        if (!src) continue;
        if (y > 220) {
          doc.addPage();
          y = 18;
        }
        doc.addImage(src, 'JPEG', 14, y, 80, 60);
        y += 64;
      }
      y += 4;
    }
    doc.save('quaderno_di_cantiere.pdf');
  };
  const toCards = async (e: JournalEntry) => {
    setAiBusy(e.id);
    setAiMsg(null);
    try {
      const notes = FIELDS.map(([k, l]) => `${l}: ${String(e[k] ?? '')}`).join('\n');
      const r = await api.tutor(
        [{ role: 'user', content: `Trasforma questi appunti di cantiere in 5 flashcard di studio tecnicamente corrette. Rispondi SOLO con un array JSON di oggetti {"front": "...", "back": "..."}, senza altro testo. Se un\'informazione degli appunti è incerta, non usarla.\n\n${notes}` }],
        tutorContext(state),
      );
      const m = /\[[\s\S]*\]/.exec(r.text);
      const arr = m ? (JSON.parse(m[0]) as { front?: string; back?: string }[]) : [];
      const cards = arr.filter((c) => c.front && c.back).slice(0, 8).map((c, i) => ({ id: `u${Date.now().toString(36)}${i}`, front: String(c.front), back: String(c.back), source: e.id, reviewed: false }));
      if (!cards.length) throw new Error('Il tutor non ha restituito flashcard leggibili.');
      update((s) => ({ ...s, custom: [...s.custom, ...cards] }));
      setAiMsg(`${cards.length} flashcard aggiunte nel mazzo «Dai tuoi appunti», da revisionare.`);
    } catch (err) {
      setAiMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setAiBusy(null);
    }
  };

  if (edit)
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-[1.375rem] font-bold text-white">{state.journal.some((j) => j.id === edit.id) ? 'Modifica nota' : 'Nuova nota'}</h1>
        <Card>
          <label className="block text-[0.8125rem] text-slate-300">
            Data
            <input type="date" value={edit.date} onChange={(e) => setEdit({ ...edit, date: e.target.value })} className="mt-1 block rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
          </label>
          {FIELDS.map(([k, l]) => (
            <label key={k} className="mt-3 block text-[0.8125rem] text-slate-300">
              {l}
              <textarea value={String(edit[k] ?? '')} onChange={(e) => setEdit({ ...edit, [k]: e.target.value })} rows={k === 'notes' ? 4 : 2} className="mt-1 block w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-blue-500" />
            </label>
          ))}
          <div className="mt-3 text-[0.8125rem] text-slate-300">Fotografie (restano in questo browser)</div>
          <div className="mt-1 flex flex-wrap gap-2">
            {edit.photoIds.map((p) => (
              <Photo key={p} id={p} onDelete={() => (void deletePhoto(p), setEdit({ ...edit, photoIds: edit.photoIds.filter((x) => x !== p) }))} />
            ))}
            <label className="flex h-20 w-28 cursor-pointer items-center justify-center rounded border border-dashed border-slate-600 text-slate-400 hover:border-blue-500">
              <Camera size={20} />
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => void addPhoto(e.target.files?.[0])} />
            </label>
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={() => save(edit)} className="rounded-md bg-blue-600 px-4 py-2 text-[0.875rem] font-semibold text-white hover:bg-blue-500">
              Salva
            </button>
            <button onClick={() => setEdit(null)} className="rounded-md px-4 py-2 text-[0.875rem] text-slate-300 hover:bg-slate-800">
              Annulla
            </button>
          </div>
        </Card>
      </div>
    );

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-[1.375rem] font-bold text-white">Quaderno di cantiere</h1>
          <p className="text-[0.8125rem] text-slate-400">Il tuo diario tecnico: lavorazioni, componenti, problemi, domande e cose imparate. Il testo si salva anche nell’account; le foto solo in questo browser.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setEdit(emptyEntry())} className="flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-[0.8125rem] font-semibold text-white hover:bg-blue-500">
            <Plus size={14} /> Nuova nota
          </button>
          <button disabled={!state.journal.length} onClick={() => void exportPdf()} className="flex items-center gap-1.5 rounded-md border border-slate-700 px-3 py-1.5 text-[0.8125rem] text-slate-200 hover:bg-slate-800 disabled:opacity-40">
            <FileDown size={14} /> PDF
          </button>
        </div>
      </div>
      {aiMsg && <p className="text-[0.8125rem] text-blue-200">{aiMsg}</p>}
      {state.journal.length === 0 && (
        <Card>
          <p className="text-[0.875rem] text-slate-400">Ancora nessuna nota. Scrivi cosa hai fatto oggi in cantiere: è il modo migliore per collegare lo studio al lavoro.</p>
        </Card>
      )}
      {state.journal.map((e) => (
        <Card
          key={e.id}
          title={`${new Date(`${e.date}T12:00:00`).toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'long' })} · ${e.work || 'Nota'}`}
          right={
            <div className="flex gap-1">
              <button onClick={() => setEdit(e)} aria-label="Modifica" className="rounded p-1.5 text-slate-400 hover:bg-slate-800">
                <Pencil size={14} />
              </button>
              <button onClick={() => remove(e)} aria-label="Elimina" className="rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-red-300">
                <Trash2 size={14} />
              </button>
            </div>
          }
        >
          <dl className="space-y-1 text-[0.8125rem]">
            {FIELDS.slice(1).map(([k, l]) =>
              String(e[k] ?? '').trim() ? (
                <div key={k}>
                  <dt className="inline text-slate-500">{l}: </dt>
                  <dd className="inline whitespace-pre-wrap text-slate-200">{String(e[k])}</dd>
                </div>
              ) : null,
            )}
          </dl>
          {e.photoIds.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {e.photoIds.map((p) => (
                <Photo key={p} id={p} />
              ))}
            </div>
          )}
          {phase === 'signed-in' && (
            <button disabled={aiBusy === e.id} onClick={() => void toCards(e)} className="mt-3 flex items-center gap-1.5 rounded-md border border-slate-700 px-3 py-1.5 text-[0.75rem] text-slate-200 hover:bg-slate-800 disabled:opacity-50">
              <Sparkles size={13} /> {aiBusy === e.id ? 'Il tutor lavora…' : 'Trasforma in flashcard con il tutor'}
            </button>
          )}
        </Card>
      ))}
    </div>
  );
}
