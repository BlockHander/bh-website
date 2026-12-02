// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const a1 = M.observed(1), a50 = M.observed(0.5);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Estereoquímica", sub: "las moléculas y sus imágenes especulares",
    body: `
      <p class="lede">Tus manos son imágenes especulares, y ningún giro hará que una mano izquierda quepa en un guante derecho. Muchas moléculas son iguales: mismos átomos, mismos enlaces, y aun así son dos compuestos distintos.</p>
      <p>La figura muestra el bromoclorofluorometano, CHFClBr, y su reflejo. El de la derecha gira continuamente; en ningún ángulo coincide con el de la izquierda.</p>
      <p>Estos pares huelen y saben distinto, y actúan de manera diferente como fármacos, porque las enzimas y los receptores con los que se encuentran son quirales. Este capítulo trata de la quiralidad y los estereocentros, cómo nombrarlos R o S, la actividad óptica, las moléculas con dos estereocentros (diastereómeros y compuestos meso) y los isómeros cis–trans de los alquenos.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'right', look: {}, scene: 'mirror',
    fig: "CHFClBr y su imagen especular",
  },
  {
    kicker: '4.1', title: "Quiralidad", sub: "imágenes especulares no superponibles",
    body: `
      <p class="lede">Una molécula es <b>quiral</b> si no se puede superponer con su imagen especular. Las dos formas especulares son <b>enantiómeros</b>.</p>
      <p>La causa usual es un <b>estereocentro</b> (centro quiral): un carbono sp³ unido a cuatro grupos distintos. El carbono del CHFClBr tiene H, F, Cl y Br. Intercambia dos grupos cualesquiera y obtienes el enantiómero.</p>
      <p>Una molécula con un <b>plano de simetría</b> (un plano que la corta en dos mitades que son reflejo una de la otra) es <b>aquiral</b>, superponible con su imagen. El CH<sub>2</sub>ClBr tiene dos H idénticos, así que un plano que pasa por C, Cl y Br es un plano de simetría: un solo compuesto, sin enantiómero.</p>
      <p>Los enantiómeros tienen idénticos puntos de ebullición, puntos de fusión, densidades y solubilidades en disolventes comunes. Se diferencian solo en cómo interactúan con otras cosas quirales: la luz polarizada en un plano (4.3) y las moléculas quirales como las enzimas. La (R)-carvona huele a menta verde, y la (S)-carvona, a alcaravea.</p>
      <p><b>Cómo encontrar estereocentros.</b> Busca carbonos sp³ con cuatro grupos distintos. Los carbonos CH<sub>2</sub>, CH<sub>3</sub> y sp² nunca son estereocentros. Compara grupos completos, no solo el primer átomo: en el butan-2-ol, el C2 lleva H, OH, CH<sub>3</sub> y CH<sub>2</sub>CH<sub>3</sub>, cuatro grupos distintos.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 28 }, lit: 'plane', look: {}, scene: 'mirror',
    fig: "Enantiómeros del CHFClBr",
  },
  {
    kicker: '4.2', title: "Cómo nombrar los estereocentros: R y S", sub: "las reglas de Cahn–Ingold–Prelog",
    body: `
      <p class="lede">Cada estereocentro se rotula <b>R</b> o <b>S</b> con las reglas de Cahn–Ingold–Prelog (CIP).</p>
      <ol>
        <li><b>Ordena los cuatro grupos</b> por el número atómico del átomo unido al estereocentro: mayor número, mayor prioridad. Para el butan-2-ol: primero el O (${M.Z.O}), al final el H (${M.Z.H}).</li>
        <li><b>Desempata</b> un átomo más allá. El primer carbono del etilo lleva (C, H, H); el del metilo, (H, H, H): en el primer punto de diferencia el C gana al H, así que el etilo queda por encima del metilo.</li>
        <li><b>Los dobles enlaces cuentan dos veces</b>: el C=O se trata como un C unido a dos O.</li>
        <li><b>Gira la molécula</b> para que la prioridad más baja (4) apunte hacia atrás, lejos de ti, y sigue 1 → 2 → 3. En sentido horario es <b>R</b> (<i>rectus</i>, derecha); en sentido antihorario es <b>S</b> (<i>sinister</i>, izquierda).</li>
      </ol>
      <p>En la figura el H (azul) apunta hacia dentro de la página. OH → etilo → metilo va en sentido antihorario: <b>(${M.CIP.label})-butan-2-ol</b>.</p>
      <p><b>Atajo.</b> Si la prioridad más baja apunta hacia ti, sigue el recorrido como siempre e invierte la respuesta. En un dibujo de cuña y línea punteada, intercambiar dos grupos cualesquiera cambia R por S.</p>
      <p>R y S provienen de una regla de nomenclatura; no dicen nada sobre hacia dónde un compuesto hace girar la luz. El (S)-butan-2-ol es (+); otros compuestos S son (−).</p>`,
    cam: { target: [ST.cip, 0, 0], az: 0, el: 0, dist: 26 }, lit: 'sweep', look: {}, scene: 'cip',
    fig: "Asignación del (S)-butan-2-ol",
  },
  {
    kicker: '4.3', title: "Actividad óptica", sub: "girar el plano de la luz",
    body: `
      <p class="lede">Un compuesto quiral hace girar el plano de la luz polarizada. Los enantiómeros lo giran la misma cantidad en sentidos opuestos: en sentido horario es (+), dextrógiro; en sentido antihorario (−), levógiro.</p>
      <p>Un <b>polarímetro</b> mide la rotación observada α. Depende de cuánta muestra atraviesa la luz, así que se informa como la <b>rotación específica</b>:</p>
      <div class="eq">${tex(String.raw`[\alpha] = \frac{\alpha}{l\,c} \qquad (l \text{ in dm},\ c \text{ in g/mL})`)}</div>
      <p>El (S)-butan-2-ol tiene [α] de cerca de +${M.ROT.spec}° puro. En un tubo de ${M.ROT.l} dm del líquido puro (densidad ${M.ROT.d} g/mL): α = ${M.ROT.spec} × ${M.ROT.l} × ${M.ROT.d} = +${a1.toFixed(1)}°. La figura dibuja el giro cuatro veces más grande para que pueda verse.</p>
      <p>Una mezcla 50:50 de enantiómeros, una <b>mezcla racémica</b>, no hace girar la luz en absoluto. Una mezcla con más de uno tiene un <b>exceso enantiomérico</b>:</p>
      <div class="eq">${tex(String.raw`ee = \frac{\alpha_\text{observed}}{\alpha_\text{pure}} \times 100\% = \%\,\text{major} - \%\,\text{minor}`)}</div>
      <p>75% S y 25% R es 50% ee, y gira la luz la mitad: +${a50.toFixed(1)}° en el mismo tubo.</p>`,
    cam: { target: [ST.polar, 0, 0], az: 24, el: 16, dist: 26 }, lit: 'light', look: {}, scene: 'polar',
    fig: "Un polarímetro",
  },
  {
    kicker: '4.4', title: "Diastereómeros y compuestos meso", sub: "dos estereocentros",
    body: `
      <p class="lede">Una molécula con <i>n</i> estereocentros tiene como máximo 2<sup><i>n</i></sup> estereoisómeros. El ácido tartárico tiene dos, así que como máximo ${M.maxStereo(2)}: RR, SS, RS y SR.</p>
      <ul>
        <li><b>(R,R) y (S,S)</b> son imágenes especulares: enantiómeros. El ácido tartárico natural, de las uvas, es (R,R).</li>
        <li><b>(R,S) y (S,R)</b> resultan ser el mismo compuesto. Sus dos mitades son imágenes especulares una de la otra, así que toda la molécula tiene un plano de simetría interno (rojo): es aquiral aunque tiene estereocentros. Eso es un <b>compuesto meso</b>. El ácido tartárico tiene tres estereoisómeros, no cuatro.</li>
        <li>(R,R) y meso son estereoisómeros que no son imágenes especulares: <b>diastereómeros</b>.</li>
      </ul>
      <p>Los diastereómeros, a diferencia de los enantiómeros, tienen propiedades físicas distintas: puntos de fusión, solubilidades, espectros de RMN. Se pueden separar por medios ordinarios. Así se <b>resuelve</b> una mezcla racémica: se hace reaccionar con un enantiómero de un compuesto quiral para formar dos diastereómeros, se separan y se retira de nuevo el compañero quiral.</p>
      <p><b>La prueba.</b> Compara los rótulos de dos estereoisómeros: si todos los centros están invertidos (RR frente a SS), son enantiómeros; si algunos pero no todos están invertidos (RR frente a RS), son diastereómeros.</p>`,
    cam: { target: [ST.tart, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'mesoplane', look: {}, scene: 'tart',
    fig: "Los tres ácidos tartáricos",
  },
  {
    kicker: '4.5', title: "Estereoisómeros de alquenos: cis, trans, E y Z", sub: "no hay giro alrededor de un doble enlace",
    body: `
      <p class="lede">Un enlace π no puede torcerse sin romperse (1.2), así que los grupos de un C=C quedan fijos de un lado o del otro.</p>
      <p>El but-2-eno existe como dos compuestos. <b>cis</b>: metilos del mismo lado (p. eb. ${M.BUTENE[0].bp} °C). <b>trans</b>: lados opuestos (p. eb. ${M.BUTENE[1].bp} °C). Son diastereómeros: estereoisómeros que no son imágenes especulares.</p>
      <p>Un alqueno tiene isómeros cis–trans solo si cada carbono del doble enlace lleva dos grupos distintos. El propeno (CH<sub>3</sub>CH=CH<sub>2</sub>) no los tiene: un carbono tiene dos H.</p>
      <p>Para alquenos con tres o cuatro grupos distintos, cis y trans son ambiguos. El sistema <b>E/Z</b> usa en su lugar las prioridades CIP: ordena los dos grupos de cada carbono. Si los dos grupos de mayor prioridad están del mismo lado, <b>Z</b> (<i>zusammen</i>, juntos); en lados opuestos, <b>E</b> (<i>entgegen</i>, opuestos). El cis-but-2-eno es (Z)-but-2-eno.</p>
      <p>Los anillos también tienen isomería cis–trans: el cis-1,2-dimetilciclohexano tiene ambos metilos en la misma cara del anillo (3.5).</p>`,
    cam: { target: [ST.ez, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'cisbutene', look: {}, scene: 'ez',
    fig: "cis- y trans-but-2-eno",
  },
];

export const PLATES = {
  left: { text: "Bromoclorofluorometano. El carbono (rojo) lleva cuatro átomos distintos: un estereocentro.", facts: () => [['groups', "H, F, Cl, Br"], ['label', 'R']] },
  right: { text: "Su imagen especular, girando. Oriente como la oriente, al menos dos de sus átomos están donde la izquierda tiene átomos distintos.", facts: s => [['turned', `${((M.mirrorTurn(M.tOf(s, 'mirror')) * 180 / Math.PI) % 360).toFixed(0)}°`], ['label', 'S']] },
  plane: { text: "El espejo. Cada átomo de la derecha es el reflejo de uno de la izquierda.", facts: () => [] },
  butanol: { text: "(S)-Butan-2-ol, girado para que el C–H (azul) apunte directamente lejos de ti.", facts: () => M.CIP.names.map((n, k) => [`priority ${k + 1}`, n]) },
  sweep: { text: "Las flechas siguen la prioridad 1 → 2 → 3. En sentido antihorario, con el 4 hacia atrás: S.", facts: () => [['direction', 'counterclockwise'], ['label', M.CIP.label]] },
  away: { text: "El grupo de menor prioridad, H, apuntando lejos del observador, como exige la regla.", facts: () => [["número atómico", `${M.Z.H}`]] },
  tube: { text: "Un tubo de 1 dm con el líquido. La luz entra polarizada en un plano.", facts: () => [['l', `${M.ROT.l} dm`], ["c (puro)", `${M.ROT.d} g/mL`]] },
  mols: { text: "Las moléculas de la muestra: S (centros grises) y R (centros azules) en la proporción de esta muestra.", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')); return [['sample', x.name], ['ee', `${Math.abs(100 * x.ee).toFixed(0)}%`]]; } },
  light: { text: "El plano de polarización, girado al pasar la luz por la muestra quiral (dibujado 4× para que sea visible).", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')), a = M.observed(x.ee); return [["α observada", `${a < -0.01 ? '−' : '+'}${Math.abs(a).toFixed(1)}°`]]; } },
  rrtart: { text: "Ácido (2R,3R)-tartárico: quiral. La forma natural.", facts: () => [['stereocenters', "2 (rojo)"], ['labels', "R, R"]] },
  sstart: { text: "Ácido (2S,3S)-tartárico: el enantiómero del (R,R).", facts: () => [['labels', "S, S"]] },
  mesotart: { text: "Ácido meso-tartárico, dibujado eclipsado para que se vea su plano de simetría. Dos estereocentros, pero aquiral.", facts: () => [['labels', "R, S"], ["ópticamente activo", 'no']] },
  mesoplane: { text: "El plano de simetría interno: la mitad de arriba se refleja sobre la mitad de abajo.", facts: () => [] },
  cisbutene: { text: "cis-But-2-eno, (Z): ambos metilos (rojo) del mismo lado del doble enlace.", facts: () => [['bp', `${M.BUTENE[0].bp} °C`]] },
  transbutene: { text: "trans-But-2-eno, (E): metilos en lados opuestos.", facts: () => [['bp', `${M.BUTENE[1].bp} °C`]] },
};
