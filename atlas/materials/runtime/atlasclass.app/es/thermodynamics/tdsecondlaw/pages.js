// The chapter, page by page (engineering thermodynamics, chapter 5: the second law): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CAR, K0 = M.K0;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "La segunda ley", sub: "máquinas, refrigeradores y Carnot",
    body: `
      <p class="lede">La primera ley dice que la energía se conserva. No dice en qué sentido van los procesos. Una taza de café caliente se enfría en un cuarto y nunca se vuelve a calentar sola, aunque eso conservaría la energía igual de bien. La <b>segunda ley de la termodinámica</b> dice en qué sentido, y cuánto trabajo útil puede dar cualquier proceso.</p>
      <p>Su consecuencia más tajante tiene que ver con las máquinas. El horno de una planta de energía suministra ${M.ENG.QH} MW de calor. ${M.ENG.W} MW salen como trabajo; los otros ${M.ENG_QL} MW hay que descargarlos en un río o en el aire. Ningún diseño, por ingenioso que sea, puede evitar descargar algo: la segunda ley hace que un depósito frío sea tan necesario como uno caliente.</p>
      <p>Este capítulo plantea la segunda ley para máquinas y refrigeradores, separa los procesos reversibles de los reales y encuentra los límites absolutos del desempeño: las eficiencias de Carnot, que dependen solo de dos temperaturas.</p>`,
    cam: { target: [ST.engine - 1.6, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'flows', look: {}, scene: 'engine',
    fig: "Una máquina térmica",
  },
  {
    kicker: '5.1', title: "Máquinas térmicas y el enunciado de Kelvin–Planck", sub: "ningún ciclo convierte todo su calor en trabajo",
    body: `
      <p class="lede">Un <b>depósito de energía térmica</b> es un cuerpo tan grande que tomarle calor o cederle calor no cambia su temperatura: la atmósfera, un lago, un horno mantenido a temperatura. Una <b>máquina térmica</b> es un dispositivo que opera en un ciclo entre dos de ellos:</p>
      <ol><li>recibe calor <i>Q</i><sub>H</sub> de una fuente de alta temperatura a <i>T</i><sub>H</sub>;</li><li>convierte una parte en trabajo <i>W</i><sub>neto,sal</sub>;</li><li>rechaza el resto, <i>Q</i><sub>L</sub>, a un sumidero de baja temperatura a <i>T</i><sub>L</sub>;</li><li>y se repite.</li></ol>
      <p>En un ciclo Δ<i>U</i> = 0, así que <i>W</i><sub>neto,sal</sub> = <i>Q</i><sub>H</sub> − <i>Q</i><sub>L</sub>. La <b>eficiencia térmica</b> es la fracción del calor que se convierte en trabajo:</p>
      <div class="eq">${tex(String.raw`\eta_\text{th} = \frac{W_\text{net,out}}{Q_H} = 1 - \frac{Q_L}{Q_H}`)}</div>
      <p><b>Ejemplo.</b> La planta de energía: η = ${M.ENG.W}/${M.ENG.QH} = ${f(100 * M.ENG_ETA, 0)}%, y rechaza <i>Q</i><sub>L</sub> = ${M.ENG.QH} − ${M.ENG.W} = ${M.ENG_QL} MW.</p>
      <p>¿Podría una máquina no rechazar nada? El <b>enunciado de Kelvin–Planck</b> de la segunda ley dice que no: <i>es imposible que un dispositivo que opera en un ciclo reciba calor de un solo depósito y produzca una cantidad neta de trabajo.</i> Toda máquina térmica debe rechazar calor a un sumidero de menor temperatura, así que ninguna máquina térmica tiene η = 100%.</p>
      <p>Es un hecho experimental: nadie ha construido jamás un dispositivo que lo viole, y cada intento, una <b>máquina de movimiento perpetuo de segunda especie</b>, resulta tener un sumidero oculto o un error oculto.</p>`,
    cam: { target: [ST.engine + 0.8, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'kp', look: {}, scene: 'engine',
    fig: "Máquinas posibles e imposibles",
  },
  {
    kicker: '5.2', title: "Refrigeradores, bombas de calor y el enunciado de Clausius", sub: "mover calor cuesta arriba requiere trabajo",
    body: `
      <p class="lede">El calor fluye de caliente a frío por sí solo. Para moverlo en sentido contrario se necesitan un dispositivo y trabajo. Un <b>refrigerador</b> extrae calor <i>Q</i><sub>L</sub> de un espacio frío usando trabajo <i>W</i><sub>neto,ent</sub>, y rechaza <i>Q</i><sub>H</sub> = <i>Q</i><sub>L</sub> + <i>W</i><sub>neto,ent</sub> al entorno más cálido. Una <b>bomba de calor</b> es la misma máquina con el otro objetivo: entregar <i>Q</i><sub>H</sub> para calentar una casa.</p>
      <p>Su desempeño se expresa con un <b>coeficiente de desempeño</b>, lo que quieres entre lo que pagas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{COP}_R &= \frac{Q_L}{W_\text{net,in}} \\ \text{COP}_{HP} &= \frac{Q_H}{W_\text{net,in}} = \text{COP}_R + 1\end{aligned}`)}</div>
      <p>A diferencia de una eficiencia, un COP puede ser, y por lo general es, mayor que 1.</p>
      <p><b>Ejemplo.</b> Un refrigerador extrae calor de su compartimento de alimentos a razón de ${M.FR.QL} W mientras consume ${M.FR.W} W de potencia eléctrica. COP<sub>R</sub> = ${M.FR.QL}/${M.FR.W} = ${f(M.COP_R, 1)}, y rechaza ${M.FR.QL} + ${M.FR.W} = ${M.FR_QH} W hacia la cocina. Si funcionara como bomba de calor, la misma máquina tendría COP<sub>HP</sub> = ${M.FR_QH}/${M.FR.W} = ${f(M.COP_HP, 1)}.</p>
      <p>El <b>enunciado de Clausius</b> de la segunda ley: <i>es imposible construir un dispositivo que opere en un ciclo y no produzca otro efecto que la transferencia de calor de un cuerpo de menor temperatura a uno de mayor temperatura.</i> Un refrigerador necesita su compresor. Los dos enunciados son equivalentes: un dispositivo que violara uno podría combinarse con una máquina o un refrigerador ordinarios para violar el otro.</p>`,
    cam: { target: [ST.fridge - 1.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'rflows', look: {}, scene: 'fridge',
    fig: "Un refrigerador",
  },
  {
    kicker: '5.3', title: "Procesos reversibles e irreversibles", sub: "el ideal que ningún proceso real alcanza",
    body: `
      <p class="lede">Un <b>proceso reversible</b> puede recorrerse al revés de modo que tanto el sistema como su entorno regresen exactamente a donde empezaron, sin dejar huella en ninguna parte. Todo proceso real es <b>irreversible</b>.</p>
      <p>Las causas de la irreversibilidad, llamadas <b>irreversibilidades</b>, están por todas partes:</p>
      <ul><li>la <b>fricción</b>, que convierte trabajo en energía interna;</li><li>la <b>transferencia de calor a través de una diferencia finita de temperatura</b>;</li><li>la <b>expansión sin restricción</b> de un gas hacia el vacío o hacia una presión menor;</li><li>la <b>mezcla</b> de sustancias distintas;</li><li>la resistencia eléctrica, la deformación inelástica y las reacciones químicas.</li></ul>
      <p>El bloque de la figura, de ${M.SLIDE.m} kg, que se desliza a ${M.SLIDE.V} m/s, se detiene en una distancia corta: sus ${f(M.SLIDE_KE, 0)} J de energía cinética pasan a ser energía interna del bloque y del piso, que se calientan un poco. La energía se conserva. Pero lo inverso, que el piso se enfríe y su energía devuelva al bloque su rapidez, nunca sucede. Para restaurar el bloque tendrías que aportar ${f(M.SLIDE_KE, 0)} J de trabajo desde fuera, y el piso seguiría caliente: el entorno queda cambiado.</p>
      <p>Los procesos reversibles son idealizaciones, a las que se aproximan los procesos muy lentos, sin fricción e impulsados por diferencias infinitesimales. Importan porque son lo mejor posible: una máquina reversible entrega el máximo trabajo y un compresor reversible necesita el mínimo. Un proceso <b>internamente reversible</b> no tiene irreversibilidades dentro del sistema; uno <b>totalmente reversible</b> tampoco las tiene en su entorno.</p>`,
    cam: { target: [ST.irrev - 1.2, 0, 0], az: 6, el: 12, dist: 31 }, lit: 'never', look: {}, scene: 'irrev',
    fig: "Un proceso que solo va en un sentido",
  },
  {
    kicker: '5.4', title: "El ciclo de Carnot", sub: "una máquina totalmente reversible",
    body: `
      <p class="lede">La mejor máquina posible recorre un ciclo de cuatro procesos reversibles, propuesto por Sadi Carnot en 1824. Imagínalo en un cilindro con pistón:</p>
      <ol><li><b>1→2, expansión isotérmica reversible a <i>T</i><sub>H</sub>.</b> El cilindro está sobre el depósito caliente; el gas se expande lentamente, manteniéndose a <i>T</i><sub>H</sub>, y absorbe <i>Q</i><sub>H</sub>.</li>
      <li><b>2→3, expansión adiabática reversible.</b> Sobre aislante, el gas sigue expandiéndose y se enfría de <i>T</i><sub>H</sub> a <i>T</i><sub>L</sub>.</li>
      <li><b>3→4, compresión isotérmica reversible a <i>T</i><sub>L</sub>.</b> Sobre el depósito frío, el gas se comprime y rechaza <i>Q</i><sub>L</sub>.</li>
      <li><b>4→1, compresión adiabática reversible.</b> De nuevo sobre aislante, la compresión lo calienta hasta <i>T</i><sub>H</sub>.</li></ol>
      <p><b>Ejemplo.</b> 1 kg de aire entre <i>T</i><sub>H</sub> = ${C.TH} K y <i>T</i><sub>L</sub> = ${C.TL} K, que se expande isotérmicamente de ${f(C.v1, 2)} a ${f(C.v2, 2)} m³/kg. Para un gas ideal a <i>T</i> constante, <i>q</i> = <i>RT</i> ln(<i>v</i><sub>2</sub>/<i>v</i><sub>1</sub>), y en las adiabáticas <i>Tv</i><sup><i>k</i>−1</sup> es constante, lo que hace que <i>v</i><sub>3</sub>/<i>v</i><sub>4</sub> = <i>v</i><sub>2</sub>/<i>v</i><sub>1</sub> = 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= (${M.AIR.R})(${C.TH})\ln 2 \\ &= ${f(M.QH_C, 2)}\ \text{kJ/kg} \\ q_L &= (${M.AIR.R})(${C.TL})\ln 2 \\ &= ${f(M.QL_C, 2)}\ \text{kJ/kg} \\ w &= q_H - q_L = ${f(M.W_C, 2)}\ \text{kJ/kg} \\ \eta &= ${f(M.W_C, 2)}/${f(M.QH_C, 2)} = ${f(100 * M.ETA_C, 1)}\%\end{aligned}`)}</div>
      <p>Eso es exactamente 1 − <i>T</i><sub>L</sub>/<i>T</i><sub>H</sub> = 1 − ${C.TL}/${C.TH}. Recorrido al revés, cada flecha se invierte y se convierte en el <b>refrigerador de Carnot</b>.</p>`,
    cam: { target: [ST.carnot - 1.0, -0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'cnow', look: {}, scene: 'carnot',
    fig: "El ciclo de Carnot",
  },
  {
    kicker: '5.5', title: "Los principios de Carnot", sub: "límites fijados por dos temperaturas",
    body: `
      <p class="lede">De la segunda ley se siguen dos <b>principios de Carnot</b>:</p>
      <ol><li>Una máquina irreversible siempre es menos eficiente que una reversible que opere entre los mismos dos depósitos.</li><li>Todas las máquinas reversibles entre los mismos dos depósitos tienen la misma eficiencia.</li></ol>
      <p>Así, la eficiencia de una máquina reversible depende solo de las temperaturas de los depósitos, lo que define la <b>escala de temperatura termodinámica (Kelvin)</b>: <i>Q</i><sub>H</sub>/<i>Q</i><sub>L</sub> = <i>T</i><sub>H</sub>/<i>T</i><sub>L</sub>. Con ella, los mejores desempeños posibles son</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_\text{th,rev} &= 1 - \frac{T_L}{T_H} \\ \text{COP}_\text{R,rev} &= \frac{1}{T_H/T_L - 1} \\ \text{COP}_\text{HP,rev} &= \frac{1}{1 - T_L/T_H}\end{aligned}`)}</div>
      <p>en kelvin, siempre. Subir <i>T</i><sub>H</sub> o bajar <i>T</i><sub>L</sub> eleva el límite, y por eso las plantas de energía buscan temperaturas de vapor más altas.</p>
      <p><b>Ejemplos.</b></p>
      <ul><li>Una máquina entre ${M.EX_ENG.TH} K y ${M.EX_ENG.TL} K: como máximo 1 − ${M.EX_ENG.TL}/${M.EX_ENG.TH} = ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%.</li>
      <li>Un refrigerador a ${M.EX_FR.TL} °C en una cocina a ${M.EX_FR.TH} °C: COP<sub>R</sub> ≤ 1/(${f(M.EX_FR.TH + K0, 2)}/${f(M.EX_FR.TL + K0, 2)} − 1) = ${f(M.COPR_MAX, 1)}.</li>
      <li>Una bomba de calor que mantiene una casa a ${M.EX_HP.TH} °C cuando afuera hay ${M.EX_HP.TL} °C: COP<sub>HP</sub> ≤ ${f(M.COPHP_MAX, 1)}.</li>
      <li>Un inventor afirma tener una máquina que toma ${M.CLAIM.QH} kJ de una fuente a ${M.CLAIM.TH} K, rechaza a ${M.CLAIM.TL} K y entrega ${M.CLAIM.W} kJ: η = ${f(100 * M.CLAIM_ETA, 0)}%, por encima del límite de ${f(100 * M.CLAIM_MAX, 0)}%. Imposible.</li></ul>
      <p>Las máquinas reales quedan muy por debajo de estos límites, pero los límites le dicen al ingeniero cuánto margen queda.</p>`,
    cam: { target: [ST.limits - 0.4, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'limNow', look: {}, scene: 'limits',
    fig: "La eficiencia de Carnot",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hot: { text: "Un depósito de energía térmica a alta temperatura: el horno o el reactor. Suministra calor sin que cambie su temperatura.", facts: () => [['Q_H', `${M.ENG.QH} MW`]] },
  cold: { text: "Un depósito de energía térmica a baja temperatura: un río, un lago, la atmósfera. Absorbe el calor rechazado.", facts: () => [['Q_L', `${M.ENG_QL} MW`]] },
  engine: { text: "La máquina opera en un ciclo, así que no almacena energía: en cada ciclo, calor de entrada = trabajo de salida + calor rechazado.", facts: () => [['η', `${f(100 * M.ENG_ETA, 0)}%`]] },
  flows: { text: "Los flujos de energía, como corrientes: de cada 100 unidades de calor que entran, 38 salen como trabajo y 62 se rechazan.", facts: () => [['Q_H', `${M.ENG.QH} MW`], ['W', `${M.ENG.W} MW`], ['Q_L', `${M.ENG_QL} MW`]] },
  kp: { text: "Una máquina que convierte todo el calor de un depósito en trabajo, sin rechazar nada. El enunciado de Kelvin–Planck dice que no puede existir.", facts: () => [["η declarada", '100%'], ['status', "viola la segunda ley"]] },
  kitchen: { text: "El entorno cálido. Las espirales del refrigerador, en la parte trasera, rechazan calor hacia él.", facts: () => [['Q_H', `${M.FR_QH} W`]] },
  inside: { text: "El compartimento frío de alimentos, del que se extrae calor.", facts: () => [['Q_L', `${M.FR.QL} W`]] },
  fridge: { text: "El refrigerador: un ciclo impulsado por el trabajo del compresor, que mueve calor de frío a caliente.", facts: () => [['COP_R', f(M.COP_R, 1)], ["COP como bomba de calor", f(M.COP_HP, 1)]] },
  rflows: { text: "Calor extraído más trabajo de entrada es igual al calor rechazado: Q_H = Q_L + W.", facts: () => [['Q_L', `${M.FR.QL} W`], ['W', `${M.FR.W} W`], ['Q_H', `${M.FR_QH} W`]] },
  clausius: { text: "Un dispositivo que mueve calor de frío a caliente sin trabajo de entrada. El enunciado de Clausius dice que no puede existir.", facts: () => [["W de entrada", '0'], ['status', "viola la segunda ley"]] },
  floor: { text: "La fricción entre el bloque y el piso convierte la energía cinética del bloque en energía interna, y calienta un poco a ambos.", facts: s => [["energía disipada hasta ahora", `${f(M.SLIDE_KE * (1 - (1 - Math.min(M.slideU(s.c) / 0.6, 1)) ** 2), 1)} J`]] },
  block: { text: `Un bloque de ${M.SLIDE.m} kg lanzado a ${M.SLIDE.V} m/s.`, facts: () => [["EC al inicio", `${f(M.SLIDE_KE, 0)} J`]] },
  never: { text: "El proceso inverso: el piso caliente se enfría y empuja al bloque de regreso. Conservaría la energía, pero nunca ocurre: la fricción es una irreversibilidad.", facts: () => [['observed', 'never']] },
  kebars: { text: "La energía cinética baja a cero; la energía interna sube en la misma cantidad.", facts: () => [['total', `${f(M.SLIDE_KE, 0)} J, conservados`]] },
  gas: { text: "Un kilogramo de aire, el fluido de trabajo. Su temperatura se mantiene fija en las isotermas y cambia en las adiabáticas.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['T', `${st.T.toFixed(0)} K`], ['v', `${f(st.v, 3)} m³/kg`], ['P', `${f(st.P, 0)} kPa`]]; } },
  cpiston: { text: "Un pistón sin fricción, que se mueve tan despacio que el gas pasa por estados de equilibrio.", facts: s => [['process', M.LEGS[M.legOf(s.c)].name]] },
  contact: { text: "El cilindro está sobre el depósito caliente en la expansión isotérmica, sobre aislante en las adiabáticas y sobre el depósito frío en la compresión isotérmica.", facts: s => [['now', ["depósito caliente", 'insulation', "depósito frío", 'insulation'][M.legOf(s.c)]]] },
  cycle: { text: "Dos isotermas (rojo a T_H, azul a T_L) y dos adiabáticas. El calor cruza solo en las isotermas, a una sola temperatura cada una: eso es lo que la hace reversible.", facts: () => [['q_H', `${f(M.QH_C, 2)} kJ/kg`], ['q_L', `${f(M.QL_C, 2)} kJ/kg`], ['η', `${f(100 * M.ETA_C, 1)}%`]] },
  cnow: { text: "El estado actual. El área encerrada por el lazo es el trabajo neto por ciclo.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['leg', M.LEGS[M.legOf(s.c)].name], ['T', `${st.T.toFixed(0)} K`], ['w_net', `${f(M.W_C, 2)} kJ/kg`]]; } },
  etaCurve: { text: "La eficiencia de Carnot para un sumidero a 300 K. Sube con rapidez al principio y luego cada vez más despacio hacia 1.", facts: () => [["a 600 K", '50%'], ["a 1500 K", `${f(100 * M.etaMax(1500), 0)}%`]] },
  example: { text: "Una máquina entre 800 K y 300 K: ninguna máquina, por perfecta que sea, puede convertir en trabajo más que esta fracción de su calor.", facts: () => [['η_max', `${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`]] },
  claim: { text: "Una máquina declarada por encima de la curva: más eficiente que una máquina reversible entre las mismas temperaturas, así que no puede existir.", facts: () => [['claimed', `${f(100 * M.CLAIM_ETA, 0)}%`], ['limit', `${f(100 * M.CLAIM_MAX, 0)}%`]] },
  limNow: { text: "Una temperatura de la fuente y lo mejor que puede hacer cualquier máquina con ella, rechazando calor a 300 K.", facts: s => [['T_H', `${M.limT(s.c).toFixed(0)} K`], ['η_max', `${f(100 * M.etaMax(M.limT(s.c)), 1)}%`]] },
};
