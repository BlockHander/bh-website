// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const t = x => g(x).replace('−', '-');   // inside tex
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { N1, N2, N3, ME, SM } = M;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Análisis de nodos y mallas", sub: "dos formas sistemáticas de resolver cualquier circuito",
    body: `
      <p class="lede">La reducción serie-paralelo se queda corta pronto. El análisis de voltajes de nodo y el de corrientes de malla siempre funcionan: cada uno convierte un circuito en un conjunto de ecuaciones lineales, una por incógnita, que se pueden resolver a mano o con una computadora.</p>
      <ul class="rules">
        <li>El <b>análisis de voltajes de nodo (nodal)</b> elige un nodo de referencia y obtiene el voltaje de todos los demás nodos, usando la LCK en cada uno.</li>
        <li>El <b>análisis de corrientes de malla</b> asigna a cada ventana de un circuito plano una corriente circulante y obtiene esas corrientes, usando la LVK en cada una.</li>
      </ul>
      <p>El circuito de la figura tiene un nodo desconocido (rojo, ${g(M.MEV)} V) y dos mallas (azul, ${g(M.MEI[0])} A y ${g(M.MEI[1])} A). Cualquiera de los dos conjuntos de incógnitas da todos los demás voltajes y corrientes del circuito con la ley de Ohm. El capítulo desarrolla cada método, sus casos especiales (una fuente colocada de forma incómoda entre dos incógnitas y las fuentes dependientes) y cómo elegir entre ellos.</p>
      <p>Los simuladores de circuitos como SPICE usan una forma de análisis nodal (análisis nodal modificado) para resolver circuitos con miles de nodos.</p>`,
    cam: cam('open', 16, { az: -8, el: 4 }), lit: 'opCircuitNode', look: {}, scene: 'open',
    fig: "Un nodo, o dos mallas",
  },
  {
    kicker: '3.1', title: "El método de voltajes de nodo", sub: "LCK en todos los nodos menos uno",
    body: `
      <p class="lede">La receta:</p>
      <ol class="rules">
        <li>Elige un <b>nodo de referencia</b> (tierra, 0 V), normalmente el que tiene más ramas.</li>
        <li>Nombra el voltaje de cada uno de los demás nodos respecto a él: <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>, ….</li>
        <li>En cada uno de esos nodos escribe la LCK, expresando la corriente de cada resistor con voltajes de nodo: del nodo <i>j</i> al nodo <i>k</i> a través de <i>R</i> fluye (<i>v<sub>j</sub></i> − <i>v<sub>k</sub></i>)/<i>R</i>.</li>
        <li>Resuelve las ecuaciones.</li>
      </ol>
      <p>En la figura, las corrientes que salen de cada nodo por sus resistores son iguales a la corriente de la fuente que entra en él:</p>
      <div class="eq">${tex(String.raw`\text{node 1: } \frac{v_1}{${N1.R1}} + \frac{v_1 - v_2}{${N1.R2}} = ${N1.Ia} \qquad \text{node 2: } \frac{v_2 - v_1}{${N1.R2}} + \frac{v_2}{${N1.R3}} = ${N1.Ib}`)}</div>
      <p>Ya agrupadas, las ecuaciones tienen un patrón que conviene conocer: en la diagonal, la suma de las conductancias en cada nodo; fuera de ella, menos la conductancia que une dos nodos; a la derecha, la corriente de fuente que entra en cada nodo.</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} \tfrac{1}{${N1.R1}} + \tfrac{1}{${N1.R2}} & -\tfrac{1}{${N1.R2}} \\ -\tfrac{1}{${N1.R2}} & \tfrac{1}{${N1.R2}} + \tfrac{1}{${N1.R3}} \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} ${N1.Ia} \\ ${N1.Ib} \end{bmatrix}`)}</div>
      <p>Al resolver se obtiene <i>v</i><sub>1</sub> = <b>${g(M.N1V[0])} V</b> y <i>v</i><sub>2</sub> = <b>${g(M.N1V[1])} V</b>. Comprobación en el nodo 1: ${g(M.N1V[0])}/${N1.R1} + (${g(M.N1V[0])} − ${g(M.N1V[1])})/${N1.R2} = ${g(M.N1V[0] / N1.R1)} − ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} = ${N1.Ia} A. La corriente en el resistor de ${N1.R2} Ω es de ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A, y va del nodo 2 al nodo 1.</p>`,
    cam: cam('nodal', 16, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodal',
    fig: "Dos nodos desconocidos",
  },
  {
    kicker: '3.2', title: "Fuentes de voltaje y supernodos", sub: "cuando una fuente une dos nodos desconocidos",
    body: `
      <p class="lede">Una fuente de voltaje conectada al nodo de referencia simplemente fija el voltaje de ese nodo y elimina una incógnita. Una fuente de voltaje <b>entre dos nodos que no son de referencia</b> es más difícil: la corriente que pasa por ella no se puede escribir con la ley de Ohm, así que la LCK en cualquiera de los dos nodos por separado tiene una incógnita de más.</p>
      <p>La solución es un <b>supernodo</b>: dibuja una frontera alrededor de ambos nodos y de la fuente, y escribe la LCK para toda la región (la corriente de la fuente se queda dentro). Entonces la fuente da la segunda ecuación:</p>
      <div class="eq">${tex(String.raw`\text{supernode: } \frac{v_1}{${N2.R1}} + \frac{v_2}{${N2.R2}} = ${N2.I} \qquad \text{source: } v_2 - v_1 = ${N2.Vs}`)}</div>
      <p>Al sustituir <i>v</i><sub>2</sub> = <i>v</i><sub>1</sub> + ${N2.Vs}:</p>
      <div class="eq">${tex(String.raw`\frac{v_1}{${N2.R1}} + \frac{v_1 + ${N2.Vs}}{${N2.R2}} = ${N2.I} \;\Rightarrow\; v_1 = ${g(M.N2V[0])}\ \text{V},\quad v_2 = ${g(M.N2V[1])}\ \text{V}`)}</div>
      <p>Ahora la corriente de la fuente es fácil: ${g(M.N2V[1])}/${N2.R2} = ${g(-M.N2IS)} A sale de su terminal + a través de ${N2.R2} Ω, así que entrega ${g(N2.Vs * -M.N2IS)} W. De la fuente de ${N2.I} A, los ${N2.I} A se reparten: ${g(M.N2V[0] / N2.R1)} A al resistor de ${N2.R1} Ω y ${g(-M.N2IS)} A siguen por la fuente de voltaje.</p>`,
    cam: cam('supernode', 16, { az: -6 }), lit: 'snBoundary', look: {}, scene: 'supernode',
    fig: "Un supernodo",
  },
  {
    kicker: '3.3', title: "Fuentes dependientes", sub: "una ecuación más: la variable de control",
    body: `
      <p class="lede">Una fuente dependiente se escribe en las ecuaciones de nodo igual que una independiente, usando su símbolo (aquí ${N3.beta}<i>i<sub>x</sub></i>). Después, una ecuación adicional expresa la variable de control en voltajes de nodo.</p>
      <p>En la figura, una fuente de corriente controlada por corriente inyecta ${N3.beta}<i>i<sub>x</sub></i> en el nodo 2, donde <i>i<sub>x</sub></i> es la corriente en el primer resistor de ${N3.R1} Ω:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{node 1: }&\ \frac{v_1 - ${N3.Vs}}{${N3.R1}} + \frac{v_1 - v_2}{${N3.R2}} = 0 \\ \text{node 2: }&\ \frac{v_2 - v_1}{${N3.R2}} + \frac{v_2}{${N3.R3}} = ${N3.beta}i_x \\ \text{control: }&\ i_x = \frac{${N3.Vs} - v_1}{${N3.R1}} \end{aligned}`)}</div>
      <p>Al sustituir la ecuación de control y resolver: <i>v</i><sub>1</sub> = <b>${g(M.N3V[0])} V</b>, <i>v</i><sub>2</sub> = <b>${g(M.N3V[1])} V</b>, <i>i<sub>x</sub></i> = ${g(M.N3IX)} A, así que la fuente dependiente entrega ${g(N3.beta * M.N3IX)} A.</p>
      <p>Comprobación en el nodo 2: ${g((M.N3V[1] - M.N3V[0]) / N3.R2)} + ${g(M.N3V[1] / N3.R3)} = ${g(N3.beta * M.N3IX)}. Con fuentes dependientes cambia algo: la matriz de coeficientes ya no es simétrica y el patrón ordenado de la «suma de conductancias» de 3.1 ya no se cumple.</p>`,
    cam: cam('dependent', 16, { az: 6 }), lit: 'dpSource', look: {}, scene: 'dependent',
    fig: "Una fuente dependiente en un análisis nodal",
  },
  {
    kicker: '3.4', title: "El método de corrientes de malla", sub: "LVK en cada ventana",
    body: `
      <p class="lede">Una <b>malla</b> es un lazo que no tiene otro lazo dentro: una ventana de un dibujo plano. Dale a cada malla una corriente que circule por ella (por costumbre, en sentido horario). Una rama compartida por dos mallas lleva la diferencia de sus corrientes.</p>
      <ol class="rules">
        <li>Asigna corrientes de malla <i>i</i><sub>1</sub>, <i>i</i><sub>2</sub>, ….</li>
        <li>Escribe la LVK en cada malla, con el voltaje de cada resistor como <i>R</i> por la corriente neta que pasa por él.</li>
        <li>Resuelve.</li>
      </ol>
      <p>En sentido horario por la malla 1, la fuente de ${ME.V1} V es una elevación; por la malla 2, la fuente de ${ME.V2} V se entra por − y se sale por +, también una elevación:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{mesh 1: }&\ ${ME.R1}i_1 + ${ME.R2}(i_1 - i_2) = ${ME.V1} \\ \text{mesh 2: }&\ ${ME.R2}(i_2 - i_1) + ${ME.R3}i_2 = ${ME.V2} \end{aligned}`)}</div>
      <p>Es el reflejo del patrón nodal: en la diagonal, la resistencia total de cada malla (${ME.R1 + ME.R2} y ${ME.R2 + ME.R3} Ω); fuera de ella, menos la resistencia compartida (${ME.R2} Ω). Al resolver se obtiene <i>i</i><sub>1</sub> = <b>${g(M.MEI[0])} A</b>, <i>i</i><sub>2</sub> = <b>${g(M.MEI[1])} A</b>.</p>
      <p>El resistor compartido de ${ME.R2} Ω lleva <i>i</i><sub>1</sub> − <i>i</i><sub>2</sub> = ${g(M.MER2)} A hacia abajo, así que el nodo que está encima queda a ${ME.R2} × ${g(M.MER2)} = ${g(M.MEV)} V. En la figura, el flujo interior de carga se mueve al doble de rapidez que el exterior: ${g(M.MEI[0])} A contra ${g(M.MEI[1])} A.</p>
      <p>El análisis de mallas requiere un circuito plano, uno que se pueda dibujar sin que se crucen cables; el análisis nodal funciona con cualquier circuito.</p>`,
    cam: cam('mesh', 16, { az: -6 }), lit: 'meCircuitLoops', look: {}, scene: 'mesh',
    fig: "Dos corrientes de malla",
  },
  {
    kicker: '3.5', title: "Fuentes de corriente y supermallas", sub: "cuando una fuente queda entre dos mallas",
    body: `
      <p class="lede">Una fuente de corriente en el borde exterior de una malla fija la corriente de esa malla. Una fuente de corriente <b>compartida por dos mallas</b> tiene un voltaje desconocido entre sus terminales, así que la LVK en cualquiera de las dos mallas tiene una incógnita de más.</p>
      <p>El equivalente del supernodo es la <b>supermalla</b>: recorre ambas mallas juntas, sin pasar por la rama compartida, y deja que la fuente dé la otra ecuación.</p>
      <div class="eq">${tex(String.raw`\text{supermesh: } ${SM.R1}i_1 + ${SM.R2}i_2 + ${SM.R3}i_2 = ${SM.V} \qquad \text{source: } i_2 - i_1 = ${SM.Is}`)}</div>
      <p>La fuente apunta hacia arriba, en el sentido de <i>i</i><sub>2</sub> y contra <i>i</i><sub>1</sub>, de ahí <i>i</i><sub>2</sub> − <i>i</i><sub>1</sub>. Al sustituir <i>i</i><sub>2</sub> = <i>i</i><sub>1</sub> + ${SM.Is}:</p>
      <div class="eq">${tex(String.raw`${SM.R1}i_1 + ${SM.R2 + SM.R3}(i_1 + ${SM.Is}) = ${SM.V} \;\Rightarrow\; i_1 = ${g(M.SMI[0])}\ \text{A},\quad i_2 = ${g(M.SMI[1])}\ \text{A}`)}</div>
      <p>Entonces los voltajes de los nodos superiores son ${g(SM.V)} − ${SM.R1}(${g(M.SMI[0])}) = ${g(M.SMV[0])} V y ${SM.R3}(${g(M.SMI[1])}) = ${g(M.SMV[1])} V, y el voltaje de la propia fuente de corriente es ${g(M.SMV[0])} V.</p>`,
    cam: cam('supermesh', 16, { az: 6 }), lit: 'smBoundary', look: {}, scene: 'supermesh',
    fig: "Una supermalla",
  },
  {
    kicker: '3.6', title: "Cómo elegir un método", sub: "cuenta primero las ecuaciones",
    body: `
      <p class="lede">Los dos métodos siempre dan la misma respuesta. Elige el que tenga menos ecuaciones.</p>
      <ul class="rules">
        <li><b>Nodal:</b> una ecuación por cada nodo que no es de referencia, menos una por cada fuente de voltaje (cada una fija un nodo o une dos).</li>
        <li><b>Mallas:</b> una ecuación por malla, menos una por cada fuente de corriente.</li>
      </ul>
      <p>El circuito de 3.4 tiene dos mallas, pero solo un nodo desconocido: con el cable inferior como tierra, la fuente de ${ME.V1} V fija el nodo izquierdo en ${ME.V1} V y la fuente de ${ME.V2} V (con + abajo) fija el derecho en ${g(M.MEV3)} V. Por eso el análisis nodal necesita una sola ecuación, para el nodo central <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{v - ${ME.V1}}{${ME.R1}} + \frac{v}{${ME.R2}} + \frac{v - (${t(M.MEV3)})}{${ME.R3}} = 0 \;\Rightarrow\; v = ${g(M.MEV)}\ \text{V}`)}</div>
      <p>Coincide con el resultado por mallas: ${ME.R2} Ω × (${g(M.MEI[0])} − ${g(M.MEI[1])}) A = ${g(M.MEV)} V. Reglas prácticas: los circuitos con muchas fuentes de voltaje o muchas ramas en paralelo favorecen el método nodal; los circuitos con muchas fuentes de corriente en trayectorias en serie, o con muchos elementos en serie, favorecen el de mallas. Cuando una pregunta pide un voltaje de nodo, el método nodal llega directo; cuando pide la corriente de una rama, a menudo lo hace el de mallas.</p>`,
    cam: cam('choose', 21, { az: -4 }), lit: 'chNodalNode', look: {}, scene: 'choose',
    fig: "El mismo circuito, de las dos formas",
  },
];

export const PLATES = {
  opCircuit: { text: "Una fuente de 8 V y una de 2 V, tres resistores, dos ventanas.", facts: () => [['node', `${g(M.MEV)} V`], ["i₁, i₂", `${g(M.MEI[0])}, ${g(M.MEI[1])} A`]] },
  opCircuitLoops: { text: "Las corrientes de malla circulan por cada ventana.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
  opCircuitNode: { text: "El único nodo cuyo voltaje no está fijado por una fuente.", facts: () => [['v', `${g(M.MEV)} V`]] },
  ndCircuit: { text: "Dos fuentes de corriente alimentan dos nodos unidos a través de 4 Ω.", facts: () => [['sources', `${N1.Ia} A, ${N1.Ib} A`]] },
  ndNodes: { text: "Los dos voltajes de nodo desconocidos, cada uno medido desde tierra.", facts: () => [['v₁', `${g(M.N1V[0])} V`], ['v₂', `${g(M.N1V[1])} V`], ["corriente 2 → 1", `${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A`]] },
  ndGround: { text: "El nodo de referencia. Todos los voltajes de nodo se miden desde él.", facts: () => [['v', "0 V"]] },
  snCircuit: { text: "Una fuente de 8 V entre dos nodos que no son de referencia.", facts: () => [["v₂ − v₁", `${N2.Vs} V`]] },
  snBoundary: { text: "El supernodo: la LCK para la región interior, donde la corriente propia de la fuente se cancela.", facts: () => [['leaving', `${g(M.N2V[0] / N2.R1)} + ${g(M.N2V[1] / N2.R2)} A`], ['entering', `${N2.I} A`]] },
  dpCircuit: { text: "Una fuente de 16 V, tres resistores y una fuente de corriente controlada por corriente.", facts: () => [['v₁', `${g(M.N3V[0])} V`], ['v₂', `${g(M.N3V[1])} V`]] },
  dpSource: { text: `Una FCCC: ${N3.beta} veces la corriente i_x.`, facts: () => [['β', `${N3.beta}`], ['delivers', `${g(N3.beta * M.N3IX)} A`]] },
  dpIx: { text: "La corriente de control, expresada en voltajes de nodo.", facts: () => [['i_x', `${g(M.N3IX)} A`]] },
  meCircuit: { text: "El circuito de dos mallas.", facts: () => [["Corriente de R₂", `${g(M.MER2)} A hacia abajo`]] },
  meCircuitLoops: { text: "Corrientes de malla en sentido horario. El resistor compartido de 4 Ω lleva su diferencia.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`], ["i₁ − i₂", `${g(M.MER2)} A`]] },
  smCircuit: { text: "Una fuente de 2 A en la rama que comparten las dos mallas.", facts: () => [["i₂ − i₁", `${SM.Is} A`]] },
  smLoops: { text: "Las corrientes de malla.", facts: () => [['i₁', `${g(M.SMI[0])} A`], ['i₂', `${g(M.SMI[1])} A`]] },
  smBoundary: { text: "La supermalla: la LVK por el exterior, sin pasar por la fuente de corriente.", facts: () => [['drops', `${g(SM.R1 * M.SMI[0])} + ${g((SM.R2 + SM.R3) * M.SMI[1])} V`], ['source', `${SM.V} V`]] },
  chNodal: { text: "Vista nodal: los nodos exteriores quedan fijados por las fuentes.", facts: () => [['equations', `${M.COUNT.nodal}`]] },
  chNodalNode: { text: "La única incógnita.", facts: () => [['v', `${g(M.MEV)} V`]] },
  chMesh: { text: "Vista de mallas: dos ventanas.", facts: () => [['equations', `${M.COUNT.mesh}`]] },
  chMeshLoops: { text: "Dos corrientes de malla, dos ecuaciones.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
};
