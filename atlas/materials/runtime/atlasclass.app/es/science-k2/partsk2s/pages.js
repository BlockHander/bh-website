// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Partes de las plantas y de los animales", sub: "partes que les ayudan a vivir",
    body: `
      <p class="lede">Una planta tiene partes. Un animal también tiene partes.</p>
      <p>Cada parte tiene una tarea. Las partes le ayudan a conseguir lo que necesita y a mantenerse a salvo.</p>
      <p>Mira cómo crece la planta. Busca sus ${M.PARTS.length} partes: ${M.PARTS.map(p => p.name.toLowerCase()).join(', ')}.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "Una planta y sus partes",
  },
  {
    kicker: '5.1 · Grade 1', title: "Partes de la planta", sub: "lo que hace cada parte",
    body: `
      <p class="lede">Cada parte de una planta tiene una tarea.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name}</b> ${p.job}.</li>`).join('')}</ul>
      <p>Mira el agua. Entra por las raíces, sube por el tallo y sale a las hojas.</p>`,
    cam: cam('plant', 23, { dy: 0.9 }), lit: 'water1', look: {}, scene: 'plant',
    fig: "El agua sube por una planta",
  },
  {
    kicker: '5.2 · Grade 1', title: "Partes de los animales", sub: "para moverse, sentir y mantenerse a salvo",
    body: `
      <p class="lede">Los animales tienen partes que les ayudan a vivir.</p>
      <p>Un conejo tiene <b>patas</b> fuertes para saltar y correr. Tiene <b>ojos</b> para ver y <b>orejas</b> largas para oír.</p>
      <p>Una tortuga tiene un <b>caparazón</b> duro. Cuando hay peligro, mete la cabeza adentro.</p>
      <p>Las alas, las aletas, las garras y el pelaje ayudan a otros animales.</p>`,
    cam: cam('animal', 26, { dy: 1.0 }), lit: 'turtle2', look: {}, scene: 'animal',
    fig: "Un conejo y una tortuga",
  },
  {
    kicker: "5.3 · 1.er grado", title: "Copiar a la naturaleza", sub: "ideas de las plantas y los animales",
    body: `
      <p class="lede">Un abrojo es una cápsula de semillas cubierta de ganchitos diminutos.</p>
      <p>Los ganchos se atoran en el pelaje de un animal. Así las semillas viajan lejos.</p>
      <p>En ${M.IDEA_YEAR3}, un hombre llamado George de Mestral volvió a casa de un paseo con su perro. El pelaje del perro estaba lleno de abrojos pegados.</p>
      <p>Hizo una cinta con ganchitos diminutos de un lado y lazos del otro. La llamamos <b>cinta de ganchos y lazos</b>. ¡Quizá la tengas en tus zapatos!</p>`,
    cam: cam('burr', 26, { dy: 0.8 }), lit: 'burr3', look: {}, scene: 'burr',
    fig: "Un abrojo y una cinta de ganchos y lazos",
  },
  {
    kicker: "5.4 · 1.er grado", title: "Los padres ayudan a sus crías", sub: "piden comida y los alimentan",
    body: `
      <p class="lede">Las crías de las aves todavía no pueden conseguir comida.</p>
      <p>Los ${M.CHICKS4} pollitos abren el pico y piden comida. El adulto los oye. Vuela al nido con alimento.</p>
      <p>Muchos padres alimentan a sus crías, las mantienen calientitas y las cuidan. Las crías gritan o llaman cuando necesitan ayuda.</p>`,
    cam: cam('nest', 24, { dy: 2.2, dx: 0.4 }), lit: 'parent4', look: {}, scene: 'nest',
    fig: "Un ave adulta alimenta a sus pollitos",
  },
  {
    kicker: "5.5 · 1.er grado", title: "Como sus padres", sub: "parecidos, pero no exactamente",
    body: `
      <p class="lede">Las crías se parecen mucho a sus padres.</p>
      <p>Estas ${M.PUPS5} crías tienen la misma forma que su padre o madre. Tienen cuatro patas, una cola y dos orejas.</p>
      <p>Pero no son exactamente iguales. Una tiene el pelaje oscuro. Una tiene las orejas caídas. También son más pequeñas.</p>
      <p>Las plantas jóvenes se parecen a sus plantas madre de la misma manera.</p>`,
    cam: cam('family', 25, { dy: 1.0, dx: -0.4 }), lit: 'young5', look: {}, scene: 'family',
    fig: "Un adulto y sus crías",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  soil0: { text: "Las raíces crecen hacia abajo, dentro de la tierra.", facts: () => [['roots', M.PARTS[0].job]] },
  plant0: { text: "Cada parte tiene una tarea.", facts: s => [['part', M.PARTS[M.showPart0(s.c)].name], ['job', M.PARTS[M.showPart0(s.c)].job]] },
  roots1: { text: "Las raíces absorben agua de la tierra.", facts: () => [['job', M.PARTS[0].job]] },
  plant1: { text: "Tallo, hojas y flor.", facts: () => M.PARTS.slice(1).map(p => [p.name.toLowerCase(), p.job]) },
  water1: { text: "El agua sube de las raíces a las hojas.", facts: () => [['path', "raíces, tallo, hojas"]] },
  animal2: { text: "Patas para moverse. Ojos para ver. Orejas para oír.", facts: () => [['legs', '4'], ['ears', "2, largas"]] },
  turtle2: { text: "Un caparazón duro la mantiene a salvo.", facts: s => [['head', M.hide2(s.c) > 0.5 ? 'inside' : 'out']] },
  fur3: { text: "Pelos suaves. Los ganchos se atoran en ellos.", facts: () => [] },
  burr3: { text: "Una cápsula de semillas con ganchitos diminutos.", facts: s => [['stuck?', M.stick3(s.c) > 0.9 ? 'yes' : 'no']] },
  tape3: { text: "Ganchos de un lado, lazos del otro.", facts: () => [['idea', `${M.IDEA_YEAR3}, a partir de los abrojos`]] },
  nest4: { text: "Los pollitos se quedan en el nido.", facts: () => [['chicks', `${M.CHICKS4}`]] },
  chicks4: { text: "Llaman con el pico abierto.", facts: s => [['now', M.beg4(s.c) ? 'calling' : 'fed']] },
  parent4: { text: "El adulto trae comida.", facts: () => [['food', "una lombriz"]] },
  parent5: { text: "El animal adulto.", facts: () => [['size', 'big']] },
  young5: { text: "Como el adulto, pero no exactamente.", facts: () => M.LITTER5.map((p, i) => [`young ${i + 1}`, `pelaje ${p.coat === 'dark' ? 'dark' : 'light'}, orejas ${p.ears === 'up' ? 'up' : 'flopped'}`]) },
};
