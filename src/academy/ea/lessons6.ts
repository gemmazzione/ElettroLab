import type { Lesson } from './types';

/**
 * Modulo 3 (protezioni elettriche), lezioni 10–18.
 * Riferimenti normativi: solo articoli della CEI 64-8 2007 letti sul testo (edizione storica di studio; la vigente è la IX).
 * Caratteristiche di fusibili, relè termici e SPD: norme di prodotto e cataloghi, da verificare sul dispositivo scelto.
 */
export const LESSONS_6: Lesson[] = [
  {
    id: 'm3-l10',
    objectives: [
      'Distinguere dispersione permanente, guasto d’isolamento e guasto franco a terra.',
      'Stimare la dispersione totale di un circuito e prevenire interventi intempestivi (2007, 531.2.1.3).',
      'Organizzare la ricerca di una dispersione.',
    ],
    review: ['Differenziale: fascia 50–100% IΔn.'],
    theory: [
      'Ogni apparecchio con filtri antidisturbo (computer, TV, alimentatori, inverter) disperde verso il PE una piccola corrente **permanente**, tipicamente frazioni di mA. Sommando molti apparecchi sulla stessa linea si può avvicinare la soglia del differenziale.',
      'La CEI 64-8 (2007, 531.2.1.3) chiede di scegliere i differenziali e suddividere i circuiti in modo che le correnti di dispersione del funzionamento ordinario non causino interventi intempestivi. Una regola pratica diffusa è restare sotto circa un terzo di IΔn.',
      'Un **guasto d’isolamento** (umidità in una scatola esterna, resistenza di una lavatrice, cavo schiacciato) produce correnti di decine o centinaia di mA, spesso variabili con il meteo.',
      'Ricerca: (1) quale differenziale scatta e quando; (2) staccare le linee una alla volta; (3) staccare gli apparecchi; (4) misurare l’isolamento a impianto scollegato; (5) misurare con la pinza di dispersione fase+neutro insieme.',
    ],
    physics: [
      'I filtri EMC hanno condensatori tra fase/neutro e PE: a 50 Hz lasciano passare una piccola corrente capacitiva $I = V \\cdot 2\\pi f C$. Con molti apparecchi le correnti si sommano.',
    ],
    formulas: [
      { tex: 'I_{disp} = V \\cdot 2\\pi f C', meaning: 'Corrente capacitiva verso terra', units: 'A' },
      { tex: '\\sum I_{disp} \\lesssim \\tfrac{1}{3}\\, I_{\\Delta n}', meaning: 'Regola pratica contro gli interventi intempestivi', units: 'mA' },
    ],
    examples: [
      {
        title: 'Ufficio con molti computer',
        steps: ['12 postazioni, ciascuna circa 1 mA di dispersione.', 'Totale ≈ 12 mA su un differenziale da 30 mA: oltre un terzo.'],
        result: 'Meglio dividere su due linee con due differenziali.',
      },
      {
        title: 'Condensatore verso terra',
        steps: ['C = 47 nF tra fase e PE, 230 V, 50 Hz.', '$I = 230 \\cdot 2\\pi \\cdot 50 \\cdot 47 \\cdot 10^{-9} \\approx 3{,}4$ mA.'],
        result: 'Un solo filtro di questo tipo disperde 3,4 mA.',
      },
    ],
    site: [
      '«Scatta quando piove»: guasto d’isolamento in una parte esterna (scatole da giardino, luci esterne, pompe).',
      '«Scatta di notte o a orari fissi»: apparecchi che si avviano da soli (boiler, frigorifero, pompe, timer).',
      'La pinza di dispersione deve abbracciare tutti i conduttori attivi del circuito, mai il PE.',
    ],
    mistakes: [
      'Sostituire il differenziale con uno meno sensibile per «risolvere».',
      'Cercare la dispersione con l’impianto alimentato misurando a caso.',
      'Dimenticare che una dispersione distribuita non ha un solo colpevole.',
    ],
    tips: [
      'Lo scenario «Differenziale che scatta di notte» del Troubleshooting ti fa esercitare su questo metodo.',
      'Annota data, ora e meteo degli interventi: spesso la soluzione è nel quaderno, non nel quadro.',
    ],
    exercises: [
      { id: 'm3-l10-e1', type: 'num', q: '8 apparecchi da 1,5 mA: dispersione totale?', answer: 12, unit: 'mA', explain: '$8 \\cdot 1{,}5 = 12$ mA.' },
      { id: 'm3-l10-e2', type: 'num', q: 'Differenziale 30 mA: dispersione permanente massima con la regola di un terzo?', answer: 10, unit: 'mA', explain: '30/3 = 10 mA.' },
      { id: 'm3-l10-e3', type: 'num', q: 'Condensatore da 100 nF verso terra a 230 V, 50 Hz: corrente?', answer: 7.23, unit: 'mA', explain: '$230 \\cdot 314{,}2 \\cdot 10^{-7} \\approx 7{,}2$ mA.' },
    ],
    summary: [
      'Dispersioni permanenti dei filtri + guasti d’isolamento.',
      '531.2.1.3: niente interventi intempestivi per dispersioni ordinarie.',
      'Regola pratica: sotto un terzo di IΔn.',
      'Ricerca per esclusione, con pinza di dispersione e misura d’isolamento.',
    ],
    exam: [
      { id: 'm3-l10-q1', type: 'mc', q: 'Differenziale che scatta solo quando piove: causa più probabile?', options: ['Sovraccarico', 'Guasto d’isolamento in una parte esterna', 'Contatore', 'Sovratensione di rete'], answer: 1, explain: 'L’umidità abbassa l’isolamento.' },
      { id: 'm3-l10-q2', type: 'tf', q: 'La pinza di dispersione si chiude attorno a fase e neutro insieme.', answer: true, explain: 'Legge la somma delle correnti attive.' },
      { id: 'm3-l10-q3', type: 'num', q: '20 apparecchi da 0,8 mA: dispersione totale?', answer: 16, unit: 'mA', explain: '$20 \\cdot 0{,}8 = 16$ mA.' },
      { id: 'm3-l10-q4', type: 'mc', q: 'Soluzione corretta a interventi intempestivi per dispersioni permanenti elevate?', options: ['Differenziale da 300 mA sulle prese', 'Suddividere i circuiti su più differenziali', 'Togliere il PE', 'Ponticellare il differenziale'], answer: 1, explain: '531.2.1.3: suddivisione dei circuiti.' },
      { id: 'm3-l10-q5', type: 'tf', q: 'I filtri antidisturbo degli apparecchi elettronici disperdono corrente verso il PE anche senza guasti.', answer: true, explain: 'Corrente capacitiva.' },
      { id: 'm3-l10-q6', type: 'mc', q: 'Primo passo nella ricerca di una dispersione?', options: ['Sostituire il differenziale', 'Capire quale differenziale scatta e in quali circostanze', 'Aprire tutte le scatole', 'Misurare la terra'], answer: 1, explain: 'Raccogliere informazioni.' },
      { id: 'm3-l10-q7', type: 'num', q: 'Dispersione 9 mA su 30 mA: quale frazione di IΔn?', answer: 30, unit: '%', explain: '$9/30 = 30$%.' },
    ],
  },
  {
    id: 'm3-l11',
    objectives: [
      'Scomporre l’impedenza dell’anello di guasto Zs in rete + fase + PE.',
      'Calcolare Zs e confrontarla con $U_0 / I_a$.',
      'Ricavare la lunghezza massima protetta di una linea.',
    ],
    review: ['TN: $Z_s I_a \\le U_0$; curve B, C, D; formula di 533.3.'],
    theory: [
      'L’anello di guasto (2007, 413.1.3.3) comprende la sorgente, il conduttore attivo fino al punto di guasto e il conduttore di protezione tra il guasto e la sorgente: $Z_s = Z_{rete} + R_{fase} + R_{PE}$ (reattanze trascurabili per sezioni piccole).',
      'Per le resistenze si usa il conduttore caldo: in pratica si moltiplica la resistenza a 20 °C per 1,5 (lo stesso fattore del commento a 533.3) oppure si usa la resistività a 70 °C.',
      'La **lunghezza massima** di una linea protetta si ottiene imponendo $Z_s = U_0 / I_a$: oltre quella lunghezza il magnetico non interviene in tempo.',
      'Se la lunghezza non basta: sezione maggiore (anche del PE), curva più bassa, oppure differenziale (con Ia = IΔn la condizione è facile).',
    ],
    physics: [
      'Con PE di sezione uguale alla fase, metà della resistenza dell’anello è nel PE: per questo un PE sottodimensionato allunga l’anello e riduce la corrente di guasto.',
    ],
    formulas: [
      { tex: 'Z_s = Z_{rete} + \\dfrac{1{,}5\\, \\rho\\, L}{S_f} + \\dfrac{1{,}5\\, \\rho\\, L}{S_{PE}}', meaning: 'Anello fase-PE con conduttori caldi (ρ = 0,018 a 20 °C)', units: 'Ω' },
      { tex: 'L_{max} = \\dfrac{U_0 / I_a - Z_{rete}}{1{,}5\\, \\rho\\,(1/S_f + 1/S_{PE})}', meaning: 'Lunghezza massima protetta', units: 'm' },
    ],
    examples: [
      {
        title: 'Linea C16 in TN-S',
        steps: ['$Z_{rete} = 0{,}2$ Ω; 2,5 mm² fase e PE; L = 40 m.', '$R = 1{,}5 \\cdot 0{,}018 \\cdot 40 \\cdot (1/2{,}5 + 1/2{,}5) = 0{,}864$ Ω.', '$Z_s = 1{,}064$ Ω ≤ $230/160 = 1{,}44$ Ω ✔.'],
        result: 'Protetta. Lunghezza massima: $(1{,}44 - 0{,}2) / (0{,}027 \\cdot 0{,}8) \\approx 57$ m.',
      },
    ],
    site: [
      'Il loop tester misura Zs direttamente alla presa o al morsetto: confrontala con $U_0/I_a$ del dispositivo che protegge quella linea.',
      'Se Zs misurata è molto più alta del calcolo, cerca morsetti allentati sul PE o giunzioni ossidate.',
    ],
    mistakes: [
      'Dimenticare il PE nel calcolo dell’anello.',
      'Usare la resistenza a 20 °C senza correzione.',
      'Allungare una linea esistente senza ricontrollare Zs.',
    ],
    tips: [
      'Le tabelle delle «lunghezze massime protette» dei costruttori nascono proprio da questo calcolo.',
      'Il progetto dell’app segnala le linee con Zs troppo alta in TN.',
    ],
    exercises: [
      { id: 'm3-l11-e1', type: 'num', q: 'B16 (5 In): Zs massima a 230 V?', answer: 2.875, unit: 'Ω', explain: '$230/80 \\approx 2{,}88$ Ω.' },
      { id: 'm3-l11-e2', type: 'num', q: '1,5 mm² fase e PE, 30 m, conduttori caldi (1,5·0,018): resistenza fase+PE?', answer: 1.08, unit: 'Ω', explain: '$0{,}027 \\cdot 30 \\cdot (2/1{,}5) = 1{,}08$ Ω.' },
      { id: 'm3-l11-e3', type: 'num', q: 'Zrete 0,3 Ω + linea 1,08 Ω: Zs?', answer: 1.38, unit: 'Ω', explain: '$0{,}3 + 1{,}08 = 1{,}38$ Ω.' },
    ],
    summary: [
      'Zs = rete + fase + PE (413.1.3.3).',
      'Conduttori caldi: fattore 1,5.',
      '$L_{max}$ da $Z_s = U_0/I_a$.',
      'Rimedi: sezione, curva, differenziale.',
    ],
    exam: [
      { id: 'm3-l11-q1', type: 'mc', q: 'L’anello di guasto in TN comprende…', options: ['solo la fase', 'sorgente, fase fino al guasto e PE di ritorno', 'il neutro e la terra', 'solo il PE'], answer: 1, explain: 'Definizione di Zs in 413.1.3.3.' },
      { id: 'm3-l11-q2', type: 'num', q: 'C10 (10 In): Zs massima a 230 V?', answer: 2.3, unit: 'Ω', explain: '$230/100 = 2{,}3$ Ω.' },
      { id: 'm3-l11-q3', type: 'num', q: '2,5 mm² fase e PE, 50 m, caldi: resistenza fase+PE?', answer: 1.08, unit: 'Ω', explain: '$0{,}027 \\cdot 50 \\cdot 0{,}8 = 1{,}08$ Ω.' },
      { id: 'm3-l11-q4', type: 'tf', q: 'Un PE di sezione minore della fase aumenta Zs.', answer: true, explain: 'Resistenza del PE maggiore.' },
      { id: 'm3-l11-q5', type: 'mc', q: 'Zs misurata 2,1 Ω, protezione C16 (Zs max 1,44 Ω). Soluzione più semplice?', options: ['Curva D', 'Differenziale sulla linea', 'Interruttore da 25 A', 'Nessuna'], answer: 1, explain: 'Con Ia = IΔn la condizione è soddisfatta.' },
      { id: 'm3-l11-q6', type: 'num', q: 'Zs max 1,44 Ω, Zrete 0,24 Ω, 2,5 mm² fase e PE (0,027·0,8 = 0,0216 Ω/m): lunghezza massima?', answer: 55.6, unit: 'm', explain: '$(1{,}44 - 0{,}24)/0{,}0216 \\approx 55{,}6$ m.' },
      { id: 'm3-l11-q7', type: 'tf', q: 'Passando da curva C a B la lunghezza massima protetta aumenta.', answer: true, explain: 'Ia più bassa, Zs ammessa più alta.' },
    ],
  },
  {
    id: 'm3-l12',
    objectives: [
      'Conoscere i fusibili gG e aM e i loro impieghi.',
      'Leggere i dati di un fusibile: In, potere di interruzione, corrente convenzionale di fusione.',
      'Coordinare fusibili in serie.',
    ],
    review: ['Potere di interruzione; $I_f \\le 1{,}45 I_z$.'],
    theory: [
      'Il fusibile è un elemento conduttore calibrato che fonde quando la corrente supera certi valori per certi tempi. Non si riarma: va sostituito con uno dello **stesso tipo e taglia**.',
      '**gG**: uso generale, protegge i cavi da sovraccarico e cortocircuito. **aM**: protezione solo contro i cortocircuiti, tipica dei motori (il sovraccarico è affidato al relè termico).',
      'Formati comuni: cilindrici 10×38, 14×51, 22×58 mm in portafusibili modulari; a coltello (NH) per correnti elevate.',
      'I fusibili hanno poteri di interruzione molto elevati (spesso decine o oltre cento kA: verificare sul catalogo) e sono fortemente **limitatori**: interrompono prima del picco di corrente.',
      'La corrente convenzionale di fusione dei gG è più alta di 1,45 In (per esempio circa 1,6 In nelle taglie maggiori): la verifica $I_f \\le 1{,}45 I_z$ va fatta con il dato reale.',
      'Selettività tra fusibili gG in serie: in genere si ottiene con un rapporto tra le correnti nominali di almeno 1,6 (dato da verificare sulle tabelle del costruttore).',
    ],
    physics: [
      'L’elemento fusibile ha strozzature: lì la densità di corrente è massima e la fusione inizia; la sabbia di quarzo attorno assorbe l’energia dell’arco e lo spegne rapidamente.',
    ],
    formulas: [
      { tex: 'I_f = k \\cdot I_n\\quad (k \\approx 1{,}6\\ \\text{gG})', meaning: 'Corrente convenzionale di fusione (dal catalogo)', units: 'A' },
      { tex: 'I_z \\ge \\dfrac{I_f}{1{,}45}', meaning: 'Portata minima per la seconda condizione', units: 'A' },
    ],
    examples: [
      {
        title: 'Fusibile gG 32 A',
        steps: ['$I_f \\approx 1{,}6 \\cdot 32 = 51{,}2$ A.', '$I_z \\ge 51{,}2/1{,}45 \\approx 35{,}3$ A.'],
        result: 'Il cavo deve avere portata ≥ 35,3 A, non solo ≥ 32 A.',
      },
    ],
    site: [
      'Sostituire un fusibile con uno di taglia maggiore o con un «ponticello» è un errore grave: si perde la protezione del cavo.',
      'Il portafusibili modulare permette anche il sezionamento: utile nei circuiti di misura e negli SPD.',
      'Nel laboratorio dell’app trovi portafusibili gG da cablare.',
    ],
    mistakes: [
      'Usare un aM per proteggere un cavo da sovraccarico.',
      'Ignorare la corrente convenzionale di fusione nella verifica di 433.2.',
      'Sostituire un fusibile senza aver trovato la causa dell’intervento.',
    ],
    tips: [
      'gG: g = tutta la gamma di correnti (general), G = uso generale; aM: a = solo una parte della gamma (cortocircuiti), M = motori.',
      'I fusibili invecchiano poco e non hanno meccanismi: in impianti critici sono molto affidabili.',
    ],
    exercises: [
      { id: 'm3-l12-e1', type: 'num', q: 'gG 63 A con If = 1,6 In: corrente convenzionale di fusione?', answer: 100.8, unit: 'A', explain: '$1{,}6 \\cdot 63 = 100{,}8$ A.' },
      { id: 'm3-l12-e2', type: 'num', q: 'Con If = 100,8 A: portata minima del cavo?', answer: 69.5, unit: 'A', explain: '$100{,}8/1{,}45 \\approx 69{,}5$ A.' },
      { id: 'm3-l12-e3', type: 'mc', q: 'Il fusibile aM protegge…', options: ['da sovraccarico e cortocircuito', 'solo dal cortocircuito', 'dalle sovratensioni', 'dai contatti diretti'], answer: 1, explain: 'Per motori, con relè termico.' },
    ],
    summary: [
      'gG uso generale (cavi), aM cortocircuito (motori).',
      'Alto potere di interruzione, effetto limitatore.',
      'If reale > 1,45 In: verificare 433.2.',
      'Selettività tra gG: rapporto tipico 1,6.',
    ],
    exam: [
      { id: 'm3-l12-q1', type: 'mc', q: 'Per proteggere un cavo da sovraccarico e cortocircuito si usa il fusibile…', options: ['aM', 'gG', 'qualsiasi', 'nessuno'], answer: 1, explain: 'gG copre tutta la gamma.' },
      { id: 'm3-l12-q2', type: 'tf', q: 'Un fusibile può essere sostituito con uno di taglia superiore se interviene spesso.', answer: false, explain: 'Il cavo non sarebbe più protetto.' },
      { id: 'm3-l12-q3', type: 'num', q: 'gG 40 A, If = 1,6 In: portata minima del cavo per 433.2?', answer: 44.14, unit: 'A', explain: '$64/1{,}45 \\approx 44{,}1$ A.' },
      { id: 'm3-l12-q4', type: 'mc', q: 'Rapporto tipico per selettività tra due gG in serie?', options: ['1,1', '1,6', '5', '10'], answer: 1, explain: 'Circa 1,6 (verificare sul catalogo).' },
      { id: 'm3-l12-q5', type: 'tf', q: 'I fusibili sono dispositivi limitatori.', answer: true, explain: 'Interrompono prima del picco presunto.' },
      { id: 'm3-l12-q6', type: 'mc', q: 'A cosa serve la sabbia di quarzo nel fusibile?', options: ['Isolare il contenitore', 'Assorbire l’energia e spegnere l’arco', 'Indicare l’intervento', 'Raffreddare in servizio'], answer: 1, explain: 'Estinzione dell’arco.' },
      { id: 'm3-l12-q7', type: 'mc', q: 'Fusibili aM su un motore: chi protegge dal sovraccarico?', options: ['Il fusibile', 'Il relè termico', 'Il differenziale', 'Nessuno'], answer: 1, explain: 'Relè termico o salvamotore.' },
    ],
  },
  {
    id: 'm3-l13',
    objectives: [
      'Definire la selettività tra dispositivi di massima corrente.',
      'Distinguere selettività amperometrica, cronometrica ed energetica.',
      'Riconoscere selettività totale e parziale.',
    ],
    review: ['Curve tempo-corrente; selettività differenziale.'],
    theory: [
      'Due interruttori in serie sono **selettivi** se, per un guasto a valle, interviene solo quello a valle. È una scelta di continuità di servizio: il resto dell’impianto rimane alimentato.',
      '**Amperometrica**: la soglia magnetica del dispositivo a monte è più alta della corrente di guasto massima a valle. Funziona bene quando c’è molta impedenza tra i due (linee lunghe).',
      '**Cronometrica**: il dispositivo a monte ha un ritardo intenzionale (sganciatori con breve ritardo regolabile): il dispositivo a valle ha il tempo di aprire.',
      '**Energetica**: sfrutta l’effetto limitatore del dispositivo a valle; si ricava solo dalle **tabelle di selettività del costruttore**.',
      '**Totale**: selettivi fino all’Icc massima nel punto. **Parziale**: selettivi fino a un certo valore (limite di selettività), oltre il quale possono aprire entrambi.',
    ],
    physics: [
      'Sul grafico tempo-corrente due curve selettive non si sovrappongono: la curva del dispositivo a valle sta tutta a sinistra e in basso rispetto a quella a monte, fino alla corrente di guasto considerata.',
    ],
    formulas: [
      { tex: 'I_{cc,valle,max} < I_{m,monte,min}', meaning: 'Condizione di selettività amperometrica', units: 'A' },
    ],
    examples: [
      {
        title: 'Generale e linea in un appartamento',
        steps: ['Generale C40 (magnetico minimo 200 A), linea C16.', 'Icc in fondo alla linea luci lontana: 180 A → selettivi; Icc vicino al quadro: 2 kA → possono aprire entrambi.'],
        result: 'Selettività parziale: per sapere il limite servono le tabelle del costruttore.',
      },
    ],
    site: [
      'Se scatta il generale insieme alla linea guasta, il problema è di selettività, non di guasto multiplo.',
      'Nei quadri industriali chiedi o calcola il limite di selettività per ogni coppia di interruttori critici.',
    ],
    mistakes: [
      'Credere che basti In maggiore a monte per avere selettività.',
      'Dare per scontata la selettività totale senza tabelle.',
      'Regolare il ritardo del generale oltre ciò che il cavo sopporta ($I^2 t$).',
    ],
    tips: [
      'Selettività e protezione non sono in conflitto ma vanno bilanciate: un ritardo aumenta l’energia passante.',
      'Nel laboratorio industriale dell’app puoi vedere la selettività tra interruttori scatolati e modulari.',
    ],
    exercises: [
      { id: 'm3-l13-e1', type: 'num', q: 'Generale C63: soglia magnetica minima?', answer: 315, unit: 'A', explain: '$5 \\cdot 63 = 315$ A.' },
      { id: 'm3-l13-e2', type: 'tf', q: 'Con Icc a valle di 250 A e generale C63 la selettività amperometrica è garantita.', answer: true, explain: '250 A < 315 A.' },
      { id: 'm3-l13-e3', type: 'mc', q: 'La selettività energetica si ricava…', options: ['dalla CEI 64-8', 'dalle tabelle del costruttore', 'dalla tensione nominale', 'dal colore'], answer: 1, explain: 'Dipende dalla limitazione dei dispositivi.' },
    ],
    summary: [
      'Selettività = interviene solo il dispositivo più vicino al guasto.',
      'Amperometrica, cronometrica, energetica.',
      'Totale o parziale (limite di selettività).',
      'Tabelle del costruttore indispensabili.',
    ],
    exam: [
      { id: 'm3-l13-q1', type: 'mc', q: 'La selettività cronometrica usa…', options: ['soglie diverse', 'un ritardo intenzionale a monte', 'fusibili', 'differenziali'], answer: 1, explain: 'Breve ritardo regolabile.' },
      { id: 'm3-l13-q2', type: 'tf', q: 'Selettività parziale significa che sopra un certo valore di corrente possono intervenire entrambi.', answer: true, explain: 'Limite di selettività.' },
      { id: 'm3-l13-q3', type: 'num', q: 'Generale C100: soglia magnetica minima?', answer: 500, unit: 'A', explain: '$5 \\cdot 100 = 500$ A.' },
      { id: 'm3-l13-q4', type: 'mc', q: 'Icc a valle 800 A, generale con soglia minima 500 A: selettività amperometrica?', options: ['Garantita', 'Non garantita', 'Indifferente', 'Solo in TT'], answer: 1, explain: '800 > 500 A.' },
      { id: 'm3-l13-q5', type: 'tf', q: 'Un ritardo sul generale aumenta l’energia passante durante il guasto.', answer: true, explain: 'Il guasto dura di più.' },
      { id: 'm3-l13-q6', type: 'mc', q: 'Perché si cerca la selettività?', options: ['Per risparmiare', 'Per la continuità di servizio', 'Per la caduta di tensione', 'Per obbligo del contatore'], answer: 1, explain: 'Il resto dell’impianto resta alimentato.' },
      { id: 'm3-l13-q7', type: 'mc', q: 'Dove la selettività amperometrica funziona meglio?', options: ['Con i due interruttori vicini', 'Con molta impedenza tra i due (linea lunga)', 'In cabina', 'Mai'], answer: 1, explain: 'L’Icc a valle si riduce.' },
    ],
  },
  {
    id: 'm3-l14',
    objectives: [
      'Spiegare il coordinamento tra dispositivi e la protezione di sostegno (back-up).',
      'Coordinare differenziale puro e magnetotermico (2007, 536.2.2).',
      'Usare l’energia passante dei dispositivi limitatori.',
    ],
    review: ['Potere di interruzione (434.3.1); $I^2 t \\le K^2 S^2$.'],
    theory: [
      '**Back-up**: un interruttore con potere di interruzione inferiore all’Icc è ammesso se a monte c’è un dispositivo con il potere necessario e i due sono coordinati (2007, 434.3.1). Le combinazioni valide sono indicate dal costruttore.',
      'Il back-up rinuncia (in parte) alla selettività: per correnti alte apre anche il dispositivo a monte.',
      'Un **differenziale puro** non protegge dalle sovracorrenti: devono pensarci altri dispositivi e il differenziale deve sopportare le sollecitazioni del cortocircuito a valle (2007, 536.2.2). In pratica: In del differenziale ≥ In dell’interruttore a monte, oppure coordinamento secondo il costruttore.',
      'I dispositivi limitatori riducono l’$I^2 t$ passante: un cavo piccolo può essere protetto anche dove l’Icc è alta, purché $I^2 t_{passante} \\le K^2 S^2$.',
    ],
    physics: [
      'Quando due interruttori aprono insieme, i loro archi sono in serie: le tensioni d’arco si sommano e la corrente viene limitata di più. È il motivo fisico del back-up.',
    ],
    formulas: [
      { tex: 'I^2 t_{passante} \\le K^2 S^2', meaning: 'Protezione del cavo con dispositivo limitatore', units: 'A²s' },
      { tex: 'I_{n,diff} \\ge I_{n,monte}', meaning: 'Regola pratica per il differenziale puro', units: 'A' },
    ],
    examples: [
      {
        title: 'Back-up in un quadro di piano',
        steps: ['Icc 10 kA al quadro.', 'Modulari da 6 kA sotto un generale da 15 kA indicato dal costruttore come combinazione valida fino a 10 kA.'],
        result: 'Ammessi in back-up, con selettività ridotta sui guasti forti.',
      },
      {
        title: 'Differenziale puro',
        steps: ['Generale magnetotermico 32 A, differenziale puro 25 A a valle con quattro linee da 10–16 A.', 'Somma delle linee 52 A: il differenziale da 25 A può essere sovraccaricato.'],
        result: 'Serve un differenziale da 40 A (≥ 32 A del generale).',
      },
    ],
    site: [
      'Conserva le tabelle di coordinamento del costruttore nella documentazione del quadro.',
      'Cambiando marca di un dispositivo, il coordinamento con il resto del quadro va rivalutato.',
    ],
    mistakes: [
      'Mescolare marche diverse dando per scontato il back-up.',
      'Differenziale puro con In inferiore al magnetotermico a monte.',
      'Ignorare l’energia passante con cavi piccoli in quadri con Icc alta.',
    ],
    tips: [
      'L’energia passante si legge sui grafici $I^2 t$ del costruttore in funzione dell’Icc.',
      'Coordinamento vuol dire «far lavorare insieme»: ogni dispositivo protegge l’altro dove serve.',
    ],
    exercises: [
      { id: 'm3-l14-e1', type: 'num', q: 'Cavo 1,5 mm² PVC: energia massima ammessa (K²S²)?', answer: 29756, unit: 'A²s', explain: '$115^2 \\cdot 2{,}25 \\approx 29\\,756$ A²s.' },
      { id: 'm3-l14-e2', type: 'tf', q: 'Il back-up migliora la selettività.', answer: false, explain: 'La riduce sui guasti forti.' },
      { id: 'm3-l14-e3', type: 'mc', q: 'Generale 40 A, differenziale puro a valle: In minima del differenziale?', options: ['25 A', '32 A', '40 A', '16 A'], answer: 2, explain: 'Almeno quanto il generale.' },
    ],
    summary: [
      'Back-up ammesso con coordinamento del costruttore (434.3.1).',
      'Differenziale puro: protezione da sovracorrenti a cura di altri (536.2.2).',
      'Limitatori: $I^2 t_{passante} \\le K^2 S^2$.',
      'Stessa marca e tabelle per i coordinamenti.',
    ],
    exam: [
      { id: 'm3-l14-q1', type: 'tf', q: 'Il back-up è ammesso solo se i due dispositivi sono coordinati.', answer: true, explain: '434.3.1.' },
      { id: 'm3-l14-q2', type: 'num', q: 'Cavo 2,5 mm² PVC, energia passante dichiarata 40 000 A²s: margine rispetto a K²S² (82 656 A²s)?', answer: 42656, unit: 'A²s', explain: '$82\\,656 - 40\\,000 = 42\\,656$ A²s: protetto.' },
      { id: 'm3-l14-q3', type: 'mc', q: 'Un differenziale puro deve sopportare…', options: ['nulla', 'le sollecitazioni del cortocircuito a valle', 'solo la corrente nominale', 'le sovratensioni'], answer: 1, explain: '536.2.2.' },
      { id: 'm3-l14-q4', type: 'tf', q: 'Cambiando marca a un interruttore il coordinamento resta automaticamente valido.', answer: false, explain: 'Le tabelle sono per combinazioni specifiche.' },
      { id: 'm3-l14-q5', type: 'mc', q: 'Perché il back-up funziona?', options: ['Le tensioni d’arco dei due interruttori si sommano e limitano la corrente', 'Il secondo interruttore è più grande', 'Per la terra', 'Non funziona'], answer: 0, explain: 'Archi in serie.' },
      { id: 'm3-l14-q6', type: 'num', q: 'Energia ammessa per 4 mm² in PVC?', answer: 211600, unit: 'A²s', explain: '$115^2 \\cdot 16 = 211\\,600$ A²s.' },
      { id: 'm3-l14-q7', type: 'mc', q: 'Generale 63 A con differenziale puro da 40 A a valle: problema?', options: ['Nessuno', 'Il differenziale può essere sovraccaricato', 'Interviene troppo presto', 'Non rileva le dispersioni'], answer: 1, explain: 'Non è protetto dal sovraccarico.' },
    ],
  },
  {
    id: 'm3-l15',
    objectives: [
      'Distinguere sovratensioni di origine atmosferica e di manovra.',
      'Usare le categorie di tenuta all’impulso (2007, 443, Tab. 44A).',
      'Scegliere e installare un SPD con collegamenti corti.',
    ],
    review: ['Induttanza: $V = L\\, di/dt$.'],
    theory: [
      'Le **sovratensioni** possono arrivare da fulmini diretti o vicini (accoppiamento su linee aeree e cavi) o da manovre sulla rete (apertura di carichi induttivi, guasti). Durano microsecondi ma arrivano a migliaia di volt.',
      'Tab. 44A (2007) per 230/400 V: categoria **IV** 6 kV (origine dell’impianto, contatori), **III** 4 kV (quadri, cavi, prese, impianto fisso), **II** 2,5 kV (elettrodomestici, utensili), **I** 1,5 kV (apparecchi sensibili). I componenti devono avere una tenuta all’impulso non inferiore a quella richiesta (443.4.1).',
      'La necessità degli SPD dipende dalla valutazione del rischio (CEI EN 62305-2, richiamata in 443); se installati, devono limitare le sovratensioni sotto la tenuta degli apparecchi protetti.',
      'SPD **tipo 1** (correnti di fulmine parziali, all’ingresso di edifici con LPS), **tipo 2** (quadri di distribuzione), **tipo 3** (vicino agli apparecchi). Parametri: **Up** livello di protezione, **In** corrente nominale di scarica, **Imax** o **Iimp**.',
      'I collegamenti dell’SPD (verso le fasi e verso il PE) devono essere **più corti possibile**: la loro induttanza aggiunge tensione al livello di protezione.',
    ],
    physics: [
      'Un conduttore ha circa 1 µH di induttanza per metro. Con una corrente di scarica che cresce di 1 kA/µs: $V = L\\, di/dt = 10^{-6} \\cdot 10^{9} = 1000$ V per ogni metro di collegamento, che si somma a Up.',
    ],
    formulas: [
      { tex: 'V_L = L \\dfrac{di}{dt}', meaning: 'Tensione aggiunta dai collegamenti dell’SPD', units: 'V (L in H, di/dt in A/s)' },
      { tex: 'U_{protetto} \\approx U_p + V_L', meaning: 'Tensione vista dall’apparecchio', units: 'V' },
    ],
    examples: [
      {
        title: 'Collegamenti troppo lunghi',
        steps: ['SPD con Up = 1,3 kV; collegamenti totali 1 m (≈ 1 µH); di/dt = 1 kA/µs.', '$V_L \\approx 1$ kV → $U \\approx 2{,}3$ kV.'],
        result: 'Quasi al limite della categoria II (2,5 kV): accorciare i collegamenti.',
      },
    ],
    site: [
      'Monta l’SPD vicino alla barra di terra del quadro e collega con cavi corti e diritti.',
      'Controlla periodicamente l’indicatore di fine vita dell’SPD: dopo scariche importanti va sostituito.',
      'A monte dell’SPD serve la protezione indicata dal costruttore (fusibile o interruttore).',
    ],
    mistakes: [
      'Installare l’SPD lontano dalla barra PE con cavi lunghi e arrotolati.',
      'Ignorare la segnalazione di fine vita.',
      'Credere che l’SPD protegga da sovratensioni permanenti (per esempio neutro interrotto).',
    ],
    tips: [
      'L’SPD protegge dalle sovratensioni impulsive (microsecondi), non da quelle lunghe: per quelle esistono i relè di massima e minima tensione.',
      'Nel laboratorio dell’app trovi l’SPD con i collegamenti verso il PE.',
    ],
    exercises: [
      { id: 'm3-l15-e1', type: 'num', q: '0,5 m di collegamenti (0,5 µH) e 2 kA/µs: tensione aggiunta?', answer: 1000, unit: 'V', explain: '$0{,}5 \\cdot 10^{-6} \\cdot 2 \\cdot 10^9 = 1000$ V.' },
      { id: 'm3-l15-e2', type: 'num', q: 'Tenuta all’impulso della categoria III a 230/400 V (Tab. 44A)?', answer: 4, unit: 'kV', explain: '4 kV.' },
      { id: 'm3-l15-e3', type: 'mc', q: 'SPD in un quadro di distribuzione senza LPS: tipo tipico?', options: ['Tipo 1', 'Tipo 2', 'Tipo 3', 'Nessuno'], answer: 1, explain: 'Tipo 2.' },
    ],
    summary: [
      'Sovratensioni atmosferiche e di manovra, impulsive.',
      'Tab. 44A: 6 / 4 / 2,5 / 1,5 kV (categorie IV–I).',
      'SPD tipo 1, 2, 3; Up, In, Imax.',
      'Collegamenti corti: 1 µH/m aggiunge tensione.',
    ],
    exam: [
      { id: 'm3-l15-q1', type: 'num', q: 'Tenuta richiesta agli elettrodomestici (categoria II) a 230/400 V?', answer: 2.5, unit: 'kV', explain: 'Tab. 44A.' },
      { id: 'm3-l15-q2', type: 'mc', q: 'L’SPD protegge da…', options: ['sovratensioni impulsive', 'sovraccarichi', 'dispersioni verso terra', 'neutro interrotto'], answer: 0, explain: 'Impulsi di breve durata.' },
      { id: 'm3-l15-q3', type: 'num', q: 'Up = 1,5 kV, collegamenti che aggiungono 0,8 kV: tensione sull’apparecchio?', answer: 2.3, unit: 'kV', explain: '$1{,}5 + 0{,}8 = 2{,}3$ kV.' },
      { id: 'm3-l15-q4', type: 'tf', q: 'La necessità degli SPD si valuta con l’analisi del rischio richiamata dalla norma (CEI EN 62305-2).', answer: true, explain: '443 (2007).' },
      { id: 'm3-l15-q5', type: 'mc', q: 'Perché i collegamenti dell’SPD devono essere corti?', options: ['Per estetica', 'La loro induttanza aggiunge tensione durante la scarica', 'Per la portata', 'Per il colore'], answer: 1, explain: '$V = L\\, di/dt$.' },
      { id: 'm3-l15-q6', type: 'num', q: 'Categoria IV a 230/400 V (Tab. 44A)?', answer: 6, unit: 'kV', explain: '6 kV all’origine dell’impianto.' },
      { id: 'm3-l15-q7', type: 'tf', q: 'Un SPD a fine vita continua a proteggere normalmente.', answer: false, explain: 'Va sostituito.' },
    ],
  },
  {
    id: 'm3-l16',
    objectives: [
      'Scegliere in modo coordinato tutte le protezioni di un quadro.',
      'Seguire una sequenza di verifiche senza dimenticare nulla.',
      'Documentare le scelte.',
    ],
    review: ['Tutto il modulo: sovraccarico, cortocircuito, differenziali, selettività, SPD.'],
    theory: [
      'Sequenza: (1) dati di ingresso: sistema (TT/TN), Icc al punto di consegna, potenza, carichi; (2) per ogni linea: Ib, Iz, In ($I_b \\le I_n \\le I_z$); (3) potere di interruzione ≥ Icc o back-up; (4) Icc minima a fondo linea e curva; (5) protezione contro i contatti indiretti ($R_E I_{\\Delta n} \\le 50$ V in TT; $Z_s I_a \\le U_0$ in TN); (6) protezione addizionale 30 mA dove richiesta; (7) tipo di differenziale (AC/A/F/B) in base ai carichi; (8) selettività tra differenziali e tra magnetotermici; (9) SPD se richiesti dalla valutazione del rischio; (10) schema e tabella.',
      'Ogni scelta ha un motivo: annotarlo rende il quadro verificabile e modificabile.',
      'L’app «Progetta impianto» esegue molte di queste verifiche: usala per controllare il tuo lavoro, non al posto del ragionamento.',
    ],
    physics: [
      'Tutte le protezioni proteggono due cose: le **persone** (contatti, differenziali) e le **cose** (cavi e apparecchi da sovracorrenti e sovratensioni).',
    ],
    formulas: [
      { tex: 'I_b \\le I_n \\le I_z,\\ P_{dI} \\ge I_{cc},\\ I_{cc,min} \\ge I_a', meaning: 'Le tre verifiche di massima corrente', units: 'A' },
      { tex: 'R_E I_{\\Delta n} \\le 50\\ \\text{V}\\ (TT),\\quad Z_s I_a \\le U_0\\ (TN)', meaning: 'Contatti indiretti', units: 'V' },
    ],
    examples: [
      {
        title: 'Quadro di un piccolo negozio (TT)',
        steps: ['Icc dichiarata 6 kA; RE misurata 40 Ω.', 'Generale 4P 40 A 6 kA; differenziale generale S 300 mA → 50/0,3 = 167 Ω ≥ 40 Ω ✔.', 'Linee luci B10 1,5 mm², prese C16 2,5 mm² con 30 mA tipo A, climatizzatore C16 con 30 mA tipo F.', 'SPD tipo 2 dopo la valutazione del rischio.'],
        result: 'Tutte le verifiche annotate nella tabella del quadro.',
      },
    ],
    site: [
      'Prima di consegnare: prova i differenziali con lo strumento, misura isolamento e continuità del PE, etichetta tutto.',
      'Lascia nel quadro una copia dello schema plastificata.',
    ],
    mistakes: [
      'Partire dai dispositivi «che ho in furgone» invece che dai dati dell’impianto.',
      'Saltare l’Icc minima a fondo linea.',
      'Scegliere il tipo di differenziale senza guardare i carichi.',
    ],
    tips: [
      'Una check-list scritta riduce gli errori anche ai più esperti: copia la sequenza nel tuo quaderno di cantiere.',
      'Ripeti l’esercizio con un quadro reale che conosci: è il modo migliore per fissare il metodo.',
    ],
    exercises: [
      { id: 'm3-l16-e1', type: 'mc', q: 'Primo dato da raccogliere per scegliere il potere di interruzione?', options: ['Il colore dei cavi', 'L’Icc al punto di consegna', 'Il numero di prese', 'La marca'], answer: 1, explain: 'Senza Icc non si sceglie.' },
      { id: 'm3-l16-e2', type: 'num', q: 'TT con RE = 120 Ω: IΔn massima del differenziale generale?', answer: 0.417, unit: 'A', explain: '$50/120 \\approx 0{,}42$ A: va bene 300 mA.' },
      { id: 'm3-l16-e3', type: 'tf', q: 'Il tipo di differenziale si sceglie in base agli apparecchi alimentati.', answer: true, explain: 'AC, A, F, B.' },
    ],
    summary: [
      'Dati → sovraccarico → cortocircuito (max e min) → contatti indiretti → 30 mA → tipo → selettività → SPD → documenti.',
      'Persone e cose.',
      'Ogni scelta motivata e annotata.',
      'Usare l’app per verificare.',
    ],
    exam: [
      { id: 'm3-l16-q1', type: 'mc', q: 'In TT la protezione contro i contatti indiretti si verifica con…', options: ['$Z_s I_a \\le U_0$', '$R_E I_{\\Delta n} \\le 50$ V', '$I_b \\le I_n$', '$I^2t \\le K^2S^2$'], answer: 1, explain: '413.1.4.2.' },
      { id: 'm3-l16-q2', type: 'tf', q: 'La verifica dell’Icc minima serve a garantire l’intervento magnetico a fondo linea.', answer: true, explain: 'Commento a 533.3.' },
      { id: 'm3-l16-q3', type: 'mc', q: 'Climatizzatore con inverter monofase: differenziale consigliato?', options: ['AC', 'F', 'Nessuno', 'Solo magnetotermico'], answer: 1, explain: 'Tipo F (o secondo il costruttore).' },
      { id: 'm3-l16-q4', type: 'num', q: 'Icc dichiarata 6 kA: potere minimo dei magnetotermici senza back-up?', answer: 6, unit: 'kA', explain: '≥ Icc.' },
      { id: 'm3-l16-q5', type: 'tf', q: 'Gli SPD vanno installati sempre senza valutazione.', answer: false, explain: 'Dipende dalla valutazione del rischio.' },
      { id: 'm3-l16-q6', type: 'mc', q: 'Quale protezione riguarda principalmente le persone?', options: ['Potere di interruzione', 'Differenziale e interruzione automatica sui guasti a terra', 'Relè termico del motore', 'SPD'], answer: 1, explain: 'Contatti indiretti e protezione addizionale.' },
      { id: 'm3-l16-q7', type: 'num', q: 'TT con generale 500 mA S: RE massima?', answer: 100, unit: 'Ω', explain: '$50/0{,}5 = 100$ Ω.' },
    ],
  },
  {
    id: 'm3-l17',
    objectives: [
      'Proteggere un motore asincrono da sovraccarico, cortocircuito e mancanza fase.',
      'Scegliere tra salvamotore e fusibili aM + relè termico.',
      'Regolare il relè termico sulla corrente di targa.',
    ],
    review: ['Fusibili aM; curve magnetiche; potenza trifase.'],
    theory: [
      'Il motore assorbe allo spunto 6–8 volte la corrente nominale per alcuni secondi: le protezioni devono tollerarlo e intervenire invece su sovraccarichi prolungati, rotore bloccato, mancanza fase e cortocircuiti.',
      '**Relè termico**: si regola sulla corrente di targa del motore. La **classe di intervento** (CEI EN 60947-4-1) indica il tempo massimo a 7,2 volte la regolazione: classe 10 entro 10 s (avviamenti normali), classi 20 e 30 per avviamenti lunghi (ventilatori pesanti, centrifughe).',
      '**Salvamotore**: interruttore con termico regolabile e magnetico fisso (circa 12–14 volte la corrente massima di regolazione), spesso sensibile alla mancanza fase. Combinato con un contattore forma un avviatore.',
      'Alternativa: **fusibili aM** per il cortocircuito + **relè termico** sul contattore per il sovraccarico.',
      'Corrente nominale del motore: $I_n = \\dfrac{P}{\\sqrt{3}\\, U \\cos\\varphi\\, \\eta}$, con P potenza meccanica resa all’albero (quella di targa).',
    ],
    physics: [
      'Con una fase mancante il motore continua a girare (se già in moto) assorbendo più corrente sulle due fasi rimaste e si surriscalda: un buon relè termico rileva lo squilibrio e interviene prima.',
    ],
    formulas: [
      { tex: 'I_n = \\dfrac{P}{\\sqrt{3}\\, U \\cos\\varphi\\, \\eta}', meaning: 'Corrente nominale del motore trifase', units: 'A' },
      { tex: 'I_{spunto} \\approx (6 \\div 8)\\, I_n', meaning: 'Corrente di avviamento diretto', units: 'A' },
    ],
    examples: [
      {
        title: 'Pompa da 4 kW',
        steps: ['P = 4 kW, 400 V, cos φ = 0,82, η = 0,86.', '$I_n = 4000/(1{,}732 \\cdot 400 \\cdot 0{,}82 \\cdot 0{,}86) \\approx 8{,}2$ A.', 'Salvamotore 6,3–10 A regolato a 8,2 A, classe 10.'],
        result: 'Spunto circa 50–65 A, ben sotto il magnetico del salvamotore (circa 130 A).',
      },
    ],
    site: [
      'Regola il termico sulla corrente di targa, non «un po’ più alta per sicurezza».',
      'Se il motore fa scattare il termico, misura le tre correnti: uno squilibrio forte indica problemi di alimentazione o di avvolgimento.',
      'Il calcolatore «Corrente dei motori» dell’app fa il calcolo con cos φ e rendimento.',
    ],
    mistakes: [
      'Proteggere un motore solo con un magnetotermico di curva C sovradimensionato.',
      'Regolare il termico molto sopra la targa.',
      'Usare la potenza di targa come se fosse quella elettrica assorbita.',
    ],
    tips: [
      'La potenza di targa del motore è quella meccanica resa: quella elettrica assorbita è maggiore (diviso η).',
      'Nel laboratorio industriale dell’app trovi salvamotori e contattori con autoritenuta.',
    ],
    exercises: [
      { id: 'm3-l17-e1', type: 'num', q: 'Motore 7,5 kW, 400 V, cos φ = 0,85, η = 0,88: corrente nominale?', answer: 14.47, unit: 'A', explain: '$7500/(1{,}732 \\cdot 400 \\cdot 0{,}85 \\cdot 0{,}88) \\approx 14{,}5$ A.' },
      { id: 'm3-l17-e2', type: 'num', q: 'Con spunto 7 In: corrente di avviamento?', answer: 101.3, unit: 'A', explain: '$7 \\cdot 14{,}47 \\approx 101$ A.' },
      { id: 'm3-l17-e3', type: 'mc', q: 'Classe 10 del relè termico significa intervento a 7,2 Ir entro…', options: ['1 s', '10 s', '100 s', '10 min'], answer: 1, explain: 'Classe = tempo massimo in secondi.' },
    ],
    summary: [
      'Spunto 6–8 In da tollerare.',
      'Termico regolato sulla targa; classe 10/20/30.',
      'Salvamotore o fusibili aM + relè termico.',
      '$I_n = P/(\\sqrt{3} U \\cos\\varphi\\, \\eta)$.',
    ],
    exam: [
      { id: 'm3-l17-q1', type: 'num', q: 'Motore 11 kW, 400 V, cos φ = 0,86, η = 0,9: corrente nominale?', answer: 20.51, unit: 'A', explain: '$11000/(1{,}732 \\cdot 400 \\cdot 0{,}86 \\cdot 0{,}9) \\approx 20{,}5$ A.' },
      { id: 'm3-l17-q2', type: 'mc', q: 'Avviamento molto lungo (grande volano): classe del relè termico?', options: ['10', '20 o 30', '5', 'Nessuna'], answer: 1, explain: 'Classi più lente.' },
      { id: 'm3-l17-q3', type: 'tf', q: 'Il salvamotore ha magnetico fisso e termico regolabile.', answer: true, explain: 'Tipicamente sì.' },
      { id: 'm3-l17-q4', type: 'mc', q: 'Con fusibili aM, il sovraccarico del motore è affidato a…', options: ['ai fusibili', 'al relè termico', 'al differenziale', 'all’SPD'], answer: 1, explain: 'aM proteggono solo dal cortocircuito.' },
      { id: 'm3-l17-q5', type: 'tf', q: 'Un motore con una fase mancante assorbe meno corrente e si raffredda.', answer: false, explain: 'Le due fasi rimaste si sovraccaricano.' },
      { id: 'm3-l17-q6', type: 'mc', q: 'Il relè termico si regola…', options: ['sulla corrente di targa del motore', 'sulla corrente di spunto', 'al massimo della scala', 'sulla corrente del contattore'], answer: 0, explain: 'Corrente di targa.' },
      { id: 'm3-l17-q7', type: 'num', q: 'Motore 3 kW resi, η = 0,85: potenza elettrica assorbita?', answer: 3.53, unit: 'kW', explain: '$3/0{,}85 \\approx 3{,}53$ kW.' },
    ],
  },
  {
    id: 'm3-l18',
    objectives: [
      'Applicare le conoscenze del modulo a casi reali di cantiere.',
      'Individuare la causa più probabile di un intervento intempestivo o mancato.',
      'Proporre una correzione corretta e verificabile.',
    ],
    review: ['Tutto il modulo 3.'],
    theory: [
      '**Caso 1 – Scatta il C16 all’accensione del faro esterno**: lampade con alimentatore e forte inrush su una linea lunga. Verifica: guasto assente (isolamento ok), corrente di spunto; soluzione: curva adeguata solo se l’Icc a fondo linea la consente, oppure dispositivi limitatori di inrush.',
      '**Caso 2 – Il differenziale generale scatta insieme a quello della linea**: generale non selettivo. Soluzione: generale tipo S con IΔn almeno 3 volte (commento 536.3) e verifica della terra con la nuova IΔn.',
      '**Caso 3 – Linea al capannone con C32 che non interviene su guasto a terra (TN)**: Zs troppo alta. Soluzione: sezione maggiore, curva B o differenziale.',
      '**Caso 4 – Differenziale tipo AC che non scatta alla prova con wallbox installata**: possibile saturazione per correnti continue. Soluzione: tipo B o protezione dichiarata dal costruttore della wallbox.',
      '**Caso 5 – Quadro nuovo vicino alla cabina con modulari da 4,5 kA**: Icc presunta 12 kA. Soluzione: potere adeguato o back-up certificato.',
    ],
    physics: [
      'Ogni caso si risolve tornando alla grandezza fisica giusta: corrente di spunto, corrente di guasto, impedenza dell’anello, forma d’onda della corrente differenziale, Icc.',
    ],
    formulas: [
      { tex: 'Z_s I_a \\le U_0,\\quad R_E I_{\\Delta n} \\le U_L,\\quad P_{dI} \\ge I_{cc}', meaning: 'Le verifiche più usate nei casi', units: '—' },
    ],
    examples: [
      {
        title: 'Caso 3 in numeri',
        steps: ['C32: Ia = 320 A; Zs max = 230/320 ≈ 0,72 Ω.', 'Misurata Zs = 1,1 Ω ✘.', 'Con differenziale 0,3 A: $Z_s \\le 230/0{,}3 = 767$ Ω ✔.'],
        result: 'Il differenziale risolve la protezione dai contatti indiretti; il cortocircuito fase-neutro va comunque verificato (Icc minima).',
      },
    ],
    site: [
      'Davanti a un problema, raccogli i dati (quando, cosa era acceso, meteo), misura, poi decidi.',
      'Non aumentare mai una protezione senza aver verificato cavo e guasti.',
      'Prova gli scenari del Troubleshooting: sono costruiti con lo stesso metodo.',
    ],
    mistakes: [
      'Cambiare dispositivi a tentativi.',
      'Risolvere un intervento intempestivo togliendo una protezione.',
      'Non documentare la modifica.',
    ],
    tips: [
      'Il buon tecnico non è quello che non trova guasti, ma quello che li spiega.',
      'Scrivi ogni caso reale nel quaderno di cantiere e trasformalo in flashcard con il tutor.',
    ],
    exercises: [
      { id: 'm3-l18-e1', type: 'num', q: 'C25: Zs massima a 230 V (10 In)?', answer: 0.92, unit: 'Ω', explain: '$230/250 = 0{,}92$ Ω.' },
      { id: 'm3-l18-e2', type: 'mc', q: 'Wallbox con differenziale AC che non scatta alla prova: soluzione?', options: ['Tipo B o protezione dichiarata dal costruttore', 'Differenziale più sensibile AC', 'Togliere il differenziale', 'Curva D'], answer: 0, explain: 'Rilevazione della continua.' },
      { id: 'm3-l18-e3', type: 'tf', q: 'Il generale differenziale che scatta insieme alla linea si risolve con un tipo S a IΔn adeguata.', answer: true, explain: 'Selettività (commento 536.3).' },
    ],
    summary: [
      'Dati → misure → grandezza fisica → correzione.',
      'Spunti, selettività, Zs, forma d’onda, Icc.',
      'Mai togliere protezioni per risolvere.',
      'Documentare ogni modifica.',
    ],
    exam: [
      { id: 'm3-l18-q1', type: 'mc', q: 'C32 in TN con Zs misurata 1,1 Ω (max 0,72 Ω). Soluzione corretta?', options: ['Curva D', 'Differenziale sulla linea o sezione maggiore', 'Interruttore 40 A', 'Nessuna'], answer: 1, explain: 'Ridurre Zs o usare Ia = IΔn.' },
      { id: 'm3-l18-q2', type: 'tf', q: 'Modulari da 4,5 kA vanno bene con Icc presunta 12 kA senza altro.', answer: false, explain: 'Serve potere adeguato o back-up certificato.' },
      { id: 'm3-l18-q3', type: 'num', q: 'Differenziale a valle 30 mA, generale S: IΔn minima del generale (rapporto 3)?', answer: 90, unit: 'mA', explain: '$3 \\cdot 30 = 90$ mA: in pratica 100 mA o 300 mA.' },
      { id: 'm3-l18-q4', type: 'mc', q: 'Prima azione davanti a un interruttore che scatta?', options: ['Sostituirlo', 'Raccogliere informazioni e misurare', 'Aumentare la taglia', 'Ponticellarlo'], answer: 1, explain: 'Metodo.' },
      { id: 'm3-l18-q5', type: 'num', q: 'Icc a fondo linea 150 A: In massima di un curva C con intervento magnetico garantito?', answer: 15, unit: 'A', explain: '$150/10 = 15$ A → in pratica 10 A, oppure curva B 16 A (80 A).' },
      { id: 'm3-l18-q6', type: 'tf', q: 'Un differenziale risolve anche la protezione dal cortocircuito fase-neutro.', answer: false, explain: 'Non vede il cortocircuito fase-neutro.' },
      { id: 'm3-l18-q7', type: 'mc', q: 'Faro esterno che fa scattare il C16 solo all’accensione, isolamento ok: causa più probabile?', options: ['Dispersione', 'Corrente di inrush', 'Sovratensione', 'Neutro interrotto'], answer: 1, explain: 'Spunto di accensione.' },
    ],
  },
];
