import type { Lesson } from './types';

/**
 * Modulo 2 (impianti civili), lezioni 10–18.
 * Riferimenti normativi: solo articoli della CEI 64-8 2007 letti sul testo (edizione storica di studio; la vigente è la IX).
 */
export const LESSONS_4: Lesson[] = [
  {
    id: 'm2-l10',
    objectives: [
      'Riconoscere le prese più diffuse in Italia (P11, P17, P17/11, P30, P40).',
      'Dimensionare un circuito prese con la contemporaneità.',
      'Sapere quando le prese richiedono il differenziale da 30 mA.',
    ],
    review: ['$I_b \\le I_n \\le I_z$; 2,5 mm² con 16 A è la scelta tipica per le prese.'],
    theory: [
      'Nomenclatura italiana (CEI 23-50): **P11** presa da 10 A con alveoli piccoli; **P17** da 16 A con alveoli grandi; **P17/11** bipasso (accetta entrambe le spine); **P30** tipo tedesco (Schuko) 16 A con contatti di terra laterali; **P40** «universale», accetta Schuko e bipasso.',
      'Un circuito prese alimenta più prese in parallelo: la corrente d’impiego si stima con la **contemporaneità**, perché non tutte le prese sono caricate insieme. Le prese dedicate a grandi carichi (lavatrice, forno, piano cottura) conviene alimentarle con circuiti propri.',
      'Nei locali ad uso abitativo la CEI 64-8 (2007, 412.5.3) richiede il **differenziale con IΔn ≤ 30 mA** per i circuiti delle prese fino a 20 A e per le prese fino a 32 A che alimentano apparecchi mobili all’esterno; il differenziale è una **protezione addizionale** (412.5.1), non sostituisce isolamento e involucri.',
      'Ogni presa ha il contatto di terra collegato al PE: una presa senza terra rende inutile la doppia protezione dell’apparecchio di classe I.',
      'Adattatori e multiprese in cascata sono una causa classica di surriscaldamento: la presa da 10 A non va caricata come una da 16 A.',
    ],
    physics: [
      'Il punto debole di una presa è il **contatto**: una piccola resistenza di contatto (per esempio 10 mΩ) a 16 A dissipa $R I^2 = 2{,}6$ W in pochi millimetri cubi, abbastanza per annerire il frutto se il contatto si allenta.',
    ],
    formulas: [
      { tex: 'I_b = \\dfrac{k_c \\sum P}{V}', meaning: 'Corrente d’impiego con coefficiente di contemporaneità kc', units: 'A' },
      { tex: 'P_c = R_c I^2', meaning: 'Calore nel contatto della presa', units: 'W' },
    ],
    examples: [
      {
        title: 'Circuito prese del soggiorno',
        steps: ['8 prese, potenze stimate 4 kW in totale, kc = 0,5.', '$I_b = 0{,}5 \\cdot 4000 / 230 \\approx 8{,}7$ A.', '2,5 mm² con C16 e differenziale 30 mA.'],
        result: 'Linea dimensionata con margine; i grandi carichi su linee dedicate.',
      },
    ],
    site: [
      'Presa annerita o spina calda: controlla il serraggio dei morsetti e la tenuta degli alveoli, e sostituisci il frutto.',
      'Verifica con il tester la continuità del PE fino al contatto di terra di ogni presa.',
      'In cucina prevedi prese separate per i grandi elettrodomestici: evita le multiprese dietro i mobili.',
    ],
    mistakes: [
      'Caricare una P11 (10 A) con una stufa da 2 kW tramite adattatore.',
      'Lasciare prese senza collegamento a terra «perché tanto c’è il differenziale».',
      'Mettere tutto il piano cucina su un’unica linea prese.',
    ],
    tips: [
      'La presa P40 si chiama anche «universale» o «Schuko bipasso».',
      'La spina Schuko inserita in una presa bipasso con adattatore perde spesso il collegamento di terra: è un difetto da segnalare.',
    ],
    exercises: [
      { id: 'm2-l10-e1', type: 'num', q: 'Prese per 6 kW totali, kc = 0,4: corrente d’impiego?', answer: 10.43, unit: 'A', explain: '$0{,}4 \\cdot 6000/230 \\approx 10{,}4$ A.' },
      { id: 'm2-l10-e2', type: 'num', q: 'Contatto da 20 mΩ percorso da 16 A: potenza dissipata?', answer: 5.12, unit: 'W', explain: '$0{,}02 \\cdot 16^2 = 5{,}12$ W.' },
      { id: 'm2-l10-e3', type: 'mc', q: 'La presa P17/11 è…', options: ['una Schuko', 'una bipasso 10/16 A', 'una presa industriale', 'una presa da 32 A'], answer: 1, explain: 'Accetta spine 10 A e 16 A italiane.' },
    ],
    summary: [
      'P11, P17, P17/11, P30 (Schuko), P40 (universale).',
      'Ib con contemporaneità; grandi carichi su linee dedicate.',
      'Prese in abitazione: differenziale ≤ 30 mA (412.5.3, 2007).',
      'Il contatto allentato scalda: $R I^2$.',
    ],
    exam: [
      { id: 'm2-l10-q1', type: 'mc', q: 'La presa P30 è…', options: ['bipasso italiana', 'tipo tedesco (Schuko)', 'industriale CEE', 'da 10 A'], answer: 1, explain: 'P30 = Schuko 16 A.' },
      { id: 'm2-l10-q2', type: 'tf', q: 'Il differenziale da 30 mA permette di omettere il collegamento a terra delle prese.', answer: false, explain: 'È protezione addizionale (412.5.1), non sostituisce le altre misure.' },
      { id: 'm2-l10-q3', type: 'num', q: '10 prese, 5 kW stimati, kc = 0,6: Ib?', answer: 13.04, unit: 'A', explain: '$0{,}6 \\cdot 5000 / 230 \\approx 13$ A.' },
      { id: 'm2-l10-q4', type: 'mc', q: 'Perché si fanno linee dedicate per forno e lavatrice?', options: ['Obbligo di colore', 'Carichi elevati e prolungati che saturerebbero la linea prese', 'Per il contatore', 'Per la caduta di tensione nulla'], answer: 1, explain: 'Separare i grandi carichi evita sovraccarichi e interventi intempestivi.' },
      { id: 'm2-l10-q5', type: 'tf', q: 'Una presa annerita indica spesso un contatto allentato.', answer: true, explain: 'La resistenza di contatto produce calore localizzato.' },
      { id: 'm2-l10-q6', type: 'mc', q: 'In un’abitazione (2007, 412.5.3) le prese fino a 20 A richiedono…', options: ['un fusibile', 'un differenziale con IΔn ≤ 30 mA', 'un SPD', 'nessuna protezione'], answer: 1, explain: 'Protezione addizionale con differenziale da 30 mA.' },
      { id: 'm2-l10-q7', type: 'num', q: 'Corrente di una stufa da 2 kW su presa da 10 A: quanti ampere?', answer: 8.7, unit: 'A', explain: '$2000/230 \\approx 8{,}7$ A, vicino al limite della P11 per un carico continuo.' },
    ],
  },
  {
    id: 'm2-l11',
    objectives: [
      'Descrivere la composizione di un quadro di appartamento.',
      'Disporre generale, differenziali e magnetotermici in modo selettivo e ordinato.',
      'Prevedere spazio di riserva, identificazione e documentazione.',
    ],
    review: ['Suddivisione in circuiti; differenziale e magnetotermico hanno funzioni diverse.'],
    theory: [
      'Un quadro di appartamento tipico contiene: **interruttore generale** (spesso magnetotermico o magnetotermico-differenziale), uno o più **differenziali** che raggruppano i circuiti, i **magnetotermici** delle singole linee, eventualmente un **SPD** contro le sovratensioni e dispositivi ausiliari (relè passo-passo, temporizzatori, suonerie).',
      'I dispositivi modulari si montano su guida DIN; un modulo è largo circa 17,5 mm. Il quadro si sceglie sul numero di moduli più una **riserva** per ampliamenti futuri.',
      'Con più differenziali in serie (per esempio generale e di linea) la **selettività** si ottiene con un differenziale tipo S a monte e IΔn almeno 3 volte quella a valle (2007, commento a 536.3).',
      'Un differenziale «puro» (senza sganciatori di sovracorrente) va protetto dal sovraccarico da un interruttore coordinato (2007, 536.2.2).',
      'Ogni dispositivo deve essere **identificato** (etichetta con il circuito) e il quadro accompagnato dallo schema: è parte della documentazione dell’impianto.',
    ],
    physics: [
      'Ogni dispositivo dissipa una piccola potenza (contatti, bimetalli): in un quadro chiuso il calore si accumula. Per questo i quadri hanno limiti di potenza dissipabile e i dispositivi a pieno carico non vanno stipati senza criterio.',
    ],
    formulas: [
      { tex: 'L = n_{moduli} \\cdot 17{,}5\\ \\text{mm}', meaning: 'Larghezza occupata su guida DIN', units: 'mm' },
      { tex: 'I\\Delta n_{monte} \\ge 3\\, I\\Delta n_{valle}', meaning: 'Selettività tra differenziali con tipo S a monte (commento 536.3)', units: 'mA' },
    ],
    examples: [
      {
        title: 'Quadro di un trilocale',
        steps: ['Generale magnetotermico 2P 25 A.', 'Differenziale 1 (30 mA): luci zona giorno + prese zona notte. Differenziale 2 (30 mA): luci zona notte + prese zona giorno + cucina.', 'Magnetotermici: luci 10 A, prese 16 A, cucina 16 A, lavatrice 16 A, clima 16 A.'],
        result: 'Un guasto a terra non lascia mai la casa completamente al buio.',
      },
    ],
    site: [
      'Prima di aprire il quadro: sezionare, verificare l’assenza di tensione, proteggersi dalle parti che restano in tensione (morsetti a monte del generale).',
      'Usa i pettini per collegare i dispositivi in fila: cablaggio più ordinato e serraggi uniformi (nel laboratorio dell’app ci sono).',
      'Lascia almeno qualche modulo libero: il cliente aggiungerà sempre qualcosa.',
    ],
    mistakes: [
      'Mettere tutti i circuiti sotto un unico differenziale.',
      'Due differenziali 30 mA istantanei in serie aspettandosi selettività.',
      'Quadro senza etichette e senza schema.',
    ],
    tips: [
      'Incrociare luci e prese tra due differenziali (luci giorno con prese notte e viceversa) è un trucco semplice per non restare al buio.',
      'Il «tasto T» del differenziale va premuto periodicamente: verifica il meccanismo, non la sensibilità.',
    ],
    exercises: [
      { id: 'm2-l11-e1', type: 'num', q: '12 moduli: larghezza occupata su guida DIN?', answer: 210, unit: 'mm', explain: '$12 \\cdot 17{,}5 = 210$ mm.' },
      { id: 'm2-l11-e2', type: 'mc', q: 'A valle di un generale 300 mA tipo S, i differenziali di linea selettivi possono essere da…', options: ['300 mA', '100 mA o meno', '500 mA', '1 A'], answer: 1, explain: 'Rapporto almeno 3 (300/100 = 3).' },
      { id: 'm2-l11-e3', type: 'tf', q: 'Un differenziale puro protegge anche dal sovraccarico.', answer: false, explain: 'Serve un dispositivo di sovracorrente coordinato (536.2.2).' },
    ],
    summary: [
      'Generale + differenziali + magnetotermici (+ SPD).',
      'Circuiti distribuiti su più differenziali.',
      'Selettività: tipo S a monte, rapporto IΔn ≥ 3.',
      'Etichette, schema e riserva.',
    ],
    exam: [
      { id: 'm2-l11-q1', type: 'mc', q: 'Perché si usano due differenziali in un appartamento?', options: ['Per avere più potenza', 'Perché un guasto a terra non spenga tutto', 'Per la caduta di tensione', 'Per obbligo del contatore'], answer: 1, explain: 'Continuità di servizio e luci sempre disponibili.' },
      { id: 'm2-l11-q2', type: 'tf', q: 'Due differenziali istantanei da 30 mA in serie sono selettivi.', answer: false, explain: 'Possono scattare entrambi: serve un tipo S a monte e IΔn adeguatamente più alta.' },
      { id: 'm2-l11-q3', type: 'num', q: 'Quanti moduli occupa un differenziale 2P da 2 moduli più 6 magnetotermici 1P+N da 1 modulo?', answer: 8, unit: '', explain: '$2 + 6 = 8$ moduli.' },
      { id: 'm2-l11-q4', type: 'mc', q: 'Il tasto di prova del differenziale verifica…', options: ['la resistenza di terra', 'il meccanismo di sgancio', 'la tensione di contatto', 'la sensibilità esatta'], answer: 1, explain: 'Simula una dispersione interna per provare lo sgancio.' },
      { id: 'm2-l11-q5', type: 'tf', q: 'Il quadro deve essere accompagnato dallo schema e dai dispositivi identificati.', answer: true, explain: 'Fa parte della documentazione dell’impianto.' },
      { id: 'm2-l11-q6', type: 'mc', q: 'Morsetti del generale lato rete con generale aperto sono…', options: ['senza tensione', 'ancora in tensione', 'collegati a terra', 'a 12 V'], answer: 1, explain: 'Il generale seziona solo ciò che sta a valle.' },
      { id: 'm2-l11-q7', type: 'num', q: 'Generale tipo S 300 mA: IΔn massima dei differenziali a valle per il rapporto 3?', answer: 100, unit: 'mA', explain: '$300/3 = 100$ mA.' },
    ],
  },
  {
    id: 'm2-l12',
    objectives: [
      'Spiegare perché un impianto va suddiviso in più circuiti (2007, 314.1).',
      'Progettare la suddivisione di un appartamento.',
      'Equilibrare continuità di servizio, costi e semplicità.',
    ],
    review: ['Quadro con più differenziali; linee dedicate per grandi carichi.'],
    theory: [
      'La CEI 64-8 (2007, 314.1) chiede di suddividere l’impianto in più circuiti per **evitare pericoli e ridurre gli inconvenienti** in caso di guasto, **facilitare ispezioni, prove e manutenzione** e tenere conto dei pericoli del guasto di un singolo circuito, per esempio quello dell’illuminazione.',
      'Le parti da comandare separatamente devono avere circuiti separati, non influenzati dal guasto degli altri (314.2).',
      'Criteri pratici: illuminazione separata dalle prese; linee dedicate per carichi elevati (forno, piano cottura, lavatrice, lavastoviglie, climatizzazione, boiler); zone diverse (giorno/notte, piani diversi); circuiti esterni separati.',
      'Le edizioni della norma successive alla 2007 hanno aggiunto requisiti minimi specifici per gli ambienti residenziali: vanno studiati sul testo vigente prima di progettare.',
    ],
    physics: [
      'Più circuiti significa anche correnti più basse per linea: meno calore nei cavi, meno caduta di tensione e protezioni più piccole (quindi più rapide sui guasti).',
    ],
    formulas: [
      { tex: 'I_{b,k} = \\dfrac{P_k}{V\\cos\\varphi_k}', meaning: 'Corrente di ogni circuito', units: 'A' },
    ],
    examples: [
      {
        title: 'Suddivisione di un bilocale',
        steps: ['Luci (10 A, 1,5 mm²).', 'Prese generali (16 A, 2,5 mm²).', 'Cucina/forno (16 A, 2,5 mm²) e lavatrice (16 A, 2,5 mm²).', 'Climatizzatore (16 A, 2,5 mm²).'],
        result: 'Cinque circuiti su due differenziali: un guasto in cucina non spegne luci e frigorifero insieme.',
      },
    ],
    site: [
      'Quando il cliente chiede «posso aggiungere una presa?», guarda prima su quale circuito andrebbe e quanto è già caricato.',
      'Il frigorifero e la caldaia meritano attenzione: se sono su un circuito che scatta spesso, il danno può essere più grave del guasto stesso.',
    ],
    mistakes: [
      'Un unico circuito per tutta la casa.',
      'Luci e prese dello stesso locale sotto lo stesso magnetotermico e lo stesso differenziale.',
      'Ignorare i circuiti esterni (giardino, box), più esposti a guasti.',
    ],
    tips: [
      'Un buon test mentale: «se questo circuito si guasta di notte, cosa resta acceso?».',
      'La continuità di servizio è anche sicurezza: al buio si cade dalle scale.',
    ],
    exercises: [
      { id: 'm2-l12-e1', type: 'mc', q: 'Il motivo principale della suddivisione in circuiti (314.1)?', options: ['Risparmiare rame', 'Ridurre gli inconvenienti di un guasto e facilitare manutenzione', 'Aumentare la potenza', 'Ridurre la bolletta'], answer: 1, explain: 'Sicurezza, continuità, manutenzione.' },
      { id: 'm2-l12-e2', type: 'num', q: 'Lavastoviglie 2 kW resistiva: Ib del suo circuito dedicato?', answer: 8.7, unit: 'A', explain: '$2000/230 \\approx 8{,}7$ A.' },
      { id: 'm2-l12-e3', type: 'tf', q: 'Luci e prese conviene metterle su circuiti diversi.', answer: true, explain: 'Un guasto alle prese non lascia al buio.' },
    ],
    summary: [
      'Suddividere per sicurezza, continuità e manutenzione (314.1).',
      'Luci separate dalle prese; linee dedicate per grandi carichi.',
      'Più differenziali per non perdere tutto.',
      'Verificare i requisiti residenziali sul testo vigente.',
    ],
    exam: [
      { id: 'm2-l12-q1', type: 'tf', q: 'Secondo 314.1 (2007) si deve tenere conto del pericolo del guasto di un singolo circuito, per esempio dell’illuminazione.', answer: true, explain: 'È esplicitamente citato.' },
      { id: 'm2-l12-q2', type: 'mc', q: 'Quale carico merita di solito un circuito dedicato?', options: ['Una lampada da comodino', 'Il forno elettrico', 'Il caricatore del telefono', 'Una radiosveglia'], answer: 1, explain: 'Carico elevato e prolungato.' },
      { id: 'm2-l12-q3', type: 'mc', q: 'Più circuiti più piccoli comportano…', options: ['correnti maggiori per linea', 'protezioni più piccole e più rapide sui guasti', 'più caduta di tensione', 'meno sicurezza'], answer: 1, explain: 'Correnti per linea minori.' },
      { id: 'm2-l12-q4', type: 'tf', q: 'Il circuito del giardino conviene sia separato dagli interni.', answer: true, explain: 'È più esposto a umidità e danni.' },
      { id: 'm2-l12-q5', type: 'num', q: 'Boiler 1,5 kW resistivo: corrente?', answer: 6.52, unit: 'A', explain: '$1500/230 \\approx 6{,}5$ A.' },
      { id: 'm2-l12-q6', type: 'mc', q: 'Le parti da comandare separatamente (314.2) devono…', options: ['stare sullo stesso circuito', 'avere circuiti separati non influenzati dai guasti degli altri', 'essere in trifase', 'avere lo stesso interruttore'], answer: 1, explain: 'Circuiti indipendenti.' },
      { id: 'm2-l12-q7', type: 'tf', q: 'Frigorifero e congelatore su un circuito soggetto a frequenti interventi sono una buona scelta.', answer: false, explain: 'Un intervento inosservato rovina il contenuto.' },
    ],
  },
  {
    id: 'm2-l13',
    objectives: [
      'Descrivere le parti dell’impianto di terra: dispersore, conduttore di terra, collettore, conduttori di protezione.',
      'Stimare la resistenza di un dispersore a picchetto.',
      'Scegliere le sezioni di conduttore di terra e PE (Tab. 54A e 54F, 2007).',
    ],
    review: ['Resistività; parallelo di resistenze.'],
    theory: [
      'L’impianto di terra porta a potenziale di terra le **masse** (parti conduttrici accessibili degli apparecchi) per permettere l’intervento delle protezioni in caso di guasto. È formato da: **dispersori** (picchetti, corde interrate, ferri di fondazione), **conduttore di terra** (dal dispersore al collettore), **collettore principale** di terra, **conduttori di protezione PE** verso le masse, **equipotenziali** verso le masse estranee.',
      'Il **conduttore di terra** non protetto meccanicamente deve avere almeno 16 mm² di rame (o ferro zincato) se protetto contro la corrosione, 25 mm² di rame o 50 mm² di ferro zincato se non protetto contro la corrosione (2007, 542.3.1, Tab. 54A).',
      'Il **PE** si dimensiona con la Tab. 54F (2007, 543.1.2): uguale alla fase fino a 16 mm², 16 mm² per fasi da 16 a 35 mm², metà della fase oltre 35 mm².',
      'La **resistenza di terra** dipende soprattutto dalla resistività del terreno (Ω·m): argilla umida poche decine, terreno sabbioso o roccioso centinaia o migliaia. Più dispersori distanziati in parallelo riducono la resistenza complessiva.',
      'Per un picchetto verticale di lunghezza L una stima grossolana è $R \\approx \\rho / L$; la formula più completa è $R = \\dfrac{\\rho}{2\\pi L} \\ln\\dfrac{4L}{d}$.',
    ],
    physics: [
      'La corrente che entra in un picchetto si allarga nel terreno a semisfere sempre più grandi: la resistenza è concentrata vicino al dispersore, dove la sezione attraversata è piccola. Per questo i picchetti devono essere distanziati (almeno quanto la loro lunghezza) per non «disturbarsi».',
    ],
    formulas: [
      { tex: 'R \\approx \\dfrac{\\rho}{L}', meaning: 'Stima rapida per un picchetto', units: 'ρ in Ω·m, L in m' },
      { tex: 'R = \\dfrac{\\rho}{2\\pi L}\\ln\\dfrac{4L}{d}', meaning: 'Picchetto verticale di diametro d', units: 'Ω' },
    ],
    examples: [
      {
        title: 'Un picchetto in terreno agricolo',
        steps: ['ρ = 100 Ω·m, L = 1,5 m, d = 20 mm.', '$R = \\dfrac{100}{2\\pi \\cdot 1{,}5}\\ln\\dfrac{6}{0{,}02} \\approx 10{,}6 \\cdot 5{,}70 \\approx 60$ Ω.'],
        result: 'Circa 60 Ω: con un differenziale da 30 mA in TT (RE ≤ 1667 Ω) è ampiamente sufficiente.',
      },
    ],
    site: [
      'Il conduttore di terra si collega al collettore con un sezionatore o morsetto smontabile per poter misurare la resistenza di terra.',
      'Controlla i pozzetti: morsetti corrosi o allentati aumentano la resistenza nel tempo.',
      'I ferri di fondazione sono spesso il dispersore migliore di un edificio: vanno collegati in fase di costruzione.',
    ],
    mistakes: [
      'Collegare a terra le tubazioni del gas come dispersore.',
      'Picchetti troppo vicini tra loro.',
      'Usare per il conduttore di terra una sezione inferiore alla Tab. 54A.',
    ],
    tips: [
      'La resistività del terreno varia con le stagioni: d’estate, col terreno secco, la resistenza di terra sale.',
      'Nel calcolatore «Resistenza dei cavi» puoi confrontare la resistenza di un PE con quella di terra.',
    ],
    exercises: [
      { id: 'm2-l13-e1', type: 'num', q: 'Stima rapida: picchetto da 2 m in terreno con ρ = 200 Ω·m?', answer: 100, unit: 'Ω', explain: '$200/2 = 100$ Ω.' },
      { id: 'm2-l13-e2', type: 'num', q: 'Due picchetti uguali da 80 Ω ben distanziati in parallelo: resistenza?', answer: 40, unit: 'Ω', explain: 'Parallelo di due uguali: metà.' },
      { id: 'm2-l13-e3', type: 'num', q: 'Fase da 70 mm²: PE minimo con Tab. 54F?', answer: 35, unit: 'mm²', explain: 'Oltre 35 mm²: metà della fase.' },
    ],
    summary: [
      'Dispersore → conduttore di terra → collettore → PE → masse.',
      'Conduttore di terra: 16 mm² Cu (protetto da corrosione) o 25 mm² Cu (non protetto) se non protetto meccanicamente (Tab. 54A).',
      'PE da Tab. 54F.',
      'Picchetto: $R \\approx \\rho/L$; più dispersori distanziati in parallelo.',
    ],
    exam: [
      { id: 'm2-l13-q1', type: 'mc', q: 'Il conduttore che collega il dispersore al collettore si chiama…', options: ['PE', 'conduttore di terra', 'equipotenziale', 'neutro'], answer: 1, explain: 'Conduttore di terra.' },
      { id: 'm2-l13-q2', type: 'num', q: 'Corda di rame nuda interrata non protetta contro la corrosione: sezione minima (Tab. 54A)?', answer: 25, unit: 'mm²', explain: '25 mm² di rame.' },
      { id: 'm2-l13-q3', type: 'num', q: 'Fase da 10 mm²: PE minimo (Tab. 54F)?', answer: 10, unit: 'mm²', explain: 'Fino a 16 mm² uguale alla fase.' },
      { id: 'm2-l13-q4', type: 'tf', q: 'D’estate, con terreno secco, la resistenza di terra tende ad aumentare.', answer: true, explain: 'La resistività del terreno cresce.' },
      { id: 'm2-l13-q5', type: 'num', q: 'Fase da 25 mm²: PE minimo (Tab. 54F)?', answer: 16, unit: 'mm²', explain: 'Tra 16 e 35 mm²: 16 mm².' },
      { id: 'm2-l13-q6', type: 'mc', q: 'Perché i picchetti vanno distanziati?', options: ['Estetica', 'Le zone di influenza sovrapposte riducono il beneficio del parallelo', 'Per la corrosione', 'Per il cablaggio'], answer: 1, explain: 'Ogni picchetto deve «vedere» il proprio terreno.' },
      { id: 'm2-l13-q7', type: 'num', q: 'Stima rapida: picchetto 1,5 m, ρ = 60 Ω·m?', answer: 40, unit: 'Ω', explain: '$60/1{,}5 = 40$ Ω.' },
    ],
  },
  {
    id: 'm2-l14',
    objectives: [
      'Distinguere masse e masse estranee.',
      'Dimensionare i collegamenti equipotenziali principali e supplementari (2007, 547.1.1 e 547.1.2).',
      'Capire perché l’equipotenzialità riduce le tensioni di contatto.',
    ],
    review: ['Impianto di terra e PE.'],
    theory: [
      '**Massa**: parte conduttrice di un componente elettrico che si può toccare e che normalmente non è in tensione, ma può andarci per un guasto (per esempio l’involucro metallico di una lavatrice).',
      '**Massa estranea**: parte conduttrice che non fa parte dell’impianto elettrico ma può introdurre un potenziale, generalmente quello di terra (tubazioni metalliche dell’acqua, del gas, del riscaldamento, strutture metalliche entranti nell’edificio).',
      '**Equipotenziale principale**: collega al collettore di terra le masse estranee entranti nell’edificio. Sezione almeno metà di quella del PE più grande, minimo 6 mm², non oltre 25 mm² se di rame (2007, 547.1.1).',
      '**Equipotenziale supplementare**: tra due masse almeno pari al PE più piccolo; tra massa e massa estranea almeno metà della sezione del PE (2007, 547.1.2). Si usa dove serve ridurre ulteriormente le tensioni di contatto, per esempio in alcuni locali particolari.',
    ],
    physics: [
      'La tensione pericolosa è la **differenza di potenziale** tra due parti toccate contemporaneamente. Se tutte le parti metalliche sono collegate tra loro, durante un guasto salgono di potenziale insieme e la differenza tra esse resta piccola: è come stare tutti sulla stessa «piattaforma».',
    ],
    formulas: [
      { tex: 'S_{EQP} \\ge \\max\\left(\\tfrac{S_{PE,max}}{2};\\ 6\\right),\\ \\le 25\\ \\text{mm}^2\\ (\\text{Cu})', meaning: 'Equipotenziale principale (547.1.1)', units: 'mm²' },
    ],
    examples: [
      {
        title: 'Equipotenziale principale',
        steps: ['PE più grande: 16 mm².', 'Metà: 8 mm² → sezione unificata 10 mm².'],
        result: 'Equipotenziale principale da 10 mm² (con minimo 6 e massimo 25 mm²).',
      },
      {
        title: 'Supplementare tra massa e massa estranea',
        steps: ['PE della massa: 2,5 mm².', 'Metà: 1,25 mm² (si usa almeno la sezione minima ammessa per la posa).'],
        result: 'Ma 547.1.2 rimanda a 543.1.3: un conduttore separato dalla conduttura deve avere almeno 2,5 mm² con protezione meccanica, 4 mm² senza.',
      },
    ],
    site: [
      'Il collegamento alla tubazione si fa con fascette apposite, il più vicino possibile al punto di ingresso nell’edificio, a valle di eventuali giunti isolanti.',
      'Un tubo di plastica non è una massa estranea: non serve collegarlo.',
      'Se trovi tensione tra rubinetto e scatola di una presa, controlla equipotenziali e continuità dei PE.',
    ],
    mistakes: [
      'Collegare al PE anche parti che non sono masse estranee (per esempio un telaio isolato), aggiungendo percorsi inutili.',
      'Usare la tubazione del gas come dispersore invece di collegarla solo come equipotenziale.',
      'Dimenticare l’equipotenziale principale sulle tubazioni metalliche entranti.',
    ],
    tips: [
      'Per capire se un elemento è massa estranea si misura la sua resistenza verso terra: se è bassa può portare il potenziale di terra.',
      'L’equipotenzialità è il motivo per cui in un bagno anche le tubazioni metalliche vanno considerate.',
    ],
    exercises: [
      { id: 'm2-l14-e1', type: 'num', q: 'PE più grande 6 mm²: equipotenziale principale minima?', answer: 6, unit: 'mm²', explain: 'Metà = 3 mm², ma minimo 6 mm².' },
      { id: 'm2-l14-e2', type: 'num', q: 'PE più grande 70 mm²: equipotenziale principale in rame massima richiesta?', answer: 25, unit: 'mm²', explain: 'Metà = 35 mm², ma non oltre 25 mm² se di rame.' },
      { id: 'm2-l14-e3', type: 'mc', q: 'La tubazione metallica dell’acqua che entra nell’edificio è…', options: ['una massa', 'una massa estranea', 'un dispersore obbligatorio', 'un conduttore attivo'], answer: 1, explain: 'Può introdurre il potenziale di terra.' },
    ],
    summary: [
      'Massa: parte dell’impianto che può andare in tensione per guasto.',
      'Massa estranea: parte non elettrica che porta un potenziale (di solito terra).',
      'Principale: ≥ metà PE max, min 6, max 25 mm² Cu (547.1.1).',
      'Supplementare: 547.1.2.',
    ],
    exam: [
      { id: 'm2-l14-q1', type: 'mc', q: 'L’involucro metallico di una lavatrice è…', options: ['una massa', 'una massa estranea', 'una parte attiva', 'un dispersore'], answer: 0, explain: 'Componente elettrico che può andare in tensione per guasto.' },
      { id: 'm2-l14-q2', type: 'num', q: 'PE più grande 25 mm²: equipotenziale principale minima (sezione unificata)?', answer: 16, unit: 'mm²', explain: 'Metà = 12,5 mm² → 16 mm² unificata (≤ 25).' },
      { id: 'm2-l14-q3', type: 'tf', q: 'Un tubo in plastica entrante va collegato all’equipotenziale.', answer: false, explain: 'Non è conduttore: non è massa estranea.' },
      { id: 'm2-l14-q4', type: 'mc', q: 'L’equipotenzialità riduce il pericolo perché…', options: ['abbassa la tensione di rete', 'riduce la differenza di potenziale tra parti toccabili', 'fa scattare il magnetotermico', 'elimina la corrente di guasto'], answer: 1, explain: 'Le parti salgono di potenziale insieme.' },
      { id: 'm2-l14-q5', type: 'num', q: 'Supplementare tra due masse con PE da 2,5 e 4 mm²: sezione minima (547.1.2)?', answer: 2.5, unit: 'mm²', explain: 'Almeno pari al PE più piccolo.' },
      { id: 'm2-l14-q6', type: 'tf', q: 'Le tubazioni del gas si collegano all’equipotenziale principale ma non si usano come dispersore.', answer: true, explain: 'Sono masse estranee, non dispersori.' },
      { id: 'm2-l14-q7', type: 'mc', q: 'Dove si fa il collegamento equipotenziale sulla tubazione entrante?', options: ['In un punto qualsiasi', 'Il più vicino possibile all’ingresso nell’edificio', 'Solo sul contatore', 'In cima all’edificio'], answer: 1, explain: 'Così tutto l’edificio è equipotenziale.' },
    ],
  },
  {
    id: 'm2-l15',
    objectives: [
      'Definire il sistema TT (2007, 312.2.2).',
      'Calcolare corrente e tensione di guasto in un TT.',
      'Verificare la condizione $R_E \\cdot I_{\\Delta n} \\le U_L$ (2007, 413.1.4.2).',
    ],
    review: ['Impianto di terra; legge di Ohm in un percorso serie.'],
    theory: [
      'Nel **sistema TT** la prima T indica che un punto dell’alimentazione (il neutro della cabina) è collegato direttamente a terra; la seconda T che le masse dell’impianto sono collegate a un **impianto di terra elettricamente indipendente** da quello dell’alimentazione (2007, 312.2.2). È il sistema tipico delle utenze alimentate dalla rete pubblica in BT.',
      'In caso di guasto tra fase e massa la corrente torna alla cabina **attraverso il terreno**: $I_g = U_0 / (R_E + R_N)$, con RE resistenza di terra dell’utente e RN quella del neutro in cabina. Sono pochi ampere: troppo poco per far intervenire il magnetico di un interruttore.',
      'Per questo nel TT si usano **differenziali**, e deve valere $R_E \\cdot I_{\\Delta n} \\le U_L$ con $U_L$ = 50 V in ambienti ordinari (2007, 413.1.4.2 e 413.1.1.1).',
      'Con un differenziale da 30 mA basta RE ≤ 1667 Ω; con 300 mA serve RE ≤ 167 Ω. Con più differenziali in serie la verifica si fa con quello di IΔn più alta.',
    ],
    physics: [
      'La massa in guasto sale alla tensione $U_C = R_E \\cdot I_g$: è la tensione tra la massa e il terreno lontano, quella che una persona può trovarsi tra le mani e i piedi. La condizione $R_E I_{\\Delta n} \\le 50$ V garantisce che, prima che il differenziale debba scattare, la tensione non superi 50 V.',
    ],
    formulas: [
      { tex: 'I_g = \\dfrac{U_0}{R_E + R_N}', meaning: 'Corrente di guasto a terra nel TT', units: 'A' },
      { tex: 'U_C = R_E \\cdot I_g', meaning: 'Tensione di contatto a vuoto della massa', units: 'V' },
      { tex: 'R_E \\cdot I_{\\Delta n} \\le U_L', meaning: 'Condizione di protezione nel TT (413.1.4.2)', units: 'UL = 50 V' },
    ],
    examples: [
      {
        title: 'Guasto di una lavatrice',
        steps: ['RE = 30 Ω, RN = 5 Ω, U0 = 230 V.', '$I_g = 230/35 \\approx 6{,}6$ A.', '$U_C = 30 \\cdot 6{,}6 \\approx 197$ V.'],
        result: 'Corrente troppo bassa per il magnetico (un C16 ne vuole 80–160 A) e tensione pericolosa: solo il differenziale interviene.',
      },
    ],
    site: [
      'Misura la resistenza di terra e confrontala con 50 / IΔn del differenziale più «alto» dell’impianto.',
      'Con il loop tester in TT si legge circa RE + RN: è un’indicazione utile se manca il misuratore di terra a picchetti.',
      'Nel simulatore «Differenziale in TT» dell’app puoi cambiare RE e vedere la tensione di contatto.',
    ],
    mistakes: [
      'Pensare che in TT basti il magnetotermico contro i contatti indiretti.',
      'Collegare il PE al neutro in un impianto TT.',
      'Verificare la terra col differenziale da 30 mA quando a monte c’è un generale da 300 mA.',
    ],
    tips: [
      'TT = Terra–Terra: terra della cabina e terra dell’utente separate.',
      'In TT la corrente di guasto attraversa il terreno: per questo è bassa e dipende molto dalla stagione.',
    ],
    exercises: [
      { id: 'm2-l15-e1', type: 'num', q: 'RE massima con differenziale da 30 mA (UL = 50 V)?', answer: 1667, unit: 'Ω', explain: '$50/0{,}03 \\approx 1667$ Ω.' },
      { id: 'm2-l15-e2', type: 'num', q: 'RE = 50 Ω, RN = 2 Ω: corrente di guasto?', answer: 4.42, unit: 'A', explain: '$230/52 \\approx 4{,}4$ A.' },
      { id: 'm2-l15-e3', type: 'num', q: 'RE massima con differenziale generale da 500 mA?', answer: 100, unit: 'Ω', explain: '$50/0{,}5 = 100$ Ω.' },
    ],
    summary: [
      'TT: neutro a terra in cabina, masse su terra propria indipendente (312.2.2).',
      '$I_g = U_0/(R_E+R_N)$: pochi ampere.',
      'Serve il differenziale: $R_E I_{\\Delta n} \\le 50$ V.',
      'Verifica con l’IΔn più alta tra quelli in serie.',
    ],
    exam: [
      { id: 'm2-l15-q1', type: 'mc', q: 'Nel sistema TT le masse sono collegate a…', options: ['il neutro', 'un impianto di terra indipendente da quello dell’alimentazione', 'nessun conduttore', 'la terra della cabina tramite PEN'], answer: 1, explain: 'Definizione 312.2.2.' },
      { id: 'm2-l15-q2', type: 'num', q: 'RE = 20 Ω, RN = 3 Ω: corrente di guasto franco?', answer: 10, unit: 'A', explain: '$230/23 = 10$ A.' },
      { id: 'm2-l15-q3', type: 'num', q: 'Stessi dati: tensione della massa verso terra?', answer: 200, unit: 'V', explain: '$20 \\cdot 10 = 200$ V.' },
      { id: 'm2-l15-q4', type: 'tf', q: 'In TT un magnetotermico C16 interviene sempre rapidamente su un guasto a terra.', answer: false, explain: 'La corrente è di pochi ampere, sotto la soglia magnetica.' },
      { id: 'm2-l15-q5', type: 'num', q: 'RE massima con differenziale da 300 mA?', answer: 166.7, unit: 'Ω', explain: '$50/0{,}3 \\approx 167$ Ω.' },
      { id: 'm2-l15-q6', type: 'mc', q: 'Generale 300 mA S e linee a 30 mA. Con quale IΔn si verifica RE?', options: ['30 mA', '300 mA', 'la media', 'nessuna'], answer: 1, explain: 'Quella più alta, perché anche il generale deve proteggere.' },
      { id: 'm2-l15-q7', type: 'mc', q: 'UL in ambienti ordinari in c.a. vale…', options: ['25 V', '50 V', '120 V', '230 V'], answer: 1, explain: '413.1.1.1: 50 V in c.a.' },
    ],
  },
  {
    id: 'm2-l16',
    objectives: [
      'Distinguere TN-S, TN-C, TN-C-S e IT (2007, 312.2).',
      'Applicare la condizione $Z_s \\cdot I_a \\le U_0$ e i tempi della Tab. 41A.',
      'Capire il ruolo del controllo d’isolamento nel sistema IT.',
    ],
    review: ['Sistema TT: la corrente di guasto passa nel terreno ed è bassa.'],
    theory: [
      'Nel **sistema TN** il neutro della cabina è a terra e le masse sono collegate a quel punto tramite conduttori di protezione. **TN-S**: neutro e PE separati; **TN-C**: un unico conduttore PEN; **TN-C-S**: PEN in una parte e poi separato. È il sistema delle utenze con propria cabina MT/BT.',
      'Il guasto fase-massa diventa un **cortocircuito** lungo un anello metallico: correnti di centinaia o migliaia di ampere, che fanno intervenire anche i magnetotermici. La condizione è $Z_s \\cdot I_a \\le U_0$ (2007, 413.1.3.3), con Zs impedenza dell’anello di guasto e Ia la corrente che fa intervenire la protezione entro il tempo richiesto.',
      'Tab. 41A (2007): per U0 = 230 V nei circuiti terminali 0,4 s in c.a.; nei circuiti di distribuzione è ammesso fino a 5 s (413.1.3.5).',
      'Nel **sistema IT** le parti attive sono isolate da terra (o collegate tramite un’impedenza) e le masse sono a terra (312.2.3). Il **primo guasto** produce una corrente molto piccola e non richiede l’interruzione: serve però un **dispositivo di controllo dell’isolamento** a funzionamento continuo che lo segnali, perché un secondo guasto farebbe perdere i vantaggi del sistema (2007, 413.1.5.3).',
      'Il PEN ha sezione almeno pari alla maggiore tra quelle richieste per il neutro e per il PE (2007, 546.2.1).',
    ],
    physics: [
      'In TN l’anello di guasto è tutto metallico (trasformatore, fase, PE), quindi l’impedenza è piccola e la corrente grande: la protezione è affidata alla velocità dell’interruttore.',
      'In IT la corrente del primo guasto si richiude solo attraverso le capacità verso terra dei cavi: pochi milliampere, insufficienti a creare tensioni pericolose.',
    ],
    formulas: [
      { tex: 'Z_s \\cdot I_a \\le U_0', meaning: 'Condizione di protezione nel TN (413.1.3.3)', units: 'Ω · A ≤ V' },
      { tex: 'Z_{s,max} = \\dfrac{U_0}{I_a}', meaning: 'Impedenza massima dell’anello', units: 'Ω' },
    ],
    examples: [
      {
        title: 'Linea protetta da C16 in TN-S',
        steps: ['Ia: intervento magnetico certo a 10 In = 160 A.', '$Z_{s,max} = 230/160 \\approx 1{,}44$ Ω.', 'Misurata Zs = 0,8 Ω ≤ 1,44 Ω ✔.'],
        result: 'La protezione interviene in tempo sul guasto franco.',
      },
    ],
    site: [
      'In un capannone TN-S il loop tester misura Zs su ogni linea terminale: confrontala con U0 / Ia.',
      'Un PEN interrotto in TN-C è molto pericoloso: le masse possono andare a potenziale di fase. Per questo il PEN non si seziona mai da solo.',
      'Negli IT (per esempio locali medici o processi che non possono fermarsi) l’allarme del controllore d’isolamento va gestito subito.',
    ],
    mistakes: [
      'Inserire un interruttore sul PEN.',
      'Pensare che in IT il primo guasto sia pericoloso quanto in TN.',
      'Usare per Ia la corrente nominale invece della corrente di intervento entro il tempo richiesto.',
    ],
    tips: [
      'Le lettere: prima lettera = rapporto dell’alimentazione con la terra (T a terra, I isolato); seconda = masse (T terra propria, N collegate al neutro).',
      'Nel calcolatore «Corrente di cortocircuito» puoi stimare l’Icc in un TN con cabina propria.',
    ],
    exercises: [
      { id: 'm2-l16-e1', type: 'num', q: 'B16 (magnetico certo a 5 In): Zs massima a 230 V?', answer: 2.875, unit: 'Ω', explain: '$230/80 \\approx 2{,}88$ Ω.' },
      { id: 'm2-l16-e2', type: 'num', q: 'Tab. 41A, TN, U0 = 230 V, c.a.: tempo massimo per i circuiti terminali?', answer: 0.4, unit: 's', explain: '0,4 s.' },
      { id: 'm2-l16-e3', type: 'mc', q: 'Nel TN-C neutro e protezione sono…', options: ['separati', 'un unico conduttore PEN', 'entrambi assenti', 'isolati da terra'], answer: 1, explain: 'C = combinati.' },
    ],
    summary: [
      'TN: masse al neutro a terra della cabina; S, C, C-S.',
      '$Z_s I_a \\le U_0$; 0,4 s a 230 V nei terminali (Tab. 41A).',
      'IT: primo guasto senza interruzione ma con controllo d’isolamento (413.1.5.3).',
      'Mai sezionare il PEN da solo.',
    ],
    exam: [
      { id: 'm2-l16-q1', type: 'mc', q: 'In un sistema TN il guasto fase-massa è…', options: ['una dispersione di pochi mA', 'un cortocircuito nell’anello metallico', 'innocuo', 'sempre interrotto dal contatore'], answer: 1, explain: 'Anello metallico a bassa impedenza.' },
      { id: 'm2-l16-q2', type: 'num', q: 'C32 (magnetico certo a 10 In): Zs massima a 230 V?', answer: 0.72, unit: 'Ω', explain: '$230/320 \\approx 0{,}72$ Ω.' },
      { id: 'm2-l16-q3', type: 'tf', q: 'Nel sistema IT il primo guasto a terra deve essere interrotto immediatamente.', answer: false, explain: 'Va segnalato dal controllo d’isolamento ed eliminato al più presto.' },
      { id: 'm2-l16-q4', type: 'mc', q: 'Il dispositivo che nel sistema IT segnala il primo guasto è…', options: ['un SPD', 'il controllore permanente d’isolamento', 'un fusibile', 'un relè passo-passo'], answer: 1, explain: '413.1.5.3.' },
      { id: 'm2-l16-q5', type: 'tf', q: 'Nel TN-S neutro e PE sono separati in tutto l’impianto.', answer: true, explain: 'S = separati.' },
      { id: 'm2-l16-q6', type: 'num', q: 'Zs = 1,15 Ω: corrente di guasto franco a 230 V?', answer: 200, unit: 'A', explain: '$230/1{,}15 = 200$ A.' },
      { id: 'm2-l16-q7', type: 'mc', q: 'Nei circuiti di distribuzione TN il tempo di interruzione può arrivare a…', options: ['0,1 s', '0,4 s', '5 s', '60 s'], answer: 2, explain: '413.1.3.5: fino a 5 s.' },
    ],
  },
  {
    id: 'm2-l17',
    objectives: [
      'Mettere insieme tutte le scelte del modulo su un caso reale.',
      'Compilare una tabella dei circuiti: Ib, sezione, protezione, caduta, differenziale.',
      'Riconoscere i punti da verificare sul testo vigente e sui cataloghi.',
    ],
    review: ['Portata, caduta di tensione, TT, suddivisione dei circuiti, quadro.'],
    theory: [
      'Un dimensionamento ordinato procede così: (1) elenco dei carichi e dei locali; (2) suddivisione in circuiti; (3) corrente d’impiego di ogni circuito; (4) sezione dalla portata con i fattori di posa; (5) verifica della caduta di tensione dall’origine; (6) scelta delle protezioni ($I_b \\le I_n \\le I_z$, potere di interruzione); (7) differenziali e loro raggruppamento; (8) terra e verifica $R_E I_{\\Delta n} \\le 50$ V; (9) documentazione: schema, tabella, relazione.',
      'Il **potere di interruzione** dei dispositivi deve essere almeno pari alla corrente di cortocircuito presunta nel punto di installazione (2007, 434.3.1): nelle utenze domestiche si usano comunemente dispositivi da 4,5 o 6 kA, ma il valore va confrontato con l’Icc dichiarata dal distributore.',
      'Il **montante** si dimensiona sulla potenza disponibile e sulla sua lunghezza: la sua caduta di tensione si somma a quella dei circuiti terminali.',
      'L’app «Progetta impianto» fa proprio questi passaggi: usala per controllare il tuo calcolo a mano.',
    ],
    physics: [
      'Tutte le verifiche sono facce dello stesso fenomeno: la corrente scalda (portata), fa cadere la tensione (caduta), e in caso di guasto deve essere interrotta prima che faccia danni (protezioni).',
    ],
    formulas: [
      { tex: 'I_b \\le I_n \\le I_z', meaning: 'Sovraccarico', units: 'A' },
      { tex: '\\Delta V\\%_{tot} = \\Delta V\\%_{montante} + \\Delta V\\%_{linea}', meaning: 'Caduta dall’origine', units: '%' },
      { tex: 'P_{dI} \\ge I_{cc}', meaning: 'Potere di interruzione (434.3.1)', units: 'kA' },
    ],
    examples: [
      {
        title: 'Linea cucina',
        steps: ['Forno 2,2 kW + prese piano 1 kW, kc = 1: $I_b = 3200/230 \\approx 13{,}9$ A.', '2,5 mm² B1, due circuiti nel tubo: $I_z = 24 \\cdot 0{,}8 = 19{,}2$ A.', 'C16: $13{,}9 \\le 16 \\le 19{,}2$ ✔.', 'Caduta: 15 m, $\\Delta V = 2 \\cdot 15 \\cdot 13{,}9 \\cdot 0{,}00824 \\approx 3{,}4$ V (1,5%) + montante 1% = 2,5% ✔.'],
        result: 'Linea cucina 2,5 mm², C16 6 kA, sotto differenziale 30 mA.',
      },
    ],
    site: [
      'Prima di progettare raccogli dati: potenza del contratto, Icc dichiarata, sistema di distribuzione, lunghezze reali, modo di posa.',
      'Lascia margine: carichi futuri (pompa di calore, auto elettrica) cambiano completamente il dimensionamento.',
    ],
    mistakes: [
      'Saltare la verifica della caduta perché «la linea è corta».',
      'Dimenticare la caduta del montante.',
      'Scegliere il potere di interruzione senza conoscere l’Icc.',
    ],
    tips: [
      'Una tabella dei circuiti ben fatta vale più di cento pagine di relazione: è la prima cosa che guarda chi verifica.',
      'Ripeti il calcolo con il calcolatore «Dimensionamento preliminare dei cavi» dell’app per verificare.',
    ],
    exercises: [
      { id: 'm2-l17-e1', type: 'num', q: 'Caduta del montante 1,2% e della linea 2,1%: caduta totale?', answer: 3.3, unit: '%', explain: '$1{,}2 + 2{,}1 = 3{,}3$%.' },
      { id: 'm2-l17-e2', type: 'mc', q: 'Icc al quadro 5 kA: potere di interruzione dei magnetotermici (senza back-up)?', options: ['3 kA', '4,5 kA', '6 kA', 'Indifferente'], answer: 2, explain: 'Deve essere ≥ Icc (434.3.1).' },
      { id: 'm2-l17-e3', type: 'num', q: 'Prese 2 kW + forno 2,4 kW (kc = 1): Ib?', answer: 19.13, unit: 'A', explain: '$4400/230 \\approx 19{,}1$ A: serve un 20 A e una sezione con Iz ≥ 20 A.' },
    ],
    summary: [
      'Carichi → circuiti → Ib → sezione → caduta → protezioni → differenziali → terra → documenti.',
      'Caduta dall’origine (montante + linea).',
      'Potere di interruzione ≥ Icc (434.3.1).',
      'Verifica i dati su testo vigente e cataloghi.',
    ],
    exam: [
      { id: 'm2-l17-q1', type: 'mc', q: 'Quale verifica viene prima della scelta del magnetotermico?', options: ['La sezione del cavo con la sua portata', 'Il colore delle placche', 'La classe CPR', 'Nessuna'], answer: 0, explain: 'In serve Iz per essere scelto.' },
      { id: 'm2-l17-q2', type: 'num', q: 'Linea 2,5 mm², 20 m, 14 A, cos φ = 1 (R\' = 0,00824 Ω/m): caduta in volt?', answer: 4.61, unit: 'V', tol: 0.03, explain: '$2 \\cdot 20 \\cdot 14 \\cdot 0{,}00824 \\approx 4{,}6$ V.' },
      { id: 'm2-l17-q3', type: 'tf', q: 'Il potere di interruzione si sceglie in base alla corrente nominale del circuito.', answer: false, explain: 'In base alla corrente di cortocircuito presunta.' },
      { id: 'm2-l17-q4', type: 'num', q: 'Iz = 24 A, k2 = 0,8: portata corretta?', answer: 19.2, unit: 'A', explain: '$24 \\cdot 0{,}8 = 19{,}2$ A.' },
      { id: 'm2-l17-q5', type: 'mc', q: 'Ib = 19,1 A, Iz corretta = 19,2 A. Quale interruttore?', options: ['16 A', '20 A (ma Iz < In, quindi serve una sezione maggiore)', '25 A', '32 A'], answer: 1, explain: 'Con 20 A si violerebbe $I_n \\le I_z$: si passa a 4 mm².' },
      { id: 'm2-l17-q6', type: 'tf', q: 'La caduta del montante va sommata a quella delle linee terminali.', answer: true, explain: 'Il 4% raccomandato è dall’origine.' },
      { id: 'm2-l17-q7', type: 'mc', q: 'Il dato da chiedere al distributore per scegliere il potere di interruzione è…', options: ['la potenza impegnata', 'la corrente di cortocircuito presunta al punto di consegna', 'la tariffa', 'il tipo di contatore'], answer: 1, explain: 'L’Icc presunta.' },
    ],
  },
  {
    id: 'm2-l18',
    objectives: [
      'Distinguere schema unifilare, multifilare, funzionale e topografico.',
      'Leggere i simboli e le indicazioni di un quadro civile.',
      'Ricostruire da uno schema il percorso della corrente di un circuito.',
    ],
    review: ['Composizione del quadro; deviatori e relè passo-passo.'],
    theory: [
      '**Unifilare**: ogni linea è rappresentata da un solo tratto, con trattini o numero che indicano i conduttori. È lo schema dei quadri: si leggono dispositivi, tarature, sezioni, lunghezze e destinazione dei circuiti.',
      '**Multifilare**: ogni conduttore è disegnato: serve per cablare (fase, neutro, PE, navette).',
      '**Funzionale**: mostra come funziona un comando (pulsanti, bobine, contatti) senza badare alla posizione fisica.',
      '**Topografico** (planimetria): dove sono prese, punti luce, comandi, scatole e quadro nell’edificio.',
      'I simboli grafici seguono la serie CEI EN 60617; ogni dispositivo ha una sigla (per esempio Q per gli interruttori, K per relè e contattori, F per i fusibili) e un numero.',
    ],
    physics: [
      'Leggere uno schema significa seguire il percorso chiuso della corrente: dal punto di alimentazione, attraverso protezioni e comandi, fino al carico e ritorno.',
    ],
    formulas: [
      { tex: 'I_b \\le I_n \\le I_z', meaning: 'Da controllare leggendo ogni riga dell’unifilare', units: 'A' },
    ],
    examples: [
      {
        title: 'Lettura di una riga dell’unifilare',
        steps: ['«Q3 – C16 – 6 kA – 1P+N – FS17 3×2,5 mm² – 18 m – Prese cucina».', 'Q3: terzo interruttore; curva C, 16 A; potere 6 kA; cavo FS17 2,5 mm² (fase, neutro, PE); lunghezza 18 m.'],
        result: 'Da questa riga puoi verificare portata, caduta e protezione senza aprire il quadro.',
      },
    ],
    site: [
      'Aggiorna lo schema ogni volta che modifichi il quadro: uno schema vecchio è peggio di nessuno schema.',
      'Nel laboratorio dell’app puoi passare dal quadro allo schema multifilare: confronta i due modi di disegnare lo stesso circuito.',
    ],
    mistakes: [
      'Usare l’unifilare per cablare un comando con deviatori: serve il multifilare.',
      'Confondere la sigla del dispositivo con la sua taratura.',
      'Ignorare le note a margine (sezioni, posa, lunghezze).',
    ],
    tips: [
      'La lettera Q per gli interruttori viene dalla norma di designazione dei componenti (IEC 81346); in molti schemi vecchi trovi ancora altre sigle.',
      'Prima di leggere uno schema nuovo cerca la legenda: ogni studio ha le sue abitudini.',
    ],
    exercises: [
      { id: 'm2-l18-e1', type: 'mc', q: 'Per cablare un comando da tre punti serve lo schema…', options: ['unifilare', 'multifilare', 'topografico', 'a blocchi'], answer: 1, explain: 'Bisogna vedere ogni conduttore.' },
      { id: 'm2-l18-e2', type: 'mc', q: 'La sigla K indica di solito…', options: ['interruttori', 'relè e contattori', 'prese', 'lampade'], answer: 1, explain: 'K = relè/contattori.' },
      { id: 'm2-l18-e3', type: 'tf', q: 'Lo schema topografico mostra dove si trovano i componenti nell’edificio.', answer: true, explain: 'È la planimetria.' },
    ],
    summary: [
      'Unifilare: quadro e linee in sintesi.',
      'Multifilare: ogni conduttore, per cablare.',
      'Funzionale: logica dei comandi; topografico: posizioni.',
      'Simboli CEI EN 60617; sigle Q, K, F…',
    ],
    exam: [
      { id: 'm2-l18-q1', type: 'mc', q: 'Lo schema tipico di un quadro elettrico è…', options: ['unifilare', 'topografico', 'meccanico', 'idraulico'], answer: 0, explain: 'Sintetico, una linea per circuito.' },
      { id: 'm2-l18-q2', type: 'mc', q: 'In «Q5 – C10 – 4,5 kA», «4,5 kA» è…', options: ['la corrente nominale', 'il potere di interruzione', 'la corrente di dispersione', 'la portata del cavo'], answer: 1, explain: 'Potere di interruzione.' },
      { id: 'm2-l18-q3', type: 'tf', q: 'Uno schema funzionale rappresenta i componenti nella loro posizione fisica.', answer: false, explain: 'Mostra la logica, non la posizione.' },
      { id: 'm2-l18-q4', type: 'mc', q: 'I simboli grafici degli schemi elettrici seguono…', options: ['la CEI EN 60617', 'il DM 37/08', 'la CEI 0-21', 'la UNI 9001'], answer: 0, explain: 'Serie CEI EN 60617.' },
      { id: 'm2-l18-q5', type: 'mc', q: 'Nella riga «FS17 3×2,5 – 25 m» il 25 m serve per…', options: ['la portata', 'la caduta di tensione', 'il potere di interruzione', 'il colore'], answer: 1, explain: 'La lunghezza entra nella caduta.' },
      { id: 'm2-l18-q6', type: 'tf', q: 'Dopo una modifica al quadro lo schema va aggiornato.', answer: true, explain: 'Uno schema non aggiornato inganna chi interviene dopo.' },
      { id: 'm2-l18-q7', type: 'mc', q: 'Quale schema indica dove sono le scatole di derivazione?', options: ['Unifilare', 'Topografico', 'Funzionale', 'Nessuno'], answer: 1, explain: 'La planimetria.' },
    ],
  },
];
