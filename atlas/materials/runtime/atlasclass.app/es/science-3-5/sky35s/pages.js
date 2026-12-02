// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "El Sol, las estrellas, la gravedad y las sombras", sub: "lo que nos muestran el giro y la órbita de la Tierra",
    body: `
      <p class="lede">Todos los días el Sol parece cruzar el cielo, y las sombras giran y cambian de largo. De noche, salen las estrellas.</p>
      <p>En realidad el Sol no se mueve por el cielo. La Tierra está girando. Este capítulo muestra cómo el giro de la Tierra, su viaje alrededor del Sol y su gravedad explican lo que vemos.</p>`,
    cam: { target: [ST.shadow, 2.5, 0], az: 18, el: 22, dist: 58 }, lit: 'sun3', look: {}, scene: 'shadow',
    fig: "La sombra de un poste durante el día",
  },
  {
    kicker: "11.1 · 5.º grado", title: "La gravedad jala hacia abajo", sub: "y abajo significa hacia el centro de la Tierra",
    body: `
      <p class="lede">La <b>gravedad</b> es una fuerza de atracción entre objetos. La gravedad de la Tierra jala todo hacia el <b>centro</b> de la Tierra.</p>
      <p>La Tierra es una esfera, así que “abajo” es distinto en lugares distintos. En la figura, hay personas de pie en cuatro lados de la Tierra. Cada una suelta una pelota, y todas las pelotas caen hacia el centro, hasta el suelo, a los pies de esa persona.</p>
      <p>Por eso las personas del otro lado del mundo no se caen. Para ellas, abajo también es hacia el centro de la Tierra.</p>`,
    cam: { target: [ST.gravity, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pull1', look: {}, scene: 'gravity',
    fig: "Abajo es hacia el centro de la Tierra",
  },
  {
    kicker: "11.2 · 5.º grado", title: "El Sol es una estrella", sub: "se ve más brillante porque está más cerca",
    body: `
      <p class="lede">El Sol es una <b>estrella</b>, como las que vemos de noche. Se ve mucho más grande y brillante porque está mucho más cerca de nosotros.</p>
      <p>El Sol está a unos ${M.SUN_MKM} millones de km. Su luz tarda unos ${M.SUN_LIGHT[0]} minutos y ${M.SUN_LIGHT[1]} segundos en llegar a nosotros. La siguiente estrella más cercana, Proxima Centauri, está a unos ${M.PROXIMA_SHOW} años luz: su luz tarda más de ${Math.floor(M.PROXIMA_SHOW)} años en llegar aquí. Está unas ${k(M.TIMES_FARTHER)} veces más lejos que el Sol.</p>
      <p>Puedes ver la misma idea con dos lámparas idénticas (ejemplo inventado). Una está a ${M.LAMPS.near} m de ti y otra a ${M.LAMPS.far} m. La más cercana se ve mucho más brillante.</p>
      <p class="small">Distancias: la unidad astronómica (UAI) y las mediciones de Gaia de Proxima Centauri.</p>`,
    cam: { target: [ST.stars + 0.5, 1.6, 0], az: 0, el: 10, dist: 56 }, lit: 'sun2', look: {}, scene: 'stars',
    fig: "Dos estrellas, una cerca y otra lejos",
  },
  {
    kicker: "11.3 · 5.º grado", title: "Las sombras durante el día", sub: "cambian de largo y de dirección",
    body: `
      <p class="lede">Una <b>sombra</b> se forma donde un objeto bloquea la luz del Sol. Siempre apunta en dirección contraria al Sol.</p>
      <p>Por la mañana el Sol está bajo en el este, así que la sombra de un poste es larga y apunta al oeste. Al mediodía el Sol está en lo más alto, así que la sombra es la más corta. Por la tarde el Sol está bajo en el oeste, y la sombra vuelve a ser larga, apuntando al este.</p>
      <p>Este es un poste de ${M.POST} m en un día inventado:</p>
      ${rows(['time', "altura del Sol", 'shadow', "la sombra apunta"], M.TABLE_H.map(h => [M.clock(h), `${Math.round(M.sunAlt(h))}°`, `${M.r2(M.shadowLen(h)).toFixed(2)} m`, M.way(M.sunAz(h) + 180)]))}`,
    cam: { target: [ST.shadow, 2.5, 0], az: -20, el: 30, dist: 48 }, lit: 'shadow3', look: {}, scene: 'shadow',
    fig: "La sombra gira y se acorta",
  },
  {
    kicker: "11.4 · 5.º grado", title: "Día y noche", sub: "La Tierra gira una vez al día",
    body: `
      <p class="lede">La Tierra gira sobre su <b>eje</b> una vez cada ${M.DAY_H} horas. Eso es un día.</p>
      <p>El Sol alumbra solo la mitad de la Tierra que lo mira. Esa mitad tiene <b>día</b>. La otra mitad tiene <b>noche</b>. Conforme la Tierra gira, cada lugar pasa del día a la noche y de nuevo al día.</p>
      <p>La Tierra gira ${M.DEG_PER_H}° cada hora. Como gira hacia el este, el Sol parece salir por el este y ocultarse por el oeste.</p>`,
    cam: { target: [ST.spin - 2.5, 0, 0], az: 16, el: 20, dist: 38 }, lit: 'person4', look: {}, scene: 'spin',
    fig: "La Tierra girando bajo la luz del Sol",
  },
  {
    kicker: "11.5 · 5.º grado", title: "Las estrellas durante el año", sub: "la órbita de la Tierra cambia el cielo nocturno",
    body: `
      <p class="lede">La Tierra también viaja alrededor del Sol. Un viaje, u <b>órbita</b>, dura un año: unos ${M.YEAR_D} días.</p>
      <p>De noche miramos desde el lado oscuro de la Tierra, el que está lejos del Sol. Conforme la Tierra avanza por su órbita, el lado de la noche mira hacia estrellas distintas. Por eso algunos grupos de estrellas, llamados <b>constelaciones</b>, solo se ven en ciertas épocas del año.</p>
      <p>En el hemisferio norte, ${M.SKY[0][0]} brilla en el cielo del atardecer en ${M.SKY[0][1]}. ${M.SKY[1][0]} brilla en el cielo del atardecer en ${M.SKY[1][1]}.</p>`,
    cam: { target: [ST.orbit, 0, 0], az: 0, el: 28, dist: 62 }, lit: 'earth5', look: {}, scene: 'orbit',
    fig: "La órbita de la Tierra y dos constelaciones",
  },
];

export const PLATES = {
  ground3: { text: "Suelo plano, con el norte, el sur, el este y el oeste marcados.", facts: () => [] },
  post3: { text: `Un poste de ${M.POST} m de alto. Bloquea la luz del Sol que viene detrás de él.`, facts: () => [['height', `${M.POST} m`]] },
  shadow3: { text: "La sombra del poste. Apunta en dirección contraria al Sol y es la más corta cuando el Sol está en lo más alto.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['length', M.shadowText(h)], ['points', M.way(M.sunAz(h) + 180)]]; } },
  sun3: { text: "El Sol en un día inventado: sale por el este, está en lo más alto al mediodía en el sur y se oculta por el oeste.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['height', `${Math.round(M.sunAlt(h))}°`]]; } },
  path3: { text: "El recorrido del Sol por el cielo. Lo produce el giro de la Tierra.", facts: () => [['highest', `${M.NOON_ALT}° al mediodía`]] },
  earth1: { text: "La Tierra, una esfera. Su gravedad jala hacia su centro.", facts: () => [] },
  people1: { text: "Personas de pie en cuatro lados de la Tierra. Para cada una, abajo es hacia el centro.", facts: () => [] },
  balls1: { text: "La pelota que suelta cada persona cae hacia el centro de la Tierra.", facts: () => [] },
  pull1: { text: "La atracción de la gravedad: cada flecha apunta al centro de la Tierra.", facts: () => [["una pelota que cae acelera", `${M.G} m/s cada segundo`]] },
  earth2: { text: "La Tierra, desde donde vemos las estrellas.", facts: () => [] },
  sun2: { text: "El Sol: una estrella, y la más cercana a nosotros.", facts: () => [['distance', `unos ${M.SUN_MKM} millones de km`], ["la luz tarda", `${M.SUN_LIGHT[0]} min ${M.SUN_LIGHT[1]} s`]] },
  view2: { text: "Qué tan grande se ve cada estrella desde la Tierra: su tamaño dividido entre su distancia.", facts: () => [] },
  star2: { text: "Una estrella tan grande como el Sol, pero mucho más lejana, así que se ve como un punto tenue.", facts: () => [["Próxima Centauri", `${M.PROXIMA_SHOW} light-years`], ["veces más lejos que el Sol", `about ${k(M.TIMES_FARTHER)}`]] },
  light2: { text: "La luz viaja hacia la Tierra. La luz de las estrellas lejanas tarda años en llegar.", facts: () => [] },
  earth4: { text: "La Tierra, iluminada de un lado por el Sol.", facts: () => [] },
  axis4: { text: "El eje de la Tierra, la línea sobre la que gira.", facts: () => [["una vuelta", `${M.DAY_H} hours`]] },
  equator4: { text: "El ecuador, que gira con la Tierra.", facts: () => [['turns', `${M.DEG_PER_H}° por hora`]] },
  person4: { text: "Una persona que el giro de la Tierra lleva del día a la noche.", facts: s => [["hora local", M.clock(M.hourAt(s.c))]] },
  sun5: { text: "El Sol, en el centro de la órbita de la Tierra.", facts: () => [] },
  orbit5: { text: "El recorrido de la Tierra alrededor del Sol. Un viaje es un año.", facts: () => [["una vuelta", `${M.YEAR_D} days`]] },
  earth5: { text: "La Tierra. La flecha muestra hacia dónde mira su lado de la noche.", facts: s => [["el cielo nocturno muestra", M.facing(s.c) < 0 ? "otras estrellas" : M.SKY[M.facing(s.c)][0]]] },
  stars05: { text: `${M.SKY[0][0]}, una constelación del cielo del atardecer en invierno en el hemisferio norte.`, facts: () => [] },
  stars15: { text: `${M.SKY[1][0]}, una constelación del cielo del atardecer en verano en el hemisferio norte.`, facts: () => [] },
};
