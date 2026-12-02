import type { Lesson } from './types';

/**
 * Modulo 2 (impianti civili), lezioni 1–9.
 * Riferimenti normativi: solo articoli della CEI 64-8 2007 letti sul testo (edizione storica di studio; la vigente è la IX).
 * Portate: valori di riferimento IEC 60364-5-52 All. B (rame, 30 °C), da verificare su CEI-UNEL 35024/1 o sul catalogo.
 * Resistività del rame a 70 °C: 0,0206 Ω·mm²/m (0,0172 a 20 °C con α = 0,00393 1/°C).
 */
export const LESSONS_3: Lesson[] = [
  {
    id: 'm2-l1',
    objectives: [
      'Riconoscere le parti di un impianto: punto di consegna, contatore, montante, quadro, circuiti terminali, utilizzatori.',
      'Distinguere potenza impegnata, potenza disponibile e potenza installata.',
      'Capire chi è responsabile di cosa: distributore a monte del contatore, utente a valle.',
    ],
    review: ['Generatore reale: la rete vista da una presa ha un’impedenza interna che limita la corrente di cortocircuito.', '$P = V I \\cos\\varphi$ in monofase.'],
    theory: [
      'L’energia arriva dalla cabina del distributore tramite la rete di bassa tensione. Il **punto di consegna** è il contatore: a monte la responsabilità è del distributore, a valle è dell’utente.',
      'Dal contatore parte la **linea montante** (o dorsale) che raggiunge il **quadro generale** dell’abitazione. Vicino al contatore si installa di norma un interruttore che protegge proprio questa linea.',
      'Nel quadro le protezioni (magnetotermici e differenziali) suddividono l’impianto in **circuiti terminali**: luci, prese, cucina, lavatrice, climatizzatore. Ogni circuito arriva ai punti di utilizzo tramite tubi, scatole di derivazione e frutti.',
      '**Potenza impegnata**: quella del contratto (per esempio 3 kW). **Potenza disponibile**: quella che il contatore lascia prelevare senza staccare, un po’ superiore all’impegnata (per un contratto da 3 kW, 3,3 kW). **Potenza installata**: la somma delle potenze di tutti gli apparecchi, molto più alta perché non funzionano tutti insieme.',
      'Il contatore elettronico misura l’energia (kWh) e, oltre la potenza disponibile, apre il circuito dopo un certo tempo: il cliente rientra semplicemente riarmando dal contatore.',
    ],
    physics: [
      'Tutte le utenze di un appartamento sono **in parallelo** sulla stessa tensione: ogni apparecchio acceso aggiunge la sua corrente, e la somma passa per il montante e per il contatore.',
      'Il contatore non limita la corrente di cortocircuito: in caso di guasto la corrente è limitata solo dall’impedenza della rete e dei cavi (lezione sul generatore reale).',
    ],
    formulas: [
      { tex: 'I = \\dfrac{P}{V \\cos\\varphi}', meaning: 'Corrente assorbita in monofase', units: 'P in W, V in V, I in A' },
      { tex: 'P_{tot} = \\sum P_k', meaning: 'Potenza contemporanea: somma degli apparecchi accesi insieme', units: 'W' },
    ],
    examples: [
      {
        title: 'Quando stacca il contatore?',
        steps: ['Contratto 3 kW, disponibili 3,3 kW.', 'Forno 2,2 kW + lavatrice in riscaldamento 2,0 kW = 4,2 kW.', '4,2 kW > 3,3 kW: il contatore conta il tempo e poi apre.'],
        result: 'Per non far staccare il contatore bisogna evitare di sovrapporre i grandi carichi resistivi.',
      },
      {
        title: 'Corrente nel montante',
        steps: ['Prelievo di 3,3 kW a 230 V con carichi resistivi (cos φ = 1).', '$I = 3300 / 230 \\approx 14{,}3$ A.'],
        result: 'Il montante porta circa 14,3 A al limite del contratto da 3 kW.',
      },
    ],
    site: [
      'Prima di tutto si individua il contatore, il montante e il quadro: è il percorso dell’energia, e serve per sezionare correttamente prima di lavorare.',
      'Se il cliente lamenta «salta tutto», chiedi se si spegne il contatore o il quadro: sono due problemi diversi (potenza contrattuale oppure guasto/protezione).',
      'Il montante va dimensionato sulla potenza disponibile e sulla lunghezza: nei condomini può essere lungo decine di metri.',
    ],
    mistakes: [
      'Confondere potenza impegnata e potenza installata e dimensionare tutto sulla somma degli apparecchi.',
      'Pensare che il contatore protegga l’impianto dai cortocircuiti.',
      'Lavorare sul montante convinti che il quadro aperto lo tolga di tensione: il montante è a monte del quadro.',
    ],
    tips: [
      'Il contatore elettronico registra anche la potenza massima prelevata: è utile per capire se un contratto è sottodimensionato.',
      'Un impianto domestico «tipo» ha decine di kW installati ma usa contemporaneamente pochi kW: è il motivo per cui esiste il coefficiente di contemporaneità.',
    ],
    exercises: [
      { id: 'm2-l1-e1', type: 'num', q: 'Potenza disponibile 3,3 kW a 230 V con cos φ = 1: corrente nel montante?', answer: 14.35, unit: 'A', explain: '$3300 / 230 \\approx 14{,}35$ A.' },
      { id: 'm2-l1-e2', type: 'num', q: 'Accesi insieme: piano a induzione 2,5 kW, forno 2 kW, luci 0,2 kW. Potenza contemporanea?', answer: 4.7, unit: 'kW', explain: '$2{,}5 + 2 + 0{,}2 = 4{,}7$ kW: troppo per un contratto da 3 kW.' },
      { id: 'm2-l1-e3', type: 'mc', q: 'Chi risponde del cavo tra contatore e quadro di casa?', options: ['Il distributore', 'L’utente (è impianto utilizzatore)', 'Il condominio sempre', 'Nessuno'], answer: 1, explain: 'A valle del punto di consegna l’impianto è dell’utente.' },
    ],
    summary: [
      'Contatore = punto di consegna; a valle è impianto dell’utente.',
      'Montante → quadro → circuiti terminali → utilizzatori.',
      'Impegnata (contratto) < disponibile (+10% circa) ≪ installata.',
      'Il contatore misura e limita la potenza, non protegge dai guasti.',
    ],
    exam: [
      { id: 'm2-l1-q1', type: 'mc', q: 'Il punto di consegna di un’utenza domestica in BT è…', options: ['la cabina MT/BT', 'il contatore', 'il quadro di appartamento', 'la prima presa'], answer: 1, explain: 'Il contatore separa la rete del distributore dall’impianto utilizzatore.' },
      { id: 'm2-l1-q2', type: 'num', q: 'Un utilizzatore resistivo da 2300 W a 230 V assorbe…', answer: 10, unit: 'A', explain: '$2300 / 230 = 10$ A.' },
      { id: 'm2-l1-q3', type: 'tf', q: 'Il contatore limita la corrente di cortocircuito dell’impianto.', answer: false, explain: 'Limita la potenza prelevata nel tempo, non la corrente di guasto.' },
      { id: 'm2-l1-q4', type: 'mc', q: 'La linea che va dal contatore al quadro generale si chiama…', options: ['circuito terminale', 'montante', 'dorsale prese', 'derivazione'], answer: 1, explain: 'È il montante (o linea principale).' },
      { id: 'm2-l1-q5', type: 'tf', q: 'La potenza installata è in genere maggiore di quella impegnata.', answer: true, explain: 'Gli apparecchi non funzionano tutti contemporaneamente.' },
      { id: 'm2-l1-q6', type: 'num', q: 'Contratto da 4,5 kW, potenza disponibile +10%. Quanti kW si possono prelevare senza limite di tempo?', answer: 4.95, unit: 'kW', explain: '$4{,}5 \\cdot 1{,}1 = 4{,}95$ kW.' },
      { id: 'm2-l1-q7', type: 'mc', q: 'Gli utilizzatori di un appartamento sono collegati tra loro…', options: ['in serie', 'in parallelo', 'a stella', 'in cascata'], answer: 1, explain: 'Tutti alla stessa tensione: le correnti si sommano.' },
    ],
  },
  {
    id: 'm2-l2',
    objectives: [
      'Conoscere le tensioni della BT italiana: 230 V fase-neutro, 400 V tra le fasi.',
      'Calcolare la corrente di un carico monofase e trifase.',
      'Capire quando conviene una fornitura trifase e come distribuire i carichi sulle fasi.',
    ],
    review: ['Sistemi trifase: $V_{concatenata} = \\sqrt{3}\\, V_{fase}$.', 'Il neutro porta la somma vettoriale delle correnti di fase.'],
    theory: [
      'La rete pubblica BT è un sistema trifase con neutro: tre fasi L1, L2, L3 sfasate di 120° e il neutro N. Tra fase e neutro ci sono 230 V; tra due fasi 400 V.',
      'Una **fornitura monofase** porta fase e neutro: tutto l’impianto è a 230 V. Una **fornitura trifase** porta tre fasi e neutro: si alimentano carichi trifase (pompe di calore, motori, piani professionali) e si distribuiscono i carichi monofase sulle tre fasi.',
      'A parità di potenza, il trifase richiede correnti più basse: la potenza si ripartisce su tre conduttori. Per questo le potenze elevate (per esempio oltre una decina di kW) si alimentano in trifase.',
      'I carichi monofase vanno **bilanciati** tra le fasi: un buon equilibrio riduce la corrente nel neutro e le cadute di tensione.',
      'Attenzione: in un quadro trifase tra due morsetti di fase ci sono 400 V. Le scatole e i quadri con più fasi vanno segnalati e i circuiti di fasi diverse vanno tenuti distinti.',
    ],
    physics: [
      'Le tre tensioni di fase hanno la stessa ampiezza ma raggiungono il massimo in istanti diversi (ogni 1/3 di periodo). La differenza tra due di esse è un’altra sinusoide di ampiezza $\\sqrt{3}$ volte maggiore: per questo $230 \\cdot \\sqrt{3} \\approx 400$ V.',
      'Con un carico trifase equilibrato la somma istantanea delle tre correnti è zero: il neutro non porta corrente.',
    ],
    diagram: 'power',
    diagramCaption: 'Potenza attiva, reattiva e apparente: valgono sia in monofase sia in trifase.',
    formulas: [
      { tex: 'P = V\\, I \\cos\\varphi', meaning: 'Potenza monofase', units: 'V = 230 V' },
      { tex: 'P = \\sqrt{3}\\, V_c\\, I \\cos\\varphi', meaning: 'Potenza trifase equilibrata', units: 'Vc = 400 V (tensione concatenata)' },
      { tex: 'V_c = \\sqrt{3}\\, V_f', meaning: 'Concatenata e di fase', units: '400 ≈ 1,732 · 230' },
    ],
    examples: [
      {
        title: 'Stessa potenza, due forniture',
        steps: ['Carico 10 kW, cos φ = 0,9.', 'Monofase: $I = 10000 / (230 \\cdot 0{,}9) \\approx 48{,}3$ A.', 'Trifase: $I = 10000 / (\\sqrt{3} \\cdot 400 \\cdot 0{,}9) \\approx 16{,}0$ A per fase.'],
        result: 'In trifase la corrente per conduttore è circa un terzo.',
      },
      {
        title: 'Bilanciare un quadro',
        steps: ['Carichi monofase: forno 2 kW, lavatrice 2 kW, lavastoviglie 2 kW, luci 0,5 kW, prese 1,5 kW.', 'L1: forno + luci (2,5 kW); L2: lavatrice + prese parte (2,5 kW); L3: lavastoviglie + resto prese (2,5 kW).'],
        result: 'Tre fasi con 2,5 kW ciascuna: neutro scarico quando tutto funziona insieme.',
      },
    ],
    site: [
      'Su un quadro trifase misura sempre tra fase e neutro (230 V) e tra le fasi (400 V): un valore anomalo indica una fase mancante o un neutro interrotto.',
      'Con il neutro interrotto in un sistema trifase i carichi monofase si trovano in serie tra due fasi: alcune utenze ricevono più di 230 V e si danneggiano (prova il simulatore trifase).',
      'Nelle cassette con più fasi il cliente non deve trovare 400 V tra due prese vicine: tieni le fasi distinte per zona.',
    ],
    mistakes: [
      'Usare 230 V nella formula trifase invece della concatenata 400 V (o dimenticare √3).',
      'Mettere tutti i carichi monofase sulla stessa fase.',
      'Pensare che il neutro in trifase porti sempre la somma aritmetica delle correnti.',
    ],
    tips: [
      'Il valore 400/230 V è stato unificato in Europa negli anni ’80–’90: prima in Italia era comune 380/220 V.',
      'Il fattore √3 nasce dalla geometria: due vettori uguali sfasati di 120° hanno una differenza lunga √3 volte ciascuno.',
    ],
    exercises: [
      { id: 'm2-l2-e1', type: 'num', q: 'Pompa di calore trifase 6 kW, cos φ = 0,85, 400 V: corrente di linea?', answer: 10.19, unit: 'A', explain: '$6000 / (1{,}732 \\cdot 400 \\cdot 0{,}85) \\approx 10{,}2$ A.' },
      { id: 'm2-l2-e2', type: 'num', q: 'Tensione di fase con concatenata 400 V?', answer: 230.9, unit: 'V', explain: '$400 / \\sqrt{3} \\approx 231$ V (nominale 230 V).' },
      { id: 'm2-l2-e3', type: 'tf', q: 'Con un carico trifase perfettamente equilibrato il neutro non porta corrente.', answer: true, explain: 'La somma delle tre correnti sfasate di 120° è nulla.' },
    ],
    summary: [
      'BT: 230 V fase-neutro, 400 V fase-fase.',
      'Trifase: $P = \\sqrt{3} V_c I \\cos\\varphi$, correnti circa 1/3 rispetto al monofase.',
      'Bilanciare i carichi monofase sulle fasi.',
      'Neutro interrotto in trifase = sovratensioni sulle utenze monofase.',
    ],
    exam: [
      { id: 'm2-l2-q1', type: 'num', q: 'Forno trifase 9 kW resistivo a 400 V: corrente di linea?', answer: 12.99, unit: 'A', explain: '$9000 / (1{,}732 \\cdot 400) \\approx 13$ A.' },
      { id: 'm2-l2-q2', type: 'mc', q: 'Tra due fasi della rete BT si misurano circa…', options: ['230 V', '400 V', '690 V', '115 V'], answer: 1, explain: 'Tensione concatenata 400 V.' },
      { id: 'm2-l2-q3', type: 'num', q: 'Carico monofase 4,6 kW resistivo: corrente?', answer: 20, unit: 'A', explain: '$4600/230 = 20$ A.' },
      { id: 'm2-l2-q4', type: 'tf', q: 'A parità di potenza il trifase richiede correnti per conduttore più basse del monofase.', answer: true, explain: 'La potenza è ripartita su tre fasi con tensione concatenata 400 V.' },
      { id: 'm2-l2-q5', type: 'mc', q: 'Perché si bilanciano i carichi monofase sulle tre fasi?', options: ['Per avere 400 V sulle prese', 'Per ridurre la corrente nel neutro e le cadute di tensione', 'Per aumentare la potenza impegnata', 'Non serve'], answer: 1, explain: 'Con fasi equilibrate il neutro è poco caricato.' },
      { id: 'm2-l2-q6', type: 'mc', q: 'Neutro interrotto a monte di un quadro trifase con carichi monofase squilibrati: cosa succede?', options: ['Si spegne tutto e basta', 'Alcune utenze ricevono tensioni superiori a 230 V', 'Le tensioni restano 230 V', 'Scatta sempre il differenziale'], answer: 1, explain: 'Il centro stella si sposta: le fasi meno caricate vanno in sovratensione.' },
      { id: 'm2-l2-q7', type: 'num', q: 'Motore trifase 400 V, 15 A, cos φ = 0,8: potenza attiva assorbita?', answer: 8314, unit: 'W', explain: '$1{,}732 \\cdot 400 \\cdot 15 \\cdot 0{,}8 \\approx 8314$ W.' },
    ],
  },
  {
    id: 'm2-l3',
    objectives: [
      'Leggere le sigle dei cavi più usati negli impianti (H07V-K, FS17, FG16OR16, FG17).',
      'Riconoscere i colori dei conduttori di neutro e di protezione.',
      'Sapere cosa indicano tensione nominale U0/U e classe di reazione al fuoco (CPR).',
    ],
    review: ['Resistività e sezione: $R = \\rho L / S$.'],
    theory: [
      'Un cavo è fatto di **conduttore** (rame, a filo unico o a corda di molti fili), **isolante** (PVC, gomma HEPR/EPR, polietilene reticolato) e, se è un cavo vero e proprio, una **guaina** esterna che protegge meccanicamente.',
      'Nella sigla armonizzata H07V-K: H = cavo armonizzato europeo; 07 = tensione nominale 450/750 V; V = isolante in PVC; -K = conduttore flessibile per posa fissa. Con -U il conduttore è a filo unico, con -R a corda rigida.',
      'Le sigle nazionali più recenti (Regolamento CPR) indicano la qualità dei materiali: **FS17** (corda flessibile, isolante in PVC di qualità S17, 450/750 V, senza guaina) e **FG16OR16 0,6/1 kV** (corda flessibile, isolante in gomma HEPR G16, cavo multipolare con riempitivo, guaina in PVC R16). FG17 è un unipolare in gomma senza guaina.',
      '**U0/U**: U0 è la tensione verso terra, U quella tra i conduttori. 450/750 V va bene per i circuiti a 230/400 V dentro tubi; 0,6/1 kV è richiesto per posa interrata o in ambienti dove serve la guaina.',
      'La **classe CPR** (per esempio Cca-s3,d1,a3) descrive il comportamento al fuoco: propagazione della fiamma (Cca), fumi (s), gocce incandescenti (d), acidità (a). La classe richiesta dipende dal tipo di edificio.',
      'Colori: il **neutro** è blu per tutta la lunghezza, il **conduttore di protezione** è giallo/verde e questa combinazione non si usa per altri scopi (CEI 64-8 2007, 514.3.2 e 514.3.3). Le fasi si identificano di solito con marrone, nero e grigio.',
    ],
    physics: [
      'Il conduttore a corda (molti fili sottili) si piega meglio del filo unico perché ogni filo si deforma poco: per questo le cordine flessibili sono comode nei tubi corrugati.',
      'L’isolante sopporta una temperatura massima di servizio (circa 70 °C per il PVC, 90 °C per l’HEPR): è questa temperatura che limita la corrente ammessa nel cavo.',
    ],
    diagram: 'cable',
    diagramCaption: 'Sezione di un cavo: conduttore, isolante e, nei cavi con guaina, rivestimento esterno.',
    formulas: [
      { tex: 'U_0 / U', meaning: 'Tensione nominale del cavo: verso terra / tra conduttori', units: 'V (450/750 V, 0,6/1 kV)' },
      { tex: 'R = \\rho \\dfrac{L}{S}', meaning: 'Resistenza del conduttore', units: 'Ω' },
    ],
    examples: [
      {
        title: 'Quale cavo per una linea interrata?',
        steps: ['Linea dal quadro al box in giardino, in cavidotto interrato.', 'Serve un cavo con guaina e tensione 0,6/1 kV.', 'Scelta: FG16OR16 0,6/1 kV (multipolare), non FS17.'],
        result: 'Le cordine senza guaina (FS17, H07V-K) non sono adatte alla posa interrata.',
      },
      {
        title: 'Leggere una sigla',
        steps: ['Sigla: FG16OR16 0,6/1 kV 3G2,5.', 'F corda flessibile; G16 isolante HEPR; O multipolare con riempitivo; R16 guaina PVC.', '3G2,5: tre anime da 2,5 mm² di cui una giallo/verde (G).'],
        result: 'Cavo tripolare con PE, 2,5 mm², per posa fissa anche interrata.',
      },
    ],
    site: [
      'Leggi la stampigliatura sulla guaina: sigla, sezione, tensione, classe CPR e costruttore. Se non c’è, il cavo è sospetto.',
      'Il giallo/verde è solo protezione: non si usa mai come fase o come neutro, nemmeno «per una volta».',
      'Per un neutro in cavo già posato con colore sbagliato si usano fascette o nastro blu alle estremità solo nei casi in cui la norma lo ammette (per esempio anime dei multipolari): mai ricolorare il giallo/verde.',
    ],
    mistakes: [
      'Usare un cavo senza guaina in un cavidotto interrato.',
      'Usare il giallo/verde come conduttore attivo.',
      'Confondere la sezione (mm²) con il diametro del conduttore.',
    ],
    tips: [
      'La «G» nelle formazioni come 3G2,5 indica che una delle anime è giallo/verde; «X» indicherebbe nessuna anima giallo/verde.',
      'Il Regolamento CPR (UE 305/2011) è in vigore per i cavi dal 2017: da allora sulle guaine compare la classe di reazione al fuoco.',
    ],
    exercises: [
      { id: 'm2-l3-e1', type: 'mc', q: 'In H07V-K, «07» indica…', options: ['la sezione di 0,7 mm²', 'la tensione nominale 450/750 V', 'l’anno di produzione', 'la temperatura 70 °C'], answer: 1, explain: '07 = 450/750 V.' },
      { id: 'm2-l3-e2', type: 'mc', q: 'Colore del neutro (CEI 64-8 2007, 514.3.2)?', options: ['Nero', 'Blu', 'Marrone', 'Grigio'], answer: 1, explain: 'Blu per tutta la lunghezza.' },
      { id: 'm2-l3-e3', type: 'tf', q: 'FG16OR16 0,6/1 kV è adatto alla posa interrata.', answer: true, explain: 'Ha guaina e tensione 0,6/1 kV.' },
    ],
    summary: [
      'Conduttore + isolante (+ guaina).',
      'H07V-K / FS17: cordine 450/750 V per tubi; FG16OR16 0,6/1 kV: cavo con guaina, anche interrato.',
      'Neutro blu, PE giallo/verde (solo PE).',
      'Classe CPR = comportamento al fuoco.',
    ],
    exam: [
      { id: 'm2-l3-q1', type: 'mc', q: 'Nella sigla H07V-K la lettera V indica…', options: ['isolante in PVC', 'tensione', 'conduttore rigido', 'guaina in gomma'], answer: 0, explain: 'V = PVC.' },
      { id: 'm2-l3-q2', type: 'tf', q: 'Il giallo/verde può essere usato come neutro se manca il cavo blu.', answer: false, explain: '514.3.3: la combinazione giallo/verde non deve essere usata per altri scopi.' },
      { id: 'm2-l3-q3', type: 'mc', q: 'Per una linea in cavidotto interrato si sceglie…', options: ['FS17', 'H07V-K', 'FG16OR16 0,6/1 kV', 'Qualsiasi cavo in tubo'], answer: 2, explain: 'Serve un cavo con guaina, 0,6/1 kV.' },
      { id: 'm2-l3-q4', type: 'mc', q: 'Nella classe CPR «Cca-s1b,d1,a1» la lettera «s» riguarda…', options: ['la sezione', 'la produzione di fumi', 'la tensione', 'la schermatura'], answer: 1, explain: 's = smoke, opacità dei fumi.' },
      { id: 'm2-l3-q5', type: 'tf', q: 'Un conduttore a corda flessibile (-K) si posa più facilmente nei tubi rispetto al filo unico.', answer: true, explain: 'I fili sottili si piegano meglio.' },
      { id: 'm2-l3-q6', type: 'mc', q: 'In «3G1,5» il numero 1,5 è…', options: ['la sezione di ogni anima in mm²', 'il diametro esterno in cm', 'la tensione in kV', 'la lunghezza della bobina'], answer: 0, explain: 'Tre anime da 1,5 mm², una giallo/verde.' },
      { id: 'm2-l3-q7', type: 'mc', q: 'Qual è la temperatura massima di servizio tipica dell’isolante in PVC?', options: ['50 °C', '70 °C', '90 °C', '150 °C'], answer: 1, explain: 'PVC circa 70 °C; gomma HEPR circa 90 °C.' },
    ],
  },
  {
    id: 'm2-l4',
    objectives: [
      'Definire la portata Iz di una conduttura e da cosa dipende.',
      'Applicare la regola $I_b \\le I_n \\le I_z$.',
      'Scegliere sezione e interruttore per i circuiti tipici di un’abitazione.',
    ],
    review: ['Effetto Joule: $P = R I^2$, il calore cresce col quadrato della corrente.', 'Isolante PVC ≈ 70 °C, HEPR ≈ 90 °C.'],
    theory: [
      'La **portata** $I_z$ è la massima corrente che un cavo può portare in servizio continuo senza che l’isolante superi la sua temperatura massima. Dipende da sezione, materiale isolante, modo di posa, temperatura ambiente e da quanti circuiti stanno vicini.',
      'Per la protezione dai sovraccarichi la CEI 64-8 (2007, 433.2) chiede $I_b \\le I_n \\le I_z$ e $I_f \\le 1{,}45\\, I_z$: Ib corrente d’impiego del circuito, In corrente nominale dell’interruttore, If corrente di sicuro funzionamento.',
      'Per i magnetotermici modulari la corrente convenzionale di intervento è 1,45 In (norma di prodotto CEI EN 60898-1): se $I_n \\le I_z$ la seconda condizione è soddisfatta automaticamente.',
      'Esempi di portate di riferimento (rame, PVC, unipolari in tubo su parete, metodo B1, 30 °C, 2 conduttori carichi): 1,5 mm² ≈ 17,5 A; 2,5 mm² ≈ 24 A; 4 mm² ≈ 32 A; 6 mm² ≈ 41 A. Sono valori IEC 60364-5-52 da verificare sulle tabelle CEI-UNEL 35024/1 o sul catalogo.',
      'La sezione minima per i circuiti di potenza in cavo è 1,5 mm² di rame (2007, Tab. 52E). Per le prese a 16 A si usa normalmente 2,5 mm²: è buona pratica, non un minimo della norma.',
    ],
    physics: [
      'Il cavo si scalda per effetto Joule ($R I^2$) e cede calore all’ambiente. La temperatura di regime è raggiunta quando calore prodotto e ceduto si equilibrano: un cavo in un tubo dentro un muro isolante cede meno calore di uno in aria libera, quindi la sua portata è più bassa.',
      'Raddoppiare la corrente quadruplica il calore: per questo un sovraccarico del 45% per qualche decina di minuti è già pesante per l’isolante.',
    ],
    formulas: [
      { tex: 'I_b \\le I_n \\le I_z', meaning: 'Coordinamento cavo–protezione (433.2)', units: 'A' },
      { tex: 'I_f \\le 1{,}45\\, I_z', meaning: 'Corrente di sicuro funzionamento', units: 'A' },
      { tex: 'I_b = \\dfrac{P}{V \\cos\\varphi}', meaning: 'Corrente d’impiego monofase', units: 'A' },
    ],
    examples: [
      {
        title: 'Circuito prese cucina',
        steps: ['Carico previsto 3 kW, cos φ ≈ 1: $I_b = 3000/230 \\approx 13$ A.', 'Cavo 2,5 mm² in tubo (B1): $I_z \\approx 24$ A.', 'Interruttore C16: $13 \\le 16 \\le 24$ ✔.'],
        result: 'Linea 2,5 mm² protetta da 16 A.',
      },
      {
        title: 'Errore tipico',
        steps: ['Cavo 1,5 mm² (Iz ≈ 17,5 A) protetto da 20 A.', '$I_n = 20 > I_z = 17{,}5$ ✘.'],
        result: 'Il cavo può surriscaldarsi senza che l’interruttore intervenga: serve 16 A o un 2,5 mm².',
      },
    ],
    site: [
      'Quando sostituisci un interruttore con uno di taglia maggiore «perché scatta», verifica la sezione del cavo: spesso il problema è il carico, non l’interruttore.',
      'Un cavo caldo al tatto o con l’isolante ingiallito vicino ai morsetti indica sovraccarico o un serraggio difettoso.',
      'Sulle linee lunghe la sezione può essere decisa dalla caduta di tensione e non dalla portata (lezione 6).',
    ],
    mistakes: [
      'Scegliere l’interruttore sulla potenza del carico ignorando la portata del cavo.',
      'Usare la portata «in aria» per un cavo posato in tubo dentro il muro.',
      'Credere che 2,5 mm² per le prese sia un obbligo della CEI 64-8: è una scelta progettuale coerente con Iz e In.',
    ],
    tips: [
      'In inglese la portata si chiama «current-carrying capacity»: è quella che trovi nelle tabelle IEC.',
      'La regola $I_f \\le 1{,}45 I_z$ ammette brevi sovraccarichi: l’isolante sopporta temperature un po’ più alte per tempi limitati senza perdere vita in modo significativo.',
    ],
    exercises: [
      { id: 'm2-l4-e1', type: 'num', q: 'Scaldabagno 1,2 kW resistivo: corrente d’impiego?', answer: 5.22, unit: 'A', explain: '$1200/230 \\approx 5{,}2$ A.' },
      { id: 'm2-l4-e2', type: 'mc', q: 'Cavo con Iz = 24 A, Ib = 18 A. Quale interruttore va bene?', options: ['16 A', '20 A', '25 A', '32 A'], answer: 1, explain: '$18 \\le 20 \\le 24$.' },
      { id: 'm2-l4-e3', type: 'num', q: 'Magnetotermico 16 A (CEI EN 60898-1): corrente convenzionale di intervento If?', answer: 23.2, unit: 'A', explain: '$1{,}45 \\cdot 16 = 23{,}2$ A.' },
    ],
    summary: [
      'Iz dipende da sezione, isolante, posa, temperatura, raggruppamento.',
      '$I_b \\le I_n \\le I_z$ e $I_f \\le 1{,}45 I_z$ (433.2).',
      'Minimo 1,5 mm² per la potenza (Tab. 52E).',
      'Le portate vanno verificate su CEI-UNEL 35024/1 o catalogo.',
    ],
    exam: [
      { id: 'm2-l4-q1', type: 'mc', q: 'La portata Iz di un cavo è limitata soprattutto da…', options: ['la tensione nominale', 'la temperatura massima dell’isolante', 'il colore', 'la lunghezza'], answer: 1, explain: 'Il calore Joule non deve portare l’isolante oltre la sua temperatura di servizio.' },
      { id: 'm2-l4-q2', type: 'tf', q: 'Un cavo con Iz = 17,5 A può essere protetto da un magnetotermico da 20 A.', answer: false, explain: 'Serve $I_n \\le I_z$.' },
      { id: 'm2-l4-q3', type: 'num', q: 'Linea per un condizionatore 2,7 kW, cos φ = 0,9: corrente d’impiego?', answer: 13.04, unit: 'A', explain: '$2700/(230 \\cdot 0{,}9) \\approx 13$ A.' },
      { id: 'm2-l4-q4', type: 'mc', q: 'Sezione minima in rame per un circuito di potenza in cavo (CEI 64-8 2007, Tab. 52E)?', options: ['0,75 mm²', '1 mm²', '1,5 mm²', '2,5 mm²'], answer: 2, explain: '1,5 mm²; 0,5 mm² solo per segnalazione e comando.' },
      { id: 'm2-l4-q5', type: 'tf', q: 'A parità di sezione, un cavo in tubo dentro una parete isolante ha portata più bassa che in aria libera.', answer: true, explain: 'Dissipa peggio il calore.' },
      { id: 'm2-l4-q6', type: 'mc', q: 'Ib = 22 A, cavo da 4 mm² con Iz = 32 A. Interruttore corretto?', options: ['20 A', '25 A', '40 A', '50 A'], answer: 1, explain: '$22 \\le 25 \\le 32$.' },
      { id: 'm2-l4-q7', type: 'num', q: 'Corrente doppia in un cavo: di quante volte aumenta il calore prodotto?', answer: 4, unit: '', explain: '$P = R I^2$: $2^2 = 4$.' },
    ],
  },
  {
    id: 'm2-l5',
    objectives: [
      'Riconoscere i principali modi di posa (A1, A2, B1, B2, C, E).',
      'Applicare i fattori di correzione per temperatura (k1) e raggruppamento (k2).',
      'Calcolare la portata effettiva di un cavo in condizioni reali.',
    ],
    review: ['Portata di riferimento I0 e regola $I_b \\le I_n \\le I_z$.'],
    theory: [
      'Le tabelle di portata indicano $I_0$ per condizioni standard (30 °C in aria, un solo circuito). Nelle condizioni reali: $I_z = I_0 \\cdot k_1 \\cdot k_2$.',
      'Metodi di posa (IEC 60364-5-52): **A1** unipolari in tubo in parete termicamente isolante; **A2** multipolare in tubo in parete isolante; **B1** unipolari in tubo su parete o incassato in muratura; **B2** multipolare in tubo su parete; **C** multipolare fissato su parete; **E** multipolare su passerella o in aria libera.',
      '**k1** dipende dalla temperatura ambiente e dall’isolante. Esempi (PVC): 25 °C → 1,06; 30 °C → 1; 35 °C → 0,94; 40 °C → 0,87; 50 °C → 0,71. Con HEPR i fattori calano meno (40 °C → 0,91).',
      '**k2** dipende da quanti circuiti sono raggruppati (in fascio o nello stesso tubo): 2 → 0,80; 3 → 0,70; 4 → 0,65; 6 → 0,57; 9 → 0,50.',
      'Un tubo con tre circuiti in un sottotetto caldo può far perdere al cavo quasi metà della portata: è un errore frequente nelle ristrutturazioni.',
    ],
    physics: [
      'k1: se l’ambiente è già caldo, il cavo ha meno «margine» di temperatura per smaltire il calore Joule.',
      'k2: i cavi vicini si scaldano a vicenda; ciascuno vede intorno a sé un ambiente più caldo.',
    ],
    formulas: [
      { tex: 'I_z = I_0 \\cdot k_1 \\cdot k_2', meaning: 'Portata nelle condizioni di posa', units: 'A' },
    ],
    examples: [
      {
        title: 'Tre circuiti in un tubo, sottotetto a 40 °C',
        steps: ['Cavo 2,5 mm² PVC, posa B1: $I_0 \\approx 24$ A.', '$k_1 = 0{,}87$ (40 °C), $k_2 = 0{,}70$ (3 circuiti).', '$I_z = 24 \\cdot 0{,}87 \\cdot 0{,}70 \\approx 14{,}6$ A.'],
        result: 'Un 16 A non protegge più il cavo: serve 4 mm² o meno circuiti nello stesso tubo.',
      },
      {
        title: 'Linea su passerella',
        steps: ['Multipolare 6 mm² PVC, posa E, 3 conduttori carichi: $I_0 \\approx 43$ A.', 'Ambiente 30 °C, da solo: $I_z = 43$ A.'],
        result: 'Può essere protetto da 40 A se Ib ≤ 40 A.',
      },
    ],
    site: [
      'Nei sopralluoghi annota come sono posati i cavi (tubo incassato, canale, passerella) e quanti circuiti condividono lo stesso tubo.',
      'Nei locali tecnici caldi (caldaie, sottotetti, quadri esposti al sole) applica sempre k1.',
      'Nella stessa scatola di derivazione possono passare più circuiti: non conta per k2 se il tratto è breve, conta nei tubi lunghi.',
    ],
    mistakes: [
      'Usare I0 senza correzioni per circuiti raggruppati.',
      'Applicare k2 contando i conduttori invece dei circuiti.',
      'Dimenticare che in trifase si usa la colonna «3 conduttori carichi».',
    ],
    tips: [
      'In un cavo trifase equilibrato il neutro non conta come conduttore carico: per questo si usa la colonna a 3 conduttori e non a 4.',
      'I fattori k1 e k2 si moltiplicano: due correzioni «piccole» insieme possono pesare molto.',
    ],
    exercises: [
      { id: 'm2-l5-e1', type: 'num', q: '4 mm² PVC, B1 (I0 = 32 A), 2 circuiti nel tubo, 30 °C. Iz?', answer: 25.6, unit: 'A', explain: '$32 \\cdot 1 \\cdot 0{,}8 = 25{,}6$ A.' },
      { id: 'm2-l5-e2', type: 'num', q: '2,5 mm² PVC, B1 (I0 = 24 A), da solo, 35 °C (k1 = 0,94). Iz?', answer: 22.56, unit: 'A', explain: '$24 \\cdot 0{,}94 = 22{,}56$ A.' },
      { id: 'm2-l5-e3', type: 'mc', q: 'Il metodo E corrisponde a…', options: ['unipolari in tubo in parete isolante', 'multipolare su passerella o in aria', 'cavo interrato', 'multipolare annegato nel calcestruzzo'], answer: 1, explain: 'E = multipolare in aria libera / su passerella.' },
    ],
    summary: [
      '$I_z = I_0 k_1 k_2$.',
      'k1 temperatura (PVC 40 °C → 0,87); k2 raggruppamento (3 circuiti → 0,70).',
      'Modi di posa: A1, A2, B1, B2, C, E.',
      'Correzioni sempre in sottotetti, locali caldi e tubi affollati.',
    ],
    exam: [
      { id: 'm2-l5-q1', type: 'num', q: 'I0 = 32 A, k1 = 0,87, k2 = 0,70. Iz?', answer: 19.49, unit: 'A', explain: '$32 \\cdot 0{,}87 \\cdot 0{,}70 \\approx 19{,}5$ A.' },
      { id: 'm2-l5-q2', type: 'mc', q: 'k2 si riferisce a…', options: ['la temperatura ambiente', 'il numero di circuiti raggruppati', 'la lunghezza della linea', 'il tipo di conduttore'], answer: 1, explain: 'Fattore di raggruppamento.' },
      { id: 'm2-l5-q3', type: 'tf', q: 'A 40 °C un cavo in HEPR perde meno portata di uno in PVC.', answer: true, explain: 'L’HEPR lavora fino a 90 °C: k1 = 0,91 contro 0,87.' },
      { id: 'm2-l5-q4', type: 'mc', q: 'Unipolari in tubo incassato in muratura: metodo…', options: ['A1', 'B1', 'C', 'E'], answer: 1, explain: 'B1 (A1 se la parete è termicamente isolante).' },
      { id: 'm2-l5-q5', type: 'num', q: '2,5 mm² con I0 = 24 A, 4 circuiti nel tubo (k2 = 0,65), 30 °C. Iz?', answer: 15.6, unit: 'A', explain: '$24 \\cdot 0{,}65 = 15{,}6$ A.' },
      { id: 'm2-l5-q6', type: 'tf', q: 'Con 4 circuiti nello stesso tubo un 2,5 mm² (I0 = 24 A) è ancora protetto da un 16 A.', answer: false, explain: '$I_z = 15{,}6$ A < 16 A.' },
      { id: 'm2-l5-q7', type: 'mc', q: 'Perché la portata cala se l’ambiente è più caldo?', options: ['Il rame conduce meglio', 'Resta meno margine di temperatura per smaltire il calore', 'La tensione aumenta', 'Non cala'], answer: 1, explain: 'La temperatura limite dell’isolante è fissa.' },
    ],
  },
  {
    id: 'm2-l6',
    objectives: [
      'Calcolare la caduta di tensione di una linea monofase e trifase.',
      'Confrontare il risultato con il limite raccomandato del 4%.',
      'Scegliere la sezione quando la linea è lunga.',
    ],
    review: ['$R = \\rho L/S$; in monofase la corrente percorre fase e neutro (lunghezza 2L).'],
    theory: [
      'Ogni conduttore ha resistenza: la corrente provoca una **caduta di tensione** lungo la linea e l’utilizzatore riceve meno dei 230 V del quadro.',
      'Monofase: $\\Delta V = 2 L I (R\'\\cos\\varphi + X\'\\sin\\varphi)$. Trifase equilibrato: $\\Delta V = \\sqrt{3} L I (R\'\\cos\\varphi + X\'\\sin\\varphi)$. R\' e X\' sono resistenza e reattanza per metro; per sezioni fino a qualche decina di mm² la reattanza (circa 0,08 mΩ/m) pesa poco.',
      'Per il rame si usa la resistività alla temperatura di servizio: a 70 °C circa $0{,}0206\\ \\Omega\\cdot\\text{mm}^2/\\text{m}$, quindi $R\' = 0{,}0206/S$.',
      'La CEI 64-8 (2007, art. 525) **raccomanda** che la caduta tra l’origine dell’impianto e qualunque utilizzatore non superi il **4%** della tensione nominale, salvo indicazioni diverse del committente: 9,2 V a 230 V, 16 V a 400 V.',
      'Per scegliere la sezione da un limite di caduta: $S = 2\\rho L I \\cos\\varphi / \\Delta V_{max}$ (monofase), poi si prende la sezione unificata superiore.',
    ],
    physics: [
      'La linea e l’utilizzatore formano un partitore di tensione: la potenza persa nel cavo è $R I^2$ e diventa calore.',
      'I motori sono sensibili alla tensione bassa: la coppia di spunto cala circa col quadrato della tensione, quindi una linea lunga può impedire l’avviamento.',
    ],
    formulas: [
      { tex: '\\Delta V = 2 L I \\left(R\'\\cos\\varphi + X\'\\sin\\varphi\\right)', meaning: 'Caduta monofase', units: 'L in m, R\' e X\' in Ω/m' },
      { tex: '\\Delta V = \\sqrt{3}\\, L I \\left(R\'\\cos\\varphi + X\'\\sin\\varphi\\right)', meaning: 'Caduta trifase', units: 'V (concatenata)' },
      { tex: '\\Delta V\\% = \\dfrac{\\Delta V}{V_n} \\cdot 100', meaning: 'Caduta percentuale', units: '%' },
    ],
    examples: [
      {
        title: 'Linea prese verso il garage',
        steps: ['2,5 mm², 25 m, 16 A, cos φ = 1.', '$R\' = 0{,}0206/2{,}5 = 0{,}00824\\ \\Omega/\\text{m}$.', '$\\Delta V = 2 \\cdot 25 \\cdot 16 \\cdot 0{,}00824 \\approx 6{,}6$ V → 2,9%.'],
        result: 'Entro il 4%, ma con poco margine se a monte c’è già una caduta.',
      },
      {
        title: 'Sezione per una linea lunga',
        steps: ['40 m, 16 A, cos φ = 1, massimo 4% (9,2 V).', '$S = 2 \\cdot 0{,}0206 \\cdot 40 \\cdot 16 / 9{,}2 \\approx 2{,}87$ mm².'],
        result: 'Serve almeno 4 mm², anche se per la portata basterebbe 2,5 mm².',
      },
    ],
    site: [
      'Misura la tensione a vuoto e sotto carico alla presa più lontana: la differenza è la caduta reale (lavatrice o stufa come carico di prova).',
      'Su box, giardini e capannoni la sezione si decide spesso per la caduta di tensione, non per la portata.',
      'Ricorda che il 4% è dall’origine dell’impianto: somma il tratto del montante e quello della linea terminale.',
    ],
    mistakes: [
      'Usare L invece di 2L in monofase.',
      'Calcolare la caduta trifase con 230 V invece della concatenata.',
      'Presentare il 4% come obbligo assoluto: nella 2007 è una raccomandazione (art. 525).',
    ],
    tips: [
      'Una caduta del 4% su una stufa resistiva riduce la potenza di circa l’8%: $P \\propto V^2$.',
      'Il calcolatore «Caduta di tensione» dell’app mostra gli stessi passaggi con reattanza inclusa.',
    ],
    exercises: [
      { id: 'm2-l6-e1', type: 'num', q: '1,5 mm², 20 m, 10 A, cos φ = 1 (R\' = 0,0206/S): caduta in volt?', answer: 5.49, unit: 'V', tol: 0.03, explain: '$2 \\cdot 20 \\cdot 10 \\cdot 0{,}01373 \\approx 5{,}5$ V.' },
      { id: 'm2-l6-e2', type: 'num', q: 'Caduta massima raccomandata a 230 V (4%)?', answer: 9.2, unit: 'V', explain: '$0{,}04 \\cdot 230 = 9{,}2$ V.' },
      { id: 'm2-l6-e3', type: 'num', q: 'Linea trifase 10 mm², 50 m, 30 A, cos φ = 0,9 (reattanza trascurata): caduta in volt?', answer: 4.82, unit: 'V', tol: 0.03, explain: '$1{,}732 \\cdot 50 \\cdot 30 \\cdot 0{,}00206 \\cdot 0{,}9 \\approx 4{,}8$ V (1,2%).' },
    ],
    summary: [
      'Monofase 2L, trifase √3·L.',
      'Rame a 70 °C: $R\' = 0{,}0206/S$ Ω/m.',
      'Raccomandato ≤ 4% dall’origine (525, 2007).',
      'Linee lunghe: sezione decisa dalla caduta.',
    ],
    exam: [
      { id: 'm2-l6-q1', type: 'num', q: '2,5 mm², 30 m, 16 A, cos φ = 1: caduta in volt?', answer: 7.91, unit: 'V', tol: 0.03, explain: '$2 \\cdot 30 \\cdot 16 \\cdot 0{,}00824 \\approx 7{,}9$ V.' },
      { id: 'm2-l6-q2', type: 'num', q: 'Caduta di 6,9 V su 230 V: percentuale?', answer: 3, unit: '%', explain: '$6{,}9/230 \\cdot 100 = 3$%.' },
      { id: 'm2-l6-q3', type: 'mc', q: 'Per una linea monofase la lunghezza da usare nel calcolo della caduta è…', options: ['L', '2L', '√3·L', 'L/2'], answer: 1, explain: 'Andata sulla fase e ritorno sul neutro.' },
      { id: 'm2-l6-q4', type: 'tf', q: 'Nella CEI 64-8 2007 il 4% di caduta è una raccomandazione.', answer: true, explain: 'Art. 525: «si raccomanda», salvo indicazioni diverse del committente.' },
      { id: 'm2-l6-q5', type: 'mc', q: '40 m, 16 A monofase, limite 4%: sezione minima unificata?', options: ['1,5 mm²', '2,5 mm²', '4 mm²', '10 mm²'], answer: 2, explain: 'Servono 2,87 mm²: si sceglie 4 mm².' },
      { id: 'm2-l6-q6', type: 'mc', q: 'Raddoppiando la sezione, la caduta di tensione…', options: ['raddoppia', 'si dimezza', 'resta uguale', 'si riduce di 4 volte'], answer: 1, explain: '$R\'$ è inversamente proporzionale a S.' },
      { id: 'm2-l6-q7', type: 'num', q: 'Caduta massima del 4% su una linea trifase a 400 V?', answer: 16, unit: 'V', explain: '$0{,}04 \\cdot 400 = 16$ V.' },
    ],
  },
  {
    id: 'm2-l7',
    objectives: [
      'Scegliere tubi, canali e scatole in base al luogo di posa.',
      'Dimensionare un tubo per la sfilabilità dei cavi.',
      'Organizzare le derivazioni in scatola in modo ordinato e ispezionabile.',
    ],
    review: ['Portata e raggruppamento: più circuiti nello stesso tubo riducono la portata (k2).'],
    theory: [
      '**Tubi**: pieghevoli (corrugati) per l’incasso in muratura e sotto pavimento; rigidi in PVC o metallo per la posa a vista; guaine spiralate per tratti flessibili. Sotto pavimento si usano tubi con resistenza allo schiacciamento adeguata (la norma 2007, nel commento a 522.8.1.6, considera adatti in genere i tubi di tipo medio).',
      '**Canali** (canaline) e **passerelle**: per posa a vista e per grandi quantità di cavi, con coperchio dove serve protezione.',
      '**Sfilabilità**: la CEI 64-8 2007 (commento a 522.8.1.1) consiglia che il diametro interno del tubo sia almeno **1,3 volte** il diametro del cerchio che circoscrive il fascio di cavi, con minimo 10 mm; per canali e passerelle consiglia un rapporto almeno **2** tra la sezione del canale e l’area occupata dai cavi.',
      '**Scatole di derivazione**: le giunzioni si fanno solo in scatola, con morsetti adeguati e coperchio rimovibile con attrezzo. Le scatole devono restare accessibili.',
      'Le curve devono essere ampie e i tratti tra due scatole non troppo lunghi: altrimenti i cavi non si sfilano e una futura manutenzione diventa una demolizione.',
    ],
    physics: [
      'Tirando un cavo dentro un tubo l’attrito cresce rapidamente con il numero di curve: per questo si mettono scatole rompitratta nei percorsi lunghi o tortuosi.',
    ],
    formulas: [
      { tex: 'D_{tubo} \\ge 1{,}3\\, D_{fascio}\\quad (\\ge 10\\ \\text{mm})', meaning: 'Sfilabilità dei tubi (consiglio, commento 522.8.1.1)', units: 'mm' },
      { tex: 'A_{canale} \\ge 2\\, A_{cavi}', meaning: 'Riempimento di canali e passerelle', units: 'mm²' },
    ],
    examples: [
      {
        title: 'Diametro del tubo',
        steps: ['Il fascio di cavi è circoscritto da un cerchio di 14 mm.', '$1{,}3 \\cdot 14 = 18{,}2$ mm di diametro interno.'],
        result: 'Serve un tubo con diametro interno almeno 18,2 mm (per esempio un corrugato da 25 mm esterno, da verificare sul catalogo).',
      },
      {
        title: 'Canala',
        steps: ['Cavi che occupano in tutto 300 mm².', 'Area del canale ≥ 600 mm² (per esempio 30 × 20 mm).'],
        result: 'Così resta spazio per aggiungere o sfilare cavi.',
      },
    ],
    site: [
      'Fotografa le tracce prima di chiuderle: il quaderno di cantiere dell’app serve proprio a questo.',
      'Etichetta i cavi in scatola (circuito e quadro): chi verrà dopo di te ti ringrazierà.',
      'Non coprire mai le scatole con piastrelle o cartongesso senza botola: devono restare ispezionabili.',
    ],
    mistakes: [
      'Riempire i tubi fino all’ultimo millimetro: i cavi non si sfilano più.',
      'Fare giunzioni nel tubo invece che in scatola.',
      'Usare tubo leggero sotto un massetto dove passa traffico pesante.',
    ],
    tips: [
      'Una sonda passacavi e un po’ di lubrificante specifico fanno risparmiare ore nei tubi lunghi.',
      'Il colore del corrugato non è normato dalla CEI 64-8, ma in cantiere si usa spesso per distinguere gli impianti (per esempio energia e dati).',
    ],
    exercises: [
      { id: 'm2-l7-e1', type: 'num', q: 'Fascio circoscritto da 20 mm: diametro interno minimo consigliato del tubo?', answer: 26, unit: 'mm', explain: '$1{,}3 \\cdot 20 = 26$ mm.' },
      { id: 'm2-l7-e2', type: 'num', q: 'Cavi per 450 mm²: area minima consigliata del canale?', answer: 900, unit: 'mm²', explain: 'Rapporto almeno 2.' },
      { id: 'm2-l7-e3', type: 'tf', q: 'Le giunzioni possono essere fatte dentro il tubo se sono ben nastrate.', answer: false, explain: 'Solo in scatole o involucri ispezionabili.' },
    ],
    summary: [
      'Tubi corrugati per incasso, rigidi a vista, canali e passerelle per molti cavi.',
      'Tubo ≥ 1,3 volte il fascio (min. 10 mm); canale ≥ 2 volte l’area dei cavi.',
      'Giunzioni solo in scatola accessibile.',
      'Curve ampie e scatole rompitratta.',
    ],
    exam: [
      { id: 'm2-l7-q1', type: 'num', q: 'Fascio da 10 mm: diametro interno minimo consigliato?', answer: 13, unit: 'mm', explain: '$1{,}3 \\cdot 10 = 13$ mm.' },
      { id: 'm2-l7-q2', type: 'mc', q: 'Il consiglio sulla sfilabilità dei tubi nella 2007 si trova…', options: ['nel commento a 522.8.1.1', 'nell’art. 413.1.4.2', 'nella Tab. 54F', 'nell’art. 701'], answer: 0, explain: 'Commento a 522.8.1.1.' },
      { id: 'm2-l7-q3', type: 'tf', q: 'Il diametro interno minimo di un tubo, secondo quel consiglio, è 10 mm.', answer: true, explain: '1,3 volte il fascio, con minimo 10 mm.' },
      { id: 'm2-l7-q4', type: 'mc', q: 'Per un tratto a vista in un garage si usa di solito…', options: ['tubo corrugato leggero', 'tubo rigido o canala', 'nessuna protezione', 'nastro isolante'], answer: 1, explain: 'A vista serve resistenza meccanica.' },
      { id: 'm2-l7-q5', type: 'num', q: 'Canala da 40 × 25 mm: area massima occupabile dai cavi con rapporto 2?', answer: 500, unit: 'mm²', explain: '$1000/2 = 500$ mm².' },
      { id: 'm2-l7-q6', type: 'tf', q: 'Una scatola di derivazione può essere murata sotto una piastrella.', answer: false, explain: 'Deve rimanere accessibile.' },
      { id: 'm2-l7-q7', type: 'mc', q: 'Perché si mettono scatole rompitratta?', options: ['Per estetica', 'Per facilitare la posa e la sfilabilità nei percorsi lunghi', 'Per aumentare la portata', 'Per la messa a terra'], answer: 1, explain: 'Riducono l’attrito accumulato da curve e lunghezze.' },
    ],
  },
  {
    id: 'm2-l8',
    objectives: [
      'Realizzare un comando da uno, due e tre o più punti.',
      'Interrompere la fase e non il neutro.',
      'Contare i conduttori tra i punti di comando.',
    ],
    review: ['Circuito chiuso e aperto; un interruttore è in serie al carico.'],
    theory: [
      '**Interruttore** (unipolare): comanda un carico da un solo punto aprendo o chiudendo la fase.',
      '**Deviatore**: ha un comune e due uscite; due deviatori collegati con due fili «navetta» comandano una lampada da **due punti**.',
      '**Invertitore**: si inserisce sui due fili navetta e ne incrocia i collegamenti; con due deviatori alle estremità e n−2 invertitori in mezzo si comanda da **n punti**.',
      'Il comando va sempre sulla **fase**: a interruttore aperto la lampada e il portalampada restano senza tensione verso terra. Se si interrompe il neutro, il portalampada resta in tensione anche a luce spenta.',
      'Oltre tre o quattro punti di comando conviene il relè passo-passo (lezione successiva): meno fili e pulsanti in parallelo.',
    ],
    physics: [
      'Il deviatore sposta il percorso della corrente da un filo navetta all’altro: la lampada si accende quando i due deviatori «puntano» lo stesso filo.',
    ],
    formulas: [
      { tex: 'n_{inv} = n_{punti} - 2', meaning: 'Invertitori necessari per n punti di comando (n ≥ 3)', units: '—' },
    ],
    examples: [
      {
        title: 'Corridoio con tre ingressi',
        steps: ['Tre punti di comando: due deviatori alle estremità e $3 - 2 = 1$ invertitore in mezzo.', 'Tra i dispositivi passano due navette; la fase entra nel comune del primo deviatore, il ritorno lampada parte dal comune dell’ultimo.'],
        result: 'Due deviatori + un invertitore.',
      },
    ],
    site: [
      'Se la lampada è spenta ma il cercafase sul portalampada si illumina, probabilmente il comando interrompe il neutro: va corretto.',
      'Con i deviatori conviene usare colori diversi per le navette e per il ritorno lampada, e annotarli.',
      'Prova l’app: nel laboratorio puoi cablare deviatori e invertitori e simulare il comando.',
    ],
    mistakes: [
      'Interrompere il neutro invece della fase.',
      'Collegare la fase a un morsetto navetta invece che al comune.',
      'Usare più deviatori in cascata al posto degli invertitori.',
    ],
    tips: [
      'L’invertitore si chiama anche «deviatore a quattro vie» o «commutatore intermedio».',
      'Il numero di fili tra due deviatori è sempre 2 (le navette), più l’eventuale PE.',
    ],
    exercises: [
      { id: 'm2-l8-e1', type: 'num', q: 'Invertitori per un comando da 5 punti?', answer: 3, unit: '', explain: '$5 - 2 = 3$.' },
      { id: 'm2-l8-e2', type: 'mc', q: 'Per comandare una lampada da due punti servono…', options: ['due interruttori', 'due deviatori', 'un deviatore e un invertitore', 'due invertitori'], answer: 1, explain: 'Due deviatori collegati con due navette.' },
      { id: 'm2-l8-e3', type: 'tf', q: 'Il comando deve interrompere la fase.', answer: true, explain: 'A luce spenta il portalampada resta senza tensione.' },
    ],
    summary: [
      '1 punto: interruttore; 2 punti: 2 deviatori; n punti: 2 deviatori + (n−2) invertitori.',
      'Si interrompe sempre la fase.',
      'Tra deviatori corrono due navette.',
      'Molti punti: meglio il relè passo-passo.',
    ],
    exam: [
      { id: 'm2-l8-q1', type: 'num', q: 'Invertitori per 4 punti di comando?', answer: 2, unit: '', explain: '$4 - 2 = 2$.' },
      { id: 'm2-l8-q2', type: 'mc', q: 'Il deviatore ha…', options: ['due morsetti', 'un comune e due uscite', 'quattro morsetti incrociati', 'una bobina'], answer: 1, explain: 'Comune + due uscite.' },
      { id: 'm2-l8-q3', type: 'tf', q: 'Interrompendo il neutro la lampada si spegne e il portalampada è sicuro.', answer: false, explain: 'Il portalampada resta collegato alla fase.' },
      { id: 'm2-l8-q4', type: 'mc', q: 'L’invertitore si collega…', options: ['sulla fase prima del primo deviatore', 'sui due fili navetta, tra i deviatori', 'sul neutro', 'in parallelo alla lampada'], answer: 1, explain: 'Incrocia le navette.' },
      { id: 'm2-l8-q5', type: 'num', q: 'Quanti fili navetta collegano due deviatori?', answer: 2, unit: '', explain: 'Due navette.' },
      { id: 'm2-l8-q6', type: 'mc', q: 'Comando da 6 punti: soluzione più pratica?', options: ['2 deviatori + 4 invertitori o relè passo-passo con 6 pulsanti', '6 interruttori in serie', '6 deviatori', 'Non si può'], answer: 0, explain: 'Possibile con invertitori, ma il relè passo-passo semplifica.' },
      { id: 'm2-l8-q7', type: 'tf', q: 'Il cercafase acceso sul portalampada a luce spenta può indicare il neutro interrotto dal comando.', answer: true, explain: 'Il comando dovrebbe interrompere la fase.' },
    ],
  },
  {
    id: 'm2-l9',
    objectives: [
      'Spiegare il funzionamento del relè passo-passo (bistabile).',
      'Collegare pulsanti in parallelo e la bobina al quadro o in scatola.',
      'Scegliere tra deviatori e relè passo-passo.',
    ],
    review: ['Deviatori e invertitori: oltre tre punti il cablaggio diventa complesso.'],
    theory: [
      'Il **relè passo-passo** è un relè con un meccanismo che cambia stato a ogni impulso sulla bobina: primo impulso chiude il contatto, secondo lo apre, e così via. Il contatto resta nella posizione raggiunta senza alimentazione (è **bistabile**).',
      'I **pulsanti** (contatti normalmente aperti) si collegano **in parallelo** tra loro e in serie alla bobina: qualsiasi pulsante premuto dà l’impulso. Aggiungere un punto di comando significa aggiungere un pulsante in parallelo.',
      'Il **contatto** del relè comanda la lampada sul circuito di potenza (fase comandata), separato dal circuito della bobina.',
      'Le bobine esistono a 230 V c.a. e a bassissima tensione (12/24 V) con alimentatore dedicato: la seconda soluzione rende i pulsanti più sicuri.',
      'Esistono relè passo-passo a più contatti o con sequenze (per esempio due gruppi di lampade: A, A+B, B, spento).',
    ],
    physics: [
      'La bobina, alimentata, crea un campo magnetico che attira un’ancora; un meccanismo a cricchetto fa avanzare una camma di un passo. Per questo l’impulso deve durare poco: un pulsante bloccato lascia la bobina sempre alimentata e la surriscalda.',
    ],
    formulas: [
      { tex: 'E = P \\cdot t', meaning: 'Energia della bobina: consuma solo durante l’impulso', units: 'J o Wh' },
    ],
    examples: [
      {
        title: 'Corridoio con cinque punti',
        steps: ['Cinque pulsanti in parallelo, un filo comune e un ritorno verso la bobina.', 'Bobina in quadro o in scatola, contatto sulla fase della lampada.'],
        result: 'Due fili tra i pulsanti invece di due navette più tre invertitori.',
      },
    ],
    site: [
      'Relè che «ronza» o è caldo: pulsante incollato o bobina sotto tensione permanente. Stacca e prova i pulsanti uno alla volta.',
      'Luce che si accende e si spegne da sola: pulsante luminoso non compatibile (la corrente della spia fa vibrare la bobina) o disturbi su linee lunghe.',
      'Nel laboratorio dell’app trovi il relè passo-passo modulare da cablare.',
    ],
    mistakes: [
      'Collegare i pulsanti in serie: la bobina non riceve impulsi finché non si premono tutti.',
      'Usare interruttori al posto dei pulsanti.',
      'Alimentare la bobina a 230 V con un relè a 12 V.',
    ],
    tips: [
      'I relè passo-passo sono diffusi nei grandi edifici proprio perché ogni nuovo punto di comando costa solo un pulsante.',
      'Con una bobina a 12 V i pulsanti lavorano in bassissima tensione: più sicuri in ambienti umidi.',
    ],
    exercises: [
      { id: 'm2-l9-e1', type: 'mc', q: 'I pulsanti di un relè passo-passo si collegano…', options: ['in serie', 'in parallelo', 'a deviatore', 'tra fase e terra'], answer: 1, explain: 'Ognuno da solo deve poter dare l’impulso.' },
      { id: 'm2-l9-e2', type: 'tf', q: 'Il contatto del relè passo-passo resta chiuso anche senza alimentazione della bobina.', answer: true, explain: 'È bistabile.' },
      { id: 'm2-l9-e3', type: 'num', q: 'Bobina da 5 W premuta per 0,2 s: energia consumata?', answer: 1, unit: 'J', explain: '$5 \\cdot 0{,}2 = 1$ J.' },
    ],
    summary: [
      'Bistabile: cambia stato a ogni impulso.',
      'Pulsanti NA in parallelo, contatto sulla fase della lampada.',
      'Bobina a 230 V o a bassissima tensione.',
      'Ideale con molti punti di comando.',
    ],
    exam: [
      { id: 'm2-l9-q1', type: 'mc', q: 'Per aggiungere un punto di comando a un relè passo-passo si…', options: ['aggiunge un invertitore', 'aggiunge un pulsante in parallelo', 'cambia il relè', 'aggiunge un deviatore'], answer: 1, explain: 'Pulsante in parallelo agli altri.' },
      { id: 'm2-l9-q2', type: 'tf', q: 'Un pulsante incollato può surriscaldare la bobina.', answer: true, explain: 'La bobina è progettata per impulsi brevi.' },
      { id: 'm2-l9-q3', type: 'mc', q: 'Bistabile significa…', options: ['ha due bobine', 'mantiene lo stato senza alimentazione', 'funziona a due tensioni', 'ha due contatti'], answer: 1, explain: 'Due stati stabili.' },
      { id: 'm2-l9-q4', type: 'mc', q: 'I pulsanti del relè sono contatti…', options: ['normalmente aperti', 'normalmente chiusi', 'in scambio', 'temporizzati'], answer: 0, explain: 'NA: chiudono solo mentre sono premuti.' },
      { id: 'm2-l9-q5', type: 'tf', q: 'Collegando i pulsanti in serie ciascuno può accendere la luce.', answer: false, explain: 'In serie servirebbero tutti premuti insieme.' },
      { id: 'm2-l9-q6', type: 'mc', q: 'Luce che si accende da sola con pulsanti luminosi: causa probabile?', options: ['Lampada difettosa', 'Corrente delle spie sufficiente a muovere la bobina', 'Neutro interrotto', 'Differenziale guasto'], answer: 1, explain: 'Le spie in parallelo ai pulsanti fanno passare una piccola corrente.' },
      { id: 'm2-l9-q7', type: 'mc', q: 'Vantaggio di una bobina a 12 V?', options: ['Più potenza', 'Pulsanti in bassissima tensione, più sicuri', 'Nessun alimentatore', 'Meno fili di potenza'], answer: 1, explain: 'Il circuito dei pulsanti è a bassissima tensione.' },
    ],
  },
];
