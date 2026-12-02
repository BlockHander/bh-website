// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const cap = s => s[0].toUpperCase() + s.slice(1);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Las esferas de la Tierra y el agua", sub: "tierra, agua, aire y vida juntos",
    body: `
      <p class="lede">La Tierra tiene cuatro grandes partes, llamadas <b>esferas</b>: la tierra firme, el agua, el aire y los seres vivos.</p>
      <p>No están separadas. La lluvia cae del aire a la tierra. Las plantas crecen en el suelo y toman agua. Los peces nadan en el océano. Cada esfera cambia a las demás todo el tiempo.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: -10, el: 12, dist: 46 }, lit: 'hydro1', look: {}, scene: 'spheres',
    fig: "Una rebanada de la Tierra",
  },
  {
    kicker: "10.1 · 5.º grado", title: "Las cuatro esferas de la Tierra", sub: "roca, agua, aire y vida",
    body: `
      <p class="lede">Los científicos dividen la Tierra en cuatro esferas:</p>
      ${rows(['sphere', "qué es"], M.SPHERES.map(([n, d]) => [`<b>${cap(n)}</b>`, d]))}
      <p>Una nube es parte de la hidrosfera, porque está hecha de gotitas de agua. Un árbol es parte de la biosfera. El suelo donde crece es parte de la geosfera.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: 14, el: 14, dist: 44 }, lit: 'geo1', look: {}, scene: 'spheres',
    fig: "Las cuatro esferas",
  },
  {
    kicker: "10.2 · 5.º grado", title: "Las esferas trabajan juntas", sub: "cada una cambia a las demás",
    body: `
      <p class="lede">Las esferas actúan unas sobre otras. Estas son algunas maneras:</p>
      <ul class="rules">${M.LINKS.map(([a, b, d]) => `<li><b>${cap(a)} y ${b}:</b> ${d}.</li>`).join('')}</ul>
      <p>En la figura, la lluvia corre cuesta abajo y lleva arena (roja) al pie de la colina, donde se amontona. La raíz de un árbol crece en una grieta y poco a poco parte una roca en dos.</p>`,
    cam: { target: [ST.interact - 1, 2, 0], az: 8, el: 12, dist: 42 }, lit: 'sand2', look: {}, scene: 'interact',
    fig: "Lluvia, arena y una raíz",
  },
  {
    kicker: "10.3 · 5.º grado", title: "Dónde está el agua de la Tierra", sub: "casi toda es salada",
    body: `
      <p class="lede">Alrededor del ${M.SALTY_PCT}% del agua de la Tierra es salada. Solo el ${M.ALL[2][1]}% es dulce, y la mayor parte está congelada.</p>
      ${rows(["toda el agua de la Tierra", 'share'], M.ALL.map(([n, p]) => [cap(n), `${p}%`]))}
      ${rows(["el agua dulce", 'share'], M.FRESH.map(([n, p]) => [cap(n), `${p}%`]))}
      <p>Imagina toda el agua de la Tierra en una botella de ${M.BOTTLE / 1000} litro (${M.BOTTLE} mL). Solo ${M.FRESH_ML} mL serían dulces, y unos ${M.ICE_ML} mL de esos serían hielo. Los lagos, los ríos, los pantanos, el suelo húmedo, el aire y el suelo congelado juntos serían unos ${M.SURFACE_ML} mL: unas cuantas gotas.</p>
      <p class="small">Porcentajes del Water Science School del USGS, según Gleick (1996).</p>`,
    cam: { target: [ST.water, 0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'fresh3', look: {}, scene: 'water',
    fig: "Toda el agua, y luego el agua dulce",
  },
  {
    kicker: "10.4 · 5.º grado", title: "Proteger los recursos de la Tierra", sub: "lo que pueden hacer las personas y los pueblos",
    body: `
      <p class="lede">Las personas usan la tierra, el agua y el aire todos los días. Las comunidades usan la ciencia para protegerlos.</p>
      <ul class="rules">${M.ACTIONS.map(([a, d]) => `<li><b>${cap(a)}:</b> ${d}.</li>`).join('')}</ul>
      <p>Los cambios pequeños se suman. Digamos que una regadera usa ${M.SHOWER.perMin} litros de agua por minuto (números inventados). Un baño de ${M.SHOWER.long} minutos usa ${M.LONG_L} litros. Un baño de ${M.SHOWER.short} minutos usa ${M.SHORT_L} litros, y se ahorran ${M.SAVED_L} litros. Todos los días durante una semana, son ${M.SAVED_WEEK} litros.</p>`,
    cam: { target: [ST.protect + 1, 2, 0], az: -10, el: 12, dist: 38 }, lit: 'short4', look: {}, scene: 'protect',
    fig: "El agua de dos baños",
  },
];

export const PLATES = {
  geo1: { text: "La geosfera: roca, suelo y arena, hasta el centro caliente de la Tierra.", facts: () => [] },
  hydro1: { text: "La hidrosfera: el océano, y también cada río, lago, nube, glaciar y gota de agua subterránea.", facts: () => [['salty', `${M.SALTY_PCT}%`], ['fresh', `${M.ALL[2][1]}%`]] },
  atmo1: { text: "La atmósfera: el aire que rodea la Tierra, donde ocurren el clima y las nubes.", facts: () => [] },
  bio1: { text: "La biosfera: todos los seres vivos, desde los árboles y las personas hasta los peces del mar.", facts: () => [] },
  hill2: { text: "Una colina de roca y suelo, que se desgasta un poco con cada lluvia.", facts: () => [] },
  rain2: { text: "La lluvia del aire baja por la colina como un arroyo. El agua le da forma a la tierra.", facts: s => [['raining', M.raining(s.c) > 0.3 ? 'yes' : 'no']] },
  sand2: { text: "Arena que arrastra el agua. Se deposita donde el agua se frena, y se amontona.", facts: () => [] },
  rock2: { text: "Una roca partida por una raíz que crece. Los seres vivos también cambian la tierra.", facts: s => [['split', `${Math.round(M.crack(s.c) * 100)}% del camino`]] },
  tree2: { text: "Un árbol cuya raíz crece en una grieta de la roca.", facts: () => [] },
  ocean3: { text: "Los océanos: salados, así que no podemos beber esta agua.", facts: () => [['share', `${M.ALL[0][1]}%`]] },
  salty3: { text: "Agua subterránea salada y lagos salados.", facts: () => [['share', `${M.ALL[1][1]}%`]] },
  fresh3: { text: "Toda el agua dulce de la Tierra: una delgada fracción del total.", facts: () => [['share', `${M.ALL[2][1]}%`], ["en una botella de 1 litro", `${M.FRESH_ML} mL`]] },
  ice3: { text: "Casquetes de hielo y glaciares: agua dulce, pero congelada.", facts: () => [["proporción de agua dulce", `${M.FRESH[0][1]}%`], ["en la botella", `unos ${M.ICE_ML} mL`]] },
  ground3: { text: "Agua dulce subterránea, bajo el suelo. Los pozos llegan a ella.", facts: () => [["proporción de agua dulce", `${M.FRESH[1][1]}%`]] },
  surface3: { text: "Lagos, ríos, pantanos, suelo húmedo, aire y suelo congelado: el agua dulce que no es hielo ni agua subterránea.", facts: () => [["proporción de agua dulce", `${M.FRESH[2][1]}%`], ["en la botella", `unos ${M.SURFACE_ML} mL`]] },
  zoom3: { text: 'The right column is the fresh-water sliver, stretched to full height.', facts: () => [] },
  floor4: { text: "Una casa, donde una familia decide cuánta agua usar.", facts: () => [] },
  long4: { text: `Un baño de ${M.SHOWER.long} minutos (números inventados).`, facts: () => [["agua usada", `${M.LONG_L} L`]] },
  short4: { text: `Un baño de ${M.SHOWER.short} minutos: la misma regadera, con la mitad del tiempo.`, facts: () => [["agua usada", `${M.SHORT_L} L`]] },
  saved4: { text: "El agua que se ahorra con el baño más corto.", facts: () => [["cada baño", `${M.SAVED_L} L`], ["en una semana", `${M.SAVED_WEEK} L`]] },
  more4: { text: "Reciclar y proteger los parques también ayuda: menos basura y hogares para las plantas y los animales.", facts: () => [] },
};
