// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [linHit, linMiss] = outLines(T.linear)[0].split(' ');
const fmt = n => n.toLocaleString('en-US');
const G = M.GROW, big = G.at(-1);
const [pc, pf] = outLines(T.pairs)[0].split(' ');
const sel = M.SORTS.selection, ins = M.SORTS.insertion, mer = M.SORTS.merge;
const list = xs => `[${xs.join(', ')}]`;
const bs = outLines(T.bisect)[0].split(' ');

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Búsqueda, ordenamiento y eficiencia", sub: "cuánto trabajo hace un programa",
    body: `
      <p class="lede">Un <b>algoritmo</b> es un método paso a paso para resolver un problema. Muchos resuelven el mismo problema, y algunos hacen mucho menos trabajo que otros. La búsqueda más simple revisa cada elemento en orden: la <b>búsqueda lineal</b>.</p>
${pre(T.linear.code)}
${outPre(T.linear)}
<p>La primera llamada encuentra el 9 en el índice ${linHit} tras revisar tres elementos; la segunda revisa todos, no encuentra ningún 5 y devuelve ${linMiss}. En una lista de <i>n</i> elementos, la búsqueda lineal hace hasta <i>n</i> comprobaciones: si duplicas la lista, el peor caso se duplica.</p>
${pre(T.unsorted.code)}
${outPre(T.unsorted)}
<p><code>in</code> e <code>index</code> hacen una búsqueda lineal por ti. Este capítulo pregunta cómo crece el trabajo con <i>n</i> y cómo hacer menos.</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: "Revisar cada elemento en orden",
  },
  {
    kicker: '7.1', title: "Búsqueda binaria", sub: "dividir a la mitad una lista ordenada",
    body: `
      <p class="lede">Si la lista está <b>ordenada</b>, una búsqueda puede mirar el elemento del medio y descartar de golpe la mitad de la lista. Repetir eso es la <b>búsqueda binaria</b>.</p>
${pre(T.binary.code)}
${outPre(T.binary)}
<p><code>lo</code> y <code>hi</code> marcan la parte que sigue en juego. El elemento del medio, ${code(`nums[${M.PROBES[0].mid}]`)}, es ${M.PROBES[0].v}, menor que ${M.TARGET}, así que ${M.TARGET} solo puede estar a su derecha: <code>lo</code> avanza más allá de él. El siguiente sondeo, ${M.PROBES[1].v}, sigue siendo demasiado pequeño. El tercero encuentra ${M.TARGET} en el índice ${M.FOUND}: ${M.PROBES.length} sondeos para ${M.NUMS.length} elementos.</p>
<p>Cada sondeo divide el rango a la mitad, así que <i>n</i> elementos necesitan como máximo unos log₂ <i>n</i> sondeos: ${G[1].bin} para ${fmt(G[1].n)} elementos, ${big.bin} para un millón, donde la búsqueda lineal podría necesitar un millón de comprobaciones. El precio es mantener la lista ordenada.</p>
${pre(T.bisect.code)}
${outPre(T.bisect)}
<p>El módulo <code>bisect</code> de Python lo hace por ti: <code>bisect_left</code> da dónde está un valor, o dónde iría (${bs[1]} para 13).</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: "La mitad se descarta en cada sondeo",
  },
  {
    kicker: '7.2', title: "Ordenamiento por selección", sub: "encuentra el menor y colócalo después",
    body: `
      <p class="lede">El <b>ordenamiento por selección</b> encuentra el elemento menor y lo intercambia al frente; luego el menor del resto pasa al segundo lugar, y así sucesivamente.</p>
${pre(T.selection.code)}
${outPre(T.selection)}
<p>La figura dibuja cada valor como una barra. Tras la pasada 1, el menor, ${sel[1].xs[0]}, queda al frente; tras cada pasada, una barra más (azul) está en su lugar final, y las barras que acaban de moverse son rojas. La pasada 2 no mueve nada, pues ${sel[2].xs[1]} ya era el segundo.</p>
<p>La pasada 1 compara ${sel[0].xs.length - 1} pares, la pasada 2 uno menos, y así sucesivamente: <i>n</i>(<i>n</i> − 1)/2 comparaciones en total, sea cual sea el orden. Para ${sel[0].xs.length} elementos son ${sel[0].xs.length * (sel[0].xs.length - 1) / 2}; para 1,000 elementos, ${fmt(G[2].pairs)}. El trabajo crece con <i>n</i>².</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: "El menor del resto, en cada pasada",
  },
  {
    kicker: '7.3', title: "Ordenamiento por inserción", sub: "desliza cada elemento a su lugar",
    body: `
      <p class="lede">El <b>ordenamiento por inserción</b> mantiene ordenado el inicio de la lista. Cada pasada toma el siguiente elemento y lo desliza a la izquierda, más allá de los mayores, hasta su lugar entre ellos.</p>
${pre(T.insertion.code)}
${outPre(T.insertion)}
<p>Tras la pasada <i>k</i>, los primeros <i>k</i> + 1 elementos (azul) están en orden entre sí, aunque los elementos posteriores aún pueden ir entre ellos: la pasada 3 desliza el 1 hasta el frente. La pasada 2 no mueve nada, pues 8 ya es mayor que todo lo anterior.</p>
<p>En una lista casi ordenada, cada elemento se desliza solo un poco, así que el ordenamiento por inserción es rápido, cercano a <i>n</i> pasos. En una lista invertida, cada elemento se desliza hasta el final: unos <i>n</i>²/2 pasos, como el ordenamiento por selección.</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: "Cada elemento deslizado a su lugar",
  },
  {
    kicker: '7.4', title: "Ordenamiento por mezcla", sub: "dividir, ordenar, mezclar",
    body: `
      <p class="lede">El <b>ordenamiento por mezcla</b> es recursivo (página 3.6): divide la lista a la mitad, ordena cada mitad y luego <b>mezcla</b> las dos mitades ordenadas tomando repetidamente el menor de los elementos del frente.</p>
${pre(T.merge.code)}
${outPre(T.merge)}
<p>Una parte con menos de 2 elementos ya está ordenada: es el caso base. La figura muestra cada mezcla conforme regresan las llamadas: primero los pares (<code>xs[0:2]</code>, <code>xs[2:4]</code>), luego la mitad izquierda <code>xs[0:4]</code>, después la mitad derecha y por último la lista completa. La parte recién mezclada es azul.</p>
<p>Dividir a la mitad ${mer[0].xs.length} elementos llega a elementos individuales en log₂ ${mer[0].xs.length} = 3 niveles, y las mezclas de cada nivel juntas tocan los <i>n</i> elementos. Así, el ordenamiento por mezcla toma unos <i>n</i> log₂ <i>n</i> pasos: para un millón de elementos, unos 20 millones, frente a medio billón del ordenamiento por selección.</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: "Mitades ordenadas, mezcladas",
  },
  {
    kicker: '7.5', title: "Big-O", sub: "cómo crece el trabajo con n",
    body: `
      <p class="lede">La <b>notación Big-O</b> describe cómo crecen los pasos de un algoritmo al crecer su entrada, ignorando los factores constantes: la búsqueda lineal es O(<i>n</i>), la búsqueda binaria O(log <i>n</i>), el ordenamiento por selección O(<i>n</i>²) y el ordenamiento por mezcla O(<i>n</i> log <i>n</i>).</p>
${pre(T.steps.code)}
${outPre(T.steps)}
${tbl(['n', "búsqueda lineal", "búsqueda binaria", "n(n − 1)/2"], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
<p>La figura dibuja las curvas para <i>n</i> pequeña: <i>n</i>² (roja) pronto deja atrás a las demás. La tabla muestra por qué importa: con un millón de elementos, la búsqueda binaria necesita ${big.bin} sondeos y un ordenamiento <i>n</i>² unas ${fmt(big.pairs)} comparaciones. A mil millones de pasos simples por segundo, eso son unos 8 minutos, frente a una fracción de segundo para <i>n</i> log <i>n</i>.</p>
<p>Big-O suele referirse al <b>peor caso</b>. Una computadora más rápida multiplica la velocidad por una constante; un mejor algoritmo cambia la curva.</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: "log n, n, n log n, n²",
  },
  {
    kicker: '7.6', title: "Contar pasos", sub: "leer el Big-O en el código",
    body: `
      <p class="lede">El Big-O de un código simple se lee en sus ciclos. Un ciclo sobre <i>n</i> elementos es O(<i>n</i>). Un ciclo dentro de otro ciclo, cada uno sobre los elementos, es O(<i>n</i>²).</p>
${pre(T.pairs.code)}
${outPre(T.pairs)}
<p>Esto cuenta los pares de <i>n</i> elementos: para cada <code>i</code>, el ciclo interno recorre los elementos posteriores. Con <i>n</i> = 4 son 3 + 2 + 1 = ${pc}, que coincide con <i>n</i>(<i>n</i> − 1)/2 = ${pf}. Comparar cada par, como hace una revisión simple de duplicados, es O(<i>n</i>²).</p>
<p>Cuidado con los ciclos ocultos: <code>x in a_list</code>, <code>a_list.index(x)</code> y <code>a_list.remove(x)</code> recorren cada uno la lista, así que ponerlos dentro de un ciclo da O(<i>n</i>²). <code>x in a_set</code> y las búsquedas en diccionarios tardan casi lo mismo con cualquier tamaño (capítulo 5), así que convertir primero la lista en un conjunto suele resolverlo.</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: "Un ciclo dentro de un ciclo",
  },
  {
    kicker: '7.7', title: "Ordenar en la práctica", sub: "sorted, sort y key",
    body: `
      <p class="lede">En programas reales, usa el ordenamiento propio de Python: <code>sorted(xs)</code> devuelve una lista nueva ordenada y <code>xs.sort()</code> ordena en el lugar. Es <b>Timsort</b>, una mezcla de ordenamiento por mezcla y por inserción: O(<i>n</i> log <i>n</i>) en el peor caso, y rápido en listas que ya están parcialmente en orden.</p>
${pre(T.practice.code)}
${outPre(T.practice)}
<p><code>key=len</code> ordena por la longitud de cada palabra en lugar de la palabra misma. <code>min</code> y <code>max</code> también aceptan una clave.</p>
${pre(T.stable.code)}
${outPre(T.stable)}
<p>El ordenamiento de Python es <b>estable</b>: los elementos con claves iguales conservan su orden. “pear” queda antes que “kiwi” (ambas de 4 letras), y (“b”, 2) antes que (“a”, 2). <code>lambda p: p[1]</code> es una función de una línea que da el segundo elemento de cada par. <code>reverse=True</code> ordena de mayor a menor.</p>
<p>Escribir tú mismo los ordenamientos es la forma de entenderlos; en la práctica, el integrado es más rápido y ya está probado.</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: "Ordenado por longitud, de forma estable",
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `índices ${S.done[0]} a ${S.done[1] - 1}`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `La lista ordenada en la que se busca ${M.TARGET}. Los elementos fuera de lo a hi quedan descartados (bajados); mid, el elemento sondeado, es rojo.`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid} (contiene ${ba(s).P.v})`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', "La lista como barras. Cada pasada intercambia el menor elemento restante al siguiente lugar (azul: final)."),
  insertionBars: sortPlate('insertion', "La lista como barras. Cada pasada desliza el siguiente elemento a la izquierda hasta su lugar entre el frente ordenado (azul)."),
  mergeBars: sortPlate('merge', "La lista como barras. Cada mezcla combina dos partes vecinas ordenadas en una sola parte ordenada (azul)."),
  curves: { text: "Pasos frente a n para log₂ n, n, n log₂ n y n². Para n pequeña son parecidas; al crecer n, n² se aleja.", facts: s => M.CURVES.map(C => [C.name, `${C.f(ga(s).n).toFixed(1)} con n = ${ga(s).n.toFixed(1)}`]) },
  n: { text: "Un tamaño de entrada n y los pasos que daría cada algoritmo con él.", facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};
