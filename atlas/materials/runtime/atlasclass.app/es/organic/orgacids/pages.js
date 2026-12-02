// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const P = M.PKA, N = M.NAME;
const m = x => (x < 0 ? '−' : '') + Math.abs(x);
const ratio = (a, b) => { const x = 10 ** (P[a] - P[b]), e = 10 ** (Math.floor(Math.log10(x)) - 1); return (Math.round(x / e) * e).toLocaleString('en-US'); };   // two significant figures

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Ácidos y bases", sub: "a dónde va un protón, y por qué",
    body: `
      <p class="lede">La mayoría de las reacciones orgánicas comienzan con un protón que se mueve o un par de electrones que busca un átomo. La química ácido-base es el caso más sencillo de ambos, y el lugar donde se aprende a predecir hacia dónde va una reacción.</p>
      <p>La figura muestra al ácido acético cediendo su protón al hidróxido. Dos flechas curvas lo dicen todo: el par libre de la base toma el H, y los electrones del enlace O–H se quedan en el oxígeno del ácido como una carga negativa.</p>
      <p>Este capítulo trata de los ácidos y bases de Brønsted con flechas curvas, la escala de p<i>K</i><sub>a</sub> y cómo leer un equilibrio a partir de ella, los cuatro factores que hacen fuerte a un ácido (el átomo, la resonancia, la inducción y el orbital), y los ácidos y bases de Lewis.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'arrows', look: {}, scene: 'transfer',
    fig: "Un protón que pasa del ácido a la base",
  },
  {
    kicker: '2.1', title: "Ácidos de Brønsted y flechas curvas", sub: "donadores, aceptores y el par que se mueve",
    body: `
      <p class="lede">Un ácido de Brønsted cede un protón, H<sup>+</sup>; una base de Brønsted toma uno, con un par libre.</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_3COOH + OH^- \rightleftharpoons CH_3COO^- + H_2O}`)}</div>
      <p>El ácido se convierte en su <b>base conjugada</b> (acetato), y la base en su <b>ácido conjugado</b> (agua). Cada transferencia de protón se dibuja con dos flechas curvas:</p>
      <ol>
        <li>del par libre de la base al H que se toma;</li>
        <li>del enlace H–A hacia A, que se queda con ambos electrones.</li>
      </ol>
      <p>La cola de una flecha siempre parte de electrones, un par libre o un enlace, nunca de un átomo ni de un protón. La punta señala adónde va el par. Cuenta las cargas después: el oxígeno que se quedó con el par ahora tiene tres pares libres y un enlace, carga formal −1.</p>
      <p>Las moléculas orgánicas son ácidos y bases en muchos sitios. Un oxígeno carbonílico, el enlace π de un alqueno, incluso un C–H junto a un carbonilo pueden tomar o ceder un protón en las condiciones adecuadas. Las flechas funcionan igual cada vez.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 27 }, lit: 'base', look: {}, scene: 'transfer',
    fig: "Ácido acético e hidróxido",
  },
  {
    kicker: '2.2', title: "pKa y el sentido del equilibrio", sub: "cuesta abajo hacia el ácido más débil",
    body: `
      <p class="lede">Mientras más fuerte es un ácido, más cede su protón y más bajo es su p<i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log K_a`)}</div>
      <p>Una unidad de p<i>K</i><sub>a</sub> es un factor de diez. El ácido acético (${P.acetic}) es unas 10<sup>${Math.round(P.ethanol - P.acetic)}</sup> veces más fuerte que el etanol (${P.ethanol}); la escalera de la figura va del HCl (${m(P.HCl)}) al metano (cerca de ${P.CH4}).</p>
      <p>Toda reacción ácido-base tiene un ácido en cada lado. El equilibrio favorece el lado con el <b>ácido más débil</b> (p<i>K</i><sub>a</sub> más alto), y</p>
      <div class="eq">${tex(String.raw`K_{eq} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})}`)}</div>
      <p>Para el ácido acético con hidróxido: ${tex.inline(String.raw`K = 10^{${P.water} - ${P.acetic}} = 10^{${M.logK('acetic', 'water').toFixed(2)}}`)}, esencialmente completa. El ion amiduro (NH<sub>2</sub><sup>−</sup>, del NH<sub>3</sub>, ${P.NH3}) puede tomar el protón del etino (${P.ethyne}); el hidróxido no, porque el agua (${P.water}) es un ácido más fuerte que el etino.</p>
      <p>La misma regla dice que la base más fuerte está del lado del ácido más fuerte: la base conjugada de un ácido débil es una base fuerte.</p>`,
    cam: { target: [ST.scale + 1.5, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pair', look: {}, scene: 'scale',
    fig: "La escalera de pKa",
  },
  {
    kicker: '2.3', title: "El átomo que sostiene la carga", sub: "la electronegatividad a lo largo del periodo, el tamaño hacia abajo",
    body: `
      <p class="lede">Para juzgar un ácido, mira su base conjugada: mientras más estable es el A<sup>−</sup>, más fuerte es el HA. Lo primero que hay que ver es el átomo que lleva la carga negativa.</p>
      <p><b>A lo largo de un periodo</b>, decide la electronegatividad. Un átomo más electronegativo sostiene mejor una carga negativa:</p>
      <table class="data"><tr><th></th>${M.ROW.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.ROW.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>electronegatividad del átomo</td>${M.ROW.map(r => `<td>${r.EN}</td>`).join('')}</tr></table>
      <p><b>Hacia abajo en un grupo</b>, decide el tamaño, y gana sobre la electronegatividad. Un ion más grande reparte su carga en más volumen:</p>
      <table class="data"><tr><th></th>${M.GROUP.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.GROUP.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>radio de A<sup>−</sup> (pm)</td>${M.GROUP.map(r => `<td>${r.r}</td>`).join('')}</tr></table>
      <p>El flúor es el átomo más electronegativo, y sin embargo el HF (${P.HF}) es el más débil de los halogenuros de hidrógeno: el F<sup>−</sup> es pequeño y su carga está concentrada. Lo mismo ocurre con O y S: los tioles (RSH, p<i>K</i><sub>a</sub> cercano a 10) son ácidos más fuertes que los alcoholes.</p>
      <p>Regla mnemotécnica para los cuatro factores, en orden de importancia: <b>Á</b>tomo, <b>R</b>esonancia, <b>I</b>nducción, <b>O</b>rbital (ARIO).</p>`,
    cam: { target: [ST.ario + 0.3, 1.6, 0], az: 0, el: 4, dist: 36 }, lit: 'this', look: {}, scene: 'ario',
    fig: "pKa a lo largo del periodo 2 y hacia abajo por el grupo 17",
  },
  {
    kicker: '2.4', title: "Resonancia", sub: "una carga compartida es una carga aliviada",
    body: `
      <p class="lede">El etanol, el fenol y el ácido acético pierden un protón de un O–H. Sus p<i>K</i><sub>a</sub> son ${P.ethanol}, ${P.phenol} y ${P.acetic}: un intervalo de más de ${Math.floor(P.ethanol - P.acetic)} potencias de diez, solo por la resonancia.</p>
      <ul>
        <li><b>Etóxido</b>, CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>: no hay sistema π junto al oxígeno. La carga se queda en un solo átomo.</li>
        <li><b>Fenóxido</b>, C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>: el par libre del oxígeno se empuja hacia el anillo. La resonancia pone la carga en el oxígeno y en los dos carbonos orto y el carbono para.</li>
        <li><b>Acetato</b>: la carga se reparte por igual entre dos oxígenos (1.3). El oxígeno sostiene una carga negativa mejor que el carbono, así que este reparto vale más que el del fenóxido.</li>
      </ul>
      <p>Mientras más átomos comparten la carga, y más electronegativos son, más estable es la base y más fuerte es el ácido. El ácido acético es unas ${ratio('phenol', 'acetic')} veces más fuerte que el fenol, y el fenol unas ${ratio('ethanol', 'phenol')} veces más fuerte que el etanol.</p>
      <p>La resonancia es la razón por la que los ácidos carboxílicos son los ácidos de la química orgánica, y por la que un C–H junto a un carbonilo (p<i>K</i><sub>a</sub> de cerca de ${P.acetone} en la acetona) es ácido: su base conjugada pone la carga en el oxígeno (capítulo 11).</p>`,
    cam: { target: [ST.reso, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'q2', look: {}, scene: 'reso',
    fig: "Etóxido, fenóxido y acetato",
  },
  {
    kicker: '2.5', title: "Inducción y orbital", sub: "atracción a través de los enlaces; carácter s",
    body: `
      <p class="lede">Un átomo electronegativo cercano atrae densidad electrónica a través de los enlaces σ hacia sí. Esa atracción, la <b>inducción</b>, reparte la carga negativa de la base conjugada un poco más.</p>
      <table class="data"><tr><th>ácido</th><th>p<i>K</i><sub>a</sub></th></tr>${M.INDUCT.map(I => `<tr><td>${N[I.k]}</td><td>${P[I.k]}</td></tr>`).join('')}</table>
      <p>Cada cloro vuelve más fuerte al ácido: el ácido tricloroacético es unas ${ratio('acetic', 'cl3acetic')} veces más fuerte que el ácido acético. La inducción decae rápido con la distancia; un cloro a tres o cuatro carbonos de distancia casi no importa.</p>
      <p><b>El orbital.</b> Cuando la carga está en un carbono, lo que importa es el orbital que contiene el par libre. Un orbital sp tiene 50% de carácter s, y está más cerca del núcleo que un sp² (33%) o un sp³ (25%):</p>
      <table class="data"><tr><th>ácido</th><th>orbital del anión</th><th>p<i>K</i><sub>a</sub></th></tr>${M.ORBITAL.map(o => `<tr><td>${N[o.k]}</td><td>${o.hyb} (${o.s}% s)</td><td>cerca de ${P[o.k]}</td></tr>`).join('')}</table>
      <p>Por eso el H de un alquino terminal puede ser retirado por el ion amiduro, NH<sub>2</sub><sup>−</sup>, y el de un alqueno no (capítulo 6).</p>`,
    cam: { target: [ST.induct, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pull', look: {}, scene: 'induct',
    fig: "Cloros que atraen en el ácido acético",
  },
  {
    kicker: '2.6', title: "Ácidos y bases de Lewis", sub: "pares de electrones, sin ningún protón",
    body: `
      <p class="lede">Una <b>base de Lewis</b> dona un par de electrones; un <b>ácido de Lewis</b> acepta uno. Toda base de Brønsted es una base de Lewis, y el H<sup>+</sup> es un ácido de Lewis entre muchos.</p>
      <p>El trifluoruro de boro, BF<sub>3</sub>, tiene solo seis electrones de valencia en el boro y un orbital p vacío. El par libre del amoniaco lo llena y forma un enlace B–N: el boro pasa de trigonal plano a tetraédrico, con cargas formales B −1 y N +1.</p>
      <p>Ácidos de Lewis que aparecen una y otra vez:</p>
      <ul>
        <li>BF<sub>3</sub>, AlCl<sub>3</sub> y FeBr<sub>3</sub>, que activan halógenos y cloruros de acilo para la sustitución aromática (capítulo 8);</li>
        <li>iones metálicos como el Mg<sup>2+</sup> de los reactivos de Grignard y el Li<sup>+</sup>, que se coordinan a los oxígenos carbonílicos;</li>
        <li>los <b>carbocationes</b>, carbono con tres enlaces y un orbital p vacío (capítulos 5 y 6).</li>
      </ul>
      <p>En el lenguaje de los mecanismos, la base de Lewis es el <b>nucleófilo</b> (“amante del núcleo”, rico en electrones) y el ácido de Lewis, el <b>electrófilo</b> (pobre en electrones). Casi toda reacción polar de este libro es un nucleófilo que ataca a un electrófilo, dibujada con una flecha curva del par del nucleófilo hacia el electrófilo.</p>`,
    cam: { target: [ST.lewis, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'lp', look: {}, scene: 'lewis',
    fig: "El BF₃ aceptando el par libre del amoniaco",
  },
];

export const PLATES = {
  acid: { text: "Ácido acético, CH₃COOH. Su hidrógeno del O–H es el ácido: la base conjugada, el acetato, reparte su carga entre dos oxígenos.", facts: () => [['pKa', `${P.acetic}`]] },
  base: { text: "Hidróxido, HO⁻: un par libre en un oxígeno con carga negativa, buscando el protón.", facts: () => [["su ácido conjugado", `agua, pKa ${P.water}`]] },
  charge: { text: "La carga negativa, en el hidróxido antes de la transferencia y en el oxígeno del acetato después.", facts: s => [['on', M.xferU(M.tOf(s, 'transfer')).hop > 0.5 ? "O del acetato" : "O del hidróxido"]] },
  arrows: { text: "Flecha 1: del par libre del hidróxido al H. Flecha 2: del enlace O–H al oxígeno del ácido, que se queda con el par.", facts: () => [['arrows', '2'], ["enlaces formados", "O–H en el agua"], ["enlaces rotos", "O–H en el ácido"]] },
  ladder: { text: "Ácidos ordenados por pKa. Más bajo es más fuerte. Las bases conjugadas van al revés: la base de un ácido alto en la escalera es fuerte.", facts: () => M.LADDER.map(k => [N[k], m(P[k])]) },
  pair: { text: "El ácido en cada lado de la ecuación. La flecha va del ácido más fuerte al más débil: hacia donde va el equilibrio.", facts: s => { const p = M.pairNow(M.tOf(s, 'scale')); return [["ácido de la izquierda", `${N[p.left]}, ${m(P[p.left])}`], ["ácido de la derecha", `${N[p.right]}, ${m(P[p.right])}`], ["log K", m(+M.logK(p.left, p.right).toFixed(2))]]; } },
  bars: { text: "pKa de los hidruros sencillos a lo largo del periodo 2 (C, N, O, F) y hacia abajo por el grupo 17 (F, Cl, Br, I).", facts: () => M.ARIO.map(a => [N[a.k], m(P[a.k])]) },
  this: { text: "El ácido iluminado y su base conjugada dibujada a escala. Hacia abajo en el grupo 17 el anión crece, su carga se reparte y el ácido se fortalece.", facts: s => { const a = M.arioNow(M.tOf(s, 'ario')); return [['acid', N[a.k]], ["base conjugada", a.base], ['pKa', m(P[a.k])]]; } },
  ethoxide: { text: "Etóxido: la carga en un oxígeno, sin adónde ir.", facts: () => [["pKa del etanol", `${P.ethanol}`]] },
  phenoxide: { text: "Fenóxido: la carga repartida del oxígeno a los carbonos orto y para del anillo.", facts: () => [["pKa del fenol", `${P.phenol}`]] },
  acetate: { text: "Acetato: la carga repartida por igual entre dos oxígenos.", facts: () => [["pKa del ácido acético", `${P.acetic}`]] },
  q0: { text: "La carga del etóxido, toda en el oxígeno.", facts: () => [["átomos que la comparten", '1']] },
  q1: { text: "La carga del fenóxido: el oxígeno y tres carbonos del anillo (orto, orto, para) en las estructuras de resonancia.", facts: () => [["átomos que la comparten", '4']] },
  q2: { text: "La carga del acetato: la mitad en cada oxígeno.", facts: () => [["átomos que la comparten", "2, ambos O"]] },
  chloro: { text: "Ácido acético con 0 a 3 cloros en el carbono junto al grupo carboxilo.", facts: s => { const I = M.indNow(M.tOf(s, 'induct')); return [['acid', N[I.k]], ['pKa', `${P[I.k]}`]]; } },
  pull: { text: "Cada enlace C–Cl está polarizado hacia el cloro. La atracción pasa por los enlaces σ y quita densidad al carboxilato, estabilizando su carga.", facts: s => [['chlorines', `${M.indNow(M.tOf(s, 'induct')).n}`]] },
  pka: { text: "pKa con 0, 1, 2 y 3 cloros.", facts: () => M.INDUCT.map(I => [N[I.k], `${P[I.k]}`]) },
  adduct: { text: "Trifluoruro de boro y amoniaco, antes y después de formarse el enlace B–N. El boro pasa de plano a tetraédrico.", facts: () => [["B antes", "6 electrones de valencia, sp²"], ["B después", "sp³, carga formal −1"], ["N después", "cuatro enlaces, carga formal +1"]] },
  lp: { text: "El par libre del nitrógeno, los electrones de la base de Lewis. La flecha curva lo lleva al orbital p vacío del boro.", facts: () => [['donor', "N (base de Lewis, nucleófilo)"], ['acceptor', "B (ácido de Lewis, electrófilo)"]] },
};
