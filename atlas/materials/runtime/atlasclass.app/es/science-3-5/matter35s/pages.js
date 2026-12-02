// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const yn = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "La materia y sus cambios", sub: "partículas, propiedades y sustancias nuevas",
    body: `
      <p class="lede">La <b>materia</b> es todo lo que tiene peso y ocupa espacio. El agua, el azúcar, el aire y tú son materia.</p>
      <p>Toda la materia está hecha de <b>partículas</b> demasiado pequeñas para verse. En la figura, se revuelve azúcar en agua. El azúcar parece desaparecer, pero la báscula muestra que sigue ahí: ${M.WATER_G} g de agua y ${M.SUGAR_G} g de azúcar pesan ${M.SOLUTION_G} g juntos.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: -12, el: 14, dist: 22 }, lit: 'sugar2', look: {}, scene: 'dissolve',
    fig: "Azúcar en agua, sobre una báscula",
  },
  {
    kicker: "8.1 · 5.º grado", title: "Partículas demasiado pequeñas para verse", sub: "el aire también es materia",
    body: `
      <p class="lede">No puedes ver el aire, pero está hecho de partículas. Si bombeas aire en un globo, las partículas empujan la pared desde adentro. El globo crece.</p>
      <p>El aire también tiene peso. Unos ${M.AIR_G_PER_L} g de aire llenan cada litro. Así que un globo de ${M.BALLOON_L} litros (un tamaño inventado) contiene unos ${M.BALLOON_AIR_G} g de aire.</p>
      <p>Cada bola roja de la figura representa muchísimas partículas reales. Las reales son demasiado pequeñas para verse, incluso con una lupa.</p>`,
    cam: { target: [ST.air, 2.6, 0], az: -10, el: 10, dist: 26 }, lit: 'air1', look: {}, scene: 'air',
    fig: "Un globo que se llena de aire",
  },
  {
    kicker: "8.2 · 5.º grado", title: "Disolver", sub: "el azúcar sigue ahí",
    body: `
      <p class="lede">Cuando el azúcar se <b>disuelve</b>, se rompe en partículas demasiado pequeñas para verse. Se reparten entre las partículas del agua.</p>
      <p>Ya no puedes ver el azúcar, pero sí puedes probarla. Y la báscula muestra que sigue ahí (cantidades inventadas):</p>
      ${rows(['', 'weight'], [['water', `${M.WATER_G} g`], ['sugar', `${M.SUGAR_G} g`], ["agua con azúcar", `${M.SOLUTION_G} g`]])}
      <p>Si dejas que el agua se seque, el azúcar se queda en el vaso.</p>`,
    cam: { target: [ST.dissolve, 1.4, 0], az: 8, el: 12, dist: 20 }, lit: 'scale2', look: {}, scene: 'dissolve',
    fig: "El azúcar se reparte por el agua",
  },
  {
    kicker: "8.3 · 5.º grado", title: "Cambiar de forma conserva el peso", sub: "fundirse, congelarse y hervir",
    body: `
      <p class="lede">La materia puede cambiar de forma: el hielo se <b>derrite</b> y se vuelve agua, el agua se <b>congela</b> y se vuelve hielo, y el agua hierve y se vuelve un gas.</p>
      <p>Cuando la materia cambia de forma, su peso sigue igual. Un cubo de hielo de ${M.ICE_G} g (inventado) se derrite y se vuelve ${M.ICE_G} g de agua. No se agregaron ni se quitaron partículas. Solo se movieron de otra manera.</p>
      <p>Esto pasa en todos los cambios: el peso total de la materia se <b>conserva</b> (se mantiene igual).</p>`,
    cam: { target: [ST.melt, 1, 0], az: -10, el: 16, dist: 18 }, lit: 'ice3', look: {}, scene: 'melt',
    fig: "Un cubo de hielo que se derrite sobre una báscula",
  },
  {
    kicker: "8.4 · 5.º grado", title: "Propiedades de los materiales", sub: "cómo distinguir un material de otro",
    body: `
      <p class="lede">Una <b>propiedad</b> es algo que puedes observar o probar de un material. Las propiedades te ayudan a identificarlo.</p>
      ${rows(['material', ...M.PROPS], M.OBJECTS.map(o => [o[1], ...o.slice(2).map(yn)]))}
      <p>En la figura, un imán pasa sobre cada objeto. Solo levanta el clavo de acero. El cobre y el aluminio también son metales, pero un imán no los atrae.</p>
      <p>Otras propiedades: el color, la dureza y si un material es sólido, líquido o gas.</p>`,
    cam: { target: [ST.props, 1, 0], az: -6, el: 16, dist: 34 }, lit: 'magnet4', look: {}, scene: 'props',
    fig: "Un imán sobre seis materiales",
  },
  {
    kicker: "8.5 · 5.º grado", title: "Mezclar para hacer algo nuevo", sub: "sustancias nuevas, y el mismo peso",
    body: `
      <p class="lede">A veces, al mezclar dos sustancias se forma una <b>sustancia nueva</b> con propiedades nuevas.</p>
      <p>El bicarbonato (un polvo) y el vinagre (un líquido) burbujean al mezclarse. Producen un gas, el dióxido de carbono, que antes no estaba. En una bolsa cerrada, el gas infla la bolsa.</p>
      <p>Nada entró ni salió de la bolsa, así que el peso sigue igual (cantidades inventadas):</p>
      ${rows(['', 'weight'], [["bicarbonato", `${M.BAG.soda} g`], ['vinegar', `${M.BAG.vinegar} g`], ['bag', `${M.BAG.bag} g`], ["antes y después", `${M.BAG_G} g`]])}
      <p>No toda mezcla produce algo nuevo. La arena y las limaduras de hierro forman una <b>mezcla</b>. Cada una conserva sus propias propiedades, así que un imán puede sacar el hierro de nuevo.</p>`,
    cam: { target: [ST.react, 1.3, 0], az: 12, el: 14, dist: 20 }, lit: 'gas5', look: {}, scene: 'react',
    fig: "Bicarbonato y vinagre en una bolsa cerrada",
  },
];

const obj = o => ({ text: `${o[1][0].toUpperCase() + o[1].slice(1)}.`, facts: () => M.PROPS.map((p, i) => [p, yn(o[2 + i])]) });
export const PLATES = {
  stand1: { text: "Una bomba mete aire en el globo.", facts: () => [] },
  balloon1: { text: "El globo crece porque el aire de adentro ocupa espacio.", facts: s => [['filled', `${Math.round(M.fillB(s.c) * 100)}%`]] },
  air1: { text: "Partículas de aire: demasiado pequeñas para verse, pero empujan el globo y tienen peso.", facts: () => [["1 litro de aire", `unos ${M.AIR_G_PER_L} g`], [`${M.BALLOON_L} liters`, `unos ${M.BALLOON_AIR_G} g`]] },
  scale2: { text: "La báscula marca lo mismo antes y después de que el azúcar se disuelva.", facts: () => [["agua + azúcar", `${M.WATER_G} g + ${M.SUGAR_G} g`], ["agua con azúcar", `${M.SOLUTION_G} g`]] },
  glass2: { text: "Un vaso de agua. Sus partículas (azules) siempre se están moviendo.", facts: () => [['water', `${M.WATER_G} g`]] },
  sugar2: { text: "Partículas de azúcar (rojas) repartidas entre las partículas del agua. Son demasiado pequeñas para verse, pero siguen ahí.", facts: s => [['sugar', `${M.SUGAR_G} g`], ['looks', M.spread(s.c) > 0.5 ? 'dissolved' : "un terrón"]] },
  scale3: { text: "La báscula marca lo mismo mientras el hielo se derrite.", facts: () => [['weight', `${M.ICE_G} g`]] },
  ice3: { text: "Hielo: agua sólida. Si se calienta, se derrite y se vuelve líquido.", facts: s => [['melted', `${Math.round(M.melt(s.c) * 100)}%`]] },
  melt3: { text: "El agua derretida: las mismas partículas, ahora un líquido.", facts: () => [['weight', `${M.ICE_G} g`]] },
  table4: { text: "Seis objetos hechos de seis materiales.", facts: () => [] },
  magnet4: { text: "Un imán. Atrae el hierro y el acero, así que de estos seis solo levanta el clavo.", facts: () => [['pulled', M.MAGNETIC.join(', ')]] },
  nail4: obj(M.OBJECTS[0]), coin4: obj(M.OBJECTS[1]), foil4: obj(M.OBJECTS[2]), marble4: obj(M.OBJECTS[3]), spoon4: obj(M.OBJECTS[4]), salt4: obj(M.OBJECTS[5]),
  scale5: { text: "La báscula marca lo mismo antes y después de que burbujee.", facts: () => [['weight', `${M.BAG_G} g`]] },
  bag5: { text: "Una bolsa cerrada: nada puede entrar ni salir.", facts: s => [['bag', M.fizz(s.c) > 0.3 ? "inflada" : 'flat']] },
  vinegar5: { text: "Vinagre, un líquido.", facts: () => [['weight', `${M.BAG.vinegar} g`]] },
  soda5: { text: "Bicarbonato, un polvo blanco. Se transforma en sustancias nuevas mientras burbujea.", facts: () => [['weight', `${M.BAG.soda} g`]] },
  gas5: { text: "Gas dióxido de carbono: una sustancia nueva que se produjo al mezclar.", facts: () => [["peso total", `${M.BAG_G} g, sin cambio`]] },
};
