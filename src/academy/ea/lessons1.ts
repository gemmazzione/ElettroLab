import type { Lesson } from './types';

/** Modulo 1, lezioni 1–7. Valori fisici di riferimento: rame a 20 °C ρ = 0,0172 Ω·mm²/m, α = 0,00393 1/°C. */
export const LESSONS_1: Lesson[] = [
  {
    id: 'm1-l1',
    objectives: [
      'Distinguere carica, corrente e tensione e le loro unità di misura.',
      'Calcolare la carica che attraversa un conduttore con $Q = I \\cdot t$.',
      'Capire che cosa misura il voltmetro e perché si collega in parallelo.',
      'Conoscere il verso convenzionale della corrente.',
    ],
    review: ['È la prima lezione: serve solo sapere che la materia è fatta di atomi, con un nucleo positivo ed elettroni negativi attorno.'],
    theory: [
      'La **carica elettrica** è una proprietà delle particelle: gli elettroni hanno carica negativa, i protoni positiva. La carica di un elettrone vale $e = 1{,}602 \\cdot 10^{-19}$ C. L\'unità è il coulomb (C): servono circa $6{,}24 \\cdot 10^{18}$ elettroni per fare un coulomb.',
      'Nei metalli alcuni elettroni (elettroni liberi) non sono legati al singolo atomo e possono muoversi nel reticolo. Quando li spinge una differenza di potenziale si muovono in modo ordinato: questo movimento è la **corrente elettrica**.',
      'L\'**intensità di corrente** è la quantità di carica che attraversa una sezione del conduttore in un secondo: $I = Q / t$. Si misura in ampere (A): 1 A = 1 C/s.',
      'La **tensione** (differenza di potenziale) è il lavoro che il campo elettrico compie per spostare una carica unitaria da un punto all\'altro: $V = W / Q$. Si misura in volt (V): 1 V = 1 J/C. La tensione esiste sempre **tra due punti**: dire «il filo ha 230 V» ha senso solo indicando rispetto a cosa (neutro, terra, un\'altra fase).',
      'Per convenzione il verso della corrente è quello in cui si muoverebbero le cariche positive: dal morsetto + al morsetto − nel circuito esterno. Gli elettroni si muovono in verso opposto. Nei calcoli si usa sempre il verso convenzionale.',
    ],
    physics: [
      'Gli elettroni in un cavo si muovono lentamente (velocità di deriva dell\'ordine del decimo di millimetro al secondo), ma il «segnale» si propaga quasi alla velocità della luce: quando si chiude l\'interruttore il campo elettrico si stabilisce lungo tutto il conduttore e mette in moto subito tutti gli elettroni, come in un tubo già pieno d\'acqua.',
      'La tensione è come il dislivello in un impianto idraulico: non è l\'acqua che scorre, ma ciò che la spinge. Senza un percorso chiuso (circuito) la tensione c\'è ma la corrente no.',
    ],
    diagram: 'basic',
    diagramCaption: 'Circuito elementare: generatore, utilizzatore, voltmetro in parallelo e amperometro in serie.',
    formulas: [
      { tex: 'I = \\dfrac{Q}{t}', meaning: 'Corrente come carica nell\'unità di tempo', units: 'I in A, Q in C, t in s' },
      { tex: 'V = \\dfrac{W}{Q}', meaning: 'Tensione come lavoro per unità di carica', units: 'V in V, W in J, Q in C' },
      { tex: 'Q = n \\cdot e', meaning: 'Carica di n elettroni', units: 'e = 1,602·10⁻¹⁹ C' },
    ],
    examples: [
      {
        title: 'Carica trasportata da una corrente',
        steps: ['Una corrente di 2 A circola per 10 s.', '$Q = I \\cdot t = 2 \\cdot 10 = 20$ C.'],
        result: 'Attraverso il conduttore passano 20 C, cioè circa $1{,}25 \\cdot 10^{20}$ elettroni.',
      },
      {
        title: 'Lavoro fatto da una batteria',
        steps: ['Una batteria da 12 V sposta una carica di 5 C nel circuito.', '$W = V \\cdot Q = 12 \\cdot 5 = 60$ J.'],
        result: 'La batteria cede 60 J all\'utilizzatore.',
      },
    ],
    site: [
      'Il voltmetro (o il multimetro in funzione V) si collega **in parallelo** ai due punti tra cui si vuole la tensione: per esempio tra fase e neutro di una presa.',
      'La corrente si misura in serie (l\'amperometro diventa parte del circuito) oppure, in pratica, con la **pinza amperometrica** che abbraccia un solo conduttore senza interrompere il circuito.',
      'Una tensione fase-terra di 230 V e una fase-neutro di 230 V sono due misure diverse: nei sistemi TT il neutro è a terra in cabina, quindi fase-terra e fase-neutro sono simili, ma un neutro interrotto o un guasto le rendono diverse.',
    ],
    mistakes: [
      'Misurare la corrente con il multimetro collegato in parallelo come per la tensione: si crea un cortocircuito attraverso lo strumento (e si brucia il fusibile del multimetro, o peggio).',
      'Dire «c\'è tensione sul filo» senza precisare rispetto a cosa.',
      'Pensare che la corrente «si consumi» nell\'utilizzatore: la corrente che entra è uguale a quella che esce; si consuma energia, non carica.',
    ],
    tips: [
      'Il nome «volt» viene da Alessandro Volta, che nel 1799 costruì la pila; «ampere» da André-Marie Ampère.',
      'Un fulmine trasporta una carica dell\'ordine di qualche coulomb, ma in pochi microsecondi: per questo la corrente raggiunge decine di migliaia di ampere.',
    ],
    exercises: [
      { id: 'm1-l1-e1', type: 'num', q: 'Una corrente di 0,5 A circola per 2 minuti. Quanta carica attraversa il conduttore?', answer: 60, unit: 'C', explain: '$t = 2 \\cdot 60 = 120$ s; $Q = 0{,}5 \\cdot 120 = 60$ C.' },
      { id: 'm1-l1-e2', type: 'num', q: 'In 4 s passano 32 C. Quanto vale la corrente?', answer: 8, unit: 'A', explain: '$I = Q/t = 32/4 = 8$ A.' },
      { id: 'm1-l1-e3', type: 'num', q: 'Una pila da 9 V sposta 3 C. Quanta energia cede?', answer: 27, unit: 'J', explain: '$W = V \\cdot Q = 9 \\cdot 3 = 27$ J.' },
    ],
    summary: [
      'Carica in coulomb (C), corrente in ampere (A = C/s), tensione in volt (V = J/C).',
      'La tensione è sempre tra due punti; la corrente scorre solo in un circuito chiuso.',
      'Voltmetro in parallelo, amperometro in serie o pinza amperometrica.',
      'Verso convenzionale: da + a − nel circuito esterno.',
    ],
    exam: [
      { id: 'm1-l1-q1', type: 'mc', q: 'Qual è l\'unità di misura della tensione?', options: ['Ampere', 'Volt', 'Coulomb', 'Ohm'], answer: 1, explain: 'La tensione si misura in volt: 1 V = 1 J/C.' },
      { id: 'm1-l1-q2', type: 'mc', q: '1 ampere corrisponde a…', options: ['1 coulomb al secondo', '1 joule al secondo', '1 volt per ohm al quadrato', '1 elettrone al secondo'], answer: 0, explain: '$I = Q/t$: 1 A = 1 C/s.' },
      { id: 'm1-l1-q3', type: 'tf', q: 'Il voltmetro si collega in serie al carico.', answer: false, explain: 'Il voltmetro si collega in parallelo, tra i due punti di cui si vuole la differenza di potenziale.' },
      { id: 'm1-l1-q4', type: 'num', q: 'Una corrente di 3 A circola per 1 minuto. Quanta carica passa?', answer: 180, unit: 'C', explain: '$Q = I \\cdot t = 3 \\cdot 60 = 180$ C.' },
      { id: 'm1-l1-q5', type: 'tf', q: 'In un circuito aperto può esserci tensione tra i due capi dell\'interruzione anche se non scorre corrente.', answer: true, explain: 'La tensione esiste anche senza corrente: è la «spinta». Per esempio ai capi di un interruttore aperto c\'è la tensione di rete.' },
      { id: 'm1-l1-q6', type: 'mc', q: 'Per misurare la corrente di un utilizzatore senza interrompere il circuito si usa…', options: ['il voltmetro in parallelo', 'la pinza amperometrica attorno a un solo conduttore', 'la pinza attorno a fase e neutro insieme', 'l\'ohmmetro'], answer: 1, explain: 'La pinza misura il campo magnetico della corrente in un conduttore. Attorno a fase e neutro insieme le correnti si compensano e la lettura è (quasi) zero.' },
      { id: 'm1-l1-q7', type: 'num', q: 'Un generatore da 230 V sposta una carica di 10 C. Quanto lavoro compie?', answer: 2300, unit: 'J', explain: '$W = V \\cdot Q = 230 \\cdot 10 = 2300$ J.' },
    ],
  },
  {
    id: 'm1-l2',
    objectives: [
      'Applicare la legge di Ohm $V = R \\cdot I$ nelle tre forme.',
      'Capire che cos\'è la resistenza e la conduttanza.',
      'Distinguere componenti ohmici e non ohmici.',
    ],
    review: ['Tensione in volt (la spinta), corrente in ampere (il flusso di carica). Voltmetro in parallelo, amperometro in serie.'],
    theory: [
      'Gli elettroni che si muovono nel conduttore urtano contro gli atomi del reticolo e perdono energia: il materiale si oppone al passaggio della corrente. Questa opposizione è la **resistenza** $R$, misurata in ohm (Ω).',
      'Georg Ohm verificò che, per molti conduttori a temperatura costante, la corrente è proporzionale alla tensione applicata: $I = V / R$. È la **legge di Ohm**. Le tre forme equivalenti sono $V = R I$, $I = V/R$, $R = V/I$.',
      'L\'inverso della resistenza è la **conduttanza** $G = 1/R$, misurata in siemens (S). Più è alta la conduttanza, più facilmente passa la corrente.',
      'Un componente si dice **ohmico** se la sua resistenza non dipende da tensione e corrente (un resistore a temperatura costante). Molti componenti non lo sono: il filamento di una lampada a incandescenza ha una resistenza a freddo molto più bassa che a caldo, un diodo conduce in un verso solo.',
    ],
    physics: [
      'Raddoppiando la tensione si raddoppia il campo elettrico nel conduttore e quindi la velocità media degli elettroni: la corrente raddoppia. Questo vale finché la temperatura (e quindi il «disordine» del reticolo) resta costante.',
      'La resistenza del corpo umano non è fissa: dipende dall\'umidità della pelle, dalla superficie di contatto, dal percorso e dalla tensione stessa. Per questo la pericolosità dipende soprattutto dalla corrente che attraversa il corpo.',
    ],
    diagram: 'basic',
    diagramCaption: 'Un resistore alimentato: misurando V e I si ricava R = V / I.',
    formulas: [
      { tex: 'V = R \\cdot I', meaning: 'Legge di Ohm', units: 'V in V, R in Ω, I in A' },
      { tex: 'G = \\dfrac{1}{R}', meaning: 'Conduttanza', units: 'G in S (siemens), R in Ω' },
    ],
    examples: [
      {
        title: 'Corrente di una resistenza di riscaldamento',
        steps: ['Una resistenza da 23 Ω è alimentata a 230 V.', '$I = V/R = 230/23 = 10$ A.'],
        result: 'Assorbe 10 A: su una presa da 10 A è al limite.',
      },
      {
        title: 'Ricavare la resistenza da una misura',
        steps: ['Su un carico si misurano 230 V e 2,3 A.', '$R = V/I = 230/2{,}3 = 100$ Ω.'],
        result: 'La resistenza equivalente del carico a quella temperatura è 100 Ω.',
      },
    ],
    site: [
      'Con il multimetro in funzione Ω si misura la resistenza **solo a circuito non alimentato**: lo strumento usa una sua piccola corrente, e una tensione esterna falsa la misura o danneggia lo strumento.',
      'Misurando a freddo la resistenza di un elemento riscaldante si trova un valore che, con la legge di Ohm, dà la corrente di regime con buona approssimazione; per una lampada a incandescenza no, perché la sua resistenza a caldo è molte volte più alta.',
    ],
    mistakes: [
      'Usare la legge di Ohm con la tensione in kV e la resistenza in Ω senza convertire.',
      'Misurare la resistenza su un circuito in tensione.',
      'Pensare che la resistenza di una lampada misurata a freddo dia la sua corrente di funzionamento.',
    ],
    tips: [
      'Il picco di corrente all\'accensione delle lampade a incandescenza, dovuto al filamento freddo, era una causa frequente della loro rottura proprio all\'accensione.',
      'Un modo per ricordare la legge: il triangolo con V in alto e R, I in basso; copri la grandezza cercata e leggi l\'operazione.',
    ],
    exercises: [
      { id: 'm1-l2-e1', type: 'num', q: 'Quale corrente assorbe una resistenza da 46 Ω a 230 V?', answer: 5, unit: 'A', explain: '$I = 230/46 = 5$ A.' },
      { id: 'm1-l2-e2', type: 'num', q: 'Una corrente di 0,2 A attraversa un resistore da 60 Ω. Che tensione c\'è ai suoi capi?', answer: 12, unit: 'V', explain: '$V = R I = 60 \\cdot 0{,}2 = 12$ V.' },
      { id: 'm1-l2-e3', type: 'num', q: 'Qual è la conduttanza di un resistore da 50 Ω?', answer: 0.02, unit: 'S', explain: '$G = 1/50 = 0{,}02$ S = 20 mS.' },
    ],
    summary: [
      'Legge di Ohm: $V = R I$ (componenti ohmici, temperatura costante).',
      'Resistenza in ohm, conduttanza $G = 1/R$ in siemens.',
      'La resistenza si misura a circuito non alimentato.',
      'Molti componenti reali non sono ohmici (filamenti, diodi).',
    ],
    exam: [
      { id: 'm1-l2-q1', type: 'num', q: 'Una stufa da 23 Ω è collegata a 230 V. Quale corrente assorbe?', answer: 10, unit: 'A', explain: '$I = V/R = 230/23 = 10$ A.' },
      { id: 'm1-l2-q2', type: 'num', q: 'Su un carico si misurano 12 V e 0,5 A. Quanto vale la sua resistenza?', answer: 24, unit: 'Ω', explain: '$R = V/I = 12/0{,}5 = 24$ Ω.' },
      { id: 'm1-l2-q3', type: 'tf', q: 'Si può misurare la resistenza di un circuito anche mentre è alimentato.', answer: false, explain: 'L\'ohmmetro inietta una sua corrente: con il circuito in tensione la misura è falsata e lo strumento rischia danni.' },
      { id: 'm1-l2-q4', type: 'mc', q: 'Raddoppiando la tensione su un resistore ohmico, la corrente…', options: ['dimezza', 'resta uguale', 'raddoppia', 'quadruplica'], answer: 2, explain: 'Con R costante la corrente è proporzionale alla tensione.' },
      { id: 'm1-l2-q5', type: 'mc', q: 'L\'unità della conduttanza è…', options: ['ohm', 'siemens', 'henry', 'farad'], answer: 1, explain: '$G = 1/R$ si misura in siemens (S).' },
      { id: 'm1-l2-q6', type: 'tf', q: 'Il filamento di una lampada a incandescenza ha una resistenza a freddo più bassa che a caldo.', answer: true, explain: 'La resistenza dei metalli cresce con la temperatura: a freddo il filamento ha una resistenza molto minore, da qui il picco all\'accensione.' },
      { id: 'm1-l2-q7', type: 'num', q: 'Quale tensione serve per far circolare 2 mA in un resistore da 4,7 kΩ?', answer: 9.4, unit: 'V', explain: '$V = 4700 \\cdot 0{,}002 = 9{,}4$ V.' },
    ],
  },
  {
    id: 'm1-l3',
    objectives: [
      'Calcolare la resistenza di un conduttore con $R = \\rho L / S$.',
      'Conoscere la resistività di rame e alluminio.',
      'Tenere conto della temperatura con il coefficiente α.',
      'Calcolare la resistenza dell\'anello andata-ritorno di una linea.',
    ],
    review: ['Legge di Ohm $V = RI$: a parità di corrente, più resistenza significa più tensione persa sul componente.'],
    theory: [
      'La resistenza di un conduttore dipende da tre fattori: il **materiale**, la **lunghezza** e la **sezione**. Raddoppiando la lunghezza raddoppia; raddoppiando la sezione dimezza.',
      'Il materiale è descritto dalla **resistività** ρ. Per il rame a 20 °C vale circa $0{,}0172\\ \\Omega\\cdot\\text{mm}^2/\\text{m}$ (cioè $1{,}72\\cdot 10^{-8}\\ \\Omega\\cdot\\text{m}$); per l\'alluminio circa $0{,}0282\\ \\Omega\\cdot\\text{mm}^2/\\text{m}$. L\'unità pratica Ω·mm²/m permette di usare la sezione in mm² e la lunghezza in metri.',
      'L\'inverso della resistività è la **conduttività** $\\sigma = 1/\\rho$: per il rame circa $58\\ \\text{m}/(\\Omega\\cdot\\text{mm}^2)$.',
      'La resistività dei metalli cresce con la temperatura: $R_T = R_{20}\\,[1 + \\alpha\\,(T - 20)]$, con $\\alpha \\approx 0{,}00393\\ \\text{°C}^{-1}$ per il rame. Un cavo che lavora a 70 °C ha una resistenza circa il 20% più alta che a 20 °C.',
      'Una linea monofase ha due conduttori percorsi dalla stessa corrente (fase e neutro): la resistenza da considerare per la caduta di tensione è quella dell\'**anello**, cioè $2L$.',
    ],
    physics: [
      'Più lungo è il conduttore, più urti subiscono gli elettroni lungo il percorso; più grande è la sezione, più «corsie» parallele hanno a disposizione. Da qui la proporzionalità diretta con L e inversa con S.',
      'Con la temperatura gli atomi del reticolo vibrano di più e ostacolano maggiormente il moto degli elettroni: la resistenza aumenta.',
    ],
    diagram: 'cable',
    diagramCaption: 'Linea monofase: la corrente va sulla fase e torna sul neutro, la lunghezza elettrica è 2L.',
    formulas: [
      { tex: 'R = \\rho \\dfrac{L}{S}', meaning: 'Resistenza di un conduttore', units: 'ρ in Ω·mm²/m, L in m, S in mm², R in Ω' },
      { tex: 'R_T = R_{20}\\,[1 + \\alpha\\,(T - 20)]', meaning: 'Variazione con la temperatura', units: 'α in 1/°C, T in °C' },
      { tex: 'R_{anello} = \\rho \\dfrac{2L}{S}', meaning: 'Linea monofase (fase + neutro della stessa sezione)', units: 'come sopra' },
    ],
    examples: [
      {
        title: 'Resistenza di 30 m di cavo da 2,5 mm²',
        steps: ['Un conduttore: $R = 0{,}0172 \\cdot 30 / 2{,}5 = 0{,}206$ Ω.', 'Anello fase + neutro: $2 \\cdot 0{,}206 = 0{,}413$ Ω.'],
        result: 'A 20 °C l\'anello vale circa 0,41 Ω.',
      },
      {
        title: 'Lo stesso cavo a 70 °C',
        steps: ['$R_{70} = 0{,}413 \\cdot [1 + 0{,}00393 \\cdot (70 - 20)] = 0{,}413 \\cdot 1{,}197$.', '$R_{70} \\approx 0{,}494$ Ω.'],
        result: 'A temperatura di esercizio l\'anello vale circa 0,49 Ω: quasi il 20% in più.',
      },
    ],
    site: [
      'Le linee lunghe (giardini, box, capannoni) hanno resistenze importanti: per contenere la caduta di tensione si aumenta la sezione, non solo per la portata.',
      'Un cavo d\'alluminio, a parità di resistenza, deve avere una sezione circa 1,6 volte quella del rame ($0{,}0282/0{,}0172 \\approx 1{,}64$).',
      'La misura della continuità del PE con il milliohmetro dà valori che si possono confrontare con $\\rho L/S$: un valore molto più alto indica un morsetto allentato o una giunzione difettosa.',
    ],
    mistakes: [
      'Dimenticare il ritorno: usare L invece di 2L per una linea monofase.',
      'Usare ρ in Ω·m con la sezione in mm² (errore di un fattore un milione).',
      'Fare i calcoli a 20 °C quando il cavo lavora caldo: la resistenza reale è più alta.',
    ],
    tips: [
      'Il rame elettrolitico ricotto è il riferimento internazionale (IACS) della conducibilità: si dice «100% IACS».',
      'I conduttori di alluminio richiedono morsetti adatti: l\'ossido superficiale è isolante e il metallo «scorre» sotto pressione, allentando il serraggio nel tempo.',
    ],
    exercises: [
      { id: 'm1-l3-e1', type: 'num', q: 'Resistenza di un conduttore di rame da 1,5 mm² lungo 20 m (20 °C)?', answer: 0.2293, unit: 'Ω', explain: '$R = 0{,}0172 \\cdot 20/1{,}5 = 0{,}229$ Ω.' },
      { id: 'm1-l3-e2', type: 'num', q: 'Resistenza dell\'anello di una linea monofase in rame da 4 mm², lunga 50 m (20 °C)?', answer: 0.43, unit: 'Ω', explain: '$R = 0{,}0172 \\cdot 100/4 = 0{,}43$ Ω.' },
      { id: 'm1-l3-e3', type: 'num', q: 'Un conduttore di rame vale 1 Ω a 20 °C. Quanto vale a 60 °C?', answer: 1.157, unit: 'Ω', explain: '$1 \\cdot [1 + 0{,}00393 \\cdot 40] = 1{,}157$ Ω.' },
    ],
    summary: [
      '$R = \\rho L/S$: cresce con la lunghezza, cala con la sezione.',
      'Rame ≈ 0,0172, alluminio ≈ 0,0282 Ω·mm²/m a 20 °C.',
      'La resistenza dei metalli aumenta con la temperatura (rame circa +0,4% per °C).',
      'Nelle linee monofase si considera l\'anello 2L.',
    ],
    exam: [
      { id: 'm1-l3-q1', type: 'num', q: 'Resistenza di 100 m di conduttore di rame da 10 mm² a 20 °C?', answer: 0.172, unit: 'Ω', explain: '$R = 0{,}0172 \\cdot 100/10 = 0{,}172$ Ω.' },
      { id: 'm1-l3-q2', type: 'mc', q: 'Se si raddoppia la sezione di un conduttore, la sua resistenza…', options: ['raddoppia', 'dimezza', 'resta uguale', 'si riduce a un quarto'], answer: 1, explain: 'R è inversamente proporzionale alla sezione.' },
      { id: 'm1-l3-q3', type: 'tf', q: 'La resistenza di un conduttore di rame aumenta con la temperatura.', answer: true, explain: 'Il coefficiente α del rame è positivo (≈ 0,00393 1/°C).' },
      { id: 'm1-l3-q4', type: 'mc', q: 'Per la caduta di tensione di una linea monofase lunga L si usa la lunghezza…', options: ['L', '2L', 'L/2', '√3·L'], answer: 1, explain: 'La corrente percorre fase e neutro: la lunghezza elettrica dell\'anello è 2L.' },
      { id: 'm1-l3-q5', type: 'num', q: 'Anello di una linea monofase in rame da 2,5 mm², lunga 25 m, a 20 °C?', answer: 0.344, unit: 'Ω', explain: '$R = 0{,}0172 \\cdot 50/2{,}5 = 0{,}344$ Ω.' },
      { id: 'm1-l3-q6', type: 'mc', q: 'Quale materiale ha resistività più alta?', options: ['Rame', 'Alluminio', 'Sono uguali', 'Dipende solo dalla sezione'], answer: 1, explain: 'Alluminio ≈ 0,0282 contro rame ≈ 0,0172 Ω·mm²/m.' },
      { id: 'm1-l3-q7', type: 'num', q: 'Un avvolgimento in rame misura 2 Ω a 20 °C. Quanto vale a 70 °C?', answer: 2.393, unit: 'Ω', explain: '$2 \\cdot [1 + 0{,}00393 \\cdot 50] = 2{,}393$ Ω.' },
    ],
  },
  {
    id: 'm1-l4',
    objectives: [
      'Calcolare la potenza con $P = VI$, $P = RI^2$, $P = V^2/R$.',
      'Spiegare l\'effetto Joule e perché scalda cavi e morsetti.',
      'Capire perché un morsetto allentato può bruciare senza far intervenire le protezioni.',
    ],
    review: ['Legge di Ohm $V = RI$ e resistenza dei cavi $R = \\rho L/S$.'],
    theory: [
      'La **potenza** è l\'energia trasformata nell\'unità di tempo. In un componente percorso dalla corrente I con tensione V ai capi: $P = V \\cdot I$, in watt (W = J/s).',
      'Combinando con la legge di Ohm si ottengono altre due forme utili: $P = R I^2$ (comoda per i conduttori, di cui si conosce la corrente) e $P = V^2/R$ (comoda per gli utilizzatori alimentati a tensione nota).',
      'In un resistore tutta la potenza diventa calore: è l\'**effetto Joule**. L\'energia termica prodotta in un tempo t è $Q = R I^2 t$.',
      'Nei cavi l\'effetto Joule è una perdita: scalda il conduttore e l\'isolante. La **portata** di un cavo è proprio la corrente che lo porta alla massima temperatura ammessa dal suo isolante.',
      'La dipendenza dal **quadrato** della corrente è decisiva: raddoppiando la corrente il calore prodotto quadruplica.',
    ],
    physics: [
      'Gli urti degli elettroni con il reticolo trasferiscono energia agli atomi, che vibrano di più: la temperatura sale. Il calore si disperde verso l\'ambiente; la temperatura si stabilizza quando calore prodotto e calore disperso si equivalgono.',
      'In un morsetto allentato la resistenza di contatto è concentrata in un punto piccolo, che disperde poco: anche pochi watt possono portarlo a temperature altissime, fino a carbonizzare l\'isolante.',
    ],
    diagram: 'basic',
    diagramCaption: 'La potenza assorbita dall\'utilizzatore è il prodotto della tensione ai suoi capi per la corrente.',
    formulas: [
      { tex: 'P = V \\cdot I', meaning: 'Potenza elettrica', units: 'P in W, V in V, I in A' },
      { tex: 'P = R \\cdot I^2 = \\dfrac{V^2}{R}', meaning: 'Forme con la legge di Ohm', units: 'R in Ω' },
      { tex: 'Q = R \\cdot I^2 \\cdot t', meaning: 'Calore per effetto Joule', units: 'Q in J, t in s' },
    ],
    examples: [
      {
        title: 'Corrente di un bollitore',
        steps: ['Bollitore da 2000 W a 230 V.', '$I = P/V = 2000/230 = 8{,}7$ A.', '$R = V^2/P = 230^2/2000 = 26{,}5$ Ω.'],
        result: 'Assorbe 8,7 A; la sua resistenza a caldo è circa 26,5 Ω.',
      },
      {
        title: 'Morsetto allentato',
        steps: ['Un morsetto ha una resistenza di contatto di 0,05 Ω e porta 16 A.', '$P = R I^2 = 0{,}05 \\cdot 16^2 = 12{,}8$ W.'],
        result: '12,8 W concentrati in pochi millimetri: il morsetto si surriscalda, mentre il magnetotermico vede solo 16 A e non interviene.',
      },
    ],
    site: [
      'Serrare i morsetti alla coppia indicata dal costruttore: è la prevenzione più efficace dei punti caldi nei quadri.',
      'Un morsetto che annerisce o una presa che si scalda indicano una resistenza di contatto elevata; la termografia li trova prima che diventino un incendio.',
      'Le prese multiple e le ciabatte sovraccaricate scaldano proprio per $R I^2$: la corrente totale di tutti gli apparecchi passa nei loro contatti.',
    ],
    mistakes: [
      'Pensare che il magnetotermico protegga dai punti caldi: interviene sulla corrente, non sulla temperatura di un singolo morsetto.',
      'Calcolare la potenza persa nel cavo con la tensione di rete ($V^2/R$) invece che con la corrente ($R I^2$).',
      'Dimenticare che la potenza cresce col quadrato della corrente.',
    ],
    tips: [
      'Perché un morsetto può bruciare senza far scattare il magnetotermico? Perché il calore dipende dalla resistenza di contatto, non dalla corrente totale: con 16 A normali, 0,05 Ω di contatto dissipano quasi 13 W in un punto minuscolo.',
      'James Prescott Joule misurò l\'equivalenza tra lavoro meccanico e calore nel 1840 circa: da lui prende il nome l\'unità dell\'energia.',
    ],
    exercises: [
      { id: 'm1-l4-e1', type: 'num', q: 'Una lampada assorbe 0,26 A a 230 V. Quanta potenza assorbe?', answer: 59.8, unit: 'W', explain: '$P = 230 \\cdot 0{,}26 = 59{,}8$ W.' },
      { id: 'm1-l4-e2', type: 'num', q: 'Potenza persa in un anello di 0,4 Ω percorso da 20 A?', answer: 160, unit: 'W', explain: '$P = 0{,}4 \\cdot 20^2 = 160$ W.' },
      { id: 'm1-l4-e3', type: 'num', q: 'Corrente di uno scaldabagno da 1200 W a 230 V?', answer: 5.217, unit: 'A', explain: '$I = 1200/230 = 5{,}22$ A.' },
    ],
    summary: [
      '$P = VI = RI^2 = V^2/R$, in watt.',
      'Effetto Joule: $Q = R I^2 t$; il calore cresce col quadrato della corrente.',
      'La portata dei cavi è limitata dal riscaldamento dell\'isolante.',
      'Un morsetto allentato è una resistenza concentrata: punto caldo invisibile alle protezioni.',
    ],
    exam: [
      { id: 'm1-l4-q1', type: 'num', q: 'Un forno da 3000 W a 230 V: quale corrente assorbe?', answer: 13.04, unit: 'A', explain: '$I = 3000/230 = 13{,}0$ A.' },
      { id: 'm1-l4-q2', type: 'mc', q: 'Se la corrente in un cavo raddoppia, il calore prodotto…', options: ['raddoppia', 'quadruplica', 'dimezza', 'resta uguale'], answer: 1, explain: '$P = R I^2$: con 2I la potenza è 4 volte.' },
      { id: 'm1-l4-q3', type: 'num', q: 'Potenza dissipata da una resistenza di contatto di 0,1 Ω percorsa da 10 A?', answer: 10, unit: 'W', explain: '$P = 0{,}1 \\cdot 10^2 = 10$ W.' },
      { id: 'm1-l4-q4', type: 'tf', q: 'Il magnetotermico interviene se un morsetto si surriscalda per un contatto allentato, anche se la corrente resta normale.', answer: false, explain: 'Il magnetotermico misura la corrente del circuito, non la temperatura dei morsetti.' },
      { id: 'm1-l4-q5', type: 'num', q: 'Resistenza a caldo di una stufa da 1150 W a 230 V?', answer: 46, unit: 'Ω', explain: '$R = V^2/P = 52900/1150 = 46$ Ω.' },
      { id: 'm1-l4-q6', type: 'num', q: 'Quanto calore produce una resistenza di 10 Ω percorsa da 2 A per 60 s?', answer: 2400, unit: 'J', explain: '$Q = 10 \\cdot 4 \\cdot 60 = 2400$ J.' },
      { id: 'm1-l4-q7', type: 'mc', q: 'La portata di un cavo è limitata principalmente da…', options: ['la tensione nominale', 'la temperatura massima ammessa dall\'isolante', 'il colore della guaina', 'la frequenza'], answer: 1, explain: 'L\'effetto Joule scalda il conduttore: la portata è la corrente che lo porta alla temperatura massima dell\'isolante.' },
    ],
  },
  {
    id: 'm1-l5',
    objectives: [
      'Distinguere potenza (kW) ed energia (kWh).',
      'Calcolare consumi e costi con $E = P \\cdot t$.',
      'Convertire tra joule e kilowattora.',
    ],
    review: ['Potenza $P = VI$ in watt: quanta energia al secondo.'],
    theory: [
      'L\'**energia** è la potenza moltiplicata per il tempo: $E = P \\cdot t$. Nel Sistema Internazionale si misura in joule (J = W·s), ma per gli impianti si usa il **kilowattora** (kWh): l\'energia di 1 kW per un\'ora.',
      '$1\\ \\text{kWh} = 1000\\ \\text{W} \\cdot 3600\\ \\text{s} = 3{,}6\\ \\text{MJ}$.',
      'Il contatore misura l\'energia (kWh) consumata; la **potenza impegnata** del contratto (per esempio 3 o 6 kW) è invece il limite di potenza istantanea prelevabile. Sono grandezze diverse: un frigorifero da 150 W non supera mai la potenza impegnata, ma acceso tutto l\'anno consuma molti kWh.',
      'Il costo dell\'energia si stima moltiplicando i kWh per il prezzo unitario; la bolletta reale ha anche quote fisse e oneri che non dipendono dai kWh.',
    ],
    physics: [
      'La potenza è la «velocità» con cui si trasforma energia; l\'energia è la quantità totale trasformata. Come la velocità di un\'auto (km/h) e i chilometri percorsi (km).',
      'Gli apparecchi in standby assorbono potenze piccole ma per migliaia di ore all\'anno: l\'energia totale non è trascurabile.',
    ],
    formulas: [
      { tex: 'E = P \\cdot t', meaning: 'Energia', units: 'E in Wh (P in W, t in h) oppure J (P in W, t in s)' },
      { tex: '1\\ \\text{kWh} = 3{,}6 \\cdot 10^{6}\\ \\text{J}', meaning: 'Conversione', units: '' },
    ],
    examples: [
      {
        title: 'Consumo di un condizionatore',
        steps: ['Condizionatore che assorbe in media 800 W per 6 ore al giorno, 90 giorni.', '$E = 0{,}8 \\cdot 6 \\cdot 90 = 432$ kWh.'],
        result: '432 kWh nella stagione; ipotizzando 0,30 €/kWh sono circa 130 € di sola energia.',
      },
      {
        title: 'Standby',
        steps: ['Un apparecchio in standby assorbe 3 W tutto l\'anno.', '$E = 3 \\cdot 8760 = 26\\,280$ Wh ≈ 26,3 kWh.'],
        result: 'Circa 26 kWh all\'anno per un solo apparecchio in standby.',
      },
    ],
    site: [
      'Per stimare i consumi di un cliente servono potenza **e** ore di funzionamento: la sola targa dell\'apparecchio non basta (un forno da 2,5 kW lavora a cicli, non sempre alla massima potenza).',
      'Il contatore elettronico consente di prelevare per un certo tempo una potenza superiore a quella impegnata prima di aprire: è il motivo per cui il limitatore non scatta subito quando si accende un elettrodomestico in più.',
    ],
    mistakes: [
      'Scrivere «kW/h» invece di kWh: l\'energia è potenza per tempo, non diviso.',
      'Confondere la potenza impegnata (kW) con il consumo (kWh).',
      'Usare i minuti senza convertirli in ore.',
    ],
    tips: [
      'Una persona a riposo «consuma» circa 100 W: in un giorno sono circa 2,4 kWh, in linea con le circa 2000 kcal di una dieta (1 kcal ≈ 1,163 Wh).',
      'La lettura del contatore si può fare dal display: oltre all\'energia mostra di solito la potenza istantanea, utile per capire cosa sta assorbendo un impianto.',
    ],
    exercises: [
      { id: 'm1-l5-e1', type: 'num', q: 'Energia consumata da un phon da 1800 W usato 10 minuti?', answer: 300, unit: 'Wh', explain: '$E = 1800 \\cdot (10/60) = 300$ Wh = 0,3 kWh.' },
      { id: 'm1-l5-e2', type: 'num', q: 'Quanti joule sono 2 kWh?', answer: 7200000, unit: 'J', explain: '$2 \\cdot 3{,}6\\ \\text{MJ} = 7{,}2$ MJ.' },
      { id: 'm1-l5-e3', type: 'num', q: 'Un carico consuma 12 kWh in 8 ore. Quale potenza media assorbe?', answer: 1500, unit: 'W', explain: '$P = 12/8 = 1{,}5$ kW.' },
    ],
    summary: [
      'Energia = potenza × tempo; in impianto si usa il kWh.',
      '1 kWh = 3,6 MJ.',
      'Potenza impegnata (kW) ≠ consumo (kWh).',
      'I piccoli carichi sempre accesi pesano sui consumi annui.',
    ],
    exam: [
      { id: 'm1-l5-q1', type: 'num', q: 'Una stufa da 1500 W resta accesa 2 ore. Quanta energia consuma?', answer: 3000, unit: 'Wh', explain: '$E = 1500 \\cdot 2 = 3000$ Wh = 3 kWh.' },
      { id: 'm1-l5-q2', type: 'mc', q: 'Il kilowattora è un\'unità di…', options: ['potenza', 'energia', 'corrente', 'tensione'], answer: 1, explain: 'kWh = potenza per tempo = energia.' },
      { id: 'm1-l5-q3', type: 'num', q: 'Quanti megajoule sono 5 kWh?', answer: 18, unit: 'MJ', explain: '$5 \\cdot 3{,}6 = 18$ MJ.' },
      { id: 'm1-l5-q4', type: 'tf', q: 'La potenza impegnata del contratto indica quanti kWh si possono consumare in un mese.', answer: false, explain: 'È la potenza massima prelevabile istantaneamente (kW), non un limite di energia.' },
      { id: 'm1-l5-q5', type: 'num', q: 'Un frigorifero consuma 0,8 kWh al giorno. Quanto consuma in un anno (365 giorni)?', answer: 292, unit: 'kWh', explain: '$0{,}8 \\cdot 365 = 292$ kWh.' },
      { id: 'm1-l5-q6', type: 'num', q: 'Una lampada LED da 10 W accesa 5 ore al giorno per 30 giorni: energia consumata?', answer: 1.5, unit: 'kWh', explain: '$10 \\cdot 5 \\cdot 30 = 1500$ Wh = 1,5 kWh.' },
      { id: 'm1-l5-q7', type: 'mc', q: 'Quale scrittura è corretta?', options: ['kW/h', 'kWh', 'kW·h⁻¹', 'kW:h'], answer: 1, explain: 'L\'energia è potenza moltiplicata per il tempo: kWh (o kW·h).' },
    ],
  },
  {
    id: 'm1-l6',
    objectives: [
      'Calcolare la resistenza equivalente di resistori in serie.',
      'Applicare il partitore di tensione.',
      'Riconoscere le connessioni in serie negli impianti (comandi, contatti).',
    ],
    review: ['Legge di Ohm e potenza: $V = RI$, $P = RI^2$.'],
    theory: [
      'Più componenti sono **in serie** quando sono collegati uno dopo l\'altro su un unico percorso: la **corrente è la stessa** in tutti.',
      'La resistenza equivalente è la somma: $R_{eq} = R_1 + R_2 + \\dots + R_n$. È sempre maggiore della resistenza più grande.',
      'La tensione totale si ripartisce in proporzione alle resistenze (**partitore di tensione**): $V_k = V \\cdot R_k / R_{eq}$. Sulla resistenza più grande cade la tensione maggiore.',
      'Se un componente in serie si interrompe, la corrente si annulla in tutto il circuito: per questo le catene di contatti di sicurezza (arresti di emergenza, finecorsa) sono in serie, ognuno può fermare tutto.',
    ],
    physics: [
      'In serie la carica deve attraversare tutti gli ostacoli uno dopo l\'altro: gli «sforzi» (le tensioni) si sommano, mentre il flusso (la corrente) è unico perché la carica non può accumularsi né perdersi lungo il percorso.',
    ],
    diagram: 'series',
    diagramCaption: 'Due resistori in serie: stessa corrente, tensioni che si sommano.',
    formulas: [
      { tex: 'R_{eq} = R_1 + R_2 + \\dots + R_n', meaning: 'Resistenze in serie', units: 'Ω' },
      { tex: 'V_k = V \\cdot \\dfrac{R_k}{R_{eq}}', meaning: 'Partitore di tensione', units: 'V' },
    ],
    examples: [
      {
        title: 'Serie di due resistori',
        steps: ['12 V su 2 Ω e 4 Ω in serie.', '$R_{eq} = 6$ Ω, $I = 12/6 = 2$ A.', '$V_1 = 2 \\cdot 2 = 4$ V, $V_2 = 4 \\cdot 2 = 8$ V.'],
        result: 'Corrente 2 A; 4 V sul primo, 8 V sul secondo (somma 12 V).',
      },
      {
        title: 'Cavo e carico in serie',
        steps: ['Un carico da 23 Ω è alimentato a 230 V tramite un anello di 0,5 Ω.', '$I = 230/23{,}5 = 9{,}79$ A.', '$V_{carico} = 23 \\cdot 9{,}79 = 225{,}1$ V; sul cavo cadono 4,9 V.'],
        result: 'Il cavo è in serie al carico: la sua resistenza toglie tensione all\'utilizzatore (caduta di tensione ≈ 2,1%).',
      },
    ],
    site: [
      'Il cavo di alimentazione è sempre in serie all\'utilizzatore: la caduta di tensione è il partitore tra resistenza del cavo e carico.',
      'Nei circuiti di comando i pulsanti di arresto (NC) e i contatti dei relè termici sono in serie alla bobina del teleruttore: basta che uno si apra per fermare la macchina.',
    ],
    mistakes: [
      'Pensare che la corrente «si consumi» passando per il primo resistore e sia più piccola nel secondo.',
      'Sommare le tensioni dei rami in parallelo come se fossero in serie.',
      'Collegare in serie due lampade da 230 V alimentate a 230 V e aspettarsi che funzionino normalmente.',
    ],
    tips: [
      'Le vecchie luci natalizie in serie si spegnevano tutte se si bruciava una lampadina: era la serie a renderle «tutte o nessuna».',
      'Un contatto ossidato in serie a un circuito si comporta come una piccola resistenza: con il partitore la tensione persa si può misurare ai capi del contatto chiuso.',
    ],
    exercises: [
      { id: 'm1-l6-e1', type: 'num', q: 'Resistenza equivalente di 10 Ω, 22 Ω e 68 Ω in serie?', answer: 100, unit: 'Ω', explain: '$10 + 22 + 68 = 100$ Ω.' },
      { id: 'm1-l6-e2', type: 'num', q: '24 V su 1 kΩ e 2 kΩ in serie: tensione sul resistore da 2 kΩ?', answer: 16, unit: 'V', explain: '$V = 24 \\cdot 2/3 = 16$ V.' },
      { id: 'm1-l6-e3', type: 'num', q: 'Corrente nel circuito dell\'esercizio precedente?', answer: 0.008, unit: 'A', explain: '$I = 24/3000 = 8$ mA.' },
    ],
    summary: [
      'Serie: stessa corrente, tensioni che si sommano.',
      '$R_{eq} = \\sum R_k$.',
      'Partitore: $V_k = V R_k/R_{eq}$.',
      'Un\'interruzione in serie ferma tutto il circuito.',
    ],
    exam: [
      { id: 'm1-l6-q1', type: 'num', q: 'Resistenza equivalente di tre resistori da 47 Ω in serie?', answer: 141, unit: 'Ω', explain: '$3 \\cdot 47 = 141$ Ω.' },
      { id: 'm1-l6-q2', type: 'mc', q: 'In un circuito serie, la grandezza uguale in tutti i componenti è…', options: ['la tensione', 'la corrente', 'la potenza', 'la resistenza'], answer: 1, explain: 'In serie c\'è un solo percorso: la corrente è la stessa.' },
      { id: 'm1-l6-q3', type: 'num', q: '12 V su 3 Ω e 9 Ω in serie: tensione sul resistore da 3 Ω?', answer: 3, unit: 'V', explain: '$V = 12 \\cdot 3/12 = 3$ V.' },
      { id: 'm1-l6-q4', type: 'tf', q: 'La resistenza equivalente di una serie è sempre maggiore della resistenza più grande.', answer: true, explain: 'Si sommano resistenze positive.' },
      { id: 'm1-l6-q5', type: 'num', q: 'Carico da 46 Ω alimentato a 230 V con un anello di 0,4 Ω: quale corrente circola?', answer: 4.957, unit: 'A', explain: '$I = 230/46{,}4 = 4{,}96$ A.' },
      { id: 'm1-l6-q6', type: 'mc', q: 'Perché i pulsanti di arresto di emergenza sono collegati in serie?', options: ['Per sommare le loro tensioni', 'Perché ognuno, aprendosi, interrompe tutto il circuito', 'Per ridurre la corrente', 'Per risparmiare cavo'], answer: 1, explain: 'In serie basta un\'apertura per annullare la corrente nella bobina.' },
      { id: 'm1-l6-q7', type: 'num', q: 'In una serie percorsa da 0,5 A ci sono 20 Ω e 30 Ω. Tensione totale?', answer: 25, unit: 'V', explain: '$V = 0{,}5 \\cdot 50 = 25$ V.' },
    ],
  },
  {
    id: 'm1-l7',
    objectives: [
      'Calcolare la resistenza equivalente di resistori in parallelo.',
      'Applicare il partitore di corrente.',
      'Risolvere circuiti misti serie-parallelo.',
    ],
    review: ['Serie: stessa corrente, $R_{eq} = \\sum R$, partitore di tensione.'],
    theory: [
      'Più componenti sono **in parallelo** quando sono collegati tra gli stessi due nodi: la **tensione è la stessa** su tutti.',
      'Le correnti dei rami si sommano: $I = I_1 + I_2 + \\dots$. Le conduttanze si sommano: $\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots$. Per due soli resistori: $R_{eq} = \\dfrac{R_1 R_2}{R_1 + R_2}$.',
      'La resistenza equivalente di un parallelo è sempre **minore** della resistenza più piccola: aggiungere rami apre nuove strade alla corrente.',
      'La corrente si ripartisce in modo inversamente proporzionale alle resistenze (**partitore di corrente**): per due rami $I_1 = I \\cdot \\dfrac{R_2}{R_1 + R_2}$.',
      'Nei circuiti **misti** si riducono passo passo le parti in serie e in parallelo fino a una sola resistenza equivalente, poi si torna indietro calcolando tensioni e correnti.',
    ],
    physics: [
      'In parallelo ogni ramo è un percorso indipendente con la stessa «spinta»: più percorsi significano più corrente totale a parità di tensione, cioè una resistenza complessiva minore.',
    ],
    diagram: 'parallel',
    diagramCaption: 'Due resistori in parallelo: stessa tensione, correnti che si sommano.',
    formulas: [
      { tex: '\\dfrac{1}{R_{eq}} = \\sum_k \\dfrac{1}{R_k}', meaning: 'Resistenze in parallelo', units: 'Ω' },
      { tex: 'R_{eq} = \\dfrac{R_1 R_2}{R_1 + R_2}', meaning: 'Due resistori in parallelo', units: 'Ω' },
      { tex: 'I_1 = I \\cdot \\dfrac{R_2}{R_1 + R_2}', meaning: 'Partitore di corrente', units: 'A' },
    ],
    examples: [
      {
        title: 'Parallelo di due resistori',
        steps: ['6 Ω e 3 Ω in parallelo alimentati a 12 V.', '$R_{eq} = 18/9 = 2$ Ω, $I = 12/2 = 6$ A.', '$I_1 = 12/6 = 2$ A, $I_2 = 12/3 = 4$ A.'],
        result: 'Corrente totale 6 A: 2 A nel ramo da 6 Ω e 4 A in quello da 3 Ω.',
      },
      {
        title: 'Circuito misto',
        steps: ['2 Ω in serie al parallelo 6 Ω ∥ 3 Ω, alimentato a 12 V.', 'Parallelo = 2 Ω; $R_{eq} = 2 + 2 = 4$ Ω; $I = 3$ A.', 'Sul parallelo: $V = 2 \\cdot 3 = 6$ V; $I_{6\\Omega} = 1$ A, $I_{3\\Omega} = 2$ A.'],
        result: '3 A dal generatore, che si dividono in 1 A e 2 A.',
      },
    ],
    site: [
      'Tutti gli utilizzatori di casa sono in parallelo sulla stessa tensione: accendendone di più la resistenza equivalente cala e la corrente totale cresce, fino a far intervenire il limitatore del contatore o il magnetotermico generale.',
      'Due cavi uguali in parallelo hanno metà resistenza: è il principio dei conduttori in parallelo per le correnti elevate (devono essere identici per dividersi la corrente in parti uguali).',
    ],
    mistakes: [
      'Sommare le resistenze in parallelo invece delle loro inverse.',
      'Dimenticare di fare l\'inverso alla fine: $1/R_{eq}$ non è $R_{eq}$.',
      'Pensare che in parallelo la corrente sia uguale nei rami.',
    ],
    tips: [
      'Due resistori uguali in parallelo danno la metà del valore; n uguali danno R/n.',
      'Il trucco «prodotto fratto somma» vale solo per due resistori alla volta.',
    ],
    exercises: [
      { id: 'm1-l7-e1', type: 'num', q: 'Parallelo di 10 Ω e 40 Ω?', answer: 8, unit: 'Ω', explain: '$400/50 = 8$ Ω.' },
      { id: 'm1-l7-e2', type: 'num', q: 'Tre resistori da 30 Ω in parallelo?', answer: 10, unit: 'Ω', explain: '$30/3 = 10$ Ω.' },
      { id: 'm1-l7-e3', type: 'num', q: 'A 230 V sono accesi una stufa da 23 Ω e un forno da 46 Ω. Corrente totale?', answer: 15, unit: 'A', explain: '$10 + 5 = 15$ A.' },
    ],
    summary: [
      'Parallelo: stessa tensione, correnti che si sommano.',
      '$1/R_{eq} = \\sum 1/R_k$; due rami: prodotto fratto somma.',
      '$R_{eq}$ del parallelo è minore della resistenza più piccola.',
      'Circuiti misti: ridurre, poi tornare indietro.',
    ],
    exam: [
      { id: 'm1-l7-q1', type: 'num', q: 'Resistenza equivalente di 12 Ω in parallelo a 4 Ω?', answer: 3, unit: 'Ω', explain: '$48/16 = 3$ Ω.' },
      { id: 'm1-l7-q2', type: 'mc', q: 'In un parallelo la grandezza uguale per tutti i rami è…', options: ['la corrente', 'la tensione', 'la potenza', 'la resistenza'], answer: 1, explain: 'I rami sono collegati agli stessi due nodi.' },
      { id: 'm1-l7-q3', type: 'tf', q: 'Aggiungendo un ramo in parallelo la resistenza equivalente aumenta.', answer: false, explain: 'Aggiungendo un percorso la conduttanza totale cresce e la resistenza equivalente diminuisce.' },
      { id: 'm1-l7-q4', type: 'num', q: '10 A si dividono tra 2 Ω e 3 Ω in parallelo. Corrente nel ramo da 2 Ω?', answer: 6, unit: 'A', explain: '$I_1 = 10 \\cdot 3/5 = 6$ A.' },
      { id: 'm1-l7-q5', type: 'num', q: '4 Ω in serie al parallelo di 8 Ω e 8 Ω: resistenza equivalente?', answer: 8, unit: 'Ω', explain: 'Parallelo = 4 Ω; totale 8 Ω.' },
      { id: 'm1-l7-q6', type: 'num', q: 'Quattro lampade da 529 Ω in parallelo a 230 V: corrente totale?', answer: 1.739, unit: 'A', explain: 'Ogni lampada $230/529 = 0{,}435$ A; quattro: 1,74 A.' },
      { id: 'm1-l7-q7', type: 'mc', q: 'Gli utilizzatori di un appartamento sono collegati…', options: ['in serie', 'in parallelo', 'a stella', 'a triangolo'], answer: 1, explain: 'Ognuno riceve la stessa tensione di rete e funziona indipendentemente dagli altri.' },
    ],
  },
];
