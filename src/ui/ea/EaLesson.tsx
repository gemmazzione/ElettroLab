import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, Timer, XCircle } from 'lucide-react';
import { moduleById, reviewScope, SESSIONS, sessionById } from '../../academy/ea/curriculum';
import { fmtAnswer, grade, type Answer, type Verdict } from '../../academy/ea/grading';
import { LESSONS, lessonContent, questionById, type Question } from '../../academy/ea/index';
import { examQuestions, isDone } from '../../academy/ea/progress';
import { useEa } from '../../academy/ea/store';
import { LessonDiagram } from './Diagrams';
import { Rich, Tex } from './Rich';

/** Titolo numerato di una sezione della lezione. */
const H = ({ n, children }: { n: number; children: ReactNode }) => (
  <h3 className="mb-2 flex items-baseline gap-2 text-[0.9375rem] font-semibold text-white">
    <span className="font-mono text-[0.75rem] text-blue-400">{String(n).padStart(2, '0')}</span>
    {children}
  </h3>
);

const Box = ({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'warn' | 'tip' }) => (
  <section
    className={`rounded-xl border p-4 ${tone === 'warn' ? 'border-amber-500/30 bg-amber-500/5' : tone === 'tip' ? 'border-blue-500/30 bg-blue-500/5' : 'border-slate-800 bg-slate-900/60'}`}
  >
    {children}
  </section>
);

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-1.5 text-[0.875rem] leading-relaxed text-slate-300">
    {items.map((x, i) => (
      <li key={i} className="flex gap-2">
        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
        <span>
          <Rich text={x} />
        </span>
      </li>
    ))}
  </ul>
);

export function LessonView() {
  const id = useEa((s) => s.sessionId);
  const state = useEa((s) => s.state);
  const openLesson = useEa((s) => s.openLesson);
  const startExam = useEa((s) => s.startExam);
  const session = id ? sessionById(id) : undefined;
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' });
  }, [id]);
  if (!session) return null;
  const idx = SESSIONS.indexOf(session);
  const prev = SESSIONS[idx - 1];
  const next = SESSIONS[idx + 1];
  const mod = moduleById(session.moduleId);
  const content = lessonContent(session.id);
  const nav = (
    <div className="flex items-center justify-between gap-2 pt-2">
      <button disabled={!prev} onClick={() => prev && openLesson(prev.id)} className="flex items-center gap-1 rounded-md px-2 py-1.5 text-[0.8125rem] text-slate-300 hover:bg-slate-800 disabled:opacity-30">
        <ChevronLeft size={15} /> Precedente
      </button>
      <button disabled={!next} onClick={() => next && openLesson(next.id)} className="flex items-center gap-1 rounded-md px-2 py-1.5 text-[0.8125rem] text-slate-300 hover:bg-slate-800 disabled:opacity-30">
        Successiva <ChevronRight size={15} />
      </button>
    </div>
  );
  const head = (
    <header ref={top} className="scroll-mt-4">
      <div className="text-[0.75rem] text-slate-400">
        Modulo {mod.n} · {mod.title} · Settimana {session.week} · Giorno {session.day} di 182
      </div>
      <h2 className="mt-1 text-[1.375rem] font-bold leading-tight tracking-tight text-white">{session.title}</h2>
      {isDone(state, session.id) && (
        <span className="mt-2 inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 text-[0.71875rem] text-emerald-300">
          <CheckCircle2 size={13} /> Esame superato
        </span>
      )}
    </header>
  );

  if (session.kind === 'review') {
    const scope = reviewScope(session);
    const qs = examQuestions(session);
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        {head}
        <Box>
          <p className="mb-3 text-[0.875rem] leading-relaxed text-slate-300">
            Giornata di ripasso: rileggi i riepiloghi, rifai gli esercizi sbagliati e poi affronta {session.moduleExam ? 'l\'esame di fine modulo (a tempo)' : 'l\'esame della settimana'}.
          </p>
          <ul className="mb-4 grid gap-1 text-[0.8125rem] sm:grid-cols-2">
            {scope.map((s) => (
              <li key={s.id}>
                <button onClick={() => openLesson(s.id)} className="flex w-full items-center gap-2 rounded px-2 py-1 text-left text-slate-300 hover:bg-slate-800">
                  {isDone(state, s.id) ? <CheckCircle2 size={13} className="text-emerald-400" /> : <span className="h-3 w-3 rounded-full border border-slate-600" />}
                  {s.title}
                  {!lessonContent(s.id) && <span className="ml-auto text-[0.6875rem] text-slate-500">in preparazione</span>}
                </button>
              </li>
            ))}
          </ul>
          {qs.length ? (
            <button
              onClick={() => startExam(session.moduleExam ? 'module' : 'week', session.id, qs.map((q) => q.id), !!session.moduleExam)}
              className="rounded-md bg-blue-600 px-4 py-2 text-[0.875rem] font-semibold text-white hover:bg-blue-500"
            >
              {session.moduleExam ? `Esame di fine modulo (${qs.length} domande, a tempo)` : `Esame della settimana (${qs.length} domande)`}
            </button>
          ) : (
            <p className="text-[0.8125rem] text-slate-500">L'esame sarà disponibile quando le lezioni di questa settimana avranno il contenuto completo.</p>
          )}
        </Box>
        {nav}
      </div>
    );
  }

  if (!content)
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        {head}
        <Box tone="warn">
          <p className="text-[0.875rem] leading-relaxed text-amber-100">
            Il contenuto di questa lezione non è ancora stato scritto e verificato. Nel percorso sono pronte {LESSONS.length} lezioni; le altre arriveranno progressivamente, segnalate così finché non sono complete.
          </p>
        </Box>
        {nav}
      </div>
    );

  const c = content;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {head}
      <Box>
        <H n={1}>Obiettivi di apprendimento</H>
        <List items={c.objectives} />
      </Box>
      <Box>
        <H n={2}>Ripasso</H>
        <List items={c.review} />
      </Box>
      <Box>
        <H n={3}>Spiegazione teorica</H>
        <div className="space-y-3 text-[0.9375rem] leading-relaxed text-slate-200">
          {c.theory.map((p, i) => (
            <p key={i}>
              <Rich text={p} />
            </p>
          ))}
        </div>
      </Box>
      <Box>
        <H n={4}>Il perché fisico</H>
        <div className="space-y-3 text-[0.9375rem] leading-relaxed text-slate-200">
          {c.physics.map((p, i) => (
            <p key={i}>
              <Rich text={p} />
            </p>
          ))}
        </div>
      </Box>
      {c.diagram && (
        <Box>
          <H n={5}>Schema</H>
          <div className="rounded-lg bg-slate-950 p-3">
            <LessonDiagram id={c.diagram} />
          </div>
          {c.diagramCaption && <p className="mt-2 text-[0.8125rem] text-slate-400">{c.diagramCaption}</p>}
        </Box>
      )}
      <Box>
        <H n={6}>Formule e unità di misura</H>
        <div className="space-y-3">
          {c.formulas.map((f, i) => (
            <div key={i} className="rounded-lg bg-slate-950 px-3 py-2">
              <div className="text-[1.0625rem] text-white">
                <Tex tex={f.tex} block />
              </div>
              <div className="text-[0.8125rem] text-slate-300">{f.meaning}</div>
              {f.units && <div className="text-[0.75rem] text-slate-500">{f.units}</div>}
            </div>
          ))}
        </div>
      </Box>
      <Box>
        <H n={7}>Esempi svolti</H>
        <div className="space-y-4">
          {c.examples.map((e, i) => (
            <div key={i}>
              <div className="mb-1 text-[0.875rem] font-semibold text-slate-100">{e.title}</div>
              <ol className="list-decimal space-y-1 pl-5 text-[0.875rem] leading-relaxed text-slate-300">
                {e.steps.map((s, k) => (
                  <li key={k}>
                    <Rich text={s} />
                  </li>
                ))}
              </ol>
              <p className="mt-1 text-[0.875rem] text-blue-200">
                <Rich text={e.result} />
              </p>
            </div>
          ))}
        </div>
      </Box>
      <Box>
        <H n={8}>In cantiere</H>
        <List items={c.site} />
      </Box>
      <Box tone="warn">
        <H n={9}>Errori comuni</H>
        <List items={c.mistakes} />
      </Box>
      <Box tone="tip">
        <H n={10}>Chicche tecniche</H>
        <List items={c.tips} />
      </Box>
      <Box>
        <H n={11}>Esercizi</H>
        <p className="mb-3 text-[0.75rem] text-slate-500">Esercizi di allenamento: la correzione è immediata e non conta per i progressi. Scrivi il risultato con l'unità (accetta anche multipli: kW, mA…).</p>
        <div className="space-y-3">
          {c.exercises.map((q) => (
            <Practice key={q.id} q={q} />
          ))}
        </div>
      </Box>
      <Box>
        <H n={12}>Riepilogo</H>
        <List items={c.summary} />
      </Box>
      <Box>
        <H n={13}>Esame di verifica</H>
        <p className="mb-3 text-[0.875rem] text-slate-300">
          {c.exam.length} domande. Soglia di superamento: {state.settings.passScore}/100. Puoi proseguire con le lezioni anche se non lo superi.
        </p>
        <button onClick={() => startExam('lesson', session.id, c.exam.map((q) => q.id))} className="rounded-md bg-blue-600 px-4 py-2 text-[0.875rem] font-semibold text-white hover:bg-blue-500">
          Inizia l'esame
        </button>
      </Box>
      {nav}
    </div>
  );
}

// ------------------------------------------------------------------ domande

function QuestionInput({ q, value, onChange, disabled }: { q: Question; value: Answer; onChange: (v: Answer) => void; disabled?: boolean }) {
  if (q.type === 'mc')
    return (
      <div className="grid gap-1.5 sm:grid-cols-2">
        {q.options.map((o, j) => (
          <label key={j} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-[0.875rem] ${value === j ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-slate-700 text-slate-300 hover:border-slate-500'}`}>
            <input type="radio" className="accent-blue-500" checked={value === j} disabled={disabled} onChange={() => onChange(j)} />
            <Rich text={o} />
          </label>
        ))}
      </div>
    );
  if (q.type === 'tf')
    return (
      <div className="flex gap-2">
        {[true, false].map((b) => (
          <label key={String(b)} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-[0.875rem] ${value === b ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-slate-700 text-slate-300 hover:border-slate-500'}`}>
            <input type="radio" className="accent-blue-500" checked={value === b} disabled={disabled} onChange={() => onChange(b)} />
            {b ? 'Vero' : 'Falso'}
          </label>
        ))}
      </div>
    );
  return (
    <div className="flex items-center gap-2">
      <input
        value={typeof value === 'string' ? value : ''}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        inputMode="decimal"
        placeholder={q.unit ? `risultato in ${q.unit}` : 'risultato'}
        className="w-48 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-[0.9375rem] text-white outline-none focus:border-blue-500"
      />
      {q.unit && <span className="text-[0.8125rem] text-slate-500">{q.unit}</span>}
    </div>
  );
}

function Practice({ q }: { q: Question }) {
  const [v, setV] = useState<Answer>(null);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
      <p className="mb-2 text-[0.875rem] text-slate-100">
        <Rich text={q.q} />
      </p>
      <QuestionInput q={q} value={v} onChange={(x) => (setV(x), setVerdict(null))} />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button onClick={() => setVerdict(grade(q, v))} className="rounded-md border border-slate-700 px-3 py-1 text-[0.8125rem] text-slate-200 hover:bg-slate-800">
          Controlla
        </button>
        {verdict && (
          <span className={`flex items-center gap-1 text-[0.8125rem] ${verdict === 'correct' ? 'text-emerald-300' : 'text-red-300'}`}>
            {verdict === 'correct' ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
            {verdict === 'correct' ? 'Corretto' : verdict === 'missing' ? 'Manca la risposta' : `Non corretto: ${fmtAnswer(q)}`}
          </span>
        )}
      </div>
      {verdict && verdict !== 'missing' && (
        <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate-400">
          <Rich text={q.explain} />
        </p>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ esame

export function ExamView() {
  const exam = useEa((s) => s.exam);
  const finish = useEa((s) => s.finishExam);
  const last = useEa((s) => s.lastAttempt);
  const state = useEa((s) => s.state);
  const go = useEa((s) => s.go);
  const openLesson = useEa((s) => s.openLesson);
  const startExam = useEa((s) => s.startExam);
  const questions = useMemo(() => (exam?.qids ?? []).map((id) => questionById(id)).filter((x): x is NonNullable<typeof x> => !!x), [exam]);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [started] = useState(() => Date.now());
  const limitS = exam?.timed ? questions.length * 90 : 0;
  const [left, setLeft] = useState(limitS);
  const [result, setResult] = useState<{ qid: string; verdict: Verdict }[] | null>(null);
  const submit = () => {
    const res = questions.map(({ q }) => ({ qid: q.id, verdict: grade(q, answers[q.id]) }));
    setResult(res);
    finish(res, (Date.now() - started) / 1000);
  };
  useEffect(() => {
    if (!limitS || result) return;
    const h = setInterval(() => setLeft((x) => x - 1), 1000);
    return () => clearInterval(h);
  }, [limitS, result]);
  useEffect(() => {
    if (limitS && left <= 0 && !result) submit();
  });
  if (!exam) return null;
  const title = exam.kind === 'lesson' ? `Esame: ${sessionById(exam.scope)?.title}` : exam.kind === 'review' ? 'Ripasso a intervalli' : exam.kind === 'recovery' ? 'Esercizi di recupero' : sessionById(exam.scope)?.title ?? 'Esame';

  if (result && last) {
    const wrongLessons = [...new Set(result.filter((r) => r.verdict !== 'correct').map((r) => questionById(r.qid)?.lessonId).filter((x): x is string => !!x))];
    const recovery = [...new Set(result.filter((r) => r.verdict !== 'correct').flatMap((r) => {
      const q = questionById(r.qid);
      const l = q ? lessonContent(q.lessonId) : undefined;
      return [r.qid, ...(l?.exercises.map((e) => e.id) ?? [])];
    }))];
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <Box>
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <div className="text-[0.75rem] text-slate-400">{title}</div>
              <div className={`font-mono text-[2.5rem] font-bold leading-none ${last.passed ? 'text-emerald-300' : 'text-amber-300'}`}>
                {last.score}
                <span className="text-[1rem] text-slate-500">/100</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-[0.8125rem]">
              <Stat n={last.correct} l="corrette" c="text-emerald-300" />
              <Stat n={last.wrong} l="errate" c="text-red-300" />
              <Stat n={last.missing} l="mancanti" c="text-slate-300" />
            </div>
            <div className={`ml-auto rounded-md px-3 py-1.5 text-[0.8125rem] font-semibold ${last.passed ? 'bg-emerald-500/15 text-emerald-200' : 'bg-amber-500/15 text-amber-100'}`}>
              {exam.kind === 'review' || exam.kind === 'recovery' ? 'Esito registrato nel ripasso' : last.passed ? `Superato (soglia ${state.settings.passScore})` : `Non superato (soglia ${state.settings.passScore})`}
            </div>
          </div>
          {wrongLessons.length > 0 && (
            <div className="mt-4 border-t border-slate-800 pt-3">
              <div className="mb-2 text-[0.8125rem] font-semibold text-slate-200">Da consolidare</div>
              <div className="flex flex-wrap gap-2">
                {wrongLessons.map((id) => (
                  <button key={id} onClick={() => openLesson(id)} className="rounded-md border border-slate-700 px-2 py-1 text-[0.78125rem] text-slate-200 hover:bg-slate-800">
                    {sessionById(id)?.title}
                  </button>
                ))}
              </div>
              <button onClick={() => startExam('recovery', exam.scope, recovery)} className="mt-3 flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-[0.8125rem] font-semibold text-white hover:bg-blue-500">
                <RotateCcw size={14} /> Esercizi di recupero ({recovery.length})
              </button>
            </div>
          )}
        </Box>
        {questions.map(({ q }, i) => {
          const r = result[i]!;
          return (
            <Box key={q.id}>
              <div className="flex gap-2">
                <span className="mt-0.5">{r.verdict === 'correct' ? <CheckCircle2 size={16} className="text-emerald-400" /> : <XCircle size={16} className={r.verdict === 'missing' ? 'text-slate-500' : 'text-red-400'} />}</span>
                <div className="min-w-0 flex-1 text-[0.875rem]">
                  <p className="text-slate-100">
                    <Rich text={q.q} />
                  </p>
                  <p className="mt-1 text-slate-400">
                    La tua risposta: {r.verdict === 'missing' ? 'nessuna' : q.type === 'mc' ? q.options[answers[q.id] as number] : q.type === 'tf' ? (answers[q.id] ? 'Vero' : 'Falso') : String(answers[q.id])}
                    {r.verdict !== 'correct' && <> · Corretta: <span className="text-emerald-300">{fmtAnswer(q)}</span></>}
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-300">
                    <span className="text-slate-500">Procedimento: </span>
                    <Rich text={q.explain} />
                  </p>
                </div>
              </div>
            </Box>
          );
        })}
        <button onClick={() => go('dashboard')} className="rounded-md px-3 py-1.5 text-[0.8125rem] text-slate-300 hover:bg-slate-800">
          Torna alla dashboard
        </button>
      </div>
    );
  }

  const answered = questions.filter(({ q }) => answers[q.id] !== undefined && answers[q.id] !== '').length;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="sticky top-0 z-10 -mx-1 flex items-center gap-3 bg-slate-950/95 px-1 py-2 backdrop-blur">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[0.9375rem] font-semibold text-white">{title}</div>
          <div className="text-[0.75rem] text-slate-400">
            {answered}/{questions.length} risposte · soglia {state.settings.passScore}/100
          </div>
        </div>
        {limitS > 0 && (
          <span className={`flex items-center gap-1 font-mono text-[0.875rem] ${left < 60 ? 'text-red-300' : 'text-slate-200'}`}>
            <Timer size={15} /> {Math.floor(Math.max(0, left) / 60)}:{String(Math.max(0, left) % 60).padStart(2, '0')}
          </span>
        )}
        <button onClick={submit} className="rounded-md bg-blue-600 px-4 py-2 text-[0.875rem] font-semibold text-white hover:bg-blue-500">
          Consegna
        </button>
      </div>
      {questions.map(({ q }, i) => (
        <Box key={q.id}>
          <p className="mb-2 text-[0.9375rem] text-slate-100">
            <span className="mr-2 font-mono text-[0.75rem] text-blue-400">{i + 1}.</span>
            <Rich text={q.q} />
          </p>
          <QuestionInput q={q} value={answers[q.id]} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} />
        </Box>
      ))}
      <button onClick={submit} className="rounded-md bg-blue-600 px-4 py-2 text-[0.875rem] font-semibold text-white hover:bg-blue-500">
        Consegna l'esame
      </button>
    </div>
  );
}

const Stat = ({ n, l, c }: { n: number; l: string; c: string }) => (
  <div>
    <div className={`font-mono text-[1.25rem] ${c}`}>{n}</div>
    <div className="text-[0.6875rem] text-slate-500">{l}</div>
  </div>
);

