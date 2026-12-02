// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const MONTH = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Tiempo atmosférico y clima", sub: "medir el cielo y encontrar sus patrones",
    body: `
      <p class="lede">El <b>tiempo atmosférico</b> es cómo está el aire en un lugar y un momento: caliente o frío, húmedo o seco, en calma o con viento.</p>
      <p>Los científicos miden el tiempo todos los días y buscan patrones. Los patrones les ayudan a predecir cómo suele estar el tiempo.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: -12, el: 10, dist: 46 }, lit: 'thermo1', look: {}, scene: 'station',
    fig: "Una estación meteorológica",
  },
  {
    kicker: '3.1 · Grade 3', title: "Medir el tiempo atmosférico", sub: "instrumentos que miden el aire",
    body: `
      <p class="lede">Una <b>estación meteorológica</b> tiene instrumentos que miden el tiempo.</p>
      <ul class="rules">
        <li><b>Termómetro:</b> mide la temperatura, qué tan caliente está el aire, en grados (°F).</li>
        <li><b>Pluviómetro:</b> recoge la lluvia y la nieve para medir cuánta cayó, en pulgadas.</li>
        <li><b>Veleta:</b> señala la dirección de donde viene el viento.</li>
        <li><b>Anemómetro:</b> sus copas giran más rápido cuando el viento es más fuerte.</li>
      </ul>
      <p>En la figura pasa un día (lecturas inventadas). El aire se calienta de ${M.DAY.low} °F a ${M.DAY.high} °F. Una nube pasa por la tarde y deja ${M.DAY.rain} pulgadas de lluvia. El viento sopla del ${M.DAY.from}.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: 16, el: 10, dist: 42 }, lit: 'gauge1', look: {}, scene: 'station',
    fig: "Un día en la estación",
  },
  {
    kicker: '3.2 · Grade 3', title: "Datos del tiempo en una gráfica", sub: "patrones que ayudan a predecir",
    body: `
      <p class="lede">El tiempo cambia de un día a otro. Pero si lo registras durante muchos años, aparecen patrones.</p>
      <p>La gráfica de barras muestra cuánta lluvia y nieve (derretida) cae en Chicago en un mes normal. Es un promedio de ${M.NORMAL_YEARS} años.</p>
      ${rows(['', 'month', 'normal'], [['wettest', MONTH[M.WETTEST], `${f2(M.PRECIP[M.WETTEST])} in`], ['driest', MONTH[M.DRIEST], `${f2(M.PRECIP[M.DRIEST])} in`],
        ['warmest', MONTH[M.WARMEST], `${f1(M.TEMP[M.WARMEST])} °F`], ['coldest', MONTH[M.COLDEST], `${f1(M.TEMP[M.COLDEST])} °F`]])}
      <p>El patrón permite predecir: si planeas un día de campo en Chicago en ${MONTH[M.WARMEST]}, lo más probable es que haga calor. Un año entero trae unas ${M.YEAR_PRECIP} pulgadas.</p>
      <p class="small">Normales de 1991–2020, Servicio Meteorológico Nacional, oficina de Chicago.</p>`,
    cam: { target: [ST.year, 3.6, 0], az: 0, el: 8, dist: 44 }, lit: 'month2', look: {}, scene: 'year',
    fig: "La lluvia de Chicago, mes por mes",
  },
  {
    kicker: "3.3 · 3.er grado", title: "Climas del mundo", sub: "el tiempo habitual de un lugar",
    body: `
      <p class="lede">El <b>clima</b> es el tiempo habitual de un lugar a lo largo de muchos años. El tiempo atmosférico es de un día; el clima es el patrón.</p>
      <p>Los lugares cerca del ecuador reciben la luz del Sol más directa, así que son cálidos. Los lugares cerca de los polos reciben la luz inclinada, así que son fríos.</p>
      ${rows(['climate', 'where', "cómo es"], M.CLIMATES)}
      <p>Los seres vivos se adaptan a su clima. Los osos polares tienen un pelaje grueso para el frío. Los cactus guardan agua para el desierto seco.</p>`,
    cam: { target: [ST.globe - 1, 0, 0], az: 10, el: 6, dist: 46 }, lit: 'tropics3', look: {}, scene: 'globe',
    fig: "Las zonas climáticas de la Tierra",
  },
  {
    kicker: "3.4 · 3.er grado", title: "Mantenerse a salvo del mal tiempo", sub: "diseños que reducen el daño",
    body: `
      <p class="lede">Las personas no pueden detener las tormentas, pero pueden diseñar maneras de reducir el daño que causan.</p>
      ${rows(['hazard', "diseños que ayudan"], M.HAZARDS)}
      <p>En la figura, una lluvia fuerte hace crecer el río. El <b>dique</b>, un muro largo de tierra, mantiene el agua lejos del pueblo. Un rayo cae en el alto <b>pararrayos</b>, y un cable lo lleva sin peligro hasta la tierra en lugar de pasar por la casa.</p>
      <p>Los pronósticos y las alertas del tiempo también ayudan: dan a la gente tiempo para prepararse o ponerse a salvo.</p>`,
    cam: { target: [ST.hazard - 0.5, 3.6, 0], az: -14, el: 12, dist: 48 }, lit: 'levee4', look: {}, scene: 'hazard',
    fig: "Un dique y un pararrayos",
  },
];

export const PLATES = {
  ground1: { text: "Un lugar abierto, para que los edificios y los árboles no bloqueen el viento ni la lluvia.", facts: () => [] },
  thermo1: { text: "Un termómetro. El líquido rojo sube cuando el aire se calienta.", facts: s => [['now', `${Math.round(M.tempAt(s.c))} °F`], ['low', `${M.DAY.low} °F`], ['high', `${M.DAY.high} °F`]] },
  gauge1: { text: "Un pluviómetro. El agua de adentro muestra cuánta lluvia cayó.", facts: s => [["lluvia hasta ahora", `${M.rainAt(s.c).toFixed(1)} in`]] },
  pole1: { text: "Un poste alto sostiene los instrumentos del viento a la intemperie.", facts: () => [] },
  vane1: { text: "Una veleta. Su flecha señala de dónde viene el viento.", facts: () => [["viento del", `the ${M.DAY.from}`]] },
  cups1: { text: "Un anemómetro. Cuanto más fuerte es el viento, más rápido giran sus copas.", facts: () => [] },
  cloud1: { text: "Una nube de lluvia que pasa por la tarde.", facts: s => [['raining', M.raining(s.c) > 0.5 ? 'yes' : 'no']] },
  wind1: { text: `El viento, que sopla del ${M.DAY.from}.`, facts: () => [] },
  axis2: { text: "La gráfica: los meses abajo, las pulgadas a un lado.", facts: () => [] },
  bars2: { text: "La lluvia y la nieve normales de Chicago cada mes, 1991–2020 (Servicio Meteorológico Nacional).", facts: () => [["todo el año", `${M.YEAR_PRECIP} in`], ['wettest', M.MONTHS[M.WETTEST]], ['driest', M.MONTHS[M.DRIEST]]] },
  month2: { text: "El mes que se está dibujando.", facts: s => { const m = M.monthAt(s.c); return [['month', M.MONTHS[m]], ["lluvia y nieve", `${f2(M.PRECIP[m])} in`], ['temperature', `${f1(M.TEMP[m])} °F`]]; } },
  tropics3: { text: "La zona tropical, cerca del ecuador: calor todo el año.", facts: () => [["desde el ecuador", `hasta ${M.TILT}°`]] },
  northT3: { text: "La zona templada del norte: veranos cálidos e inviernos fríos. Aquí está la mayor parte de Estados Unidos.", facts: () => [] },
  southT3: { text: "La zona templada del sur.", facts: () => [] },
  northP3: { text: "La zona polar del norte, alrededor del Ártico: frío todo el año.", facts: () => [] },
  southP3: { text: "La zona polar del sur: la Antártida, el continente más frío, con más viento y más seco.", facts: () => [] },
  sun3: { text: "La luz del Sol llega directa cerca del ecuador y inclinada cerca de los polos.", facts: () => [] },
  land4: { text: "Terreno bajo junto a un río, donde se construye un pueblo.", facts: () => [] },
  river4: { text: "El río. Después de una lluvia fuerte, crece.", facts: s => [['level', M.flood(s.c) > 0.5 ? 'flooding' : 'normal']] },
  levee4: { text: "Un dique: un muro largo de tierra que mantiene el agua de la inundación lejos del pueblo.", facts: () => [] },
  house4: { text: "Una casa, que el dique mantiene seca y el pararrayos protege.", facts: () => [] },
  rod4: { text: "Un pararrayos, con un cable que baja hasta la tierra.", facts: () => [] },
  bolt4: { text: "El rayo cae en el pararrayos alto y baja por el cable hasta la tierra.", facts: () => [] },
  storm4: { text: "Una nube de tormenta que trae lluvia fuerte y rayos.", facts: () => [] },
};
