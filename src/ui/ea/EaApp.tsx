import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Award, BookMarked, BookOpen, Bot, Calculator, CalendarClock, CheckCircle2, ChevronDown, ChevronRight, Cpu, Flame, GraduationCap, HardHat, Layers, LayoutDashboard, Library, Lightbulb, ListChecks, Menu, NotebookPen, Play, Settings, Target, TrendingUp, Wrench } from 'lucide-react';
import { MODULES, SESSIONS, sessionById } from '../../academy/ea/curriculum';
import { LESSONS, questionById } from '../../academy/ea/index';
import { completion, dueReviews, hasContent, isDone, lastDays, nextExam, nextSession, plannedSession, skillStats, streak, techLevel, today, totalMinutes } from '../../academy/ea/progress';
import { useEa, type EaView } from '../../academy/ea/store';
import { TIPS } from '../../academy/ea/tips';
import { ExamView, LessonView } from './EaLesson';
import { AchievementsView, CalculatorsView, ComponentsView, TroubleshootingView } from './EaTools1';
import { CantiereView, FlashcardsView, JournalView, TutorView } from './EaTools2';
import { SimulatorsView } from './Simulators';
import { Rich } from './Rich';

/**
 * Electro Academy: percorso di studio dentro l'Accademia di ElectroLab. Dashboard, percorso di 26 settimane,
 * lezioni, esami, ripasso a intervalli e competenze. Le sezioni storiche dell'Accademia (lezioni brevi, esercizi
 * nel simulatore, percorso CEI) restano raggiungibili da «Altro».
 */

type NavItem = { id: EaView; label: string; icon: ReactNode };
const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Studio',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
      { id: 'percorso', label: 'Percorso', icon: <BookOpen size={18} /> },
      { id: 'ripasso', label: 'Ripasso', icon: <CalendarClock size={18} /> },
      { id: 'flashcard', label: 'Flashcard', icon: <Layers size={18} /> },
      { id: 'cantiere', label: 'Studio in cantiere', icon: <HardHat size={18} /> },
    ],
  },
  {
    title: 'Pratica',
    items: [
      { id: 'simulatori', label: 'Simulatori', icon: <Cpu size={18} /> },
      { id: 'calcolatori', label: 'Calcolatori', icon: <Calculator size={18} /> },
      { id: 'guasti', label: 'Troubleshooting', icon: <Wrench size={18} /> },
      { id: 'componenti', label: 'Enciclopedia', icon: <Library size={18} /> },
    ],
  },
  {
    title: 'Personale',
    items: [
      { id: 'tutor', label: 'Tutor AI', icon: <Bot size={18} /> },
      { id: 'quaderno', label: 'Quaderno di cantiere', icon: <NotebookPen size={18} /> },
      { id: 'competenze', label: 'Competenze', icon: <TrendingUp size={18} /> },
      { id: 'traguardi', label: 'Traguardi', icon: <Award size={18} /> },
      { id: 'impostazioni', label: 'Impostazioni', icon: <Settings size={18} /> },
      { id: 'altro', label: 'Lezioni brevi e CEI', icon: <BookMarked size={18} /> },
    ],
  },
];
const ALL_NAV = GROUPS.flatMap((g) => g.items);
const MOBILE: NavItem[] = [
  { id: 'dashboard', label: 'Home', icon: <LayoutDashboard size={18} /> },
  { id: 'percorso', label: 'Percorso', icon: <BookOpen size={18} /> },
  { id: 'cantiere', label: 'Cantiere', icon: <HardHat size={18} /> },
  { id: 'tutor', label: 'Tutor', icon: <Bot size={18} /> },
  { id: 'menu' as EaView, label: 'Menu', icon: <Menu size={18} /> },
];

/** Tempo di studio: conta solo mentre si è su lezione, esame o ripasso, con la pagina visibile e un'interazione negli ultimi 2 minuti. */
function useStudyTimer(active: boolean) {
  const tick = useEa((s) => s.tick);
  const lastInput = useRef(Date.now());
  useEffect(() => {
    const mark = () => (lastInput.current = Date.now());
    const evs = ['pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart', 'mousemove'] as const;
    evs.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    return () => evs.forEach((e) => window.removeEventListener(e, mark));
  }, []);
  useEffect(() => {
    if (!active) return;
    const h = setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - lastInput.current < 120_000) tick(0.5);
    }, 30_000);
    return () => clearInterval(h);
  }, [active, tick]);
}

export function EaApp({ classic }: { classic: ReactNode }) {
  const view = useEa((s) => s.view);
  const go = useEa((s) => s.go);
  useStudyTimer(view === 'lezione' || view === 'esame' || view === 'ripasso' || view === 'flashcard' || view === 'simulatori' || view === 'calcolatori' || view === 'guasti' || view === 'componenti' || view === 'tutor');
  const main = useRef<HTMLDivElement>(null);
  useEffect(() => {
    main.current?.scrollTo({ top: 0 });
  }, [view]);
  const current = view === 'lezione' || view === 'esame' ? 'percorso' : view;
  return (
    <div className="flex min-h-0 flex-1 bg-slate-950">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-slate-800 bg-slate-900/50 p-3 lg:flex">
        <div className="mb-4 flex items-center gap-2 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <GraduationCap size={18} />
          </div>
          <div className="leading-tight">
            <div className="text-[0.875rem] font-bold text-white">Electro Academy</div>
            <div className="text-[0.6875rem] text-slate-500">percorso di 26 settimane</div>
          </div>
        </div>
        <nav className="space-y-3 overflow-y-auto" aria-label="Sezioni di Electro Academy">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <div className="px-3 pb-1 text-[0.65625rem] font-semibold uppercase tracking-wider text-slate-500">{g.title}</div>
              {g.items.map((n) => (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  aria-current={current === n.id ? 'page' : undefined}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-left text-[0.84375rem] ${current === n.id ? 'bg-blue-600/15 font-semibold text-blue-200' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                  {n.icon}
                  {n.label}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div ref={main} className="min-h-0 flex-1 overflow-y-auto px-4 pb-24 pt-5 lg:px-8 lg:pb-8">
          {view === 'dashboard' && <Dashboard />}
          {view === 'percorso' && <Course />}
          {view === 'lezione' && <LessonView />}
          {view === 'esame' && <ExamView />}
          {view === 'ripasso' && <ReviewHub />}
          {view === 'competenze' && <Skills />}
          {view === 'impostazioni' && <SettingsView />}
          {view === 'altro' && classic}
          {view === 'cantiere' && <CantiereView />}
          {view === 'flashcard' && <FlashcardsView />}
          {view === 'quaderno' && <JournalView />}
          {view === 'tutor' && <TutorView />}
          {view === 'simulatori' && <SimulatorsView />}
          {view === 'calcolatori' && <CalculatorsView />}
          {view === 'guasti' && <TroubleshootingView />}
          {view === 'componenti' && <ComponentsView />}
          {view === 'traguardi' && <AchievementsView />}
          {view === 'menu' && <MenuView />}
        </div>
        <nav className="fixed inset-x-0 bottom-0 z-20 flex border-t border-slate-800 bg-slate-900/95 backdrop-blur lg:hidden" aria-label="Sezioni di Electro Academy">
          {MOBILE.map((n) => (
            <button key={n.id} onClick={() => go(n.id)} aria-current={current === n.id || (n.id === 'menu' && !MOBILE.some((m) => m.id === current)) ? 'page' : undefined} className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[0.65625rem] ${current === n.id ? 'text-blue-300' : 'text-slate-400'}`}>
              {n.icon}
              {n.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

/** Menu completo per gli schermi piccoli. */
function MenuView() {
  const go = useEa((s) => s.go);
  return (
    <div className="mx-auto max-w-xl space-y-4">
      {GROUPS.map((g) => (
        <section key={g.title}>
          <h2 className="mb-2 text-[0.75rem] font-semibold uppercase tracking-wider text-slate-500">{g.title}</h2>
          <div className="grid grid-cols-2 gap-2">
            {g.items.map((n) => (
              <button key={n.id} onClick={() => go(n.id)} className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-left text-[0.875rem] text-slate-200">
                <span className="text-blue-300">{n.icon}</span>
                {n.label}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
void ALL_NAV;

// ------------------------------------------------------------------ comuni

const Card = ({ title, children, right, className = '' }: { title?: string; children: ReactNode; right?: ReactNode; className?: string }) => (
  <section className={`rounded-xl border border-slate-800 bg-slate-900/60 p-4 ${className}`}>
    {(title || right) && (
      <div className="mb-3 flex items-center justify-between gap-2">
        {title && <h2 className="text-[0.8125rem] font-semibold uppercase tracking-wide text-slate-400">{title}</h2>}
        {right}
      </div>
    )}
    {children}
  </section>
);

const fmtMin = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${String(Math.round(m % 60)).padStart(2, '0')} min` : `${Math.round(m)} min`);
const dayLabel = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('it-IT', { weekday: 'short' });

/** Grafico a barre (minuti) in SVG. */
function Bars({ data, goal, labels }: { data: number[]; goal?: number; labels: string[] }) {
  const max = Math.max(goal ?? 0, ...data, 10);
  const w = 100 / data.length;
  return (
    <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="h-32 w-full" role="img" aria-label="Minuti di studio">
      {goal ? <line x1={0} x2={100} y1={44 - (goal / max) * 40} y2={44 - (goal / max) * 40} stroke="#64748b" strokeWidth={0.3} strokeDasharray="1.5 1" /> : null}
      {data.map((v, i) => {
        const h = (v / max) * 40;
        return <rect key={i} x={i * w + w * 0.18} y={44 - h} width={w * 0.64} height={Math.max(h, v > 0 ? 0.6 : 0)} rx={0.6} fill={goal && v >= goal ? '#34d399' : '#3b82f6'} />;
      })}
      {labels.map((l, i) =>
        l ? (
          <text key={i} x={i * w + w / 2} y={49.5} fontSize={3.2} textAnchor="middle" fill="#94a3b8">
            {l}
          </text>
        ) : null,
      )}
    </svg>
  );
}

// ------------------------------------------------------------------ dashboard

function Dashboard() {
  const state = useEa((s) => s.state);
  const openLesson = useEa((s) => s.openLesson);
  const go = useEa((s) => s.go);
  const startExam = useEa((s) => s.startExam);
  const [tipOffset, setTipOffset] = useState(0);
  const now = today();
  const todayMin = state.minutes[now] ?? 0;
  const goal = state.settings.dailyGoalMin;
  const planned = plannedSession(state);
  const next = nextSession(state);
  const exam = nextExam(state);
  const due = dueReviews(state);
  const skills = skillStats(state);
  const level = techLevel(state);
  const pass = state.settings.passScore;
  const acquired = skills.filter((s) => s.mastery !== null && s.mastery >= pass);
  const weak = skills.filter((s) => s.mastery !== null && s.mastery < pass);
  const dayIndex = Math.floor(new Date(`${now}T12:00:00`).getTime() / 86_400_000);
  const tip = TIPS[(dayIndex + tipOffset) % TIPS.length]!;
  const week = lastDays(state, 7);
  const month = lastDays(state, 84);
  const weeks = Array.from({ length: 12 }, (_, i) => month.slice(i * 7, i * 7 + 7).reduce((a, d) => a + d.min, 0));
  const errors = state.errors.slice(0, 5).map((e) => ({ ...e, q: questionById(e.qid) })).filter((e) => e.q);
  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[1.5rem] font-bold tracking-tight text-white">Electro Academy</h1>
          <p className="text-[0.8125rem] text-slate-400">
            Livello {level.n}: {level.label} · {level.xp.toLocaleString('it-IT')} XP · {Math.round(completion(state) * 100)}% del percorso
          </p>
        </div>
        <button onClick={() => go('impostazioni')} aria-label="Impostazioni" className="ml-auto rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-slate-200 lg:hidden">
          <Settings size={18} />
        </button>
        {next && (
          <button onClick={() => openLesson(next.id)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-[0.9375rem] font-semibold text-white shadow-lg shadow-blue-900/40 hover:bg-blue-500">
            <Play size={16} fill="currentColor" /> Continua a studiare
          </button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card title="Lezione del giorno" className="md:col-span-2">
          <div className="text-[0.75rem] text-slate-500">
            Giorno {planned.day} · settimana {planned.week} · modulo {MODULES.find((m) => m.id === planned.moduleId)!.n}
          </div>
          <div className="mt-1 text-[1.125rem] font-semibold text-white">{planned.title}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={() => openLesson(planned.id)} className="rounded-md border border-slate-700 px-3 py-1.5 text-[0.8125rem] text-slate-200 hover:bg-slate-800">
              Apri
            </button>
            {!hasContent(planned) && <span className="self-center text-[0.75rem] text-amber-200">Contenuto in preparazione</span>}
            {next && next.id !== planned.id && (
              <button onClick={() => openLesson(next.id)} className="rounded-md border border-slate-700 px-3 py-1.5 text-[0.8125rem] text-slate-200 hover:bg-slate-800">
                Prossima disponibile: {next.title}
              </button>
            )}
          </div>
        </Card>
        <Card title="Oggi">
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-[1.75rem] font-bold text-white">{Math.round(todayMin)}</span>
            <span className="text-[0.8125rem] text-slate-400">/ {goal} min</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full rounded-full bg-blue-500" style={{ width: `${Math.min(100, (todayMin / goal) * 100)}%` }} />
          </div>
          <div className="mt-2 text-[0.75rem] text-slate-500">Totale: {fmtMin(totalMinutes(state))}</div>
        </Card>
        <Card title="Serie">
          <div className="flex items-center gap-2">
            <Flame size={26} className={streak(state) ? 'text-orange-400' : 'text-slate-600'} />
            <span className="font-mono text-[1.75rem] font-bold text-white">{streak(state)}</span>
            <span className="text-[0.8125rem] text-slate-400">giorni consecutivi</span>
          </div>
          <div className="mt-2 text-[0.75rem] text-slate-500">Conta un giorno con almeno 5 minuti di studio.</div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Prossimo esame">
          {exam ? (
            <>
              <div className="text-[0.9375rem] font-semibold text-white">{exam.title}</div>
              <div className="text-[0.75rem] text-slate-500">Giorno {exam.day} del percorso</div>
              <button onClick={() => openLesson(exam.id)} className="mt-3 rounded-md border border-slate-700 px-3 py-1.5 text-[0.8125rem] text-slate-200 hover:bg-slate-800">
                Vai al ripasso
              </button>
            </>
          ) : (
            <div className="text-[0.875rem] text-slate-400">Tutti gli esami superati.</div>
          )}
        </Card>
        <Card title="Ripassi consigliati">
          <div className="font-mono text-[1.75rem] font-bold text-white">{due.length}</div>
          <div className="text-[0.75rem] text-slate-500">domande da ripassare oggi (intervalli di 1, 3, 7, 14, 30 giorni)</div>
          <button
            disabled={!due.length}
            onClick={() => startExam('review', 'ripasso', due.slice(0, 20))}
            className="mt-3 rounded-md bg-blue-600 px-3 py-1.5 text-[0.8125rem] font-semibold text-white hover:bg-blue-500 disabled:opacity-40"
          >
            Ripassa ora
          </button>
        </Card>
        <Card title="Competenze" right={<button onClick={() => go('competenze')} className="text-[0.75rem] text-blue-300 hover:underline">Dettagli</button>}>
          {acquired.length + weak.length === 0 ? (
            <p className="text-[0.8125rem] text-slate-400">Le competenze si calcolano dagli esami: supera il primo per vederle.</p>
          ) : (
            <div className="space-y-1.5 text-[0.8125rem]">
              {acquired.map((s) => (
                <div key={s.id} className="flex items-center gap-1.5 text-emerald-300">
                  <CheckCircle2 size={14} /> {s.label} {s.mastery}%
                </div>
              ))}
              {weak.map((s) => (
                <div key={s.id} className="flex items-center gap-1.5 text-amber-200">
                  <Target size={14} /> Da migliorare: {s.label} {s.mastery}%
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Chicca tecnica del giorno" className="lg:col-span-2" right={<button onClick={() => setTipOffset((x) => x + 1)} className="text-[0.75rem] text-blue-300 hover:underline">Un'altra</button>}>
          <div className="flex gap-3">
            <Lightbulb size={20} className="mt-0.5 shrink-0 text-amber-300" />
            <div>
              <div className="text-[0.9375rem] font-semibold text-white">{tip.q}</div>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-slate-300">
                <Rich text={tip.a} />
              </p>
            </div>
          </div>
        </Card>
        <Card title="Ultimi errori">
          {errors.length === 0 ? (
            <p className="text-[0.8125rem] text-slate-400">Nessun errore registrato.</p>
          ) : (
            <ul className="space-y-2">
              {errors.map((e, i) => (
                <li key={i}>
                  <button onClick={() => openLesson(e.q!.lessonId)} className="text-left text-[0.8125rem] leading-snug text-slate-300 hover:text-white">
                    <Rich text={e.q!.q.q} />
                    <span className="block text-[0.6875rem] text-slate-500">{sessionById(e.q!.lessonId)?.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Ultimi 7 giorni (minuti)">
          <Bars data={week.map((d) => d.min)} goal={goal} labels={week.map((d) => dayLabel(d.day))} />
        </Card>
        <Card title="Ultime 12 settimane (minuti)">
          <Bars data={weeks} goal={goal * 7} labels={weeks.map((_, i) => (i % 3 === 0 ? `-${11 - i}s` : ''))} />
        </Card>
        <Card title="Calendario">
          <Heatmap days={month} goal={goal} />
        </Card>
      </div>
    </div>
  );
}

function Heatmap({ days, goal }: { days: { day: string; min: number }[]; goal: number }) {
  const cols = Math.ceil(days.length / 7);
  return (
    <div>
      <div className="grid grid-flow-col gap-1" style={{ gridTemplateRows: 'repeat(7, minmax(0, 1fr))', gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {days.map((d) => {
          const r = d.min / goal;
          const c = d.min === 0 ? 'bg-slate-800' : r < 0.34 ? 'bg-blue-900' : r < 0.67 ? 'bg-blue-700' : r < 1 ? 'bg-blue-500' : 'bg-emerald-400';
          return <div key={d.day} title={`${d.day}: ${Math.round(d.min)} min`} className={`aspect-square rounded-sm ${c}`} />;
        })}
      </div>
      <div className="mt-2 text-[0.6875rem] text-slate-500">Ultime 12 settimane; verde = obiettivo raggiunto.</div>
    </div>
  );
}

// ------------------------------------------------------------------ percorso

function Course() {
  const state = useEa((s) => s.state);
  const openLesson = useEa((s) => s.openLesson);
  const next = nextSession(state);
  const [open, setOpen] = useState<string>(() => (next ? next.moduleId : 'm1'));
  return (
    <div className="mx-auto max-w-4xl space-y-3">
      <div>
        <h1 className="text-[1.375rem] font-bold text-white">Percorso formativo</h1>
        <p className="text-[0.8125rem] text-slate-400">
          26 settimane, 182 sessioni da circa 60 minuti: 6 lezioni e un giorno di ripasso con esame ogni settimana. Pronte {LESSONS.length} lezioni su {SESSIONS.filter((s) => s.kind === 'lesson').length}; le altre sono segnate «in preparazione».
        </p>
      </div>
      {MODULES.map((m) => {
        const ses = SESSIONS.filter((s) => s.moduleId === m.id);
        const done = ses.filter((s) => isDone(state, s.id)).length;
        const isOpen = open === m.id;
        return (
          <section key={m.id} className="rounded-xl border border-slate-800 bg-slate-900/60">
            <button onClick={() => setOpen(isOpen ? '' : m.id)} aria-expanded={isOpen} className="flex w-full items-center gap-3 px-4 py-3 text-left">
              {isOpen ? <ChevronDown size={16} className="text-slate-500" /> : <ChevronRight size={16} className="text-slate-500" />}
              <span className="font-mono text-[0.75rem] text-blue-400">M{m.n}</span>
              <span className="flex-1 text-[0.9375rem] font-semibold text-white">{m.title}</span>
              <span className="text-[0.75rem] text-slate-400">
                {m.weeks} sett. · {done}/{ses.length}
              </span>
            </button>
            {isOpen && (
              <ol className="border-t border-slate-800 px-2 py-2">
                {ses.map((s) => {
                  const ready = hasContent(s);
                  const d = isDone(state, s.id);
                  return (
                    <li key={s.id}>
                      <button
                        onClick={() => openLesson(s.id)}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[0.875rem] hover:bg-slate-800 ${s.kind === 'review' ? 'bg-slate-950/40' : ''} ${next?.id === s.id ? 'ring-1 ring-blue-500/60' : ''}`}
                      >
                        <span className="w-14 shrink-0 font-mono text-[0.6875rem] text-slate-500">g. {s.day}</span>
                        {d ? <CheckCircle2 size={15} className="shrink-0 text-emerald-400" /> : s.kind === 'review' ? <ListChecks size={15} className="shrink-0 text-blue-400" /> : <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-slate-600" />}
                        <span className={`flex-1 ${ready ? 'text-slate-100' : 'text-slate-500'}`}>{s.title}</span>
                        {!ready && <span className="text-[0.6875rem] text-slate-600">in preparazione</span>}
                        {next?.id === s.id && <span className="rounded bg-blue-600/20 px-1.5 py-0.5 text-[0.6875rem] text-blue-200">prossima</span>}
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </section>
        );
      })}
    </div>
  );
}

// ------------------------------------------------------------------ ripasso

function ReviewHub() {
  const state = useEa((s) => s.state);
  const startExam = useEa((s) => s.startExam);
  const due = dueReviews(state);
  const upcoming = Object.values(state.review)
    .map((r) => r.due)
    .filter((d) => d > today())
    .sort();
  const byDay = upcoming.reduce<Record<string, number>>((a, d) => ((a[d] = (a[d] ?? 0) + 1), a), {});
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-[1.375rem] font-bold text-white">Ripasso a intervalli</h1>
      <Card>
        <p className="text-[0.875rem] leading-relaxed text-slate-300">
          Ogni domanda d'esame risposta torna dopo 1, 3, 7, 14 e 30 giorni se rispondi giusto; se sbagli riparte da domani. Così si ripassa proprio quello che si sta per dimenticare.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="font-mono text-[2rem] font-bold text-white">{due.length}</span>
          <span className="text-[0.875rem] text-slate-400">domande da ripassare oggi</span>
          <button
            disabled={!due.length}
            onClick={() => startExam('review', 'ripasso', due.slice(0, 20))}
            className="ml-auto rounded-md bg-blue-600 px-4 py-2 text-[0.875rem] font-semibold text-white hover:bg-blue-500 disabled:opacity-40"
          >
            {due.length > 20 ? 'Ripassa le prime 20' : 'Ripassa ora'}
          </button>
        </div>
      </Card>
      <Card title="Prossimi ripassi">
        {Object.keys(byDay).length === 0 ? (
          <p className="text-[0.8125rem] text-slate-400">Nessun ripasso programmato: arriveranno dopo i primi esami.</p>
        ) : (
          <ul className="space-y-1 text-[0.8125rem] text-slate-300">
            {Object.entries(byDay)
              .slice(0, 10)
              .map(([d, n]) => (
                <li key={d} className="flex justify-between">
                  <span>{new Date(`${d}T12:00:00`).toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                  <span className="font-mono">{n}</span>
                </li>
              ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

// ------------------------------------------------------------------ competenze

function Skills() {
  const state = useEa((s) => s.state);
  const openLesson = useEa((s) => s.openLesson);
  const stats = useMemo(() => skillStats(state), [state]);
  const pass = state.settings.passScore;
  const attempts = [...state.attempts].reverse().slice(0, 10);
  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <div>
        <h1 className="text-[1.375rem] font-bold text-white">Competenze</h1>
        <p className="text-[0.8125rem] text-slate-400">Calcolate dalle verifiche: per ogni competenza, la quota di domande la cui ultima risposta è giusta. Le lezioni solo aperte non contano.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.id}>
            <div className="flex items-baseline justify-between">
              <span className="text-[0.9375rem] font-semibold text-white">{s.label}</span>
              <span className={`font-mono text-[1.125rem] ${s.mastery === null ? 'text-slate-600' : s.mastery >= pass ? 'text-emerald-300' : 'text-amber-200'}`}>{s.mastery === null ? '—' : `${s.mastery}%`}</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div className={`h-full rounded-full ${s.mastery !== null && s.mastery >= pass ? 'bg-emerald-400' : 'bg-blue-500'}`} style={{ width: `${s.mastery ?? 0}%` }} />
            </div>
            <div className="mt-2 space-y-0.5 text-[0.75rem] text-slate-400">
              <div>
                Domande verificate: {s.answered}/{s.total || '—'} · lezioni superate: {s.lessonsDone}/{s.lessonsTotal}
              </div>
              <div>Ultima verifica: {s.lastCheck ? new Date(s.lastCheck).toLocaleDateString('it-IT') : '—'}</div>
              {s.total === 0 && <div className="text-slate-500">Nessuna lezione pronta per questa competenza.</div>}
            </div>
            {s.toRecover.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {s.toRecover.map((id) => (
                  <button key={id} onClick={() => openLesson(id)} className="rounded border border-amber-500/40 px-1.5 py-0.5 text-[0.6875rem] text-amber-200 hover:bg-amber-500/10">
                    Recupera: {sessionById(id)?.title}
                  </button>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>
      <Card title="Ultimi esami">
        {attempts.length === 0 ? (
          <p className="text-[0.8125rem] text-slate-400">Nessun esame svolto.</p>
        ) : (
          <table className="w-full text-[0.8125rem]">
            <tbody>
              {attempts.map((a) => (
                <tr key={a.id} className="border-b border-slate-800/60">
                  <td className="py-1.5 text-slate-400">{new Date(a.at).toLocaleDateString('it-IT')}</td>
                  <td className="py-1.5 text-slate-200">{a.kind === 'review' ? 'Ripasso' : a.kind === 'recovery' ? `Recupero: ${sessionById(a.scope)?.title ?? ''}` : sessionById(a.scope)?.title}</td>
                  <td className={`py-1.5 text-right font-mono ${a.passed ? 'text-emerald-300' : 'text-amber-200'}`}>{a.score}/100</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      <p className="text-[0.6875rem] text-slate-500">I livelli e le competenze sono interni a ElectroLab: non sono qualifiche professionali riconosciute.</p>
    </div>
  );
}

// ------------------------------------------------------------------ impostazioni

function SettingsView() {
  const state = useEa((s) => s.state);
  const setSettings = useEa((s) => s.setSettings);
  const [pass, setPass] = useState(String(state.settings.passScore));
  const [goal, setGoal] = useState(String(state.settings.dailyGoalMin));
  const commit = () => {
    const p = Math.min(100, Math.max(50, Math.round(Number(pass) || 85)));
    const g = Math.min(240, Math.max(10, Math.round(Number(goal) || 60)));
    setSettings({ passScore: p, dailyGoalMin: g });
    setPass(String(p));
    setGoal(String(g));
  };
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-[1.375rem] font-bold text-white">Impostazioni</h1>
      <Card>
        <label className="block text-[0.8125rem] text-slate-300">
          Soglia di superamento degli esami (50–100)
          <input value={pass} onChange={(e) => setPass(e.target.value)} onBlur={commit} inputMode="numeric" className="mt-1 block w-32 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-blue-500" />
        </label>
        <label className="mt-4 block text-[0.8125rem] text-slate-300">
          Obiettivo di studio giornaliero in minuti (10–240)
          <input value={goal} onChange={(e) => setGoal(e.target.value)} onBlur={commit} inputMode="numeric" className="mt-1 block w-32 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-blue-500" />
        </label>
      </Card>
      <Card>
        <p className="text-[0.8125rem] leading-relaxed text-slate-400">
          I progressi si salvano in questo browser e, se hai fatto l'accesso, nel tuo account ElectroLab. Il tempo di studio conta solo mentre sei su una lezione, un esame o un ripasso, con la pagina visibile e un'attività negli ultimi due minuti.
        </p>
      </Card>
    </div>
  );
}

