// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CELLS, [cu, al, fe, w] = M.METALS, X = M.XRD;
const aCu = M.edge('fcc', cu[2]), rhoCu = M.density('fcc', cu[2], cu[3]);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Átomos y cristales", sub: "cómo se enlazan los átomos y cómo se apilan",
    body: `
      <p class="lede">Un alambre de cobre, una viga de acero y un chip de silicio son todos cristales: átomos apilados en un patrón que se repite miles de millones de veces en todas las direcciones. El patrón, más que los átomos mismos, decide gran parte de cómo se comporta el material.</p>
      <p>La figura es la pieza repetitiva más pequeña del cobre, su <b>celda unitaria</b>: un cubo con un átomo en cada esquina y uno en medio de cada cara (rojo). Encoge los átomos hasta dejarlos como puntos y se ve el cubo; devuélvelos a su tamaño real y se tocan.</p>
      <p>Este capítulo empieza con los enlaces que mantienen unidos a los átomos, luego construye las estructuras cristalinas comunes de los metales, cuenta qué tan compactas son, predice la densidad de un metal solo a partir de su celda, nombra planos y direcciones dentro de un cristal y muestra cómo los rayos X lo miden todo. Termina con los sólidos reales: muchos cristales crecidos juntos, o ningún cristal.</p>
    `,
    cam: { target: [ST.fcc, 0, 0], az: 30, el: 20, dist: 30 }, lit: 'fcccell', look: {}, scene: 'fcc',
    fig: "La celda unitaria del cobre",
  },
  {
    kicker: '1.1', title: "Enlaces en los sólidos", sub: "atracción, repulsión y el fondo del pozo",
    body: `
      <p class="lede">Dos átomos muy separados casi no se notan. Al acercarse, se atraen; si se presionan demasiado, sus nubes de electrones se traslapan y se repelen. La separación en la que las dos se equilibran es la longitud de enlace.</p>
      <p>La figura es un par de iones modelo: Na<sup>+</sup> (azul) fijo, Cl<sup>−</sup> (rojo) en movimiento. Su energía es una atracción más una repulsión,</p>
      <div class="eq">${tex(String.raw`E(r) = -\frac{A}{r} + \frac{B}{r^{n}},\qquad F = -\frac{dE}{dr}`)}</div>
      <p>con <i>A</i> = ${M.PAIR.A} eV·nm y <i>n</i> = ${M.PAIR.n}. La fuerza neta es cero donde la curva es plana: en <i>r</i><sub>0</sub> = ${M.PAIR.r0} nm, el fondo del pozo, con <i>E</i><sub>0</sub> = ${f(M.E0)} eV. La profundidad del pozo es la <b>energía de enlace</b>: pozos profundos significan puntos de fusión altos y materiales rígidos; un pozo estrecho y empinado significa un módulo elástico alto.</p>
      <table class="data">
        <tr><th>enlace</th><th>cómo</th><th>ejemplos</th><th>energía, direccionalidad</th></tr>
        ${M.BONDS.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Cada clase de material se apoya en un tipo: los metales en enlaces metálicos, los cerámicos en enlaces iónicos y covalentes, los polímeros en enlaces covalentes a lo largo de cada cadena y enlaces secundarios entre cadenas.</p>
    `,
    cam: { target: [ST.bond, 1.6, 0], az: 0, el: 4, dist: 42 }, lit: 'pair', look: {}, scene: 'bond',
    fig: "Un par de iones y su energía",
  },
  {
    kicker: '1.2', title: "Celdas unitarias", sub: "tres cubos que forman la mayoría de los metales",
    body: `
      <p class="lede">Un <b>cristal</b> son átomos en una <b>red</b>, un patrón que se repite en tres dimensiones. La <b>celda unitaria</b> es la caja más pequeña que, apilada cara con cara, reconstruye todo el cristal. La mayoría de los metales adoptan una de tres estructuras simples.</p>
      <table class="data">
        <tr><th>estructura</th><th>átomos por celda</th><th>número de coordinación</th><th>ejemplos</th></tr>
        <tr><td>cúbica simple (SC)</td><td>${C.sc.n}</td><td>${C.sc.cn}</td><td>solo el polonio</td></tr>
        <tr><td>cúbica centrada en el cuerpo (BCC)</td><td>${C.bcc.n}</td><td>${C.bcc.cn}</td><td>hierro (α), cromo, tungsteno</td></tr>
        <tr><td>cúbica centrada en las caras (FCC)</td><td>${C.fcc.n}</td><td>${C.fcc.cn}</td><td>cobre, aluminio, níquel, oro</td></tr>
      </table>
      <p>Cómo contar los átomos por celda: un átomo de esquina lo comparten 8 celdas, así que cuenta <sup>1</sup>⁄<sub>8</sub>; uno de cara (rojo) lo comparten 2, así que cuenta <sup>1</sup>⁄<sub>2</sub>; un átomo del centro del cuerpo (azul) pertenece a una sola celda.</p>
      <div class="eq">${tex(String.raw`n_\text{BCC} = 8\cdot\tfrac18 + 1 = 2,\qquad n_\text{FCC} = 8\cdot\tfrac18 + 6\cdot\tfrac12 = 4`)}</div>
      <p>El <b>número de coordinación</b> es cuántos vecinos más cercanos toca cada átomo. Más vecinos, empaquetamiento más compacto.</p>
    `,
    cam: { target: [ST.cells, 0, 0], az: 18, el: 18, dist: 44 }, lit: 'fcc', look: {}, scene: 'cells',
    fig: "Cúbicas simple, centrada en el cuerpo y centrada en las caras",
  },
  {
    kicker: '1.3', title: "Qué tan compactos se empacan los átomos", sub: "la arista de la celda a partir del radio, y el factor de empaquetamiento",
    body: `
      <p class="lede">Trata a los átomos como esferas duras de radio <i>R</i>. En cada celda se tocan a lo largo de una línea, y eso fija la arista <i>a</i> de la celda.</p>
      <p>En la BCC los átomos se tocan a lo largo de la <b>diagonal del cuerpo</b> (roja, a la izquierda), que va de esquina a centro a esquina: <span class="nowrap">√3 <i>a</i> = 4<i>R</i></span>. En la FCC se tocan a lo largo de una <b>diagonal de cara</b> (a la derecha), esquina, centro de cara, esquina: <span class="nowrap">√2 <i>a</i> = 4<i>R</i></span>.</p>
      <div class="eq">${tex(String.raw`a_\text{BCC} = \frac{4R}{\sqrt3},\qquad a_\text{FCC} = 2R\sqrt2`)}</div>
      <p>El <b>factor de empaquetamiento atómico</b> es la fracción de la celda que ocupan los átomos:</p>
      <div class="eq">${tex(String.raw`\text{APF} = \frac{n\cdot\frac43\pi R^3}{a^3}`)}</div>
      <p>La cúbica simple da ${f(M.APF('sc'))}, la BCC ${f(M.APF('bcc'))}, la FCC ${f(M.APF('fcc'))}. Ningún arreglo de esferas iguales supera ${f(M.APF('fcc'))}: la FCC es una estructura <b>compacta</b>. El empaquetamiento importa más allá de la geometría: los planos compactos son los que se deslizan cuando un metal se dobla (Capítulo 4).</p>
    `,
    cam: { target: [ST.packing, 0, 0], az: 22, el: 16, dist: 38 }, lit: 'fccdiag', look: {}, scene: 'packing',
    fig: "Esferas que se tocan a lo largo de las diagonales",
  },
  {
    kicker: '1.4', title: "La densidad a partir de la celda unitaria", sub: "la masa de una celda entre el volumen de una celda",
    body: `
      <p class="lede">Un cristal es su celda unitaria repetida, así que la densidad del cristal es la de la celda: la masa de los átomos de una celda entre el volumen de la celda.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{nA}{V_C N_A}`)}</div>
      <p><i>n</i> átomos por celda, <i>A</i> el peso atómico, <i>V<sub>C</sub></i> = <i>a</i><sup>3</sup>, <i>N<sub>A</sub></i> = ${M.NA.toExponential(3).replace('e+', ' × 10<sup>')}</sup> átomos/mol.</p>
      <p><b>Ejemplo: el cobre.</b> FCC, <i>R</i> = ${cu[2]} nm, <i>A</i> = ${cu[3]} g/mol. Entonces <i>a</i> = 2<i>R</i>√2 = ${aCu.toFixed(4)} nm = ${(aCu * 1e-7).toExponential(3).replace('e-', ' × 10<sup>−')}</sup> cm, y</p>
      <div class="eq">${tex(String.raw`\rho = \frac{(4)(${cu[3]})}{(${(aCu * 1e-7).toExponential(3).replace('e-', '\\times10^{-')}})^3\,\text{cm}^3\,(6.022\times10^{23})} = ${f(rhoCu)}\ \text{g/cm}^3`)}</div>
      <p>La densidad medida es ${cu[4]} g/cm<sup>3</sup>.</p>
      <table class="data">
        <tr><th>metal</th><th>estructura</th><th><i>R</i> (nm)</th><th>ρ predicha</th><th>ρ medida</th></tr>
        ${M.METALS.map(([n, k, R, A, rho]) => `<tr><td>${n}</td><td>${k.toUpperCase()}</td><td>${R}</td><td>${f(M.density(k, R, A))}</td><td>${rho}</td></tr>`).join('')}
      </table>
      <p>Las pequeñas diferencias son reales: un cristal real tiene vacancias e impurezas (Capítulo 2), y el radio de esfera dura es en sí un promedio.</p>
    `,
    cam: { target: [ST.block, 0, 0], az: 28, el: 22, dist: 30 }, lit: 'onecell', look: {}, scene: 'block',
    fig: "Un cristal es una celda repetida",
  },
  {
    kicker: '1.5', title: "Apilamiento compacto", sub: "HCP y FCC a partir de las mismas capas",
    body: `
      <p class="lede">Coloca esferas iguales lo más juntas posible sobre una mesa y cada una toca a otras seis: una <b>capa compacta</b>, A. La siguiente capa, B (azul), se asienta en la mitad de los huecos de A. La tercera capa tiene una opción.</p>
      <p>Otra vez sobre A: <b>A B A B …</b>, la estructura <b>hexagonal compacta</b> (HCP) (a la izquierda), con ${M.HCP.n} átomos por celda hexagonal y una razón ideal altura-ancho <i>c</i>/<i>a</i> = ${M.HCP.ca.toFixed(3)}. El magnesio, el titanio, el zinc y el cobalto son HCP.</p>
      <p>Sobre los huecos que A no cubrió: <b>A B C A B C …</b> (C en rojo, a la derecha). Eso es la FCC, vista a lo largo de su diagonal del cuerpo: sus capas compactas son los planos {111}.</p>
      <p>Ambos apilamientos llenan la misma fracción del espacio, ${f(M.HCP_APF)}, y en ambos cada átomo tiene ${M.HCP.cn} vecinos. Se diferencian en de cuántas maneras pueden deslizarse las capas compactas: la FCC tiene cuatro conjuntos de planos compactos, la HCP solo uno. Esa es buena parte de la razón por la que el cobre y el aluminio FCC se doblan fácilmente a temperatura ambiente y el magnesio HCP es más difícil de formar.</p>
    `,
    cam: { target: [ST.stack, 1.6, 0], az: 16, el: 24, dist: 36 }, lit: 'fccstack', look: {}, scene: 'stack',
    fig: "Apilamiento de capas compactas",
  },
  {
    kicker: '1.6', title: "Direcciones y planos", sub: "Índices de Miller",
    body: `
      <p class="lede">El deslizamiento, la difracción y el crecimiento ocurren a lo largo de direcciones particulares y sobre planos particulares, así que los cristales necesitan un identificador para cada uno. Esos identificadores son los <b>índices de Miller</b>, medidos en unidades de la arista de la celda.</p>
      <p><b>Una dirección</b> [<i>uvw</i>] (azul): resta las coordenadas de la cola a las de la cabeza y elimina las fracciones. De (1, 0, 0) a (0, 1, ½) es (−1, 1, ½), así que la dirección es [2̄21]: una barra marca un índice negativo.</p>
      <p><b>Un plano</b> (<i>hkl</i>) (rojo): lee dónde corta a los tres ejes, toma los recíprocos y elimina las fracciones. Un plano paralelo a un eje lo corta en ∞, lo que da un índice de 0.</p>
      <table class="data">
        <tr><th>intersecciones</th><th>recíprocos</th><th>plano</th></tr>
        ${M.PLANES.map(([n, ic]) => `<tr><td>${ic.map(v => v === Infinity ? '∞' : v === 0.5 ? '½' : v).join(', ')}</td><td>${M.millerOf(ic).join(', ')}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>Si un plano pasa por el origen, primero desplaza el origen a una esquina vecina. Los planos paralelos comparten índices: (100) es todo plano separado una arista de celda. Una familia de planos equivalentes se escribe entre llaves, {111}; una de direcciones equivalentes, entre paréntesis angulares, ⟨110⟩.</p>
    `,
    cam: { target: [ST.miller, 0, 0], az: 34, el: 22, dist: 30 }, lit: 'plane', look: {}, scene: 'miller',
    fig: "Planos y direcciones en una celda cúbica",
  },
  {
    kicker: '1.7', title: "Difracción de rayos X", sub: "medir el espaciamiento de los planos",
    body: `
      <p class="lede">Los rayos X tienen longitudes de onda cercanas al espaciamiento de los planos atómicos, una décima de nanómetro, así que un cristal los dispersa como una rejilla. Los rayos que se reflejan en planos sucesivos salen en fase solo a ciertos ángulos.</p>
      <p>El rayo inferior recorre más distancia, por los segmentos rojos: 2<i>d</i> sen θ. Cuando eso es un número entero de longitudes de onda, los rayos se suman y el detector ve un pico. Esa es la <b>ley de Bragg</b>:</p>
      <div class="eq">${tex(String.raw`n\lambda = 2d_{hkl}\sin\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cubic)}`)}</div>
      <p><b>Ejemplo.</b> Hierro α (BCC, <i>a</i> = ${X.a} nm), rayos X de cobalto λ = ${X.lambda} nm, los planos (220), primer orden:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}d_{220} &= \frac{${X.a}}{\sqrt{8}} = ${M.D220.toFixed(4)}\ \text{nm}\\ \sin\theta &= \frac{${X.lambda}}{2(${M.D220.toFixed(4)})} = ${(X.lambda / (2 * M.D220)).toFixed(4)}\\ 2\theta &= ${(2 * M.THETA).toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Un difractómetro barre 2θ y registra los picos; sus ángulos dan los espaciamientos de los planos, y a partir de ellos la estructura y la arista de la celda. No todos los planos difractan: en la BCC solo lo hacen los planos con <i>h</i> + <i>k</i> + <i>l</i> par; en la FCC, solo aquellos con <i>h</i>, <i>k</i>, <i>l</i> todos impares o todos pares.</p>
    `,
    cam: { target: [ST.bragg + 1.6, 0, 0], az: 0, el: 2, dist: 40 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "Reflexión de Bragg",
  },
  {
    kicker: '1.8', title: "Granos y vidrio", sub: "policristales y sólidos no cristalinos",
    body: `
      <p class="lede">Una pieza de metal fundido no es un solo cristal. Al solidificarse, los cristales empiezan en muchos puntos (<b>núcleos</b>) y crecen, cada uno con su propia orientación, hasta chocar entre sí. Cada cristal terminado es un <b>grano</b>; donde se encuentran dos hay un <b>límite de grano</b>.</p>
      <p>La mayoría de los metales y cerámicos de ingeniería son <b>policristalinos</b>. Los granos suelen medir de micrómetros a milímetros, y su tamaño importa: granos más pequeños dan un metal más resistente (Capítulo 4). Un <b>monocristal</b>, crecido sin ningún límite, se usa donde los límites dañarían: las obleas de silicio y los álabes de turbina de los motores a reacción.</p>
      <p>Un policristal de granos orientados al azar es <b>isótropo</b>: las mismas propiedades en todas las direcciones, aunque cada grano por sí solo es <b>anisótropo</b>.</p>
      <p>Algunos sólidos nunca cristalizan. Si se enfrían lo bastante rápido, o están hechos de moléculas demasiado torpes para ordenarse, conservan el desorden de un líquido: ningún patrón de largo alcance (a la derecha). Estos son los sólidos <b>no cristalinos</b> o <b>amorfos</b>: el vidrio de las ventanas, la mayoría de los polímeros en parte y los vidrios metálicos.</p>
    `,
    cam: { target: [ST.grains + 0.6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'grain', look: {}, scene: 'grains',
    fig: "Granos que crecen, y vidrio",
  },
];

export const PLATES = {
  fcccell: { text: "La celda unitaria del cobre: cúbica centrada en las caras. Ocho átomos de esquina, cada uno compartido por ocho celdas, y seis átomos de cara (rojos), cada uno compartido por dos: cuatro átomos por celda.", facts: () => [['structure', 'FCC'], ["arista de la celda a", `${aCu.toFixed(4)} nm`], ["átomos por celda", `${C.fcc.n}`]] },
  ecurve: { text: "La energía potencial del par contra la separación: la atracción (−A/r) gana a gran distancia, la repulsión (B/rⁿ) gana de cerca. La fuerza es menos la pendiente.", facts: () => [['A', `${M.PAIR.A} eV·nm`], ['n', `${M.PAIR.n}`]] },
  well: { text: "El mínimo: fuerza neta cero, la separación de equilibrio. Su profundidad es la energía de enlace.", facts: () => [['r₀', `${M.PAIR.r0} nm`], ['E₀', `${f(M.E0)} eV`]] },
  pair: { text: "Na⁺ (azul) fijo y Cl⁻ (rojo) en movimiento. La flecha es la fuerza neta sobre el Cl⁻: hacia adentro mientras gana la atracción, hacia afuera cuando se comprimen.", facts: s => { const r = M.bondR(M.U(s, 'bond')); return [['r', `${r.toFixed(3)} nm`], ['E', `${f(M.Epair(r))} eV`], ['force', M.Fpair(r) > 0 ? 'repulsive' : 'attractive']]; } },
  sc: { text: "Cúbica simple: un átomo solo en cada esquina. Cada uno toca a 6 vecinos. Poco compacta; solo el polonio la tiene.", facts: () => [["átomos por celda", `${C.sc.n}`], ['coordination', `${C.sc.cn}`], ['APF', f(M.APF('sc'))]] },
  bcc: { text: "Cúbica centrada en el cuerpo: las esquinas más un átomo en el centro (azul), que toca a las ocho esquinas.", facts: () => [["átomos por celda", `${C.bcc.n}`], ['coordination', `${C.bcc.cn}`], ['APF', f(M.APF('bcc'))]] },
  fcc: { text: "Cúbica centrada en las caras: las esquinas más un átomo en cada cara (rojo). Cada átomo toca a otros 12: compacta.", facts: () => [["átomos por celda", `${C.fcc.n}`], ['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))]] },
  bcchard: { text: "BCC con esferas de tamaño real: los átomos de las esquinas no se tocan entre sí, solo el del centro.", facts: () => [['a', '4R/√3'], ['APF', f(M.APF('bcc'))]] },
  bccdiag: { text: "La diagonal del cuerpo contiene esquina, centro, esquina: cuatro radios, de longitud √3·a.", facts: () => [['√3·a', '4R']] },
  fcchard: { text: "FCC con esferas de tamaño real: cada átomo de cara toca a las cuatro esquinas de su cara.", facts: () => [['a', '2R√2'], ['APF', f(M.APF('fcc'))]] },
  fccdiag: { text: "Una diagonal de cara contiene esquina, centro de cara, esquina: cuatro radios, de longitud √2·a.", facts: () => [['√2·a', '4R']] },
  block: { text: `Un cristal pequeño de cobre: ${4 ** 3} celdas unitarias. Un cristal real de un milímetro de lado tiene cerca de 10¹⁹.`, facts: () => [["celdas mostradas", `${4 ** 3}`], ["ρ predicha", `${f(rhoCu)} g/cm³`]] },
  onecell: { text: "Una celda unitaria: la masa de cuatro átomos en un volumen de a³. Al moverla en aristas completas de celda, cae en un lugar idéntico: eso es lo que la hace un cristal.", facts: () => [['n', '4'], ['a³', `${(aCu ** 3).toFixed(5)} nm³`]] },
  hcp: { text: "Hexagonal compacta: A B A B …, la tercera capa justo sobre la primera.", facts: () => [['coordination', `${M.HCP.cn}`], ['APF', f(M.HCP_APF)], ["c/a ideal", M.HCP.ca.toFixed(3)]] },
  fccstack: { text: "Las mismas capas apiladas A B C (C en rojo): cúbica centrada en las caras, vista a lo largo de una diagonal del cuerpo.", facts: () => [['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))], ['layers', '{111}']] },
  cube: { text: "La celda de referencia: el origen en una esquina, los ejes a lo largo de las aristas, cada longitud en unidades de la arista a de la celda.", facts: () => [['units', 'a']] },
  plane: { text: "Un plano: intersecciones → recíprocos → eliminar fracciones. Paralelo a un eje significa intersección ∞, índice 0.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['plane', M.PLANES[k][0]], ['intercepts', M.PLANES[k][1].map(v => v === Infinity ? '∞' : v).join(', ')]]; } },
  dir: { text: "Una dirección: cabeza menos cola, escalada a los enteros más pequeños, entre corchetes.", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['direction', k < 3 ? M.DIRS[k][0] : '[2̄21]']]; } },
  planes: { text: "Planos paralelos de átomos, separados una distancia d. En un cristal cúbico, d depende solo de a y de los índices.", facts: () => [["d (cúbico)", 'a/√(h²+k²+l²)']] },
  rays: { text: "Los rayos X llegan a un ángulo θ y salen a un ángulo θ, como si se reflejaran. Cada plano devuelve un poco; juntos se cancelan a menos que estén en fase.", facts: s => [['θ', `${M.braggTh(M.U(s, 'bragg')).toFixed(1)}°`]] },
  extra: { text: "El camino extra del rayo inferior, 2d sen θ. Un número entero de longitudes de onda: un pico de difracción.", facts: s => { const th = M.braggTh(M.U(s, 'bragg')); return [["2d sen θ", `${M.pathDiff(th).toFixed(2)} λ`], ["Ángulo de Bragg aquí", `${M.BRAGG.theta.toFixed(0)}°`]]; } },
  intensity: { text: "Lo que registra un detector mientras varía el ángulo: casi nada, y luego un pico agudo donde se cumple la ley de Bragg.", facts: () => [["máximo en", `θ = ${M.BRAGG.theta.toFixed(0)}°`]] },
  grains: { text: "Un policristal que se solidifica: los cristales crecen de núcleos separados, cada red girada a su manera, hasta encontrarse en los límites de grano.", facts: () => [['grains', `${M.GRAINS}`]] },
  grain: { text: "Un grano: un monocristal. Su límite es donde su red se encuentra con la de un vecino con un desajuste.", facts: () => [['inside', "una orientación"]] },
  glass: { text: "Un sólido amorfo: átomos a casi la separación correcta de sus vecinos, pero sin patrón repetitivo.", facts: () => [["orden de largo alcance", 'none']] },
};
