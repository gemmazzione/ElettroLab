import type { Lesson } from './types';

/** Modulo 1, lezioni 15–18: rifasamento e sistemi trifase. */
export const LESSONS_7: Lesson[] = [
  {
    id: 'm1-l15',
    objectives: [
      'Spiegare perché un basso fattore di potenza è un problema per la rete e per l’impianto.',
      'Calcolare la potenza reattiva dei condensatori di rifasamento.',
      'Calcolare la capacità necessaria in monofase.',
    ],
    review: ['Triangolo delle potenze: $Q = P \\tan\\varphi$, $S = \\sqrt{P^2+Q^2}$.'],
    theory: [
      'I carichi induttivi (motori, trasformatori, alimentatori magnetici) assorbono potenza reattiva: la corrente è più grande di quella necessaria per la sola potenza attiva.',
      'Il **rifasamento** consiste nel fornire localmente la potenza reattiva con condensatori: i condensatori assorbono reattiva di segno opposto, così la rete fornisce meno corrente.',
      'Potenza reattiva da installare per passare da $\\cos\\varphi_1$ a $\\cos\\varphi_2$: $Q_c = P(\\tan\\varphi_1 - \\tan\\varphi_2)$.',
      'Capacità in monofase: $C = \\dfrac{Q_c}{2\\pi f V^2}$. In trifase con condensatori a triangolo: $C = \\dfrac{Q_c}{3 \\cdot 2\\pi f V^2}$ con V concatenata.',
      'Il rifasamento può essere **distribuito** (sul singolo carico), **per gruppi** o **centralizzato** con batterie automatiche a gradini. Il distributore addebita l’energia reattiva oltre soglie stabilite dall’autorità di regolazione: le soglie vanno verificate sulle condizioni vigenti.',
    ],
    physics: [
      'In un induttore la corrente è in ritardo sulla tensione, in un condensatore in anticipo: messi in parallelo, le due correnti reattive si compensano e resta solo la corrente attiva più quella non compensata.',
      'Un rifasamento eccessivo porta il fattore di potenza in anticipo (capacitivo) e può provocare sovratensioni a vuoto: per questo le batterie automatiche inseriscono i gradini in base al carico.',
    ],
    diagram: 'power',
    diagramCaption: 'Rifasare accorcia il cateto Q del triangolo: S diminuisce a parità di P.',
    formulas: [
      { tex: 'Q_c = P(\\tan\\varphi_1 - \\tan\\varphi_2)', meaning: 'Potenza reattiva di rifasamento', units: 'var' },
      { tex: 'C = \\dfrac{Q_c}{2\\pi f V^2}', meaning: 'Capacità in monofase', units: 'F' },
      { tex: 'I = \\dfrac{P}{V \\cos\\varphi}', meaning: 'Corrente prima e dopo il rifasamento', units: 'A' },
    ],
    examples: [
      {
        title: 'Officina da 100 kW',
        steps: ['cos φ1 = 0,8 → tan φ1 = 0,75; cos φ2 = 0,95 → tan φ2 ≈ 0,329.', '$Q_c = 100 \\cdot (0{,}75 - 0{,}329) \\approx 42{,}1$ kvar.'],
        result: 'Batteria da circa 42 kvar (si sceglie la taglia commerciale superiore).',
      },
      {
        title: 'Motore monofase',
        steps: ['P = 1,5 kW, cos φ da 0,8 a 0,95: $Q_c = 1500 \\cdot 0{,}421 \\approx 632$ var.', '$C = 632 / (314{,}16 \\cdot 230^2) \\approx 38$ µF.', 'Corrente da $1500/(230 \\cdot 0{,}8) = 8{,}15$ A a $1500/(230 \\cdot 0{,}95) = 6{,}86$ A.'],
        result: 'Condensatore da 38 µF; la corrente in linea scende del 16%.',
      },
    ],
    site: [
      'I condensatori restano carichi dopo il sezionamento: aspetta il tempo di scarica indicato e verifica l’assenza di tensione prima di toccarli.',
      'Una batteria di rifasamento che scalda o si gonfia va messa fuori servizio: le armoniche dei carichi elettronici possono sovraccaricarla.',
      'Il calcolatore «Rifasamento» e il simulatore omonimo dell’app mostrano gli stessi passaggi.',
    ],
    mistakes: [
      'Rifasare oltre 1 «per sicurezza».',
      'Usare la potenza apparente al posto di quella attiva nella formula.',
      'Dimenticare che in trifase la capacità dipende dal collegamento (stella o triangolo).',
    ],
    tips: [
      'Rifasare riduce la corrente e quindi le perdite $R I^2$ nei cavi: a volte libera abbastanza portata da evitare di rifare una linea.',
      'In molte lampade fluorescenti vecchie c’era un condensatore di rifasamento proprio per questo.',
    ],
    exercises: [
      { id: 'm1-l15-e1', type: 'num', q: '50 kW da cos φ 0,7 a 0,95: kvar di rifasamento?', answer: 34.58, unit: 'kvar', tol: 0.03, explain: 'tan φ1 ≈ 1,020; tan φ2 ≈ 0,329: $50 \\cdot 0{,}691 \\approx 34{,}6$ kvar.' },
      { id: 'm1-l15-e2', type: 'num', q: 'Capacità per 1 kvar a 230 V, 50 Hz?', answer: 60.2, unit: 'µF', explain: '$1000/(314{,}16 \\cdot 52\\,900) \\approx 60{,}2$ µF.' },
      { id: 'm1-l15-e3', type: 'tf', q: 'Rifasando, la potenza attiva del carico diminuisce.', answer: false, explain: 'P resta uguale; diminuiscono Q dalla rete, S e la corrente.' },
    ],
    summary: [
      'Rifasare = fornire la reattiva con condensatori vicini al carico.',
      '$Q_c = P(\\tan\\varphi_1 - \\tan\\varphi_2)$.',
      '$C = Q_c/(2\\pi f V^2)$ in monofase.',
      'Attenzione a scarica dei condensatori e armoniche.',
    ],
    exam: [
      { id: 'm1-l15-q1', type: 'num', q: '20 kW da cos φ 0,8 a 0,95: kvar?', answer: 8.43, unit: 'kvar', tol: 0.03, explain: '$20 \\cdot (0{,}75 - 0{,}329) \\approx 8{,}4$ kvar.' },
      { id: 'm1-l15-q2', type: 'mc', q: 'Il rifasamento riduce…', options: ['la potenza attiva', 'la corrente in linea', 'la tensione', 'la frequenza'], answer: 1, explain: 'Meno reattiva dalla rete, meno corrente.' },
      { id: 'm1-l15-q3', type: 'num', q: 'Carico 2,3 kW a 230 V con cos φ = 0,5: corrente?', answer: 20, unit: 'A', explain: '$2300/(230 \\cdot 0{,}5) = 20$ A.' },
      { id: 'm1-l15-q4', type: 'num', q: 'Stesso carico rifasato a cos φ = 1: corrente?', answer: 10, unit: 'A', explain: '$2300/230 = 10$ A: metà.' },
      { id: 'm1-l15-q5', type: 'tf', q: 'I condensatori possono restare carichi dopo che l’impianto è stato sezionato.', answer: true, explain: 'Serve attendere la scarica e verificare.' },
      { id: 'm1-l15-q6', type: 'mc', q: 'Rifasamento centralizzato automatico significa…', options: ['un condensatore per ogni motore', 'una batteria a gradini nel quadro generale', 'nessun condensatore', 'condensatori in serie alla linea'], answer: 1, explain: 'Inserisce i gradini in base al carico.' },
      { id: 'm1-l15-q7', type: 'num', q: 'tan φ con cos φ = 0,8?', answer: 0.75, unit: '', explain: 'sin φ = 0,6; tan φ = 0,6/0,8 = 0,75.' },
    ],
  },
  {
    id: 'm1-l16',
    objectives: [
      'Descrivere un sistema trifase: tre tensioni sfasate di 120°.',
      'Distinguere tensioni di fase e concatenate e il fattore √3.',
      'Capire il senso ciclico delle fasi e perché conta per i motori.',
    ],
    review: ['Sinusoide, valore efficace, sfasamento.'],
    theory: [
      'Un **sistema trifase** è formato da tre tensioni sinusoidali della stessa ampiezza e frequenza, sfasate di 120° (un terzo di periodo) l’una dall’altra. Sono generate da un alternatore con tre avvolgimenti disposti a 120°.',
      '**Tensione di fase** (o stellata) $V_f$: tra una fase e il neutro (230 V). **Tensione concatenata** $V_c$: tra due fasi (400 V). $V_c = \\sqrt{3}\\, V_f$.',
      'Il **senso ciclico** (L1-L2-L3 oppure L1-L3-L2) indica l’ordine in cui le tensioni raggiungono il massimo. Scambiando due fasi si inverte: un motore trifase gira al contrario.',
      'Vantaggi del trifase: a parità di potenza meno rame, potenza istantanea costante (motori senza vibrazioni di coppia), campo magnetico rotante per i motori asincroni.',
    ],
    physics: [
      'La somma istantanea di tre sinusoidi uguali sfasate di 120° è sempre zero: per questo, con carichi equilibrati, il neutro non porta corrente e il trasporto di energia è molto efficiente.',
      'Tre bobine a 120° alimentate in trifase creano un campo magnetico che ruota alla frequenza di rete: è il principio del motore asincrono (modulo 5).',
    ],
    diagram: 'sine',
    diagramCaption: 'Una sinusoide; nel trifase le tre fasi sono uguali ma spostate di un terzo di periodo.',
    formulas: [
      { tex: 'V_c = \\sqrt{3}\\, V_f', meaning: 'Concatenata e di fase', units: 'V' },
      { tex: 'v_1 + v_2 + v_3 = 0', meaning: 'Somma istantanea delle tensioni di fase', units: 'V' },
    ],
    examples: [
      {
        title: 'Tensioni di una rete a 230 V di fase',
        steps: ['$V_c = 1{,}732 \\cdot 230 \\approx 398$ V.', 'Si arrotonda al valore nominale 400 V.'],
        result: '230/400 V.',
      },
      {
        title: 'Motore che gira al contrario',
        steps: ['Dopo lo spostamento di una macchina il nastro gira al contrario.', 'Si scambiano due fasi qualsiasi all’ingresso del motore (a impianto sezionato).'],
        result: 'Il senso ciclico si inverte e il motore gira nel verso giusto.',
      },
    ],
    site: [
      'Prima di collegare un motore in una nuova presa trifase, verifica il senso ciclico con il sequenzimetro.',
      'Misura sempre tutte le combinazioni: L1-L2, L2-L3, L3-L1 (≈ 400 V) e ciascuna fase verso il neutro (≈ 230 V).',
    ],
    mistakes: [
      'Credere che tra due fasi ci siano 460 V (230 + 230).',
      'Invertire due fasi su una pompa senza verificare il verso.',
      'Confondere la tensione di fase con quella concatenata nei dati di targa.',
    ],
    tips: [
      'Il trifase moderno nasce alla fine dell’Ottocento con Tesla, Dolivo-Dobrovolsky e Galileo Ferraris, che studiò il campo magnetico rotante.',
      'Il valore √3 viene dal triangolo: due vettori di lunghezza 1 a 120° hanno una differenza lunga √3.',
    ],
    exercises: [
      { id: 'm1-l16-e1', type: 'num', q: 'Tensione di fase 127 V: concatenata?', answer: 220, unit: 'V', explain: '$1{,}732 \\cdot 127 \\approx 220$ V.' },
      { id: 'm1-l16-e2', type: 'num', q: 'Concatenata 690 V: tensione di fase?', answer: 398.4, unit: 'V', explain: '$690/1{,}732 \\approx 398$ V.' },
      { id: 'm1-l16-e3', type: 'num', q: 'Sfasamento tra due fasi in gradi?', answer: 120, unit: '°', explain: 'Un terzo di 360°.' },
    ],
    summary: [
      'Tre tensioni sfasate di 120°.',
      '$V_c = \\sqrt{3} V_f$: 230/400 V.',
      'Senso ciclico: scambiando due fasi si inverte la rotazione.',
      'Somma istantanea nulla.',
    ],
    exam: [
      { id: 'm1-l16-q1', type: 'num', q: 'Fase 230 V: concatenata?', answer: 398.4, unit: 'V', explain: '$230 \\cdot 1{,}732 \\approx 398$ V (nominale 400 V).' },
      { id: 'm1-l16-q2', type: 'tf', q: 'Scambiando due fasi un motore trifase inverte il senso di rotazione.', answer: true, explain: 'Si inverte il senso ciclico.' },
      { id: 'm1-l16-q3', type: 'mc', q: 'Tra due fasi della rete BT si misurano…', options: ['230 V', '400 V', '460 V', '115 V'], answer: 1, explain: '√3 · 230.' },
      { id: 'm1-l16-q4', type: 'mc', q: 'Lo strumento per verificare il senso ciclico è…', options: ['il sequenzimetro', 'il megaohmmetro', 'il luxmetro', 'la pinza di dispersione'], answer: 0, explain: 'Indica l’ordine delle fasi.' },
      { id: 'm1-l16-q5', type: 'tf', q: 'Con tre tensioni equilibrate la loro somma istantanea è zero.', answer: true, explain: 'Proprietà del sistema simmetrico.' },
      { id: 'm1-l16-q6', type: 'num', q: 'Frazione di periodo tra una fase e la successiva?', answer: 0.333, unit: '', explain: '1/3 di periodo.' },
      { id: 'm1-l16-q7', type: 'num', q: 'A 50 Hz, ritardo in millisecondi tra due fasi successive?', answer: 6.67, unit: 'ms', explain: '$20/3 \\approx 6{,}67$ ms.' },
    ],
  },
  {
    id: 'm1-l17',
    objectives: [
      'Collegare tre carichi a stella e a triangolo.',
      'Calcolare correnti e potenze nei due collegamenti.',
      'Leggere la targa 230/400 V di un motore.',
    ],
    review: ['$V_c = \\sqrt{3} V_f$; potenza trifase $P = \\sqrt{3} V_c I \\cos\\varphi$.'],
    theory: [
      '**Stella (Y)**: i tre carichi hanno un estremo in comune (centro stella, eventualmente collegato al neutro). Ogni carico è sotto la tensione di fase $V_c/\\sqrt{3}$; la corrente di linea è uguale a quella nel carico.',
      '**Triangolo (Δ)**: ogni carico è tra due fasi, sotto la tensione concatenata. La corrente di linea è $\\sqrt{3}$ volte quella nel carico.',
      'A parità di carichi, a triangolo la potenza è **3 volte** quella a stella: ogni carico ha √3 volte la tensione, quindi √3 volte la corrente e 3 volte la potenza.',
      'Un motore con targa **230/400 V** ha avvolgimenti da 230 V: sulla rete a 400 V si collega a **stella**; su una rete a 230 V concatenati (rara oggi) a triangolo. Un motore **400/690 V** sulla rete a 400 V si collega a **triangolo**.',
      'L’**avviamento stella-triangolo** parte a stella (corrente e coppia ridotte a un terzo) e poi passa a triangolo: si usa solo con motori che funzionano a triangolo alla tensione di rete.',
    ],
    physics: [
      'La potenza di un resistore va col quadrato della tensione: passare da 230 V a 400 V moltiplica la potenza per $(\\sqrt{3})^2 = 3$.',
    ],
    formulas: [
      { tex: 'Y:\\ V_{carico} = \\dfrac{V_c}{\\sqrt{3}},\\ I_L = I_{carico}', meaning: 'Collegamento a stella', units: 'V, A' },
      { tex: '\\Delta:\\ V_{carico} = V_c,\\ I_L = \\sqrt{3}\\, I_{carico}', meaning: 'Collegamento a triangolo', units: 'V, A' },
      { tex: 'P_\\Delta = 3\\, P_Y', meaning: 'Stessi carichi, potenza triplicata', units: 'W' },
    ],
    examples: [
      {
        title: 'Tre resistenze da 53 Ω',
        steps: ['Stella su 400 V: ogni resistenza a 230 V, $I = 230/53 \\approx 4{,}34$ A; $P = 3 \\cdot 230 \\cdot 4{,}34 \\approx 3$ kW.', 'Triangolo: ogni resistenza a 400 V, $I = 400/53 \\approx 7{,}55$ A; $P = 3 \\cdot 400 \\cdot 7{,}55 \\approx 9$ kW.', 'Corrente di linea a triangolo: $\\sqrt{3} \\cdot 7{,}55 \\approx 13{,}1$ A.'],
        result: 'Stessi resistori: 3 kW a stella, 9 kW a triangolo.',
      },
    ],
    site: [
      'Nella morsettiera del motore, a stella le tre piastrine uniscono i terminali W2-U2-V2; a triangolo collegano U1-W2, V1-U2, W1-V2.',
      'Un motore 230/400 V collegato per errore a triangolo sulla rete a 400 V assorbe correnti eccessive e brucia.',
    ],
    mistakes: [
      'Collegare a triangolo un motore 230/400 V su rete 400 V.',
      'Usare lo stella-triangolo su un motore che a regime funziona a stella.',
      'Dimenticare √3 nella corrente di linea del triangolo.',
    ],
    tips: [
      'Regola rapida per la targa: la tensione più bassa è quella dell’avvolgimento, quindi del triangolo.',
      'Le stufe trifase hanno spesso le resistenze a stella con neutro, o a triangolo senza neutro: guardare lo schema prima di collegare.',
    ],
    exercises: [
      { id: 'm1-l17-e1', type: 'num', q: 'Stella su 400 V, ogni carico 46 Ω resistivo: corrente di linea?', answer: 5.02, unit: 'A', explain: '$230{,}9/46 \\approx 5{,}0$ A.' },
      { id: 'm1-l17-e2', type: 'num', q: 'Triangolo, corrente in ogni carico 10 A: corrente di linea?', answer: 17.32, unit: 'A', explain: '$\\sqrt{3} \\cdot 10 \\approx 17{,}3$ A.' },
      { id: 'm1-l17-e3', type: 'mc', q: 'Motore 400/690 V su rete 400 V: collegamento?', options: ['Stella', 'Triangolo', 'Indifferente', 'Non si può'], answer: 1, explain: 'Avvolgimenti da 400 V: triangolo.' },
    ],
    summary: [
      'Stella: tensione di fase sul carico, $I_L = I$.',
      'Triangolo: tensione concatenata sul carico, $I_L = \\sqrt{3} I$.',
      'Stessi carichi: triangolo = 3 × stella.',
      'Targa 230/400 V → stella su rete 400 V.',
    ],
    exam: [
      { id: 'm1-l17-q1', type: 'mc', q: 'Motore 230/400 V su rete a 400 V: collegamento?', options: ['Stella', 'Triangolo', 'Serie', 'Parallelo'], answer: 0, explain: 'Avvolgimenti da 230 V.' },
      { id: 'm1-l17-q2', type: 'num', q: 'Tre resistori: 2 kW a stella. Potenza a triangolo sulla stessa rete?', answer: 6, unit: 'kW', explain: 'Triplica.' },
      { id: 'm1-l17-q3', type: 'tf', q: 'A stella la corrente di linea è uguale a quella nel carico.', answer: true, explain: 'Ogni linea alimenta un solo carico.' },
      { id: 'm1-l17-q4', type: 'num', q: 'Triangolo su 400 V, carico da 40 Ω: corrente nel carico?', answer: 10, unit: 'A', explain: '$400/40 = 10$ A.' },
      { id: 'm1-l17-q5', type: 'num', q: 'Stesso caso: corrente di linea?', answer: 17.32, unit: 'A', explain: '$\\sqrt{3} \\cdot 10$.' },
      { id: 'm1-l17-q6', type: 'mc', q: 'L’avviamento stella-triangolo riduce la corrente di spunto a circa…', options: ['metà', 'un terzo', 'un decimo', 'non la riduce'], answer: 1, explain: 'A stella tensione /√3 e corrente di linea /3.' },
      { id: 'm1-l17-q7', type: 'tf', q: 'Lo stella-triangolo si usa con motori che a regime funzionano a stella.', answer: false, explain: 'Solo con motori che a regime vanno a triangolo.' },
    ],
  },
  {
    id: 'm1-l18',
    objectives: [
      'Calcolare la corrente nel neutro con carichi squilibrati.',
      'Capire perché le armoniche di terzo ordine si sommano nel neutro.',
      'Prevedere gli effetti del neutro interrotto.',
    ],
    review: ['Stella con neutro; somma vettoriale di correnti sfasate di 120°.'],
    theory: [
      'Con carichi monofase diversi sulle tre fasi, il neutro porta la **somma vettoriale** delle correnti. Con carichi resistivi: $I_N = \\sqrt{I_1^2 + I_2^2 + I_3^2 - I_1 I_2 - I_2 I_3 - I_3 I_1}$.',
      'Casi tipici: tre correnti uguali → $I_N = 0$; due fasi uguali e la terza scarica → $I_N$ pari alla corrente di una fase; una sola fase caricata → $I_N$ uguale a quella fase.',
      'I carichi non lineari (alimentatori elettronici, LED, computer) generano **armoniche**. Le armoniche multiple di 3 (150 Hz, 450 Hz…) sono in fase tra le tre fasi e nel neutro si **sommano**: il neutro può portare più corrente delle fasi.',
      'Se il **neutro si interrompe**, il centro stella dei carichi si sposta: i carichi monofase si trovano in serie tra due fasi e la tensione si ripartisce in proporzione alle impedenze. Il carico più piccolo (resistenza più alta) riceve la tensione più alta.',
    ],
    physics: [
      'Le tre correnti fondamentali sono sfasate di 120° e in parte si annullano; le terze armoniche, essendo spostate di 3 × 120° = 360°, sono tutte in fase e non si annullano.',
    ],
    formulas: [
      { tex: 'I_N = \\sqrt{I_1^2+I_2^2+I_3^2-I_1I_2-I_2I_3-I_3I_1}', meaning: 'Corrente di neutro con carichi resistivi', units: 'A' },
      { tex: 'V_2 = V_c \\dfrac{R_2}{R_1 + R_2}', meaning: 'Neutro interrotto, due carichi tra due fasi (partitore)', units: 'V' },
    ],
    examples: [
      {
        title: 'Carichi 10, 6 e 4 A',
        steps: ['$I_N = \\sqrt{100 + 36 + 16 - 60 - 24 - 40} = \\sqrt{28} \\approx 5{,}3$ A.'],
        result: 'Il neutro porta 5,3 A, meno della fase più carica.',
      },
      {
        title: 'Neutro interrotto: forno e lampada',
        steps: ['Forno da 2,3 kW su L1 ($R_1 = 23$ Ω), lampade da 575 W su L2 ($R_2 = 92$ Ω).', 'In serie tra L1 e L2: $I = 400/115 \\approx 3{,}5$ A.', 'Sulle lampade: $92 \\cdot 3{,}48 \\approx 320$ V; sul forno: 80 V.'],
        result: 'Le lampade ricevono 320 V e si guastano: il neutro interrotto è pericoloso per le apparecchiature.',
      },
    ],
    site: [
      'In un edificio con molti uffici, misura la corrente nel neutro con la pinza: se è vicina o superiore a quella delle fasi, ci sono forti armoniche.',
      'Lamentele del tipo «alcune lampade bruciano, altre sono deboli» in un quadro trifase: controlla subito la continuità del neutro.',
      'Il simulatore trifase dell’app ha l’opzione «neutro interrotto»: prova a cambiare i carichi.',
    ],
    mistakes: [
      'Sommare aritmeticamente le correnti di fase per trovare quella del neutro.',
      'Ridurre la sezione del neutro in impianti con molti carichi elettronici.',
      'Proteggere o sezionare il neutro da solo in un sistema trifase senza le fasi.',
    ],
    tips: [
      'Il neutro «leggero» era una scelta economica dei tempi in cui i carichi erano quasi solo resistivi e motori: con l’elettronica oggi va riconsiderato.',
      'Una lampada che con il neutro interrotto riceve 320 V dissipa quasi il doppio della potenza nominale per pochi istanti, poi si guasta.',
    ],
    exercises: [
      { id: 'm1-l18-e1', type: 'num', q: 'Correnti 10, 10, 0 A (resistive): corrente nel neutro?', answer: 10, unit: 'A', explain: '$\\sqrt{100+100-100} = 10$ A.' },
      { id: 'm1-l18-e2', type: 'num', q: 'Correnti 12, 8, 8 A: corrente nel neutro?', answer: 4, unit: 'A', explain: '$\\sqrt{144+64+64-96-64-96} = \\sqrt{16} = 4$ A.' },
      { id: 'm1-l18-e3', type: 'num', q: 'Neutro interrotto: 30 Ω su L1 e 70 Ω su L2, tra le fasi 400 V. Tensione sul carico da 70 Ω?', answer: 280, unit: 'V', explain: '$400 \\cdot 70/100 = 280$ V.' },
    ],
    summary: [
      'Neutro = somma vettoriale; formula con i prodotti incrociati.',
      'Carichi uguali: neutro scarico.',
      'Terze armoniche si sommano nel neutro.',
      'Neutro interrotto: partitore tra fasi, sovratensione sul carico più piccolo.',
    ],
    exam: [
      { id: 'm1-l18-q1', type: 'num', q: 'Correnti 16, 16, 16 A: corrente nel neutro?', answer: 0, unit: 'A', explain: 'Sistema equilibrato.' },
      { id: 'm1-l18-q2', type: 'num', q: 'Una sola fase con 9 A, le altre a zero: neutro?', answer: 9, unit: 'A', explain: 'Torna tutta sul neutro.' },
      { id: 'm1-l18-q3', type: 'mc', q: 'Le armoniche che si sommano nel neutro sono…', options: ['la 2ª', 'le multiple di 3', 'la 5ª', 'la 7ª'], answer: 1, explain: 'Triple: in fase tra le tre fasi.' },
      { id: 'm1-l18-q4', type: 'tf', q: 'Con molti carichi elettronici il neutro può portare più corrente delle fasi.', answer: true, explain: 'Per le terze armoniche.' },
      { id: 'm1-l18-q5', type: 'num', q: 'Neutro interrotto: 20 Ω su L1, 60 Ω su L2, 400 V. Tensione sul carico da 20 Ω?', answer: 100, unit: 'V', explain: '$400 \\cdot 20/80 = 100$ V.' },
      { id: 'm1-l18-q6', type: 'mc', q: 'Con il neutro interrotto, quale carico riceve più tensione?', options: ['Quello di potenza maggiore', 'Quello di potenza minore (resistenza maggiore)', 'Tutti 230 V', 'Nessuno'], answer: 1, explain: 'Partitore: tensione proporzionale alla resistenza.' },
      { id: 'm1-l18-q7', type: 'num', q: 'Correnti 10, 6, 4 A: neutro?', answer: 5.29, unit: 'A', explain: '$\\sqrt{28} \\approx 5{,}29$ A.' },
    ],
  },
];
