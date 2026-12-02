// The chapter, page by page (IB Chemistry Structure 3.1, HL: transition elements): text on the left, and for the figure
// on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = el => M.P3.find(p => p.el === el), D = el => M.DROW.find(d => d.el === el);
const H2O = M.CR[1], NH3 = M.CR[2];
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} \\times 10^{${e}}`; };
const E575 = M.H_PLANCK * M.C_LIGHT / (H2O.nm * 1e-9);

export const PAGES = [
  {
    kicker: "Capítulo 12", title: "Elementos de transición", sub: "subniveles, complejos y color",
    body: `
      <p class="lede">Los elementos de transición son los metales del bloque d cuyos átomos o iones tienen un subnivel d parcialmente lleno. Esa única característica explica por qué tienen varios estados de oxidación, forman iones complejos, producen compuestos coloridos y a menudo son magnéticos.</p>
      <p>En la figura, un ion de cobre(II) reúne seis moléculas de agua, cada una de las cuales le cede un par de electrones. Luego cuatro iones cloruro ocupan su lugar, y después un ion de plata sujeta dos moléculas de amoniaco: tres iones complejos, tres formas.</p>
      <p>Este capítulo, para Química del IB en nivel superior, empieza con la evidencia de los subniveles en las primeras energías de ionización, y luego sigue la primera fila del bloque d: sus configuraciones electrónicas, sus estados de oxidación, sus iones complejos, por qué esos complejos tienen color y por qué algunos de ellos son atraídos hacia un campo magnético.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'coordBonds', look: {}, scene: 'cplx',
    fig: "Tres iones complejos",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "Descensos en la energía de ionización", sub: "evidencia de los subniveles",
    body: `
      <p class="lede">A lo largo del periodo 3 la primera energía de ionización aumenta, porque la carga nuclear crece mientras los electrones que se extraen están en la misma capa. Pero cae dos veces: del magnesio al aluminio y del fósforo al azufre.</p>
      <p><b>Mg → Al</b> (${P("Mg").ie} → ${P('Al').ie} kJ mol<sup>−1</sup>, baja ${M.DIPS.Al}). Los electrones externos del magnesio son 3s<sup>2</sup>; el primer electrón que se extrae del aluminio es 3p<sup>1</sup>. El subnivel 3p tiene más energía que el 3s, y un electrón 3p está parcialmente apantallado por los electrones 3s, así que es más fácil de extraer.</p>
      <p><b>P → S</b> (${P('P').ie} → ${P('S').ie} kJ mol<sup>−1</sup>, baja ${M.DIPS.S}). El fósforo tiene 3p<sup>3</sup>, un electrón en cada orbital 3p. El cuarto electrón 3p del azufre debe aparearse en un orbital que ya está ocupado. La repulsión entre los electrones apareados hace que sea más fácil extraerlo.</p>
      <p>Ninguna de las dos caídas ocurriría si una capa fuera un solo nivel de energía. Son evidencia de que cada capa se divide en <b>subniveles</b> (s, p, d…) y de que cada subnivel es un conjunto de orbitales que contienen dos electrones cada uno. El mismo patrón aparece en el periodo 2, de Be a B y de N a O.</p>`,
    cam: { target: [ST.ie, 0.2, 0], az: 0, el: 6, dist: 28 }, lit: 'dips', look: {}, scene: 'ie',
    fig: "Periodo 3: sube, con dos descensos",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "La primera fila del bloque d", sub: "llenado de 3d después de 4s",
    body: `
      <p class="lede">Del escandio (<i>Z</i> = 21) al zinc (<i>Z</i> = 30), los electrones entran en el subnivel 3d, después de que el 4s se ha llenado: [Ar] 3d<sup>1</sup> 4s<sup>2</sup> para el Sc hasta [Ar] 3d<sup>10</sup> 4s<sup>2</sup> para el Zn.</p>
      <p>Dos átomos rompen el patrón. El cromo es ${M.config(D("Cr"))}, no 3d<sup>4</sup> 4s<sup>2</sup>, y el cobre es ${M.config(D("Cu"))}, no 3d<sup>9</sup> 4s<sup>2</sup>. Un subnivel 3d semilleno o lleno, con las energías de 3d y 4s tan cercanas, da la disposición de menor energía.</p>
      <p>Cuando estos átomos forman iones, <b>los electrones 4s se pierden primero</b>, porque una vez ocupado el 3d, el 4s es el subnivel externo de mayor energía:</p>
      <div class="eq">${tex(String.raw`\text{Fe: [Ar]}\,3d^6\,4s^2 \;\rightarrow\; \text{Fe}^{2+}\text{: [Ar]}\,3d^6 \;\rightarrow\; \text{Fe}^{3+}\text{: [Ar]}\,3d^5`)}</div>
      <p>Así, los iones de la primera fila solo difieren en cuántos electrones 3d tienen, y ese número, d<sup><i>n</i></sup>, decide su color y su magnetismo.</p>`,
    cam: { target: [ST.dblock, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'dBoxes', look: {}, scene: 'dblock',
    fig: "Del escandio al zinc",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "Qué hace a un elemento de transición", sub: "un subnivel d incompleto",
    body: `
      <p class="lede">Un <b>elemento de transición</b> tiene un subnivel d incompleto en su átomo o en uno de sus iones comunes.</p>
      <p>El escandio (3d<sup>1</sup>) cumple por su átomo, aunque su único ion, Sc<sup>3+</sup>, no tiene electrones d. El zinc no: su átomo es 3d<sup>10</sup> 4s<sup>2</sup> y su único ion, Zn<sup>2+</sup>, es 3d<sup>10</sup>. Los compuestos de zinc son blancos y el zinc tiene un solo estado de oxidación.</p>
      <p>El subnivel d incompleto da las propiedades características:</p>
      <ul><li><b>estados de oxidación variables</b> (página siguiente);</li>
      <li><b>iones complejos</b>, con ligandos unidos al ion metálico;</li>
      <li><b>compuestos coloridos</b>, por transiciones de electrones entre orbitales d desdoblados;</li>
      <li><b>actividad catalítica</b>: Fe en el proceso de Haber, V<sub>2</sub>O<sub>5</sub> en el proceso de contacto, Ni en la hidrogenación, MnO<sub>2</sub> que descompone el H<sub>2</sub>O<sub>2</sub>;</li>
      <li><b>propiedades magnéticas</b>, por electrones d desapareados.</li></ul>
      <p>Como otros metales, también son densos, duros y de alto punto de fusión, con electrones deslocalizados tanto de 4s como de 3d.</p>`,
    cam: { target: [ST.dblock + 1.0, -0.8, 0], az: 0, el: 6, dist: 20 }, lit: 'zinc', look: {}, scene: 'dblock',
    fig: "El zinc, la excepción",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "Estados de oxidación variables", sub: "electrones 4s y 3d, de energía cercana",
    body: `
      <p class="lede">Los subniveles 4s y 3d tienen energías cercanas, así que un elemento de transición puede perder distinto número de electrones para formar iones o compuestos estables: tiene varios estados de oxidación.</p>
      <p>Todos muestran +2, por la pérdida de los dos electrones 4s (excepto el escandio, que siempre es +3). Del escandio al manganeso, el estado de oxidación máximo es igual al número total de electrones 4s y 3d: Sc +3, Ti +4, V +5, Cr +6, Mn +7. Después del manganeso la carga nuclear creciente retiene con más fuerza a los electrones 3d, y el estado máximo común baja.</p>
      <p>Los estados de oxidación altos suelen aparecer en óxidos y oxoaniones, donde el metal está unido al oxígeno: el Mn es +7 en MnO<sub>4</sub><sup>−</sup> y el Cr es +6 en Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>.</p>
      <p><b>Ejemplo.</b> En KMnO<sub>4</sub>: el K es +1 y cada O es −2, así que</p>
      <div class="eq">${tex(String.raw`+1 + x + 4(-2) = 0 \quad\Rightarrow\quad x = +7`)}</div>`,
    cam: { target: [ST.ox, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'ox',
    fig: "Estados de oxidación, de Sc a Zn",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "Iones complejos", sub: "ligandos y enlaces de coordinación",
    body: `
      <p class="lede">Un <b>ion complejo</b> es un ion metálico central unido a moléculas o iones que lo rodean, llamados <b>ligandos</b>. Cada ligando tiene un par libre, que cede a un orbital vacío del ion metálico y forma un <b>enlace de coordinación</b> (un enlace covalente dativo).</p>
      <p>Los ligandos son bases de Lewis y el ion metálico es un ácido de Lewis. Ligandos comunes: H<sub>2</sub>O, NH<sub>3</sub>, Cl<sup>−</sup>, OH<sup>−</sup>, CN<sup>−</sup>.</p>
      <p>El <b>número de coordinación</b> es el número de enlaces de coordinación con el ion metálico. Determina la forma: 6 es octaédrica, como en [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>; 4 es tetraédrica o plana cuadrada, como en [CuCl<sub>4</sub>]<sup>2−</sup>; 2 es lineal, como en [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>.</p>
      <p>La carga de un complejo es la carga del ion metálico más las cargas de los ligandos. <b>Ejemplo.</b> [Fe(CN)<sub>6</sub>]<sup>3−</sup>:</p>
      <div class="eq">${tex(String.raw`x + 6(-1) = -3 \quad\Rightarrow\quad x = +3`)}</div>
      <p>Así que contiene hierro(III). En [CuCl<sub>4</sub>]<sup>2−</sup>, ${M.CPLX[1].charge} = <i>x</i> + 4(−1), así que el cobre es +${M.oxOf(M.CPLX[1])}, como en [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>, donde los ligandos de agua son neutros.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'metalIon', look: {}, scene: 'cplx',
    fig: "Entran ligandos, salen ligandos",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "El desdoblamiento de los orbitales d", sub: "los ligandos crean dos niveles de energía",
    body: `
      <p class="lede">En un ion libre los cinco orbitales d tienen la misma energía. En un complejo, los pares de electrones de los ligandos repelen a los electrones d, y repelen a unos orbitales más que a otros, así que los orbitales d se <b>desdoblan</b> en dos niveles.</p>
      <p>En un complejo octaédrico, dos orbitales apuntan directamente a los ligandos y suben de energía; tres apuntan entre ellos y bajan. La diferencia entre los niveles es la energía de desdoblamiento, Δ<sub>o</sub>.</p>
      <p>Si el nivel inferior tiene un electrón y el superior tiene lugar, un electrón puede ser promovido al absorber un fotón cuya energía coincida con la diferencia: <i>E</i> = <i>hc</i>/λ. La figura muestra el Cr<sup>3+</sup> (d<sup>3</sup>).</p>
      <p><b>Ejemplo.</b> [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> absorbe con mayor intensidad a unos ${f(H2O.nm)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \frac{(6.63\times10^{-34})(3.00\times10^{8})}{${f(H2O.nm)}\times10^{-9}} = ${sci(E575)}\ \text{J} \\ \Delta_o &= ${sci(E575)} \times 6.02\times10^{23} = ${f(M.kJ(H2O.nm))}\ \text{kJ mol}^{-1}\end{aligned}`)}</div>
      <p>Un ion sin electrones d (Sc<sup>3+</sup>, d<sup>0</sup>) o con un subnivel d lleno (Zn<sup>2+</sup>, Cu<sup>+</sup>, d<sup>10</sup>) no puede hacer esta transición, así que sus compuestos son incoloros o blancos.</p>`,
    cam: { target: [ST.split - 3.2, 0, 0], az: 0, el: 6, dist: 18 }, lit: 'gap', look: {}, scene: 'split',
    fig: "Cinco orbitales se convierten en dos niveles",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "El color de los complejos", sub: "lo que se absorbe y lo que se ve",
    body: `
      <p class="lede">Un complejo absorbe la luz cuya longitud de onda tiene una energía que coincide con Δ<sub>o</sub>. El color que vemos es la luz que queda: el <b>color complementario</b> del absorbido, opuesto a él en el círculo cromático.</p>
      <p>El [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> absorbe cerca de ${f(H2O.nm)} nm, en el amarillo, así que su disolución se ve violeta. El [Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> absorbe cerca de ${f(NH3.nm)} nm, en el azul, así que se ve amarillo anaranjado. El [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> absorbe en el naranja y el rojo, por eso las disoluciones de cobre(II) son azules.</p>
      <p>Las parejas en el círculo: rojo y verde, naranja y azul, amarillo y violeta. Un desdoblamiento mayor significa un fotón de mayor energía, una longitud de onda absorbida más corta y un color visto más hacia el lado rojo-naranja-amarillo.</p>
      <p>Solo la luz en el intervalo visible, de unos 400 a 700 nm, importa para el color. Cuando el desdoblamiento es tan grande que la absorción pasa al ultravioleta, como en el [Cr(CN)<sub>6</sub>]<sup>3−</sup> a unos ${f(M.CR[3].nm)} nm, solo se absorbe el borde del violeta y el compuesto se ve amarillo pálido.</p>`,
    cam: { target: [ST.split + 2.5, -0.5, 0], az: 0, el: 6, dist: 18 }, lit: 'wheel', look: {}, scene: 'split',
    fig: "Absorbido y visto",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "La serie espectroquímica", sub: "lo que fija el tamaño del desdoblamiento",
    body: `
      <p class="lede">La energía de desdoblamiento, y por tanto el color, depende de tres cosas: el metal, su estado de oxidación y los ligandos.</p>
      <ul><li><b>El metal:</b> distintas cargas nucleares y tamaños de orbital d dan distintos desdoblamientos.</li>
      <li><b>El estado de oxidación:</b> una carga mayor atrae más a los ligandos, que entonces repelen más a los electrones d, y el desdoblamiento es mayor. Los complejos de Fe<sup>3+</sup> se desdoblan más que los de Fe<sup>2+</sup> con los mismos ligandos.</li>
      <li><b>Los ligandos:</b> los ligandos con mayor densidad de carga, o que pueden interactuar con más fuerza con los orbitales d, los desdoblan más.</li></ul>
      <p>La <b>serie espectroquímica</b> ordena los ligandos de campo débil (Δ pequeña) a campo fuerte (Δ grande):</p>
      <div class="eq">${tex(String.raw`\text{I}^- < \text{Br}^- < \text{S}^{2-} < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{SCN}^- < \text{NH}_3 < \text{CN}^- < \text{CO}`)}</div>
      <p>La figura da al Cr<sup>3+</sup> seis de cada ligando por turno, siguiendo la serie: F<sup>−</sup>, H<sub>2</sub>O, NH<sub>3</sub>, CN<sup>−</sup>. Δ<sub>o</sub> crece de ${f(M.kJ(M.CR[0].nm))} a ${f(M.kJ(M.CR[3].nm))} kJ mol<sup>−1</sup>, y la longitud de onda absorbida se acorta de unos ${f(M.CR[0].nm)} nm a ${f(M.CR[3].nm)} nm.</p>
      <p>Cambiar los ligandos cambia el color: añadir amoniaco al [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> azul da el [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup> azul violáceo intenso, porque el NH<sub>3</sub> desdobla los orbitales d más que el H<sub>2</sub>O.</p>`,
    cam: { target: [ST.split - 1.3, -0.1, 0], az: 0, el: 6, dist: 29 }, lit: 'levels', look: {}, scene: 'split',
    fig: "Ligando por ligando",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "Magnetismo", sub: "electrones desapareados",
    body: `
      <p class="lede">Cada electrón se comporta como un imán diminuto. En un par, los dos espines son opuestos y se cancelan. Un átomo o ion con electrones <b>desapareados</b> tiene un momento magnético neto.</p>
      <p>Una sustancia <b>paramagnética</b> tiene electrones desapareados y es atraída hacia un campo magnético; cuantos más electrones desapareados, más fuerte es la atracción. Una sustancia <b>diamagnética</b> tiene todos sus electrones apareados y es repelida débilmente por un campo.</p>
      <p>Para contar los electrones d desapareados, llena primero los cinco orbitales d de uno en uno y luego aparea (regla de Hund, para los complejos de espín alto de aquí). El Mn<sup>2+</sup> (d<sup>5</sup>) tiene 5 electrones desapareados, el máximo posible; el Fe<sup>2+</sup> (d<sup>6</sup>) tiene 4; el Cu<sup>2+</sup> (d<sup>9</sup>) tiene 1. El Sc<sup>3+</sup> (d<sup>0</sup>) y el Zn<sup>2+</sup> (d<sup>10</sup>) no tienen ninguno y son diamagnéticos.</p>
      <p>El hierro, el cobalto y el níquel son <b>ferromagnéticos</b>: los electrones desapareados de átomos vecinos se alinean juntos en regiones llamadas dominios, así que estos metales pueden magnetizarse de forma permanente. El ferromagnetismo es propio del sólido; el paramagnetismo, de los átomos o iones separados.</p>`,
    cam: { target: [ST.magnet - 0.2, 0.4, 0], az: 0, el: 6, dist: 25 }, lit: 'sample', look: {}, scene: 'magnet',
    fig: "Atraído por los electrones desapareados",
  },
];

const tn = (s, k) => M.tOf(s, k);
export const PLATES = {
  ieGraph: { text: "Primeras energías de ionización de los elementos del periodo 3, del cuadernillo de datos.", facts: () => M.P3.map(p => [p.el, `${p.ie} kJ/mol`]) },
  dips: { text: "Las dos caídas: un electrón 3p tiene más energía que uno 3s (Mg → Al); un electrón 3p apareado es repelido por su compañero (P → S).", facts: () => [["Mg → Al", `−${M.DIPS.Al} kJ/mol`], ["P → S", `−${M.DIPS.S} kJ/mol`]] },
  ieMarker: { text: "El elemento en el que está el marcador ahora.", facts: s => { const p = M.P3[M.ieNow(tn(s, 'ie'))]; return [['element', p.el], ["primera EI", `${p.ie} kJ/mol`], ["electrones externos", `3s${p.s > 1 ? '²' : '¹'}${p.p ? ` 3p${'¹²³⁴⁵⁶'[p.p - 1]}` : ''}`]]; } },
  ieBoxes: { text: "Los orbitales 3s y 3p del elemento actual. El electrón rojo es el que extrae su primera ionización.", facts: () => [['3s', "un orbital"], ['3p', "tres orbitales, que se llenan primero de uno en uno"]] },
  tiles: { text: "La primera fila del bloque d, del escandio al zinc.", facts: () => [['Z', "21 a 30"]] },
  dMarker: { text: "El elemento en el que está el marcador ahora.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['element', `${d.el}, Z = ${d.Z}`], ['configuration', M.config(d)]]; } },
  dBoxes: { text: "Los orbitales 4s y 3d del átomo. En el cromo y el cobre un electrón 4s (rojo) ha pasado al 3d.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['4s', String(d.s)], ['3d', String(d.d)]]; } },
  zinc: { text: "Zinc: 3d¹⁰ en el átomo y en el Zn²⁺. No tiene un subnivel d incompleto, así que no es un elemento de transición.", facts: () => [['Zn²⁺', "[Ar] 3d¹⁰"], ['compounds', 'white']] },
  oxStates: { text: "Los estados de oxidación positivos comunes de cada elemento.", facts: () => M.DROW.map(d => [d.el, M.OX[d.el].map(o => `+${o}`).join(', ')]) },
  oxMax: { text: "El estado máximo común: sube de uno en uno hasta el +7 del manganeso, que usa los siete electrones 4s y 3d, y luego baja.", facts: () => [["Mn", "+7 en MnO₄⁻"]] },
  oxMarker: { text: "El elemento ahora, con sus estados en rojo.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'ox'))]; return [['element', d.el], ['states', M.OX[d.el].map(o => `+${o}`).join(', ')]]; } },
  metalIon: { text: "El ion metálico central. Acepta pares de electrones en orbitales vacíos: un ácido de Lewis.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['ion', `${C.metal}, +${M.oxOf(C)}`]]; } },
  coordBonds: { text: "Enlaces de coordinación (dativos): los dos electrones de cada enlace provienen del par libre del ligando.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [["enlaces ahora", String(C.n)]]; } },
  lig_oct: { text: "Seis ligandos de agua, octaédrico: [Cu(H₂O)₆]²⁺.", facts: () => [["número de coordinación", '6'], ['charge', "2+ (el agua es neutra)"]] },
  lig_tet: { text: "Cuatro ligandos cloruro, tetraédrico: [CuCl₄]²⁻.", facts: () => [["número de coordinación", '4'], ['charge', '+2 + 4(−1) = 2−']] },
  lig_lin: { text: "Dos ligandos de amoniaco, lineal: [Ag(NH₃)₂]⁺.", facts: () => [["número de coordinación", '2'], ['charge', '1+']] },
  freeIon: { text: "En un ion libre, los cinco orbitales d tienen la misma energía.", facts: () => [] },
  levels: { text: "En un complejo octaédrico: tres orbitales inferiores (t₂g) y dos superiores (e_g).", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['complex', R.html.replace(/<[^>]+>/g, '')], ['ligand', R.lig]]; } },
  gap: { text: "La energía de desdoblamiento Δo, determinada por el ligando.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [["Δo", `${M.kJ(R.nm).toFixed(0)} kJ/mol`], ['wavenumber', `${R.wn} cm⁻¹`]]; } },
  dElectrons: { text: "El Cr³⁺ tiene tres electrones d, uno en cada orbital t₂g. Al absorber un fotón, uno pasa a e_g.", facts: () => [['Cr³⁺', "[Ar] 3d³"]] },
  photon: { text: "La luz absorbida: fotones cuya energía es igual a Δo.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['wavelength', `≈ ${R.nm.toFixed(0)} nm`], ['band', M.WHEEL[M.band(R.nm)].hue]]; } },
  wheel: { text: "El círculo cromático: el color que se ve es el opuesto al color absorbido.", facts: () => M.WHEEL.map(b => [b.hue, `${b.lo}–${b.hi} nm`]) },
  solution: { text: "La disolución muestra el color complementario de la luz absorbida.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['absorbed', M.WHEEL[M.band(R.nm)].hue], ['seen', M.WHEEL[M.opposite(M.band(R.nm))].hue]]; } },
  magnetPoles: { text: "Un imán potente. Una muestra paramagnética es atraída hacia el campo entre sus polos.", facts: () => [] },
  sample: { text: "Una muestra de un compuesto del ion, colgada de un hilo: cuantos más electrones desapareados, más fuerte es la atracción.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['ion', I.ion], ['unpaired', String(M.unpaired(I.d))]]; } },
  magBoxes: { text: "Los cinco orbitales 3d del ion, llenados de uno en uno antes de aparear.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [["electrones d", String(I.d)], ['unpaired', String(M.unpaired(I.d))]]; } },
};
