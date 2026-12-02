// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const L = M.LAD;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Leyes de Kirchhoff", sub: "corrientes en un nodo, voltajes en un lazo",
    body: `
      <p class="lede">La ley de Ohm describe un solo elemento. Dos leyes de 1845, debidas a Gustav Kirchhoff, describen cómo se conectan los elementos: la carga no se acumula en una unión, y no se gana energía al recorrer una trayectoria cerrada.</p>
      <p>La figura es el circuito al que vuelve este capítulo una y otra vez, una <b>escalera</b>: una fuente de ${L.V} V, luego ${L.R1} Ω en serie, después ${L.R2} Ω hacia tierra, ${L.R3} Ω en el travesaño y ${L.R4} Ω hacia abajo. Sus voltajes de nodo, en azul, son ${g(M.V1)}, ${g(M.V2)} y ${g(M.V3)} V. El resto del capítulo muestra cómo hallarlos.</p>
      <ul class="rules">
        <li><b>nodos, ramas y lazos</b>: el vocabulario;</li>
        <li>la <b>ley de corriente de Kirchhoff</b> (LCK) y la <b>ley de voltaje</b> (LVK);</li>
        <li>resistores en <b>serie</b> y en <b>paralelo</b>, y los <b>divisores de voltaje</b> y <b>de corriente</b>;</li>
        <li>reducir una red a una sola <b>resistencia equivalente</b>, y la transformación <b>Δ–Y</b> para redes que no son ni serie ni paralelo.</li>
      </ul>`,
    cam: cam('open', 15, { az: -8, el: 4 }), lit: 'opLadder', look: {}, scene: 'open',
    fig: "El circuito en escalera",
  },
  {
    kicker: '2.1', title: "Nodos, ramas y lazos", sub: "las palabras para decir cómo está unido un circuito",
    body: `
      <p class="lede">Una <b>rama</b> es un solo elemento de dos terminales. Un <b>nodo</b> es un punto donde se conectan ramas; todo lo unido por cable ideal es un solo nodo, por largo que sea el cable. Un <b>lazo</b> es cualquier trayectoria cerrada que no pasa dos veces por un mismo nodo.</p>
      <p>La escalera tiene <i>b</i> = ${M.COUNT.b} ramas (la fuente y cuatro resistores) y <i>n</i> = ${M.COUNT.n} nodos: 1, 2, 3 y el cable inferior, que es todo un solo nodo. El nodo inferior se elige como <b>tierra</b>, la referencia de 0 V.</p>
      <p>No todo lazo da información nueva. El número de lazos <b>independientes</b> es</p>
      <div class="eq">${tex(String.raw`l = b - n + 1 = ${M.COUNT.b} - ${M.COUNT.n} + 1 = ${M.LOOPS}`)}</div>
      <p>En un circuito plano (uno dibujado sin cables que se crucen), los lazos independientes pueden tomarse como las <b>mallas</b>, las ventanas vacías del dibujo: aquí los dos lazos azules. El lazo exterior que rodea toda la escalera es un tercer lazo, pero es la suma de las dos mallas.</p>
      <p>Así, la escalera tiene ${M.COUNT.n - 1} ecuaciones de nodo independientes (una por nodo, excepto el de referencia) y ${M.LOOPS} ecuaciones de lazo independientes: ${M.COUNT.b} en total, una por cada una de las ${M.COUNT.b} corrientes de rama desconocidas.</p>`,
    cam: cam('nodes', 15, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodes',
    fig: "Sus nodos, ramas y mallas",
  },
  {
    kicker: '2.2', title: "La ley de corriente de Kirchhoff", sub: "lo que entra a un nodo, sale",
    body: `
      <p class="lede"><b>LCK:</b> la suma algebraica de las corrientes que salen de cualquier nodo es cero. Dicho de otro modo, la corriente que entra es igual a la que sale.</p>
      <div class="eq">${tex(String.raw`\sum_{k} i_k = 0`)}</div>
      <p>Se cumple porque la carga se conserva y un nodo no puede almacenarla. Contando como positivas las corrientes que salen y como negativas las que entran, en el nodo 2 de la escalera:</p>
      <div class="eq">${tex(String.raw`-${g(M.I1)} + ${g(M.I2)} + ${g(M.I3)} = 0`)}</div>
      <p>Los ${g(M.I1)} A que llegan por ${L.R1} Ω se reparten: ${g(M.I2)} A hacia abajo por ${L.R2} Ω y ${g(M.I3)} A que siguen por ${L.R3} Ω. En la figura, el flujo interior de carga pasa por ${L.R2} Ω y el exterior por ${L.R3} y ${L.R4} Ω; ambos comparten la fuente y ${L.R1} Ω.</p>
      <p>La LCK también se cumple en cualquier superficie cerrada trazada alrededor de una parte de un circuito (un <b>supernodo</b>): lo que cruza la frontera suma cero. Alrededor de los nodos 2 y 3 juntos, entran ${g(M.I1)} A y salen ${g(M.I2)} + ${g(M.I3)} A por ${L.R2} y ${L.R4} Ω.</p>
      <p>Dos consecuencias: los elementos en <b>serie</b> (uno tras otro, sin nada más en el nodo entre ellos) llevan la misma corriente; y una fuente de corriente no puede ponerse en serie con un circuito abierto.</p>`,
    cam: cam('kcl', 15, { az: -6 }), lit: 'kclNode', look: {}, scene: 'kcl',
    fig: "Corrientes que se juntan en el nodo 2",
  },
  {
    kicker: '2.3', title: "La ley de voltaje de Kirchhoff", sub: "en cualquier lazo, los voltajes suman cero",
    body: `
      <p class="lede"><b>LVK:</b> la suma algebraica de los voltajes alrededor de cualquier lazo cerrado es cero.</p>
      <div class="eq">${tex(String.raw`\sum_{k} v_k = 0`)}</div>
      <p>Se cumple porque un voltaje es una diferencia de potencial: si recorres un lazo terminas donde empezaste, al mismo potencial. La gráfica sigue el potencial mientras el caminante azul recorre el lazo exterior en sentido horario: sube ${L.V} V por la fuente y luego baja por cada resistor.</p>
      <div class="eq">${tex(String.raw`-${L.V} + ${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} = 0`)}</div>
      <p>La caída de cada resistor es <i>iR</i>: ${g(M.I1)} A × ${L.R1} Ω = ${g(M.V1 - M.V2)} V, ${g(M.I3)} A × ${L.R3} Ω = ${g(M.V2 - M.V3)} V y ${g(M.I3)} A × ${L.R4} Ω = ${g(M.V3)} V. Los cables ideales no añaden nada: la gráfica es plana a lo largo de ellos.</p>
      <p>Una regla de signos mantiene la suma correcta: al recorrer el lazo, suma un voltaje cuando entras por su terminal − y sales por su +  (una elevación), y réstalo cuando entras primero por + (una caída). Recorrer el lazo en cualquier sentido da la misma ecuación, con el signo cambiado.</p>
      <p>Dos consecuencias: los elementos en <b>paralelo</b> (conectados entre los mismos dos nodos) tienen el mismo voltaje; y una fuente de voltaje no puede ponerse en un cortocircuito.</p>`,
    cam: cam('kvl', 24, { az: 6, dx: -0.2 }), lit: 'kvlCurve', look: {}, scene: 'kvl',
    fig: "Un recorrido por el lazo exterior",
  },
  {
    kicker: '2.4', title: "Resistores en serie y el divisor de voltaje", sub: "una corriente, voltaje compartido",
    body: `
      <p class="lede">Los resistores en serie llevan una misma corriente <i>i</i>, así que la LVK da <i>v</i> = <i>iR</i><sub>1</sub> + <i>iR</i><sub>2</sub> + ⋯: actúan como un solo resistor de</p>
      <div class="eq">${tex(String.raw`R_{\text{eq}} = R_1 + R_2 + \cdots + R_N`)}</div>
      <p>El voltaje de la fuente se reparte en proporción a la resistencia. En <i>R</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{R_2}{R_1 + R_2}\,v_s`)}</div>
      <p>Este es el <b>divisor de voltaje</b>, uno de los resultados más usados en electrónica. Con <i>v<sub>s</sub></i> = ${M.DIV.V} V, <i>R</i><sub>1</sub> = ${M.DIV.R1} kΩ y <i>R</i><sub>2</sub> = ${M.DIV.R2} kΩ:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{${M.DIV.R2}}{${M.DIV.R1} + ${M.DIV.R2}}(${M.DIV.V}) = ${g(M.VOUT)}\ \text{V}`)}</div>
      <p>En la figura, <i>R</i><sub>2</sub> varía de ${g(0.25)} a 10 kΩ. <i>v</i><sub>sal</sub> es la mitad de la fuente cuando <i>R</i><sub>2</sub> = <i>R</i><sub>1</sub>, y se acerca a toda ella conforme <i>R</i><sub>2</sub> crece. Un potenciómetro (un resistor con un contacto deslizante) es un divisor cuya razón se ajusta a mano.</p>
      <p>La fórmula supone que nada toma corriente de la salida. Una carga en <i>R</i><sub>2</sub> queda en paralelo con él y reduce <i>v</i><sub>sal</sub>; el capítulo 4 muestra cómo tomarlo en cuenta.</p>`,
    cam: cam('divider', 23, { az: -6 }), lit: 'dvCurve', look: {}, scene: 'divider',
    fig: "Un divisor y su salida",
  },
  {
    kicker: '2.5', title: "Resistores en paralelo y el divisor de corriente", sub: "un voltaje, corriente compartida",
    body: `
      <p class="lede">Los resistores en paralelo comparten un mismo voltaje <i>v</i>, así que la LCK da <i>i</i> = <i>v</i>/<i>R</i><sub>1</sub> + <i>v</i>/<i>R</i><sub>2</sub> + ⋯. Las conductancias se suman:</p>
      <div class="eq">${tex(String.raw`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_1 \parallel R_2 = \frac{R_1R_2}{R_1 + R_2}`)}</div>
      <p>El equivalente siempre es menor que el menor resistor del grupo. La corriente que llega se reparte en proporción a la <b>conductancia</b>, así que el resistor menor toma la mayor parte. Para dos resistores:</p>
      <div class="eq">${tex(String.raw`i_1 = \frac{R_2}{R_1 + R_2}\,i \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i`)}</div>
      <p>Observa el cruce: <i>i</i><sub>1</sub> lleva <i>R</i><sub>2</sub> en el numerador. En la figura, ${M.CDIV.I} A entran en ${M.CDIV.Ra} Ω ∥ ${M.CDIV.Rb} Ω = ${g(M.CDIV_REQ)} Ω, así que el voltaje es ${g(M.CDIV_V)} V y</p>
      <div class="eq">${tex(String.raw`i_{${M.CDIV.Ra}\Omega} = \frac{${M.CDIV.Rb}}{${M.CDIV.Ra} + ${M.CDIV.Rb}}(${M.CDIV.I}) = ${g(M.IA)}\ \text{A} \qquad i_{${M.CDIV.Rb}\Omega} = ${g(M.IB)}\ \text{A}`)}</div>
      <p>El doble de conductancia, el doble de corriente: el flujo rojo de carga se mueve al doble de rapidez que el azul.</p>`,
    cam: cam('cdivider', 15, { az: 6 }), lit: 'cdA', look: {}, scene: 'cdivider',
    fig: "Un divisor de corriente",
  },
  {
    kicker: '2.6', title: "Resistencia equivalente", sub: "reducción de una red serie-paralelo",
    body: `
      <p class="lede">Una red formada solo por combinaciones en serie y en paralelo puede reducirse, paso a paso, a un solo resistor. Trabaja desde el extremo más alejado de la fuente.</p>
      <ol class="rules">
        <li><i>R</i><sub>3</sub> y <i>R</i><sub>4</sub> llevan la misma corriente: serie, ${L.R3} + ${L.R4} = ${M.R34} Ω.</li>
        <li>Esos ${M.R34} Ω y <i>R</i><sub>2</sub> comparten el nodo 2 y la tierra: paralelo, ${L.R2} ∥ ${M.R34} = ${g(M.R234)} Ω.</li>
        <li>Ese resultado y <i>R</i><sub>1</sub>: serie, ${L.R1} + ${g(M.R234)} = <b>${g(M.REQ)} Ω</b>.</li>
      </ol>
      <p>La fuente ve ${g(M.REQ)} Ω, así que suministra ${L.V}/${g(M.REQ)} = ${g(M.I1)} A. Ahora vuelve a expandir usando los divisores:</p>
      <ul class="rules">
        <li>el nodo 2 está a ${g(M.I1)} × ${g(M.R234)} = ${g(M.V2)} V (o con el divisor, ${L.V} × ${g(M.R234)}/${g(M.REQ)});</li>
        <li>el divisor de corriente reparte ${g(M.I1)} A en ${g(M.I2)} A por ${L.R2} Ω y ${g(M.I3)} A por ${L.R3} y ${L.R4} Ω;</li>
        <li>el nodo 3 está a ${g(M.I3)} × ${L.R4} = ${g(M.V3)} V.</li>
      </ul>
      <p>Estos son los números que la LCK y la LVK comprobaron en las páginas anteriores. Cuando una red no se puede reducir así (un puente, por ejemplo), usa la transformación Δ–Y de la página siguiente, o los métodos sistemáticos del capítulo 3.</p>`,
    cam: cam('reduce', 26, { az: -4 }), lit: 'rdEq', look: {}, scene: 'reduce',
    fig: "La escalera, reducida en tres pasos",
  },
  {
    kicker: '2.7', title: "Transformaciones delta–estrella", sub: "cuando los resistores no están ni en serie ni en paralelo",
    body: `
      <p class="lede">Tres resistores unidos en triángulo (una <b>Δ</b>, o pi) entre los nodos a, b y c pueden sustituirse por tres unidos en un punto central (una <b>Y</b>, o te) sin cambiar nada de lo que se ve desde esos nodos.</p>
      <p>Nombra cada resistor de la Δ por el nodo que tiene enfrente: <i>R<sub>a</sub></i> está entre b y c. Entonces cada brazo de la Y es el producto de los dos resistores de la Δ que están junto a su nodo, entre la suma de los tres:</p>
      <div class="eq">${tex(String.raw`R_1 = \frac{R_bR_c}{R_a + R_b + R_c} \quad R_2 = \frac{R_cR_a}{R_a + R_b + R_c} \quad R_3 = \frac{R_aR_b}{R_a + R_b + R_c}`)}</div>
      <p>Para la Δ de ${M.DELTA.Ra}, ${M.DELTA.Rb} y ${M.DELTA.Rc} Ω (suma ${M.DELTA.Ra + M.DELTA.Rb + M.DELTA.Rc} Ω): <i>R</i><sub>1</sub> = ${g(M.Y.R1)}, <i>R</i><sub>2</sub> = ${g(M.Y.R2)}, <i>R</i><sub>3</sub> = ${g(M.Y.R3)} Ω.</p>
      <p>Compruébalo desde a y b. En la Δ, <i>R<sub>c</sub></i> está en paralelo con <i>R<sub>a</sub></i> + <i>R<sub>b</sub></i>: ${M.DELTA.Rc} ∥ ${M.DELTA.Ra + M.DELTA.Rb} = ${g(M.RAB_DELTA)} Ω. En la Y, <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = ${g(M.RAB_Y)} Ω. Es lo mismo.</p>
      <p>La inversa, de Y a Δ, divide en lugar de multiplicar: cada resistor de la Δ es la suma de los productos por pares de los brazos de la Y, entre el brazo de la Y opuesto, ${tex.inline(String.raw`R_a = (R_1R_2 + R_2R_3 + R_3R_1)/R_1`)}. Una red equilibrada es lo más sencillo: una Δ de tres resistores iguales <i>R</i> es una Y de <i>R</i>/3 (${M.EQUAL.R} Ω se convierte en ${M.EQUAL.Y} Ω).</p>
      <p>La transformación permite resolver circuitos puente, como el puente de Wheatstone que se usa para medir una resistencia desconocida: sustituye una Δ por una Y y la red pasa a ser serie-paralelo.</p>`,
    cam: cam('deltay', 23, { az: 5 }), lit: 'dyY', look: {}, scene: 'deltay',
    fig: "Una Δ y su Y equivalente",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opLadder: { text: "Una fuente y cuatro resistores. Azul: el voltaje de cada nodo sobre tierra.", facts: () => [["nodo 1", `${g(M.V1)} V`], ["nodo 2", `${g(M.V2)} V`], ["nodo 3", `${g(M.V3)} V`]] },
  ndBranches: { text: "Cada elemento es una rama: la fuente y los cuatro resistores.", facts: () => [["ramas b", `${M.COUNT.b}`]] },
  ndNodes: { text: "Los puntos rojos marcan los nodos. Los dos de abajo están en un mismo cable, así que son un solo nodo: tierra.", facts: () => [["nodos n", `${M.COUNT.n}`], ["ecuaciones de LCK", `${M.COUNT.n - 1}`]] },
  ndLoops: { text: "Las dos mallas. Sus ecuaciones de LVK son independientes; la de cualquier otro lazo es su suma.", facts: () => [["b − n + 1", `${M.LOOPS}`]] },
  kclLadder: { text: "Dos flujos de carga: el interior por R₂, el exterior por R₃ y R₄.", facts: () => [["por R₁", `${g(M.I1)} A`]] },
  kclNode: { text: "Nodo 2. Lo que llega por R₁ sale por R₂ y R₃.", facts: () => [['in', `${g(M.I1)} A`], ['out', `${g(M.I2)} + ${g(M.I3)} A`], ["suma de lo que sale", '0']] },
  kclArrows: { text: "Direcciones de referencia de las tres corrientes en el nodo 2.", facts: () => [['i₁', `${g(M.I1)} A`], ['i₂', `${g(M.I2)} A`], ['i₃', `${g(M.I3)} A`]] },
  kvlLadder: { text: "El lazo exterior: por la fuente, R₁, R₃ y R₄.", facts: () => [['drops', `${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} V`], ['source', `${L.V} V`]] },
  kvlWalker: { text: "El caminante recorre el lazo exterior en sentido horario una vez en cada ciclo.", facts: s => [["potencial aquí", `${r(M.walkV(M.walkS(s.c)))} V`]] },
  kvlCurve: { text: "Potencial contra distancia recorrida: sube por la fuente, baja por cada resistor, plano a lo largo de los cables. Termina donde empezó.", facts: () => [['rise', `${L.V} V`], ["caída total", `${g(M.V1)} V`]] },
  kvlNow: { text: "El potencial del caminante, sobre tierra.", facts: s => [['potential', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  dvSrc: { text: "La fuente en el par en serie.", facts: () => [['v_s', `${M.DIV.V} V`]] },
  dvR1: { text: "El resistor fijo.", facts: () => [['R₁', `${M.DIV.R1} kΩ`]] },
  dvR2: { text: "El resistor variable. Su parte de los 24 V es R₂/(R₁ + R₂).", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  dvOut: { text: "Las terminales de salida, en R₂. No hay nada conectado, así que no se toma corriente.", facts: s => [['v_out', `${r(M.vout(M.r2(s.c)))} V`]] },
  dvCurve: { text: "v_sal contra R₂. La mitad de la fuente en R₂ = R₁; nunca llega a 24 V.", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  cdSrc: { text: "Una fuente de corriente ideal: 6 A, sea cual sea el voltaje.", facts: () => [['i', `${M.CDIV.I} A`], ["v en ella", `${g(M.CDIV_V)} V`]] },
  cdA: { text: "El resistor menor, así que la mayor parte.", facts: () => [['R', `${M.CDIV.Ra} Ω`], ['i', `${g(M.IA)} A`]] },
  cdB: { text: "El doble de resistencia, la mitad de la corriente.", facts: () => [['R', `${M.CDIV.Rb} Ω`], ['i', `${g(M.IB)} A`]] },
  cdWires: { text: "Ambos resistores están entre los mismos dos nodos.", facts: () => [['v', `${g(M.CDIV_V)} V`], ['R_eq', `${g(M.CDIV_REQ)} Ω`]] },
  rdFull: { text: "Etapa 1: la escalera tal como está.", facts: () => [["R₁ … R₄", `${L.R1}, ${L.R2}, ${L.R3}, ${L.R4} Ω`]] },
  rdSeries: { text: "Etapa 2: R₃ y R₄ en serie.", facts: () => [["R₃ + R₄", `${M.R34} Ω`]] },
  rdPar: { text: "Etapa 3: eso en paralelo con R₂.", facts: () => [[`${L.R2} ∥ ${M.R34}`, `${g(M.R234)} Ω`]] },
  rdEq: { text: "Etapa 4: un solo resistor. La fuente ve R_eq y suministra V/R_eq.", facts: () => [['R_eq', `${g(M.REQ)} Ω`], ['i', `${g(M.I1)} A`]] },
  dyDelta: { text: "La Δ: cada resistor lleva el nombre del nodo que tiene enfrente.", facts: () => [['R_a', `${M.DELTA.Ra} Ω`], ['R_b', `${M.DELTA.Rb} Ω`], ['R_c', `${M.DELTA.Rc} Ω`]] },
  dyY: { text: "La Y equivalente. Cada brazo es el producto de los dos resistores de la Δ junto a su nodo, entre la suma.", facts: () => [['R₁', `${g(M.Y.R1)} Ω`], ['R₂', `${g(M.Y.R2)} Ω`], ['R₃', `${g(M.Y.R3)} Ω`]] },
  dyNodes: { text: "Las tres terminales. Entre cualesquiera dos, la Δ y la Y miden lo mismo.", facts: () => [["R_ab (Δ)", `${g(M.RAB_DELTA)} Ω`], ["R_ab (Y)", `${g(M.RAB_Y)} Ω`]] },
};
