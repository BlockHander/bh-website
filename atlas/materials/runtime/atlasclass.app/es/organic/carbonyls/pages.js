// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pct = M.pct;
const [HF, HA, HK] = M.HYD;

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Aldehídos y cetonas", sub: "los nucleófilos se encuentran con el C=O",
    body: `
      <p class="lede">El grupo carbonilo, C=O, es el grupo funcional más importante de la química orgánica. Su carbono es pobre en electrones y está abierto al ataque por arriba o por abajo del grupo plano.</p>
      <p>La figura muestra el movimiento básico: un nucleófilo, aquí un hidruro, se adiciona al carbono de la acetona; los electrones π del C=O pasan al oxígeno; luego un ácido pone un H en ese O.</p>
      <p>Este capítulo trata del grupo carbonilo mismo, la adición nucleofílica de hidruro, de compuestos organometálicos y de cianuro, las adiciones reversibles de agua y alcoholes, las iminas a partir de aminas y la reacción de Wittig que convierte el C=O en C=C.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'nu', look: {}, scene: 'attack',
    fig: "El hidruro se adiciona a la acetona",
  },
  {
    kicker: '9.1', title: "El grupo carbonilo", sub: "polar, plano y abierto al ataque",
    body: `
      <p class="lede">Un aldehído tiene el C=O al final de una cadena (RCHO); una cetona lo tiene entre dos carbonos (R<sub>2</sub>C=O).</p>
      <p>El carbono carbonílico es sp², con sus tres enlaces σ en un plano a cerca de 120° y un enlace π por encima y por debajo. El oxígeno atrae los electrones de enlace hacia sí: δ− en el O, δ+ en el C. Una forma de resonancia con C<sup>+</sup>–O<sup>−</sup> dice lo mismo.</p>
      <p>Así, el carbono es un <b>electrófilo</b>, y los nucleófilos se adicionan a él. El oxígeno, con dos pares libres, es débilmente básico: los ácidos lo protonan, lo que vuelve al carbono aún más electrofílico.</p>
      <p><b>Los aldehídos reaccionan más rápido que las cetonas</b>, por dos razones. Estéricamente, un H es más pequeño que un grupo alquilo, así que el carbono es más fácil de alcanzar. Electrónicamente, los grupos alquilo ceden densidad electrónica y atenúan el δ+; un aldehído tiene uno, una cetona dos.</p>`,
    cam: { target: [ST.polar, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'acetoneq', look: {}, scene: 'polar',
    fig: "El C=O polar",
  },
  {
    kicker: '9.2', title: "Adición nucleofílica", sub: "hidruro, reactivos de Grignard, cianuro",
    body: `
      <p class="lede">Un nucleófilo se acerca al carbono carbonílico desde arriba o desde abajo del plano, a cerca de ${M.ANGLE}° respecto del enlace C=O, hacia el orbital π* vacío. Al enlazarse, los electrones π pasan al O. El carbono se vuelve sp³: el <b>alcóxido tetraédrico</b>. Luego un ácido protona el O.</p>
      <ul>
        <li>El <b>hidruro</b> (NaBH<sub>4</sub> o LiAlH<sub>4</sub>) reduce los aldehídos a alcoholes primarios y las cetonas a alcoholes secundarios.</li>
        <li>Los <b>reactivos de Grignard</b>, RMgBr, adicionan una cadena de carbono: el formaldehído da un alcohol primario, los demás aldehídos, secundario, y las cetonas, terciario. Son bases fuertes, así que hay que mantener fuera el agua y los alcoholes.</li>
        <li>El <b>cianuro</b> (HCN con un poco de base) da una <b>cianohidrina</b>, un OH y un CN en un mismo carbono.</li>
      </ul>
      <p>Los nucleófilos muy básicos (H<sup>−</sup>, R<sup>−</sup>) se adicionan de forma irreversible. Los más débiles (agua, alcoholes, CN<sup>−</sup>) se adicionan de forma reversible, y hasta dónde llega el equilibrio depende del carbonilo.</p>
      <p>Una cara de un C=O plano está igualmente abierta por arriba y por abajo, así que un nuevo estereocentro se forma como mezcla racémica, a menos que algo quiral lo dirija.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'hydride', look: {}, scene: 'attack',
    fig: "Adición y luego protonación",
  },
  {
    kicker: '9.3', title: "Hidratos y acetales", sub: "el agua y los alcoholes se adicionan de forma reversible",
    body: `
      <p class="lede">El agua se adiciona a un C=O y da un <b>hidrato</b> (un gem-diol, dos OH en un carbono), catalizado por ácido o por base. La constante de equilibrio indica hasta dónde llega:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{hydrate}]}{[\text{carbonyl}]}`)}</div>
      <p>Formaldehído, K de cerca de ${HF.K.toLocaleString('en-US')}: ${pct(HF.K)}% de hidrato. Acetaldehído, K de cerca de ${HA.K.toFixed(0)}: aproximadamente la mitad. Acetona, K de cerca de ${HK.K}: ${pct(HK.K)}%. El orden es el de reactividad, aldehídos por encima de cetonas.</p>
      <p>Los <b>alcoholes</b> se adicionan de la misma manera. Uno da un hemiacetal, por lo general inestable. Con ácido y un segundo alcohol (o un diol), el OH se protona, sale como agua y se adiciona un segundo OR: un <b>acetal</b>, dos grupos OR en un carbono.</p>
      <p>Cada paso es reversible. Retirar el agua favorece la formación del acetal; agregar agua y ácido la revierte. Los acetales son estables frente a bases, hidruros y reactivos de Grignard, así que una cetona convertida en acetal queda <b>protegida</b> mientras el resto de la molécula reacciona, y luego se descubre con ácido acuoso.</p>`,
    cam: { target: [ST.hydrate, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'thisk', look: {}, scene: 'hydrate',
    fig: "Cuánta agua se adiciona",
  },
  {
    kicker: '9.4', title: "Iminas y enaminas", sub: "las aminas se adicionan y luego sale agua",
    body: `
      <p class="lede">Una amina primaria, RNH<sub>2</sub>, se adiciona a un C=O, y el producto de adición (una carbinolamina) pierde agua: una <b>imina</b>, C=NR. La imina de la figura proviene de acetona y metilamina.</p>
      <p>La velocidad depende del pH, y alcanza su máximo cerca de pH ${M.BEST_PH}. Se necesita ácido para protonar el OH y que pueda salir como agua. Pero demasiado ácido convierte la amina en su ion amonio, que no es nucleófilo. La mejor velocidad es el compromiso (la curva es un esquema).</p>
      <p>Una amina secundaria, R<sub>2</sub>NH, no tiene un segundo H en el N que perder, así que el último paso toma un H del carbono vecino: una <b>enamina</b>, C=C–NR<sub>2</sub>.</p>
      <p>Las iminas son la manera en que muchas enzimas sujetan los compuestos carbonílicos: el C=N con la cadena lateral de una lisina mantiene el sustrato en su lugar.</p>`,
    cam: { target: [ST.imine, -1.2, 0], az: 0, el: 6, dist: 30 }, lit: 'rate', look: {}, scene: 'imine',
    fig: "Formación de iminas y pH",
  },
  {
    kicker: '9.5', title: "La reacción de Wittig", sub: "el C=O se convierte en C=C",
    body: `
      <p class="lede">Un <b>iluro de fósforo</b>, como el Ph<sub>3</sub>P=CH<sub>2</sub>, tiene un carbono nucleofílico junto a un fósforo positivo. Se adiciona a un aldehído o una cetona, y el O termina enlazado al P.</p>
      <p>El anillo de cuatro miembros que se forma (una oxafosfetano) se divide en un alqueno y óxido de trifenilfosfina, Ph<sub>3</sub>P=O, cuyo enlace P=O, muy fuerte, impulsa la reacción.</p>
      <p>El C=C se forma exactamente donde estaba el C=O. La acetona y el Ph<sub>3</sub>P=CH<sub>2</sub> dan 2-metilpropeno. La ciclohexanona da únicamente metilenciclohexano, mientras que adicionar un reactivo de Grignard y luego eliminar agua daría una mezcla de alquenos.</p>
      <p>El iluro se obtiene de trifenilfosfina y un haluro de alquilo (SN2), y luego una base fuerte que retira el H junto al P.</p>`,
    cam: { target: [ST.wittig, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'swap', look: {}, scene: 'wittig',
    fig: "Una reacción de Wittig",
  },
];

const pol = s => M.POLAR[M.plAt(M.tOf(s, 'polar')).i];
export const PLATES = {
  ...Object.fromEntries(M.POLAR.flatMap(p => [
    [p.key, { text: `${p.name[0].toUpperCase() + p.name.slice(1)}: ${p.kind}.`, facts: () => [["ángulo del C=O", "cerca de 120°, plano"]] }],
    [`${p.key}q`, { text: "La polaridad del enlace: δ− en el oxígeno (rojo), δ+ en el carbono (azul).", facts: s => [['carbonyl', pol(s).name]] }],
    [`${p.key}p`, { text: "Los orbitales p del enlace π, por encima y por debajo del plano: donde ataca un nucleófilo.", facts: () => [] }],
  ])),
  hydride: { text: "Acetona e hidruro. El H⁻ (rojo) se adiciona al C carbonílico (azul); el O toma el par π.", facts: s => [['now', M.ADD.states[Math.round(M.addAt(M.tOf(s, 'attack')).u)]], ['approach', `unos ${M.ANGLE}°`]] },
  nu: { text: "Dos flechas: el par del nucleófilo hacia el C, el par π hacia el O.", facts: () => [] },
  logk: { text: "Constantes de hidratación de tres carbonilos, en escala logarítmica.", facts: () => M.HYD.map(h => [h.name, `${pct(h.K)}% de hidrato`]) },
  thisk: { text: "La constante de hidratación del carbonilo iluminado arriba.", facts: s => { const h = M.HYD[M.hyAt(M.tOf(s, 'hydrate')).i]; return [['carbonyl', h.name], ['K', `${h.K}`]]; } },
  ...Object.fromEntries(M.HYD.map((h, k) => [`h${k}`, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}.`, facts: () => [["hidrato en el equilibrio", `${pct(h.K)}%`]] }])),
  imine: { text: "N-Metilpropan-2-imina: el O de la acetona reemplazado por N–CH₃ (N en rojo).", facts: () => [['bond', 'C=N']] },
  rate: { text: "Qué tan rápido se forman las iminas según el pH: esquema, con máximo cerca de 4.5.", facts: () => [["mejor pH", `${M.BEST_PH}`]] },
  ketone: { text: "Acetona. Su O (rojo) sale con el fósforo.", facts: () => [] },
  alkene: { text: "2-Metilpropeno: el CH₂ del iluro (azul) donde estaba el O de la acetona.", facts: () => [] },
  swap: { text: "La reacción de Wittig: el Ph₃P=CH₂ cambia su CH₂ por el O.", facts: () => [['by-product', 'Ph₃P=O']] },
};
