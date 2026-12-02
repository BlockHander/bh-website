// Chapter 11: Sun, stars, gravity and shadows, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: mid-morning, the balls falling, Earth part way round
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'shadow': { const h = M.hourOf(c); return `${M.clock(h)}: Sol a ${Math.round(M.sunAlt(h))}° de altura
sombra ${M.shadowText(h)}, aponta para ${M.way(M.sunAz(h) + 180)}`; }
      case 'gravity': return "toda bola cai na direção\ndo centro da Terra";
      case 'stars': return `Sol: ${M.SUN_MKM} milhões de km, luz ${M.SUN_LIGHT[0]} min ${M.SUN_LIGHT[1]} s
Próxima Centauri: ${M.PROXIMA_SHOW} anos-luz`;
      case 'spin': return `uma volta: ${M.DAY_H} horas, ${M.DEG_PER_H}° por hora
a hora da pessoa: ${M.clock(M.hourAt(c))}`;
      case 'orbit': return `uma órbita: ${M.YEAR_D} dias
o céu da noite aponta para ${M.facing(c) < 0 ? "outras estrelas" : M.SKY[M.facing(c)][0]}`;
    }
    return '';
  },
});
