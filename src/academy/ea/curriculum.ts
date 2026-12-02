/**
 * Electro Academy: percorso di 26 settimane, 182 sessioni giornaliere da circa 60 minuti.
 * Ogni settimana ha 6 lezioni e una sessione di ripasso con l'esame settimanale; l'ultima settimana di ogni modulo
 * si chiude con l'esame di modulo. Le lezioni con contenuto completo sono in lessons/; le altre hanno per ora solo
 * il titolo e lo dichiarano nell'interfaccia (nessun contenuto inventato presentato come pronto).
 */

export type SkillId =
  | 'elettrotecnica'
  | 'civili'
  | 'industriali'
  | 'protezioni'
  | 'diagnostica'
  | 'schemi'
  | 'cabine'
  | 'automazione'
  | 'plc'
  | 'reti'
  | 'normative'
  | 'sicurezza';

export const SKILLS: { id: SkillId; label: string }[] = [
  { id: 'elettrotecnica', label: 'Elettrotecnica' },
  { id: 'civili', label: 'Impianti civili' },
  { id: 'industriali', label: 'Impianti industriali' },
  { id: 'protezioni', label: 'Protezioni' },
  { id: 'diagnostica', label: 'Diagnostica' },
  { id: 'schemi', label: 'Schemi elettrici' },
  { id: 'cabine', label: 'Cabine MT/BT' },
  { id: 'automazione', label: 'Automazione' },
  { id: 'plc', label: 'PLC' },
  { id: 'reti', label: 'Reti industriali' },
  { id: 'normative', label: 'Normative' },
  { id: 'sicurezza', label: 'Sicurezza' },
];

export interface ModuleDef {
  id: string;
  n: number;
  title: string;
  weeks: number;
  skill: SkillId;
  /** Titoli delle lezioni (6 per settimana), con la competenza se diversa da quella del modulo */
  lessons: (string | [string, SkillId])[];
}

export const MODULES: ModuleDef[] = [
  {
    id: 'm1',
    n: 1,
    title: 'Elettrotecnica fondamentale',
    weeks: 3,
    skill: 'elettrotecnica',
    lessons: [
      'Carica, corrente e tensione',
      'Resistenza e legge di Ohm',
      'Resistività, conduttività e resistenza dei cavi',
      'Potenza elettrica ed effetto Joule',
      'Energia elettrica e consumi',
      'Circuiti in serie',
      'Circuiti in parallelo e misti',
      'Leggi di Kirchhoff',
      'Generatore reale e resistenza interna',
      'Corrente alternata: sinusoide, frequenza, valore efficace',
      'Induttanza e reattanza induttiva',
      'Capacità e reattanza capacitiva',
      'Impedenza e sfasamento',
      'Potenza attiva, reattiva e apparente',
      'Fattore di potenza e rifasamento',
      'Sistemi trifase: tensioni di fase e concatenate',
      'Collegamento a stella e a triangolo',
      'Il neutro e i carichi squilibrati',
    ],
  },
  {
    id: 'm2',
    n: 2,
    title: 'Impianti elettrici civili',
    weeks: 3,
    skill: 'civili',
    lessons: [
      'Struttura di un impianto: dal contatore all\'utilizzatore',
      'Impianti monofase e trifase in BT',
      'Tipologie di cavi e designazioni',
      'Sezione e portata dei conduttori',
      'Modalità di posa e fattori di correzione',
      'Caduta di tensione nelle linee',
      'Tubi, canali e scatole di derivazione',
      'Interruttori, deviatori e invertitori',
      ['Relè passo-passo e comandi luce', 'schemi'],
      ['Prese a spina e circuiti prese', 'civili'],
      ['Il quadro elettrico di appartamento', 'schemi'],
      'Suddivisione dei circuiti',
      'Impianto di terra: dispersori e conduttori',
      'Collegamenti equipotenziali',
      'Sistemi di distribuzione TT',
      'Sistemi TN e IT',
      'Dimensionamento di un impianto domestico',
      ['Lettura degli schemi elettrici civili', 'schemi'],
    ],
  },
  {
    id: 'm3',
    n: 3,
    title: 'Protezioni elettriche',
    weeks: 3,
    skill: 'protezioni',
    lessons: [
      'Sovraccarico e cortocircuito: differenze fisiche',
      'Magnetotermico: sganciatore termico e magnetico',
      'Curve B, C e D',
      'Potere di interruzione',
      'Protezione dei conduttori dal sovraccarico',
      'Protezione dei conduttori dal cortocircuito',
      'Differenziale: principio di funzionamento',
      'Differenziali di tipo AC, A, F e B',
      'Differenziali selettivi e ritardati',
      'Dispersioni e guasti a terra',
      'Impedenza dell\'anello di guasto',
      'Fusibili: caratteristiche e impieghi',
      'Selettività amperometrica e cronometrica',
      'Coordinamento e protezione di backup',
      'Sovratensioni e SPD',
      'Scelta coordinata delle protezioni di un quadro',
      'Protezione dei motori',
      'Casi di studio sulle protezioni',
    ],
  },
  {
    id: 'm4',
    n: 4,
    title: 'Misurazioni e diagnostica',
    weeks: 2,
    skill: 'diagnostica',
    lessons: [
      'Il multimetro: misure e categorie',
      'Pinza amperometrica e misure di dispersione',
      'Resistenza e continuità dei conduttori',
      'Resistenza di isolamento',
      'Resistenza di terra',
      'Loop test e impedenza di guasto',
      'Prova dei differenziali',
      'Analizzatori di rete e qualità dell\'energia',
      'Termografia degli impianti',
      'Tensioni fantasma e accoppiamento capacitivo',
      'Metodo sistematico di ricerca guasti',
      'Interpretazione delle misure',
    ],
  },
  {
    id: 'm5',
    n: 5,
    title: 'Elettrotecnica industriale',
    weeks: 3,
    skill: 'industriali',
    lessons: [
      'Teleruttori e contatti ausiliari',
      'Relè e relè temporizzati',
      'Relè termici e salvamotori',
      'Trasformatori monofase',
      'Trasformatori trifase e alimentatori',
      ['Circuiti di comando e di potenza', 'schemi'],
      ['Autoritenuta: marcia e arresto', 'schemi'],
      ['Interblocchi elettrici e meccanici', 'schemi'],
      'Motore asincrono trifase: principio',
      'Dati di targa del motore',
      'Corrente di spunto e avviamento diretto',
      'Avviamento stella-triangolo',
      'Inversione del senso di marcia',
      'Soft starter',
      'Inverter e controllo della velocità',
      'Cablaggio dei quadri industriali',
      ['Lettura degli schemi industriali', 'schemi'],
      'Casi di studio industriali',
    ],
  },
  {
    id: 'm6',
    n: 6,
    title: 'Cabine MT/BT',
    weeks: 2,
    skill: 'cabine',
    lessons: [
      'Distribuzione dell\'energia: AT, MT e BT',
      'Trasformatori MT/BT',
      'Celle di media tensione',
      'Sezionatori e interruttori di MT',
      'Trasformatori di misura TA e TV',
      'Relè di protezione e protezione generale',
      'Guasti a terra in media tensione',
      'Schema unifilare di una cabina',
      'Messa a terra della cabina',
      'Controllori centrali d\'impianto e telecontrollo',
      'Monitoraggio energetico in cabina',
      'Esercizio e manutenzione della cabina',
    ],
  },
  {
    id: 'm7',
    n: 7,
    title: 'Automazione industriale',
    weeks: 3,
    skill: 'automazione',
    lessons: [
      ['Il PLC: struttura e ciclo di scansione', 'plc'],
      ['Siemens S7-1200 e S7-1500', 'plc'],
      ['TIA Portal: primo progetto', 'plc'],
      ['CODESYS: primo progetto', 'plc'],
      ['Linguaggio Ladder', 'plc'],
      ['Structured Text', 'plc'],
      'Ingressi e uscite digitali',
      'Ingressi e uscite analogici',
      'Sensori PNP e NPN',
      'Fotocellule e sensori di prossimità',
      'Encoder',
      'Segnali 4-20 mA e 0-10 V',
      ['Temporizzatori nel PLC', 'plc'],
      ['Contatori nel PLC', 'plc'],
      ['Sequenze automatiche', 'plc'],
      'HMI: progetto di un pannello operatore',
      'Gestione degli allarmi',
      'Progetto completo di automazione',
    ],
  },
  {
    id: 'm8',
    n: 8,
    title: 'Informatica industriale',
    weeks: 2,
    skill: 'reti',
    lessons: [
      'Reti industriali: topologie e livelli',
      'RS485 e Modbus RTU',
      'Modbus TCP',
      'Profinet e Profibus',
      'EtherCAT e bus di campo',
      'OPC UA',
      'MQTT',
      'SCADA',
      'Node-RED e Grafana',
      'Database e monitoraggio energetico',
      'Integrazione IT/OT',
      'Cybersecurity industriale',
    ],
  },
  {
    id: 'm9',
    n: 9,
    title: 'Impianti speciali',
    weeks: 2,
    skill: 'civili',
    lessons: [
      'Fotovoltaico on-grid',
      'Fotovoltaico off-grid',
      'Sistemi di accumulo',
      'Inverter fotovoltaici',
      'Rilevazione incendi e fumi',
      'Antintrusione',
      'Videosorveglianza',
      'Domotica e KNX',
      'Gruppi di continuità (UPS)',
      'Gruppi elettrogeni',
      'Integrazione degli impianti speciali',
      'Casi di studio sugli impianti speciali',
    ],
  },
  {
    id: 'm10',
    n: 10,
    title: 'Normative e sicurezza',
    weeks: 3,
    skill: 'normative',
    lessons: [
      'Come si legge una norma tecnica',
      'CEI 64-8: struttura e campo di applicazione',
      'CEI 0-21 e CEI 0-16: connessione alla rete',
      'Quadri secondo la CEI EN IEC 61439',
      'DM 37/08: progetto e dichiarazione di conformità',
      'Documentazione degli impianti',
      ['D.Lgs. 81/08 e rischio elettrico', 'sicurezza'],
      ['CEI 11-27: lavori elettrici', 'sicurezza'],
      ['Profili PES, PAV e PEI', 'sicurezza'],
      ['Procedure di sicurezza e messa in sicurezza', 'sicurezza'],
      ['Dispositivi di protezione individuale', 'sicurezza'],
      ['Valutazione del rischio elettrico', 'sicurezza'],
      'Verifiche periodiche degli impianti',
      'Responsabilità di progettista e installatore',
      'Aggiornamento normativo: come restare al passo',
      ['Simulazione d\'esame finale: impianti', 'civili'],
      ['Simulazione d\'esame finale: industriale e automazione', 'automazione'],
      ['Riepilogo del percorso e piano di studio avanzato', 'normative'],
    ],
  },
];

export interface Session {
  /** Numero del giorno (1..182) */
  day: number;
  week: number;
  moduleId: string;
  /** 'lesson' = lezione; 'review' = ripasso ed esame settimanale (o di modulo) */
  kind: 'lesson' | 'review';
  title: string;
  skill: SkillId;
  /** Identificativo stabile della lezione */
  id: string;
  /** Ultima settimana del modulo: l'esame è di fine modulo */
  moduleExam?: boolean;
}

function buildSessions(): Session[] {
  const out: Session[] = [];
  let day = 1;
  let week = 1;
  for (const m of MODULES) {
    if (m.lessons.length !== m.weeks * 6) throw new Error(`${m.id}: ${m.lessons.length} lezioni per ${m.weeks} settimane`);
    for (let w = 0; w < m.weeks; w++) {
      for (let k = 0; k < 6; k++) {
        const raw = m.lessons[w * 6 + k]!;
        const [title, skill] = typeof raw === 'string' ? [raw, m.skill] : raw;
        out.push({ day, week, moduleId: m.id, kind: 'lesson', title, skill, id: `${m.id}-l${w * 6 + k + 1}` });
        day++;
      }
      const last = w === m.weeks - 1;
      out.push({
        day,
        week,
        moduleId: m.id,
        kind: 'review',
        title: last ? `Ripasso ed esame di fine modulo: ${m.title}` : `Ripasso ed esame della settimana ${week}`,
        skill: m.skill,
        id: `${m.id}-w${w + 1}`,
        moduleExam: last,
      });
      day++;
      week++;
    }
  }
  return out;
}

export const SESSIONS: Session[] = buildSessions();
export const TOTAL_WEEKS = 26;

export const sessionById = (id: string) => SESSIONS.find((s) => s.id === id);
export const moduleById = (id: string) => MODULES.find((m) => m.id === id)!;
/** Lezioni coperte da una sessione di ripasso: quelle della sua settimana (o dell'intero modulo). */
export function reviewScope(s: Session): Session[] {
  if (s.kind !== 'review') return [s];
  return SESSIONS.filter((x) => x.kind === 'lesson' && (s.moduleExam ? x.moduleId === s.moduleId : x.week === s.week));
}
