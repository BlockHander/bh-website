// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const [CY, AC] = M.ENOL;
// by position in M.PKA (0 2,4-pentanedione, 1 ethyl acetoacetate, 2 diethyl malonate, 3 acetaldehyde, 4 acetone,
// 5 ethyl acetate), not by name: the names are translated on the localized pages
const pk = i => M.PKA[i].pKa;
const B = M.BASES;

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Enoles y enolatos", sub: "el carbono junto al C=O",
    body: `
      <p class="lede">Hasta ahora el carbono carbonílico ha sido el blanco. Este capítulo trata de su vecino, el <b>carbono α</b>: un H ahí es débilmente ácido, y quitarlo convierte al carbono α en un nucleófilo.</p>
      <p>La figura muestra el resultado más famoso, la reacción aldólica: un acetaldehído, en forma de enolato, se adiciona a otro. Dos moléculas pequeñas se convierten en una más grande, con un nuevo enlace C–C.</p>
      <p>El capítulo trata de los enoles, la acidez de los hidrógenos α, la alquilación, la reacción aldólica y la condensación de Claisen con los compuestos 1,3-dicarbonílicos que produce.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "Dos aldehídos se convierten en uno",
  },
  {
    kicker: '11.1', title: "Tautomería ceto–enólica", sub: "se mueve un H, un C=O se convierte en C=C",
    body: `
      <p class="lede">Un compuesto carbonílico con un hidrógeno α está en equilibrio con su <b>enol</b>: el H se ha movido al oxígeno, y el C=O se ha convertido en un C=C con un OH.</p>
      <p>Las dos formas son <b>tautómeros</b>, isómeros constitucionales que se interconvierten rápidamente. No son formas de resonancia: un átomo realmente se mueve. Un ácido o una base catalizan el cambio.</p>
      <p>En las cetonas sencillas gana por mucho la forma ceto: la ciclohexanona es solo cerca de ${CY.pct}% enol. Un 1,3-dicarbonilo es distinto: la 2,4-pentanodiona es ${AC.pct}% enol, porque el C=C está conjugado con el otro C=O y el OH forma un puente de hidrógeno con él.</p>
      <p>Incluso una traza de enol importa, porque el C=C del enol es rico en electrones: reacciona con electrófilos en el carbono α. La α-halogenación catalizada por ácido (Br<sub>2</sub> en ácido acético) transcurre así.</p>`,
    cam: { target: [ST.taut, 0.2, 0], az: 0, el: 6, dist: 26 }, lit: 'shift', look: {}, scene: 'taut',
    fig: "Acetona y su enol",
  },
  {
    kicker: '11.2', title: "Acidez de los hidrógenos α", sub: "el ion enolato",
    body: `
      <p class="lede">Quitar un hidrógeno α da un <b>enolato</b>. Su carga negativa se reparte entre el carbono α y el oxígeno por resonancia, y por eso ese C–H es ácido.</p>
      <p>Los hidrógenos α del acetaldehído tienen un pKa de cerca de ${pk(3)}, los de la acetona, ${pk(4)}, y los de un éster, cerca de ${pk(5)}. Un H entre dos grupos C=O es mucho más ácido: 2,4-pentanodiona ${pk(0)}, acetoacetato de etilo ${pk(1)}, malonato de dietilo ${pk(2)}. Ahí la carga se reparte entre dos oxígenos.</p>
      <p>¿Qué base usar? El hidróxido (agua, pKa ${B.water}) o el etóxido (etanol, ${B.ethanol}) producen solo un poco del enolato de una cetona sencilla. La diisopropilamida de litio, <b>LDA</b>, cuyo ácido tiene un pKa de ${B.diisopropylamine}, lo retira por completo:</p>
      <div class="eq">${tex(String.raw`K = 10^{\,\text{p}K_a(\text{base's acid}) - \text{p}K_a(\text{C–H})}`)}</div>`,
    cam: { target: [ST.acid, -1.4, 0], az: 0, el: 6, dist: 44 }, lit: 'thisone', look: {}, scene: 'acid',
    fig: "¿Qué tan ácido es el H en α?",
  },
  {
    kicker: '11.3', title: "Alquilación de un enolato", sub: "un nuevo enlace C–C por SN2",
    body: `
      <p class="lede">Un enolato tiene dos extremos nucleofílicos, C y O. Con un haluro de alquilo casi siempre se enlaza por el carbono, en una reacción SN2.</p>
      <p>La receta usual: LDA en THF para formar el enolato por completo, y luego un haluro de metilo o de alquilo primario. Los haluros secundarios y terciarios fallan, como en cualquier SN2: el enolato es una base fuerte y elimina en su lugar.</p>
      <p>Con una cetona asimétrica, el LDA retira más rápido el H del lado menos sustituido y menos impedido.</p>
      <p>En medio básico, los halógenos se adicionan al carbono α una y otra vez, porque cada halógeno vuelve más ácido el siguiente H. Una metilcetona con exceso de halógeno y NaOH llega hasta el final: la <b>reacción del haloformo</b> da un carboxilato y CHX<sub>3</sub>.</p>`,
    cam: { target: [ST.acid - 5.6, 0.6, 0], az: 0, el: 6, dist: 18 }, lit: 'ends', look: {}, scene: 'acid',
    fig: "Los dos extremos del enolato",
  },
  {
    kicker: '11.4', title: "La reacción aldólica", sub: "un enolato se adiciona a un carbonilo",
    body: `
      <p class="lede">Con un poco de base, parte de un aldehído se convierte en su enolato, y el enolato se adiciona al C=O de una molécula que sigue siendo aldehído. El producto tiene un OH en el carbono β: un β-hidroxialdehído, o <b>aldol</b>.</p>
      <p>El acetaldehído da 3-hidroxibutanal. El nuevo enlace une el carbono α de una molécula con el carbono carbonílico de la otra.</p>
      <p>La adición es reversible. En la mayoría de los aldehídos se favorece el aldol; en la mayoría de las cetonas se favorece la cetona de partida, pues el C=O de una cetona está más congestionado.</p>
      <p>Al calentar, con ácido o base, se elimina agua y se obtiene un compuesto carbonílico α,β-insaturado, aquí but-2-enal. Su C=C está conjugado con el C=O, así que la deshidratación impulsa hacia adelante incluso un aldol desfavorable. El aldol más la deshidratación es una <b>condensación aldólica</b>.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "Aldol, y luego sale agua",
  },
  {
    kicker: '11.5', title: "Condensación de Claisen", sub: "y los 1,3-dicarbonilos",
    body: `
      <p class="lede">La versión del aldol con ésteres: un enolato de éster se adiciona al C=O de un segundo éster, y el intermediario tetraédrico expulsa alcóxido. Dos acetatos de etilo con etóxido de sodio dan <b>acetoacetato de etilo</b>, un β-cetoéster.</p>
      <p>El CH<sub>2</sub> del producto queda entre dos grupos C=O (pKa ${pk(1)}), así que el etóxido (etanol, ${B.ethanol}) retira ese H casi por completo. Ese último paso empuja todo el equilibrio hacia adelante; el tratamiento ácido devuelve el producto neutro.</p>
      <p>Ese CH<sub>2</sub> ácido hace útiles a los 1,3-dicarbonilos. En la <b>síntesis con éster acetoacético</b>, el etóxido forma el enolato, un haluro de alquilo se adiciona en el C, y luego la hidrólisis y el calentamiento pierden CO<sub>2</sub>: el resultado es una metilcetona. La <b>síntesis con éster malónico</b> hace lo mismo a partir de malonato de dietilo y da un ácido carboxílico.</p>`,
    cam: { target: [ST.claisen, 0, 0], az: 0, el: 6, dist: 24 }, lit: 'spread', look: {}, scene: 'claisen',
    fig: "Acetoacetato de etilo",
  },
];

export const PLATES = {
  acetone: { text: "La acetona convirtiéndose en su enol y regresando.", facts: s => [['now', M.TA.states[M.taAt(M.tOf(s, 'taut')) < 0.5 ? 0 : 1]]] },
  shift: { text: "El H (rojo) se mueve del carbono α (azul) al oxígeno.", facts: () => M.ENOL.map(e => [e.name, `${e.pct}% de enol`]) },
  enolate: { text: "El enolato de la acetona, CH₂=C(O⁻)CH₃.", facts: () => [["pKa del H en α de la acetona", `${pk(4)}`]] },
  ends: { text: "Su carga, repartida entre el carbono α (rojo) y el oxígeno (azul).", facts: () => [["se alquila en", 'carbon']] },
  pkas: { text: "pKa del hidrógeno α más ácido en seis compuestos.", facts: () => M.PKA.map(p => [p.name, `${p.pKa}`]) },
  thisone: { text: "El compuesto nombrado arriba.", facts: s => { const { i, j, u } = M.pkAt(M.tOf(s, 'acid')), p = M.PKA[u < 0.5 ? i : j]; return [['compound', p.name], ['pKa', `${p.pKa}`]]; } },
  bases: { text: "El pKa del ácido conjugado de cada base. Una base retira un H por completo solo de un compuesto que esté por debajo de su línea.", facts: () => [['ethanol', `${B.ethanol}`], ['diisopropylamine', `${B.diisopropylamine}`]] },
  donor: { text: "Acetaldehído como nucleófilo: su carbono α (rojo).", facts: () => [["pKa del H en α", `${pk(3)}`]] },
  acceptor: { text: "Acetaldehído como electrófilo: su carbono carbonílico (azul).", facts: () => [] },
  aldol: { text: "3-Hidroxibutanal: el nuevo enlace C–C une el rojo con el azul.", facts: () => [['type', "β-hidroxialdehído"]] },
  enal: { text: "But-2-enal, después de que el aldol pierde agua.", facts: () => [['type', "aldehído α,β-insaturado"]] },
  ketoester: { text: "Acetoacetato de etilo, obtenido por una condensación de Claisen. Sus dos H ácidos están en rojo.", facts: () => [['pKa', `${pk(1)}`]] },
  spread: { text: "La carga del enolato, repartida entre el carbono α (rojo) y ambos oxígenos (azul).", facts: () => [] },
};
