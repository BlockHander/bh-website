// Unit 4 of AP Art History: Later Europe and Americas, 1750–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

const N = Object.fromEntries(Object.entries(M.SCENE).map(([n, k]) => [k, +n]));
// one or two short lines per scene; a scene not listed shows its work's date and medium
const READ = {
  cover: u => `${Math.round(M.tlYear(u))}\n${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length} of ${M.UNIT.works} works`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? 'the portico' : `the dome (remodel ${M.MONTICELLO.remodel}–${M.MONTICELLO.done})`,
  washington: () => `fasces of ${M.HOUDON.rods} rods\nmarble, ${work(104).date}`,
  odalisque: () => `Salon of ${M.ODALISQUE.salon}\n“two or three vertebrae too many”`,
  liberty: () => `July ${M.JULY.year}: ${M.JULY.days} days of fighting`,
  westminster: () => `fire ${M.WESTMINSTER.fire} · design won ${M.WESTMINSTER.won}\nbuilt ${M.WESTMINSTER.built.join('–')}`,
  stonebreakers: () => `life-size; destroyed ${M.STONE.lost}`,
  lazare: () => `about ${M.LAZARE.canvases} canvases of the station, ${M.LAZARE.show}`,
  starry: () => `${M.STARRY.stars} stars and a crescent moon\nSaint-Rémy, June 1889`,
  coiffure: u => u < 0.35 ? 'drypoint: the line' : 'aquatint: the tone',
  gauguin: () => `about ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm\nread right to left`,
  victoire: () => `painted more than ${M.CEZANNE.times} times`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm\nfirst shown ${M.DEMOISELLES.shown}`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} cm, gold leaf`,
  goldfish: () => `${M.GOLDFISH.fish} goldfish\nred against green`,
  goya: () => `published ${M.GOYA.published}\n${M.GOYA.published - M.GOYA.died} years after Goya’s death`,
  slaveship: () => `the Zong, ${M.ZONG.year}: about ${M.ZONG.dead} killed\nRoyal Academy, ${M.ZONG.ra}`,
  olympia: () => `Salon of ${M.OLYMPIA.salon}\nafter Titian, ${M.OLYMPIA.titian}`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `on the plinth of ${M.BURGHERS.unveiled}` : 'at street level'}`; },
  savoye: u => `point ${Math.min(4, Math.floor(u / 0.18)) + 1} of 5: ${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `colour ${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))} of ${M.MIGRATION.colors} (schematic)\n${M.MIGRATION.panels} panels`,
  alameda: () => `about ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m, fresco`,
  fountain: () => `submitted ${M.FOUNTAIN.first}\nthis version ${M.FOUNTAIN.second}`,
  lipstick: () => `about ${M.LIPSTICK.ft} ft · ${M.LIPSTICK.installed}\nremade in steel ${M.LIPSTICK.remade}`,
  daguerre: () => 'exposure: several minutes\none plate, no negative',
  nadar: () => `aerial photographs ${M.NADAR.aerial}\nlithograph ${work(114).date}`,
  muybridge: u => `frame ${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)} of ${M.MUYBRIDGE.cameras}`,
  carson: u => `story ${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))} of ${M.CARSON.floors}`,
  seagram: () => `${M.SEAGRAM.floors} stories, about ${M.SEAGRAM.m} m\nset back about ${M.SEAGRAM.back} m`,
  marilyn: () => `${2 * M.MARILYN.per} images: ${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `${M.NARCISSUS.balls.toLocaleString('en-US')} mirror balls\n${M.NARCISSUS.lire.toLocaleString('en-US')} lire each`,
  jetty: u => `about ${M.JETTY.ft.toLocaleString('en-US')} ft × ${M.JETTY.wide} ft\nlake ${M.lakeLevel(u) > 0.6 ? 'high: drowned' : M.lakeLevel(u) < 0.25 ? 'low: on view' : 'changing'}`,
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
