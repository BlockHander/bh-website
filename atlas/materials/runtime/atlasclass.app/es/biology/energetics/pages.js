// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);       // the same, for inside tex
const P = M.PROFILE, G = M.RESP.glycolysis, K = M.RESP.krebs, Cv = M.CALVIN, Q = M.Q10EX;
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Energética celular", sub: "enzimas, luz y respiración",
    body: `
      <p class="lede">Una célula es un sistema muy ordenado, y el orden cuesta energía. Todo ser vivo necesita un suministro constante de ella y lo obtiene mediante reacciones que dirigen las enzimas.</p>
      <p>A la izquierda, un <b>cloroplasto</b> capta energía luminosa y la almacena en glucosa, liberando O<sub>2</sub>. A la derecha, una <b>mitocondria</b> descompone la glucosa con ese O<sub>2</sub>, de vuelta a CO<sub>2</sub> y H<sub>2</sub>O, y guarda la energía liberada en el <b>ATP</b>, la molécula que la célula gasta.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \\ &\rightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}\end{aligned}`)}</div>
      <p>La fotosíntesis recorre esta ecuación al revés, impulsada por la luz. La materia da vueltas en el ciclo; la energía no. Entra como luz y sale como calor.</p>
      <p>Este capítulo desarma las enzimas que aceleran cada paso, el acoplamiento que permite que el ATP pague el trabajo y las dos rutas: la fotosíntesis y la respiración celular.</p>`,
    cam: { target: [ST.open - 0.4, 0.4, 0], az: 0, el: 10, dist: 41 }, lit: 'fuel', look: {}, scene: 'open',
    fig: "La materia se recicla, la energía fluye",
  },
  {
    kicker: '3.1', title: "Enzimas", sub: "una cavidad con la forma de un solo sustrato",
    body: `
      <p class="lede">Una <b>enzima</b> es un catalizador, casi siempre una proteína, que acelera una reacción sin consumirse.</p>
      <p>La molécula sobre la que actúa es su <b>sustrato</b>. El sustrato se une al <b>sitio activo</b>, una cavidad de la proteína plegada revestida por cadenas laterales de aminoácidos. Para que ocurra la reacción, la <b>forma y la carga</b> del sustrato deben ser compatibles con el sitio activo: una cadena lateral con carga positiva atrae una región del sustrato con carga negativa, y una zona no polar retiene otra no polar.</p>
      <p>Por eso una enzima es <b>específica</b>. En la figura, la molécula azul tiene la forma equivocada; pasa de largo y no ocurre nada.</p>
      <p>Cuando el sustrato se une, la enzima cambia ligeramente de forma y se cierra a su alrededor: es el <b>ajuste inducido</b>. El complejo enzima–sustrato tensa el enlace que se va a romper, se liberan los productos y la enzima queda libre para tomar otro sustrato, sin cambios.</p>
      <p>La forma del sitio activo viene del plegamiento 3-D de la proteína, así que todo lo que cambie el plegamiento cambia lo que la enzima puede hacer (3.2).</p>`,
    cam: { target: [ST.enzyme, 0.2, 0], az: 14, el: 10, dist: 25 }, lit: 'site', look: {}, scene: 'enzyme',
    fig: "Unir, encajar, reaccionar, liberar",
  },
  {
    kicker: '3.1', title: "Bajar la barrera", sub: "energía de activación",
    body: `
      <p class="lede">Incluso una reacción que libera energía tiene que ser empujada primero sobre una colina. La altura de esa colina es la <b>energía de activación</b>, <i>E</i><sub>a</sub>.</p>
      <p>La figura grafica la energía libre <i>G</i> a lo largo de la reacción. Sin la enzima (tinta), <i>E</i><sub>a</sub> = ${P.Ea} kJ/mol; pocas moléculas tienen energía suficiente para cruzar, así que la reacción es lenta. La enzima (rojo) ofrece un camino con <i>E</i><sub>a</sub> = ${P.EaCat} kJ/mol, y muchas más moléculas logran pasar.</p>
      <table class="data">
        <tr><th></th><th>sin enzima</th><th>con enzima</th></tr>
        <tr><td>energía de activación (kJ/mol)</td><td>${P.Ea}</td><td>${P.EaCat}</td></tr>
        <tr><td>Δ<i>G</i> de la reacción (kJ/mol)</td><td>${f(P.dG, 0)}</td><td>${f(P.dG, 0)}</td></tr>
      </table>
      <p>Con estas barreras, a la temperatura corporal la reacción catalizada es unas ${sci(M.SPEEDUP)} veces más rápida.</p>
      <p>Lo que la enzima <b>no</b> cambia: la energía de reactivos y productos, así que Δ<i>G</i> es la misma, ni el sentido en que va la reacción. Una enzima acelera una reacción que ocurriría de todos modos; no puede hacer que una reacción que requiere energía avance por sí sola.</p>`,
    cam: { target: [ST.profile, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'cat', look: {}, scene: 'profile',
    fig: "La misma reacción, una colina más baja",
  },
  {
    kicker: '3.2', title: "Temperatura y pH", sub: "cada enzima tiene sus condiciones óptimas",
    body: `
      <p class="lede">Una enzima funciona más rápido a una temperatura y un pH <b>óptimos</b>. Lejos de ellos, la velocidad baja.</p>
      <p><b>Temperatura.</b> El calor acelera las moléculas, que chocan más seguido y con más energía: por debajo del óptimo la velocidad aumenta, a menudo unas ${M.TEMP.q10}× por cada 10 °C. Por encima, el calor rompe los puentes de hidrógeno y otras interacciones débiles que mantienen la forma de la proteína, el sitio activo pierde su forma y la velocidad cae bruscamente. Esto es la <b>desnaturalización</b>. En la figura el óptimo es de unos ${Math.round(M.T_OPT)} °C, típico de una enzima humana.</p>
      <p><b>Q<sub>10</sub>.</b> El factor por el que cambia una velocidad en 10 °C. Si una reacción avanza a ${Q.r1} μmol/min a ${Q.T1} °C y a ${Q.r2} μmol/min a ${Q.T2} °C:</p>
      <div class="eq">${tex(String.raw`Q_{10} = \left(\frac{R_2}{R_1}\right)^{10/(T_2 - T_1)} = \left(\frac{${Q.r2}}{${Q.r1}}\right)^{10/${Q.T2 - Q.T1}} = ${M.Q10_EX.toFixed(1)}`)}</div>
      <p><b>pH.</b> La concentración de H<sup>+</sup> cambia las cargas de las cadenas laterales, lo que cambia el plegamiento de la proteína y las cargas del sitio activo. La pepsina actúa en el estómago (pH óptimo ${M.PH.pepsin}); la tripsina, en el intestino delgado (pH óptimo ${M.PH.trypsin}).</p>
      <p>La desnaturalización a veces es reversible: si la forma regresa cuando las condiciones lo hacen, también regresa la actividad.</p>`,
    cam: { target: [ST.temp + 0.9, 0.2, 0], az: 0, el: 3, dist: 37 }, lit: 'tempCurve', look: {}, scene: 'temp',
    fig: "Velocidad frente a temperatura y pH",
  },
  {
    kicker: '3.2', title: "Concentración e inhibidores", sub: "lo que ocupa los sitios activos",
    body: `
      <p class="lede">Con más sustrato, más sitios activos están ocupados en cada momento, así que la velocidad aumenta, hasta que casi todos los sitios están ocupados y la velocidad se estabiliza en <b>V<sub>max</sub></b> (aquí ${M.MM.Vmax} μmol/min).</p>
      <p>A partir de ese punto, solo más <b>enzima</b> la hace más rápida: con sustrato en exceso, la velocidad es proporcional a la concentración de enzima. Los productos que se acumulan también frenan la reacción neta.</p>
      <p>Un <b>inhibidor</b> reduce la velocidad.</p>
      <table class="data">
        <tr><th></th><th>se une a</th><th>más sustrato</th></tr>
        <tr><td>competitivo</td><td>el sitio activo</td><td>lo supera: misma V<sub>max</sub></td></tr>
        <tr><td>no competitivo</td><td>otro sitio (alostérico)</td><td>no ayuda: menor V<sub>max</sub></td></tr>
      </table>
      <p>Un <b>inhibidor competitivo</b> se parece al sustrato y ocupa el sitio activo; con [S] alta, el sustrato gana la mayoría de los sitios, así que la curva azul aún sube hacia ${M.MM.Vmax}. Un <b>inhibidor no competitivo</b> se une a un <b>sitio alostérico</b> y cambia la forma de la enzima, de modo que el sitio activo ya no funciona; la curva roja llega a un máximo de ${M.MM.VmaxNon}, sin importar cuánto sustrato se agregue.</p>
      <p>Las células aprovechan esto: el producto final de una vía suele inhibir alostéricamente a su primera enzima (<b>inhibición por retroalimentación</b>). Muchas enzimas también necesitan un <b>cofactor</b> (un ion metálico como Mg<sup>2+</sup>) o una <b>coenzima</b> (una molécula orgánica, a menudo derivada de una vitamina) para adoptar su forma funcional.</p>
      `,
    cam: { target: [ST.inhib - 1.7, -1.4, 0], az: 0, el: 3, dist: 39 }, lit: 'compEnz', look: {}, scene: 'inhib',
    fig: "Velocidad frente a [S] y dos inhibidores",
  },
  {
    kicker: '3.3', title: "Energía celular", sub: "El ATP paga lo que no ocurre solo",
    body: `
      <p class="lede">La vida está ordenada, y el orden no se mantiene solo. Los sistemas vivos necesitan un <b>aporte constante de energía</b>; esta se transmite en vías secuenciales y en cada paso se pierde una parte como calor.</p>
      <p>Esto no contradice la segunda ley de la termodinámica: la célula se vuelve más ordenada mientras su entorno se vuelve más desordenado, al liberarse calor y moléculas más simples (CO<sub>2</sub>, H<sub>2</sub>O). Cuando se detiene el aporte de energía, el orden se pierde y el organismo muere.</p>
      <p>Una reacción con Δ<i>G</i> &lt; 0 libera energía (<b>exergónica</b>) y puede ocurrir por sí sola. Una con Δ<i>G</i> &gt; 0 necesita energía (<b>endergónica</b>). La célula realiza una reacción endergónica <b>acoplándola</b> a una exergónica, normalmente la hidrólisis de <b>ATP</b>.</p>
      <p><b>Ejemplo.</b> Formación de glutamina a partir de glutamato y amoniaco:</p>
      <table class="data">
        <tr><th>reacción</th><th>Δ<i>G</i> (kJ/mol)</th></tr>
        <tr><td>glutamato + NH<sub>3</sub> → glutamina</td><td>+${M.COUPLE.glu}</td></tr>
        <tr><td>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub></td><td>${f(M.COUPLE.atp)}</td></tr>
        <tr><td>acopladas</td><td>${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)}</td></tr>
      </table>
      <p>El acoplamiento es químico: el ATP cede su último fosfato al glutamato, el glutamato fosforilado es menos estable y reacciona con NH<sub>3</sub>, y el fosfato se libera. El par tiene Δ<i>G</i> &lt; 0, así que ocurre.</p>
      `,
    cam: { target: [ST.couple, 0.0, 0], az: 0, el: 3, dist: 42 }, lit: 'barNet', look: {}, scene: 'couple',
    fig: "Acoplamiento: el ATP impulsa la síntesis de glutamina",
  },
  {
    kicker: '3.4', title: "Las reacciones luminosas", sub: "luz, una cadena de electrones y un gradiente de protones",
    body: `
      <p class="lede">En las membranas de los tilacoides del cloroplasto, la energía de la luz se transforma en la energía química del ATP y el NADPH.</p>
      <p><b>Captura de la luz.</b> Las clorofilas del <b>fotosistema II</b> y del <b>fotosistema I</b> absorben luz, lo que excita electrones a un nivel de energía más alto. Otros pigmentos (clorofila <i>b</i>, carotenoides) absorben otras longitudes de onda y transmiten la energía; esta variedad de moléculas amplía el intervalo de luz que una planta puede aprovechar.</p>
      <p><b>La cadena de transporte de electrones.</b> Los electrones excitados salen del PS II y pasan por transportadores hasta el PS I, que los vuelve a excitar, y luego al NADP<sup>+</sup>, formando <b>NADPH</b>. El PS II repone sus electrones al romper el agua: 2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub>. De ahí proviene el O<sub>2</sub>.</p>
      <p><b>Quimiósmosis.</b> La energía de los electrones bombea H<sup>+</sup> al espacio tilacoidal, y la fotólisis del agua añade más allí. El lumen alcanza un pH de aproximadamente ${M.PH_THY.lumen}, y el estroma, de aproximadamente ${M.PH_THY.stroma}: hay ${M.PH_FOLD.toLocaleString('en')} veces más H<sup>+</sup> dentro. El H<sup>+</sup> solo puede salir por la <b>ATP sintasa</b>; el flujo hace girar su rotor, y el giro produce ATP a partir de ADP y P<sub>i</sub> del lado del estroma.</p>
      <p>La fotosíntesis surgió primero en procariontes (cianobacterias), cuyo O<sub>2</sub> cambió la atmósfera de la Tierra; los cloroplastos descienden de una célula así.</p>
      `,
    cam: { target: [ST.light, -0.4, 0], az: -12, el: 8, dist: 44 }, lit: 'eT', look: {}, scene: 'light',
    fig: "La membrana del tilacoide",
  },
  {
    kicker: '3.4', title: "El ciclo de Calvin", sub: "carbono fijado en azúcar",
    body: `
      <p class="lede">En el estroma, el ATP y el NADPH de las reacciones luminosas impulsan el <b>ciclo de Calvin</b>, que construye azúcar a partir de CO<sub>2</sub>.</p>
      <p><b>Fijación.</b> La enzima rubisco une cada CO<sub>2</sub> a un aceptor de 5 carbonos (RuBP); el producto se divide en dos moléculas de 3 carbonos.</p>
      <p><b>Reducción.</b> El ATP y los electrones del NADPH las convierten en el azúcar de 3 carbonos <b>G3P</b>.</p>
      <p><b>Regeneración.</b> La mayor parte del G3P, con más ATP, se reorganiza para regenerar el aceptor, de modo que el ciclo pueda continuar. El resto sale para formar glucosa y otras moléculas.</p>
      <p><b>El balance.</b> El carbono se conserva, así que para exportar un G3P de 3 carbonos el ciclo debe fijar ${Cv.co2} CO<sub>2</sub>:</p>
      <table class="data">
        <tr><th></th><th>CO<sub>2</sub></th><th>ATP</th><th>NADPH</th></tr>
        <tr><td>por G3P</td><td>${Cv.co2}</td><td>${Cv.atpReduce} + ${Cv.atpRegen} = ${M.CALVIN_ATP}</td><td>${Cv.nadph}</td></tr>
        <tr><td>por glucosa (2 G3P)</td><td>${M.PER_GLUCOSE.co2}</td><td>${M.PER_GLUCOSE.atp}</td><td>${M.PER_GLUCOSE.nadph}</td></tr>
      </table>
      <p>Las reacciones luminosas y el ciclo de Calvin dependen una de otro: el ciclo devuelve ADP y NADP<sup>+</sup> para que la membrana los recargue. En la oscuridad, el ATP y el NADPH se agotan y el ciclo se detiene. Los nombres de los intermediarios están aquí solo para seguir el carbono; el examen no los pide.</p>
      `,
    cam: { target: [ST.calvin + 0.6, -0.2, 0], az: 0, el: 3, dist: 38 }, lit: 'rubisco', look: {}, scene: 'calvin',
    fig: "El carbono en el ciclo de Calvin",
  },
  {
    kicker: '3.5', title: "Glucólisis y ciclo de Krebs", sub: "descomponiendo la glucosa",
    body: `
      <p class="lede">La respiración celular libera la energía de la glucosa paso a paso. Las primeras etapas le quitan su carbono como CO<sub>2</sub> y cargan sus electrones en transportadores.</p>
      <p>La <b>glucólisis</b>, en el citosol, divide la glucosa en dos moléculas de <b>piruvato</b> de 3 carbonos. Invierte ${G.atpIn} ATP y produce ${G.atpOut}, con una ganancia neta de ${G.atpOut - G.atpIn} ATP, y carga ${G.nadh} NAD<sup>+</sup> a NADH. No necesita O<sub>2</sub>.</p>
      <p><b>Oxidación del piruvato.</b> El piruvato entra a la matriz mitocondrial y se convierte en <b>acetil-CoA</b>, liberando un CO<sub>2</sub> y formando un NADH.</p>
      <p>El <b>ciclo de Krebs</b>, en la matriz, oxida el grupo acetilo a 2 CO<sub>2</sub> y produce ATP, NADH y FADH<sub>2</sub>. Da dos vueltas por glucosa.</p>
      <table class="data">
        <tr><th>por glucosa</th><th>ATP</th><th>NADH</th><th>FADH<sub>2</sub></th><th>CO<sub>2</sub></th></tr>
        <tr><td>glucólisis</td><td>${G.atpOut - G.atpIn}</td><td>${G.nadh}</td><td>0</td><td>0</td></tr>
        <tr><td>oxidación del piruvato</td><td>0</td><td>${M.RESP.oxidation.nadh}</td><td>0</td><td>${M.RESP.oxidation.co2}</td></tr>
        <tr><td>ciclo de Krebs</td><td>${K.atp}</td><td>${K.nadh}</td><td>${K.fadh2}</td><td>${K.co2}</td></tr>
        <tr><td>total</td><td>${M.SUBSTRATE_ATP}</td><td>${M.NADH_TOTAL}</td><td>${M.FADH2_TOTAL}</td><td>${M.CO2_TOTAL}</td></tr>
      </table>
      <p>Los seis carbonos de la glucosa salen como los 6 CO<sub>2</sub> de la ecuación global. Hasta ahora solo se han producido ${M.SUBSTRATE_ATP} ATP; la mayor parte de la energía está en los ${M.NADH_TOTAL + M.FADH2_TOTAL} transportadores cargados.</p>
      `,
    cam: { target: [ST.krebs - 0.6, 0.4, 0], az: 0, el: 3, dist: 42 }, lit: 'krebs', look: {}, scene: 'krebs',
    fig: "De glucosa a CO₂, por glucosa",
  },
  {
    kicker: '3.5', title: "Fosforilación oxidativa", sub: "la cadena, el gradiente y la ATP sintasa",
    body: `
      <p class="lede">El NADH y el FADH<sub>2</sub> entregan sus electrones a la <b>cadena de transporte de electrones</b> en la membrana mitocondrial interna. En los procariontes, la cadena está en la membrana plasmática.</p>
      <p>Los electrones pasan de un transportador a otro, cada uno los retiene con más fuerza, y la energía que liberan bombea H<sup>+</sup> de la matriz al espacio intermembranal. Al final, el <b>O<sub>2</sub> es el aceptor final de electrones</b>: toma los electrones y los H<sup>+</sup> y se convierte en agua. Algunos procariontes usan otro aceptor final, como sulfato o nitrato.</p>
      <p>El gradiente impulsa el regreso de H<sup>+</sup> por la ATP sintasa, que gira y produce ATP: <b>quimiósmosis</b>, igual que en el cloroplasto. El plegamiento de la membrana interna en <b>crestas</b> da espacio para muchas cadenas.</p>
      <p><b>El rendimiento.</b> Aproximadamente ${M.RESP.perNADH} ATP por NADH y ${M.RESP.perFADH2} por FADH<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`${M.NADH_TOTAL}(${M.RESP.perNADH}) + ${M.FADH2_TOTAL}(${M.RESP.perFADH2}) + ${M.SUBSTRATE_ATP} = ${M.ATP_TOTAL}\ \text{ATP}`)}</div>
      <p>Eso es aproximadamente el ${Math.round(M.EFFICIENCY * 100)}% de los ${M.GLUCOSE_KJ} kJ/mol de la glucosa conservado como ATP (${M.ATP_TOTAL} × ${M.ATP_KJ} kJ/mol); el resto es calor. Sin O<sub>2</sub>, la cadena se satura y se detiene.</p>
      <p><b>Desacoplamiento.</b> Si los H<sup>+</sup> regresan a través de la membrana sin pasar por la ATP sintasa, el transporte de electrones continúa, pero la energía del gradiente se libera como calor. La grasa parda lo hace a propósito, para mantener calientes a los endotermos.</p>
      `,
    cam: { target: [ST.etc, 0.6, 0], az: -12, el: 8, dist: 44 }, lit: 'synthM', look: {}, scene: 'etc',
    fig: "La membrana mitocondrial interna",
  },
  {
    kicker: '3.5', title: "Fermentación", sub: "ATP sin oxígeno",
    body: `      <p class="lede">Sin O<sub>2</sub>, la glucólisis aún puede producir ${M.FERM.atp} ATP por glucosa, si hay NAD<sup>+</sup>.</p>
      <p>La glucólisis convierte el NAD<sup>+</sup> en NADH. Sin O<sub>2</sub> que vacíe la cadena, el NADH no puede descargarse allí, y la célula pronto se quedaría sin NAD<sup>+</sup>. La <b>fermentación</b> lo regenera: el piruvato (o un producto de él) toma los electrones del NADH.</p>
      <table class="data">
        <tr><th></th><th>el piruvato se convierte en</th><th>dónde</th></tr>
        <tr><td>fermentación láctica</td><td>lactato</td><td>células musculares, algunas bacterias</td></tr>
        <tr><td>fermentación alcohólica</td><td>etanol + CO<sub>2</sub></td><td>levaduras, algunas bacterias</td></tr>
      </table>
      <p>La fermentación en sí no produce ATP; mantiene en marcha la glucólisis. Con O<sub>2</sub>, la misma glucosa da unos ${M.ATP_TOTAL} ATP, ${M.AEROBIC_FOLD} veces más. Una célula que fermenta debe consumir glucosa mucho más rápido para obtener el mismo ATP.</p>
      <p>La glucólisis se encuentra en casi todos los organismos y no necesita O<sub>2</sub> ni organelos con membrana, lo que indica que evolucionó temprano, antes de que hubiera O<sub>2</sub> en la atmósfera.</p>`,
    cam: { target: [ST.ferment - 0.4, 0.2, 0], az: 0, el: 3, dist: 43 }, lit: 'nadLoop', look: {}, scene: 'ferment',
    fig: "Reciclaje de NAD⁺",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const syn = s => [["giros del rotor", (s.c / M.SYN.turn).toFixed(1)], ["ATP producido", `${M.atpMade(s.c)}`], ["ATP por giro", `${M.SYN.atpPerTurn}`]];
export const PLATES = {
  chloroplast: { text: "El organelo de la fotosíntesis en plantas y algas. Dentro de su envoltura de dos membranas, las pilas de tilacoides contienen las reacciones luminosas; el fluido que los rodea, el estroma, contiene el ciclo de Calvin.", facts: () => [['makes', "glucosa, O₂"], ['uses', "luz, CO₂, H₂O"]] },
  mitochondrion: { text: "El organelo de la respiración aeróbica. El ciclo de Krebs ocurre en la matriz; la cadena de transporte de electrones y la ATP sintasa están en la membrana interna plegada.", facts: () => [['makes', "ATP, CO₂, H₂O"], ['uses', "glucosa, O₂"], ["ATP por glucosa", `about ${M.ATP_TOTAL}`]] },
  sun: { text: "La luz es la entrada de energía. No se recicla: la energía termina como calor, así que el ciclo necesita luz continuamente.", facts: () => [] },
  fuel: { text: "Los productos de la fotosíntesis son los reactivos de la respiración.", facts: () => [['equation', "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O"]] },
  exhaust: { text: "Los productos de la respiración son los reactivos de la fotosíntesis. Los átomos de carbono recorren el ciclo.", facts: () => [] },
  atpOpen: { text: "La respiración conserva parte de la energía de la glucosa como ATP, que la célula gasta en trabajo: construir moléculas, bombear iones, moverse.", facts: () => [["conservado como ATP", `cerca de ${Math.round(M.EFFICIENCY * 100)}%`]] },
  enzyme: { text: "Una proteína plegada en una forma con una cavidad. No se consume: después de cada reacción toma otro sustrato.", facts: s => [['now', M.enzStage(M.enzU(s.c))], ["reacciones catalizadas", `${M.turnovers(s.c)}`]] },
  site: { text: "El sitio activo: una cavidad cuya forma y cuyas cargas de cadenas laterales coinciden con el sustrato. Al unirse, se cierra un poco a su alrededor (ajuste inducido).", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  substrate: { text: "El sustrato se une, se tensa y se rompe en dos productos, que salen del sitio.", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  wrong: { text: "Una molécula de forma y carga equivocadas no puede unirse, así que la enzima no hace nada con ella. Eso es la especificidad.", facts: () => [] },
  uncat: { text: "Sin la enzima, las moléculas deben superar una barrera alta; pocas a la vez tienen la energía, así que la reacción es lenta.", facts: () => [['Eₐ', `${P.Ea} kJ/mol`]] },
  cat: { text: "Con la enzima la barrera es más baja, así que muchas más moléculas la cruzan por segundo. El inicio y el final son los mismos.", facts: () => [['Eₐ', `${P.EaCat} kJ/mol`], ["más rápido por un factor de", sci(M.SPEEDUP).replace(/<\/?sup>/g, '')]] },
  dG: { text: "El cambio de energía libre de reactivos a productos. Negativo: la reacción libera energía. La enzima no lo cambia.", facts: () => [['ΔG', `${f(P.dG, 0)} kJ/mol`]] },
  tempCurve: { text: "Por debajo del óptimo, más calor significa choques más rápidos; por encima, la enzima se desnaturaliza y la velocidad se desploma.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['rate', `${M.rateT(T).toFixed(2)} del máximo`], ['optimum', `${Math.round(M.T_OPT)} °C`]]; } },
  denature: { text: "El calor rompe los enlaces débiles que mantienen los pliegues de la proteína. El sitio activo pierde su forma y ya no puede unir el sustrato.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['state', T > M.TEMP.Tm ? 'denaturing' : 'folded']]; } },
  pepsin: { text: "Una enzima del estómago que digiere proteínas, donde el pH es de cerca de 2.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.pepsin).toFixed(2)]]; } },
  trypsin: { text: "Una enzima del intestino delgado que digiere proteínas, donde el pH es de cerca de 8.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.trypsin).toFixed(2)]]; } },
  mmNone: { text: "Sin inhibidor, la velocidad aumenta con [S] y se estabiliza a medida que se llenan los sitios activos.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNone(S).toFixed(2)} μmol/min`]]; } },
  mmComp: { text: "Un inhibidor competitivo: más lento con [S] baja, pero con [S] alta el sustrato gana los sitios y la velocidad se acerca a la misma Vmax.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vComp(S).toFixed(2)} μmol/min`]]; } },
  mmNon: { text: "Un inhibidor no competitivo: una fracción de las enzimas queda inutilizada sea cual sea [S], así que el máximo es menor.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNon(S).toFixed(2)} μmol/min`], ["Vmax", `${M.MM.VmaxNon} μmol/min`]]; } },
  compEnz: { text: "El inhibidor se parece al sustrato y ocupa el sitio activo. Cuando lo suelta, un sustrato puede entrar: los dos compiten.", facts: () => [] },
  nonEnz: { text: "El inhibidor se une a un sitio alostérico, lejos del sitio activo, y la enzima cambia de forma. El sustrato ya no encaja.", facts: () => [] },
  atp: { text: "Trifosfato de adenosina. Sus tres fosfatos se repelen entre sí; pasar el último a otra molécula libera energía.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))], ["ATP → ADP + Pᵢ", `${f(M.COUPLE.atp)} kJ/mol`]] },
  glu: { text: "El glutamato toma el fosfato del ATP; luego el amoníaco lo reemplaza y se forma glutamina.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))]] },
  barGlu: { text: "Por sí sola, la reacción necesita energía (ΔG > 0) y no ocurre.", facts: () => [['ΔG', `+${M.COUPLE.glu} kJ/mol`]] },
  barAtp: { text: "Hidrolizar ATP libera energía (ΔG < 0).", facts: () => [['ΔG', `${f(M.COUPLE.atp)} kJ/mol`]] },
  barNet: { text: "Acopladas, las ΔG se suman. La suma es negativa, así que la reacción acoplada ocurre.", facts: () => [['ΔG', `${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)} kJ/mol`]] },
  membT: { text: "La membrana del tilacoide: una bicapa de fosfolípidos que el H⁺ no puede cruzar, salvo por la ATP sintasa. Eso permite que se forme un gradiente.", facts: () => [["pH del lumen", `≈ ${M.PH_THY.lumen}`], ["pH del estroma", `≈ ${M.PH_THY.stroma}`]] },
  psii: { text: "Fotosistema II: los pigmentos absorben luz y excitan electrones, que salen hacia la cadena. Recupera electrones del agua y libera O₂ y H⁺ en el lumen.", facts: () => [['gives', "electrones excitados, O₂, H⁺"]] },
  cyt: { text: "El complejo citocromo pasa electrones del PS II hacia el PS I y usa su energía para bombear H⁺ al lumen.", facts: () => [] },
  psi: { text: "El fotosistema I absorbe luz de nuevo y vuelve a excitar los electrones, lo suficiente para reducir el NADP⁺.", facts: () => [] },
  ndpr: { text: "La NADP⁺ reductasa coloca dos electrones y un H⁺ en el NADP⁺, formando NADPH en el lado del estroma.", facts: () => [] },
  synthT: { text: "ATP sintasa: los H⁺ que fluyen a favor de su gradiente, del lumen al estroma, hacen girar el rotor; el eje giratorio produce ATP en la cabeza.", facts: syn },
  eT: { text: "Electrones del agua: excitados por la luz en el PS II, a lo largo de la cadena, excitados otra vez en el PS I, hasta el NADP⁺.", facts: () => [['from', 'H₂O'], ['to', "NADP⁺ → NADPH"]] },
  hT: { text: "Los H⁺ se acumulan en el lumen, por la bomba del citocromo y por la fotólisis del agua. Solo pueden volver por la ATP sintasa.", facts: () => [["más H⁺ en el lumen", `${M.PH_FOLD.toLocaleString('en')}×`]] },
  photons: { text: "Luz absorbida por la clorofila y los pigmentos accesorios.", facts: () => [] },
  waterT: { text: "El PS II separa el agua para reponer los electrones que pierde. El O₂ liberado por la fotosíntesis viene del agua, no del CO₂.", facts: () => [["2 H₂O →", "4 H⁺ + 4 e⁻ + O₂"]] },
  nadphT: { text: "El NADPH, el transportador de electrones reducido, va al ciclo de Calvin junto con el ATP.", facts: () => [] },
  cycle: { text: "El ciclo de Calvin en el estroma. Los esqueletos de carbono dan vueltas: aceptores de 5 carbonos toman CO₂, se convierten en azúcares de 3 carbonos y se reconstruyen.", facts: () => [["por G3P", `${Cv.co2} CO₂, ${M.CALVIN_ATP} ATP, ${Cv.nadph} NADPH`]] },
  rubisco: { text: "La rubisco fija el CO₂: lo une al aceptor de 5 carbonos. Probablemente es la proteína más abundante de la Tierra.", facts: () => [] },
  co2in: { text: "CO₂ del aire, a través de los estomas, hacia el estroma.", facts: () => [["por glucosa", `${M.PER_GLUCOSE.co2}`]] },
  energyIn: { text: "El ATP y el NADPH de las reacciones luminosas pagan la reducción y la regeneración.", facts: () => [["ATP por glucosa", `${M.PER_GLUCOSE.atp}`], ["NADPH por glucosa", `${M.PER_GLUCOSE.nadph}`]] },
  g3p: { text: "G3P: el azúcar de tres carbonos que exporta el ciclo. Dos forman una glucosa; también sirve para formar sacarosa, almidón, aminoácidos y lípidos.", facts: () => [] },
  membK: { text: "Las membranas mitocondriales externa e interna. El piruvato se transporta a través de ambas hacia la matriz.", facts: () => [] },
  glycolysis: { text: "La glucólisis divide la glucosa (6 C) en dos piruvatos (3 C cada uno) en el citosol: entran 2 ATP, salen 4, y se forman 2 NADH.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ATP neto hasta ahora", `${v.atp}`], ["NADH hasta ahora", `${v.nadh}`]]; } },
  oxid: { text: "Cada piruvato pierde un carbono como CO₂, y el grupo acetilo de 2 carbonos que queda entra al ciclo de Krebs como acetil-CoA.", facts: () => [["por glucosa", "2 CO₂, 2 NADH"]] },
  krebs: { text: "El grupo acetilo se une a un aceptor de 4 carbonos; en el ciclo, dos carbonos salen como CO₂ y el aceptor se reconstruye. Una vez por acetil-CoA, dos veces por glucosa.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ATP hasta ahora", `${v.atp}`], ["NADH hasta ahora", `${v.nadh}`], ["FADH₂ hasta ahora", `${v.fadh2}`], ["CO₂ hasta ahora", `${v.co2}`]]; } },
  membM: { text: "La membrana mitocondrial interna, impermeable al H⁺ salvo por la ATP sintasa.", facts: () => [] },
  cI: { text: "El complejo I toma dos electrones del NADH y bombea H⁺ fuera de la matriz.", facts: () => [] },
  cII: { text: "El complejo II toma electrones del FADH₂ pero no bombea H⁺, por eso el FADH₂ rinde menos ATP que el NADH.", facts: () => [["ATP por FADH₂", `≈ ${M.RESP.perFADH2}`], ["ATP por NADH", `≈ ${M.RESP.perNADH}`]] },
  cIII: { text: "El complejo III pasa los electrones y bombea H⁺.", facts: () => [] },
  cIV: { text: "El complejo IV pasa los electrones al O₂, que con H⁺ se convierte en agua, y bombea H⁺. El cianuro lo bloquea y toda la cadena se detiene.", facts: () => [] },
  synthM: { text: "ATP sintasa: los H⁺ que regresan a la matriz hacen girar el rotor, y la cabeza produce ATP a partir de ADP y Pᵢ.", facts: syn },
  eM: { text: "Electrones del NADH (en el complejo I) y del FADH₂ (en el complejo II), por la cadena hasta el O₂.", facts: () => [] },
  hM: { text: "H⁺ bombeados al espacio intermembranal. Su regreso por la ATP sintasa produce la mayor parte del ATP de la célula.", facts: () => [] },
  oxygen: { text: "El O₂ es el aceptor final de electrones. Sin él, los electrones no tienen adónde ir, la cadena se satura y el bombeo se detiene.", facts: () => [] },
  nadhM: { text: "Los transportadores cargados de la glucólisis, la oxidación del piruvato y el ciclo de Krebs.", facts: () => [["NADH por glucosa", `${M.NADH_TOTAL}`], ["FADH₂ por glucosa", `${M.FADH2_TOTAL}`]] },
  mitoM: { text: "La membrana de arriba es un pequeño fragmento de una cresta.", facts: () => [] },
  fermGly: { text: "La glucólisis sigue funcionando sin O₂, y produce 2 ATP por glucosa, mientras haya NAD⁺ disponible.", facts: () => [["ATP por glucosa", `${M.FERM.atp}`]] },
  fermStation: { text: "Fermentación: el piruvato toma los electrones del NADH y se convierte en lactato (o, en la levadura, en etanol y CO₂).", facts: () => [["ATP producido aquí", '0']] },
  nadLoop: { text: "Las mismas moléculas de NAD⁺ dan vueltas: se cargan en la glucólisis y se vacían en la fermentación. Sin este ciclo, la glucólisis se detendría.", facts: () => [] },
  yieldBars: { text: "ATP por glucosa: fermentación frente a respiración aeróbica.", facts: () => [['fermentation', `${M.FERM.atp}`], ['aerobic', `≈ ${M.ATP_TOTAL}`], ['ratio', `${M.AEROBIC_FOLD}×`]] },
};
