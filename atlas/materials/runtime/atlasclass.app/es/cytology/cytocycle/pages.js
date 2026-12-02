// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Ciclo celular, muerte y cáncer", sub: "ciclinas, puntos de control, mitosis y apoptosis",
    body: `
      <p class="lede">Un ser humano adulto produce millones de células nuevas cada segundo y pierde otras tantas. Ambos procesos están muy controlados, y el cáncer es lo que ocurre cuando fallan los controles de la producción de células.</p>
      <p>Este capítulo sigue un ciclo de división: sus fases, el motor de ciclina y Cdk que lo impulsa, los puntos de control que pueden detenerlo y la mitosis misma. Después pasa a cómo las células se matan a propósito y a cómo las mutaciones que liberan el ciclo se suman hasta producir cáncer.</p>`,
    cam: { target: [ST.clock, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'cycle', look: {}, scene: 'clock',
    fig: "El ciclo celular como un reloj",
  },
  {
    kicker: '6.1', title: "Las fases del ciclo", sub: "G1, S, G2, M",
    body: `
      <p class="lede">Una célula que se divide tiene dos tareas: copiar su ADN exactamente una vez y luego repartir las copias por igual. Esto ocurre en fases separadas, con intervalos entre ellas.</p>
      <table class="data">
        <tr><th>fase</th><th>horas (típicas, célula humana en cultivo)</th><th>qué ocurre</th></tr>
        <tr><td>G1</td><td>${M.PHASES[0][1]}</td><td>crecimiento; la decisión de dividirse</td></tr>
        <tr><td>S</td><td>${M.PHASES[1][1]}</td><td>replicación del ADN</td></tr>
        <tr><td>G2</td><td>${M.PHASES[2][1]}</td><td>crecimiento; revisión de la copia</td></tr>
        <tr><td>M</td><td>${M.PHASES[3][1]}</td><td>mitosis y citocinesis</td></tr>
      </table>
      <p>G1, S y G2 juntas forman la <b>interfase</b>: ${M.HOURS - M.PHASES[3][1]} de las ${M.HOURS} horas. La figura grafica el ADN por célula, en unidades de la cantidad haploide C: 2C en G1, en aumento durante S, 4C en G2 y M, y de nuevo 2C en cada célula hija. La citometría de flujo mide justo esto, célula por célula, con un colorante que se une al ADN.</p>
      <p>En una población en crecimiento, la fracción de células en una fase es aproximadamente la parte del ciclo que ocupa esa fase. El <b>índice mitótico</b>, la fracción en M, es aproximadamente</p>
      <div class="eq">${tex(String.raw`\frac{${M.PHASES[3][1]}\ \text{h}}{${M.HOURS}\ \text{h}} \approx ${f(M.MITOTIC_INDEX * 100)}\%`)}</div>
      <p>Las células que dejan de dividirse salen de G1 hacia un estado de reposo, <b>G0</b>: las neuronas y las células del músculo cardíaco para siempre, las células del hígado hasta que el hígado se daña. Los embriones tempranos se saltan los intervalos y completan el ciclo en menos de una hora.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'dna', look: {}, scene: 'clock',
    fig: "Fases y ADN por célula",
  },
  {
    kicker: '6.2', title: "Ciclinas y Cdk", sub: "el motor del ciclo",
    body: `
      <p class="lede">El ciclo es impulsado por las <b>cinasas dependientes de ciclinas</b> (Cdk), enzimas que fosforilan proteínas blanco. Una Cdk está presente todo el tiempo pero inactiva por sí sola; funciona solo cuando se une a una <b>ciclina</b>, y las ciclinas suben y bajan.</p>
      <table class="data">
        <tr><th>ciclina</th><th>pareja</th><th>desencadena</th></tr>
        <tr><td>ciclina G1/S (ciclina E)</td><td>Cdk2</td><td>el compromiso de dividirse; el inicio de S</td></tr>
        <tr><td>ciclina S (ciclina A)</td><td>Cdk2, Cdk1</td><td>replicación del ADN, una sola vez</td></tr>
        <tr><td>ciclina M (ciclina B)</td><td>Cdk1</td><td>mitosis: condensación, ruptura de la envoltura, huso</td></tr>
      </table>
      <p>Cada ciclina se sintetiza, se acumula y luego se destruye de golpe por ubiquitinación y el proteasoma. La destrucción de la ciclina M es la más brusca: el <b>complejo promotor de la anafase</b> (APC/C) la marca al final de la metafase, la actividad de Cdk1 se desploma y la célula sale de la mitosis. No puede retroceder, porque la ciclina ya no está.</p>
      <p>La actividad de las Cdk también se regula con fosfatos. Una cinasa activadora (CAK) añade un fosfato; Wee1 añade uno inhibidor que Cdc25 retira. Como la Cdk1 activa activa a Cdc25 e inhibe a Wee1, la M-Cdk se enciende toda de golpe, como un interruptor. Proteínas inhibidoras como p21 y p27 se unen a los complejos ciclina–Cdk y los bloquean.</p>
      <p>Leland Hartwell (los genes <i>cdc</i> de la levadura), Paul Nurse (Cdk1, cdc2 en la levadura de fisión) y Tim Hunt (las ciclinas, vistas aumentar y desaparecer en huevos de erizo de mar) compartieron el Premio Nobel de Fisiología o Medicina de 2001.</p>`,
    cam: { target: [ST.cyclin, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'cycB', look: {}, scene: 'cyclin',
    fig: "Niveles de ciclinas a lo largo de un ciclo",
  },
  {
    kicker: '6.3', title: "Mitosis y puntos de control", sub: "dividirse con exactitud",
    body: `
      <p class="lede">La mitosis separa las dos copias de cada cromosoma. La célula revisa antes de cada paso irreversible y espera si algo anda mal.</p>
      <table class="data">
        <tr><th>etapa</th><th>qué ocurre</th></tr>
        <tr><td>profase</td><td>los cromosomas se condensan; los dos centrosomas se separan y forman un huso</td></tr>
        <tr><td>prometafase</td><td>se rompe la envoltura nuclear; los microtúbulos capturan los cinetocoros</td></tr>
        <tr><td>metafase</td><td>cada par de hermanas es jalado desde ambos polos y se alinea en el centro</td></tr>
        <tr><td>anafase</td><td>se corta la cohesina; las hermanas se mueven hacia polos opuestos</td></tr>
        <tr><td>telofase, citocinesis</td><td>los núcleos se reforman; un anillo de actina y miosina estrangula la célula en dos</td></tr>
      </table>
      <p>Tres <b>puntos de control</b> son los más importantes:</p>
      <table class="data">
        <tr><th>punto de control</th><th>pregunta</th><th>cómo detiene el ciclo</th></tr>
        <tr><td>G1 (Inicio, punto de restricción)</td><td>¿hay señales de crecimiento? ¿el ADN está intacto?</td><td>Rb mantiene a E2F lejos de los genes de la fase S hasta que las Cdk de G1 lo fosforilan</td></tr>
        <tr><td>G2/M y en G1</td><td>¿el ADN está dañado?</td><td>p53 se estabiliza y produce p21, que bloquea los complejos ciclina–Cdk</td></tr>
        <tr><td>ensamblaje del huso</td><td>¿todos los cinetocoros están unidos?</td><td>Mad2, en cualquier cinetocoro sin unir, inhibe el APC/C</td></tr>
      </table>
      <p>En la figura, un par se captura tarde. Mientras su segundo cinetocoro no esté unido, el punto de control del huso mantiene apagado el APC/C, así que la cohesina sigue intacta y ninguna hermana se separa. Basta con un solo cinetocoro sin unir. Cuando todos están unidos, el APC/C destruye la securina, lo que libera a la <b>separasa</b> para cortar la cohesina, y la anafase comienza en todos los pares a la vez.</p>
      <p>Cuando el punto de control falla, las células hijas reciben un número incorrecto de cromosomas (aneuploidía), algo común en las células cancerosas.</p>`,
    cam: { target: [ST.spindle, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'chromosomes', look: {}, scene: 'spindle',
    fig: "La mitosis espera al último cromosoma",
  },
  {
    kicker: '6.4', title: "Apoptosis", sub: "muerte celular programada",
    body: `
      <p class="lede">Las células también mueren a propósito, de forma ordenada. En la <b>apoptosis</b> una célula se encoge, su cromatina se condensa y su ADN se corta en pedazos, se rompe en fragmentos envueltos en membrana, y estos son devorados antes de que algo se derrame. No hay inflamación, a diferencia de la <b>necrosis</b>, en la que las células dañadas se hinchan y estallan.</p>
      <p>Se estima que un adulto humano pierde ${M.APO.perDay} células al día de esta manera. En el desarrollo, la apoptosis esculpe los dedos a partir de manos en forma de paleta y elimina la mayoría de las neuronas que se formaron primero. En el gusano <i>C. elegans</i>, mueren exactamente ${M.APO.worm.die} de las ${big(M.APO.worm.made)} células somáticas que forma el hermafrodita, y quedan ${M.WORM_LEFT}; Sydney Brenner, Robert Horvitz y John Sulston compartieron el Premio Nobel de 2002 por rastrearlas y encontrar los genes implicados.</p>
      <p>Los ejecutores son las <b>caspasas</b>, proteasas que se sintetizan como procaspasas inactivas. Las caspasas iniciadoras activan a las caspasas ejecutoras (caspasa-3, -7), que cortan cientos de proteínas: las laminas, con lo que el núcleo se desintegra, y un inhibidor que libera una ADNasa. Cada caspasa activa activa a muchas más, así que la decisión, una vez tomada, es rápida y completa.</p>
      <table class="data">
        <tr><th>vía</th><th>desencadenante</th><th>iniciadora</th></tr>
        <tr><td>intrínseca</td><td>daño al ADN, estrés: Bax y Bak abren la membrana externa de la mitocondria; el citocromo c forma el apoptosoma con Apaf1</td><td>caspasa-9</td></tr>
        <tr><td>extrínseca</td><td>una señal de muerte, como el ligando Fas, se une a un receptor de muerte en la superficie</td><td>caspasa-8</td></tr>
      </table>
      <p>Bcl-2, el primer gen de este tipo que se encontró, en un linfoma, bloquea a Bax y Bak y así mantiene vivas a las células dañadas. La célula moribunda voltea la <b>fosfatidilserina</b> hacia su capa externa, una señal de «cómeme» para los macrófagos.</p>`,
    cam: { target: [ST.apop, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'dyingCell', look: {}, scene: 'apop',
    fig: "Una célula que muere limpiamente",
  },
  {
    kicker: '6.5', title: "Cáncer", sub: "muchos golpes a una misma línea celular",
    body: `
      <p class="lede">Un cáncer es un clon de células que ha escapado de los controles de la división y la muerte. Ninguna mutación única lo causa: hacen falta varias, acumuladas una tras otra en la misma línea celular.</p>
      <p>Los genes mutados son de dos tipos. Los <b>protooncogenes</b> impulsan el ciclo (Ras, Myc, ciclina D, receptores de factores de crecimiento); una mutación que vuelve a uno hiperactivo, un <b>oncogén</b>, actúa como una ganancia de función dominante. Los <b>supresores tumorales</b> lo frenan o reparan el daño (Rb, p53, BRCA1); hay que perder las dos copias.</p>
      <p>El número de pasos se nota en las estadísticas. Si hacen falta <i>k</i> golpes independientes, cada uno con una tasa pequeña y constante, la probabilidad de que una célula tenga los <i>k</i> a la edad <i>t</i> crece como <i>t</i><sup><i>k</i></sup>, de modo que la tasa de casos nuevos crece como <i>t</i><sup><i>k</i>−1</sup> (Armitage y Doll, 1954). En ejes logarítmicos eso es una recta de pendiente <i>k</i> − 1. Muchos cánceres comunes aumentan con la quinta o sexta potencia de la edad, como si hicieran falta de cinco a siete golpes. Con <i>k</i> = ${M.HITS.k}, al pasar de los 30 a los 60 años:</p>
      <div class="eq">${tex(String.raw`\left(\frac{60}{30}\right)^{${M.HITS.k} - 1} = 2^{${M.HITS.k - 1}} = ${M.RISE_30_60}\ \text{times the rate}`)}</div>
      <p>Alfred Knudson aplicó el mismo razonamiento al <b>retinoblastoma</b> en 1971. Los niños que heredan una copia defectuosa del gen <i>RB</i> (alrededor de ${f(M.RB.heritable * 100, 0)}% de los casos) necesitan un solo golpe más en una célula de la retina, así que desarrollan tumores a edad temprana, a menudo en ambos ojos; en los demás casos los dos golpes deben ocurrir en la misma célula, y los tumores son únicos y más tardíos. Esa es la <b>hipótesis de los dos golpes</b>, y por eso los supresores tumorales actúan de forma recesiva en las células pero se heredan en las familias como riesgos dominantes.</p>
      <p>Cada mutación impulsora permite que su célula supere en crecimiento a sus vecinas, así que un tumor evoluciona por selección natural dentro del cuerpo: la razón por la que los cánceres se vuelven más variados, y más resistentes al tratamiento, con el tiempo.</p>`,
    cam: { target: [ST.hits, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'sixHits', look: {}, scene: 'hits',
    fig: "Incidencia según la edad",
  },
];

export const PLATES = {
  cycle: { text: "Un ciclo de una célula humana en cultivo, dibujado como un reloj de 24 horas, con la manecilla que avanza una hora por segundo.", facts: s => { const h = M.hourAt(s.c); return [['hour', f(h)], ['phase', M.phaseAtHour(h)]]; } },
  dna: { text: "ADN por célula: 2C en G1, se duplica durante S, 4C hasta la división.", facts: s => [["ADN ahora", `${f(M.dnaAt(M.hourAt(s.c)), 2)} C`], ["índice mitótico", `${f(M.MITOTIC_INDEX * 100)}%`]] },
  cycE: { text: "La ciclina G1/S aumenta al final de G1 y compromete a la célula a dividirse; desaparece al inicio de S.", facts: s => [["nivel actual", f(M.CYCLINS[0].at(M.hourAt(s.c)), 2)]] },
  cycA: { text: "La ciclina S aumenta al inicio de S y permanece durante G2; inicia la replicación e impide que se repita.", facts: s => [["nivel actual", f(M.CYCLINS[1].at(M.hourAt(s.c)), 2)]] },
  cycB: { text: "La ciclina M se acumula durante S y G2, desencadena la mitosis y es destruida por el APC/C en la anafase.", facts: s => [["nivel actual", f(M.CYCLINS[2].at(M.hourAt(s.c)), 2)]] },
  nowLine: { text: "La hora del ciclo, que avanza como un barrido.", facts: s => [['hour', f(M.hourAt(s.c))], ['phase', M.phaseAtHour(M.hourAt(s.c))]] },
  mcell: { text: "La célula se alarga en la anafase y un anillo contráctil de actina y miosina II la estrangula en dos.", facts: s => [['stage', M.mitStep(s.c)]] },
  poles: { text: "Los dos polos del huso, cada uno organizado por un centrosoma.", facts: () => [['centrosomes', "2, duplicados en S"]] },
  chromosomes: { text: "Pares de cromátidas hermanas (rojas y azules) unidas por cohesina, alineadas y luego separadas.", facts: s => [['stage', M.mitStep(s.c)], ["pares mostrados", `${M.MIT.pairs}`]] },
  fibers: { text: "Los microtúbulos de polos opuestos se unen a los cinetocoros de las dos hermanas: la tensión indica que la unión es correcta.", facts: () => [["se une en", 'kinetochores']] },
  checkpoint: { text: "El punto negro marca un cinetocoro sin unir: produce la señal de Mad2 que frena al APC/C.", facts: s => [['anaphase', M.mitStage(s.c) >= 4 ? 'started' : 'held']] },
  dyingCell: { text: "La célula se encoge, forma ampollas y se rompe en cuerpos apoptóticos, con su membrana intacta todo el tiempo.", facts: s => [['step', M.apoStep(s.c)]] },
  mitoApo: { text: "Mitocondrias: Bax y Bak forman poros en la membrana externa en la vía intrínseca.", facts: () => [["bloqueado por", 'Bcl-2']] },
  cytc: { text: "El citocromo c (azul) normalmente lleva electrones entre los complejos III y IV; en el citosol desencadena la muerte.", facts: () => [['builds', "el apoptosoma con Apaf1"], ['activates', 'caspase-9']] },
  macrophage: { text: "Un macrófago reconoce la fosfatidilserina en los fragmentos y los engulle.", facts: () => [['signal', "fosfatidilserina en el exterior"]] },
  sixHits: { text: "Si hacen falta seis golpes, la tasa aumenta como la edad elevada a la quinta potencia: pendiente 5 en ejes logarítmicos.", facts: s => { const a = M.ageAt(s.c); return [['age', `${Math.round(a)}`], ["tasa frente a los 50 años", `${f(M.incidence(a), 2)} ×`]]; } },
  twoHits: { text: "Si solo falta un golpe (uno heredado), la tasa aumenta mucho más despacio: pendiente 1 para dos golpes.", facts: () => [['example', "retinoblastoma hereditario"]] },
  hitCell: { text: "Una línea celular que acumula mutaciones impulsoras con el paso de los años.", facts: s => [["golpes hasta ahora", `${Math.min(M.HITS.k, Math.floor(M.HITS.k * M.phase(s.c, M.HITS.run) * 1.05))} of ${M.HITS.k}`]] },
};
