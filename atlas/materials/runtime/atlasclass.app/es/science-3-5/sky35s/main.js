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
sombra ${M.shadowText(h)}, apunta hacia ${M.way(M.sunAz(h) + 180)}`; }
      case 'gravity': return "todas las pelotas caen hacia\nel centro de la Tierra";
      case 'stars': return `Sol: ${M.SUN_MKM} millones de km, luz ${M.SUN_LIGHT[0]} min ${M.SUN_LIGHT[1]} s
Proxima Centauri: ${M.PROXIMA_SHOW} años luz`;
      case 'spin': return `una vuelta: ${M.DAY_H} horas, ${M.DEG_PER_H}° por hora
hora de la persona: ${M.clock(M.hourAt(c))}`;
      case 'orbit': return `una órbita: ${M.YEAR_D} días
el cielo nocturno mira hacia ${M.facing(c) < 0 ? "otras estrellas" : M.SKY[M.facing(c)][0]}`;
    }
    return '';
  },
});
