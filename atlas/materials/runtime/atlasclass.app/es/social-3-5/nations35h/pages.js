// Native nations of North America, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MAPCAM = { target: at('areas', -97, 38.5), az: 0, el: 56, dist: 76 };
const DIO = k => ({ target: [ST[k], 0.6, 0.4], az: 0, el: 34, dist: 42 });

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Naciones originarias de Norteamérica", sub: "cómo la tierra dio forma a cada modo de vida",
    body: `
      <p class="lede">Los pueblos vivieron en América del Norte durante muchos miles de años antes de que llegaran los europeos. Formaron cientos de <b>naciones</b>, cada una con su propia lengua, sus creencias y su gobierno.</p>
      <p>Las naciones que vivían en el mismo tipo de lugar a menudo vivían de manera parecida. Los historiadores las agrupan en <b>áreas culturales</b>. La tierra, el agua y el clima de cada área dieron forma a sus casas, su comida y su ropa.</p>
      ${rows(["área cultural", "algunas de sus naciones"], M.AREAS.map(a => [a.name, a.nations.join(', ')]))}
      <p>La figura ilumina un área a la vez. Sus bordes están dibujados solo de manera aproximada.</p>`,
    cam: MAPCAM, lit: 'area', look: { today: 0 }, scene: 'areas',
    fig: "Áreas culturales de América del Norte",
  },
  {
    kicker: "3.1 · 5.º grado", title: "Los Bosques del Este", sub: "casas largas y las Tres Hermanas",
    body: `
      <p class="lede">Los Bosques del Este tenían selvas espesas, muchos ríos e inviernos fríos.</p>
      <p>Los <b>haudenosaunee</b> (iroqueses) vivían en <b>casas largas</b> hechas de postes de madera cubiertos con corteza de olmo. Muchas familias de un mismo clan compartían una casa larga. Las madres del clan elegían a los jefes.</p>
      <p>Cultivaban juntas las <b>Tres Hermanas</b>: el maíz crece alto, el frijol trepa por los tallos del maíz y las anchas hojas de la calabaza dan sombra a la tierra. La figura siembra un huerto y lo hace crecer.</p>
      <p>Cinco naciones, los ${M.NATIONS5.slice(0, -1).join(', ')} y los ${M.NATIONS5.at(-1)}, se unieron bajo la Gran Ley de la Paz para formar la <b>Confederación Haudenosaunee</b>. Los tuscarora se unieron hacia ${M.TUSCARORA}, y así fueron seis.</p>`,
    cam: DIO('woodlands'), lit: 'sisters', look: { today: 0 }, scene: 'woodlands',
    fig: "Una casa larga y un huerto de las Tres Hermanas",
  },
  {
    kicker: "3.2 · 5.º grado", title: "Las Grandes Llanuras", sub: "el bisonte y el caballo",
    body: `
      <p class="lede">Las Grandes Llanuras son un mar de pasto. Enormes manadas de <b>bisontes</b> (búfalos) las recorrían.</p>
      <p>Naciones como los lakota, los cheyene y los comanche seguían a las manadas. Sus casas eran los <b>tipis</b>: postes cubiertos con pieles de bisonte, fáciles de desarmar y de cargar.</p>
      <p>Aprovechaban cada parte del bisonte:</p>
      ${rows(['part', "se usa para"], M.BISON_USES)}
      <p>Los colonos españoles trajeron caballos a América. Para los años 1700, muchas naciones de las Llanuras montaban a caballo para cazar y viajar.</p>`,
    cam: DIO('plains'), lit: 'bison', look: { today: 0 }, scene: 'plains',
    fig: "Un campamento de tipis y una manada de bisontes",
  },
  {
    kicker: "3.3 · 5.º grado", title: "El Suroeste", sub: "pueblos en una tierra seca",
    body: `
      <p class="lede">El Suroeste es caluroso y seco, con poca lluvia.</p>
      <p>Los pueblos <b>pueblo</b>, como los hopi y los zuni, construían casas de <b>adobe</b>: ladrillos de barro y paja secados al sol. Los gruesos muros de adobe se mantienen frescos de día y tibios de noche.</p>
      <p>Las casas se apilaban en pisos, cada uno más atrás que el de abajo. La gente subía por <b>escaleras</b> hasta los techos. Cultivaban maíz, frijol y calabaza, y usaban cada gota de agua con cuidado.</p>
      <p>Los <b>diné</b> (navajos) construían casas redondas llamadas <b>hogans</b>, con la puerta mirando al este, hacia el sol naciente.</p>`,
    cam: DIO('southwest'), lit: 'pueblo', look: { today: 0 }, scene: 'southwest',
    fig: "Un pueblo y un hogan",
  },
  {
    kicker: "3.4 · 5.º grado", title: "La Costa del Noroeste", sub: "cedro y salmón",
    body: `
      <p class="lede">La Costa del Noroeste es lluviosa, con altos bosques de cedro y ríos llenos de peces.</p>
      <p>Cada año los <b>salmones</b> nadan río arriba. Naciones como los tlingit, los haida y los chinook pescaban y secaban lo suficiente para todo el año.</p>
      <p>Con tanta comida cerca, podían quedarse en un solo lugar. Construían grandes <b>casas de tablones</b> de cedro, tallaban canoas de un solo tronco de cedro y levantaban <b>tótems</b> tallados con animales que contaban la historia de una familia.</p>
      <p>En un <b>potlatch</b>, una familia ofrecía un banquete y daba regalos para marcar un acontecimiento importante.</p>`,
    cam: DIO('northwest'), lit: 'totem', look: { today: 0 }, scene: 'northwest',
    fig: "Una casa de tablones, un tótem y la migración de los salmones",
  },
  {
    kicker: "3.5 · 5.º grado", title: "Las naciones nativas hoy", sub: "con gobiernos propios",
    body: `
      <p class="lede">Las naciones nativas no son solo parte del pasado. Hoy viven millones de personas nativas en Estados Unidos.</p>
      <p>Estados Unidos reconoce ${M.TRIBES} tribus. Cada una es una nación <b>soberana</b>: tiene su propio gobierno, hace sus propias leyes y dirige sus propias escuelas, tribunales y policía.</p>
      <p>La Nación Navajo tiene el territorio más grande, de unas ${M.NAVAJO_MI2.toLocaleString('en-US')} millas cuadradas en Arizona, Nuevo México y Utah. La figura marca las capitales de tres naciones:</p>
      ${rows(['nation', 'capital'], M.CAPS.map(c => [c[0], c[1]]))}`,
    cam: MAPCAM, lit: 'today', look: { today: 1 }, scene: 'areas',
    fig: "Las capitales actuales de tres naciones nativas",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "América del Norte, hogar de naciones nativas durante muchos miles de años.", facts: () => [["áreas culturales mostradas", String(M.AREAS.length)]] },
  area: { text: "Un área cultural: naciones cuya tierra les dio modos de vida parecidos.", facts: s => { const a = M.AREAS[M.areaAt(c(s))]; return [['area', a.name], ['nations', a.nations.join(', ')]]; } },
  today: { text: `Hoy Estados Unidos reconoce ${M.TRIBES} tribus, cada una con su propio gobierno.`, facts: s => { const k = M.CAPS[M.capAt(c(s))]; return [['nation', k[0]], ['capital', k[1]]]; } },
  longhouse: { text: "Una casa larga: postes doblados en arco y cubiertos con corteza de olmo. Las familias de un clan vivían a lo largo de ella, cada una con su propio fuego.", facts: () => [['people', "Haudenosaunee"], ['material', "madera y corteza de olmo"]] },
  sisters: { text: "Las Tres Hermanas: el maíz sostiene al frijol y la calabaza ahoga la maleza con su sombra.", facts: s => [['now', M.stage(c(s))]] },
  camp: { text: "Tipis: postes y pieles de bisonte, fáciles de recoger y de mover detrás de las manadas.", facts: () => [['people', "Lakota"], ['material', "postes y piel de bisonte"]] },
  bison: { text: "El bisonte daba comida, ropa, refugio y herramientas.", facts: s => { const u = M.BISON_USES[M.useAt(c(s))]; return [[u[0], u[1]]]; } },
  rider: { text: "Los caballos llegaron de las colonias españolas y se extendieron hacia el norte por las Llanuras.", facts: () => [['by', "los años 1700"]] },
  pueblo: { text: "Un pueblo: casas de adobe apiladas en pisos, a las que se llegaba por escaleras.", facts: () => [['stories', String(M.STORIES)], ['material', "adobe (barro y paja secados al sol)"]] },
  climber: { text: "Las escaleras llevaban de un techo a otro.", facts: s => [['story', String(Math.min(M.STORIES, Math.floor(M.climb(c(s))) + 1))]] },
  hogan: { text: "Un hogan diné: redondo, de troncos y tierra, con la puerta mirando al este.", facts: () => [["la puerta mira al", 'east']] },
  plankhouse: { text: "Una casa de tablones: tablas de cedro sobre un armazón de cedro.", facts: () => [['material', 'cedar']] },
  totem: { text: "Un tótem, tallado en cedro con animales que cuentan la historia de una familia.", facts: () => [['material', 'cedar']] },
  salmon: { text: "Los salmones nadan río arriba cada año. Secos, alimentaban a la gente todo el invierno.", facts: () => [["peces mostrados", String(M.SALMON)]] },
  canoe: { text: "Una canoa tallada de un solo árbol de cedro.", facts: () => [['material', "un tronco de cedro"]] },
};
