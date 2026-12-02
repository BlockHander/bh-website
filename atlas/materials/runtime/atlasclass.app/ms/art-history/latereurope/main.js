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
${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length} daripada ${M.UNIT.works} karya`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? "portiko" : `kubah (ubah suai ${M.MONTICELLO.remodel}–${M.MONTICELLO.done})`,
  washington: () => `fasces daripada ${M.HOUDON.rods} batang
marmar, ${work(104).date}`,
  odalisque: () => `Salon ${M.ODALISQUE.salon}
“dua atau tiga ruas tulang belakang terlalu banyak”`,
  liberty: () => `Julai ${M.JULY.year}: ${M.JULY.days} hari pertempuran`,
  westminster: () => `kebakaran ${M.WESTMINSTER.fire} · reka bentuk menang ${M.WESTMINSTER.won}
dibina ${M.WESTMINSTER.built.join('–')}`,
  stonebreakers: () => `saiz sebenar; dimusnahkan ${M.STONE.lost}`,
  lazare: () => `kira-kira ${M.LAZARE.canvases} kanvas tentang stesen itu, ${M.LAZARE.show}`,
  starry: () => `${M.STARRY.stars} bintang dan bulan sabit
Saint-Rémy, Jun 1889`,
  coiffure: u => u < 0.35 ? "titik kering: garisan" : "akuatin: tona",
  gauguin: () => `kira-kira ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm
dibaca dari kanan ke kiri`,
  victoire: () => `dilukis lebih daripada ${M.CEZANNE.times} kali`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm
mula dipamerkan ${M.DEMOISELLES.shown}`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} cm, daun emas`,
  goldfish: () => `${M.GOLDFISH.fish} ikan emas
merah berlatarkan hijau`,
  goya: () => `diterbitkan ${M.GOYA.published}
${M.GOYA.published - M.GOYA.died} tahun selepas kematian Goya`,
  slaveship: () => `Zong, ${M.ZONG.year}: kira-kira ${M.ZONG.dead} dibunuh
Royal Academy, ${M.ZONG.ra}`,
  olympia: () => `Salon ${M.OLYMPIA.salon}
mengikut Titian, ${M.OLYMPIA.titian}`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `di atas plinth ${M.BURGHERS.unveiled}` : "di paras jalan"}`; },
  savoye: u => `titik ${Math.min(4, Math.floor(u / 0.18)) + 1} daripada 5: ${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `warna ${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))} daripada ${M.MIGRATION.colors} (skema)
${M.MIGRATION.panels} panel`,
  alameda: () => `kira-kira ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m, fresko`,
  fountain: () => `diserahkan ${M.FOUNTAIN.first}
versi ini ${M.FOUNTAIN.second}`,
  lipstick: () => `kira-kira ${M.LIPSTICK.ft} kaki · ${M.LIPSTICK.installed}
dibuat semula dalam keluli ${M.LIPSTICK.remade}`,
  daguerre: () => "pendedahan: beberapa minit\nsatu plat, tiada negatif",
  nadar: () => `foto udara ${M.NADAR.aerial}
litograf ${work(114).date}`,
  muybridge: u => `bingkai ${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)} daripada ${M.MUYBRIDGE.cameras}`,
  carson: u => `tingkat ${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))} daripada ${M.CARSON.floors}`,
  seagram: () => `${M.SEAGRAM.floors} tingkat, kira-kira ${M.SEAGRAM.m} m
berundur kira-kira ${M.SEAGRAM.back} m`,
  marilyn: () => `${2 * M.MARILYN.per} imej: ${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `${M.NARCISSUS.balls.toLocaleString('en-US')} bola cermin
${M.NARCISSUS.lire.toLocaleString('en-US')} lira setiap satu`,
  jetty: u => `kira-kira ${M.JETTY.ft.toLocaleString('en-US')} kaki × ${M.JETTY.wide} kaki
tasik ${M.lakeLevel(u) > 0.6 ? "tinggi: tenggelam" : M.lakeLevel(u) < 0.25 ? "rendah: boleh dilihat" : 'changing'}`,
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
