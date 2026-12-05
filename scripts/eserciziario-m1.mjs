// Eserciziario del modulo 1 (Elettrotecnica fondamentale): un capitolo per ognuna delle 18 lezioni.
// Tutti i risultati delle soluzioni sono calcolati qui, dagli stessi dati del testo.
// Uso: node scripts/eserciziario-m1.mjs <cartella-di-uscita>   → scrive eserciziario-m1.html (poi stampato in PDF)
import { r, n, t, RHO20, ALPHA, SQ3, W, deg, S, res as R_, src, dot, FIG_KIRCH, FORM_BASE, renderBook } from './eserc-lib.mjs';

const CH = [];
let cur;
const chap = (title, intro) => {
  cur = { n: CH.length + 1, title, intro, ex: [] };
  CH.push(cur);
};
/** lv 1-3, space = righe da 9 mm */
const E = (lv, title, text, ask, space, sol, res, fig) => cur.ex.push({ lv, title, text, ask, space, sol, res, fig });
const tanOf = (c) => Math.tan(Math.acos(c));
const IN = (a, b, c) => Math.sqrt(a * a + b * b + c * c - a * b - b * c - c * a);

// figure locali
const FIG_PONTE = S(300, 200, `
  <path d="M60 30 H230 M60 170 H230 M60 30 V170 M110 30 V45 M110 81 V119 M110 155 V170 M230 30 V45 M230 81 V119 M230 155 V170 M110 100 H154 M186 100 H230"/>${src(60, 100, 'U')}
  ${R_(110, 45, 'R₁', true)}${R_(110, 119, 'R₂', true)}${R_(230, 45, 'R₃', true)}${R_(230, 119, 'Rₓ', true)}
  <circle cx="170" cy="100" r="16" fill="#fff"/><text x="165" y="105" stroke="none" fill="#111">G</text>
  ${dot(110, 30)}${dot(110, 170)}${dot(230, 30)}${dot(230, 170)}${dot(110, 100)}${dot(230, 100)}`);
const FIG_MISTO2 = S(380, 170, `
  <path d="M60 30 H210 M210 30 V58 M210 30 H320 V48 M210 94 V140 M320 84 V92 M320 128 V140 M60 140 H320 M60 30 V140"/>${src(60, 85, 'U')}
  ${R_(110, 30, 'R₁')}${R_(210, 58, 'R₂', true)}${R_(320, 48, 'R₃', true)}${R_(320, 92, 'R₄', true)}${dot(210, 30)}${dot(210, 140)}`);

// ===== 1. Carica, corrente e tensione =====
chap('Carica, corrente e tensione', 'Unità di misura, multipli e sottomultipli, carica elettrica, corrente come carica nel tempo, tensione come lavoro per unità di carica.');
E(1, 'Multipli e sottomultipli', 'Converti le seguenti grandezze nell’unità indicata.', ['350 mA in A; 2,5 kA in A; 0,048 A in mA.', '15 kV in V; 230 V in kV; 0,4 kV in V.', r`$4{,}7$ kΩ in Ω; $1{,}2$ MΩ in kΩ; 820 Ω in kΩ.`], 3,
  ['0,35 A; 2.500 A; 48 mA', '15.000 V; 0,23 kV; 400 V', '4.700 Ω; 1.200 kΩ; 0,82 kΩ'], '0,35 A; 2.500 A; 48 mA / 15.000 V; 0,23 kV; 400 V / 4.700 Ω; 1.200 kΩ; 0,82 kΩ');
{
  const Ah = 60, Q = Ah * 3600, I = 4;
  E(1, 'Capacità di una batteria', r`Una batteria da auto ha una capacità di $${Ah}$ Ah.`, ['Quanta carica, in coulomb, può erogare?', r`Per quante ore può alimentare un carico costante da $${I}$ A?`, 'La capacità è dichiarata in 20 ore: qual è la corrente di scarica corrispondente?'], 4,
    [r`$Q = ${Ah} \cdot 3600 = ${t(Q, 0)}$ C (1 Ah = 3600 C)`, r`$t = ${Ah}/${I} = ${t(Ah / I, 0)}$ h`, r`$I_{20} = ${Ah}/20 = ${t(Ah / 20, 0)}$ A`], `${n(Q, 0)} C; ${n(Ah / I, 0)} h; ${n(Ah / 20, 0)} A`);
}
{
  const Wj = 6, Q = 0.5, V = Wj / Q;
  E(1, 'Lavoro e tensione', r`Per spostare una carica di $${t(Q, 1)}$ C tra due punti di un circuito serve un lavoro di $${Wj}$ J.`, ['Qual è la tensione tra i due punti?', 'Quanto lavoro serve per spostare 3 C tra gli stessi punti?', r`Quanti elettroni formano la carica di $${t(Q, 1)}$ C?`], 4,
    [r`$V = W/Q = ${Wj}/${t(Q, 1)} = ${t(V, 0)}$ V`, r`$W = V Q = ${t(V, 0)} \cdot 3 = ${t(V * 3, 0)}$ J`, r`$N = ${t(Q, 1)} / (1{,}602 \cdot 10^{-19}) = ${t(Q / 1.602e-19 / 1e18, 2)} \cdot 10^{18}$`], `${n(V, 0)} V; ${n(V * 3, 0)} J; ${n(Q / 1.602e-19 / 1e18, 2)}·10¹⁸ elettroni`);
}
{
  const Q = 20, ts = 0.5e-3, I = Q / ts;
  E(1, 'Corrente di un fulmine', r`Una scarica atmosferica trasporta $${Q}$ C in $0{,}5$ ms.`, ['Qual è la corrente media della scarica?', 'Quante volte è più grande della corrente nominale di un interruttore da 16 A?', 'Perché, nonostante la corrente enorme, l’energia di un fulmine è limitata nel tempo?'], 3,
    [r`$I = Q/t = ${Q} / (0{,}5 \cdot 10^{-3}) = ${t(I, 0)}$ A $= ${t(I / 1000, 0)}$ kA`, r`$${t(I, 0)}/16 = ${t(I / 16, 0)}$ volte`, 'Perché dura pochissimo: l’energia dipende dalla potenza moltiplicata per il tempo, che qui è di frazioni di millisecondo.'], `${n(I / 1000, 0)} kA; ${n(I / 16, 0)} volte`);
}

// ===== 2. Resistenza e legge di Ohm =====
chap('Resistenza e legge di Ohm', 'La relazione V = R I, la conduttanza, la caratteristica tensione-corrente.');
{
  const a = 12 / 47, b = 0.02 * 470, c = 230 / 4.6;
  E(1, 'Tre usi della legge di Ohm', '', [r`Un resistore da $47\ \Omega$ è collegato a 12 V: quale corrente lo attraversa?`, r`Quale tensione serve per far passare 20 mA in un resistore da $470\ \Omega$?`, 'Un apparecchio collegato a 230 V assorbe 4,6 A: qual è la sua resistenza?'], 4,
    [r`$I = V/R = 12/47 = ${t(a, 3)}$ A $= ${t(a * 1000, 0)}$ mA`, r`$V = R I = 470 \cdot 0{,}020 = ${t(b, 1)}$ V`, r`$R = V/I = 230/4{,}6 = ${t(c, 0)}\ \Omega$`], `${n(a * 1000, 0)} mA; ${n(b, 1)} V; ${n(c, 0)} Ω`);
}
E(1, 'Caratteristica V-I', 'Misurando un resistore si ottengono le coppie (2 V; 0,1 A), (4 V; 0,2 A), (6 V; 0,3 A), (8 V; 0,4 A).', ['Disegna il grafico tensione-corrente.', 'Il componente è ohmico? Quanto vale la sua resistenza?', 'Che corrente prevedi a 15 V?'], 6,
  ['Punti allineati su una retta che passa per l’origine.', r`Sì: $V/I$ è costante, $R = 2/0{,}1 = 20\ \Omega$`, r`$I = 15/20 = 0{,}75$ A`], 'retta per l’origine; sì, 20 Ω; 0,75 A');
{
  const Rc = 1000;
  E(2, 'Il corpo umano come resistenza', r`Assumi per il percorso mano-piedi una resistenza indicativa di $${t(Rc, 0)}\ \Omega$ (il valore reale varia molto con pelle, contatto e tensione).`, ['Che corrente attraversa il corpo a 230 V?', 'E a 50 V?', 'Con quale tensione la corrente sarebbe di 30 mA?'], 4,
    [r`$I = 230/${Rc} = 0{,}230$ A $= 230$ mA: molto pericolosa`, r`$I = 50/${Rc} = 50$ mA`, r`$V = ${Rc} \cdot 0{,}030 = 30$ V`], '230 mA; 50 mA; 30 V');
}
{
  const R = 25, G = 1 / R;
  E(1, 'Conduttanza', r`Un resistore ha $R = ${R}\ \Omega$.`, ['Calcola la conduttanza in siemens e in millisiemens.', r`Calcola la corrente a 12 V usando $I = G V$.`, 'Se la resistenza raddoppia, cosa succede alla conduttanza?'], 3,
    [r`$G = 1/R = 1/${R} = ${t(G, 2)}$ S $= ${t(G * 1000, 0)}$ mS`, r`$I = ${t(G, 2)} \cdot 12 = ${t(G * 12, 2)}$ A`, 'Si dimezza.'], `${n(G, 2)} S = ${n(G * 1000, 0)} mS; ${n(G * 12, 2)} A; si dimezza`);
}

// ===== 3. Resistività e cavi =====
chap('Resistività, conduttività e resistenza dei cavi', 'La formula R = ρL/S, il confronto rame-alluminio, la variazione della resistenza con la temperatura.');
{
  const L = 50, Sx = 2.5, R1 = (RHO20 * L) / Sx, Ra = 2 * R1, R70 = Ra * (1 + ALPHA * 50);
  E(1, 'Resistenza di una linea monofase', r`Una linea monofase in rame da $${t(Sx, 1)}$ mm² è lunga $${L}$ m (la corrente va e torna, quindi i conduttori percorsi sono due).`, ['Resistenza di un conduttore a 20 °C.', 'Resistenza dell’anello andata-ritorno.', 'Resistenza dell’anello con i conduttori a 70 °C.'], 4,
    [r`$R = \rho L/S = 0{,}0172 \cdot ${L}/${t(Sx, 1)} = ${t(R1, 3)}\ \Omega$`, r`$R_{anello} = 2 \cdot ${t(R1, 3)} = ${t(Ra, 3)}\ \Omega$`, r`$R_{70} = ${t(Ra, 3)} \cdot (1 + 0{,}00393 \cdot 50) = ${t(R70, 3)}\ \Omega$`], `${n(R1, 3)} Ω; ${n(Ra, 3)} Ω; ${n(R70, 3)} Ω`);
}
{
  const RAL = 0.0282, Scu = 16, Sal = (Scu * RAL) / RHO20, Rkm = (RHO20 * 1000) / Scu;
  E(2, 'Rame o alluminio?', r`Un cavo in rame da $${Scu}$ mm² va sostituito con uno in alluminio ($\rho_{Al} = 0{,}0282\ \Omega\cdot\text{mm}^2/\text{m}$) con la stessa resistenza.`, ['Resistenza di 1 km del cavo in rame a 20 °C.', 'Sezione minima teorica del cavo in alluminio.', 'Quale sezione commerciale scegli tra 25 e 35 mm²?'], 4,
    [r`$R = 0{,}0172 \cdot 1000/${Scu} = ${t(Rkm, 3)}\ \Omega$`, r`$S_{Al} = S_{Cu}\,\rho_{Al}/\rho_{Cu} = ${Scu} \cdot 0{,}0282/0{,}0172 = ${t(Sal, 2)}$ mm²`, r`35 mm²: con 25 mm² la resistenza sarebbe maggiore di quella del rame.`], `${n(Rkm, 3)} Ω; ${n(Sal, 2)} mm²; 35 mm²`);
}
{
  const R = 0.92, Sx = 1.5, L = (R * Sx) / RHO20;
  E(2, 'Quanto cavo resta nella matassa?', r`Una matassa di filo di rame da $${t(Sx, 1)}$ mm², misurata con l’ohmmetro tra i due capi a 20 °C, dà $${t(R, 2)}\ \Omega$.`, ['Calcola la lunghezza del filo.', 'Perché la misura va fatta con il filo a temperatura ambiente?'], 3,
    [r`$L = R S/\rho = ${t(R, 2)} \cdot ${t(Sx, 1)}/0{,}0172 = ${t(L, 1)}$ m`, 'Perché la resistenza aumenta con la temperatura: un filo caldo sembrerebbe più lungo.'], `${n(L, 1)} m`);
}
{
  const R20 = 1.2, Rh = 1.45, T = 20 + (Rh / R20 - 1) / ALPHA;
  E(2, 'Temperatura di un avvolgimento', r`L’avvolgimento in rame di un motore misura $${t(R20, 2)}\ \Omega$ a 20 °C e $${t(Rh, 2)}\ \Omega$ subito dopo un lungo funzionamento.`, ['Di quanto per cento è aumentata la resistenza?', 'Stima la temperatura media dell’avvolgimento.'], 4,
    [r`$\dfrac{${t(Rh, 2)} - ${t(R20, 2)}}{${t(R20, 2)}} = ${t((Rh / R20 - 1) * 100, 1)}\%$`, r`$T = 20 + \dfrac{R_T/R_{20} - 1}{\alpha} = 20 + \dfrac{${t(Rh / R20 - 1, 4)}}{0{,}00393} = ${t(T, 1)}$ °C`], `+${n((Rh / R20 - 1) * 100, 1)}%; ${n(T, 1)} °C`);
}
{
  const d = 0.5, Sx = Math.PI * (d / 2) ** 2, R = (RHO20 * 10) / Sx;
  E(1, 'Dal diametro alla sezione', r`Un filo di rame ha diametro $${t(d, 1)}$ mm.`, ['Calcola la sezione in mm².', 'Calcola la resistenza di 10 m di filo a 20 °C.'], 3,
    [r`$S = \pi d^2/4 = \pi \cdot ${t(d, 1)}^2/4 = ${t(Sx, 4)}$ mm²`, r`$R = 0{,}0172 \cdot 10/${t(Sx, 4)} = ${t(R, 3)}\ \Omega$`], `${n(Sx, 4)} mm²; ${n(R, 3)} Ω`);
}

// ===== 4. Potenza ed effetto Joule =====
chap('Potenza elettrica ed effetto Joule', 'P = V I = R I² = V²/R, potenza massima dei resistori, perdite nei cavi, calore.');
{
  const P = 2000, I = P / 230, R = 230 ** 2 / P, P2 = 220 ** 2 / R;
  E(1, 'Bollitore', r`Un bollitore riporta in targa $${P}$ W, 230 V.`, ['Corrente assorbita.', 'Resistenza dell’elemento riscaldante.', 'Potenza se la tensione scende a 220 V (resistenza costante).'], 4,
    [r`$I = P/V = ${P}/230 = ${t(I, 2)}$ A`, r`$R = V^2/P = 230^2/${P} = ${t(R, 2)}\ \Omega$`, r`$P = 220^2/${t(R, 2)} = ${t(P2, 0)}$ W: la potenza scende col quadrato della tensione`], `${n(I, 2)} A; ${n(R, 2)} Ω; ${n(P2, 0)} W`);
}
{
  const R = 100, Pm = 0.25, Im = Math.sqrt(Pm / R), Vm = Math.sqrt(Pm * R), P12 = 144 / R;
  E(1, 'Potenza massima di un resistore', r`Un resistore da $${R}\ \Omega$ è dichiarato per $0{,}25$ W.`, ['Corrente massima ammessa.', 'Tensione massima ammessa.', 'Si può collegare a 12 V?'], 4,
    [r`$I = \sqrt{P/R} = \sqrt{0{,}25/${R}} = ${t(Im, 3)}$ A $= ${t(Im * 1000, 0)}$ mA`, r`$V = \sqrt{P R} = ${t(Vm, 0)}$ V`, r`No: $P = 12^2/${R} = ${t(P12, 2)}$ W, quasi sei volte il massimo: si brucia.`], `${n(Im * 1000, 0)} mA; ${n(Vm, 0)} V; no (${n(P12, 2)} W)`);
}
{
  const I = 16, Rl = 0.4, P = Rl * I * I, Eday = (P * 8) / 1000;
  E(2, 'Perdite in un cavo', r`Una linea con resistenza dell’anello $${t(Rl, 1)}\ \Omega$ porta $${I}$ A per 8 ore al giorno.`, ['Potenza dissipata nel cavo.', 'Energia persa in un giorno e in un anno.', 'Se si raddoppia la sezione, come cambiano le perdite?'], 4,
    [r`$P = R I^2 = ${t(Rl, 1)} \cdot ${I}^2 = ${t(P, 1)}$ W`, r`$E = ${t(P, 1)} \cdot 8 = ${t(Eday, 3)}$ kWh/giorno; $${t(Eday * 365, 0)}$ kWh/anno`, r`La resistenza si dimezza e anche le perdite: $${t(P / 2, 1)}$ W`], `${n(P, 1)} W; ${n(Eday, 3)} kWh/g, ${n(Eday * 365, 0)} kWh/anno; ${n(P / 2, 1)} W`);
}
{
  const m = 1, dT = 85, c = 4186, Q = m * c * dT, eta = 0.9, Eel = Q / eta, P = 2000, ts = Eel / P;
  E(2, 'Scaldare un litro d’acqua', r`Con un bollitore da 2 kW (rendimento 90%) si porta 1 litro d’acqua da 15 °C a 100 °C. Calore specifico dell’acqua $c = 4186$ J/(kg·°C).`, ['Calore necessario all’acqua.', 'Energia elettrica prelevata dalla rete, in J e in kWh.', 'Tempo necessario.'], 5,
    [r`$Q = m c \Delta T = 1 \cdot 4186 \cdot ${dT} = ${t(Q, 0)}$ J`, r`$E = Q/\eta = ${t(Eel, 0)}$ J $= ${t(Eel / 3.6e6, 3)}$ kWh`, r`$t = E/P = ${t(ts, 0)}$ s $\approx ${Math.floor(ts / 60)}$ min $${Math.round(ts % 60)}$ s`], `${n(Q, 0)} J; ${n(Eel / 3.6e6, 3)} kWh; ${n(ts, 0)} s`);
}

// ===== 5. Energia e consumi =====
chap('Energia elettrica e consumi', 'E = P·t, kWh e joule, bilanci energetici di una casa, risparmio e accumulo. I prezzi sono ipotetici, solo per esercizio.');
E(1, 'Conversioni di energia', '', ['Quanti joule sono 2,5 kWh?', 'Quanti kWh sono 18 MJ?', 'Per quanto tempo deve restare accesa una stufa da 1,5 kW per consumare 1 kWh?'], 3,
  [r`$2{,}5 \cdot 3{,}6 \cdot 10^6 = 9 \cdot 10^6$ J = 9 MJ`, r`$18/3{,}6 = 5$ kWh`, r`$t = 1/1{,}5 = 0{,}667$ h = 40 min`], '9 MJ; 5 kWh; 40 min');
{
  const tv = 0.1 * 4 * 365, fr = 0.9 * 365, lav = 1.2 * 4 * 52, luci = 10 * 0.008 * 5 * 365, sb = 0.015 * 24 * 365, tot = tv + fr + lav + luci + sb;
  E(2, 'Bilancio annuo di una casa', 'Frigorifero 0,9 kWh al giorno; TV 100 W per 4 h al giorno; lavatrice 1,2 kWh a ciclo, 4 cicli a settimana (52 settimane); 10 lampade LED da 8 W accese 5 h al giorno; apparecchi in standby 15 W per 24 h al giorno.', ['Calcola il consumo annuo di ogni voce.', 'Consumo annuo totale e costo con un prezzo ipotetico di 0,30 €/kWh.', 'Che percentuale del totale è lo standby?'], 6,
    [r`Frigo $${t(fr, 1)}$; TV $${t(tv, 0)}$; lavatrice $${t(lav, 1)}$; luci $${t(luci, 0)}$; standby $${t(sb, 1)}$ kWh`, r`Totale $${t(tot, 1)}$ kWh; costo $${t(tot * 0.3, 2)}$ €`, r`$${t(sb, 1)}/${t(tot, 1)} = ${t((sb / tot) * 100, 1)}\%$`], `totale ${n(tot, 1)} kWh, ${n(tot * 0.3, 2)} €; standby ${n((sb / tot) * 100, 1)}%`);
}
{
  const k = 8, sav = (k * (60 - 8) * 4 * 365) / 1000, eur = sav * 0.3, cost = k * 5, days = (cost / eur) * 365;
  E(2, 'Conviene passare ai LED?', r`Si sostituiscono ${k} lampade a incandescenza da 60 W con LED da 8 W (stessa luce), accese 4 h al giorno. Prezzo ipotetico dell’energia 0,30 €/kWh, costo ipotetico di un LED 5 €.`, ['Energia risparmiata in un anno.', 'Risparmio economico annuo.', 'In quanti giorni si ripaga la spesa?'], 4,
    [r`$${k} \cdot (60 - 8) \cdot 4 \cdot 365 / 1000 = ${t(sav, 1)}$ kWh`, r`$${t(sav, 1)} \cdot 0{,}30 = ${t(eur, 2)}$ €`, r`$${cost}/${t(eur, 2)} \cdot 365 \approx ${t(days, 0)}$ giorni`], `${n(sav, 1)} kWh; ${n(eur, 2)} €; circa ${n(days, 0)} giorni`);
}
{
  const cap = 10, load = 0.4, h = 12, Eload = load * h, Ebat = Eload / 0.95;
  E(2, 'Batteria di accumulo', r`Una batteria domestica da $${cap}$ kWh alimenta di notte un carico medio di 400 W per 12 ore, attraverso un inverter con rendimento 95%.`, ['Energia consumata dal carico.', 'Energia prelevata dalla batteria.', 'Energia che resta (supponi la batteria tutta utilizzabile).'], 4,
    [r`$E = 0{,}4 \cdot 12 = ${t(Eload, 1)}$ kWh`, r`$E_{bat} = ${t(Eload, 1)}/0{,}95 = ${t(Ebat, 2)}$ kWh`, r`$${cap} - ${t(Ebat, 2)} = ${t(cap - Ebat, 2)}$ kWh`], `${n(Eload, 1)} kWh; ${n(Ebat, 2)} kWh; ${n(cap - Ebat, 2)} kWh`);
}

// ===== 6. Circuiti in serie =====
chap('Circuiti in serie', 'Resistenza equivalente, partitore di tensione, resistenze di caduta per LED, lampade in serie.');
{
  const R1 = 4.7, R2 = 2.2, U = 12, I = U / (R1 + R2), V2 = U * R2 / (R1 + R2), Rp = (R2 * 10) / (R2 + 10), V2c = U * Rp / (R1 + Rp);
  E(2, 'Partitore di tensione', r`Un partitore è formato da $R_1 = ${t(R1, 1)}$ kΩ e $R_2 = ${t(R2, 1)}$ kΩ in serie, alimentati a ${U} V. L’uscita è la tensione su $R_2$.`, ['Corrente nel partitore.', 'Tensione di uscita a vuoto.', 'Tensione di uscita con un carico da 10 kΩ collegato su R₂. Perché cala?'], 5,
    [r`$I = ${U}/(${t(R1, 1)} + ${t(R2, 1)}) = ${t(I, 3)}$ mA`, r`$V_2 = ${U} \cdot \dfrac{${t(R2, 1)}}{${t(R1 + R2, 1)}} = ${t(V2, 2)}$ V`, r`$R_2 \parallel 10 = ${t(Rp, 3)}$ kΩ; $V_2 = ${U} \cdot \dfrac{${t(Rp, 3)}}{${t(R1 + Rp, 3)}} = ${t(V2c, 2)}$ V: il carico abbassa la resistenza del ramo di uscita.`], `${n(I, 3)} mA; ${n(V2, 2)} V; ${n(V2c, 2)} V`);
}
{
  const Rv = (12 - 2) / 0.02, P = (12 - 2) * 0.02, I560 = (10 / 560) * 1000;
  E(2, 'Resistenza per un LED', 'Un LED rosso funziona con 2,0 V e 20 mA. Va alimentato a 12 V con una resistenza in serie.', ['Valore della resistenza.', 'Potenza dissipata dalla resistenza: basta un modello da 0,25 W?', r`Tra i valori commerciali 470 Ω e 560 Ω, quale scegli? Che corrente ottieni?`], 4,
    [r`$R = (12 - 2)/0{,}020 = ${t(Rv, 0)}\ \Omega$`, r`$P = 10 \cdot 0{,}020 = ${t(P, 1)}$ W: no, serve almeno 0,5 W`, r`560 Ω, per stare sotto i 20 mA: $I = 10/560 = ${t(I560, 1)}$ mA`], `${n(Rv, 0)} Ω; ${n(P, 1)} W (serve 0,5 W); 560 Ω, ${n(I560, 1)} mA`);
}
{
  const N = 20, P = 2, V = 230 / N, I = P / V, R = V / I, V19 = 230 / 19, P19 = V19 ** 2 / R;
  E(2, 'Catena di lampadine', r`Una catena luminosa ha ${N} lampadine uguali in serie, alimentate a 230 V; ognuna assorbe ${P} W.`, ['Tensione su ogni lampadina e corrente nella catena.', 'Resistenza di una lampadina.', 'Se una lampadina va in cortocircuito, cosa succede alle altre? (resistenza costante)'], 5,
    [r`$V = 230/${N} = ${t(V, 1)}$ V; $I = ${P}/${t(V, 1)} = ${t(I, 3)}$ A`, r`$R = ${t(V, 1)}/${t(I, 3)} = ${t(R, 2)}\ \Omega$`, r`Restano 19 lampade: $${t(V19, 2)}$ V e $${t(P19, 2)}$ W ciascuna. Si sovraccaricano e la catena dura meno. Se invece una si interrompe, si spengono tutte.`], `${n(V, 1)} V, ${n(I, 3)} A; ${n(R, 2)} Ω; ${n(V19, 2)} V e ${n(P19, 2)} W ciascuna`);
}
{
  const R60 = 230 ** 2 / 60, R100 = 230 ** 2 / 100, I = 230 / (R60 + R100);
  E(3, 'Due lampade in serie', 'Una lampada da 60 W e una da 100 W (entrambe 230 V, a incandescenza) sono collegate in serie a 230 V. Considera le resistenze costanti.', ['Resistenza di ciascuna lampada.', 'Corrente e potenza di ciascuna.', 'Quale si accende di più? Ti sorprende?'], 5,
    [r`$R_{60} = 230^2/60 = ${t(R60, 1)}\ \Omega$; $R_{100} = 230^2/100 = ${t(R100, 1)}\ \Omega$`, r`$I = 230/${t(R60 + R100, 1)} = ${t(I, 4)}$ A; $P_{60} = ${t(R60 * I * I, 1)}$ W; $P_{100} = ${t(R100 * I * I, 1)}$ W`, 'Quella da 60 W: in serie la corrente è la stessa e dissipa di più la resistenza maggiore. In realtà i filamenti freddi hanno resistenza più bassa, ma il risultato qualitativo non cambia.'], `${n(R60, 1)} Ω e ${n(R100, 1)} Ω; ${n(I, 4)} A, ${n(R60 * I * I, 1)} W e ${n(R100 * I * I, 1)} W; la 60 W`);
}

// ===== 7. Parallelo e misti =====
chap('Circuiti in parallelo e misti', 'Resistenza equivalente in parallelo, partitore di corrente, carichi domestici, reti miste, ponte di Wheatstone.');
{
  const Rs = [12, 6, 4], U = 24, Req = 1 / Rs.reduce((a, x) => a + 1 / x, 0);
  E(1, 'Tre resistori in parallelo', r`Tre resistori da 12, 6 e 4 Ω sono in parallelo su ${U} V.`, ['Resistenza equivalente.', 'Corrente totale.', 'Corrente in ogni ramo: verifica la legge dei nodi.'], 4,
    [r`$1/R = 1/12 + 1/6 + 1/4 = 6/12 \Rightarrow R = ${t(Req, 0)}\ \Omega$`, r`$I = ${U}/${t(Req, 0)} = ${t(U / Req, 0)}$ A`, r`$${Rs.map((x) => t(U / x, 0)).join(' + ')} = ${t(U / Req, 0)}$ A ✔`], `${n(Req, 0)} Ω; ${n(U / Req, 0)} A; ${Rs.map((x) => n(U / x, 0)).join(', ')} A`);
}
{
  const L = [['forno', 2500], ['microonde', 1200], ['bollitore', 2000]], I = L.map(([, p]) => p / 230), It = I.reduce((a, b) => a + b, 0);
  E(1, 'Carichi in cucina', 'Sulla stessa linea a 230 V sono accesi insieme un forno da 2,5 kW, un microonde da 1,2 kW e un bollitore da 2 kW (carichi resistivi).', ['Corrente assorbita da ciascuno.', 'Corrente totale della linea.', 'Un interruttore da 16 A interviene? Qual è la resistenza equivalente?'], 4,
    [L.map(([a, p], i) => r`${a} $${t(I[i], 2)}$ A`).join('; '), r`$I = ${t(It, 2)}$ A`, r`Sì, per sovraccarico (non subito: dipende dalla curva). $R_{eq} = 230/${t(It, 2)} = ${t(230 / It, 2)}\ \Omega$`], `${I.map((x) => n(x, 2)).join(' / ')} A; ${n(It, 2)} A; sì, ${n(230 / It, 2)} Ω`);
}
{
  const R1 = 6, R2 = 12, R3 = 4, R4 = 8, U = 36, R34 = R3 + R4, Rp = (R2 * R34) / (R2 + R34), Req = R1 + Rp, I = U / Req, Vp = I * Rp, I34 = Vp / R34;
  E(2, 'Rete mista', r`Nel circuito $U = ${U}$ V, $R_1 = ${R1}\ \Omega$, $R_2 = ${R2}\ \Omega$, $R_3 = ${R3}\ \Omega$, $R_4 = ${R4}\ \Omega$.`, ['Resistenza equivalente vista dal generatore.', 'Corrente erogata e tensione sul parallelo.', r`Correnti in $R_2$ e nel ramo $R_3$-$R_4$; tensioni su $R_3$ e $R_4$.`], 6,
    [r`$R_{34} = ${R34}\ \Omega$; $R_2 \parallel R_{34} = ${t(Rp, 0)}\ \Omega$; $R_{eq} = ${R1} + ${t(Rp, 0)} = ${t(Req, 0)}\ \Omega$`, r`$I = ${U}/${t(Req, 0)} = ${t(I, 0)}$ A; $V_p = ${t(I, 0)} \cdot ${t(Rp, 0)} = ${t(Vp, 0)}$ V`, r`$I_2 = ${t(Vp / R2, 1)}$ A; $I_{34} = ${t(I34, 1)}$ A; $V_3 = ${t(I34 * R3, 0)}$ V; $V_4 = ${t(I34 * R4, 0)}$ V`], `${n(Req, 0)} Ω; ${n(I, 0)} A, ${n(Vp, 0)} V; ${n(Vp / R2, 1)} A e ${n(I34, 1)} A; ${n(I34 * R3, 0)} V e ${n(I34 * R4, 0)} V`, FIG_MISTO2);
}
{
  const It = 10, Ra = 3, Rb = 7;
  E(1, 'Partitore di corrente', r`Una corrente di ${It} A si divide tra due resistori in parallelo da ${Ra} Ω e ${Rb} Ω.`, ['Corrente in ciascun resistore.', 'In quale passa più corrente, e perché?'], 3,
    [r`$I_{${Ra}} = ${It} \cdot \dfrac{${Rb}}{${Ra} + ${Rb}} = ${t((It * Rb) / (Ra + Rb), 0)}$ A; $I_{${Rb}} = ${t((It * Ra) / (Ra + Rb), 0)}$ A`, 'Nel resistore più piccolo: la tensione è la stessa, quindi passa più corrente dove la resistenza è minore.'], `${n((It * Rb) / (Ra + Rb), 0)} A e ${n((It * Ra) / (Ra + Rb), 0)} A`);
}
{
  const R1 = 100, R2 = 200, R3 = 150, Rx = (R2 * R3) / R1, U = 10;
  E(3, 'Ponte di Wheatstone', r`Nel ponte $R_1 = ${R1}\ \Omega$, $R_2 = ${R2}\ \Omega$, $R_3 = ${R3}\ \Omega$. Il galvanometro G indica zero, con $U = ${U}$ V.`, [r`Scrivi la condizione di equilibrio e ricava $R_x$.`, r`Verifica calcolando le tensioni dei due punti centrali rispetto al polo negativo.`, 'Perché il metodo del ponte è preciso anche con uno strumento poco preciso?'], 5,
    [r`$R_1/R_2 = R_3/R_x \Rightarrow R_x = R_2 R_3/R_1 = ${t(Rx, 0)}\ \Omega$`, r`Sinistra: $${U} \cdot ${R2}/${R1 + R2} = ${t((U * R2) / (R1 + R2), 3)}$ V; destra: $${U} \cdot ${t(Rx, 0)}/${t(R3 + Rx, 0)} = ${t((U * Rx) / (R3 + Rx), 3)}$ V ✔`, 'Perché il galvanometro deve solo riconoscere lo zero: la precisione dipende dai resistori campione.'], `Rₓ = ${n(Rx, 0)} Ω`, FIG_PONTE);
}

// ===== 8. Kirchhoff =====
chap('Leggi di Kirchhoff', 'Legge dei nodi, legge delle maglie, reti con più generatori.');
E(1, 'Nodi e maglie', 'In un nodo entrano 5 A e 3 A ed escono 2 A e una corrente incognita I₄. In una maglia con un generatore da 24 V e tre resistori, le tensioni su due resistori sono 8 V e 10 V.', ['Calcola I₄.', 'Calcola la tensione sul terzo resistore.', 'Enuncia le due leggi con parole tue.'], 4,
  [r`$5 + 3 = 2 + I_4 \Rightarrow I_4 = 6$ A`, r`$24 = 8 + V_2 + 10 \Rightarrow V_2 = 6$ V`, 'Nodi: la somma delle correnti entranti è uguale a quella delle uscenti. Maglie: la somma delle tensioni lungo un percorso chiuso è zero.'], 'I₄ = 6 A; 6 V');
{
  const R = 0.3, RL = 20, I = 230 / (RL + 2 * R), VL = RL * I;
  E(1, 'La caduta nei cavi', r`Un carico da $${RL}\ \Omega$ è alimentato a 230 V con due conduttori, ciascuno con resistenza $${t(R, 1)}\ \Omega$.`, ['Corrente nel circuito.', 'Tensione sul carico e caduta su ogni conduttore.', 'Verifica la legge delle maglie.'], 4,
    [r`$I = 230/(${RL} + 2 \cdot ${t(R, 1)}) = ${t(I, 3)}$ A`, r`$V_L = ${t(VL, 2)}$ V; $V_c = ${t(R * I, 2)}$ V per conduttore`, r`$${t(VL, 2)} + 2 \cdot ${t(R * I, 2)} = ${t(VL + 2 * R * I, 2)}$ V ✔`], `${n(I, 3)} A; ${n(VL, 2)} V e ${n(R * I, 2)} V`);
}
{
  const E1 = 14, R1 = 0.1, E2 = 12, R2 = 0.05, R3 = 2;
  const V = (E1 / R1 + E2 / R2) / (1 / R1 + 1 / R2 + 1 / R3), I1 = (E1 - V) / R1, I2 = (E2 - V) / R2, I3 = V / R3;
  E(3, 'Caricabatterie, batteria e carico', r`Un caricabatterie ($E_1 = ${E1}$ V, $R_1 = ${t(R1, 1)}\ \Omega$) e una batteria ($E_2 = ${E2}$ V, $R_2 = ${t(R2, 2)}\ \Omega$) sono in parallelo su un carico $R_3 = ${R3}\ \Omega$ (schema come in figura).`, [r`Scrivi la legge dei nodi in A esprimendo le correnti in funzione di $V_{AB}$.`, r`Calcola $V_{AB}$ e le tre correnti.`, 'La batteria si sta caricando o scaricando? Come lo capisci dal segno?'], 7,
    [r`$\dfrac{E_1 - V}{R_1} + \dfrac{E_2 - V}{R_2} = \dfrac{V}{R_3}$`, r`$V = \dfrac{${E1}/${t(R1, 1)} + ${E2}/${t(R2, 2)}}{1/${t(R1, 1)} + 1/${t(R2, 2)} + 1/${R3}} = ${t(V, 3)}$ V; $I_1 = ${t(I1, 2)}$ A, $I_2 = ${t(I2, 2)}$ A, $I_3 = ${t(I3, 2)}$ A`, r`$I_2 < 0$: la corrente entra nella batteria dal polo positivo, quindi si sta caricando.`], `V_AB = ${n(V, 3)} V; ${n(I1, 2)} A, ${n(I2, 2)} A, ${n(I3, 2)} A; si carica`, FIG_KIRCH);
}

// ===== 9. Generatore reale =====
chap('Generatore reale e resistenza interna', 'Forza elettromotrice, caduta interna, cortocircuito, massimo trasferimento di potenza, pile in serie e in parallelo.');
{
  const Ev = 12.6, Ri = 0.02, I = 150;
  E(1, 'Avviamento dell’auto', r`Una batteria da auto ha $E = ${t(Ev, 1)}$ V e $R_i = ${t(Ri, 2)}\ \Omega$. Il motorino di avviamento assorbe ${I} A.`, ['Tensione ai morsetti durante l’avviamento.', 'Potenza persa dentro la batteria.'], 3,
    [r`$V = E - R_i I = ${t(Ev, 1)} - ${t(Ri, 2)} \cdot ${I} = ${t(Ev - Ri * I, 1)}$ V`, r`$P = R_i I^2 = ${t(Ri * I * I, 0)}$ W`], `${n(Ev - Ri * I, 1)} V; ${n(Ri * I * I, 0)} W`);
}
{
  const Ev = 12, Ri = 4, P = (RL) => RL * (Ev / (Ri + RL)) ** 2;
  E(2, 'Massimo trasferimento di potenza', r`Un generatore con $E = ${Ev}$ V e $R_i = ${Ri}\ \Omega$ alimenta un carico $R_L$.`, [r`Calcola la potenza sul carico per $R_L = 2$, 4 e 8 Ω.`, 'Per quale carico la potenza è massima?', 'Quanto vale il rendimento in quel caso? Perché nelle reti elettriche non si lavora così?'], 5,
    [r`$P = R_L \left(\dfrac{E}{R_i + R_L}\right)^2$: $${t(P(2), 0)}$ W, $${t(P(4), 0)}$ W, $${t(P(8), 0)}$ W`, r`Con $R_L = R_i = ${Ri}\ \Omega$`, 'Il 50%: metà della potenza si perde nel generatore. Nelle reti di potenza si vuole un rendimento alto, quindi $R_L$ molto maggiore di $R_i$.'], `${n(P(2), 0)}, ${n(P(4), 0)}, ${n(P(8), 0)} W; R_L = ${Ri} Ω; 50%`);
}
{
  const Ra = 5, Va = 10, Rb = 2, Vb = 8, Ia = Va / Ra, Ib = Vb / Rb, Ri = (Va - Vb) / (Ib - Ia), Ev = Va + Ia * Ri;
  E(3, 'Due misure per trovare E e Ri', r`Collegando a un generatore un resistore da $${Ra}\ \Omega$ si misurano ${Va} V ai morsetti; con un resistore da $${Rb}\ \Omega$ si misurano ${Vb} V.`, ['Correnti nelle due prove.', 'Forza elettromotrice e resistenza interna.', 'Corrente di cortocircuito.'], 5,
    [r`$I_1 = ${Va}/${Ra} = ${t(Ia, 0)}$ A; $I_2 = ${Vb}/${Rb} = ${t(Ib, 0)}$ A`, r`$E = ${Va} + ${t(Ia, 0)} R_i = ${Vb} + ${t(Ib, 0)} R_i \Rightarrow R_i = ${t(Ri, 0)}\ \Omega$, $E = ${t(Ev, 0)}$ V`, r`$I_{cc} = ${t(Ev, 0)}/${t(Ri, 0)} = ${t(Ev / Ri, 0)}$ A`], `${n(Ia, 0)} A e ${n(Ib, 0)} A; E = ${n(Ev, 0)} V, R_i = ${n(Ri, 0)} Ω; ${n(Ev / Ri, 0)} A`);
}
{
  const e = 1.5, ri = 0.2, RL = 10, Is = (4 * e) / (4 * ri + RL), Ip = e / (ri / 4 + RL);
  E(2, 'Pile in serie e in parallelo', r`Quattro pile uguali ($E = ${t(e, 1)}$ V, $R_i = ${t(ri, 1)}\ \Omega$) alimentano un carico da $${RL}\ \Omega$.`, ['Collegate in serie: f.e.m. e resistenza interna equivalenti, corrente e tensione sul carico.', 'Collegate in parallelo: stesse domande.', 'Quando conviene il parallelo?'], 5,
    [r`Serie: $E = 6$ V, $R_i = 0{,}8\ \Omega$; $I = 6/10{,}8 = ${t(Is, 3)}$ A; $V = ${t(Is * RL, 2)}$ V`, r`Parallelo: $E = 1{,}5$ V, $R_i = 0{,}05\ \Omega$; $I = 1{,}5/10{,}05 = ${t(Ip, 4)}$ A; $V = ${t(Ip * RL, 3)}$ V`, 'Quando serve più corrente o più autonomia alla stessa tensione.'], `serie ${n(Is, 3)} A, ${n(Is * RL, 2)} V; parallelo ${n(Ip, 4)} A, ${n(Ip * RL, 3)} V`);
}

// ===== 10. Corrente alternata =====
chap('Corrente alternata: sinusoide, frequenza, valore efficace', 'Valore di picco, efficace e medio, periodo, pulsazione, valori istantanei e sfasamenti.');
{
  const Vp = 325, w = 314.16, f = w / (2 * Math.PI);
  E(1, 'Leggere una sinusoide', r`Una tensione vale $v(t) = ${Vp} \sin(314{,}16\, t)$ V.`, ['Valore di picco e valore efficace.', 'Frequenza e periodo.', 'Valore picco-picco.'], 3,
    [r`$V_p = ${Vp}$ V; $V = ${Vp}/\sqrt{2} = ${t(Vp / Math.SQRT2, 1)}$ V`, r`$f = \omega/2\pi = ${t(f, 2)}$ Hz; $T = ${t(1000 / f, 1)}$ ms`, r`$V_{pp} = ${2 * Vp}$ V`], `${Vp} V e ${n(Vp / Math.SQRT2, 1)} V; ${n(f, 2)} Hz, ${n(1000 / f, 1)} ms; ${2 * Vp} V`);
}
{
  const Vp = 325, v = (ms) => Vp * Math.sin(W * ms / 1000);
  E(1, 'Valori istantanei', r`Con $v(t) = ${Vp} \sin(\omega t)$ e $f = 50$ Hz, calcola la tensione negli istanti indicati.`, ['t = 3 ms e t = 5 ms.', 't = 10 ms e t = 15 ms.', 'In quanti istanti per periodo la tensione vale zero?'], 4,
    [r`$v(3) = ${t(v(3), 1)}$ V; $v(5) = ${t(v(5), 0)}$ V (picco: un quarto di periodo)`, r`$v(10) = 0$ V; $v(15) = ${t(v(15), 0)}$ V`, 'Due volte per periodo, cioè 100 volte al secondo.'], `${n(v(3), 1)} V e ${n(v(5), 0)} V; 0 V e ${n(v(15), 0)} V; 2`);
}
{
  const f = 60, V = 120;
  E(1, 'Rete americana', 'Negli Stati Uniti la rete domestica è a 120 V, 60 Hz.', ['Periodo e pulsazione.', 'Valore di picco.', 'Quante volte al secondo la tensione cambia verso?'], 3,
    [r`$T = 1/60 = ${t(1000 / f, 2)}$ ms; $\omega = 2\pi \cdot 60 = ${t(2 * Math.PI * f, 2)}$ rad/s`, r`$V_p = \sqrt{2} \cdot 120 = ${t(V * Math.SQRT2, 1)}$ V`, '120 volte al secondo.'], `${n(1000 / f, 2)} ms, ${n(2 * Math.PI * f, 2)} rad/s; ${n(V * Math.SQRT2, 1)} V; 120`);
}
{
  const Vp = 325, Vm = (2 * Vp) / Math.PI, Ve = Vp / Math.SQRT2;
  E(2, 'Valore medio e fattore di forma', r`Una tensione sinusoidale ha $V_p = ${Vp}$ V.`, ['Valore medio su un intero periodo.', 'Valore medio su mezzo periodo.', 'Fattore di forma (efficace/medio di semionda). A cosa serve sapere che vale circa 1,11?'], 4,
    [r`Zero: la semionda positiva e quella negativa si compensano.`, r`$V_m = 2 V_p/\pi = ${t(Vm, 1)}$ V`, r`$k_f = ${t(Ve, 1)}/${t(Vm, 1)} = ${t(Ve / Vm, 3)}$: gli strumenti economici misurano il valore medio e lo moltiplicano per 1,11, quindi sbagliano con forme d’onda non sinusoidali.`], `0; ${n(Vm, 1)} V; ${n(Ve / Vm, 3)}`);
}
E(2, 'Sfasamento nel tempo', 'Due tensioni sinusoidali a 50 Hz hanno lo stesso valore efficace.', ['Se sono sfasate di 90°, di quanto tempo è in ritardo una rispetto all’altra?', 'E con 30°? E con 120°, come tra le fasi di un sistema trifase?'], 3,
  [r`$T = 20$ ms; $90° = T/4 = 5$ ms`, r`$30° = 20/12 = ${t(20 / 12, 2)}$ ms; $120° = T/3 = ${t(20 / 3, 2)}$ ms`], `5 ms; ${n(20 / 12, 2)} ms e ${n(20 / 3, 2)} ms`);

// ===== 11. Induttanza =====
chap('Induttanza e reattanza induttiva', 'Reattanza induttiva X = ωL, bobine ideali e reali, energia immagazzinata e sovratensioni di apertura.');
{
  const L = 0.5, XL = W * L;
  E(1, 'Reattanza di una bobina', r`Una bobina ideale ha $L = ${t(L, 1)}$ H.`, ['Reattanza a 50 Hz e corrente a 230 V.', 'Reattanza a 400 Hz.', 'Corrente in continua: cosa limita la corrente in una bobina reale?'], 4,
    [r`$X_L = ${t(W, 2)} \cdot ${t(L, 1)} = ${t(XL, 2)}\ \Omega$; $I = 230/${t(XL, 2)} = ${t(230 / XL, 3)}$ A`, r`$X_L = 2\pi \cdot 400 \cdot ${t(L, 1)} = ${t(2 * Math.PI * 400 * L, 1)}\ \Omega$`, r`In continua $X_L = 0$: limita solo la resistenza del filo, che è piccola.`], `${n(XL, 2)} Ω, ${n(230 / XL, 3)} A; ${n(2 * Math.PI * 400 * L, 1)} Ω`);
}
{
  const I = 0.8, XL = 230 / I, L = XL / W;
  E(1, 'Induttanza da una misura', r`Una bobina ideale collegata a 230 V, 50 Hz assorbe $${t(I, 1)}$ A.`, ['Reattanza.', 'Induttanza.'], 3,
    [r`$X_L = 230/${t(I, 1)} = ${t(XL, 1)}\ \Omega$`, r`$L = X_L/\omega = ${t(L, 4)}$ H`], `${n(XL, 1)} Ω; ${n(L, 4)} H`);
}
{
  const R = 30, I = 2, Z = 230 / I, XL = Math.sqrt(Z * Z - R * R), L = XL / W;
  E(2, 'Bobina reale', r`Una bobina misura $${R}\ \Omega$ con l’ohmmetro (in continua). A 230 V, 50 Hz assorbe ${I} A.`, ['Impedenza.', 'Reattanza e induttanza.', 'Fattore di potenza della bobina.'], 4,
    [r`$Z = 230/${I} = ${t(Z, 0)}\ \Omega$`, r`$X_L = \sqrt{${t(Z, 0)}^2 - ${R}^2} = ${t(XL, 2)}\ \Omega$; $L = ${t(L, 4)}$ H`, r`$\cos\varphi = R/Z = ${t(R / Z, 3)}$`], `${n(Z, 0)} Ω; ${n(XL, 2)} Ω, ${n(L, 4)} H; ${n(R / Z, 3)}`);
}
{
  const L = 0.2, I = 5, dt = 0.01;
  E(2, 'Energia e sovratensione', r`Una bobina di un contattore ha $L = ${t(L, 1)}$ H ed è percorsa da ${I} A.`, ['Energia immagazzinata nel campo magnetico.', r`Se la corrente si annulla in 10 ms, quale tensione media si induce ($e = L\,\Delta i/\Delta t$)?`, 'Perché sulle bobine in continua si monta un diodo di ricircolo?'], 4,
    [r`$W = \tfrac12 L I^2 = ${t(0.5 * L * I * I, 1)}$ J`, r`$e = ${t(L, 1)} \cdot ${I}/0{,}01 = ${t((L * I) / dt, 0)}$ V`, 'Per dare alla corrente una via in cui spegnersi lentamente, evitando sovratensioni che danneggiano contatti ed elettronica.'], `${n(0.5 * L * I * I, 1)} J; ${n((L * I) / dt, 0)} V`);
}

// ===== 12. Capacità =====
chap('Capacità e reattanza capacitiva', 'Reattanza capacitiva X = 1/(ωC), carica ed energia, costante di tempo, condensatori in serie e in parallelo.');
{
  const C = 4.7e-6, XC = 1 / (W * C);
  E(1, 'Condensatore in alternata', r`Un condensatore da $4{,}7\ \mu$F è collegato a 230 V, 50 Hz.`, ['Reattanza capacitiva.', 'Corrente assorbita.', 'Cosa succede alla corrente se la frequenza raddoppia?'], 3,
    [r`$X_C = 1/(${t(W, 2)} \cdot 4{,}7 \cdot 10^{-6}) = ${t(XC, 1)}\ \Omega$`, r`$I = 230/${t(XC, 1)} = ${t(230 / XC, 3)}$ A`, r`$X_C$ si dimezza e la corrente raddoppia.`], `${n(XC, 1)} Ω; ${n(230 / XC, 3)} A; raddoppia`);
}
{
  const C = 100e-6, V = 24;
  E(1, 'Carica ed energia', r`Un condensatore da $100\ \mu$F è caricato a ${V} V.`, ['Carica accumulata.', 'Energia immagazzinata.', 'A quale tensione l’energia raddoppia?'], 3,
    [r`$Q = C V = ${t(C * V * 1000, 1)}$ mC`, r`$W = \tfrac12 C V^2 = ${t(0.5 * C * V * V * 1000, 1)}$ mJ`, r`$V\sqrt{2} = ${t(V * Math.SQRT2, 1)}$ V`], `${n(C * V * 1000, 1)} mC; ${n(0.5 * C * V * V * 1000, 1)} mJ; ${n(V * Math.SQRT2, 1)} V`);
}
{
  const R = 10e3, C = 100e-6, tau = R * C, U = 24;
  E(2, 'Costante di tempo RC', r`Un condensatore da $100\ \mu$F si carica a ${U} V attraverso un resistore da 10 kΩ.`, ['Costante di tempo.', r`Tensione dopo $\tau$ e dopo $5\tau$ ($v = U(1 - e^{-t/\tau})$).`, 'Corrente all’istante iniziale.'], 4,
    [r`$\tau = R C = ${t(tau, 0)}$ s`, r`$v(\tau) = ${t(U * (1 - Math.exp(-1)), 2)}$ V (63%); $v(5\tau) = ${t(U * (1 - Math.exp(-5)), 2)}$ V (99,3%)`, r`$I_0 = ${U}/10\,000 = ${t((U / R) * 1000, 1)}$ mA`], `${n(tau, 0)} s; ${n(U * (1 - Math.exp(-1)), 2)} V e ${n(U * (1 - Math.exp(-5)), 2)} V; ${n((U / R) * 1000, 1)} mA`);
}
E(1, 'Condensatori in serie e in parallelo', r`Hai due condensatori da $10\ \mu$F e $15\ \mu$F.`, ['Capacità equivalente in parallelo.', 'Capacità equivalente in serie.', 'Confronta con le regole dei resistori.'], 3,
  [r`$C = 10 + 15 = 25\ \mu$F`, r`$C = \dfrac{10 \cdot 15}{10 + 15} = 6\ \mu$F`, 'Le regole sono scambiate: le capacità in parallelo si sommano, quelle in serie seguono la regola dei resistori in parallelo.'], '25 µF; 6 µF');

// ===== 13. Impedenza =====
chap('Impedenza e sfasamento', 'Circuiti RC, RL e RLC, triangolo dell’impedenza, risonanza.');
{
  const R = 100, C = 20e-6, XC = 1 / (W * C), Z = Math.hypot(R, XC), I = 230 / Z;
  E(2, 'Circuito RC serie', r`Un resistore da $${R}\ \Omega$ e un condensatore da $20\ \mu$F sono in serie a 230 V, 50 Hz.`, ['Reattanza, impedenza e corrente.', 'Angolo di sfasamento: la corrente è in anticipo o in ritardo?', r`Tensioni su R e su C: perché la loro somma aritmetica supera 230 V?`], 5,
    [r`$X_C = ${t(XC, 2)}\ \Omega$; $Z = ${t(Z, 2)}\ \Omega$; $I = ${t(I, 3)}$ A`, r`$\varphi = \arctan(X_C/R) = ${t(deg(Math.atan(XC / R)), 1)}^\circ$, corrente in anticipo`, r`$V_R = ${t(R * I, 1)}$ V; $V_C = ${t(XC * I, 1)}$ V: sono sfasate di 90° e si sommano come vettori, $\sqrt{V_R^2 + V_C^2} = 230$ V`], `${n(XC, 2)} Ω, ${n(Z, 2)} Ω, ${n(I, 3)} A; ${n(deg(Math.atan(XC / R)), 1)}° in anticipo; ${n(R * I, 1)} V e ${n(XC * I, 1)} V`);
}
{
  const R = 20, L = 0.1, C = 100e-6, XL = W * L, XC = 1 / (W * C), Z = Math.hypot(R, XL - XC), I = 230 / Z, f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
  E(3, 'Circuito RLC serie vicino alla risonanza', r`$R = ${R}\ \Omega$, $L = ${t(L, 1)}$ H e $C = 100\ \mu$F sono in serie a 230 V, 50 Hz.`, [r`Calcola $X_L$, $X_C$, $Z$ e la corrente.`, 'Tensioni su L e su C. Cosa noti?', 'Frequenza di risonanza.'], 6,
    [r`$X_L = ${t(XL, 2)}\ \Omega$; $X_C = ${t(XC, 2)}\ \Omega$; $Z = ${t(Z, 2)}\ \Omega$; $I = ${t(I, 2)}$ A`, r`$V_L = ${t(XL * I, 0)}$ V; $V_C = ${t(XC * I, 0)}$ V: entrambe molto maggiori di 230 V, perché le due reattanze quasi si annullano e limita solo R. Vicino alla risonanza nascono sovratensioni pericolose.`, r`$f_0 = \dfrac{1}{2\pi\sqrt{LC}} = ${t(f0, 2)}$ Hz`], `${n(XL, 2)} Ω, ${n(XC, 2)} Ω, ${n(Z, 2)} Ω, ${n(I, 2)} A; V_L ${n(XL * I, 0)} V, V_C ${n(XC * I, 0)} V; ${n(f0, 2)} Hz`);
}
{
  const R = 50, L = 0.2, XL = W * L, IR = 230 / R, IL = 230 / XL, I = Math.hypot(IR, IL);
  E(2, 'RL in parallelo', r`Un resistore da $${R}\ \Omega$ e una bobina ideale da $${t(L, 1)}$ H sono in parallelo a 230 V, 50 Hz.`, ['Correnti nei due rami.', 'Corrente totale (somma vettoriale).', 'Fattore di potenza dell’insieme.'], 4,
    [r`$I_R = ${t(IR, 2)}$ A; $X_L = ${t(XL, 2)}\ \Omega$, $I_L = ${t(IL, 3)}$ A`, r`$I = \sqrt{${t(IR, 2)}^2 + ${t(IL, 3)}^2} = ${t(I, 3)}$ A`, r`$\cos\varphi = I_R/I = ${t(IR / I, 3)}$`], `${n(IR, 2)} A e ${n(IL, 3)} A; ${n(I, 3)} A; ${n(IR / I, 3)}`);
}
{
  const Z = 50, c = 0.8, R = Z * c, X = Z * Math.sqrt(1 - c * c), I = 230 / Z;
  E(1, 'Triangolo dell’impedenza', r`Un carico ha $Z = ${Z}\ \Omega$ e $\cos\varphi = ${t(c, 1)}$ (induttivo).`, ['Resistenza e reattanza.', 'Corrente e potenza attiva a 230 V.'], 3,
    [r`$R = Z\cos\varphi = ${t(R, 0)}\ \Omega$; $X = Z\sin\varphi = ${t(X, 0)}\ \Omega$`, r`$I = 230/${Z} = ${t(I, 1)}$ A; $P = R I^2 = ${t(R * I * I, 1)}$ W`], `${n(R, 0)} Ω e ${n(X, 0)} Ω; ${n(I, 1)} A, ${n(R * I * I, 1)} W`);
}

// ===== 14. Potenze =====
chap('Potenza attiva, reattiva e apparente', 'Il triangolo delle potenze, il teorema di Boucherot, la misura con wattmetro.');
{
  const I = 6, c = 0.8, Sx = 230 * I;
  E(1, 'Le tre potenze', r`Un motore monofase assorbe ${I} A a 230 V con $\cos\varphi = ${t(c, 1)}$.`, ['Potenza apparente.', 'Potenza attiva e reattiva.'], 3,
    [r`$S = 230 \cdot ${I} = ${t(Sx, 0)}$ VA`, r`$P = ${t(Sx * c, 0)}$ W; $Q = S \sin\varphi = ${t(Sx * 0.6, 0)}$ var`], `${n(Sx, 0)} VA; ${n(Sx * c, 0)} W, ${n(Sx * 0.6, 0)} var`);
}
E(1, 'Dal triangolo delle potenze', 'Un carico assorbe 3 kW e 4 kvar a 230 V.', ['Potenza apparente e fattore di potenza.', 'Corrente assorbita.'], 3,
  [r`$S = \sqrt{3^2 + 4^2} = 5$ kVA; $\cos\varphi = 3/5 = 0{,}6$`, r`$I = 5000/230 = ${t(5000 / 230, 2)}$ A`], `5 kVA, 0,6; ${n(5000 / 230, 2)} A`);
{
  const L = [['stufa', 2, 1], ['motore', 1.5, 0.75], ['illuminazione LED', 0.3, 0.9]], P = L.reduce((a, x) => a + x[1], 0), Q = L.reduce((a, x) => a + x[1] * tanOf(x[2]), 0), Sx = Math.hypot(P, Q), Ssum = L.reduce((a, x) => a + x[1] / x[2], 0);
  E(3, 'Teorema di Boucherot', 'Su una linea a 230 V funzionano insieme: stufa 2 kW (cos φ = 1), motore 1,5 kW (cos φ = 0,75), illuminazione LED 0,3 kW (cos φ = 0,9).', ['Potenza reattiva di ogni carico.', 'Potenze totali P, Q, S e fattore di potenza complessivo.', 'Corrente di linea. Perché non si possono sommare le potenze apparenti?'], 6,
    [L.map(([a, p, c]) => r`${a}: $Q = ${t(p, 1)} \cdot ${t(tanOf(c), 3)} = ${t(p * tanOf(c), 3)}$ kvar`).join('; '), r`$P = ${t(P, 1)}$ kW; $Q = ${t(Q, 3)}$ kvar; $S = ${t(Sx, 3)}$ kVA; $\cos\varphi = ${t(P / Sx, 3)}$`, r`$I = ${t(Sx * 1000, 0)}/230 = ${t((Sx * 1000) / 230, 2)}$ A. La somma delle S darebbe $${t(Ssum, 3)}$ kVA: sbagliato, perché sono sfasate in modo diverso.`], `P ${n(P, 1)} kW, Q ${n(Q, 3)} kvar, S ${n(Sx, 3)} kVA, cos φ ${n(P / Sx, 3)}; ${n((Sx * 1000) / 230, 2)} A`);
}
{
  const P = 1.8, Sx = 2.3, Q = Math.sqrt(Sx * Sx - P * P);
  E(2, 'Misure con gli strumenti', 'Su un carico monofase il wattmetro indica 1,8 kW, l’amperometro 10 A e il voltmetro 230 V.', ['Potenza apparente e fattore di potenza.', 'Potenza reattiva.'], 3,
    [r`$S = 230 \cdot 10 = 2{,}3$ kVA; $\cos\varphi = 1{,}8/2{,}3 = ${t(P / Sx, 3)}$`, r`$Q = \sqrt{2{,}3^2 - 1{,}8^2} = ${t(Q, 3)}$ kvar`], `2,3 kVA, ${n(P / Sx, 3)}; ${n(Q, 3)} kvar`);
}

// ===== 15. Rifasamento =====
chap('Fattore di potenza e rifasamento', 'Potenza reattiva del condensatore, capacità in monofase e trifase, sovrarifasamento.');
{
  const P = 20, c1 = 0.7, c2 = 0.95, Qc = P * (tanOf(c1) - tanOf(c2)), I1 = (P * 1000) / (SQ3 * 400 * c1), I2 = (P * 1000) / (SQ3 * 400 * c2), C = (Qc * 1000) / (3 * W * 400 ** 2);
  E(2, 'Rifasare un laboratorio', r`Un impianto trifase a 400 V assorbe $P = ${P}$ kW con $\cos\varphi = ${t(c1, 1)}$. Si vuole arrivare a $${t(c2, 2)}$.`, ['Potenza reattiva della batteria di condensatori.', 'Corrente di linea prima e dopo.', 'Capacità per fase con condensatori collegati a triangolo.'], 6,
    [r`$Q_c = ${P}\,(${t(tanOf(c1), 3)} - ${t(tanOf(c2), 3)}) = ${t(Qc, 2)}$ kvar`, r`$I_1 = ${t(I1, 2)}$ A; $I_2 = ${t(I2, 2)}$ A`, r`$C = \dfrac{Q_c}{3 \omega V^2} = \dfrac{${t(Qc * 1000, 0)}}{3 \cdot ${t(W, 2)} \cdot 400^2} = ${t(C * 1e6, 1)}\ \mu$F (a stella servirebbe il triplo)`], `${n(Qc, 2)} kvar; ${n(I1, 2)} → ${n(I2, 2)} A; ${n(C * 1e6, 1)} µF`);
}
{
  const P = 70, I = 0.67, c1 = P / (230 * I), Qc = P * (tanOf(c1) - tanOf(0.9)), C = Qc / (W * 230 ** 2);
  E(2, 'Lampada con reattore', r`Una vecchia lampada fluorescente con reattore assorbe in tutto ${P} W e $${t(I, 2)}$ A a 230 V.`, ['Fattore di potenza.', 'Potenza reattiva da compensare per arrivare a 0,9.', 'Capacità del condensatore di rifasamento.'], 4,
    [r`$\cos\varphi = ${P}/(230 \cdot ${t(I, 2)}) = ${t(c1, 3)}$`, r`$Q_c = ${P}\,(${t(tanOf(c1), 3)} - ${t(tanOf(0.9), 3)}) = ${t(Qc, 1)}$ var`, r`$C = ${t(Qc, 1)}/(${t(W, 2)} \cdot 230^2) = ${t(C * 1e6, 2)}\ \mu$F`], `${n(c1, 3)}; ${n(Qc, 1)} var; ${n(C * 1e6, 2)} µF`);
}
{
  const P = 10, Q = 6, Qc = 10, c0 = P / Math.hypot(P, Q), c1 = P / Math.hypot(P, Q - Qc);
  E(2, 'Troppi condensatori', r`Un carico assorbe ${P} kW e ${Q} kvar induttivi. Per errore si installa una batteria da ${Qc} kvar.`, ['Fattore di potenza prima.', 'Potenza reattiva e fattore di potenza dopo: di che tipo è?', 'Perché il sovrarifasamento va evitato?'], 4,
    [r`$\cos\varphi = ${P}/\sqrt{${P}^2 + ${Q}^2} = ${t(c0, 3)}$`, r`$Q = ${Q} - ${Qc} = ${Q - Qc}$ kvar; $\cos\varphi = ${t(c1, 3)}$ capacitivo`, 'La corrente torna a salire, la tensione può aumentare e il carico capacitivo può dare problemi a generatori e regolatori.'], `${n(c0, 3)}; ${n(Q - Qc, 0)} kvar, ${n(c1, 3)} capacitivo`);
}

// ===== 16. Sistemi trifase =====
chap('Sistemi trifase: tensioni di fase e concatenate', 'Tensioni di fase e concatenate, carichi equilibrati, potenza trifase.');
E(1, 'Fase e concatenata', '', ['Con tensione di fase 230 V, quanto vale la concatenata?', 'In una rete a 690 V concatenati, quanto vale la tensione di fase?', 'Perché il rapporto è proprio √3?'], 3,
  [r`$V_c = \sqrt{3} \cdot 230 = ${t(SQ3 * 230, 1)}$ V ≈ 400 V`, r`$V_f = 690/\sqrt{3} = ${t(690 / SQ3, 1)}$ V`, 'Perché è la differenza di due vettori uguali sfasati di 120°: la diagonale del triangolo vale √3 volte il lato.'], `${n(SQ3 * 230, 1)} V; ${n(690 / SQ3, 1)} V`);
{
  const P = 2000, I = P / 230;
  E(1, 'Tre stufe a stella', 'Tre stufe da 2 kW (230 V) sono collegate a stella con neutro su una rete 230/400 V.', ['Corrente di linea.', 'Potenza totale.', 'Corrente nel neutro.'], 3,
    [r`$I = ${P}/230 = ${t(I, 2)}$ A`, r`$P = 3 \cdot ${P} = ${t(3 * P, 0)}$ W`, 'Zero: il carico è equilibrato.'], `${n(I, 2)} A; ${n(3 * P, 0)} W; 0 A`);
}
{
  const Vp = 325, v2 = Vp * Math.sin((-120 * Math.PI) / 180), v3 = Vp * Math.sin((120 * Math.PI) / 180);
  E(2, 'Valori istantanei delle tre fasi', r`Le tre tensioni di fase hanno picco ${Vp} V; all’istante t = 0 la fase 1 passa per zero crescendo, la fase 2 è in ritardo di 120°, la fase 3 di 240°.`, ['Valori istantanei delle tre tensioni a t = 0.', 'Quanto vale la loro somma? E in un qualsiasi altro istante?'], 4,
    [r`$v_1 = 0$; $v_2 = ${Vp} \sin(-120°) = ${t(v2, 1)}$ V; $v_3 = ${Vp} \sin(-240°) = ${t(v3, 1)}$ V`, 'Zero, sempre: per questo in un carico equilibrato il neutro non porta corrente.'], `0, ${n(v2, 1)} V, ${n(v3, 1)} V; somma 0`);
}
{
  const I = 25, c = 0.85, P = SQ3 * 400 * I * c, Sx = SQ3 * 400 * I, Q = Math.sqrt(Sx * Sx - P * P);
  E(1, 'Potenza di una linea trifase', r`Una linea trifase a 400 V porta ${I} A con $\cos\varphi = ${t(c, 2)}$.`, ['Potenza apparente.', 'Potenza attiva e reattiva.'], 3,
    [r`$S = \sqrt{3} \cdot 400 \cdot ${I} = ${t(Sx / 1000, 2)}$ kVA`, r`$P = ${t(P / 1000, 2)}$ kW; $Q = ${t(Q / 1000, 2)}$ kvar`], `${n(Sx / 1000, 2)} kVA; ${n(P / 1000, 2)} kW, ${n(Q / 1000, 2)} kvar`);
}

// ===== 17. Stella e triangolo =====
chap('Collegamento a stella e a triangolo', 'Targhe dei motori, avviamento stella-triangolo, equivalenza tra i collegamenti, errori di collegamento.');
{
  const P = 7500, c = 0.85, I = P / (SQ3 * 400 * c);
  E(2, 'Targa 230/400 V', r`Un motore ha in targa 230/400 V e assorbe dalla rete ${P / 1000} kW con $\cos\varphi = ${t(c, 2)}$.`, ['Su una rete a 400 V come va collegato? E su una rete a 230 V concatenati?', 'Corrente di linea sulla rete a 400 V.', 'Corrente e tensione su ciascun avvolgimento.'], 4,
    ['400 V: a stella; 230 V: a triangolo. In entrambi i casi ogni avvolgimento lavora a 230 V.', r`$I = ${P}/(\sqrt{3} \cdot 400 \cdot ${t(c, 2)}) = ${t(I, 2)}$ A`, r`A stella la corrente di avvolgimento è quella di linea, $${t(I, 2)}$ A, con $${t(400 / SQ3, 1)}$ V`], `stella / triangolo; ${n(I, 2)} A; ${n(I, 2)} A e ${n(400 / SQ3, 1)} V`);
}
{
  const In = 30, k = 6;
  E(2, 'Avviamento stella-triangolo', r`Un motore da $I_n = ${In}$ A ha una corrente di spunto pari a ${k} volte la nominale se avviato direttamente a triangolo.`, ['Corrente di spunto con avviamento diretto.', 'Corrente di spunto con avviamento a stella.', 'Cosa succede alla coppia di spunto? Quando non conviene questo avviamento?'], 4,
    [r`$${k} \cdot ${In} = ${k * In}$ A`, r`Un terzo: $${(k * In) / 3}$ A`, 'Anche la coppia si riduce a un terzo: non va bene per macchine che partono sotto carico pesante.'], `${k * In} A; ${(k * In) / 3} A; coppia 1/3`);
}
{
  const Rd = 30, Ry = Rd / 3, Id = (SQ3 * 400) / Rd, Iy = 400 / SQ3 / Ry;
  E(1, 'Equivalenza triangolo-stella', r`Tre resistori da $${Rd}\ \Omega$ sono collegati a triangolo su 400 V.`, ['Resistenza per fase della stella equivalente.', 'Verifica che la corrente di linea sia la stessa nei due casi.'], 4,
    [r`$R_Y = R_\Delta/3 = ${Ry}\ \Omega$`, r`Triangolo: $I_L = \sqrt{3} \cdot 400/${Rd} = ${t(Id, 2)}$ A; stella: $I_L = ${t(400 / SQ3, 1)}/${Ry} = ${t(Iy, 2)}$ A ✔`], `${Ry} Ω; ${n(Id, 2)} A in entrambi i casi`);
}
{
  const P = 1000, Pn = P * (400 / 230) ** 2;
  E(2, 'Errore di collegamento', 'Un forno ha tre resistenze da 1 kW progettate per 230 V. Per errore vengono collegate a triangolo su una rete a 400 V.', ['Tensione su ogni resistenza.', 'Potenza di ogni resistenza (resistenza costante).', 'Cosa succede? Come andavano collegate?'], 4,
    ['400 V (a triangolo ogni resistenza è tra due fasi).', r`$P = ${P} \cdot (400/230)^2 = ${t(Pn, 0)}$ W`, 'Le resistenze si bruciano in poco tempo. Andavano collegate a stella, a 230 V ciascuna.'], `400 V; ${n(Pn, 0)} W; a stella`);
}

// ===== 18. Neutro e carichi squilibrati =====
chap('Il neutro e i carichi squilibrati', 'Corrente nel neutro, carichi monofase distribuiti sulle fasi, interruzione del neutro.');
{
  E(2, 'Corrente nel neutro', 'Tre carichi resistivi monofase sono collegati alle tre fasi di una rete 230/400 V con neutro.', ['Con correnti 10, 6 e 4 A: quanto vale la corrente nel neutro?', 'Con 16 A su una sola fase e le altre scariche?', 'Con 16 A su due fasi e la terza scarica? Commenta.'], 4,
    [r`$I_N = \sqrt{100 + 36 + 16 - 60 - 24 - 40} = ${t(IN(10, 6, 4), 2)}$ A`, r`$I_N = ${t(IN(16, 0, 0), 0)}$ A`, r`$I_N = ${t(IN(16, 16, 0), 0)}$ A: il neutro porta la stessa corrente di una fase. Con carichi equilibrati sulle tre fasi scenderebbe a zero.`], `${n(IN(10, 6, 4), 2)} A; ${n(IN(16, 0, 0), 0)} A; ${n(IN(16, 16, 0), 0)} A`);
}
{
  // neutro interrotto con tre carichi: centro stella spostato (Millman con fasori)
  const Rs = [23, 46, 115], ang = [0, -120, 120].map((a) => (a * Math.PI) / 180);
  const Vf = ang.map((a) => [230 * Math.cos(a), 230 * Math.sin(a)]);
  const G = Rs.map((x) => 1 / x), Gs = G.reduce((a, b) => a + b, 0);
  const VN = [Vf.reduce((a, v, i) => a + v[0] * G[i], 0) / Gs, Vf.reduce((a, v, i) => a + v[1] * G[i], 0) / Gs];
  const Vc = Vf.map((v) => Math.hypot(v[0] - VN[0], v[1] - VN[1]));
  E(3, 'Neutro interrotto con tre carichi', r`Tre carichi resistivi sono collegati tra fase e neutro: $R_1 = 23\ \Omega$ (2,3 kW), $R_2 = 46\ \Omega$ (1,15 kW), $R_3 = 115\ \Omega$ (460 W). Il neutro si interrompe a monte dei carichi.`, ['Calcola la tensione del centro stella con il teorema di Millman (usa i fasori).', 'Calcola la tensione su ciascun carico.', 'Quale carico rischia di più? Che cosa insegna sull’importanza del neutro?'], 8,
    [r`$\bar V_N = \dfrac{\sum \bar V_k/R_k}{\sum 1/R_k}$; modulo $${t(Math.hypot(...VN), 1)}$ V`, r`$V_1 = ${t(Vc[0], 1)}$ V; $V_2 = ${t(Vc[1], 1)}$ V; $V_3 = ${t(Vc[2], 1)}$ V`, 'I carichi più piccoli (resistenza maggiore) ricevono le tensioni più alte e possono guastarsi; quelli grandi restano sottoalimentati. Il neutro tiene fermo il centro stella: per questo non deve mai aprirsi da solo, e i dispositivi di manovra lo aprono insieme alle fasi.'], `spostamento ${n(Math.hypot(...VN), 1)} V; ${Vc.map((v) => n(v, 1)).join(' / ')} V`);
}
{
  const a = 3000 / 230, b = 2500 / 230;
  E(1, 'Distribuire i carichi sulle fasi', 'In un piccolo laboratorio ci sono carichi monofase da 3 kW, 1,5 kW, 1,5 kW, 1 kW, 1 kW e 0,5 kW (resistivi, 230 V).', ['Come li divideresti sulle tre fasi per bilanciarle?', 'Corrente in ogni fase con la tua divisione.', 'Corrente nel neutro.'], 4,
    ['Per esempio: L1 = 3 kW; L2 = 1,5 + 1,5 = 3 kW; L3 = 1 + 1 + 0,5 = 2,5 kW.', r`$I_1 = I_2 = ${t(3000 / 230, 2)}$ A; $I_3 = ${t(2500 / 230, 2)}$ A`, r`$I_N = sqrt{I_1^2+I_2^2+I_3^2-I_1I_2-I_2I_3-I_3I_1} = ${t(IN(a, a, b), 2)}$ A: piccola rispetto alle correnti di fase`], `es. 3 / 3 / 2,5 kW; ${n(3000 / 230, 2)}, ${n(3000 / 230, 2)}, ${n(2500 / 230, 2)} A; I_N = ${n(IN(a, a, b), 2)} A`);
}

renderBook({
  CH,
  outDir: process.argv[2] ?? 'eserciziario-out',
  file: 'eserciziario-m1.html',
  title: 'Eserciziario del modulo 1: elettrotecnica fondamentale',
  sub: 'Un capitolo per ognuna delle 18 lezioni, dalla carica elettrica al neutro nei sistemi trifase',
  chLabel: 'Lezione',
  howtoExtra: ['I prezzi dell’energia e dei componenti sono ipotetici, solo per fare i conti.'],
  formulario: [
    ['Grandezze base', [r`I = Q/t`, r`V = W/Q`, r`1\ \text{Ah} = 3600\ \text{C}`]],
    ...FORM_BASE.slice(0, 3),
    ['Generatore reale', [r`V = E - R_i I`, r`I_{cc} = E/R_i`, r`P_{max}\ \text{con}\ R_L = R_i`]],
    ['Energia', [r`E = P\,t`, r`1\ \text{kWh} = 3{,}6\ \text{MJ}`, r`Q = m c \Delta T`]],
    ['Condensatori e bobine', [r`Q = C V,\ \ W = \tfrac12 C V^2`, r`W = \tfrac12 L I^2`, r`\tau = R C,\ \ v = U(1 - e^{-t/\tau})`, r`f_0 = \dfrac{1}{2\pi\sqrt{LC}}`]],
    ...FORM_BASE.slice(3, 6),
  ],
});
