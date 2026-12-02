// Unit 4 of AP Art History: Later Europe and Americas, 1750–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

const N = Object.fromEntries(Object.entries(M.SCENE).map(([n, k]) => [k, +n]));
// one or two short lines per scene; a scene not listed shows its work's date and medium
const READ = {
  cover: u => `${Math.round(M.tlYear(u))}
${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length} de ${M.UNIT.works} obras`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? "el pórtico" : `la cúpula (remodelación ${M.MONTICELLO.remodel}–${M.MONTICELLO.done})`,
  washington: () => `fasces de ${M.HOUDON.rods} varas
mármol, ${work(104).date}`,
  odalisque: () => `Salón de ${M.ODALISQUE.salon}
“dos o tres vértebras de más”`,
  liberty: () => `Julio de ${M.JULY.year}: ${M.JULY.days} días de combates`,
  westminster: () => `incendio ${M.WESTMINSTER.fire} · diseño ganador ${M.WESTMINSTER.won}
construido ${M.WESTMINSTER.built.join('–')}`,
  stonebreakers: () => `tamaño natural; destruida ${M.STONE.lost}`,
  lazare: () => `unos ${M.LAZARE.canvases} lienzos de la estación, ${M.LAZARE.show}`,
  starry: () => `${M.STARRY.stars} estrellas y una luna creciente
Saint-Rémy, junio de 1889`,
  coiffure: u => u < 0.35 ? "punta seca: la línea" : "aguatinta: el tono",
  gauguin: () => `unos ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm
se lee de derecha a izquierda`,
  victoire: () => `pintado más de ${M.CEZANNE.times} veces`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm
expuesto por primera vez ${M.DEMOISELLES.shown}`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} cm, pan de oro`,
  goldfish: () => `${M.GOLDFISH.fish} peces dorados
rojo contra verde`,
  goya: () => `publicado ${M.GOYA.published}
${M.GOYA.published - M.GOYA.died} años después de la muerte de Goya`,
  slaveship: () => `el Zong, ${M.ZONG.year}: unos ${M.ZONG.dead} muertos
Royal Academy, ${M.ZONG.ra}`,
  olympia: () => `Salón de ${M.OLYMPIA.salon}
a partir de Tiziano, ${M.OLYMPIA.titian}`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `sobre el pedestal de ${M.BURGHERS.unveiled}` : "a nivel de la calle"}`; },
  savoye: u => `punto ${Math.min(4, Math.floor(u / 0.18)) + 1} de 5: ${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `color ${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))} de ${M.MIGRATION.colors} (esquemático)
${M.MIGRATION.panels} paneles`,
  alameda: () => `unos ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m, fresco`,
  fountain: () => `presentada ${M.FOUNTAIN.first}
esta versión ${M.FOUNTAIN.second}`,
  lipstick: () => `unos ${M.LIPSTICK.ft} pies · ${M.LIPSTICK.installed}
rehecha en acero ${M.LIPSTICK.remade}`,
  daguerre: () => "exposición: varios minutos\nuna sola placa, sin negativo",
  nadar: () => `fotografías aéreas ${M.NADAR.aerial}
litografía ${work(114).date}`,
  muybridge: u => `fotograma ${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)} de ${M.MUYBRIDGE.cameras}`,
  carson: u => `piso ${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))} de ${M.CARSON.floors}`,
  seagram: () => `${M.SEAGRAM.floors} pisos, unos ${M.SEAGRAM.m} m
retranqueado unos ${M.SEAGRAM.back} m`,
  marilyn: () => `${2 * M.MARILYN.per} imágenes: ${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `${M.NARCISSUS.balls.toLocaleString('en-US')} esferas de espejo
${M.NARCISSUS.lire.toLocaleString('en-US')} liras cada una`,
  jetty: u => `unos ${M.JETTY.ft.toLocaleString('en-US')} pies × ${M.JETTY.wide} pies
lago ${M.lakeLevel(u) > 0.6 ? "alto: sumergida" : M.lakeLevel(u) < 0.25 ? "bajo: a la vista" : 'changing'}`,
};

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const k = page.scene, u = M.U(s, k);
    if (READ[k]) return READ[k](u);
    const w = work(N[k]); return `${w.date}\n${w.medium}`;
  },
});
