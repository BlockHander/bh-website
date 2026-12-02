// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.SHELF, R = M.ROD, Fo = M.FOS, Tr = M.TRUSS, St = M.STOOL, B = M.BEAM;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [FLAT, EDGE, IB] = M.SECTIONS;
const thDeg = Tr.th * 180 / Math.PI;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Estructuras", sub: "cómo soportan la carga los productos",
    body: `
      <p class="lede">Un estante, una silla, el cuadro de una bicicleta y una botella son estructuras: llevan cargas hasta el suelo sin romperse ni doblarse demasiado.</p>
      <p>Este capítulo sigue una carga a través de una estructura. Clasifica las <b>cargas</b> en estáticas y dinámicas, muertas y vivas, y nombra las cinco <b>fuerzas</b> que producen dentro de los miembros. Mide lo que hacen esas fuerzas con el <b>esfuerzo</b>, la <b>deformación unitaria</b> y el <b>módulo de Young</b>, e incorpora un <b>factor de seguridad</b>.</p>
      <p>Luego mira la forma: las estructuras de <b>armazón</b>, de <b>cascarón</b> y de <b>masa</b>, por qué los <b>triángulos</b> vuelven rígidos los armazones, cómo hallar las fuerzas en una <b>armadura</b> sencilla, por qué una viga de <b>sección en I</b> es más rígida que una tabla del mismo peso y cómo elige quien diseña una estructura para un producto.</p>`,
    cam: { target: [ST.loads, 3, 0], az: 16, el: 16, dist: 46 }, lit: 'books', look: {}, scene: 'loads',
    fig: "Un estante bajo carga",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Cargas", sub: "estáticas y dinámicas, muertas y vivas",
    body: `
      <p class="lede">Una <b>carga</b> es una fuerza que una estructura tiene que soportar. Las cargas se clasifican de dos maneras: según si cambian y según de dónde vienen.</p>
      ${tbl(['load', "qué es", "sobre este estante"], [
        ["<b>estática</b>", "constante, o que cambia tan despacio que se puede tratar como constante", "la tabla y los libros que están sobre ella"],
        ["<b>dinámica</b>", "cambia rápido: impactos, vibración, ráfagas de viento, cargas en movimiento", "una caja que cae sobre él"],
        ["<b>muerta</b>", "el peso propio de la estructura y todo lo que está fijo a ella: siempre está ahí", `la tabla, ${S.m} kg`],
        ["<b>viva</b>", "cargas que van y vienen: personas, contenido, nieve, vehículos", `libros, ${S.books} kg`],
      ])}
      <p>El estante de ${S.L} m pesa ${S.m} kg, una carga muerta de ${S.m} × ${M.G} = ${f(S.Wd, 1)} N. ${S.books} kg de libros agregan una carga viva de ${f(S.Wl, 1)} N. Con los libros centrados, cada ménsula empuja hacia arriba con la mitad del total:</p>
      <div class="eq">${tex(String.raw`R = \frac{W_\text{dead} + W_\text{live}}{2} = \frac{${f(S.Wd, 1)} + ${f(S.Wl, 1)}}{2} = ${f(S.R, 1)}\ \text{N}`)}</div>
      <p>Una carga aplicada de golpe es dinámica: una caja de ${S.box} kg (${f(S.Wb, 1)} N) que se suelta justo al tocar el estante lo dobla <b>el doble</b> al principio que la misma caja bajada con suavidad, como si pesara ${f(S.peak, 1)} N, antes de asentarse en su valor estático. Si se deja caer desde una altura, golpea todavía más fuerte. Por eso quienes diseñan multiplican las cargas vivas por un factor dinámico.</p>`,
    cam: { target: [ST.loads, 3.2, 0], az: 0, el: 10, dist: 40 }, lit: 'dropbox', look: {}, scene: 'loads',
    fig: "Cargas muertas, vivas y dinámicas en un estante",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Fuerzas en los elementos", sub: "tensión, compresión, cortante, torsión, flexión",
    body: `
      <p class="lede">Dentro de una estructura, las cargas producen fuerzas internas en cada <b>miembro</b>. Hay cinco tipos.</p>
      ${tbl(['force', "qué hace", 'examples'], M.FORCES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Los miembros suelen nombrarse por la fuerza que soportan: un <b>tirante</b> está en tensión, un <b>puntal</b> en compresión. Los tirantes pueden ser delgados, incluso cables, porque un miembro jalado no puede pandearse; los puntales deben ser robustos o estar arriostrados, porque un miembro esbelto en compresión se arquea hacia un lado y se <b>pandea</b> mucho antes de que el material mismo se aplaste.</p>
      <p>La <b>flexión</b> combina los dos primeros. En la viga de la figura, la cara superior se acorta en compresión y la cara inferior se estira en tensión; a medio camino, a lo largo del <b>eje neutro</b>, no hay ninguna de las dos. Por eso el material lejos del eje neutro hace la mayor parte del trabajo, un hecho que la sección en I aprovecha más adelante en el capítulo.</p>`,
    cam: { target: [ST.forces, 2.8, 0], az: 6, el: 10, dist: 52 }, lit: 'bending', look: {}, scene: 'forces',
    fig: "Las cinco fuerzas",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Esfuerzo, deformación y rigidez", sub: "σ = F/A, ε = ΔL/L, E = σ/ε",
    body: `
      <p class="lede">Dos varillas del mismo material, una gruesa y una delgada, soportan la misma carga de manera muy distinta. El <b>esfuerzo</b> elimina el tamaño: es la fuerza sobre cada milímetro cuadrado de sección.</p>
      <p>Una varilla de aluminio para colgar, de ${R.d} mm y ${R.L / 1000} m de largo, soporta ${R.F} N:</p>
      <div class="eq">${tex(String.raw`A = \frac{\pi d^2}{4} = \frac{\pi (${R.d})^2}{4} = ${f(R.A, 1)}\ \text{mm}^2, \qquad \sigma = \frac{F}{A} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p>La <b>deformación unitaria</b> es el estiramiento como fracción de la longitud, ε = Δ<i>L</i>/<i>L</i>. Mientras el material es elástico, el esfuerzo y la deformación son proporcionales, y su razón es el <b>módulo de Young</b> <i>E</i>, la rigidez del material. Para el aluminio <i>E</i> ≈ ${R.E} GPa = ${R.E * 1000} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\sigma}{E} = \frac{${f(R.sigma, 1)}}{${R.E * 1000}} = ${f(R.eps * 1000, 3)}\times10^{-3}, \qquad \Delta L = \varepsilon L = ${f(R.eps * 1000, 3)}\times10^{-3}\times${R.L} = ${f(R.dL, 2)}\ \text{mm}`)}</div>
      <p>En la gráfica la varilla sube por una recta de pendiente <i>E</i>. Su <b>límite de fluencia</b>, de unos ${R.sy} MPa, es donde termina la recta: si se cargara más allá, la varilla se quedaría estirada al quitar la carga.</p>`,
    cam: { target: [ST.stress - 1.4, 4.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rod', look: {}, scene: 'stress',
    fig: "Una varilla colgante y su recta de esfuerzo–deformación",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Factor de seguridad", sub: "diseñar muy por debajo de la falla",
    body: `
      <p class="lede">Las cargas reales son mayores de lo esperado, los materiales tienen defectos y los cálculos simplifican. Por eso una estructura se diseña para fallar solo con varias veces su carga de trabajo. La razón es el <b>factor de seguridad</b>:</p>
      <div class="eq">${tex(String.raw`\text{FoS} = \frac{\text{failure stress}}{\text{working stress}} = \frac{\text{failure load}}{\text{working load}}`)}</div>
      <p>Para la varilla de ${R.d} mm, FS = ${R.sy} ÷ ${f(R.sigma, 1)} = <b>${f(Fo.now, 2)}</b>. Si el planteamiento pide un factor de ${Fo.need}, el esfuerzo de trabajo puede ser como máximo ${R.sy} ÷ ${Fo.need} = ${f(R.sy / Fo.need, 1)} MPa, así que la varilla necesita</p>
      <div class="eq">${tex(String.raw`A \ge \frac{F \times \text{FoS}}{\sigma_y} = \frac{${R.F}\times${Fo.need}}{${R.sy}} = ${f(Fo.Areq, 1)}\ \text{mm}^2 \;\Rightarrow\; d \ge ${f(Fo.dreq, 2)}\ \text{mm}`)}</div>
      <p>La siguiente medida comercial es de ${Fo.d2} mm: esfuerzo ${f(Fo.s2, 1)} MPa, FS ${f(Fo.fos2, 2)}.</p>
      ${tbl(['use', "factor de seguridad típico"], M.FOS_TYPICAL)}
      <p>Un factor mayor cuesta material, masa y dinero; uno menor exige mejores datos, pruebas y control de calidad. Los aviones pueden usar factores bajos porque sus cargas y materiales se conocen e inspeccionan con mucha precisión.</p>`,
    cam: { target: [ST.fos - 1, 3.6, 0], az: 0, el: 6, dist: 40 }, lit: 'margin', look: {}, scene: 'fos',
    fig: "Esfuerzo de trabajo frente al límite elástico",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "Armazón, cascarón y masa", sub: "tres maneras de soportar una carga",
    body: `
      <p class="lede">Las estructuras, naturales y artificiales, soportan las cargas de una de tres maneras, y muchos productos las combinan.</p>
      ${tbl(['structure', "cómo soporta la carga", 'examples'], M.KINDS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <ul>
        <li>Los <b>armazones</b> usan poco material: las cargas corren por miembros esbeltos hasta las uniones. Son ligeros y fáciles de hacer con tubo, varilla y perfiles comerciales, pero cada unión debe diseñarse.</li>
        <li>Los <b>cascarones</b> son delgados y curvos; la curva reparte la carga por toda la piel, así que una lámina delgada se vuelve rígida. Sirven para productos moldeados y prensados (botellas, cascos, carrocerías), pero son débiles ante una carga puntual aguda y pueden pandearse o abollarse.</li>
        <li>Las estructuras de <b>masa</b> dependen de su propio peso para resistir el volcamiento y el deslizamiento. Son sencillas y duraderas, pero pesadas, y usan mucho material.</li>
      </ul>
      <p>Un auto combina una carrocería de cascarón con un armazón de largueros y pilares; el soporte de un monitor es una base de masa bajo un brazo de armazón.</p>`,
    cam: { target: [ST.kinds, 2.4, 0], az: 10, el: 16, dist: 56 }, lit: 'frame', look: {}, scene: 'kinds',
    fig: "Un armazón, un cascarón y una masa",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Triangulación", sub: "por qué los armazones se hacen de triángulos",
    body: `
      <p class="lede">Un rectángulo de miembros unidos con pasadores no es una estructura sino un <b>mecanismo</b>: si se empuja de lado, se inclina hasta volverse un paralelogramo (se <b>desploma</b>), porque sus ángulos pueden cambiar mientras cada miembro conserva su longitud.</p>
      <p>Un <b>triángulo</b> no puede hacer eso. Tres lados de longitud fija fijan los tres ángulos, así que un triángulo de miembros articulados es rígido. Añadir un tirante <b>diagonal</b> convierte el cuadrado en dos triángulos, y la carga lateral se soporta ahora a lo largo de la diagonal como un empuje o un jalón en lugar de doblar las uniones.</p>
      <p>En la figura los dos armazones reciben la misma carga lateral. El cuadrado se inclina hasta ${M.RACK}°; el armazón arriostrado no se mueve.</p>
      <p>La triangulación está en todas partes: el diamante del cuadro de una bicicleta (dos triángulos), el arriostramiento cruzado de una estantería o un andamio, los tirantes de un portón, las armaduras de techo, la celosía de una grúa. Una unión rígida (soldada o pegada) también puede evitar el desplome, pero entonces tiene que resistir la flexión, así que necesita más material que un tirante.</p>`,
    cam: { target: [ST.triang + 0.6, 2.8, 0], az: 0, el: 8, dist: 40 }, lit: 'diagonal', look: {}, scene: 'triang',
    fig: "Un cuadrado que se desploma y uno arriostrado que no puede",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "Una armadura sencilla", sub: "encontrar las fuerzas en sus elementos",
    body: `
      <p class="lede">Una <b>armadura</b> es un armazón triangulado cuyos miembros soportan solo tensión o compresión. Las fuerzas de una sencilla se obtienen del equilibrio de fuerzas en cada unión.</p>
      <p>Dos cabios de ${f(Tr.raft, 1)} m de largo se unen a ${Tr.h} m sobre un tirante de ${Tr.L} m de largo, así que cada cabio sube con un ángulo θ tal que tan θ = ${Tr.h} ÷ ${Tr.L / 2} (θ = ${f(thDeg, 1)}°, sen θ = ${f(Math.sin(Tr.th), 2)}, cos θ = ${f(Math.cos(Tr.th), 2)}). Del vértice cuelga una carga <i>P</i> = ${Tr.P} kN.</p>
      <p>Por simetría cada apoyo empuja hacia arriba con <i>P</i>/2 = ${f(Tr.R, 1)} kN. En una unión de apoyo, la parte vertical del cabio debe equilibrar esa reacción:</p>
      <div class="eq">${tex(String.raw`F_\text{rafter}\sin\theta = \frac{P}{2} \;\Rightarrow\; F_\text{rafter} = \frac{${f(Tr.R, 1)}}{${f(Math.sin(Tr.th), 2)}} = ${f(Tr.Fr, 1)}\ \text{kN (compression)}`)}</div>
      <p>y su parte horizontal la equilibra el tirante:</p>
      <div class="eq">${tex(String.raw`F_\text{tie} = F_\text{rafter}\cos\theta = ${f(Tr.Fr, 1)}\times${f(Math.cos(Tr.th), 2)} = ${f(Tr.Ft, 1)}\ \text{kN (tension)}`)}</div>
      <p>Los cabios empujan las uniones (flechas hacia ellas); el tirante jala (flechas que se alejan). Cada fuerza de un miembro es mayor que la parte de la carga que le toca, aquí ${f(Tr.Fr / Tr.R, 2)} veces mayor: cuanto más plano es el techo, menor es sen θ y mayores son las fuerzas. El tirante podría ser una varilla de acero; los cabios, en compresión, deben resistir el pandeo y se hacen más peraltados.</p>`,
    cam: { target: [ST.truss, 3, 0], az: 0, el: 6, dist: 34 }, lit: 'rafters', look: {}, scene: 'truss',
    fig: "Una armadura de dos cabios bajo carga",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "Vigas y perfiles en I", sub: "el mismo material, con una forma que lo hace rígido",
    body: `
      <p class="lede">Una viga soporta cargas a través de un hueco al flexionarse. Cuánto se flexiona depende de su material (<i>E</i>), su claro y la <b>forma de su sección</b>, medida por el <b>segundo momento de área</b> <i>I</i>.</p>
      <p><i>I</i> crece con el cuadrado de la distancia de cada porción de material al eje neutro. El material cercano a las caras superior e inferior, donde el esfuerzo de flexión es mayor, cuenta más; el material cercano al centro apenas ayuda. Para un rectángulo de ancho <i>b</i> y peralte <i>h</i>, <i>I</i> = <i>bh</i>³/12, así que duplicar el peralte hace una viga ocho veces más rígida.</p>
      <p>La figura dobla tres vigas de aluminio, cada una con los mismos ${FLAT.area} mm² de sección (y por lo tanto la misma masa), sobre un claro de ${B.L} mm bajo ${B.F} N:</p>
      ${tbl(['section', "<i>I</i> (mm⁴)", "más rígida que la plana", "deflexión (mm)"], M.SECTIONS.map(s => [s.n, s.I.toLocaleString('en-US'), `${r0(s.ratio)}×`, f(s.d, 2)]))}
      <p>usando δ = <i>FL</i>³/(48<i>EI</i>). Poner la tabla de canto la hace ${r0(EDGE.ratio)} veces más rígida; la sección en I pone la mayor parte de su área en dos <b>patines</b> lejos del eje, unidos por un <b>alma</b> delgada, y es ${r0(IB.ratio)} veces más rígida todavía sin material extra. Las secciones de caja y los tubos funcionan igual y además resisten la torsión, y por eso los armazones usan tubo.</p>`,
    cam: { target: [ST.beams - 1, 3.3, 0], az: 20, el: 14, dist: 42 }, lit: 'ibeam', look: {}, scene: 'beams',
    fig: "Tres vigas con la misma área",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "Cómo elegir una estructura", sub: "un banco de campamento",
    body: `
      <p class="lede">Elegir una estructura significa hacer coincidir cómo soporta la carga con lo que debe hacer el producto: las cargas (y cómo varían), la masa, el tamaño, el costo, los materiales y procesos disponibles y cómo lo maneja el usuario.</p>
      <p>Un banco de campamento debe sostener a un adulto, ser ligero de cargar y plegarse a poco volumen. Un <b>armazón</b> le conviene: tres patas de tubo de aluminio, trianguladas por el asiento, con un asiento de <b>textil</b> que solo soporta tensión. Tres patas siempre quedan firmes en terreno disparejo.</p>
      <p>Revisemos las patas para un usuario de ${St.m} kg que se sienta con fuerza, duplicando la carga por un instante (un factor dinámico de ${St.dyn}). Cada pata se inclina ${St.ang}° respecto de la vertical:</p>
      <div class="eq">${tex(String.raw`F_\text{leg} = \frac{${St.dyn}\times${St.m}\times${M.G}}{${St.legs}\cos ${St.ang}^\circ} = ${r0(St.leg)}\ \text{N}, \qquad \sigma = \frac{${r0(St.leg)}}{${f(St.A, 1)}\ \text{mm}^2} = ${f(St.sigma, 1)}\ \text{MPa}`)}</div>
      <p>para un tubo de ${St.D} mm con una pared de ${St.t} mm. Frente a los ${R.sy} MPa del aluminio eso es un factor de seguridad de unos ${r0(St.fos)} al aplastamiento; el límite real es el pandeo de las patas esbeltas y la resistencia de las uniones, que se probarían con un prototipo.</p>
      <ul>
        <li><b>Armazón</b>: ligero, se pliega plano, barato con tubo comercial; las uniones necesitan diseño.</li>
        <li><b>Cascarón</b>: un banco de plástico moldeado, apilable y de una sola pieza, pero voluminoso de cargar.</li>
        <li><b>Masa</b>: un asiento de tronco macizo: estable y sencillo, mucho más pesado para cargarlo.</li>
      </ul>`,
    cam: { target: [ST.choose, 3.6, 0], az: 24, el: 16, dist: 30 }, lit: 'legs', look: {}, scene: 'choose',
    fig: "Un banco de tres patas bajo una persona sentada",
  },
];

const load = s => { const a = M.shelfAt(M.U(s, 'loads')); return S.Wd + S.Wl * a.books + S.Wb * a.ring; };
export const PLATES = {
  shelf: { text: `La tabla del estante: ${S.L} m de largo, ${S.m} kg. Su peso es una carga muerta, repartida a lo largo de ella.`, facts: s => [["carga muerta", `${f(S.Wd, 1)} N`], ["total ahora", `${r0(load(s))} N`]] },
  brackets: { text: "Dos ménsulas llevan el estante a la pared y al piso.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  deadload: { text: "Carga muerta: el peso propio de la estructura. Nunca cambia.", facts: () => [['board', `${f(S.Wd, 1)} N`]] },
  books: { text: "Carga viva: los libros. Se ponen y se quitan.", facts: () => [['books', `${f(S.Wl, 1)} N`]] },
  dropbox: { text: "Una caja que se deja caer es una carga dinámica: el estante se pasa al doble de la flexión estática y luego se asienta.", facts: s => [['box', `${f(S.Wb, 1)} N`], ['peak', `${f(S.peak, 1)} N`], ['now', `${r0(S.Wb * M.shelfAt(M.U(s, 'loads')).ring)} N`]] },
  reactions: { text: "Las ménsulas empujan hacia arriba con la mitad de la carga total cada una.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  ...Object.fromEntries(M.FORCES.map(([n, d, e]) => [n, { text: `${cap(n)} ${d}.`, facts: () => [['examples', e]] }])),
  rod: { text: `Una varilla de aluminio para colgar, de ${R.d} mm de diámetro. Su estiramiento está dibujado 200 veces mayor.`, facts: s => { const F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return [['F', `${r0(F)} N`], ['σ', `${f(sg, 1)} MPa`], ['ΔL', `${f(sg / (R.E * 1000) * R.L, 2)} mm`]]; } },
  beamtop: { text: "La viga de la que cuelga la varilla.", facts: () => [] },
  weight: { text: "La carga sobre la varilla.", facts: () => [['maximum', `${R.F} N`]] },
  ssline: { text: "Esfuerzo contra deformación: una recta de pendiente E hasta el límite de fluencia.", facts: () => [['E', `${R.E} GPa`], ['yield', `${R.sy} MPa`]] },
  working: { text: "Esfuerzo de trabajo, F/A, en cada varilla con la misma carga.", facts: () => [[`${R.d} mm`, `${f(R.sigma, 1)} MPa`], [`${Fo.d2} mm`, `${f(Fo.s2, 1)} MPa`]] },
  margin: { text: "El margen entre el esfuerzo de trabajo y la fluencia. FS = fluencia ÷ esfuerzo de trabajo.", facts: () => [[`${R.d} mm`, `FoS ${f(Fo.now, 2)}`], [`${Fo.d2} mm`, `FoS ${f(Fo.fos2, 2)}`]] },
  yieldline: { text: "El límite de fluencia del aluminio 6061-T6 (típico).", facts: () => [['σ_y', `${R.sy} MPa`]] },
  need: { text: `El mayor esfuerzo de trabajo que mantiene un factor de seguridad de ${Fo.need}.`, facts: () => [['limit', `${f(R.sy / Fo.need, 1)} MPa`], ["varilla más pequeña", `${f(Fo.dreq, 2)} mm`]] },
  sections: { text: "Las dos varillas vistas de frente. El área crece con el cuadrado del diámetro.", facts: () => [[`${R.d} mm`, `${f(R.A, 1)} mm²`], [`${Fo.d2} mm`, `${f(Fo.A2, 1)} mm²`]] },
  ...Object.fromEntries(M.KINDS.map(([n, d, e]) => [n, { text: `Una estructura ${n}: ${d}.`, facts: () => [['examples', e]] }])),
  kload: { text: "Una carga que se presiona sobre cada estructura por turnos.", facts: s => [['on', M.KINDS[M.cycle(s, 'kinds', 3).k][0]]] },
  square: { text: "Cuatro miembros y cuatro uniones articuladas: puede cambiar de forma sin que ningún miembro cambie de longitud.", facts: s => [['lean', `${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°`]] },
  braced: { text: "El mismo cuadrado dividido en dos triángulos. Conserva su forma.", facts: () => [['lean', '0°']] },
  diagonal: { text: "El tirante diagonal: un miembro vuelve rígido el armazón. Empujado en este sentido es un puntal; en el otro, un tirante a tensión.", facts: () => [] },
  push: { text: "La misma carga lateral sobre ambos armazones.", facts: () => [] },
  rafters: { text: "Los cabios llevan la carga hasta los apoyos en compresión.", facts: s => [['force', `${f(Tr.Fr * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN C`], ["a carga máxima", `${f(Tr.Fr, 1)} kN`]] },
  tie: { text: "El tirante mantiene unidos los pies de los cabios, en tensión.", facts: s => [['force', `${f(Tr.Ft * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN T`], ["a carga máxima", `${f(Tr.Ft, 1)} kN`]] },
  supports: { text: "Un pasador en un extremo y un rodillo en el otro, para que la armadura se pueda dilatar libremente.", facts: s => [['each', `${f(Tr.R * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  apexload: { text: "La carga en el vértice.", facts: s => [['P', `${f(Tr.P * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  ...Object.fromEntries(M.SECTIONS.map(x => [x.k, { text: `${cap(x.n)}: ${x.area} mm² de sección.`, facts: () => [['I', `${x.I.toLocaleString('en-US')} mm⁴`], ['deflection', `${f(x.d, 2)} mm`]] }])),
  bsupports: { text: "Apoyos bajo cada extremo de cada viga.", facts: () => [['span', `${B.L} mm`]] },
  bload: { text: "La misma carga en el centro de cada viga.", facts: () => [['F', `${B.F} N`]] },
  legs: { text: `Tres patas de tubo de aluminio, ${St.D} mm × ${St.t} mm, en compresión.`, facts: s => [["por pata ahora", `${r0(St.W * M.sitAt(M.U(s, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`], ['design', `${r0(St.leg)} N`]] },
  seat: { text: "Un asiento de textil en tensión entre las patas.", facts: () => [] },
  sitter: { text: `Una persona de ${St.m} kg. Sentarse con fuerza duplica brevemente la carga.`, facts: s => [["carga ahora", `${r0(St.W * M.sitAt(M.U(s, 'choose')))} N`]] },
};
