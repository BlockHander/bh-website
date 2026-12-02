// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every set, map and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const set = xs => `{${xs.join(', ')}}`;
const yes = b => (b ? 'yes' : 'no');

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Conjuntos, funciones y relaciones", sub: "los sustantivos de las matemáticas",
    body: `
      <p class="lede">Un <b>conjunto</b> es una colección de objetos distintos, sus <b>elementos</b>. Casi todo objeto de las matemáticas, desde un sistema numérico hasta un grafo o una tabla de base de datos, está construido con conjuntos.</p>
      <p>En la figura, el <b>universo</b> es <i>U</i> = ${set([1, 2, '…', 12])}. El conjunto <i>A</i> contiene los múltiplos de 2 y el conjunto <i>B</i> los múltiplos de 3:</p>
      <div class="eq">${tex(`A = \\{${M.A.join(', ')}\\}, \\quad B = \\{${M.B.join(', ')}\\}`)}</div>
      <p>Cada número cae en su región. ${M.INTER.join(' and ')} están en ambos, porque son múltiplos de 6. Cuatro números, ${set(M.members(M.OPS[3][2]))}, no están en ninguno. Un dibujo así es un <b>diagrama de Venn</b>.</p>
      <p>Notación: ${t("x \\in A")} significa que <i>x</i> es un elemento de <i>A</i>; ${t("A \\subseteq B")} significa que todo elemento de <i>A</i> está en <i>B</i>; ${t('|A|')} es el número de elementos (aquí ${t(`|A| = ${M.A.length}`)}); ∅ es el <b>conjunto vacío</b>. El orden y la repetición no importan: {1, 2} = {2, 1, 1}.</p>
      <p>Este capítulo cubre las operaciones con conjuntos (3.1), las funciones (3.2), los tamaños de los conjuntos infinitos (3.3), y las relaciones, con las relaciones de equivalencia (3.4) y los órdenes parciales (3.5).</p>
    `,
    cam: cam('open'), lit: 'elements', look: {}, scene: 'open',
    fig: "Múltiplos de 2 y de 3",
  },
  {
    kicker: '3.1', title: "Operaciones con conjuntos", sub: "unión, intersección, diferencia, complemento",
    body: `
      <p class="lede">Los conjuntos se combinan casi como las proposiciones (capítulo 1): la <i>o</i>, la <i>y</i> y el <i>no</i> se vuelven unión, intersección y complemento.</p>
      ${tbl(['operation', 'members', 'here'], [
        ["unión <i>A</i> ∪ <i>B</i>", "en <i>A</i> o en <i>B</i> (o en ambos)", set(M.UNION)],
        ["intersección <i>A</i> ∩ <i>B</i>", "en ambos", set(M.INTER)],
        ["diferencia <i>A</i> − <i>B</i>", "en <i>A</i> pero no en <i>B</i>", set(M.members(M.OPS[2][2]))],
        ["complemento <i>A</i>ᶜ", "en <i>U</i> pero no en <i>A</i>", set(M.U.filter(x => !M.inA(x)))],
      ])}
      <p><b>Contar una unión.</b> Sumar |<i>A</i>| y |<i>B</i>| cuenta dos veces la intersección, así que se resta una vez:</p>
      <div class="eq">${tex("|A \\cup B| = |A| + |B| - |A \\cap B|")}</div>
      <p>Aquí ${M.A.length} + ${M.B.length} − ${M.INTER.length} = ${M.UNION.length}. Este es el caso más sencillo de la <b>inclusión-exclusión</b> (capítulo 4).</p>
      <p>Las leyes de De Morgan también valen para conjuntos: ${t("(A \\cup B)^c = A^c \\cap B^c")}. En la figura, el complemento de la unión es ${set(M.members(M.OPS[3][2]))}: los números que no son pares ni múltiplos de 3.</p>
      <p>Dos construcciones más. El <b>conjunto potencia</b> 𝒫(<i>S</i>) es el conjunto de todos los subconjuntos de <i>S</i>; un conjunto de <i>n</i> elementos tiene ${t('2^n')} subconjuntos, porque cada elemento está dentro o fuera (para {<i>a</i>, <i>b</i>, <i>c</i>}: ${M.POW}). El <b>producto cartesiano</b> ${t("A \\times B")} es el conjunto de pares ordenados (<i>a</i>, <i>b</i>), y ${t("|A \\times B| = |A| \\cdot |B|")}: aquí ${M.A.length} · ${M.B.length} = ${M.A.length * M.B.length} pares.</p>
    `,
    cam: cam('ops'), lit: 'result', look: {}, scene: 'ops',
    fig: "Cuatro operaciones",
  },
  {
    kicker: '3.2', title: "Funciones", sub: "inyectivas, suprayectivas y ambas",
    body: `
      <p class="lede">Una <b>función</b> ${t("f: X \\to Y")} asigna a cada elemento del <b>dominio</b> <i>X</i> exactamente un elemento del <b>contradominio</b> <i>Y</i>. Cada elemento de <i>X</i> tiene una flecha de salida; un elemento de <i>Y</i> puede recibir cualquier cantidad de flechas.</p>
      <ul>
        <li><b>Inyectiva</b> (uno a uno): dos elementos de <i>X</i> nunca van al mismo lugar. ${t("f(a) = f(b) \\Rightarrow a = b")}.</li>
        <li><b>Suprayectiva</b> (sobre): todo elemento de <i>Y</i> recibe una flecha. El conjunto de valores alcanzados es el <b>rango</b>.</li>
        <li>Una <b>biyección</b> es ambas cosas: un emparejamiento perfecto. Solo una biyección tiene una <b>función inversa</b> ${t('f^{-1}')}, que recorre las flechas al revés.</li>
      </ul>
      ${tbl(['function', 'one-to-one', 'onto'], M.FUNCS.map(f => [f[0], yes(M.injective(f)), yes(M.surjective(f))]))}
      <p>La figura recorre cuatro. El rojo marca un elemento del contradominio que recibe dos flechas (no es inyectiva) o ninguna (no es suprayectiva).</p>
      <p>En los conjuntos finitos, contar decide mucho: una función inyectiva necesita ${t("|X| \\le |Y|")}, una suprayectiva necesita ${t("|X| \\ge |Y|")} y una biyección necesita ${t("|X| = |Y|")}. El primer hecho, dado vuelta, es el principio de las casillas (capítulo 4).</p>
      <p>La <b>composición</b> ${t("g \\circ f")} aplica primero <i>f</i> y luego <i>g</i>: ${t("(g \\circ f)(x) = g(f(x))")}.</p>
    `,
    cam: cam('funcs'), lit: 'arrows', look: {}, scene: 'funcs',
    fig: "Cuatro funciones",
  },
  {
    kicker: '3.3', title: "Cardinalidad e infinito", sub: "unos conjuntos infinitos son más grandes que otros",
    body: `
      <p class="lede">Dos conjuntos tienen la misma <b>cardinalidad</b> cuando hay una biyección entre ellos. Para conjuntos finitos eso solo significa el mismo número de elementos. Para conjuntos infinitos lleva a algo sorprendente.</p>
      <p>Un conjunto es <b>numerable</b> si es finito o tiene la cardinalidad de los números naturales ℕ = {0, 1, 2, …}: sus elementos pueden listarse como un primero, un segundo, un tercero, …</p>
      <p>Los enteros ℤ son numerables, aunque parezcan el doble: enlístalos como ${[0, 1, 2, 3, 4, 5, 6].map(M.toZ).map(x => (x < 0 ? `−${-x}` : x)).join(', ')}, … Cada entero aparece exactamente una vez, así que es una biyección ℕ → ℤ. Los racionales positivos también son numerables (enlista las fracciones según la suma del numerador y el denominador).</p>
      <p>El <b>argumento de la diagonal de Cantor</b> (1891) muestra que las sucesiones binarias infinitas <b>no</b> son numerables. Supón que una lista contuviera todas. Construye una sucesión nueva invirtiendo la diagonal: su dígito <i>i</i> es el opuesto del dígito <i>i</i> de la sucesión <i>i</i>. En la figura la diagonal dice ${M.DIAG.join('')}…, así que la sucesión nueva empieza ${M.FLIP}…</p>
      <p>La sucesión nueva difiere de la sucesión 1 en el dígito 1, de la sucesión 2 en el dígito 2, y así sucesivamente: no está en ninguna fila de la lista. Por lo tanto, ninguna lista las contiene todas.</p>
      <p>Las sucesiones binarias se comportan como los números reales entre 0 y 1 (sus desarrollos binarios), así que los <b>números reales no son numerables</b>: un infinito estrictamente mayor que ℕ.</p>
    `,
    cam: cam('diag'), lit: 'flipped', look: {}, scene: 'diag',
    fig: "La diagonal, invertida",
  },
  {
    kicker: '3.4', title: "Relaciones y equivalencia", sub: "reflexiva, simétrica, transitiva",
    body: `
      <p class="lede">Una <b>relación</b> <i>R</i> sobre un conjunto <i>A</i> es un conjunto de pares ordenados de ${t("A \\times A")}; se escribe ${t("a \\mathrel{R} b")} cuando (<i>a</i>, <i>b</i>) está en ella. «Es menor que», «divide a» y «cumple años el mismo día que» son relaciones.</p>
      ${tbl(['property', 'meaning'], [
        ['reflexive', "<i>a R a</i> para todo <i>a</i>"],
        ['symmetric', "si <i>a R b</i>, entonces <i>b R a</i>"],
        ['antisymmetric', "si <i>a R b</i> y <i>b R a</i>, entonces <i>a</i> = <i>b</i>"],
        ['transitive', "si <i>a R b</i> y <i>b R c</i>, entonces <i>a R c</i>"],
      ])}
      <p>Una <b>relación de equivalencia</b> es reflexiva, simétrica y transitiva: se comporta como «es lo mismo que, en algún aspecto». Sus <b>clases de equivalencia</b> dividen el conjunto en piezas que no se traslapan, una <b>partición</b>.</p>
      <p>En la figura, <i>a</i> ~ <i>b</i> cuando <i>a</i> − <i>b</i> es múltiplo de ${M.MOD} (los números tienen el mismo residuo al dividirse entre ${M.MOD}). Comprobado sobre {0, …, 11}: reflexiva ${yes(M.REFLEXIVE)}, simétrica ${yes(M.SYMMETRIC)}, transitiva ${yes(M.TRANSITIVE)}. Las ${M.MOD} clases son</p>
      ${tbl(['class', 'members'], M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]))}
      <p>Cada número cae en exactamente una clase. Esta relación, la congruencia módulo <i>n</i>, es el fundamento del capítulo 5.</p>
    `,
    cam: cam('equiv'), lit: 'classes', look: {}, scene: 'equiv',
    fig: "Clases módulo 3",
  },
  {
    kicker: '3.5', title: "Órdenes parciales", sub: "divisibilidad y el diagrama de Hasse",
    body: `
      <p class="lede">Un <b>orden parcial</b> es una relación reflexiva, <b>antisimétrica</b> y transitiva. Ordena cosas, pero no necesariamente todas.</p>
      <p>«Divide a» en los enteros positivos es uno: <i>a</i> | <i>a</i>; si <i>a</i> | <i>b</i> y <i>b</i> | <i>a</i>, entonces <i>a</i> = <i>b</i>; y si <i>a</i> | <i>b</i> y <i>b</i> | <i>c</i>, entonces <i>a</i> | <i>c</i>.</p>
      <p>Un <b>diagrama de Hasse</b> dibuja un orden parcial de forma compacta: cada elemento es un punto, y una arista sube de <i>a</i> a <i>b</i> cuando <i>a</i> está debajo de <i>b</i> sin nada en medio. Los lazos (reflexividad) y los atajos (transitividad) se omiten, porque pueden deducirse. La figura muestra los divisores de ${M.TOP}, ${set(M.DIVS)}, con ${M.COVERS.length} aristas: ${M.COVERS.map(([a, b]) => `${a}–${b}`).join(', ')}.</p>
      <p>Dos elementos son <b>comparables</b> si uno está debajo del otro. Aquí ${M.INCOMPARABLE.map(([a, b]) => `${a} and ${b}`).join(', ')} no lo son: ninguno divide al otro. Eso es lo que hace <i>parcial</i> al orden. Una <b>cadena</b> es un conjunto de elementos comparables dos a dos, como ${M.CHAINS[0].join(' | ')} y ${M.CHAINS[1].join(' | ')}, que se recorre en la figura.</p>
      <p>Un <b>orden total</b> hace comparable cada par, como ≤ en los enteros. Los órdenes parciales modelan prerrequisitos: una tarea puede comenzar cuando todo lo que está debajo de ella está hecho, y un <b>ordenamiento topológico</b> enlista los elementos en un orden que los respeta a todos.</p>
    `,
    cam: cam('poset'), lit: 'chain', look: {}, scene: 'poset',
    fig: "Divisores de 12",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  openA: { text: `Conjunto A: los múltiplos de 2 en U.`, facts: () => [['A', set(M.A)], ['|A|', M.A.length]] },
  openB: { text: `Conjunto B: los múltiplos de 3 en U.`, facts: () => [['B', set(M.B)], ['|B|', M.B.length]] },
  elements: { text: "Los doce elementos de U, cada uno en su región: solo A, ambos, solo B o ninguno.", facts: () => [["en ambos", set(M.INTER)], ["en ninguno", set(M.members(M.OPS[3][2]))]] },
  opsA: { text: "Conjunto A: los múltiplos de 2.", facts: () => [['|A|', M.A.length]] },
  opsB: { text: "Conjunto B: los múltiplos de 3.", facts: () => [['|B|', M.B.length]] },
  result: { text: "Los miembros de la operación mostrada, elevados e iluminados.", facts: s => { const o = M.OPS[M.opsAt(at(s, 'ops')).k]; return [[o[1], `${o[0]} = ${set(M.members(o[2]))}`], ['size', M.members(o[2]).length]]; } },
  domain: { text: "El dominio: cada elemento tiene exactamente una flecha de salida.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][1].length]] },
  codomain: { text: "El contradominio. Rojo: recibe más de una flecha, o ninguna.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][2].length]] },
  arrows: { text: "Las flechas de la función.", facts: s => { const f = M.FUNCS[M.funcsAt(at(s, 'funcs')).k]; return [['kind', f[0]], ['one-to-one', yes(M.injective(f))], ['onto', yes(M.surjective(f))]]; } },
  list: { text: "Una supuesta lista de todas las sucesiones binarias infinitas (se muestran los primeros seis dígitos de las primeras seis). La diagonal está iluminada en rojo.", facts: () => [['diagonal', M.DIAG.join('') + '…']] },
  flipped: { text: "La diagonal con todos los dígitos invertidos: difiere de la sucesión i en el dígito i, así que no está en la lista.", facts: () => [["sucesión nueva", M.FLIP + '…']] },
  classes: { text: `Las clases de equivalencia de la congruencia módulo ${M.MOD}: los números con residuo 0, 1 y 2.`, facts: () => M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]) },
  numbers: { text: "Los números del 0 al 11, cada uno en su única clase.", facts: s => { const k = Math.min(M.equivAt(at(s, 'equiv')).k, M.EQ_SET.length - 1); return [['now', `${k} → [${k % M.MOD}]`]]; } },
  hasse: { text: `El diagrama de Hasse de los divisores de ${M.TOP} con la divisibilidad: subir por una arista significa «divide a».`, facts: () => [['elements', M.DIVS.length], ['edges', M.COVERS.length]] },
  chain: { text: "Una cadena: un conjunto de elementos tales que cada dos son comparables.", facts: s => [['chain', M.CHAINS[M.posetAt(at(s, 'poset')).c].join(' | ')]] },
};
