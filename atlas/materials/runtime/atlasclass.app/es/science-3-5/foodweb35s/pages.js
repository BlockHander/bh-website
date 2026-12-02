// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Redes tróficas y el ciclo de la materia", sub: "plantas, animales y descomponedores",
    body: `
      <p class="lede">Todo ser vivo necesita <b>materia</b> para formar su cuerpo y <b>energía</b> para vivir.</p>
      <p>Las plantas fabrican su alimento con aire, agua y luz del Sol. Los animales obtienen materia y energía al comer plantas u otros animales. Cuando los seres vivos mueren, los descomponedores los descomponen, y la materia vuelve al suelo y al aire para usarse otra vez.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'matter3', look: {}, scene: 'web',
    fig: "Una red alimentaria",
  },
  {
    kicker: "9.1 · 5.º grado", title: "Las plantas se forman de aire y agua", sub: "no del suelo",
    body: `
      <p class="lede">¿De dónde viene la madera de un árbol? En su mayor parte del <b>aire</b> y del <b>agua</b>, no del suelo.</p>
      <p>Hace unos 400 años, Jan Baptist van Helmont plantó un sauce de ${M.WILLOW.start} lb en una maceta con ${M.WILLOW.soil} lb de tierra seca. Solo le dio agua de lluvia. Después de ${M.WILLOW.years} años el árbol pesaba unas ${M.WILLOW.end} lb. El suelo había perdido solo unas ${M.WILLOW.lostOz} onzas.</p>
      ${rows(['', "al inicio", `después de ${M.WILLOW.years} años`], [['willow', `${M.WILLOW.start} lb`, `unas ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb`, `${M.WILLOW.lostOz} oz menos`]])}
      <p>Van Helmont pensó que todo era agua. Hoy sabemos que las hojas también absorben un gas del aire, el <b>dióxido de carbono</b>. Con la luz del Sol, las plantas forman su cuerpo con dióxido de carbono y agua.</p>`,
    cam: { target: [ST.willow, 2.4, 0], az: -8, el: 10, dist: 28 }, lit: 'air1', look: {}, scene: 'willow',
    fig: "El sauce de Van Helmont",
  },
  {
    kicker: "9.2 · 5.º grado", title: "Energía del Sol", sub: "la energía de los alimentos antes fue luz del Sol",
    body: `
      <p class="lede">Las plantas capturan la energía de la luz del Sol y la guardan en el alimento que fabrican. La energía del alimento de cada animal antes fue energía del Sol.</p>
      <p>Una <b>cadena alimentaria</b> muestra quién se come a quién: ${M.CHAIN.join(' → ')}. Las flechas apuntan hacia donde va la energía, del alimento a quien lo come.</p>
      <p>Los animales usan la mayor parte de la energía que comen para moverse, crecer y mantenerse calientes. Solo cerca de una décima parte pasa al siguiente que come (una regla general; cantidades inventadas):</p>
      ${rows(['', 'energy'], M.CHAIN.slice(1).map((n, i) => [n, `${M.ENERGY[i]} units`]))}`,
    cam: { target: [ST.chain - 0.4, 2.2, 0], az: -6, el: 10, dist: 36 }, lit: 'energy2', look: {}, scene: 'chain',
    fig: "Una cadena alimentaria",
  },
  {
    kicker: "9.3 · 5.º grado", title: "Redes alimentarias", sub: "muchas cadenas unidas",
    body: `
      <p class="lede">La mayoría de los animales come más de un tipo de alimento. Al unir muchas cadenas alimentarias se forma una <b>red alimentaria</b>.</p>
      <ul class="rules">
        <li>Los <b>productores</b> fabrican su propio alimento: aquí, ${Object.keys(M.NODES).filter(n => M.NODES[n] === 'producer').join(' and ')}.</li>
        <li>Los <b>consumidores</b> se comen a otros seres vivos: los conejos comen plantas, y los zorros y los búhos comen a otros animales.</li>
      </ul>
      <p>En esta red, al ratón se lo comen ${M.eatenBy('mouse').join(', the ')}. Si los ratones desaparecieran, esos animales tendrían menos alimento.</p>
      <p>El punto rojo sigue un camino: ${M.PATH3.join(' → ')}.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 8, el: 4, dist: 38 }, lit: 'links3', look: {}, scene: 'web',
    fig: "Quién se come a quién",
  },
  {
    kicker: "9.4 · 5.º grado", title: "Los descomponedores y el ciclo de la materia", sub: "nada se desperdicia",
    body: `
      <p class="lede">Los <b>descomponedores</b>, como las lombrices, los hongos y las bacterias, se alimentan de plantas muertas, animales muertos y excrementos.</p>
      <p>Los descomponen en pedazos diminutos. Los minerales regresan al suelo y los gases regresan al aire. Las plantas los absorben otra vez.</p>
      <p>Así la materia da vueltas en un ciclo: ${M.CYCLE.join(' → ')} → planta otra vez.</p>
      <p>Sin los descomponedores, las hojas muertas se acumularían y el suelo se quedaría sin lo que las plantas necesitan.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 40, dist: 30 }, lit: 'decomp4', look: {}, scene: 'cycle',
    fig: "El ciclo de la materia",
  },
];

const critter = n => ({ text: M.NODES[n] === 'producer' ? `${cap(n)}: un productor. Fabrica su propio alimento con aire, agua y luz del Sol.` : `${cap(n)}: un consumidor.`,
  facts: () => [['eats', M.foodOf(n).join(', ') || "nada: fabrica alimento"], ["se lo come", M.eatenBy(n).join(', ') || "ninguno aquí"]] });
export const PLATES = {
  pot1: { text: "La maceta con tierra seca, pesada antes y después.", facts: () => [["suelo al inicio", `${M.WILLOW.soil} lb`], ['lost', `unas ${M.WILLOW.lostOz} oz`]] },
  tree1: { text: "El sauce. Creció de un arbolito pequeño a un árbol joven.", facts: s => [['year', String(M.year(s.c))], ["plantado con", `${M.WILLOW.start} lb`], [`después de ${M.WILLOW.years} años`, `unas ${M.WILLOW.end} lb`]] },
  air1: { text: "Dióxido de carbono del aire, absorbido por las hojas. La mayor parte de la materia nueva del árbol vino de él.", facts: () => [["el árbol ganó", `unas ${M.GAIN} lb`]] },
  water1: { text: "La lluvia empapa el suelo y las raíces la suben hasta el árbol.", facts: () => [] },
  bars1: { text: "Los pesajes: el árbol ganó mucho y el suelo casi no cambió.", facts: () => [['tree', `${M.WILLOW.start} lb → ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb → ${M.WILLOW.lostOz} oz menos`]] },
  ground2: { text: "Una pradera.", facts: () => [] },
  sun2: { text: "El Sol: la fuente de la energía de toda cadena alimentaria.", facts: () => [] },
  grass2: { text: "El pasto captura la luz del Sol y guarda su energía en el alimento que fabrica.", facts: () => [['energy', `${M.ENERGY[0]} unidades (inventadas)`]] },
  rabbit2: { text: "Un conejo come el pasto y obtiene parte de su energía.", facts: () => [['energy', `${M.ENERGY[1]} units`]] },
  fox2: { text: "Un zorro se come al conejo y obtiene parte de su energía.", facts: () => [['energy', `${M.ENERGY[2]} units`]] },
  arrows2: { text: "Cada flecha apunta del alimento a quien lo come: hacia donde va la energía.", facts: () => [] },
  energy2: { text: "Energía del Sol, pasada a lo largo de la cadena. En cada paso se pasa menos.", facts: () => [["se pasa en cada paso", `cerca de 1/${M.TENTH}`]] },
  board3: { text: "Una red alimentaria: muchas cadenas alimentarias unidas.", facts: () => [] },
  ...Object.fromEntries(Object.keys(M.NODES).map(n => [`${n}3`, critter(n)])),
  links3: { text: "Cada flecha va del alimento a quien lo come.", facts: () => [['links', String(M.EATS.length)]] },
  matter3: { text: "El alimento que se mueve por la red, llevando materia y energía.", facts: () => [['path', M.PATH3.join(' → ')]] },
  ground4: { text: "El suelo del bosque, donde caen y se pudren las hojas muertas.", facts: () => [] },
  plant4: { text: "Una planta forma su cuerpo con aire, agua y minerales del suelo.", facts: () => [] },
  animal4: { text: "Un animal come plantas, y la materia de ellas se convierte en su cuerpo.", facts: () => [] },
  waste4: { text: "Hojas caídas, excrementos y cuerpos muertos: alimento para los descomponedores.", facts: () => [] },
  decomp4: { text: "Los descomponedores (lombrices, hongos, bacterias) descomponen los restos y los devuelven al suelo y al aire.", facts: () => [] },
  soil4: { text: "El suelo, que guarda los minerales que devolvieron los descomponedores.", facts: () => [] },
  loop4: { text: "El ciclo que recorre la materia.", facts: s => [["ahora en", M.stage4(s.c)]] },
  matter4: { text: "La materia da vueltas: la misma materia se usa una y otra vez.", facts: s => [["ahora en", M.stage4(s.c)]] },
};
