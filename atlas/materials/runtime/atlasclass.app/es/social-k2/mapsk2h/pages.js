// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Mapas y globos terráqueos", sub: "claves del mapa, direcciones, tierra y agua",
    body: `
      <p class="lede">Un <b>globo terráqueo</b> es un modelo de la Tierra. Es redondo, como la Tierra.</p>
      <p>Lo azul es agua. Lo blanco es tierra. El alfiler rojo está sobre Estados Unidos.</p>
      <p>La mayor parte de la Tierra está cubierta de agua: unas ${M.WATER} partes de 100.</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: "La Tierra como un globo",
  },
  {
    kicker: '3.1', title: "Una imagen desde arriba", sub: "qué es un mapa",
    body: `
      <p class="lede">Un <b>mapa</b> es un dibujo de un lugar, visto desde arriba.</p>
      <p>Imagina un pájaro que vuela sobre un pueblo. Ve los techos de las casas, los árboles y los caminos.</p>
      <p>Mira cómo el pueblo se aplana. Ahora es un mapa. Puedes hacer un mapa de tu cuarto o de tu escuela.</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: "Un pueblo y luego su mapa",
  },
  {
    kicker: '3.2', title: "La clave del mapa", sub: "qué significan los símbolos",
    body: `
      <p class="lede">Un mapa usa <b>símbolos</b>: formas pequeñas que representan cosas reales.</p>
      <p>La <b>clave del mapa</b> dice qué significa cada símbolo.</p>
      <table class="data"><tr><th>símbolo</th><th>significa</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>Busca un símbolo en la clave. Luego búscalo en el mapa.</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: "Un mapa y su clave",
  },
  {
    kicker: '3.3', title: "¿Hacia dónde?", sub: "norte, sur, este y oeste",
    body: `
      <p class="lede">Hay cuatro <b>direcciones</b> principales: norte, sur, este y oeste.</p>
      <p>En la mayoría de los mapas, el norte está arriba. El sur está abajo. El este está a la derecha. El oeste está a la izquierda.</p>
      <p>Una <b>rosa de los vientos</b> muestra las direcciones.</p>
      <p>Para llegar al parque, camina ${M.NORTH3} cuadras al norte. Luego camina ${M.EAST3} cuadras al este.</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: "Un paseo al parque",
  },
  {
    kicker: '3.4', title: "Tierra y agua", sub: "accidentes geográficos y cuerpos de agua",
    body: `
      <p class="lede">La Tierra tiene muchos tipos de tierra y de agua.</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li>Un <b>${k}</b> es ${what}.</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: "Tierra y agua",
  },
  {
    kicker: '3.5', title: "Continentes y océanos", sub: "la tierra más grande y el agua más grande",
    body: `
      <p class="lede">Las porciones de tierra más grandes se llaman <b>continentes</b>. Hay ${M.CONTINENTS.length}.</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}.</p>
      <p>Las masas de agua más grandes se llaman <b>océanos</b>. Hay ${M.OCEANS.length}.</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}.</p>
      <p>Estados Unidos está en el continente de América del Norte.</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: "El globo gira",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: "Un globo terráqueo es un modelo pequeño y redondo de la Tierra.", facts: () => [['water', `unas ${M.WATER} de 100 partes`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: "Estados Unidos, en América del Norte.", facts: () => [['continent', "América del Norte"]] },
  town1: { text: "Un pueblo con casas, árboles y un camino.", facts: s => [["visto como", M.flat1(s.c) > 0.5 ? "un mapa" : "un pueblo"]] },
  school1: { text: "Desde arriba, la escuela es solo una forma.", facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: "El pueblo como un mapa.", facts: () => [["visto desde ", 'above']] },
  school2: { text: "La escuela, como un símbolo.", facts: () => [['symbol', "cuadrado rojo"]] },
  key2: { text: "La clave dice qué significa cada símbolo.", facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: "Las calles se cruzan y forman cuadras.", facts: () => [["cuadras caminadas", `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: "El recorrido empieza en casa.", facts: () => [['start', 'home']] },
  park3: { text: "El recorrido termina en el parque.", facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: "El norte está en la parte de arriba del mapa.", facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: "Primero al norte, luego al este.", facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: "Montañas, una colina, una llanura y una isla.", facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: "Un río, un lago y el océano.", facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: "El que se nombra ahora.", facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: "El globo gira, como lo hace la Tierra cada día.", facts: s => [["frente a ti", M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs
