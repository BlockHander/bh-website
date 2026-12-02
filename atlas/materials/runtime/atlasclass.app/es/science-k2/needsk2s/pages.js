// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Lo que necesitan los seres vivos", sub: "para mantenerse vivos y crecer",
    body: `
      <p class="lede">Las plantas y los animales son <b>seres vivos</b>. Necesitan cosas para vivir.</p>
      <p>Una planta necesita ${list(M.PLANT_NEEDS)}.</p>
      <p>Un animal necesita ${list(M.ANIMAL_NEEDS)}.</p>
      <p>Aquí el conejo va al estanque a beber.</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "Una planta y un conejo",
  },
  {
    kicker: "3.1 · Kínder", title: "Lo que necesitan las plantas", sub: "agua y luz",
    body: `
      <p class="lede">Un grupo prueba dos plantas durante ${M.DAYS1} días.</p>
      <p>Las dos reciben luz. Las dos empiezan con ${M.START1} cm de altura. Solo una recibe agua.</p>
      <table class="data"><tr><th>planta</th><td>con agua</td><td>sin agua</td></tr><tr><th>después de ${M.DAYS1} días</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm, caída</td></tr></table>
      <p>Las plantas necesitan <b>agua</b> y <b>luz</b> para crecer. No comen alimentos como nosotros. Usan la luz para hacer su propio alimento.</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: "Con agua y sin agua",
  },
  {
    kicker: "3.2 · Kínder", title: "Lo que necesitan los animales", sub: "alimento, agua, aire y refugio",
    body: `
      <p class="lede">Los animales necesitan <b>alimento</b>. Algunos comen plantas. Otros comen otros animales.</p>
      <p>Necesitan <b>agua</b> para beber y <b>aire</b> para respirar.</p>
      <p>Muchos necesitan un <b>refugio</b>, un lugar seguro para descansar. Este conejo descansa en una madriguera.</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: "Alimento, agua y refugio",
  },
  {
    kicker: "3.3 · Kínder", title: "Los seres vivos cambian los lugares", sub: "las raíces empujan, los animales cavan",
    body: `
      <p class="lede">Las plantas y los animales pueden cambiar la tierra que los rodea.</p>
      <p>Las raíces de un árbol crecen gruesas bajo una banqueta. La empujan hacia arriba y la rompen.</p>
      <p>Una ardilla cava hoyos para esconder nueces. Los castores cortan árboles y construyen presas en los arroyos.</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: "Raíces y una ardilla que cava",
  },
  {
    kicker: "3.4 · Kínder", title: "Un lugar para vivir", sub: "donde se cubren las necesidades",
    body: `
      <p class="lede">Los animales viven donde pueden encontrar lo que necesitan.</p>
      <p>Aquí el Sol le da luz al pasto. El estanque da agua. El pasto es alimento para el conejo.</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a} da ${b} ${w}</li>`).join('')}</ul>
      <p>Las plantas, los animales y el lugar van juntos.</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: "Sol, pasto, estanque y conejo",
  },
  {
    kicker: "3.5 · Kínder", title: "Las personas pueden ayudar", sub: "cuidar la tierra, el agua y el aire",
    body: `
      <p class="lede">Las personas también cambiamos la tierra. Podemos hacer cambios que ayuden.</p>
      <p><b>Recicla</b> latas, botellas y cajas. Se convierten en cosas nuevas.</p>
      <p>Planta árboles. Un grupo planta ${M.TREES5}. Los árboles dan casa y alimento a los animales.</p>
      <p>Usa menos. Cierra el agua mientras te cepillas los dientes.</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: "Reciclar y plantar árboles",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "Luz para la planta.", facts: () => [['gives', 'light']] },
  plant0: { text: "Una planta necesita agua, luz, aire y espacio para crecer.", facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: "Agua para los seres vivos.", facts: () => [['gives', 'water']] },
  rabbit0: { text: "Un conejo necesita alimento, agua, aire y refugio.", facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: "Las dos plantas reciben la misma luz.", facts: () => [['light', 'both']] },
  wet1: { text: "Esta planta recibe agua y luz.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: "Esta planta recibe luz, pero no agua.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: "El pasto es alimento para un conejo.", facts: () => [['need', 'food']] },
  pond2: { text: "El conejo bebe aquí.", facts: () => [['need', 'water']] },
  burrow2: { text: "Un lugar seguro para descansar.", facts: () => [['need', 'shelter']] },
  rabbit2: { text: "El conejo va a donde están lo que necesita.", facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: "El árbol crece junto a la banqueta.", facts: () => [['changes', "la banqueta"]] },
  roots3: { text: "Las raíces que crecen empujan la banqueta hacia arriba.", facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : "un poco"]] },
  squirrel3: { text: "La ardilla cava para esconder nueces.", facts: () => [['changes', "el suelo"]] },
  sun4: { text: "El Sol le da luz al pasto.", facts: () => [['gives', 'light']] },
  grass4: { text: "El pasto necesita luz y agua. Es alimento.", facts: () => [['gets', "luz, agua"], ['gives', 'food']] },
  pond4: { text: "Agua para el pasto y el conejo.", facts: () => [['gives', 'water']] },
  rabbit4: { text: "El conejo vive donde encuentra lo que necesita.", facts: () => [['gets', "alimento, agua"]] },
  links4: { text: "Cada flecha muestra qué va a dónde.", facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}: ${a} a ${b}`]]; } },
  bin5: { text: "Las latas, botellas y cajas se convierten en cosas nuevas.", facts: s => [["en el contenedor", `${M.inBin5(s.c)}`]] },
  trees5: { text: "Árboles nuevos: casa y alimento para los animales.", facts: () => [['planted', `${M.TREES5}`]] },
};
