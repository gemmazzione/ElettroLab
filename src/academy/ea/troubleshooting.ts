import type { SkillId } from './curriculum';

/**
 * Troubleshooting: scenari simulati di ricerca guasti. Lo studente sceglie misure e ispezioni (ognuna dà un esito),
 * formula la diagnosi tra le ipotesi e riceve una valutazione su diagnosi, metodo, numero di operazioni e sicurezza.
 * Sono esercizi di ragionamento: non descrivono come operare su impianti reali in tensione, che richiede persone
 * qualificate (PES/PAV), procedure e DPI secondo la CEI 11-27.
 */

export interface TsAction {
  id: string;
  label: string;
  /** Esito mostrato dopo l'azione */
  result: string;
  /** L'azione avvicina alla diagnosi */
  useful: boolean;
  /** Azione non sicura: spiegazione del perché (penalità) */
  unsafe?: string;
}

export interface Scenario {
  id: string;
  title: string;
  skill: SkillId;
  context: string;
  /** Descrizione dello schema (righe) */
  schema: string[];
  symptoms: string[];
  actions: TsAction[];
  causes: { id: string; label: string }[];
  answer: string;
  explanation: string;
}

const A = (id: string, label: string, result: string, useful: boolean, unsafe?: string): TsAction => ({ id, label, result, useful, ...(unsafe ? { unsafe } : {}) });

export const SCENARIOS: Scenario[] = [
  {
    id: 'motore-non-parte',
    title: 'Motore trifase che non parte',
    skill: 'industriali',
    context: 'Un compressore da 4 kW con avviamento diretto: si preme MARCIA, il teleruttore si chiude ma il motore ronza e non gira; dopo qualche secondo interviene il relè termico.',
    schema: ['Rete 400 V → interruttore QM1 (3 poli) → fusibili F1-F2-F3 → teleruttore KM1 → relè termico FR1 → motore M1 (triangolo)', 'Comando: arresto NC, marcia NA con autoritenuta, contatto 95-96 di FR1 in serie alla bobina'],
    symptoms: ['Il motore ronza e non parte', 'Il termico interviene dopo qualche secondo', 'Prima del guasto funzionava regolarmente'],
    actions: [
      A('v-rete', 'Misurare le tre tensioni concatenate a monte dei fusibili', 'L1-L2 400 V, L2-L3 400 V, L1-L3 401 V: la rete è regolare.', true),
      A('v-valle', 'Misurare le tensioni concatenate a valle dei fusibili, con teleruttore aperto', 'L1-L2 400 V, L2-L3 228 V, L1-L3 230 V: una fase a valle è «trascinata» (tensione indotta), segno di una fase mancante.', true),
      A('fusibili', 'Sezionare, verificare l\'assenza di tensione e provare la continuità dei fusibili', 'F3 è interrotto; F1 e F2 sono integri.', true),
      A('bobina', 'Controllare la tensione della bobina del teleruttore', '230 V presenti: il teleruttore si eccita correttamente.', false),
      A('isolamento', 'Misurare la resistenza d\'isolamento del motore (a motore scollegato)', 'Oltre 100 MΩ su tutte le fasi verso massa: isolamento buono.', false),
      A('toccare', 'Aprire la morsettiera del motore in funzione per vedere se i fili sono caldi', 'Azione pericolosa: parti attive accessibili in tensione.', false, 'Mai aprire morsettiere in tensione per «toccare con mano»: si seziona e si verifica l\'assenza di tensione prima.'),
      A('riarmo', 'Riarmare il termico e riprovare più volte', 'Il motore continua a ronzare, si scalda e il termico interviene di nuovo.', false, 'Riavviare più volte un motore in mancanza di fase lo surriscalda e può danneggiarlo: prima si cerca la causa.'),
    ],
    causes: [
      { id: 'fase', label: 'Mancanza di una fase (fusibile interrotto)' },
      { id: 'termico', label: 'Relè termico tarato troppo basso' },
      { id: 'bobina', label: 'Bobina del teleruttore guasta' },
      { id: 'isolamento', label: 'Isolamento del motore verso massa' },
    ],
    answer: 'fase',
    explanation: 'Con una sola fase mancante il motore trifase fermo non ha coppia di avviamento: ronza, assorbe corrente elevata e il termico interviene. Le tensioni a valle dei fusibili e la prova di continuità individuano F3. Prima di sostituirlo si cerca il motivo dell\'intervento.',
  },
  {
    id: 'differenziale-scatta',
    title: 'Differenziale che scatta di notte',
    skill: 'protezioni',
    context: 'In un appartamento il differenziale generale da 30 mA scatta più volte, soprattutto di notte, senza che nessuno usi apparecchi particolari.',
    schema: ['Generale magnetotermico 2P → differenziale 30 mA tipo A → linee luci, prese, cucina, scaldabagno'],
    symptoms: ['Interventi casuali, spesso di notte', 'Il riarmo riesce subito', 'Lo scaldabagno elettrico si accende di notte con la tariffa oraria'],
    actions: [
      A('linee', 'Sezionare le linee una alla volta e osservare quale fa intervenire il differenziale', 'Con la linea scaldabagno aperta non interviene più per tre giorni.', true),
      A('pinza', 'Misurare con la pinza la corrente di dispersione sulla linea scaldabagno (fase e neutro insieme)', 'Circa 18 mA con resistenza in funzione, sotto 1 mA a resistenza spenta.', true),
      A('isol', 'Misurare l\'isolamento della resistenza dello scaldabagno (scollegata)', '0,3 MΩ verso massa: isolamento degradato.', true),
      A('tasto', 'Premere il tasto di prova del differenziale', 'Il differenziale interviene: il meccanismo funziona.', false),
      A('sostituire', 'Sostituire il differenziale con uno da 300 mA', 'Non si interviene più… ma si è tolta la protezione addizionale.', false, 'Aumentare la IΔn per non far scattare il differenziale nasconde il guasto e riduce la protezione delle persone.'),
      A('neutro', 'Verificare che i neutri delle linee siano tutti a valle dello stesso differenziale', 'Corretto: non ci sono neutri condivisi con altri differenziali.', false),
    ],
    causes: [
      { id: 'scaldabagno', label: 'Dispersione verso terra della resistenza dello scaldabagno' },
      { id: 'diff', label: 'Differenziale difettoso' },
      { id: 'neutri', label: 'Neutri uniti tra differenziali diversi' },
      { id: 'sovraccarico', label: 'Sovraccarico notturno' },
    ],
    answer: 'scaldabagno',
    explanation: 'Gli interventi coincidono con l\'accensione notturna dello scaldabagno: la resistenza ha l\'isolamento degradato e disperde verso terra circa 18 mA, che sommati alle dispersioni degli altri apparecchi superano la soglia d\'intervento. Si ripara o sostituisce la resistenza.',
  },
  {
    id: 'magnetotermico-cucina',
    title: 'Magnetotermico della cucina che interviene',
    skill: 'protezioni',
    context: 'Il magnetotermico C16 della linea cucina interviene dopo qualche minuto quando sono accesi forno e lavastoviglie.',
    schema: ['Differenziale 30 mA → magnetotermico C16 → linea prese cucina in 2,5 mm²: forno 2,5 kW, lavastoviglie 2 kW, microonde 1 kW'],
    symptoms: ['Interviene dopo alcuni minuti, non subito', 'Nessun segno di bruciature'],
    actions: [
      A('pinza', 'Misurare con la pinza la corrente sulla fase con forno e lavastoviglie accesi', 'Circa 19,5 A in modo continuativo.', true),
      A('calcolo', 'Sommare le potenze degli apparecchi accesi', '4,5 kW a 230 V ≈ 19,6 A: oltre i 16 A del magnetotermico.', true),
      A('dispersione', 'Misurare la dispersione verso terra della linea', 'Sotto 1 mA: nessuna dispersione significativa.', false),
      A('isolamento', 'Misurare l\'isolamento della linea (scollegata)', 'Oltre 500 MΩ: buono.', false),
      A('25a', 'Sostituire il C16 con un C25', 'Non interviene più.', false, 'Aumentare la taglia senza verificare la portata del cavo (2,5 mm²) e delle prese lascia la linea non protetta dal sovraccarico: rischio di surriscaldamento.'),
    ],
    causes: [
      { id: 'sovraccarico', label: 'Sovraccarico: troppi apparecchi sulla stessa linea' },
      { id: 'corto', label: 'Cortocircuito nella linea' },
      { id: 'dispersione', label: 'Dispersione verso terra' },
      { id: 'magnetotermico', label: 'Magnetotermico difettoso' },
    ],
    answer: 'sovraccarico',
    explanation: 'L\'intervento ritardato indica lo sganciatore termico: 19,5 A per minuti su un C16 è un sovraccarico. La soluzione è dividere i carichi su linee dedicate (forno e lavastoviglie), non aumentare la protezione.',
  },
  {
    id: 'morsetto-caldo',
    title: 'Morsetto surriscaldato nel quadro',
    skill: 'diagnostica',
    context: 'Durante una manutenzione si nota un odore di plastica bruciata in un quadro di negozio. Le protezioni non sono mai intervenute.',
    schema: ['Quadro generale con magnetotermico 4P 40 A e linee in partenza; condizionatore trifase da 10 kW'],
    symptoms: ['Odore di bruciato', 'Isolante annerito vicino a un morsetto d\'uscita del magnetotermico del condizionatore', 'Nessun intervento delle protezioni'],
    actions: [
      A('termo', 'Ispezione termografica con il carico acceso, a quadro chiuso o con le protezioni previste', 'Un morsetto della fase L2 è a 95 °C, gli altri a 40 °C.', true),
      A('pinza', 'Misurare le correnti delle tre fasi', 'Circa 15 A su ciascuna fase: corrente regolare.', true),
      A('coppia', 'Sezionato e verificato fuori tensione: controllare il serraggio del morsetto', 'Il morsetto L2 è allentato; il conduttore è ossidato.', true),
      A('isolamento', 'Misurare l\'isolamento della linea', 'Buono: oltre 200 MΩ.', false),
      A('mano', 'Toccare il morsetto per sentire se è caldo', 'Azione pericolosa.', false, 'Mai toccare parti di un quadro in tensione: la temperatura si rileva con la termografia o con strumenti adatti a distanza.'),
    ],
    causes: [
      { id: 'serraggio', label: 'Resistenza di contatto: morsetto allentato' },
      { id: 'sovraccarico', label: 'Sovraccarico della linea' },
      { id: 'squilibrio', label: 'Squilibrio delle fasi' },
      { id: 'armoniche', label: 'Armoniche sul neutro' },
    ],
    answer: 'serraggio',
    explanation: 'La corrente è normale e uguale sulle tre fasi: il calore nasce dalla resistenza di contatto del morsetto allentato ($P = R I^2$ concentrata). Si sostituisce il tratto di conduttore danneggiato e si serra alla coppia indicata dal costruttore; se il morsetto è deformato si sostituisce il dispositivo.',
  },
  {
    id: 'neutro-interrotto',
    title: 'Interruzione del neutro in un impianto trifase',
    skill: 'civili',
    context: 'In un piccolo condominio alcune lampade di un appartamento brillano troppo e un caricabatterie si è bruciato, mentre in un altro le luci sono debolissime.',
    schema: ['Linea trifase con neutro al quadro condominiale; appartamenti monofase distribuiti sulle tre fasi'],
    symptoms: ['Tensioni diverse tra appartamenti', 'Apparecchi danneggiati per sovratensione', 'Il problema cambia accendendo o spegnendo carichi'],
    actions: [
      A('v-fn', 'Misurare le tensioni fase-neutro agli appartamenti', 'Appartamento A (L1): 310 V; appartamento B (L2): 160 V; appartamento C (L3): 245 V.', true),
      A('v-ll', 'Misurare le tensioni concatenate', 'Tutte circa 400 V: le fasi sono regolari.', true),
      A('v-n-pe', 'Misurare la tensione tra neutro e PE nel quadro condominiale', 'Circa 90 V: il neutro non è più collegato al centro stella.', true),
      A('morsetto-n', 'A impianto messo in sicurezza: ispezionare i morsetti del neutro in arrivo', 'Il morsetto del neutro della linea principale è bruciato e aperto.', true),
      A('magnetotermici', 'Controllare i magnetotermici degli appartamenti', 'Tutti chiusi, nessuno intervenuto.', false),
    ],
    causes: [
      { id: 'neutro', label: 'Neutro comune interrotto' },
      { id: 'fase', label: 'Mancanza di una fase' },
      { id: 'trasformatore', label: 'Trasformatore della cabina guasto' },
      { id: 'sovraccarico', label: 'Sovraccarico di un appartamento' },
    ],
    answer: 'neutro',
    explanation: 'Senza neutro i carichi monofase delle tre fasi si trovano in serie tra fasi diverse: il centro stella si sposta verso la fase più carica e le tensioni di fase si squilibrano (fino a quasi 400 V sul carico più piccolo). Le concatenate restano regolari e tra neutro e PE compare tensione.',
  },
  {
    id: 'caduta-tensione',
    title: 'Caduta di tensione eccessiva',
    skill: 'civili',
    context: 'In un capannone, il compressore in fondo al locale fatica a partire e le luci vicine calano all\'avviamento.',
    schema: ['Quadro generale → linea trifase in 2,5 mm², lunga 120 m → compressore 7,5 kW (circa 15 A, cos φ 0,85)'],
    symptoms: ['Avviamento lento', 'Luci che calano all\'avvio', 'A vuoto la tensione è normale'],
    actions: [
      A('v-vuoto', 'Misurare la tensione al compressore con il compressore fermo', '398 V: normale.', true),
      A('v-carico', 'Misurare la tensione al compressore durante il funzionamento', '377 V: circa il 6% in meno rispetto alla partenza.', true),
      A('calcolo', 'Calcolare la caduta teorica della linea', 'Con 15 A, 120 m e 2,5 mm² (rame a 70 °C, cos φ 0,85): circa 5,7% a regime, molto di più all\'avviamento con la corrente di spunto.', true),
      A('isolamento', 'Misurare l\'isolamento del motore', 'Buono.', false),
      A('quadro', 'Misurare la tensione al quadro generale', '400 V: la rete a monte è regolare.', true),
    ],
    causes: [
      { id: 'sezione', label: 'Sezione della linea insufficiente per la lunghezza' },
      { id: 'rete', label: 'Tensione di rete bassa' },
      { id: 'motore', label: 'Motore guasto' },
      { id: 'fase', label: 'Mancanza di fase' },
    ],
    answer: 'sezione',
    explanation: 'La tensione è regolare al quadro e a vuoto, cala solo sotto carico e lungo la linea: è la caduta $\\Delta V = \\sqrt{3} L I R\'\\cos\\varphi$ di una linea lunga e sottile. Si rifà la linea con una sezione maggiore (o si sposta l\'alimentazione).',
  },
  {
    id: 'teleruttore',
    title: 'Teleruttore che non si eccita',
    skill: 'industriali',
    context: 'Su un nastro trasportatore, premendo MARCIA non succede nulla. La spia di presenza tensione è accesa.',
    schema: ['Circuito di comando 24 V c.a. da trasformatore: fusibile F5 → arresto di emergenza NC → arresto NC → marcia NA (autoritenuta) → 95-96 del termico → bobina KM1'],
    symptoms: ['Nessun rumore del teleruttore', 'Spia di presenza tensione accesa', 'Nessun allarme'],
    actions: [
      A('v-trafo', 'Misurare la tensione al secondario del trasformatore di comando', '24 V: presente.', true),
      A('passo', 'Misurare la tensione lungo la catena di comando, punto dopo punto, tenendo premuto MARCIA', 'Presente fino a monte dell\'arresto di emergenza, assente a valle.', true),
      A('emergenza', 'Controllare lo stato del pulsante di emergenza', 'Il fungo è premuto e bloccato da un turno precedente.', true),
      A('bobina', 'Misurare la resistenza della bobina (circuito sezionato)', 'Valore regolare.', false),
      A('ponticello', 'Fare un ponticello sull\'emergenza per provare il nastro', 'Il nastro parte, ma si è eliminata una funzione di sicurezza.', false, 'Mai escludere un dispositivo di emergenza o di sicurezza, nemmeno per prova.'),
    ],
    causes: [
      { id: 'emergenza', label: 'Arresto di emergenza azionato' },
      { id: 'bobina', label: 'Bobina interrotta' },
      { id: 'termico', label: 'Termico intervenuto' },
      { id: 'fusibile', label: 'Fusibile del comando interrotto' },
    ],
    answer: 'emergenza',
    explanation: 'La misura punto per punto lungo la catena di comando (metodo «a cascata») localizza l\'interruzione tra monte e valle dell\'emergenza: il fungo è bloccato. Prima di sbloccarlo si verifica perché era stato premuto.',
  },
  {
    id: 'sensore-plc',
    title: 'Sensore che il PLC non vede',
    skill: 'plc',
    context: 'Dopo la sostituzione di un sensore induttivo guasto, il LED del sensore si accende davanti al metallo ma l\'ingresso del PLC resta spento.',
    schema: ['Alimentazione 24 V c.c. → sensore a 3 fili → ingresso digitale %I0.3 del PLC (ingressi «sink», cioè per sensori PNP)'],
    symptoms: ['LED del sensore acceso', 'Ingresso PLC spento', 'Il sensore vecchio funzionava'],
    actions: [
      A('targa', 'Leggere la targa del nuovo sensore', 'NPN, NA, 10-30 V c.c.', true),
      A('v-uscita', 'Misurare la tensione tra uscita del sensore e 0 V con oggetto presente', 'Circa 0 V: l\'uscita chiude verso 0 V.', true),
      A('vecchio', 'Leggere la targa del sensore sostituito', 'PNP, NA, 10-30 V c.c.', true),
      A('alim', 'Misurare l\'alimentazione del sensore', '24 V: presente.', false),
      A('forza', 'Forzare l\'ingresso nel programma del PLC per far ripartire la macchina', 'La macchina parte, ma ignorando il sensore.', false, 'Forzare ingressi a macchina in funzione elimina il controllo reale: può causare movimenti imprevisti.'),
    ],
    causes: [
      { id: 'npn', label: 'Sensore NPN su un ingresso per sensori PNP' },
      { id: 'guasto', label: 'Sensore nuovo guasto' },
      { id: 'ingresso', label: 'Ingresso del PLC guasto' },
      { id: 'alimentazione', label: 'Alimentazione mancante' },
    ],
    answer: 'npn',
    explanation: 'Il sensore funziona (LED acceso) ma è NPN: la sua uscita va a 0 V, mentre l\'ingresso sink del PLC si attiva quando riceve +24 V. Si monta un sensore PNP come l\'originale.',
  },
  {
    id: 'inverter-allarme',
    title: 'Inverter in allarme in frenata',
    skill: 'industriali',
    context: 'Un inverter che comanda un ventilatore di grande inerzia va in allarme ogni volta che si ferma la macchina.',
    schema: ['Rete 400 V → inverter 11 kW → motore del ventilatore; rampa di decelerazione impostata a 3 s'],
    symptoms: ['Allarme solo in fase di arresto', 'Il codice di allarme indica sovratensione del bus in continua', 'All\'avvio e a regime nessun problema'],
    actions: [
      A('codice', 'Leggere il codice di allarme sul manuale dell\'inverter', 'Sovratensione del circuito intermedio (bus DC).', true),
      A('rampa', 'Controllare i parametri di rampa', 'Decelerazione 3 s con un carico ad alta inerzia.', true),
      A('rete', 'Misurare la tensione di rete', '402 V: regolare.', false),
      A('isol', 'Misurare l\'isolamento del motore (scollegato dall\'inverter)', 'Buono.', false),
      A('megger', 'Misurare l\'isolamento a 500 V con l\'inverter ancora collegato al motore', 'Rischio di danneggiare l\'inverter.', false, 'La prova d\'isolamento con l\'inverter collegato può danneggiare l\'elettronica: va scollegato.'),
    ],
    causes: [
      { id: 'rampa', label: 'Rampa di decelerazione troppo breve: energia rigenerata dal carico' },
      { id: 'rete', label: 'Sovratensione della rete' },
      { id: 'motore', label: 'Motore con isolamento difettoso' },
      { id: 'ventola', label: 'Ventola di raffreddamento ostruita' },
    ],
    answer: 'rampa',
    explanation: 'In una frenata rapida il motore, trascinato dall\'inerzia, funziona da generatore e rimanda energia al bus DC, che sale fino alla soglia d\'allarme. Si allunga la rampa o si aggiunge una resistenza di frenatura, secondo il manuale.',
  },
  {
    id: 'modbus',
    title: 'Dispositivo Modbus non raggiungibile',
    skill: 'reti',
    context: 'Dopo aver aggiunto un nuovo contatore di energia su una linea RS485 Modbus RTU, il PLC non legge più né il nuovo né uno dei contatori esistenti.',
    schema: ['PLC master → RS485 (A, B, GND) → contatore indirizzo 1 → contatore indirizzo 2 → nuovo contatore; terminazione 120 Ω ai due estremi'],
    symptoms: ['Timeout di comunicazione su due dispositivi', 'Gli altri rispondono', 'Il problema è comparso con il nuovo dispositivo'],
    actions: [
      A('indirizzi', 'Controllare l\'indirizzo Modbus del nuovo contatore', 'Indirizzo 2: lo stesso di un contatore esistente.', true),
      A('parametri', 'Controllare velocità e parità del nuovo contatore', '9600 baud, 8E1: uguali agli altri.', true),
      A('cablaggio', 'Controllare la polarità A/B del nuovo dispositivo', 'Corretta.', false),
      A('terminazione', 'Verificare le terminazioni', 'Presenti ai due estremi.', false),
      A('produzione', 'Cambiare indirizzi a caso sui dispositivi in produzione finché qualcosa risponde', 'Si perdono altri dati e si confondono le letture.', false, 'Modifiche non pianificate su dispositivi in servizio creano errori nei dati e nei consumi registrati: si lavora con un piano e si documenta.'),
    ],
    causes: [
      { id: 'indirizzo', label: 'Indirizzo duplicato sulla linea' },
      { id: 'polarita', label: 'A e B invertiti' },
      { id: 'terminazione', label: 'Terminazione mancante' },
      { id: 'baud', label: 'Velocità diversa' },
    ],
    answer: 'indirizzo',
    explanation: 'Con due dispositivi allo stesso indirizzo rispondono insieme alla stessa richiesta: le risposte si sovrappongono e il master va in timeout su entrambi. Si assegna al nuovo contatore un indirizzo libero e si aggiorna il programma.',
  },
];

export interface TsEvaluation {
  correct: boolean;
  /** 0..100 */
  score: number;
  method: number;
  safety: number;
  operations: number;
  notes: string[];
}

/** Valutazione: diagnosi (50), metodo (30: azioni utili, poche operazioni), sicurezza (20, −10 per azione non sicura). */
export function evaluateScenario(s: Scenario, done: string[], cause: string): TsEvaluation {
  const acts = done.map((id) => s.actions.find((a) => a.id === id)!).filter(Boolean);
  const useful = acts.filter((a) => a.useful).length;
  const usefulTotal = s.actions.filter((a) => a.useful).length;
  const unsafe = acts.filter((a) => a.unsafe);
  const correct = cause === s.answer;
  const extra = Math.max(0, acts.length - usefulTotal);
  const method = Math.max(0, Math.round(30 * (useful / usefulTotal) - extra * 4));
  const safety = Math.max(0, 20 - unsafe.length * 10);
  const notes: string[] = [];
  if (!correct) notes.push('Diagnosi non corretta: rileggi gli esiti delle misure.');
  if (useful < usefulTotal) notes.push(`Hai usato ${useful} delle ${usefulTotal} verifiche più utili.`);
  if (extra) notes.push(`${extra} operazioni in più del necessario.`);
  for (const u of unsafe) notes.push(`Sicurezza: ${u.unsafe}`);
  return { correct, score: (correct ? 50 : 0) + method + safety, method, safety, operations: acts.length, notes };
}
