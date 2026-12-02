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
${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length} dari ${M.UNIT.works} karya`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? "portiko" : `kubah (renovasi ${M.MONTICELLO.remodel}–${M.MONTICELLO.done})`,
  washington: () => `fasces dari ${M.HOUDON.rods} batang
marmer, ${work(104).date}`,
  odalisque: () => `Salon ${M.ODALISQUE.salon}
“dua atau tiga ruas tulang belakang terlalu banyak”`,
  liberty: () => `Juli ${M.JULY.year}: ${M.JULY.days} hari pertempuran`,
  westminster: () => `kebakaran ${M.WESTMINSTER.fire} · rancangan menang ${M.WESTMINSTER.won}
dibangun ${M.WESTMINSTER.built.join('–')}`,
  stonebreakers: () => `seukuran asli; dihancurkan ${M.STONE.lost}`,
  lazare: () => `sekitar ${M.LAZARE.canvases} kanvas tentang stasiun, ${M.LAZARE.show}`,
  starry: () => `${M.STARRY.stars} bintang dan bulan sabit
Saint-Rémy, Juni 1889`,
  coiffure: u => u < 0.35 ? "drypoint: garisnya" : "aquatint: nadanya",
  gauguin: () => `sekitar ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm
dibaca dari kanan ke kiri`,
  victoire: () => `dilukis lebih dari ${M.CEZANNE.times} kali`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm
pertama kali dipamerkan ${M.DEMOISELLES.shown}`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} cm, daun emas`,
  goldfish: () => `${M.GOLDFISH.fish} ikan mas
merah di atas hijau`,
  goya: () => `terbit ${M.GOYA.published}
${M.GOYA.published - M.GOYA.died} tahun setelah Goya wafat`,
  slaveship: () => `kapal Zong, ${M.ZONG.year}: sekitar ${M.ZONG.dead} orang dibunuh
Royal Academy, ${M.ZONG.ra}`,
  olympia: () => `Salon ${M.OLYMPIA.salon}
mengikuti Titian, ${M.OLYMPIA.titian}`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `di atas alas ${M.BURGHERS.unveiled}` : "setinggi jalan"}`; },
  savoye: u => `poin ${Math.min(4, Math.floor(u / 0.18)) + 1} dari 5: ${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `warna ${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))} dari ${M.MIGRATION.colors} (skematis)
${M.MIGRATION.panels} panel`,
  alameda: () => `sekitar ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m, fresko`,
  fountain: () => `diajukan ${M.FOUNTAIN.first}
versi ini ${M.FOUNTAIN.second}`,
  lipstick: () => `sekitar ${M.LIPSTICK.ft} kaki · ${M.LIPSTICK.installed}
dibuat ulang dari baja ${M.LIPSTICK.remade}`,
  daguerre: () => "waktu pajanan: beberapa menit\nsatu pelat, tanpa negatif",
  nadar: () => `foto udara ${M.NADAR.aerial}
litograf ${work(114).date}`,
  muybridge: u => `bingkai ${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)} dari ${M.MUYBRIDGE.cameras}`,
  carson: u => `lantai ${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))} dari ${M.CARSON.floors}`,
  seagram: () => `${M.SEAGRAM.floors} lantai, sekitar ${M.SEAGRAM.m} m
mundur sekitar ${M.SEAGRAM.back} m`,
  marilyn: () => `${2 * M.MARILYN.per} gambar: ${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `${M.NARCISSUS.balls.toLocaleString('en-US')} bola cermin
${M.NARCISSUS.lire.toLocaleString('en-US')} lira per buah`,
  jetty: u => `sekitar ${M.JETTY.ft.toLocaleString('en-US')} kaki × ${M.JETTY.wide} kaki
danau ${M.lakeLevel(u) > 0.6 ? "tinggi: tenggelam" : M.lakeLevel(u) < 0.25 ? "rendah: terlihat" : 'changing'}`,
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
