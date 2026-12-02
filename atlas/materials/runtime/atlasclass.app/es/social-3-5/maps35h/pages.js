// Maps and the five themes, page by page: text on the left; for the figure on the right the camera, the one lit thing
// and which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Mapas y los cinco temas", sub: "cómo leer un mapa y cinco formas de ver un lugar",
    body: `
      <p class="lede">Un <b>mapa</b> es un dibujo de un lugar visto desde arriba.</p>
      <p>Este mapa muestra Estados Unidos. El norte está arriba. La <b>rosa de los vientos</b> muestra los cuatro <b>puntos cardinales</b>: norte, este, sur y oeste.</p>
      <p>Entre ellos están los <b>puntos intermedios</b>: noreste, sureste, suroeste y noroeste. Mira cómo el puntero rojo nombra cada uno por turno.</p>`,
    cam: { target: at('cover', -95, 36.5), az: 0, el: 58, dist: 84 }, lit: 'rose', look: { grid: 0 }, scene: 'cover',
    fig: "Estados Unidos y una rosa de los vientos",
  },
  {
    kicker: "1.1 · Grado 3", title: "Las partes de un mapa", sub: "título, rosa de los vientos, leyenda y escala",
    body: `
      <p class="lede">La mayoría de los mapas tienen las mismas partes. Cada parte te ayuda a leer el mapa.</p>
      <ul class="rules">
        <li><b>Título</b>: dice qué muestra el mapa.</li>
        <li><b>Rosa de los vientos</b>: muestra las direcciones.</li>
        <li><b>Clave</b>, o <b>leyenda</b>: dice qué significa cada símbolo.</li>
        <li><b>Escala</b>: dice qué tan lejos están las cosas en realidad.</li>
      </ul>
      <p>En este mapa del pueblo, la clave dice que el edificio con el techo oscuro es la escuela. La persona sale de su casa y camina ${M.EAST1} cuadras al este y luego ${M.NORTH1} cuadras al norte para llegar.</p>`,
    cam: { target: [ST.town + 2.2, 0, 0.6], az: 0, el: 50, dist: 50 }, lit: 'walk', look: { grid: 0 }, scene: 'town',
    fig: "Un mapa del pueblo: el camino a la escuela",
  },
  {
    kicker: "1.2 · Grado 3", title: "Escala y distancia", sub: "¿qué tan lejos está en realidad?",
    body: `
      <p class="lede">Un mapa es mucho más pequeño que el lugar que muestra. La <b>escala</b> te dice cuánto más pequeño.</p>
      <p>En este mapa, un tramo de la barra de escala representa ${M.SCALE.miles} millas. Coloca la barra de Millbrook a Pine Hill. Cabe ${M.SCALE.lengths} veces.</p>
      <div class="eq">${M.SCALE.lengths} × ${M.SCALE.miles} millas = ${M.MILES2} millas</div>
      <p>Así que los pueblos están a unas ${M.MILES2} millas de distancia. Un camino con curvas es más largo que la línea recta entre ellos.</p>`,
    cam: { target: [ST.scale, 0, 0.4], az: 0, el: 46, dist: 42 }, lit: 'ruler', look: { grid: 0 }, scene: 'scale',
    fig: "Medir con una barra de escala",
  },
  {
    kicker: '1.3 · Grade 3', title: "Continentes y océanos", sub: "las porciones más grandes de tierra y de agua",
    body: `
      <p class="lede">La Tierra tiene siete <b>continentes</b> y cinco <b>océanos</b>.</p>
      <p>Los continentes, del más grande al más pequeño, son ${M.CONTINENTS.slice(0, -1).join(', ')} y ${M.CONTINENTS.at(-1)}. La Antártida, alrededor del Polo Sur, queda debajo del borde inferior de este mapa.</p>
      <p>Los océanos, del más grande al más pequeño, son el ${M.OCEANS.slice(0, -1).join(', ')} y ${M.OCEANS.at(-1)}. Cerca del 71 por ciento de la superficie de la Tierra es agua.</p>
      <p>Estados Unidos está en América del Norte. La figura ilumina un continente a la vez.</p>`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'cont', look: { grid: 0 }, scene: 'world',
    fig: "Los continentes y los océanos",
  },
  {
    kicker: "1.4 · 4.º grado", title: "Latitud y longitud", sub: "una cuadrícula que le da a cada lugar una dirección",
    body: `
      <p class="lede">Las líneas de <b>latitud</b> y <b>longitud</b> forman una cuadrícula sobre la Tierra. Cada lugar tiene un punto en ella.</p>
      <ul class="rules">
        <li>Las líneas de <b>latitud</b> van de este a oeste. Dicen qué tan al norte o al sur del <b>ecuador</b> está un lugar. El ecuador es 0°.</li>
        <li>Las líneas de <b>longitud</b> van de norte a sur. Dicen qué tan al este o al oeste del <b>meridiano de Greenwich</b> (meridiano cero) está un lugar. Ese meridiano es 0° y pasa por Londres.</li>
      </ul>
      <p>El ecuador divide la Tierra en los <b>hemisferios</b> norte y sur. El meridiano de Greenwich ayuda a dividirla en los hemisferios occidental y oriental.</p>
      ${rows(['city', 'latitude', 'longitude'], M.CITIES.map(c => [c.name, M.fmtLat(c.lat), M.fmtLon(c.lon)]))}`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'city', look: { grid: 1 }, scene: 'world',
    fig: "El ecuador, el meridiano de Greenwich y cuatro ciudades",
  },
  {
    kicker: "1.5 · 3.er grado", title: "Los cinco temas de la geografía", sub: "cinco formas de ver un lugar",
    body: `
      <p class="lede">Los geógrafos se hacen cinco tipos de preguntas sobre un lugar. Son los <b>cinco temas de la geografía</b>.</p>
      <ul class="rules">
        <li><b>Ubicación</b>: ¿dónde está? Una ubicación exacta es como una dirección. Una ubicación relativa compara: el pueblo está al este del río.</li>
        <li><b>Lugar</b>: ¿cómo es? Las colinas y los ríos son características físicas. Las casas y los caminos son características humanas.</li>
        <li><b>Interacción entre los seres humanos y el medio ambiente</b>: ¿cómo se cambian las personas y la tierra unas a otras? Los agricultores aran los campos. La gente construye un puente para cruzar un río.</li>
        <li><b>Movimiento</b>: ¿cómo viajan las personas, las mercancías y las ideas? En camión, en barco, por teléfono.</li>
        <li><b>Región</b>: ¿qué área tiene algo en común? Las granjas al este del río forman una región agrícola.</li>
      </ul>`,
    cam: { target: [ST.themes, 0.4, 0.2], az: 0, el: 36, dist: 50 }, lit: 'themes', look: { grid: 0 }, scene: 'themes',
    fig: "Un valle con un río, un tema a la vez",
  },
];

const c = s => s.c;
export const PLATES = {
  usmap: { text: "Estados Unidos, visto desde arriba. En la mayoría de los mapas el norte está arriba.", facts: () => [["parte de arriba del mapa", 'north']] },
  rose: { text: "La rosa de los vientos muestra las direcciones. El puntero rojo nombra cada una por turno.", facts: s => { const d = M.DIRS[M.dirAt(c(s)).k]; return [['pointing', `${d[0]} (${d[1]})`], ['cardinal', "N, E, S, O"], ['intermediate', "NE, SE, SO, NO"]]; } },
  town: { text: "Un pueblo inventado. Las calles van de este a oeste; las avenidas, de norte a sur.", facts: () => [["cuadras de ancho", String(M.TOWN.cols - 1)]] },
  river: { text: "En la mayoría de los mapas el agua se dibuja en azul.", facts: () => [['symbol', "línea azul"]] },
  school: { text: "La escuela: la clave muestra su símbolo, un edificio con el techo oscuro.", facts: () => [["desde la casa", `${M.EAST1} al este, ${M.NORTH1} al norte`]] },
  key: { text: "La clave, o leyenda, dice qué significa cada símbolo del mapa.", facts: () => [['symbols', "casa, escuela, parque, río"]] },
  bar: { text: "La barra de escala: cada tramo representa una cuadra.", facts: () => [["1 tramo", "1 cuadra"]] },
  rose1: { text: "La rosa de los vientos. El norte está arriba, así que el este queda a la derecha.", facts: () => [['up', 'north'], ['right', 'east']] },
  walk: { text: `El camino a la escuela: ${M.EAST1} cuadras al este y luego ${M.NORTH1} cuadras al norte.`, facts: s => { const w = M.walker(c(s)); return [['east', `${Math.floor(w.x + 1e-6)} de ${M.EAST1} cuadras`], ['north', `${Math.floor(w.y + 1e-6)} de ${M.NORTH1} cuadras`]]; } },
  county: { text: "Un mapa de un condado con dos pueblos inventados.", facts: () => [['towns', "Millbrook, Pine Hill"]] },
  bar2: { text: `En este mapa, un tramo de la barra de escala representa ${M.SCALE.miles} millas.`, facts: () => [["1 tramo", `${M.SCALE.miles} miles`]] },
  ruler: { text: "La barra de escala colocada de punta a punta de un pueblo al otro.", facts: s => { const n = M.laid2(c(s)); return [["tramos colocados", `${n} of ${M.SCALE.lengths}`], ['distance', `${n * M.SCALE.miles} miles`]]; } },
  world: { text: "Todo el mundo, aplanado sobre papel. Un globo terráqueo lo muestra sin estirarlo.", facts: () => [['continents', String(M.CONTINENTS.length)], ['oceans', String(M.OCEANS.length)]] },
  cont: { text: "Un continente es una de las siete mayores extensiones de tierra de la Tierra.", facts: s => [['lit', M.contAt(c(s))], ['largest', M.CONTINENTS[0]], ['smallest', M.CONTINENTS.at(-1)]] },
  equator: { text: "El ecuador: latitud 0°, la línea a medio camino entre el Polo Norte y el Polo Sur.", facts: () => [['latitude', '0°']] },
  meridian: { text: "El meridiano de Greenwich: longitud 0°. Pasa por Greenwich, en Londres.", facts: () => [['longitude', '0°']] },
  city: { text: "La latitud y la longitud de una ciudad: donde se cruzan sus dos líneas.", facts: s => { const cy = M.CITIES[M.cityAt(c(s)).k]; return [['city', cy.name], ['latitude', M.fmtLat(cy.lat)], ['longitude', M.fmtLon(cy.lon)]]; } },
  valley: { text: "Un valle con un río inventado: colinas, un río, un pueblo, un camino y granjas.", facts: () => [['themes', String(M.THEMES.length)]] },
  themes: { text: "Los cinco temas de la geografía. Lo que está en rojo pertenece al tema que se lee.", facts: s => { const t = M.THEMES[M.themeAt(c(s))]; return [['theme', t[0]], ['asks', t[1]]]; } },
};
