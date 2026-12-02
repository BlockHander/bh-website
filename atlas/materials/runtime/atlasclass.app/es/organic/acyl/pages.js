// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const L = M.LADDER;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Ácidos carboxílicos y derivados", sub: "se adiciona y luego sale",
    body: `
      <p class="lede">Los cloruros de acilo, los anhídridos, los ésteres y las amidas tienen un C=O con un grupo que puede salir. Eso cambia lo que hace un nucleófilo: se adiciona, y luego el C=O se regenera y expulsa al grupo.</p>
      <p>La figura lo muestra: el metóxido se adiciona al cloruro de acetilo, se forma el intermediario tetraédrico y sale el cloruro. El producto es un éster, el acetato de metilo.</p>
      <p>Este capítulo trata de los ácidos mismos, el orden de reactividad, el mecanismo de adición–eliminación, la preparación de ésteres, y las amidas y los nitrilos que están al final de la escalera.</p>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'arrows', look: {}, scene: 'tetra',
    fig: "El metóxido sustituye al cloruro",
  },
  {
    kicker: '10.1', title: "Ácidos carboxílicos", sub: "un OH sobre un C=O",
    body: `
      <p class="lede">Un ácido carboxílico, RCO<sub>2</sub>H, es mucho más ácido que un alcohol: el pKa del ácido acético es ${M.ACID.pKa}, y el del etanol, cerca de ${M.ACID.ethanolPKa}.</p>
      <p>La razón es el anión. En el carboxilato, RCO<sub>2</sub><sup>−</sup>, la carga negativa se reparte por igual entre dos oxígenos mediante resonancia; en un alcóxido queda en uno solo.</p>
      <p>A pH 7, más del 99% del ácido acético está ionizado (${(100 * M.ionized(7)).toFixed(1)}%), y por eso los ácidos de las células se nombran por sus aniones: acetato, piruvato, lactato.</p>
      <p>Los ácidos carboxílicos se aparean mediante <b>dos puentes de hidrógeno</b>, cada uno del O–H al C=O de la otra molécula. Por eso el ácido acético hierve a ${M.ACID.bp} °C, mucho más que lo que sugeriría su masa molar por sí sola.</p>`,
    cam: { target: [ST.dimer, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'hbonds', look: {}, scene: 'dimer',
    fig: "Dímero del ácido acético",
  },
  {
    kicker: '10.2', title: "Los derivados y su orden", sub: "mientras mejor es el grupo saliente, más rápido",
    body: `
      <p class="lede">Cada derivado es RC(=O)–Y. Mientras más débil es la base Y<sup>−</sup>, más fácilmente sale y más bajo es el pKa de su ácido conjugado.</p>
      <ul>
        ${L.map(l => `<li><b>${cap(l.cls)}</b> (${l.name}): sale como ${l.lg}; ${l.acid} tiene pKa ${l.pKa}.</li>`).join('\n        ')}
      </ul>
      <p>Así, los cloruros de acilo reaccionan más rápido y las amidas más lento. Un derivado más reactivo puede convertirse directamente en uno menos reactivo, pero no al revés: un cloruro de acilo con un alcohol da un éster, y con amoniaco, una amida.</p>`,
    cam: { target: [ST.ladder, -0.6, 0], az: 0, el: 6, dist: 40 }, lit: 'thisone', look: {}, scene: 'ladder',
    fig: "La escalera de reactividad",
  },
  {
    kicker: '10.3', title: "Adición y luego eliminación", sub: "sustitución nucleofílica acílica",
    body: `
      <p class="lede">Un nucleófilo se adiciona al carbono carbonílico, igual que con una cetona: el par π pasa al O y el carbono se convierte en un <b>intermediario tetraédrico</b>.</p>
      <p>Una cetona se detiene ahí. Aquí el carbono lleva un grupo que puede salir, así que el O<sup>−</sup> regresa su par, el C=O se regenera y sale Y<sup>−</sup>: Nu sustituye a Y.</p>
      <div class="eq">${tex(String.raw`\text{RCOY} + \text{Nu}^- \to \text{RCONu} + \text{Y}^-`)}</div>
      <p>Dos pasos, dos colinas, con el intermediario en medio. Versiones comunes:</p>
      <ul>
        <li><b>Hidrólisis:</b> el agua da el ácido; los ésteres necesitan ácido o base, y las amidas, calentamiento prolongado.</li>
        <li><b>Saponificación:</b> el NaOH convierte un éster en un carboxilato y un alcohol, de forma irreversible, porque el ácido se desprotona de inmediato.</li>
        <li><b>Reducción:</b> el LiAlH<sub>4</sub> convierte los ésteres en alcoholes primarios y las amidas en aminas.</li>
      </ul>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'profile', look: {}, scene: 'tetra',
    fig: "Dos pasos, un intermediario",
  },
  {
    kicker: '10.4', title: "Esterificación de Fischer", sub: "ácido, alcohol y un equilibrio",
    body: `
      <p class="lede">Un ácido carboxílico y un alcohol, calentados con un catalizador ácido, dan un éster y agua. El catalizador protona el C=O para que el nucleófilo débil pueda adicionarse.</p>
      <p>Cada paso es reversible, y la constante de equilibrio es cercana a ${M.FISCHER.K}. Con un equivalente de cada uno, solo cerca del ${(100 * M.esterYield(1)).toFixed(0)}% del ácido se convierte en éster:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}`)}</div>
      <p>Para obtener más, usa el principio de Le Chatelier: hazlo con un gran exceso de alcohol, o retira el agua a medida que se forma. Con 10 equivalentes de alcohol, cerca del ${(100 * M.esterYield(10)).toFixed(0)}% es éster. La gráfica supone K = ${M.FISCHER.K} exactamente.</p>
      <p>Los ésteres dan a las frutas sus aromas. La reacción inversa, la hidrólisis catalizada por ácido, es el mismo mecanismo en sentido contrario con mucha agua.</p>`,
    cam: { target: [ST.fischer, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'yield', look: {}, scene: 'fischer',
    fig: "Más alcohol, más éster",
  },
  {
    kicker: '10.5', title: "Amidas y nitrilos", sub: "los menos reactivos",
    body: `
      <p class="lede">En una amida, el par libre del N se comparte con el C=O. Una forma de resonancia pone un doble enlace entre C y N y una carga negativa en el O.</p>
      <p>Hay tres consecuencias. El enlace C–N tiene carácter parcial de doble enlace, así que el grupo es plano y no gira libremente. El N no es básico, porque su par está ocupado. Y el carbono carbonílico es el menos electrofílico de todos los derivados.</p>
      <p>Esa estabilidad es la razón por la que las proteínas se mantienen unidas por enlaces amida (enlaces peptídicos): duran años en agua sin una enzima.</p>
      <p>Los <b>nitrilos</b>, R–C≡N, tienen el mismo nivel de oxidación que un ácido. La hidrólisis con ácido o base da el ácido carboxílico (pasando por la amida), y el LiAlH<sub>4</sub> los reduce a aminas primarias.</p>`,
    cam: { target: [ST.amide, -0.4, 0], az: 0, el: 6, dist: 22 }, lit: 'share', look: {}, scene: 'amide',
    fig: "El par compartido de la acetamida",
  },
];

export const PLATES = {
  acyl: { text: "Cloruro de acetilo y metóxido. El O del metóxido (rojo) se adiciona; el Cl (azul) sale.", facts: s => [['now', M.AE.states[Math.round(M.aeAt(M.tOf(s, 'tetra')).u)]]] },
  arrows: { text: "Primero el par del nucleófilo hacia el C y el par π hacia el O; luego el par del O regresa y sale el par del C–Cl.", facts: () => [] },
  profile: { text: "Energía libre a lo largo de la reacción (esquema): dos colinas, con el intermediario tetraédrico en medio.", facts: () => [['steps', '2']] },
  dimer: { text: "Dos moléculas de ácido acético unidas cara a cara.", facts: () => [["punto de ebullición", `${M.ACID.bp} °C`]] },
  hbonds: { text: "Los dos puentes de hidrógeno (rojo), cada uno del O–H al C=O de la otra molécula.", facts: () => [["pKa del ácido acético", `${M.ACID.pKa}`]] },
  ...Object.fromEntries(L.map(l => [l.key === 'acetylchloride' ? 'chloride' : l.key, { text: `${cap(l.name)}, ${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}. Su grupo saliente está en azul.`, facts: () => [["sale como", l.lg], [`${l.acid} pKa`, `${l.pKa}`]] }])),
  pka: { text: "pKa del ácido conjugado de cada grupo saliente. Más bajo significa una base más débil y un mejor grupo saliente.", facts: () => L.map(l => [l.acid, `${l.pKa}`]) },
  thisone: { text: "El derivado iluminado a la izquierda.", facts: s => { const { i, j, u } = M.ldAt(M.tOf(s, 'ladder')), l = L[u < 0.5 ? i : j]; return [['derivative', l.name], ['pKa', `${l.pKa}`]]; } },
  ester: { text: "Acetato de etilo, el éster del ácido acético y el etanol.", facts: () => [] },
  yield: { text: `Fracción de ácido convertida en éster en el equilibrio, K = ${M.FISCHER.K}, frente a los equivalentes de alcohol.`, facts: s => { const n = M.nAt(M.tOf(s, 'fischer')); return [['alcohol', `${n.toFixed(1)} equivalents`], ['ester', `${(100 * M.esterYield(n)).toFixed(0)}%`]]; } },
  amide: { text: "Acetamida: plana, con el enlace C–N parcialmente doble.", facts: () => [] },
  share: { text: "El par libre del N (azul) moviéndose hacia el O (rojo), al ritmo de la resonancia.", facts: () => [['C–N', "parcialmente doble"]] },
};
