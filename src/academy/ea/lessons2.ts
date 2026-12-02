import type { Lesson } from './types';

/** Modulo 1, lezioni 8–14. */
export const LESSONS_2: Lesson[] = [
  {
    id: 'm1-l8',
    objectives: [
      'Applicare la legge dei nodi (prima legge di Kirchhoff).',
      'Applicare la legge delle maglie (seconda legge di Kirchhoff).',
      'Collegare la legge dei nodi al principio del differenziale.',
    ],
    review: ['Serie e parallelo: nella serie le tensioni si sommano, nel parallelo le correnti.'],
    theory: [
      'Le leggi di Kirchhoff permettono di risolvere qualsiasi rete, anche quando non è riducibile a serie e parallelo.',
      '**Legge dei nodi**: in ogni nodo la somma delle correnti entranti è uguale alla somma delle uscenti: $\\sum I_{entranti} = \\sum I_{uscenti}$, ovvero $\\sum I = 0$ prendendo con segno opposto entranti e uscenti.',
      '**Legge delle maglie**: lungo un qualsiasi percorso chiuso la somma algebrica delle tensioni è nulla: $\\sum V = 0$. Le forze elettromotrici dei generatori sono compensate dalle cadute sulle resistenze.',
      'Per applicarle: si sceglie un verso per ogni corrente (se il risultato è negativo, il verso reale è opposto), si scrivono le equazioni dei nodi indipendenti e delle maglie indipendenti, si risolve il sistema.',
    ],
    physics: [
      'La legge dei nodi esprime la **conservazione della carica**: la carica non si crea né si accumula in un nodo, quindi quanta ne entra tanta ne esce.',
      'La legge delle maglie esprime la **conservazione dell\'energia**: una carica che percorre un giro completo e torna al punto di partenza ritrova lo stesso potenziale; il lavoro ricevuto dai generatori è ceduto alle resistenze.',
    ],
    diagram: 'kirchhoff',
    diagramCaption: 'Un nodo: la corrente entrante si divide nei rami; la somma delle uscenti è uguale all\'entrante.',
    formulas: [
      { tex: '\\sum_{nodo} I_k = 0', meaning: 'Legge dei nodi', units: 'A (entranti positive, uscenti negative)' },
      { tex: '\\sum_{maglia} V_k = 0', meaning: 'Legge delle maglie', units: 'V (con segno secondo il verso di percorrenza)' },
    ],
    examples: [
      {
        title: 'Legge dei nodi',
        steps: ['In un nodo entrano 5 A; da un ramo escono 2 A.', '$5 = 2 + I_2 \\Rightarrow I_2 = 3$ A.'],
        result: 'Nel secondo ramo escono 3 A.',
      },
      {
        title: 'Legge delle maglie',
        steps: ['Generatore da 12 V con 2 Ω e 4 Ω in serie.', '$12 - 2I - 4I = 0 \\Rightarrow I = 2$ A.'],
        result: 'Corrente 2 A, come con la resistenza equivalente.',
      },
    ],
    site: [
      'Il **differenziale** applica la legge dei nodi: in un circuito sano la corrente che entra sulla fase esce tutta sul neutro. Se una parte trova un\'altra strada (verso terra), la somma non è più zero e il differenziale lo rileva.',
      'Con la pinza amperometrica attorno a fase e neutro insieme si legge la somma delle correnti: in un circuito sano è quasi zero, una lettura di qualche mA indica una dispersione.',
    ],
    mistakes: [
      'Scegliere un verso per la corrente e poi cambiarlo a metà delle equazioni.',
      'Scartare un risultato negativo invece di interpretarlo come verso opposto.',
      'Scrivere più equazioni dei nodi di quelle indipendenti (con n nodi bastano n − 1).',
    ],
    tips: [
      'Gustav Kirchhoff formulò le sue leggi nel 1845, da studente.',
      'Perché il differenziale scatta e il magnetotermico no con una dispersione di 50 mA? Il magnetotermico vede la corrente di fase (normale), il differenziale vede la differenza tra fase e neutro (50 mA).',
    ],
    exercises: [
      { id: 'm1-l8-e1', type: 'num', q: 'In un nodo entrano 4 A e 6 A; esce un solo ramo. Corrente uscente?', answer: 10, unit: 'A', explain: '$4 + 6 = 10$ A.' },
      { id: 'm1-l8-e2', type: 'num', q: 'Maglia con generatore da 24 V e tre resistori da 2, 4 e 6 Ω. Corrente?', answer: 2, unit: 'A', explain: '$24 = 12 I \\Rightarrow I = 2$ A.' },
      { id: 'm1-l8-e3', type: 'num', q: 'Fase 7,25 A, neutro 7,20 A. Quale corrente si disperde altrove (in mA)?', answer: 50, unit: 'mA', explain: '$7{,}25 - 7{,}20 = 0{,}05$ A = 50 mA.' },
    ],
    summary: [
      'Nodi: $\\sum I = 0$ (conservazione della carica).',
      'Maglie: $\\sum V = 0$ (conservazione dell\'energia).',
      'Corrente negativa = verso opposto a quello scelto.',
      'Il differenziale confronta fase e neutro: è la legge dei nodi.',
    ],
    exam: [
      { id: 'm1-l8-q1', type: 'num', q: 'In un nodo entrano 8 A; due rami escono, uno con 3 A. Corrente nell\'altro?', answer: 5, unit: 'A', explain: '$8 - 3 = 5$ A.' },
      { id: 'm1-l8-q2', type: 'mc', q: 'La legge dei nodi esprime la conservazione…', options: ['dell\'energia', 'della carica', 'della potenza', 'della resistenza'], answer: 1, explain: 'La carica non si accumula nel nodo.' },
      { id: 'm1-l8-q3', type: 'mc', q: 'La legge delle maglie esprime la conservazione…', options: ['dell\'energia', 'della carica', 'della corrente', 'della massa'], answer: 0, explain: 'In un giro chiuso il potenziale torna al valore iniziale.' },
      { id: 'm1-l8-q4', type: 'num', q: 'Generatore da 9 V con 1 Ω e 2 Ω in serie: tensione sul resistore da 2 Ω?', answer: 6, unit: 'V', explain: '$I = 3$ A; $V = 2 \\cdot 3 = 6$ V.' },
      { id: 'm1-l8-q5', type: 'tf', q: 'Una corrente che risulta negativa nei calcoli indica un errore.', answer: false, explain: 'Indica solo che il verso reale è opposto a quello scelto.' },
      { id: 'm1-l8-q6', type: 'tf', q: 'In un circuito monofase sano la corrente sulla fase è uguale a quella sul neutro.', answer: true, explain: 'Per la legge dei nodi, senza dispersioni la corrente torna tutta sul neutro.' },
      { id: 'm1-l8-q7', type: 'num', q: 'Fase 10,000 A, neutro 9,970 A. Corrente dispersa?', answer: 30, unit: 'mA', explain: '$0{,}030$ A = 30 mA: è la IΔn di un differenziale da 30 mA, che a questa corrente deve intervenire.' },
    ],
  },
  {
    id: 'm1-l9',
    objectives: [
      'Descrivere un generatore reale con forza elettromotrice e resistenza interna.',
      'Calcolare la tensione ai morsetti sotto carico e la corrente di cortocircuito.',
      'Capire da cosa dipende la corrente di cortocircuito di una rete.',
    ],
    review: ['Legge delle maglie e partitore di tensione.'],
    theory: [
      'Un generatore ideale mantiene la stessa tensione qualunque sia la corrente. Un generatore **reale** si rappresenta con una **forza elettromotrice** E in serie a una **resistenza interna** $R_i$.',
      'Sotto carico la tensione ai morsetti cala: $V = E - R_i I$. A vuoto (I = 0) si misura E; con un carico la differenza è la caduta interna.',
      'Cortocircuitando i morsetti la corrente è limitata solo dalla resistenza interna: $I_{cc} = E / R_i$. Più è piccola $R_i$, più è grande la corrente di cortocircuito.',
      'Il trasferimento della massima potenza al carico avviene quando la resistenza del carico è uguale a quella interna ($R_L = R_i$), ma con rendimento del 50%: per questo gli impianti di potenza lavorano lontano da questa condizione.',
      'La rete elettrica vista da una presa si comporta come un generatore reale: la sua «resistenza interna» è l\'impedenza di trasformatore e linee a monte. Da questa impedenza dipende la corrente di cortocircuito presunta.',
    ],
    physics: [
      'Dentro una batteria la corrente attraversa elettrolita ed elettrodi, che hanno una loro resistenza; nel trasformatore di cabina gli avvolgimenti e il flusso disperso: in entrambi i casi parte della tensione si perde all\'interno.',
    ],
    diagram: 'real-source',
    diagramCaption: 'Generatore reale: forza elettromotrice E con resistenza interna Ri in serie al carico RL.',
    formulas: [
      { tex: 'V = E - R_i \\cdot I', meaning: 'Tensione ai morsetti', units: 'V' },
      { tex: 'I = \\dfrac{E}{R_i + R_L}', meaning: 'Corrente con carico RL', units: 'A' },
      { tex: 'I_{cc} = \\dfrac{E}{R_i}', meaning: 'Corrente di cortocircuito', units: 'A' },
    ],
    examples: [
      {
        title: 'Generatore sotto carico',
        steps: ['E = 12 V, $R_i$ = 0,5 Ω, $R_L$ = 5,5 Ω.', '$I = 12/6 = 2$ A; $V = 12 - 0{,}5 \\cdot 2 = 11$ V.', '$I_{cc} = 12/0{,}5 = 24$ A.'],
        result: 'Ai morsetti 11 V con 2 A; in cortocircuito 24 A.',
      },
      {
        title: 'Batteria d\'auto all\'avviamento',
        steps: ['E = 12,6 V, $R_i$ = 0,02 Ω, il motorino assorbe 200 A.', '$V = 12{,}6 - 0{,}02 \\cdot 200 = 8{,}6$ V.'],
        result: 'Durante l\'avviamento la tensione scende a circa 8,6 V: per questo le luci calano.',
      },
    ],
    site: [
      'La corrente di cortocircuito al quadro dipende dall\'impedenza a monte (trasformatore, linee), non dalla potenza del contratto: il limitatore del contatore non riduce l\'Icc.',
      'Un calo forte di tensione all\'avvio di un motore indica un\'impedenza di rete o di linea elevata: è un generatore reale «debole».',
    ],
    mistakes: [
      'Confondere la tensione a vuoto con quella sotto carico.',
      'Pensare che la corrente di cortocircuito dipenda dalla potenza impegnata del contratto.',
      'Progettare per il massimo trasferimento di potenza in un impianto di distribuzione (rendimento 50%).',
    ],
    tips: [
      'Perché la corrente di cortocircuito non dipende dalla potenza contrattuale? Perché la limitano le impedenze di trasformatore e cavi; il contratto agisce solo sul limitatore, che è lento rispetto a un cortocircuito.',
      'Si può stimare $R_i$ misurando la tensione a vuoto e sotto un carico noto: $R_i = (E - V)/I$.',
    ],
    exercises: [
      { id: 'm1-l9-e1', type: 'num', q: 'E = 24 V, Ri = 0,2 Ω: corrente di cortocircuito?', answer: 120, unit: 'A', explain: '$24/0{,}2 = 120$ A.' },
      { id: 'm1-l9-e2', type: 'num', q: 'A vuoto 12,7 V, con 10 A ai morsetti 12,2 V. Resistenza interna?', answer: 0.05, unit: 'Ω', explain: '$(12{,}7 - 12{,}2)/10 = 0{,}05$ Ω.' },
      { id: 'm1-l9-e3', type: 'num', q: 'E = 230 V, Ri = 0,3 Ω, carico 22,7 Ω: tensione sul carico?', answer: 227, unit: 'V', explain: '$I = 230/23 = 10$ A; $V = 230 - 3 = 227$ V.' },
    ],
    summary: [
      'Generatore reale = E in serie a $R_i$.',
      '$V = E - R_i I$; $I_{cc} = E/R_i$.',
      'L\'Icc della rete dipende dalle impedenze a monte.',
      'Massima potenza con $R_L = R_i$, ma rendimento del 50%.',
    ],
    exam: [
      { id: 'm1-l9-q1', type: 'num', q: 'E = 12 V, Ri = 0,1 Ω: corrente di cortocircuito?', answer: 120, unit: 'A', explain: '$12/0{,}1 = 120$ A.' },
      { id: 'm1-l9-q2', type: 'num', q: 'E = 12 V, Ri = 1 Ω, RL = 5 Ω: tensione ai morsetti?', answer: 10, unit: 'V', explain: '$I = 2$ A; $V = 12 - 2 = 10$ V.' },
      { id: 'm1-l9-q3', type: 'tf', q: 'La corrente di cortocircuito presunta in una presa dipende dalla potenza impegnata del contratto.', answer: false, explain: 'Dipende dall\'impedenza della rete e dei cavi a monte.' },
      { id: 'm1-l9-q4', type: 'mc', q: 'Il massimo trasferimento di potenza al carico avviene quando…', options: ['RL = 0', 'RL = Ri', 'RL = 2Ri', 'RL è molto grande'], answer: 1, explain: 'Con RL = Ri la potenza sul carico è massima (rendimento 50%).' },
      { id: 'm1-l9-q5', type: 'num', q: 'A vuoto 48 V, con 20 A si misurano 46 V. Resistenza interna?', answer: 0.1, unit: 'Ω', explain: '$(48 - 46)/20 = 0{,}1$ Ω.' },
      { id: 'm1-l9-q6', type: 'mc', q: 'Perché le luci calano quando si avvia un grosso motore?', options: ['Perché il motore produce tensione', 'Per la caduta sulla resistenza interna della rete e dei cavi a monte', 'Perché la frequenza cambia', 'Perché il neutro si interrompe'], answer: 1, explain: 'La corrente di spunto provoca una caduta sulle impedenze a monte.' },
      { id: 'm1-l9-q7', type: 'num', q: 'E = 9 V, Ri = 1,5 Ω, RL = 1,5 Ω: potenza sul carico?', answer: 13.5, unit: 'W', explain: '$I = 3$ A; $P = 1{,}5 \\cdot 9 = 13{,}5$ W.' },
    ],
  },
  {
    id: 'm1-l10',
    objectives: [
      'Descrivere una grandezza sinusoidale: ampiezza, frequenza, periodo, pulsazione.',
      'Capire il significato del valore efficace.',
      'Calcolare valore di picco e periodo della rete a 50 Hz.',
    ],
    review: ['Effetto Joule $P = RI^2$: il valore efficace si definisce proprio a partire dal riscaldamento.'],
    theory: [
      'Nella **corrente alternata** tensione e corrente cambiano verso periodicamente. Nella rete la forma è (idealmente) sinusoidale: $v(t) = V_{max} \\sin(\\omega t)$.',
      'Il **periodo** T è la durata di un ciclo; la **frequenza** $f = 1/T$ è il numero di cicli al secondo, in hertz (Hz). In Europa la rete è a 50 Hz: T = 20 ms. La **pulsazione** è $\\omega = 2\\pi f$, in rad/s (314 rad/s a 50 Hz).',
      'Il **valore efficace** (RMS) è il valore della tensione continua che produrrebbe lo stesso riscaldamento in una resistenza. Per una sinusoide $V_{eff} = V_{max}/\\sqrt{2}$. I «230 V» della rete sono il valore efficace: il picco è circa 325 V.',
      'Strumenti e targhe indicano valori efficaci se non specificato. Con forme d\'onda distorte (alimentatori elettronici, inverter) solo gli strumenti «true RMS» misurano correttamente il valore efficace.',
    ],
    physics: [
      'Gli alternatori producono una tensione sinusoidale perché le spire ruotano in un campo magnetico: il flusso concatenato varia come un seno dell\'angolo di rotazione.',
      'L\'alternata si è imposta perché con i trasformatori si può alzare la tensione per trasportare l\'energia con poca corrente (e poche perdite $RI^2$) e abbassarla vicino agli utilizzatori.',
    ],
    diagram: 'sine',
    diagramCaption: 'Tensione di rete: picco ≈ 325 V, valore efficace 230 V, periodo 20 ms.',
    formulas: [
      { tex: 'v(t) = V_{max}\\,\\sin(\\omega t)', meaning: 'Tensione sinusoidale', units: 'v in V, t in s' },
      { tex: 'f = \\dfrac{1}{T}, \\quad \\omega = 2\\pi f', meaning: 'Frequenza e pulsazione', units: 'f in Hz, T in s, ω in rad/s' },
      { tex: 'V_{eff} = \\dfrac{V_{max}}{\\sqrt{2}}', meaning: 'Valore efficace di una sinusoide', units: 'V' },
    ],
    examples: [
      {
        title: 'Picco della tensione di rete',
        steps: ['$V_{eff} = 230$ V.', '$V_{max} = 230 \\cdot \\sqrt{2} = 325{,}3$ V.', 'Tra picco positivo e negativo: 650,5 V.'],
        result: 'Il picco è circa 325 V: l\'isolamento deve reggere questo valore, non 230.',
      },
      {
        title: 'Periodo e pulsazione',
        steps: ['f = 50 Hz.', '$T = 1/50 = 0{,}02$ s = 20 ms; $\\omega = 2\\pi \\cdot 50 = 314{,}2$ rad/s.'],
        result: 'Un ciclo dura 20 ms; la tensione passa per lo zero ogni 10 ms.',
      },
    ],
    site: [
      'Per misurare correnti di apparecchi elettronici, LED, inverter usare multimetri e pinze true RMS: gli strumenti a valore medio sbagliano anche di decine di punti percentuali.',
      'I tempi di intervento delle protezioni si confrontano con il periodo: un magnetotermico che apre in 10 ms interviene in mezzo ciclo.',
    ],
    mistakes: [
      'Confondere valore di picco e valore efficace.',
      'Usare $V_{max}/\\sqrt{2}$ per forme d\'onda non sinusoidali.',
      'Credere che in alternata la tensione «sia sempre 230 V».',
    ],
    tips: [
      'Perché un trasformatore può ronzare? Il campo magnetico alterno fa vibrare i lamierini (magnetostrizione) due volte per ciclo: il ronzio fondamentale è a 100 Hz.',
      'In Nord America la rete è a 60 Hz: per questo alcuni motori o orologi sincroni importati girano a velocità diverse.',
    ],
    exercises: [
      { id: 'm1-l10-e1', type: 'num', q: 'Tensione efficace di una sinusoide con picco di 170 V?', answer: 120.2, unit: 'V', explain: '$170/\\sqrt{2} = 120{,}2$ V.' },
      { id: 'm1-l10-e2', type: 'num', q: 'Periodo di una tensione a 60 Hz?', answer: 0.01667, unit: 's', explain: '$1/60 = 16{,}7$ ms.' },
      { id: 'm1-l10-e3', type: 'num', q: 'Picco della tensione concatenata a 400 V efficaci?', answer: 565.7, unit: 'V', explain: '$400 \\cdot \\sqrt{2} = 565{,}7$ V.' },
    ],
    summary: [
      'Sinusoide: ampiezza, frequenza (50 Hz), periodo (20 ms), pulsazione (314 rad/s).',
      'Valore efficace: stesso riscaldamento della continua; per la sinusoide $V_{max}/\\sqrt{2}$.',
      '230 V efficaci = circa 325 V di picco.',
      'Forme distorte: servono strumenti true RMS.',
    ],
    exam: [
      { id: 'm1-l10-q1', type: 'num', q: 'Valore di picco di una tensione sinusoidale da 230 V efficaci?', answer: 325.3, unit: 'V', explain: '$230 \\cdot \\sqrt{2} = 325{,}3$ V.' },
      { id: 'm1-l10-q2', type: 'num', q: 'Periodo della rete a 50 Hz?', answer: 0.02, unit: 's', explain: '$T = 1/50 = 20$ ms.' },
      { id: 'm1-l10-q3', type: 'mc', q: 'Il valore efficace di una corrente alternata è…', options: ['il valore massimo', 'la media aritmetica', 'il valore continuo che produce lo stesso riscaldamento', 'il valore minimo'], answer: 2, explain: 'È definito dall\'equivalenza termica (effetto Joule).' },
      { id: 'm1-l10-q4', type: 'tf', q: 'Per una corrente fortemente distorta un multimetro non true RMS può dare letture sbagliate.', answer: true, explain: 'Gli strumenti a valore medio sono tarati per la sinusoide.' },
      { id: 'm1-l10-q5', type: 'num', q: 'Pulsazione a 50 Hz?', answer: 314.16, unit: 'rad/s', explain: '$2\\pi \\cdot 50 = 314{,}2$ rad/s.' },
      { id: 'm1-l10-q6', type: 'mc', q: 'Perché si usa la corrente alternata per la distribuzione?', options: ['Perché è meno pericolosa', 'Perché con i trasformatori si cambia facilmente tensione', 'Perché non scalda i cavi', 'Perché non ha frequenza'], answer: 1, explain: 'Alta tensione per il trasporto (meno corrente, meno perdite), bassa vicino agli utenti.' },
      { id: 'm1-l10-q7', type: 'num', q: 'Ogni quanti millisecondi la tensione a 50 Hz passa per lo zero?', answer: 10, unit: 'ms', explain: 'Due passaggi per periodo: $20/2 = 10$ ms.' },
    ],
  },
  {
    id: 'm1-l11',
    objectives: [
      'Capire che cos\'è l\'induttanza e come immagazzina energia.',
      'Calcolare la reattanza induttiva $X_L = 2\\pi f L$.',
      'Sapere che in un induttore ideale la corrente è in ritardo di 90° sulla tensione.',
    ],
    review: ['Corrente alternata: frequenza, pulsazione $\\omega = 2\\pi f$, valore efficace.'],
    theory: [
      'Una corrente che percorre una bobina crea un campo magnetico; il flusso concatenato è proporzionale alla corrente: $\\Phi = L \\cdot I$. La costante L è l\'**induttanza**, in henry (H).',
      'Quando la corrente varia, varia il flusso e nella bobina nasce una tensione che si oppone alla variazione (legge di Lenz): $v = L \\dfrac{di}{dt}$. L\'induttanza «frena» le variazioni di corrente.',
      'L\'energia immagazzinata nel campo magnetico vale $W = \\tfrac{1}{2} L I^2$.',
      'In alternata l\'opposizione della bobina è la **reattanza induttiva** $X_L = \\omega L = 2\\pi f L$, in ohm. Cresce con la frequenza: in continua (f = 0) una bobina ideale è un cortocircuito.',
      'In un induttore ideale la corrente è **in ritardo di 90°** rispetto alla tensione: la tensione è massima quando la corrente varia più rapidamente, cioè quando passa per lo zero.',
    ],
    physics: [
      'L\'energia nel campo magnetico non si può annullare istantaneamente: aprendo un circuito induttivo la corrente tende a continuare e la tensione ai capi del contatto sale fino a innescare un arco.',
      'Un induttore ideale non dissipa energia: in un quarto di periodo la assorbe dalla rete, nel successivo la restituisce. È l\'origine della potenza reattiva.',
    ],
    diagram: 'inductor',
    diagramCaption: 'Induttore ideale: la corrente (tratteggiata) è in ritardo di 90° sulla tensione.',
    formulas: [
      { tex: 'v = L \\dfrac{di}{dt}', meaning: 'Tensione ai capi di un induttore', units: 'L in H' },
      { tex: 'X_L = 2\\pi f L', meaning: 'Reattanza induttiva', units: 'X_L in Ω, f in Hz, L in H' },
      { tex: 'W = \\tfrac{1}{2} L I^2', meaning: 'Energia nel campo magnetico', units: 'W in J' },
    ],
    examples: [
      {
        title: 'Corrente in una bobina',
        steps: ['L = 0,1 H a 50 Hz: $X_L = 2\\pi \\cdot 50 \\cdot 0{,}1 = 31{,}4$ Ω.', 'A 230 V: $I = 230/31{,}4 = 7{,}32$ A.'],
        result: 'La bobina assorbe 7,3 A, in ritardo di 90°, senza dissipare potenza attiva (idealmente).',
      },
      {
        title: 'Effetto della frequenza',
        steps: ['La stessa bobina a 100 Hz: $X_L = 62{,}8$ Ω.', 'A 230 V: $I = 3{,}66$ A.'],
        result: 'Raddoppiando la frequenza la reattanza raddoppia e la corrente dimezza.',
      },
    ],
    site: [
      'Le bobine dei teleruttori, i motori, i trasformatori e i reattori sono carichi induttivi: assorbono corrente in ritardo e potenza reattiva.',
      'Sulle bobine in corrente continua si monta un diodo di ricircolo (o un varistore): all\'apertura evita la sovratensione che danneggia i contatti o l\'elettronica che le comanda.',
      'Una bobina per corrente alternata alimentata in continua si brucia: senza reattanza la corrente è limitata solo dalla resistenza del filo.',
    ],
    mistakes: [
      'Sommare reattanza e resistenza come numeri semplici (si sommano «a 90°», vedi impedenza).',
      'Dimenticare che $X_L$ dipende dalla frequenza.',
      'Aprire circuiti fortemente induttivi senza un dispositivo adatto all\'arco.',
    ],
    tips: [
      'Perché un motore trifase assorbe molto all\'avviamento? A rotore fermo manca la forza controelettromotrice della rotazione e l\'impedenza è bassa: la corrente può essere 5–8 volte la nominale.',
      'L\'henry prende il nome da Joseph Henry, che studiò l\'autoinduzione negli stessi anni di Faraday.',
    ],
    exercises: [
      { id: 'm1-l11-e1', type: 'num', q: 'Reattanza di 50 mH a 50 Hz?', answer: 15.71, unit: 'Ω', explain: '$2\\pi \\cdot 50 \\cdot 0{,}05 = 15{,}7$ Ω.' },
      { id: 'm1-l11-e2', type: 'num', q: 'Energia in una bobina da 0,2 H percorsa da 3 A?', answer: 0.9, unit: 'J', explain: '$\\tfrac{1}{2} \\cdot 0{,}2 \\cdot 9 = 0{,}9$ J.' },
      { id: 'm1-l11-e3', type: 'num', q: 'Induttanza che a 50 Hz ha reattanza 100 Ω?', answer: 0.3183, unit: 'H', explain: '$L = 100/(2\\pi \\cdot 50) = 0{,}318$ H.' },
    ],
    summary: [
      'Induttanza L in henry: $\\Phi = LI$, $v = L\\,di/dt$.',
      'Reattanza $X_L = 2\\pi f L$: cresce con la frequenza.',
      'Corrente in ritardo di 90° sulla tensione (induttore ideale).',
      'Energia $\\tfrac{1}{2}LI^2$: all\'apertura genera sovratensioni.',
    ],
    exam: [
      { id: 'm1-l11-q1', type: 'num', q: 'Reattanza di una bobina da 0,2 H a 50 Hz?', answer: 62.83, unit: 'Ω', explain: '$2\\pi \\cdot 50 \\cdot 0{,}2 = 62{,}8$ Ω.' },
      { id: 'm1-l11-q2', type: 'mc', q: 'In un induttore ideale la corrente rispetto alla tensione è…', options: ['in fase', 'in anticipo di 90°', 'in ritardo di 90°', 'in opposizione'], answer: 2, explain: 'La tensione è proporzionale alla derivata della corrente.' },
      { id: 'm1-l11-q3', type: 'tf', q: 'In corrente continua a regime una bobina ideale si comporta come un circuito aperto.', answer: false, explain: 'Con f = 0 la reattanza è nulla: si comporta come un cortocircuito (resta solo la resistenza del filo).' },
      { id: 'm1-l11-q4', type: 'num', q: 'Corrente di una bobina con XL = 46 Ω a 230 V?', answer: 5, unit: 'A', explain: '$230/46 = 5$ A.' },
      { id: 'm1-l11-q5', type: 'mc', q: 'Raddoppiando la frequenza, la reattanza induttiva…', options: ['dimezza', 'raddoppia', 'resta uguale', 'si annulla'], answer: 1, explain: '$X_L$ è proporzionale a f.' },
      { id: 'm1-l11-q6', type: 'mc', q: 'A cosa serve il diodo di ricircolo su una bobina in continua?', options: ['Ad aumentare la forza della bobina', 'A limitare la sovratensione all\'apertura', 'A raddrizzare l\'alternata', 'A ridurre il consumo'], answer: 1, explain: 'Dà una via alla corrente della bobina quando il comando si apre.' },
      { id: 'm1-l11-q7', type: 'num', q: 'Energia in una bobina da 2 H percorsa da 1 A?', answer: 1, unit: 'J', explain: '$\\tfrac{1}{2} \\cdot 2 \\cdot 1 = 1$ J.' },
    ],
  },
  {
    id: 'm1-l12',
    objectives: [
      'Capire che cos\'è la capacità e come immagazzina energia.',
      'Calcolare la reattanza capacitiva $X_C = 1/(2\\pi f C)$.',
      'Sapere che in un condensatore ideale la corrente è in anticipo di 90°.',
    ],
    review: ['Induttanza: reattanza $X_L = 2\\pi f L$, corrente in ritardo di 90°.'],
    theory: [
      'Un **condensatore** è formato da due armature conduttrici separate da un isolante (dielettrico). Applicando una tensione, sulle armature si accumulano cariche uguali e opposte: $Q = C \\cdot V$. La **capacità** C si misura in farad (F); nella pratica µF e nF.',
      'La corrente in un condensatore è legata alla variazione della tensione: $i = C \\dfrac{dv}{dt}$. In continua, a carica avvenuta, la corrente si annulla: il condensatore blocca la continua.',
      'L\'energia immagazzinata nel campo elettrico vale $W = \\tfrac{1}{2} C V^2$.',
      'In alternata la **reattanza capacitiva** è $X_C = \\dfrac{1}{2\\pi f C}$: diminuisce all\'aumentare di frequenza e capacità.',
      'In un condensatore ideale la corrente è **in anticipo di 90°** sulla tensione: l\'opposto dell\'induttore. Per questo i condensatori compensano la potenza reattiva dei carichi induttivi (rifasamento).',
    ],
    physics: [
      'La corrente non attraversa il dielettrico: le cariche si accumulano su un\'armatura e lasciano l\'altra. In alternata questo carica-scarica continuo fa circolare una corrente nel circuito esterno.',
      'Due conduttori vicini isolati tra loro (per esempio due fili nello stesso tubo) formano un piccolo condensatore: è l\'origine delle tensioni «fantasma» sui conduttori scollegati.',
    ],
    diagram: 'capacitor',
    diagramCaption: 'Condensatore ideale: la corrente (tratteggiata) è in anticipo di 90° sulla tensione.',
    formulas: [
      { tex: 'Q = C \\cdot V', meaning: 'Carica di un condensatore', units: 'Q in C, C in F, V in V' },
      { tex: 'X_C = \\dfrac{1}{2\\pi f C}', meaning: 'Reattanza capacitiva', units: 'X_C in Ω, f in Hz, C in F' },
      { tex: 'W = \\tfrac{1}{2} C V^2', meaning: 'Energia nel campo elettrico', units: 'W in J' },
    ],
    examples: [
      {
        title: 'Corrente in un condensatore',
        steps: ['C = 10 µF a 50 Hz: $X_C = 1/(2\\pi \\cdot 50 \\cdot 10 \\cdot 10^{-6}) = 318{,}3$ Ω.', 'A 230 V: $I = 230/318{,}3 = 0{,}72$ A.'],
        result: 'Il condensatore assorbe 0,72 A in anticipo di 90°.',
      },
      {
        title: 'Energia accumulata',
        steps: ['Condensatore da 100 µF caricato a 400 V.', '$W = \\tfrac{1}{2} \\cdot 100 \\cdot 10^{-6} \\cdot 400^2 = 8$ J.'],
        result: '8 J: abbastanza per una scarica pericolosa anche a circuito scollegato.',
      },
    ],
    site: [
      'Condensatori di rifasamento, di avviamento dei motori monofase e dei filtri degli inverter possono restare carichi dopo aver tolto tensione: verificare l\'assenza di tensione e attendere il tempo di scarica indicato dal costruttore.',
      'Un cavo scollegato posato accanto a cavi in tensione può mostrare decine di volt con un multimetro ad alta impedenza: è accoppiamento capacitivo, non una vera alimentazione.',
    ],
    mistakes: [
      'Credere che un condensatore lasci passare la corrente continua.',
      'Dimenticare che $X_C$ diminuisce con la frequenza (al contrario di $X_L$).',
      'Toccare i morsetti di un condensatore appena scollegato.',
    ],
    tips: [
      'Perché un cavo scollegato può presentare una tensione fantasma? Per l\'accoppiamento capacitivo con i cavi vicini: lo strumento ad alta impedenza misura quella tensione, che crolla appena si collega un carico.',
      'Il farad è un\'unità enorme: un condensatore da 1 F è grande come una lattina (supercondensatori), quelli comuni sono da µF o nF.',
    ],
    exercises: [
      { id: 'm1-l12-e1', type: 'num', q: 'Reattanza di 47 µF a 50 Hz?', answer: 67.73, unit: 'Ω', explain: '$1/(2\\pi \\cdot 50 \\cdot 47\\cdot10^{-6}) = 67{,}7$ Ω.' },
      { id: 'm1-l12-e2', type: 'num', q: 'Carica di un condensatore da 22 µF a 12 V?', answer: 0.000264, unit: 'C', explain: '$Q = 22\\cdot10^{-6} \\cdot 12 = 264$ µC.' },
      { id: 'm1-l12-e3', type: 'num', q: 'Corrente di 20 µF a 230 V, 50 Hz?', answer: 1.445, unit: 'A', explain: '$X_C = 159{,}2$ Ω; $I = 230/159{,}2 = 1{,}44$ A.' },
    ],
    summary: [
      'Capacità C in farad: $Q = CV$, $i = C\\,dv/dt$.',
      '$X_C = 1/(2\\pi f C)$: diminuisce con la frequenza.',
      'Corrente in anticipo di 90° (condensatore ideale).',
      'Energia $\\tfrac{1}{2}CV^2$: i condensatori possono restare carichi.',
    ],
    exam: [
      { id: 'm1-l12-q1', type: 'num', q: 'Reattanza di un condensatore da 100 µF a 50 Hz?', answer: 31.83, unit: 'Ω', explain: '$1/(2\\pi \\cdot 50 \\cdot 10^{-4}) = 31{,}8$ Ω.' },
      { id: 'm1-l12-q2', type: 'mc', q: 'In un condensatore ideale la corrente rispetto alla tensione è…', options: ['in ritardo di 90°', 'in anticipo di 90°', 'in fase', 'in opposizione'], answer: 1, explain: 'La corrente è proporzionale alla derivata della tensione.' },
      { id: 'm1-l12-q3', type: 'tf', q: 'A regime in corrente continua un condensatore blocca la corrente.', answer: true, explain: 'Carico il condensatore, $dv/dt = 0$ e la corrente si annulla.' },
      { id: 'm1-l12-q4', type: 'mc', q: 'Aumentando la frequenza, la reattanza capacitiva…', options: ['aumenta', 'diminuisce', 'resta uguale', 'diventa infinita'], answer: 1, explain: '$X_C$ è inversamente proporzionale a f.' },
      { id: 'm1-l12-q5', type: 'num', q: 'Energia in un condensatore da 470 µF caricato a 50 V?', answer: 0.5875, unit: 'J', explain: '$\\tfrac{1}{2} \\cdot 470\\cdot10^{-6} \\cdot 2500 = 0{,}59$ J.' },
      { id: 'm1-l12-q6', type: 'tf', q: 'Una tensione di qualche decina di volt letta con il multimetro su un cavo scollegato indica sempre un guasto di isolamento.', answer: false, explain: 'Può essere accoppiamento capacitivo con i cavi vicini (tensione fantasma).' },
      { id: 'm1-l12-q7', type: 'num', q: 'Carica accumulata da 10 µF a 230 V?', answer: 0.0023, unit: 'C', explain: '$Q = 10^{-5} \\cdot 230 = 2{,}3$ mC.' },
    ],
  },
  {
    id: 'm1-l13',
    objectives: [
      'Calcolare l\'impedenza di un circuito RL o RC in serie.',
      'Calcolare l\'angolo di sfasamento φ.',
      'Rappresentare tensioni e correnti con i vettori (fasori).',
    ],
    review: ['$X_L = 2\\pi f L$ (corrente in ritardo), $X_C = 1/(2\\pi f C)$ (corrente in anticipo).'],
    theory: [
      'Un circuito reale ha insieme resistenza e reattanza. L\'opposizione complessiva alla corrente alternata è l\'**impedenza** Z, in ohm.',
      'In serie, resistenza e reattanza non si sommano aritmeticamente ma «a 90°»: $Z = \\sqrt{R^2 + X^2}$, con $X = X_L - X_C$. Si visualizzano con il **triangolo dell\'impedenza**: R sul cateto orizzontale, X su quello verticale, Z sull\'ipotenusa.',
      'L\'**angolo di sfasamento** tra tensione e corrente è $\\varphi = \\arctan(X/R)$, con $\\cos\\varphi = R/Z$. Con X > 0 (prevale l\'induttanza) la corrente è in ritardo; con X < 0 è in anticipo.',
      'La legge di Ohm in alternata usa l\'impedenza: $I = V/Z$ (valori efficaci).',
      'Nei calcoli si usano i **fasori**: vettori rotanti la cui lunghezza è il valore efficace e l\'angolo la fase. In forma complessa $\\dot Z = R + jX$.',
    ],
    physics: [
      'La resistenza dissipa energia in ogni istante, la reattanza la scambia avanti e indietro con la rete: per questo i loro effetti sono «sfasati» e si combinano come lati di un triangolo rettangolo.',
    ],
    diagram: 'impedance',
    diagramCaption: 'Triangolo dell\'impedenza di un circuito RL: R = 30 Ω, XL = 40 Ω, Z = 50 Ω.',
    formulas: [
      { tex: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}', meaning: 'Impedenza di un circuito serie', units: 'Ω' },
      { tex: '\\varphi = \\arctan\\dfrac{X_L - X_C}{R}, \\quad \\cos\\varphi = \\dfrac{R}{Z}', meaning: 'Sfasamento', units: 'φ in gradi o radianti' },
      { tex: 'I = \\dfrac{V}{Z}', meaning: 'Legge di Ohm in alternata', units: 'valori efficaci' },
    ],
    examples: [
      {
        title: 'Circuito RL serie',
        steps: ['R = 30 Ω, $X_L$ = 40 Ω, 230 V.', '$Z = \\sqrt{900 + 1600} = 50$ Ω; $I = 230/50 = 4{,}6$ A.', '$\\cos\\varphi = 30/50 = 0{,}6$; $\\varphi = 53{,}1°$ in ritardo.'],
        result: '4,6 A in ritardo di 53°: il circuito è induttivo.',
      },
      {
        title: 'Circuito RLC serie',
        steps: ['R = 40 Ω, $X_L$ = 50 Ω, $X_C$ = 20 Ω.', '$X = 30$ Ω; $Z = \\sqrt{1600 + 900} = 50$ Ω.'],
        result: 'Z = 50 Ω, prevale l\'induttanza: $\\cos\\varphi = 0{,}8$.',
      },
    ],
    site: [
      'Un motore asincrono è un carico RL: la corrente letta con la pinza è più alta di quella che darebbe la sola potenza attiva, perché parte serve a magnetizzare.',
      'L\'impedenza dell\'anello di guasto misurata con il loop tester comprende resistenza e reattanza di trasformatore e cavi: per i cavi piccoli prevale la resistenza.',
    ],
    mistakes: [
      'Sommare R e X: $30 + 40 = 70$ Ω è sbagliato, l\'impedenza è 50 Ω.',
      'Dimenticare che $X_L$ e $X_C$ hanno effetti opposti e vanno sottratti.',
      'Calcolare φ con la calcolatrice in radianti pensando di avere gradi.',
    ],
    tips: [
      'Il triangolo 3-4-5 (30, 40, 50 Ω) è il preferito degli esercizi: cos φ = 0,6 e sin φ = 0,8.',
      'Quando $X_L = X_C$ il circuito serie è in risonanza: l\'impedenza è minima (solo R) e le tensioni su L e C possono superare quella di alimentazione.',
    ],
    exercises: [
      { id: 'm1-l13-e1', type: 'num', q: 'Impedenza di R = 6 Ω e XL = 8 Ω in serie?', answer: 10, unit: 'Ω', explain: '$\\sqrt{36 + 64} = 10$ Ω.' },
      { id: 'm1-l13-e2', type: 'num', q: 'Con R = 80 Ω e Z = 100 Ω, quanto vale cos φ?', answer: 0.8, unit: '', explain: '$\\cos\\varphi = 80/100 = 0{,}8$.' },
      { id: 'm1-l13-e3', type: 'num', q: 'Corrente di un carico con Z = 46 Ω a 230 V?', answer: 5, unit: 'A', explain: '$230/46 = 5$ A.' },
    ],
    summary: [
      'Impedenza $Z = \\sqrt{R^2 + X^2}$, con $X = X_L - X_C$.',
      '$\\cos\\varphi = R/Z$; X > 0 corrente in ritardo, X < 0 in anticipo.',
      'Legge di Ohm in alternata: $I = V/Z$.',
      'Fasori: vettori con modulo (valore efficace) e fase.',
    ],
    exam: [
      { id: 'm1-l13-q1', type: 'num', q: 'Impedenza di R = 12 Ω e XL = 16 Ω in serie?', answer: 20, unit: 'Ω', explain: '$\\sqrt{144 + 256} = 20$ Ω.' },
      { id: 'm1-l13-q2', type: 'num', q: 'Corrente in R = 30 Ω, XL = 40 Ω alimentati a 100 V?', answer: 2, unit: 'A', explain: '$Z = 50$ Ω; $I = 100/50 = 2$ A.' },
      { id: 'm1-l13-q3', type: 'mc', q: 'In un circuito RL serie la corrente è…', options: ['in fase con la tensione', 'in ritardo sulla tensione', 'in anticipo sulla tensione', 'nulla'], answer: 1, explain: 'Prevale la reattanza induttiva (X > 0).' },
      { id: 'm1-l13-q4', type: 'tf', q: 'Con R = 30 Ω e XL = 40 Ω l\'impedenza è 70 Ω.', answer: false, explain: 'Si sommano a 90°: $Z = \\sqrt{30^2 + 40^2} = 50$ Ω.' },
      { id: 'm1-l13-q5', type: 'num', q: 'R = 40 Ω, XL = 60 Ω, XC = 30 Ω in serie: impedenza?', answer: 50, unit: 'Ω', explain: '$X = 30$ Ω; $Z = \\sqrt{1600 + 900} = 50$ Ω.' },
      { id: 'm1-l13-q6', type: 'num', q: 'Sfasamento (in gradi) con R = 50 Ω e X = 50 Ω?', answer: 45, unit: '°', explain: '$\\arctan(1) = 45°$.' },
      { id: 'm1-l13-q7', type: 'mc', q: 'In risonanza serie ($X_L = X_C$) l\'impedenza è…', options: ['massima', 'uguale a R', 'nulla sempre', 'uguale a X_L'], answer: 1, explain: 'Le reattanze si annullano e resta solo R.' },
    ],
  },
  {
    id: 'm1-l14',
    objectives: [
      'Distinguere potenza attiva, reattiva e apparente e le loro unità.',
      'Costruire il triangolo delle potenze.',
      'Capire perché trasformatori e cavi si dimensionano sulla potenza apparente.',
    ],
    review: ['Impedenza e sfasamento: $Z = \\sqrt{R^2 + X^2}$, $\\cos\\varphi = R/Z$.'],
    theory: [
      'In alternata con sfasamento φ si distinguono tre potenze.',
      '**Potenza attiva** $P = V I \\cos\\varphi$, in watt (W): è la potenza trasformata in lavoro o calore, quella che fa girare il motore e che il contatore conteggia come energia attiva.',
      '**Potenza reattiva** $Q = V I \\sin\\varphi$, in volt-ampere reattivi (var): è la potenza scambiata avanti e indietro con i campi magnetici ed elettrici; in media non produce lavoro.',
      '**Potenza apparente** $S = V I$, in volt-ampere (VA): è il prodotto di tensione e corrente e determina la corrente nei conduttori.',
      'Le tre potenze formano il **triangolo delle potenze**: $S^2 = P^2 + Q^2$, $\\cos\\varphi = P/S$. Il rapporto $P/S$ è il **fattore di potenza**.',
    ],
    physics: [
      'La corrente che serve alla potenza reattiva percorre comunque i cavi e il trasformatore e li scalda ($RI^2$), pur senza produrre lavoro utile: per questo una rete con basso fattore di potenza è meno efficiente.',
    ],
    diagram: 'power',
    diagramCaption: 'Triangolo delle potenze: P sul cateto orizzontale, Q su quello verticale, S sull\'ipotenusa.',
    formulas: [
      { tex: 'P = V I \\cos\\varphi', meaning: 'Potenza attiva (monofase)', units: 'W' },
      { tex: 'Q = V I \\sin\\varphi', meaning: 'Potenza reattiva', units: 'var' },
      { tex: 'S = V I = \\sqrt{P^2 + Q^2}', meaning: 'Potenza apparente', units: 'VA' },
    ],
    examples: [
      {
        title: 'Potenze del circuito RL della lezione precedente',
        steps: ['230 V, I = 4,6 A, cos φ = 0,6, sin φ = 0,8.', '$S = 230 \\cdot 4{,}6 = 1058$ VA.', '$P = 1058 \\cdot 0{,}6 = 634{,}8$ W; $Q = 1058 \\cdot 0{,}8 = 846{,}4$ var.', 'Verifica: $R I^2 = 30 \\cdot 21{,}16 = 634{,}8$ W.'],
        result: 'P ≈ 635 W, Q ≈ 846 var, S ≈ 1058 VA.',
      },
      {
        title: 'Corrente di un motore monofase',
        steps: ['Motore che assorbe 1,5 kW con cos φ = 0,8 a 230 V.', '$I = P/(V\\cos\\varphi) = 1500/(230 \\cdot 0{,}8) = 8{,}15$ A.'],
        result: '8,2 A: con cos φ = 1 sarebbero bastati 6,5 A.',
      },
    ],
    site: [
      'Trasformatori, gruppi di continuità e generatori si scelgono in kVA: devono reggere la corrente, qualunque sia il fattore di potenza del carico.',
      'Con la pinza si legge la corrente efficace, che corrisponde alla potenza apparente; per la potenza attiva serve uno strumento che misuri anche lo sfasamento (wattmetro, analizzatore di rete).',
    ],
    mistakes: [
      'Calcolare la corrente di un motore con $I = P/V$ dimenticando il cos φ.',
      'Misurare la potenza reattiva in watt o la apparente in watt.',
      'Sommare aritmeticamente le potenze apparenti di carichi con cos φ diversi (si sommano P e Q separatamente).',
    ],
    tips: [
      'Le unità diverse (W, var, VA) servono proprio a non confondere tre grandezze che, dimensionalmente, sono tutte tensione per corrente.',
      'Un carico puramente resistivo (stufa, bollitore) ha cos φ = 1: P = S e Q = 0.',
    ],
    exercises: [
      { id: 'm1-l14-e1', type: 'num', q: 'S = 1000 VA, cos φ = 0,8: potenza attiva?', answer: 800, unit: 'W', explain: '$P = 1000 \\cdot 0{,}8 = 800$ W.' },
      { id: 'm1-l14-e2', type: 'num', q: 'P = 600 W, Q = 800 var: potenza apparente?', answer: 1000, unit: 'VA', explain: '$\\sqrt{360000 + 640000} = 1000$ VA.' },
      { id: 'm1-l14-e3', type: 'num', q: 'Corrente di un carico da 2 kW con cos φ = 0,9 a 230 V?', answer: 9.662, unit: 'A', explain: '$2000/(230 \\cdot 0{,}9) = 9{,}66$ A.' },
    ],
    summary: [
      'P (W) = $VI\\cos\\varphi$, Q (var) = $VI\\sin\\varphi$, S (VA) = $VI$.',
      '$S^2 = P^2 + Q^2$; fattore di potenza = P/S.',
      'La corrente nei cavi dipende da S, non solo da P.',
      'Trasformatori e UPS si dimensionano in kVA.',
    ],
    exam: [
      { id: 'm1-l14-q1', type: 'mc', q: 'L\'unità della potenza reattiva è…', options: ['W', 'VA', 'var', 'Wh'], answer: 2, explain: 'Volt-ampere reattivi (var).' },
      { id: 'm1-l14-q2', type: 'num', q: 'Carico a 230 V che assorbe 10 A con cos φ = 0,8: potenza attiva?', answer: 1840, unit: 'W', explain: '$P = 230 \\cdot 10 \\cdot 0{,}8 = 1840$ W.' },
      { id: 'm1-l14-q3', type: 'num', q: 'Stesso carico: potenza reattiva?', answer: 1380, unit: 'var', explain: '$\\sin\\varphi = 0{,}6$; $Q = 2300 \\cdot 0{,}6 = 1380$ var.' },
      { id: 'm1-l14-q4', type: 'num', q: 'P = 3 kW e Q = 4 kvar: potenza apparente?', answer: 5000, unit: 'VA', explain: '$\\sqrt{9 + 16} = 5$ kVA.' },
      { id: 'm1-l14-q5', type: 'tf', q: 'Un trasformatore si dimensiona sulla potenza apparente perché deve reggere la corrente totale.', answer: true, explain: 'La corrente, e quindi il riscaldamento, dipende da S.' },
      { id: 'm1-l14-q6', type: 'num', q: 'Corrente di un motore monofase da 1,1 kW (potenza assorbita) con cos φ = 0,75 a 230 V?', answer: 6.377, unit: 'A', explain: '$1100/(230 \\cdot 0{,}75) = 6{,}38$ A.' },
      { id: 'm1-l14-q7', type: 'mc', q: 'Una stufa resistiva ha fattore di potenza…', options: ['0', '0,5', '0,8', '1'], answer: 3, explain: 'Carico resistivo: tensione e corrente in fase.' },
    ],
  },
];
