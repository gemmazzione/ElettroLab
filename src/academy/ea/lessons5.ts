import type { Lesson } from './types';

/**
 * Modulo 3 (protezioni elettriche), lezioni 1–9.
 * Riferimenti normativi: solo articoli della CEI 64-8 2007 letti sul testo (edizione storica di studio; la vigente è la IX).
 * Le caratteristiche dei dispositivi (curve, tempi) sono quelle delle norme di prodotto citate, da verificare sui cataloghi.
 */
export const LESSONS_5: Lesson[] = [
  {
    id: 'm3-l1',
    objectives: [
      'Distinguere sovraccarico e cortocircuito per causa, valore della corrente e durata.',
      'Capire perché il sovraccarico è un problema termico lento e il cortocircuito anche elettrodinamico e rapido.',
      'Calcolare l’energia specifica $I^2 t$.',
    ],
    review: ['Effetto Joule $P = R I^2$; portata Iz.'],
    theory: [
      '**Sovraccarico**: il circuito è sano ma assorbe più corrente della sua portata, per esempio troppi apparecchi sulla stessa linea o un motore frenato. Correnti di 1,1–3 volte In, che durano minuti o ore. Il danno è termico: l’isolante invecchia o fonde.',
      '**Cortocircuito**: contatto a impedenza trascurabile tra conduttori a potenziale diverso (fase-fase, fase-neutro, fase-PE in TN). La corrente è limitata solo dalle impedenze di rete e linee: centinaia o migliaia di ampere, anche decine di kA vicino a una cabina.',
      'Nel cortocircuito il tempo conta in millisecondi: il calore prodotto è proporzionale all’**energia specifica** $I^2 t$, e le forze tra i conduttori crescono con $I^2$.',
      'Le due protezioni sono diverse: lo sganciatore **termico** reagisce lentamente ai sovraccarichi, quello **magnetico** istantaneamente ai cortocircuiti. Il magnetotermico le contiene entrambe.',
    ],
    physics: [
      'Durante un cortocircuito non c’è tempo perché il calore si disperda nell’ambiente: il riscaldamento è **adiabatico**, tutta l’energia resta nel conduttore. Per questo si confronta $I^2 t$ con la capacità del cavo $K^2 S^2$.',
      'Due conduttori paralleli percorsi da correnti opposte si respingono con una forza proporzionale al prodotto delle correnti: con 10 kA le sbarre di un quadro devono essere ancorate saldamente.',
    ],
    formulas: [
      { tex: 'E = I^2 t', meaning: 'Energia specifica passante', units: 'A²s' },
      { tex: 'I_{cc} = \\dfrac{U_0}{Z_{anello}}', meaning: 'Corrente di cortocircuito fase-neutro', units: 'A' },
    ],
    examples: [
      {
        title: 'Stessa linea, due guasti',
        steps: ['Linea 2,5 mm² con In = 16 A.', 'Sovraccarico: 24 A per 20 minuti → riscaldamento lento, interviene il termico.', 'Cortocircuito: 1000 A per 10 ms → $I^2 t = 10^6 \\cdot 0{,}01 = 10^4$ A²s.'],
        result: 'Il cortocircuito dura pochissimo ma ha correnti 40 volte più alte.',
      },
    ],
    site: [
      'Interruttore scattato: guardare l’indicatore (se presente) o fare domande: «scatta subito appena accendo» fa pensare a un cortocircuito; «dopo un po’ che funziona tutto» a un sovraccarico.',
      'Dopo un cortocircuito ispeziona sempre i morsetti e il punto di guasto: segni di arco e metallo fuso indicano energie elevate.',
    ],
    mistakes: [
      'Chiamare «corto» qualsiasi intervento dell’interruttore.',
      'Riarmare più volte un interruttore che è intervenuto per cortocircuito senza cercare il guasto.',
      'Pensare che un sovraccarico piccolo non faccia danni perché non fa scattare subito la protezione.',
    ],
    tips: [
      'Il termine inglese «overload» indica il sovraccarico, «short circuit» il cortocircuito: nelle schede dei dispositivi li trovi così.',
      'Un guasto fase-terra in un sistema TT non è un cortocircuito franco: la corrente è limitata dal terreno.',
    ],
    exercises: [
      { id: 'm3-l1-e1', type: 'num', q: '2000 A per 5 ms: energia specifica in A²s?', answer: 20000, unit: 'A²s', explain: '$2000^2 \\cdot 0{,}005 = 20\\,000$ A²s.' },
      { id: 'm3-l1-e2', type: 'num', q: 'U0 = 230 V, impedenza dell’anello fase-neutro 0,46 Ω: corrente di cortocircuito?', answer: 500, unit: 'A', explain: '$230/0{,}46 = 500$ A.' },
      { id: 'm3-l1-e3', type: 'mc', q: 'Corrente di 1,5 In per 30 minuti in un circuito sano è…', options: ['un cortocircuito', 'un sovraccarico', 'una dispersione', 'normale'], answer: 1, explain: 'Circuito sano con carico eccessivo.' },
    ],
    summary: [
      'Sovraccarico: circuito sano, corrente poco superiore, tempi lunghi, danno termico.',
      'Cortocircuito: guasto, corrente elevatissima, millisecondi, danno termico ed elettrodinamico.',
      'Energia specifica $I^2 t$.',
      'Termico per i sovraccarichi, magnetico per i cortocircuiti.',
    ],
    exam: [
      { id: 'm3-l1-q1', type: 'mc', q: 'Il cortocircuito è limitato principalmente da…', options: ['la potenza del contratto', 'l’impedenza di rete e linee', 'la taratura dell’interruttore', 'la tensione nominale del cavo'], answer: 1, explain: 'Solo le impedenze limitano la corrente.' },
      { id: 'm3-l1-q2', type: 'num', q: '5 kA per 10 ms: energia specifica?', answer: 250000, unit: 'A²s', explain: '$(5000)^2 \\cdot 0{,}01 = 250\\,000$ A²s.' },
      { id: 'm3-l1-q3', type: 'tf', q: 'Le forze tra conduttori in cortocircuito crescono col quadrato della corrente.', answer: true, explain: 'Forza ∝ prodotto delle correnti.' },
      { id: 'm3-l1-q4', type: 'mc', q: 'Quale sganciatore interviene su un sovraccarico del 30%?', options: ['Magnetico', 'Termico', 'Differenziale', 'Nessuno mai'], answer: 1, explain: 'Il termico, con tempo lungo.' },
      { id: 'm3-l1-q5', type: 'tf', q: 'Nel cortocircuito il riscaldamento del cavo si considera adiabatico.', answer: true, explain: 'Il tempo è troppo breve per cedere calore.' },
      { id: 'm3-l1-q6', type: 'num', q: 'Raddoppiando la corrente a parità di tempo, l’energia specifica aumenta di…', answer: 4, unit: '', explain: '$(2I)^2 = 4 I^2$.' },
      { id: 'm3-l1-q7', type: 'mc', q: '«Scatta dopo mezz’ora che stiro e uso il forno»: causa probabile?', options: ['Cortocircuito', 'Sovraccarico', 'Dispersione verso terra', 'Sovratensione'], answer: 1, explain: 'Intervento ritardato con carichi elevati.' },
    ],
  },
  {
    id: 'm3-l2',
    objectives: [
      'Descrivere sganciatore termico e magnetico e la camera d’estinzione.',
      'Conoscere le correnti convenzionali di non intervento e di intervento (1,13 e 1,45 In).',
      'Leggere la curva tempo-corrente di un magnetotermico.',
    ],
    review: ['Sovraccarico (lento) e cortocircuito (rapido).'],
    theory: [
      'Lo **sganciatore termico** è una lamina bimetallica scaldata dalla corrente: due metalli con dilatazione diversa la fanno piegare finché sblocca il meccanismo. Tempo d’intervento **inverso**: più corrente, meno tempo.',
      'Lo **sganciatore magnetico** è una bobina: oltre una soglia (multipla di In secondo la curva B, C o D) il campo attira un’ancora e apre in pochi millisecondi.',
      'All’apertura si forma un **arco**: la camera d’estinzione lo allunga e lo spezza in tanti archi più piccoli fino allo spegnimento. Un buon interruttore limita la corrente prima che raggiunga il valore di picco presunto.',
      'Per i magnetotermici per uso domestico (CEI EN 60898-1): **1,13 In** non deve farlo intervenire entro il tempo convenzionale (1 h fino a 63 A); **1,45 In** deve farlo intervenire entro quel tempo.',
      'La **curva tempo-corrente** è una fascia: a sinistra la zona termica (secondi–ore), poi un salto verticale nella zona magnetica (millisecondi). La fascia tiene conto delle tolleranze di produzione.',
    ],
    physics: [
      'Il bimetallo si scalda per effetto Joule come il cavo: per questo «imita» il riscaldamento della conduttura ed è adatto a proteggerla dal sovraccarico.',
      'La forza magnetica sull’ancora cresce col quadrato della corrente: per questo l’intervento magnetico è netto e rapido oltre la soglia.',
    ],
    formulas: [
      { tex: 'I_{nf} = 1{,}13\\, I_n', meaning: 'Corrente convenzionale di non intervento (CEI EN 60898-1)', units: 'A' },
      { tex: 'I_f = 1{,}45\\, I_n', meaning: 'Corrente convenzionale di intervento', units: 'A' },
    ],
    examples: [
      {
        title: 'Magnetotermico C16',
        steps: ['$1{,}13 \\cdot 16 = 18{,}1$ A: per almeno 1 h non interviene.', '$1{,}45 \\cdot 16 = 23{,}2$ A: interviene entro 1 h.', 'Magnetico curva C: tra 80 e 160 A interviene istantaneamente.'],
        result: 'Una corrente di 20 A può durare a lungo; 200 A apre in pochi millisecondi.',
      },
    ],
    site: [
      'Un magnetotermico caldo al tatto lavora vicino alla sua In: controlla carico e serraggi.',
      'Il termico è influenzato dalla temperatura del quadro: d’estate in un quadro chiuso e caldo può intervenire prima.',
      'Prova il simulatore «Curve degli interruttori» dell’app per vedere dove cade una corrente sulla curva.',
    ],
    mistakes: [
      'Aspettarsi che 17 A facciano scattare subito un 16 A.',
      'Confondere la soglia magnetica con la corrente nominale.',
      'Pensare che termico e magnetico siano due dispositivi separati da montare.',
    ],
    tips: [
      'Il bimetallo è lo stesso principio dei vecchi termostati dei ferri da stiro.',
      'Le curve dei costruttori sono tracciate partendo da freddo (a 30 °C ambiente): da caldo il termico interviene prima.',
    ],
    exercises: [
      { id: 'm3-l2-e1', type: 'num', q: 'Magnetotermico 25 A: corrente convenzionale di intervento If?', answer: 36.25, unit: 'A', explain: '$1{,}45 \\cdot 25 = 36{,}25$ A.' },
      { id: 'm3-l2-e2', type: 'num', q: 'Magnetotermico 10 A: corrente convenzionale di non intervento?', answer: 11.3, unit: 'A', explain: '$1{,}13 \\cdot 10 = 11{,}3$ A.' },
      { id: 'm3-l2-e3', type: 'mc', q: 'Il bimetallo è il cuore dello sganciatore…', options: ['magnetico', 'termico', 'differenziale', 'a lancio di corrente'], answer: 1, explain: 'Si piega scaldandosi.' },
    ],
    summary: [
      'Termico: bimetallo, tempo inverso, sovraccarichi.',
      'Magnetico: bobina, istantaneo, cortocircuiti.',
      '1,13 In non interviene (1 h); 1,45 In interviene (CEI EN 60898-1).',
      'Camera d’estinzione: spegne e limita l’arco.',
    ],
    exam: [
      { id: 'm3-l2-q1', type: 'num', q: 'Magnetotermico 32 A: If?', answer: 46.4, unit: 'A', explain: '$1{,}45 \\cdot 32 = 46{,}4$ A.' },
      { id: 'm3-l2-q2', type: 'tf', q: 'Il tempo di intervento del termico diminuisce all’aumentare della corrente.', answer: true, explain: 'Caratteristica a tempo inverso.' },
      { id: 'm3-l2-q3', type: 'mc', q: 'A cosa serve la camera d’estinzione?', options: ['A misurare la corrente', 'A spegnere l’arco all’apertura', 'A raffreddare il bimetallo', 'A collegare il PE'], answer: 1, explain: 'Allunga e frammenta l’arco.' },
      { id: 'm3-l2-q4', type: 'tf', q: 'A 1,13 In un magnetotermico CEI EN 60898-1 deve intervenire entro pochi secondi.', answer: false, explain: 'Non deve intervenire entro il tempo convenzionale.' },
      { id: 'm3-l2-q5', type: 'mc', q: 'Un quadro molto caldo tende a far intervenire il termico…', options: ['più tardi', 'prima', 'mai', 'solo in cortocircuito'], answer: 1, explain: 'Il bimetallo parte già caldo.' },
      { id: 'm3-l2-q6', type: 'num', q: 'C16: soglia magnetica massima (10 In)?', answer: 160, unit: 'A', explain: '$10 \\cdot 16 = 160$ A.' },
      { id: 'm3-l2-q7', type: 'mc', q: 'La curva tempo-corrente è una fascia perché…', options: ['dipende dal colore', 'tiene conto delle tolleranze', 'è disegnata a mano', 'il magnetico è casuale'], answer: 1, explain: 'Ogni esemplare interviene entro i limiti della fascia.' },
    ],
  },
  {
    id: 'm3-l3',
    objectives: [
      'Conoscere le soglie magnetiche delle curve B, C e D.',
      'Scegliere la curva in base al carico e all’impedenza del circuito.',
      'Collegare la curva alla verifica dei contatti indiretti in TN.',
    ],
    review: ['Sganciatore magnetico; $Z_s I_a \\le U_0$.'],
    theory: [
      'Nella CEI EN 60898-1 la soglia d’intervento magnetico istantaneo è: **curva B** tra 3 e 5 In; **curva C** tra 5 e 10 In; **curva D** tra 10 e 20 In.',
      '**B**: carichi resistivi e linee lunghe, dove la corrente di guasto è bassa. **C**: uso generale civile e terziario (motori piccoli, lampade con alimentatore). **D**: carichi con forti spunti (trasformatori, motori con avviamento diretto pesante, saldatrici).',
      'Una curva più alta tollera gli spunti ma richiede più corrente di guasto per l’intervento magnetico: in TN e nelle linee lunghe può non soddisfare $Z_s I_a \\le U_0$.',
      'Per le verifiche si usa la soglia **massima** della fascia (5, 10 o 20 In): è quella che garantisce l’intervento.',
    ],
    physics: [
      'All’accensione un trasformatore assorbe una corrente di magnetizzazione (inrush) che può valere molte volte la nominale per qualche millisecondo; un motore assorbe 6–8 In per qualche secondo. Il magnetico deve «ignorare» questi picchi normali.',
    ],
    formulas: [
      { tex: 'I_m^{B} = (3 \\div 5)\\, I_n,\\quad I_m^{C} = (5 \\div 10)\\, I_n,\\quad I_m^{D} = (10 \\div 20)\\, I_n', meaning: 'Soglie magnetiche (CEI EN 60898-1)', units: 'A' },
    ],
    examples: [
      {
        title: 'Faretti con trasformatori',
        steps: ['Linea con molti trasformatori elettronici: spunti all’accensione.', 'Un B10 interviene a volte all’accensione (3–5 In = 30–50 A).', 'Un C10 (50–100 A) regge gli spunti.'],
        result: 'Curva C, dopo aver verificato che la corrente di guasto a fine linea superi 100 A.',
      },
      {
        title: 'Linea lunga in un capannone TN',
        steps: ['Corrente di guasto a fine linea: 120 A.', 'C16: serve 160 A ✘. B16: serve 80 A ✔.'],
        result: 'Curva B (oppure sezione maggiore o differenziale).',
      },
    ],
    site: [
      'Interruttore che scatta solo all’accensione di un carico: prima di cambiare curva, verifica che non ci sia un guasto e che il cavo resti protetto.',
      'Cambiare un B in C su una linea lunga può far perdere la protezione dai contatti indiretti in TN: ricalcola.',
    ],
    mistakes: [
      'Usare la soglia minima della curva nelle verifiche.',
      'Montare curve D «per sicurezza» su circuiti civili.',
      'Pensare che la curva cambi la protezione dal sovraccarico: il termico è uguale.',
    ],
    tips: [
      'La parte termica della curva è la stessa per B, C e D: cambia solo il «gradino» magnetico.',
      'Per i dispositivi industriali (CEI EN 60947-2) le soglie magnetiche possono essere regolabili.',
    ],
    exercises: [
      { id: 'm3-l3-e1', type: 'num', q: 'D20: soglia magnetica massima?', answer: 400, unit: 'A', explain: '$20 \\cdot 20 = 400$ A.' },
      { id: 'm3-l3-e2', type: 'num', q: 'B10: soglia magnetica massima?', answer: 50, unit: 'A', explain: '$5 \\cdot 10 = 50$ A.' },
      { id: 'm3-l3-e3', type: 'mc', q: 'Per un trasformatore con forte inrush si sceglie in genere la curva…', options: ['B', 'C', 'D', 'Indifferente'], answer: 2, explain: 'D tollera spunti fino a 10–20 In.' },
    ],
    summary: [
      'B: 3–5 In; C: 5–10 In; D: 10–20 In.',
      'Curva alta = tollera spunti ma richiede più corrente di guasto.',
      'Nelle verifiche si usa la soglia massima.',
      'Il termico non cambia con la curva.',
    ],
    exam: [
      { id: 'm3-l3-q1', type: 'num', q: 'C25: soglia magnetica massima?', answer: 250, unit: 'A', explain: '$10 \\cdot 25 = 250$ A.' },
      { id: 'm3-l3-q2', type: 'mc', q: 'Curva consigliata per linee lunghe con carichi resistivi?', options: ['B', 'C', 'D', 'K'], answer: 0, explain: 'Soglia bassa, interviene anche con correnti di guasto ridotte.' },
      { id: 'm3-l3-q3', type: 'tf', q: 'Passare da C16 a D16 cambia la protezione dal sovraccarico.', answer: false, explain: 'Cambia solo il magnetico.' },
      { id: 'm3-l3-q4', type: 'num', q: 'Corrente di guasto a fine linea 200 A: quale In massima di curva C garantisce l’intervento magnetico?', answer: 20, unit: 'A', explain: '$200/10 = 20$ A.' },
      { id: 'm3-l3-q5', type: 'mc', q: 'Nelle verifiche dei contatti indiretti in TN si usa…', options: ['la soglia minima della curva', 'la soglia massima della curva', 'la corrente nominale', 'la corrente convenzionale 1,45 In'], answer: 1, explain: 'Quella che garantisce l’intervento.' },
      { id: 'm3-l3-q6', type: 'tf', q: 'Un motore con avviamento diretto può far scattare un interruttore di curva B.', answer: true, explain: 'Lo spunto (6–8 In) supera 3–5 In.' },
      { id: 'm3-l3-q7', type: 'num', q: 'B16: soglia magnetica minima?', answer: 48, unit: 'A', explain: '$3 \\cdot 16 = 48$ A.' },
    ],
  },
  {
    id: 'm3-l4',
    objectives: [
      'Definire il potere di interruzione e le sigle Icn, Icu, Ics.',
      'Stimare la corrente di cortocircuito presunta ai morsetti di un trasformatore e di una fornitura.',
      'Applicare la regola $P_{dI} \\ge I_{cc}$ (2007, 434.3.1) e la protezione di sostegno.',
    ],
    review: ['Generatore reale: $I_{cc} = E/R_i$.'],
    theory: [
      'Il **potere di interruzione** è la massima corrente di cortocircuito che un interruttore sa interrompere senza danneggiarsi in modo pericoloso.',
      'Per i modulari (CEI EN 60898-1) è **Icn** (per esempio 4,5 – 6 – 10 kA). Per gli interruttori industriali (CEI EN 60947-2) si danno **Icu** (potere estremo: dopo la prova l’interruttore può non essere più riutilizzabile) e **Ics** (potere di servizio: resta efficiente), espresso come percentuale di Icu.',
      'La CEI 64-8 (2007, 434.3.1) chiede che il potere di interruzione non sia inferiore alla corrente di cortocircuito presunta nel punto d’installazione. È ammesso un valore inferiore se a monte c’è un dispositivo con il potere necessario e i due sono coordinati (**protezione di sostegno o back-up**), secondo le tabelle del costruttore.',
      'Ai morsetti BT di un trasformatore: $I_{cc} \\approx I_n \\cdot 100 / u_{cc}\\%$. Allontanandosi lungo le linee l’impedenza cresce e l’Icc scende.',
    ],
    physics: [
      'Interrompere una corrente vuol dire spegnere un arco in cui scorre tutta quell’energia: oltre il potere di interruzione l’arco non si estingue e l’interruttore può esplodere.',
    ],
    formulas: [
      { tex: 'P_{dI} \\ge I_{cc}', meaning: 'Potere di interruzione (434.3.1)', units: 'kA' },
      { tex: 'I_{cc} \\approx I_n \\cdot \\dfrac{100}{u_{cc}\\%}', meaning: 'Cortocircuito ai morsetti del trasformatore (rete a monte infinita)', units: 'A' },
      { tex: 'I_n = \\dfrac{S_n}{\\sqrt{3}\\, U}', meaning: 'Corrente nominale del trasformatore', units: 'A' },
    ],
    examples: [
      {
        title: 'Cabina da 400 kVA',
        steps: ['$I_n = 400000/(1{,}732 \\cdot 400) \\approx 577$ A.', 'ucc = 4%: $I_{cc} \\approx 577 \\cdot 25 \\approx 14{,}4$ kA.'],
        result: 'Il quadro generale vicino al trasformatore richiede interruttori con potere ≥ 15 kA (Icu o Ics secondo il progetto).',
      },
    ],
    site: [
      'In una nuova fornitura chiedi il valore di Icc dichiarato dal distributore e annotalo sul quadro.',
      'Sostituendo un interruttore nel quadro, non scegliere un potere di interruzione più basso del precedente.',
      'Il calcolatore «Corrente di cortocircuito presunta» dell’app fa il calcolo cabina → quadro.',
    ],
    mistakes: [
      'Scegliere il potere di interruzione in base alla corrente nominale.',
      'Usare un modulare da 4,5 kA nel quadro generale di una cabina.',
      'Confondere Icu con Ics.',
    ],
    tips: [
      'Più vicino alla cabina, più alta l’Icc: un condominio a fianco della cabina ha Icc molto superiori a una casa in campagna.',
      'La protezione di sostegno funziona perché l’interruttore a monte, aprendo, limita l’energia che attraversa quello a valle.',
    ],
    exercises: [
      { id: 'm3-l4-e1', type: 'num', q: 'Trasformatore 250 kVA, 400 V: corrente nominale?', answer: 360.8, unit: 'A', explain: '$250000/(1{,}732 \\cdot 400) \\approx 361$ A.' },
      { id: 'm3-l4-e2', type: 'num', q: 'Stesso trasformatore, ucc = 4%: Icc ai morsetti?', answer: 9.02, unit: 'kA', explain: '$361 \\cdot 25 \\approx 9{,}0$ kA.' },
      { id: 'm3-l4-e3', type: 'tf', q: 'Ics indica il potere di interruzione di servizio, dopo il quale l’interruttore resta efficiente.', answer: true, explain: 'Icu è il potere estremo.' },
    ],
    summary: [
      'Potere di interruzione ≥ Icc presunta (434.3.1).',
      'Icn (modulari), Icu e Ics (industriali).',
      'Back-up ammesso con coordinamento del costruttore.',
      'Trasformatore: $I_{cc} \\approx I_n \\cdot 100/u_{cc}$.',
    ],
    exam: [
      { id: 'm3-l4-q1', type: 'mc', q: 'Icc al quadro 8 kA. Magnetotermici senza back-up: potere minimo?', options: ['4,5 kA', '6 kA', '10 kA', 'Uguale a In'], answer: 2, explain: 'Il primo valore unificato ≥ 8 kA.' },
      { id: 'm3-l4-q2', type: 'num', q: 'Trasformatore 630 kVA, 400 V: corrente nominale?', answer: 909.3, unit: 'A', explain: '$630000/(1{,}732 \\cdot 400) \\approx 909$ A.' },
      { id: 'm3-l4-q3', type: 'num', q: 'Stesso trasformatore con ucc = 6%: Icc ai morsetti?', answer: 15.16, unit: 'kA', explain: '$909 \\cdot 100/6 \\approx 15{,}2$ kA.' },
      { id: 'm3-l4-q4', type: 'tf', q: 'È ammesso un potere di interruzione inferiore all’Icc se un dispositivo a monte, coordinato, ha il potere necessario.', answer: true, explain: 'Protezione di sostegno, 434.3.1.' },
      { id: 'm3-l4-q5', type: 'mc', q: 'Allontanandosi dalla cabina lungo una linea l’Icc…', options: ['aumenta', 'diminuisce', 'resta uguale', 'diventa zero'], answer: 1, explain: 'Cresce l’impedenza.' },
      { id: 'm3-l4-q6', type: 'mc', q: 'Icu è…', options: ['il potere di servizio', 'il potere estremo', 'la corrente nominale', 'la soglia magnetica'], answer: 1, explain: 'Potere estremo di interruzione.' },
      { id: 'm3-l4-q7', type: 'tf', q: 'Il potere di interruzione dipende dalla potenza del contratto.', answer: false, explain: 'Si confronta con l’Icc presunta.' },
    ],
  },
  {
    id: 'm3-l5',
    objectives: [
      'Applicare le condizioni di protezione dal sovraccarico (2007, 433.2).',
      'Capire i limiti della protezione: i piccoli sovraccarichi prolungati.',
      'Verificare coordinamento con fattori di posa e con carichi reali.',
    ],
    review: ['$I_b \\le I_n \\le I_z$; If = 1,45 In per i modulari.'],
    theory: [
      'Condizioni (2007, 433.2): $I_b \\le I_n \\le I_z$ e $I_f \\le 1{,}45\\, I_z$. Ib corrente d’impiego, In corrente nominale (o di regolazione) del dispositivo, Iz portata nelle condizioni di posa, If corrente che assicura l’intervento entro il tempo convenzionale.',
      'La seconda condizione ammette che il cavo lavori per qualche tempo fino a 1,45 Iz: è un sovraccarico tollerato perché raro.',
      'La protezione non copre i **sovraccarichi piccoli e prolungati** sotto If: il circuito va progettato perché non siano frequenti (per esempio non mettere carichi continui pari a 1,3 In).',
      'Con gli interruttori industriali regolabili si usa la corrente di regolazione Ir al posto di In; con i fusibili gG la corrente convenzionale di fusione è più alta e la verifica di If va fatta sul dato del fusibile.',
    ],
    physics: [
      'L’isolante invecchia più rapidamente quando lavora oltre la temperatura di progetto: alcune ore all’anno sopra non sono un problema, centinaia di ore sì.',
    ],
    formulas: [
      { tex: 'I_b \\le I_n \\le I_z', meaning: 'Prima condizione (433.2)', units: 'A' },
      { tex: 'I_f \\le 1{,}45\\, I_z', meaning: 'Seconda condizione (433.2)', units: 'A' },
    ],
    examples: [
      {
        title: 'Interruttore regolabile',
        steps: ['Linea con Iz = 110 A, Ib = 85 A.', 'Interruttore 125 A con Ir regolabile 0,4–1 In.', 'Ir = 0,8 · 125 = 100 A: $85 \\le 100 \\le 110$ ✔.'],
        result: 'Ir = 100 A.',
      },
      {
        title: 'Fusibile gG',
        steps: ['gG 25 A con corrente convenzionale di fusione circa 1,6 In = 40 A (dato del catalogo).', 'Serve $40 \\le 1{,}45 I_z$ → $I_z \\ge 27{,}6$ A.'],
        result: 'Con i fusibili gG la seconda condizione impone una portata maggiore di In.',
      },
    ],
    site: [
      'Un circuito che scatta «ogni tanto» con carichi prolungati probabilmente lavora oltre 1,13 In: dividi i carichi invece di aumentare l’interruttore.',
      'Con interruttori regolabili, annota Ir sul quadro: chi viene dopo deve sapere com’è tarato.',
    ],
    mistakes: [
      'Regolare Ir al massimo «per non avere interventi».',
      'Usare la portata a 30 °C in un ambiente a 45 °C.',
      'Dimenticare che con i fusibili If ≠ 1,45 In.',
    ],
    tips: [
      'Un carico continuo vicino a In fa lavorare caldi interruttore, morsetti e cavo: un po’ di margine allunga la vita dell’impianto.',
      'Nel progetto dell’app ogni linea mostra la verifica di 433.2 con i valori usati.',
    ],
    exercises: [
      { id: 'm3-l5-e1', type: 'num', q: 'Interruttore 63 A con Ir = 0,8 In: corrente di regolazione?', answer: 50.4, unit: 'A', explain: '$0{,}8 \\cdot 63 = 50{,}4$ A.' },
      { id: 'm3-l5-e2', type: 'num', q: 'Fusibile con If = 64 A: portata minima Iz per la seconda condizione?', answer: 44.14, unit: 'A', explain: '$64/1{,}45 \\approx 44{,}1$ A.' },
      { id: 'm3-l5-e3', type: 'tf', q: 'La protezione dal sovraccarico copre anche i piccoli sovraccarichi prolungati sotto If.', answer: false, explain: 'Non li copre: vanno evitati in progetto.' },
    ],
    summary: [
      '$I_b \\le I_n \\le I_z$, $I_f \\le 1{,}45 I_z$ (433.2).',
      'Modulari: If = 1,45 In, seconda condizione automatica.',
      'Fusibili e regolabili: verificare con i dati reali.',
      'Evitare carichi continui vicino a In.',
    ],
    exam: [
      { id: 'm3-l5-q1', type: 'mc', q: 'Ib = 30 A, Iz = 36 A. Interruttore?', options: ['25 A', '32 A', '40 A', '50 A'], answer: 1, explain: '$30 \\le 32 \\le 36$.' },
      { id: 'm3-l5-q2', type: 'num', q: 'Iz = 50 A: If massima ammessa?', answer: 72.5, unit: 'A', explain: '$1{,}45 \\cdot 50 = 72{,}5$ A.' },
      { id: 'm3-l5-q3', type: 'tf', q: 'Con un interruttore regolabile si usa Ir al posto di In nella verifica.', answer: true, explain: 'È la corrente di regolazione.' },
      { id: 'm3-l5-q4', type: 'mc', q: 'Perché la seconda condizione è automatica per i magnetotermici modulari?', options: ['Perché If = 1,45 In e In ≤ Iz', 'Perché non hanno termico', 'Perché sono piccoli', 'Non è automatica'], answer: 0, explain: '$I_f = 1{,}45 I_n \\le 1{,}45 I_z$.' },
      { id: 'm3-l5-q5', type: 'mc', q: 'Circuito che scatta dopo ore con un carico costante di 18 A su un 16 A: soluzione corretta?', options: ['Interruttore da 25 A', 'Ridistribuire il carico o aumentare sezione e protezione insieme', 'Togliere il termico', 'Ignorare'], answer: 1, explain: 'Protezione e cavo vanno sempre coordinati.' },
      { id: 'm3-l5-q6', type: 'num', q: 'Interruttore 100 A, Ir = 0,63 In: Ir?', answer: 63, unit: 'A', explain: '$0{,}63 \\cdot 100 = 63$ A.' },
      { id: 'm3-l5-q7', type: 'tf', q: 'Iz da usare è quella nelle reali condizioni di posa.', answer: true, explain: 'Con k1 e k2.' },
    ],
  },
  {
    id: 'm3-l6',
    objectives: [
      'Verificare la tenuta del cavo al cortocircuito: $I^2 t \\le K^2 S^2$ (2007, 434.3.2).',
      'Calcolare la corrente di cortocircuito minima a fondo linea (commento a 533.3).',
      'Capire quando un dispositivo protegge da entrambi i guasti (2007, 435.1).',
    ],
    review: ['Energia specifica; potere di interruzione.'],
    theory: [
      'Per cortocircuiti fino a 5 s la CEI 64-8 (2007, 434.3.2) chiede $I^2 t \\le K^2 S^2$: K = 115 per rame isolato in PVC, 143 per rame isolato in EPR o reticolati. Sotto 0,1 s e con dispositivi limitatori si confronta $K^2 S^2$ con l’$I^2 t$ passante dichiarato dal costruttore.',
      'La verifica va fatta ai due estremi: **Icc massima** (inizio linea) per il potere di interruzione e l’energia passante; **Icc minima** (fondo linea) perché il dispositivo intervenga abbastanza rapidamente.',
      'Commento a 533.3 (2007), con neutro distribuito: $I_{cc,min} = \\dfrac{0{,}8\\, U_0}{1{,}5\\, \\rho\\, (1+m)\\, L / S}$ con ρ = 0,018 Ω·mm²/m (rame a 20 °C), 1,5 per il riscaldamento dei conduttori, 0,8 per il calo di tensione, m rapporto tra resistenza del neutro e della fase.',
      'Se un dispositivo protegge dal sovraccarico e ha potere di interruzione adeguato, protegge anche dal cortocircuito la conduttura a valle (2007, 435.1); vale per i dispositivi limitatori come i magnetotermici modulari.',
    ],
    physics: [
      '$K^2 S^2$ è l’energia che il conduttore può assorbire passando dalla temperatura di servizio a quella massima ammessa in cortocircuito: dipende dal calore specifico e dalla resistività del rame e dalle temperature dell’isolante.',
    ],
    formulas: [
      { tex: 'I^2 t \\le K^2 S^2', meaning: 'Tenuta al cortocircuito (434.3.2)', units: 'A²s; K = 115 (PVC), 143 (EPR)' },
      { tex: 't_{max} = \\left(\\dfrac{K S}{I}\\right)^2', meaning: 'Tempo massimo tollerato dal cavo', units: 's' },
      { tex: 'I_{cc,min} = \\dfrac{0{,}8\\, U_0\\, S}{1{,}5\\, \\rho\\,(1+m)\\, L}', meaning: 'Icc minima fase-neutro a fondo linea (commento 533.3)', units: 'A' },
    ],
    examples: [
      {
        title: 'Quanto resiste un 1,5 mm² in PVC?',
        steps: ['$K^2 S^2 = 115^2 \\cdot 1{,}5^2 \\approx 29\\,756$ A²s.', 'Con 1000 A: $t_{max} = 29\\,756 / 10^6 \\approx 0{,}03$ s.'],
        result: 'Il magnetico deve aprire entro 30 ms: un modulare limitatore lo fa.',
      },
      {
        title: 'Icc minima a fondo linea',
        steps: ['230 V, 2,5 mm², L = 30 m, neutro uguale alla fase (m = 1).', '$I = \\dfrac{0{,}8 \\cdot 230 \\cdot 2{,}5}{1{,}5 \\cdot 0{,}018 \\cdot 2 \\cdot 30} = \\dfrac{460}{1{,}62} \\approx 284$ A.'],
        result: '284 A > 160 A (soglia massima di un C16): intervento magnetico garantito.',
      },
    ],
    site: [
      'Sulle linee molto lunghe con sezioni piccole controlla l’Icc a fondo linea: è il caso in cui il magnetico può non intervenire.',
      'Le linee che derivano da sbarre con Icc elevata (cabine) richiedono attenzione all’energia passante.',
    ],
    mistakes: [
      'Verificare solo l’Icc massima e dimenticare la minima.',
      'Usare K = 143 per un cavo in PVC.',
      'Calcolare la lunghezza dell’anello come L invece di (1+m)·L.',
    ],
    tips: [
      'Formule semplificate: trascurano la reattanza, con errore sensibile oltre 95 mm² (lo dice lo stesso commento).',
      'Il calcolatore «Resistenza dei cavi» dell’app ti aiuta a vedere quanto pesa la lunghezza.',
    ],
    exercises: [
      { id: 'm3-l6-e1', type: 'num', q: 'Cavo 2,5 mm² in PVC: K²S²?', answer: 82656, unit: 'A²s', explain: '$115^2 \\cdot 2{,}5^2 = 82\\,656$ A²s.' },
      { id: 'm3-l6-e2', type: 'num', q: 'Cavo 4 mm² in EPR attraversato da 2 kA: tempo massimo?', answer: 0.0818, unit: 's', explain: '$(143 \\cdot 4/2000)^2 \\approx 0{,}082$ s.' },
      { id: 'm3-l6-e3', type: 'num', q: '230 V, 1,5 mm², 40 m, m = 1: Icc minima a fondo linea (533.3)?', answer: 127.8, unit: 'A', explain: '$0{,}8 \\cdot 230 \\cdot 1{,}5 / (1{,}5 \\cdot 0{,}018 \\cdot 2 \\cdot 40) = 276/2{,}16 \\approx 128$ A.' },
    ],
    summary: [
      '$I^2 t \\le K^2 S^2$; K 115 PVC, 143 EPR (434.3.2).',
      'Icc massima: potere di interruzione ed energia; Icc minima: intervento a fondo linea.',
      'Formula 533.3: 0,8 U0 e 1,5 ρ.',
      '435.1: un limitatore protegge da entrambi.',
    ],
    exam: [
      { id: 'm3-l6-q1', type: 'num', q: 'Cavo 6 mm² in PVC: K²S²?', answer: 476100, unit: 'A²s', explain: '$115^2 \\cdot 36 = 476\\,100$ A²s.' },
      { id: 'm3-l6-q2', type: 'mc', q: 'K per rame isolato in PVC?', options: ['115', '143', '76', '226'], answer: 0, explain: '434.3.2.' },
      { id: 'm3-l6-q3', type: 'num', q: '230 V, 2,5 mm², 50 m, m = 1: Icc minima (533.3)?', answer: 170.4, unit: 'A', explain: '$460/(1{,}5 \\cdot 0{,}018 \\cdot 2 \\cdot 50) = 460/2{,}7 \\approx 170$ A.' },
      { id: 'm3-l6-q4', type: 'tf', q: 'Con Icc minima 170 A un C16 (soglia massima 160 A) interviene magneticamente.', answer: true, explain: '170 > 160 A, con poco margine.' },
      { id: 'm3-l6-q5', type: 'mc', q: 'Nel commento a 533.3 il fattore 1,5 tiene conto di…', options: ['la tolleranza del costruttore', 'il riscaldamento dei conduttori durante il guasto', 'la reattanza', 'il potere di interruzione'], answer: 1, explain: 'Aumento del 50% della resistenza rispetto a 20 °C.' },
      { id: 'm3-l6-q6', type: 'num', q: 'Cavo 1,5 mm² PVC, 3 kA: tempo massimo?', answer: 0.0033, unit: 's', tol: 0.03, explain: '$(115 \\cdot 1{,}5/3000)^2 \\approx 3{,}3$ ms.' },
      { id: 'm3-l6-q7', type: 'tf', q: 'Secondo 435.1 un magnetotermico modulare che protegge dal sovraccarico, con potere adeguato, protegge anche dal cortocircuito.', answer: true, explain: 'È limitatore su tutta la gamma.' },
    ],
  },
  {
    id: 'm3-l7',
    objectives: [
      'Spiegare il funzionamento del differenziale con il toroide.',
      'Interpretare IΔn e la fascia di intervento (dal 50% al 100% di IΔn).',
      'Conoscere i tempi di intervento di un differenziale generale.',
    ],
    review: ['Legge dei nodi: in un circuito sano la corrente sulla fase torna tutta sul neutro.'],
    theory: [
      'Tutti i conduttori attivi (fase e neutro, o fasi e neutro) passano dentro un **toroide** magnetico. Se la somma delle correnti è zero i campi si annullano; se una parte della corrente va verso terra, resta un flusso che induce una tensione in un avvolgimento secondario e fa sganciare l’interruttore.',
      '**IΔn** è la corrente differenziale nominale d’intervento (10, 30, 100, 300, 500 mA…). Il differenziale può intervenire con qualsiasi corrente superiore al 50% di IΔn (2007, nota a 531.2.1.3) e deve intervenire a IΔn.',
      'Tempi massimi per i differenziali di tipo generale (norme di prodotto CEI EN 61008/61009): 0,3 s a IΔn, 0,15 s a 2 IΔn, 0,04 s a 5 IΔn.',
      'Il differenziale **non** protegge dai sovraccarichi né dai cortocircuiti fase-neutro (la somma resta zero): per questo si combina con un magnetotermico (magnetotermico-differenziale) o si coordina con esso.',
      'Il tasto di prova crea una piccola dispersione interna: verifica il meccanismo, non la sensibilità né la terra.',
    ],
    physics: [
      'Il differenziale non «sente» la tensione né la potenza: solo lo squilibrio delle correnti. Per questo protegge anche una persona che tocca la fase stando su un pavimento conduttivo: la corrente che la attraversa va a terra e crea squilibrio.',
      'Non protegge invece chi tocca fase e neutro insieme isolato da terra: la corrente entra ed esce dai conduttori attivi e il toroide non vede differenze.',
    ],
    formulas: [
      { tex: 'I_\\Delta = \\left| \\sum \\vec{I}_{attivi} \\right|', meaning: 'Corrente differenziale (somma vettoriale)', units: 'A' },
      { tex: '0{,}5\\, I_{\\Delta n} < I_{intervento} \\le I_{\\Delta n}', meaning: 'Fascia di intervento', units: 'mA' },
    ],
    examples: [
      {
        title: 'Lettura col tester differenziali',
        steps: ['Differenziale 30 mA, prova a rampa.', 'Interviene a 21 mA: è nella fascia (tra 15 e 30 mA) ✔.', 'Prova a IΔn: tempo 25 ms ≤ 300 ms ✔.'],
        result: 'Differenziale efficiente.',
      },
    ],
    site: [
      'Un differenziale che scatta a 12 mA (sotto il 50%) è troppo sensibile o difettoso; uno che non scatta a 30 mA va sostituito.',
      'Interventi intempestivi: misura la dispersione permanente con una pinza di dispersione su fase+neutro di ogni linea.',
      'Il tasto T va premuto periodicamente (il costruttore indica la frequenza): un meccanismo bloccato non protegge.',
    ],
    mistakes: [
      'Pensare che il tasto T verifichi l’impianto di terra.',
      'Credere che il differenziale protegga dal contatto tra fase e neutro con il corpo isolato da terra.',
      'Far passare il PE dentro il toroide.',
    ],
    tips: [
      'In Italia il differenziale è chiamato spesso «salvavita» dal nome commerciale di uno dei primi modelli.',
      'Il PE non deve mai passare nel toroide: la corrente di guasto tornerebbe dentro e il differenziale non la vedrebbe.',
    ],
    exercises: [
      { id: 'm3-l7-e1', type: 'num', q: 'Differenziale 30 mA: valore minimo della fascia di intervento?', answer: 15, unit: 'mA', explain: '50% di 30 mA.' },
      { id: 'm3-l7-e2', type: 'num', q: 'Fase 8,10 A, neutro 8,07 A: corrente differenziale?', answer: 30, unit: 'mA', explain: '$8{,}10 - 8{,}07 = 0{,}03$ A.' },
      { id: 'm3-l7-e3', type: 'tf', q: 'Un cortocircuito fase-neutro fa intervenire il differenziale.', answer: false, explain: 'La somma delle correnti resta zero.' },
    ],
    summary: [
      'Toroide: rileva la somma delle correnti attive.',
      'Interviene tra 50% e 100% di IΔn (nota 531.2.1.3).',
      'Tipo generale: 0,3 s a IΔn, 0,04 s a 5 IΔn.',
      'Non protegge da sovraccarico e cortocircuito; il PE non passa nel toroide.',
    ],
    exam: [
      { id: 'm3-l7-q1', type: 'mc', q: 'Il differenziale rileva…', options: ['la tensione di rete', 'la differenza tra corrente entrante e uscente nei conduttori attivi', 'la potenza assorbita', 'la temperatura'], answer: 1, explain: 'Somma vettoriale delle correnti.' },
      { id: 'm3-l7-q2', type: 'num', q: 'Differenziale 300 mA: soglia minima della fascia?', answer: 150, unit: 'mA', explain: '50% di IΔn.' },
      { id: 'm3-l7-q3', type: 'num', q: 'Tempo massimo a IΔn per un differenziale generale?', answer: 0.3, unit: 's', explain: '300 ms.' },
      { id: 'm3-l7-q4', type: 'tf', q: 'Il conduttore di protezione deve passare dentro il toroide.', answer: false, explain: 'Annullerebbe la rilevazione della corrente di guasto.' },
      { id: 'm3-l7-q5', type: 'mc', q: 'Il tasto di prova del differenziale verifica…', options: ['la resistenza di terra', 'il meccanismo di sgancio', 'il PE delle prese', 'la sensibilità esatta'], answer: 1, explain: 'Crea uno squilibrio interno.' },
      { id: 'm3-l7-q6', type: 'num', q: 'Tempo massimo a 5 IΔn (tipo generale)?', answer: 40, unit: 'ms', explain: '0,04 s.' },
      { id: 'm3-l7-q7', type: 'tf', q: 'Un differenziale da 30 mA che interviene a 22 mA è nella norma.', answer: true, explain: 'Tra 15 e 30 mA.' },
    ],
  },
  {
    id: 'm3-l8',
    objectives: [
      'Distinguere i differenziali di tipo AC, A, F e B.',
      'Scegliere il tipo in base agli apparecchi alimentati (elettronica, inverter, wallbox).',
      'Capire cosa succede a un differenziale di tipo sbagliato.',
    ],
    review: ['Toroide e corrente differenziale.'],
    theory: [
      '**Tipo AC**: rileva correnti differenziali alternate sinusoidali. **Tipo A**: anche correnti pulsanti unidirezionali (da raddrizzatori monofase) con piccole componenti continue. **Tipo F**: come A, più correnti a frequenze miste generate da inverter monofase (lavatrici, condizionatori, pompe di calore). **Tipo B**: anche correnti continue livellate, tipiche di inverter trifase, alcuni azionamenti e sistemi di ricarica.',
      'Una corrente continua sovrapposta può **saturare** il toroide di un tipo AC o A: il differenziale diventa cieco anche ai guasti normali. Per questo con carichi elettronici si sceglie almeno il tipo A.',
      'Le stazioni di ricarica dei veicoli elettrici richiedono di solito protezione contro le correnti continue: differenziale tipo B, oppure tipo A con un dispositivo di rilevamento della corrente continua dichiarato dal costruttore della wallbox.',
      'I tipi «superiori» comprendono quelli inferiori: un B rileva anche ciò che rileva un A.',
    ],
    physics: [
      'Il toroide funziona come un trasformatore: una corrente continua non induce tensione nel secondario e, se grande, porta il nucleo in saturazione riducendo la sensibilità a tutto il resto. I tipi B usano un’elettronica dedicata (sensori a flusso) per «vedere» la continua.',
    ],
    formulas: [
      { tex: 'AC \\subset A \\subset F,\\quad A \\subset B', meaning: 'I tipi superiori comprendono le forme d’onda dei precedenti', units: '—' },
    ],
    examples: [
      {
        title: 'Lavatrice con motore a inverter',
        steps: ['Un guasto a valle del raddrizzatore produce corrente pulsante con frequenze miste.', 'Un AC potrebbe non vederla; il tipo F è progettato per questa situazione.'],
        result: 'Linea lavatrice e climatizzatore: almeno tipo A, meglio F se indicato dal costruttore.',
      },
    ],
    site: [
      'Leggi il simbolo sul fronte: onda sinusoidale (AC), onda più semionda (A), con la lettera F, oppure con il simbolo di continua (B).',
      'Nei manuali di inverter, pompe di calore e wallbox il costruttore indica il tipo richiesto: rispetta l’indicazione.',
    ],
    mistakes: [
      'Mettere un tipo AC sulla linea di una wallbox.',
      'Pensare che un tipo B serva ovunque «per sicurezza» senza valutare costi e coordinamento.',
      'Ignorare l’indicazione del costruttore dell’apparecchio.',
    ],
    tips: [
      'Un tipo B costa molto più di un A: si usa dove serve davvero.',
      'Il tipo F è stato introdotto proprio per la diffusione degli inverter monofase negli elettrodomestici.',
    ],
    exercises: [
      { id: 'm3-l8-e1', type: 'mc', q: 'Quale tipo rileva anche correnti continue livellate?', options: ['AC', 'A', 'F', 'B'], answer: 3, explain: 'Tipo B.' },
      { id: 'm3-l8-e2', type: 'tf', q: 'Una forte componente continua può saturare il toroide di un tipo AC.', answer: true, explain: 'Il differenziale perde sensibilità.' },
      { id: 'm3-l8-e3', type: 'mc', q: 'Climatizzatore con inverter monofase: tipo suggerito?', options: ['AC', 'F (o A se il costruttore lo ammette)', 'Nessuno', 'Solo B'], answer: 1, explain: 'Frequenze miste da inverter monofase.' },
    ],
    summary: [
      'AC: sinusoidale; A: + pulsante; F: + frequenze miste; B: + continua livellata.',
      'La continua può accecare AC e A.',
      'Wallbox: B o A con rilevatore di continua.',
      'Seguire le indicazioni del costruttore.',
    ],
    exam: [
      { id: 'm3-l8-q1', type: 'mc', q: 'Tipo A rispetto ad AC rileva in più…', options: ['correnti continue livellate', 'correnti pulsanti unidirezionali', 'sovratensioni', 'cortocircuiti'], answer: 1, explain: 'Pulsanti da raddrizzatori monofase.' },
      { id: 'm3-l8-q2', type: 'tf', q: 'Un differenziale di tipo B rileva anche le forme d’onda del tipo A.', answer: true, explain: 'I tipi superiori comprendono i precedenti.' },
      { id: 'm3-l8-q3', type: 'mc', q: 'Inverter trifase con possibili guasti in continua: tipo?', options: ['AC', 'A', 'F', 'B'], answer: 3, explain: 'Continua livellata.' },
      { id: 'm3-l8-q4', type: 'mc', q: 'Perché un tipo AC può essere pericoloso con carichi elettronici?', options: ['Scatta sempre', 'Può non intervenire per saturazione o forme d’onda non rilevate', 'Consuma troppo', 'Non ha il tasto T'], answer: 1, explain: 'Diventa cieco.' },
      { id: 'm3-l8-q5', type: 'tf', q: 'Il tipo F è pensato per inverter monofase.', answer: true, explain: 'Frequenze miste.' },
      { id: 'm3-l8-q6', type: 'mc', q: 'Per una wallbox senza rilevatore di continua integrato serve di solito…', options: ['un tipo AC', 'un tipo B', 'nessun differenziale', 'un fusibile'], answer: 1, explain: 'Protezione contro le correnti continue.' },
      { id: 'm3-l8-q7', type: 'mc', q: 'Dove trovi il tipo richiesto da una pompa di calore?', options: ['Nel manuale d’installazione del costruttore', 'Sul contatore', 'Nel DM 37/08', 'Da nessuna parte'], answer: 0, explain: 'Il costruttore lo indica.' },
    ],
  },
  {
    id: 'm3-l9',
    objectives: [
      'Spiegare differenziali selettivi (S) e ritardati.',
      'Ottenere la selettività tra differenziali in serie (2007, commento a 536.3).',
      'Rispettare i limiti di sicurezza usando i ritardi.',
    ],
    review: ['Fascia di intervento 50–100% IΔn; tempi del tipo generale.'],
    theory: [
      'Con due differenziali in serie, un guasto a valle può far scattare entrambi: si perde tutto l’impianto. Per la **selettività** quello a monte deve essere più lento e meno sensibile.',
      'Il **tipo S** (selettivo) ha un tempo minimo di non intervento: a IΔn non interviene prima di circa 0,13 s e interviene entro 0,5 s (norme di prodotto). I differenziali industriali possono avere ritardi regolabili.',
      'La CEI 64-8 (2007, 536.3 con commento) considera selettivi un tipo S a monte e un tipo generale a valle quando il rapporto tra le IΔn è almeno **3**.',
      'Il ritardo è ammesso dove le regole di sicurezza lo consentono: nei sistemi TT per i circuiti di distribuzione è ammesso un tempo di interruzione fino a 1 s (2007, 413.1.4.2). Non si usano ritardi sui circuiti terminali che richiedono protezione addizionale da 30 mA.',
    ],
    physics: [
      'Selettività significa che le caratteristiche non si sovrappongono: per ogni corrente di guasto, il dispositivo a valle ha già aperto prima che quello a monte arrivi al suo tempo minimo di intervento.',
    ],
    formulas: [
      { tex: '\\dfrac{I_{\\Delta n,monte}}{I_{\\Delta n,valle}} \\ge 3', meaning: 'Selettività con tipo S a monte (commento 536.3)', units: '—' },
    ],
    examples: [
      {
        title: 'Villetta con generale differenziale',
        steps: ['Generale 300 mA tipo S, linee 30 mA tipo generale.', 'Rapporto 300/30 = 10 ≥ 3 ✔.', 'Verifica della terra: $R_E \\le 50/0{,}3 \\approx 167$ Ω.'],
        result: 'Un guasto su una linea fa scattare solo il suo 30 mA.',
      },
    ],
    site: [
      'Se scatta il generale e non la linea guasta, controlla tipo e IΔn dei due dispositivi; se scattano entrambi con correnti di guasto molto alte, verifica i limiti di selettività dichiarati dal costruttore.',
      'I differenziali S hanno spesso una «S» in un quadratino sul fronte.',
    ],
    mistakes: [
      'Due differenziali da 30 mA in serie.',
      'Un S da 100 mA a monte di un 30 mA senza verificare il rapporto (3,3: ok) e la terra con 100 mA.',
      'Usare un tipo S su una linea prese terminale come unica protezione addizionale.',
    ],
    tips: [
      'La selettività differenziale e quella dei magnetotermici sono due problemi separati: vanno verificate entrambe.',
      'Il simulatore «Differenziale in TT» dell’app mostra tempi e tensioni di contatto.',
    ],
    exercises: [
      { id: 'm3-l9-e1', type: 'num', q: 'A valle di un S da 500 mA: IΔn massima del differenziale a valle (rapporto 3)?', answer: 166.7, unit: 'mA', explain: '$500/3 \\approx 167$ mA: si sceglie 100 mA o meno.' },
      { id: 'm3-l9-e2', type: 'tf', q: 'Un tipo S non interviene istantaneamente a IΔn.', answer: true, explain: 'Ha un tempo minimo di non intervento.' },
      { id: 'm3-l9-e3', type: 'num', q: 'TT con generale S 300 mA: RE massima?', answer: 166.7, unit: 'Ω', explain: '$50/0{,}3 \\approx 167$ Ω.' },
    ],
    summary: [
      'Selettività: a monte più lento e meno sensibile.',
      'Tipo S + generale con rapporto IΔn ≥ 3 (commento 536.3).',
      'Ritardi ammessi nei circuiti di distribuzione (TT fino a 1 s).',
      'Terra verificata con l’IΔn più alta.',
    ],
    exam: [
      { id: 'm3-l9-q1', type: 'tf', q: 'Due differenziali istantanei da 30 mA in serie sono selettivi.', answer: false, explain: 'Possono scattare insieme.' },
      { id: 'm3-l9-q2', type: 'mc', q: 'Generale S da 300 mA: a valle si può mettere…', options: ['300 mA S', '30 mA tipo generale', '500 mA', '1 A'], answer: 1, explain: 'Rapporto 10 ≥ 3.' },
      { id: 'm3-l9-q3', type: 'num', q: 'Rapporto tra IΔn di un S 100 mA e un 30 mA a valle?', answer: 3.33, unit: '', explain: '$100/30 \\approx 3{,}3 \\ge 3$.' },
      { id: 'm3-l9-q4', type: 'mc', q: 'Il tempo di interruzione fino a 1 s nel TT è ammesso per…', options: ['i circuiti terminali prese', 'i circuiti di distribuzione', 'tutti i circuiti', 'nessuno'], answer: 1, explain: '413.1.4.2.' },
      { id: 'm3-l9-q5', type: 'tf', q: 'La verifica della resistenza di terra in TT si fa con l’IΔn più alta tra i differenziali in serie.', answer: true, explain: 'Anche il generale deve proteggere.' },
      { id: 'm3-l9-q6', type: 'mc', q: 'Cosa garantisce un tipo S?', options: ['Interviene prima di tutti', 'Un tempo minimo di non intervento', 'Protezione dalle sovratensioni', 'Rileva la continua'], answer: 1, explain: 'Ritardo minimo.' },
      { id: 'm3-l9-q7', type: 'num', q: 'TT con generale S 500 mA: RE massima?', answer: 100, unit: 'Ω', explain: '$50/0{,}5 = 100$ Ω.' },
    ],
  },
];
